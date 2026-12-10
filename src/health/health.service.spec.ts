import { Test, TestingModule } from '@nestjs/testing';
import { HealthService } from './health.service';
import { PrismaService } from '../prisma/prisma.service';

describe('HealthService', () => {
  let service: HealthService;

  const prismaMock = {
    $queryRaw: jest.fn(),
  };

  beforeEach(async () => {
    jest.resetAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HealthService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<HealthService>(HealthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('checkDatabase', () => {
    it('should return true when the database is available', async () => {
      prismaMock.$queryRaw.mockResolvedValueOnce([{ '?column?': 1 }]);

      await expect(service.checkDatabase()).resolves.toBe(true);

      expect(prismaMock.$queryRaw).toHaveBeenCalledTimes(1);
    });

    it('should return false when the database is unavailable', async () => {
      prismaMock.$queryRaw.mockRejectedValueOnce(
        new Error('Database connection failed'),
      );

      await expect(service.checkDatabase()).resolves.toBe(false);

      expect(prismaMock.$queryRaw).toHaveBeenCalledTimes(1);
    });
  });
});
