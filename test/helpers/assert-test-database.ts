export function assertTestDatabase(
  databaseUrl: string | undefined,
  nodeEnv: string | undefined,
): void {
  if (nodeEnv !== 'test') {
    throw new Error('Database integration tests require NODE_ENV=test');
  }

  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required for integration tests');
  }

  let url: URL;

  try {
    url = new URL(databaseUrl);
  } catch {
    throw new Error('Invalid test DATABASE_URL');
  }

  const isSafe =
    ['postgresql:', 'postgres:'].includes(url.protocol) &&
    url.hostname === '127.0.0.1' &&
    url.port === '5434' &&
    url.username === 'medclaro_test' &&
    url.pathname === '/medclaro_test' &&
    url.password.length > 0 &&
    url.search === '?schema=public' &&
    url.hash === '';

  if (!isSafe) {
    throw new Error(
      'Unsafe database configuration: expected the local medclaro_test database',
    );
  }
}
