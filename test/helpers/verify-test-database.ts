import { Client } from 'pg';

import { assertTestDatabase } from './assert-test-database';

interface DatabaseIdentity {
  database: string;
  username: string;
}

export async function verifyTestDatabase(): Promise<void> {
  const databaseUrl = process.env.DATABASE_URL;

  assertTestDatabase(databaseUrl, process.env.NODE_ENV);

  const client = new Client({
    connectionString: databaseUrl,
    connectionTimeoutMillis: 5000,
    query_timeout: 5000,
  });

  try {
    await client.connect();

    const result = await client.query<DatabaseIdentity>(`
      SELECT
        current_database() AS database,
        current_user AS username
    `);

    const identity = result.rows[0];

    if (
      result.rows.length !== 1 ||
      identity?.database !== 'medclaro_test' ||
      identity?.username !== 'medclaro_test'
    ) {
      throw new Error('Unexpected database identity');
    }
  } catch (error: unknown) {
    const code =
      error instanceof Error &&
      'code' in error &&
      typeof error.code === 'string' &&
      /^[A-Z0-9_]{1,32}$/.test(error.code)
        ? error.code
        : 'UNKNOWN';

    throw new Error(
      `Unable to verify the test database connection (code: ${code})`,
    );
  } finally {
    await client.end();
  }
}
