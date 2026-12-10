import { ServiceUnavailableException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

describe('HealthController', () => {
  let controller: HealthController;

  const healthServiceMock = {
    checkDatabase: jest.fn(),
  };

  beforeEach(async () => {
    jest.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        {
          provide: HealthService,
          useValue: healthServiceMock,
        },
      ],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('checkDatabase', () => {
    it('should return a healthy database response', async () => {
      healthServiceMock.checkDatabase.mockResolvedValueOnce(true);

      await expect(controller.checkDatabase()).resolves.toEqual({
        status: 'ok',
        database: 'up',
      });

      expect(healthServiceMock.checkDatabase).toHaveBeenCalledTimes(1);
    });

    it('should throw ServiceUnavailableException when the database is down', async () => {
      healthServiceMock.checkDatabase.mockResolvedValueOnce(false);

      await expect(controller.checkDatabase()).rejects.toThrow(
        ServiceUnavailableException,
      );
    });

    it('should return a sanitized error response with status 503', async () => {
      healthServiceMock.checkDatabase.mockResolvedValueOnce(false);

      try {
        await controller.checkDatabase();

        throw new Error('Expected ServiceUnavailableException');
      } catch (error) {
        expect(error).toBeInstanceOf(ServiceUnavailableException);

        const exception = error as ServiceUnavailableException;

        expect(exception.getStatus()).toBe(503);
        expect(exception.getResponse()).toEqual({
          status: 'error',
          database: 'down',
        });
      }
    });
  });
});
