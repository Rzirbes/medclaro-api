import { Client } from 'pg';

import { assertTestDatabase } from './helpers/assert-test-database';

describe('Database safety (e2e)', () => {
  it('should load the isolated test environment', () => {
    expect(process.env.NODE_ENV).toBe('test');

    expect(() =>
      assertTestDatabase(process.env.DATABASE_URL, process.env.NODE_ENV),
    ).not.toThrow();
  });

  it('should connect using the isolated database and role', async () => {
    assertTestDatabase(process.env.DATABASE_URL, process.env.NODE_ENV);

    const client = new Client({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 5000,
      query_timeout: 5000,
    });

    try {
      await client.connect();

      const result = await client.query(`
        SELECT
          current_database() AS database,
          current_user AS username
      `);

      expect(result.rows).toEqual([
        {
          database: 'medclaro_test',
          username: 'medclaro_test',
        },
      ]);
    } finally {
      await client.end();
    }
  });
});
