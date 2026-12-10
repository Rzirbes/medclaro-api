import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

import { loadTestEnv } from '../helpers/load-test-env';
import { verifyTestDatabase } from '../helpers/verify-test-database';

async function main(): Promise<void> {
  loadTestEnv();

  await verifyTestDatabase();

  console.log('Test database identity verified.');

  const result = spawnSync(
    'pnpm',
    [
      'exec',
      'prisma',
      'migrate',
      'deploy',
      '--config',
      resolve(process.cwd(), 'prisma.test.config.ts'),
    ],
    {
      cwd: process.cwd(),
      env: { ...process.env },
      stdio: 'inherit',
      shell: false,
    },
  );

  if (result.error || result.status !== 0) {
    throw new Error('Test database migration failed');
  }

  console.log('Test database migrations completed.');
}

main().catch(() => {
  console.error('Unable to migrate the test database safely.');

  process.exitCode = 1;
});
