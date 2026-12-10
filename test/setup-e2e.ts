import { loadTestEnv } from './helpers/load-test-env';
import { verifyTestDatabase } from './helpers/verify-test-database';

async function setupE2E(): Promise<void> {
  loadTestEnv();

  await verifyTestDatabase();
}

export = setupE2E;
