import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'dotenv';

import { assertTestDatabase } from './assert-test-database';

export function loadTestEnv(): void {
  const envPath = resolve(process.cwd(), '.env.test');

  let config: Record<string, string>;

  try {
    config = parse(readFileSync(envPath));
  } catch {
    throw new Error('Unable to load .env.test');
  }

  assertTestDatabase(config.DATABASE_URL, config.NODE_ENV);

  if (!config.REDIS_URL) {
    throw new Error('REDIS_URL is required in .env.test');
  }

  if (!config.PORT) {
    throw new Error('PORT is required in .env.test');
  }

  process.env.NODE_ENV = config.NODE_ENV;
  process.env.DATABASE_URL = config.DATABASE_URL;
  process.env.REDIS_URL = config.REDIS_URL;
  process.env.PORT = config.PORT;
}
