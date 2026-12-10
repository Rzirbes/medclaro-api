import { assertTestDatabase } from './assert-test-database';

describe('assertTestDatabase', () => {
  const validUrl =
    'postgresql://medclaro_test:fake_password@127.0.0.1:5434/medclaro_test?schema=public';

  it('should accept the local test database', () => {
    expect(() => assertTestDatabase(validUrl, 'test')).not.toThrow();
  });

  it.each(['development', 'production', undefined])(
    'should reject NODE_ENV=%s',
    (nodeEnv) => {
      expect(() => assertTestDatabase(validUrl, nodeEnv)).toThrow(
        'Database integration tests require NODE_ENV=test',
      );
    },
  );

  it('should reject a missing DATABASE_URL', () => {
    expect(() => assertTestDatabase(undefined, 'test')).toThrow(
      'DATABASE_URL is required for integration tests',
    );
  });

  it('should reject a malformed DATABASE_URL', () => {
    expect(() => assertTestDatabase('invalid-url', 'test')).toThrow(
      'Invalid test DATABASE_URL',
    );
  });

  it.each([
    ['development database', validUrl.replace('/medclaro_test?', '/medclaro?')],
    [
      'administrative database',
      validUrl.replace('/medclaro_test?', '/postgres?'),
    ],
    ['administrative user', validUrl.replace('medclaro_test:', 'medclaro:')],
    ['remote host', validUrl.replace('127.0.0.1', 'example.com')],
    ['unexpected port', validUrl.replace(':5434/', ':5432/')],
    ['invalid protocol', validUrl.replace('postgresql:', 'mysql:')],
    ['missing password', validUrl.replace(':fake_password@', '@')],
    ['unexpected schema', validUrl.replace('schema=public', 'schema=private')],
    ['missing schema', validUrl.replace('?schema=public', '')],
    ['additional parameters', `${validUrl}&sslmode=require`],
    ['URL fragment', `${validUrl}#fragment`],
  ])('should reject %s', (_description, databaseUrl) => {
    expect(() => assertTestDatabase(databaseUrl, 'test')).toThrow(
      'Unsafe database configuration',
    );
  });

  it('should not expose credentials in error messages', () => {
    const unsafeUrl = validUrl.replace('/medclaro_test?', '/medclaro?');

    expect(() => assertTestDatabase(unsafeUrl, 'test')).toThrow(
      /^Unsafe database configuration: expected the local medclaro_test database$/,
    );
  });
});
