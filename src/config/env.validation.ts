import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  PORT: z.coerce.number().int().min(1).max(65535).default(3000),

  DATABASE_URL: z
    .string()
    .url()
    .refine(
      (value) => /^postgres(ql)?:\/\//.test(value),
      'Must use the PostgreSQL protocol',
    ),

  REDIS_URL: z
    .string()
    .url()
    .refine(
      (value) => /^rediss?:\/\//.test(value),
      'Must use the Redis protocol',
    ),
});

export type Env = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): Env {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    const fields = [
      ...new Set(result.error.issues.map((issue) => issue.path.join('.'))),
    ];

    throw new Error(`Invalid environment variables: ${fields.join(', ')}`);
  }

  return result.data;
}
