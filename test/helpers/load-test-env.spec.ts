import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { loadTestEnv } from './load-test-env';

describe('loadTestEnv', () => {
  const validUrl =
    'postgresql://medclaro_test:fake_password@127.0.0.1:5434/medclaro_test?schema=public';

  const validConfig = [
    'NODE_ENV=test',
    'PORT=3002',
    `DATABASE_URL="${validUrl}"`,
    'REDIS_URL="redis://127.0.0.1:6380"',
  ].join('\n');

  let directory: string;
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    originalEnv = { ...process.env };

    directory = mkdtempSync(join(tmpdir(), 'medclaro-env-test-'));

    jest.spyOn(process, 'cwd').mockReturnValue(directory);
  });

  afterEach(() => {
    jest.restoreAllMocks();

    process.env = originalEnv;

    rmSync(directory, {
      recursive: true,
      force: true,
    });
  });

  function writeEnv(content: string): void {
    writeFileSync(join(directory, '.env.test'), content);
  }

  it('should load a valid test environment', () => {
    writeEnv(validConfig);

    loadTestEnv();

    expect(process.env.NODE_ENV).toBe('test');
    expect(process.env.PORT).toBe('3002');
    expect(process.env.DATABASE_URL).toBe(validUrl);
    expect(process.env.REDIS_URL).toBe('redis://127.0.0.1:6380');
  });

  it('should override inherited development variables', () => {
    process.env.NODE_ENV = 'development';
    process.env.DATABASE_URL = 'development-database';
    process.env.PORT = '3000';
    process.env.REDIS_URL = 'development-redis';

    writeEnv(validConfig);

    loadTestEnv();

    expect(process.env.NODE_ENV).toBe('test');
    expect(process.env.DATABASE_URL).toBe(validUrl);
    expect(process.env.PORT).toBe('3002');
    expect(process.env.REDIS_URL).toBe('redis://127.0.0.1:6380');
  });

  it('should reject a missing .env.test file', () => {
    expect(() => loadTestEnv()).toThrow('Unable to load .env.test');
  });

  it('should not fall back to .env', () => {
    writeFileSync(join(directory, '.env'), validConfig);

    expect(() => loadTestEnv()).toThrow('Unable to load .env.test');
  });

  it('should reject an unsafe database without changing the environment', () => {
    writeEnv(validConfig.replace('/medclaro_test?', '/medclaro?'));

    const before = { ...process.env };

    expect(() => loadTestEnv()).toThrow('Unsafe database configuration');

    expect(process.env).toEqual(before);
  });

  it('should reject a missing REDIS_URL', () => {
    writeEnv(validConfig.replace(/^REDIS_URL=.*$/m, ''));

    const before = { ...process.env };

    expect(() => loadTestEnv()).toThrow('REDIS_URL is required in .env.test');

    expect(process.env).toEqual(before);
  });

  it('should reject a missing PORT', () => {
    writeEnv(validConfig.replace(/^PORT=.*$/m, ''));

    const before = { ...process.env };

    expect(() => loadTestEnv()).toThrow('PORT is required in .env.test');

    expect(process.env).toEqual(before);
  });

  it('should not load arbitrary environment variables', () => {
    delete process.env.MEDCLARO_UNEXPECTED_VARIABLE;

    writeEnv(`${validConfig}\nMEDCLARO_UNEXPECTED_VARIABLE=value`);

    loadTestEnv();

    expect(process.env.MEDCLARO_UNEXPECTED_VARIABLE).toBeUndefined();
  });
});
