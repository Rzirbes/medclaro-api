import { validateEnv } from './env.validation';

describe('validateEnv', () => {
  const validEnv = {
    NODE_ENV: 'development',
    PORT: '3000',
    DATABASE_URL: 'postgresql://user:password@localhost:5434/medclaro',
    REDIS_URL: 'redis://localhost:6380',
  };

  it('should validate valid environment variables', () => {
    const result = validateEnv(validEnv);

    expect(result).toEqual({
      ...validEnv,
      PORT: 3000,
    });
  });

  it('should apply default values', () => {
    const result = validateEnv({
      DATABASE_URL: validEnv.DATABASE_URL,
      REDIS_URL: validEnv.REDIS_URL,
    });

    expect(result.NODE_ENV).toBe('development');
    expect(result.PORT).toBe(3000);
  });

  it('should reject a missing database URL', () => {
    expect(() =>
      validateEnv({
        ...validEnv,
        DATABASE_URL: undefined,
      }),
    ).toThrow('DATABASE_URL');
  });

  it('should reject a missing Redis URL', () => {
    expect(() =>
      validateEnv({
        ...validEnv,
        REDIS_URL: undefined,
      }),
    ).toThrow('REDIS_URL');
  });

  it.each(['abc', '0', '-1', '65536', '3000.5', ''])(
    'should reject invalid port: %s',
    (port) => {
      expect(() =>
        validateEnv({
          ...validEnv,
          PORT: port,
        }),
      ).toThrow('PORT');
    },
  );

  it('should reject an invalid environment', () => {
    expect(() =>
      validateEnv({
        ...validEnv,
        NODE_ENV: 'invalid',
      }),
    ).toThrow('NODE_ENV');
  });

  it('should reject an invalid database protocol', () => {
    expect(() =>
      validateEnv({
        ...validEnv,
        DATABASE_URL: 'https://localhost:5434',
      }),
    ).toThrow('DATABASE_URL');
  });

  it('should reject an invalid Redis protocol', () => {
    expect(() =>
      validateEnv({
        ...validEnv,
        REDIS_URL: 'https://localhost:6380',
      }),
    ).toThrow('REDIS_URL');
  });

  it('should accept secure Redis connections', () => {
    const result = validateEnv({
      ...validEnv,
      REDIS_URL: 'rediss://localhost:6380',
    });

    expect(result.REDIS_URL).toBe('rediss://localhost:6380');
  });

  it('should not expose credentials in validation errors', () => {
    expect(() =>
      validateEnv({
        ...validEnv,
        DATABASE_URL: 'https://user:secret@localhost',
      }),
    ).toThrow(/^Invalid environment variables: DATABASE_URL$/);
  });
});
