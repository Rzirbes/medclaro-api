import { defineConfig, env } from 'prisma/config';

import { assertTestDatabase } from './test/helpers/assert-test-database';

assertTestDatabase(process.env.DATABASE_URL, process.env.NODE_ENV);

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
