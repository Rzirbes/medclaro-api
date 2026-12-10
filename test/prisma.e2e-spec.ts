import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';

import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('PrismaService (integration)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    await app.init();

    prisma = app.get(PrismaService);
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('should resolve PrismaService from the NestJS container', () => {
    expect(prisma).toBeDefined();
    expect(app.get(PrismaService)).toBe(prisma);

    expect(typeof prisma.$connect).toBe('function');
    expect(typeof prisma.$disconnect).toBe('function');
    expect(typeof prisma.$queryRaw).toBe('function');
  });

  it('should execute a real PostgreSQL query', async () => {
    const result = await prisma.$queryRaw<
      { value: number }[]
    >`SELECT 1 AS value`;

    expect(result).toEqual([{ value: 1 }]);
  });

  it('should connect to the isolated test database', async () => {
    const result = await prisma.$queryRaw<
      { database: string; username: string }[]
    >`
      SELECT
        current_database() AS database,
        current_user AS username
    `;

    expect(result).toEqual([
      {
        database: 'medclaro_test',
        username: 'medclaro_test',
      },
    ]);
  });

  describe('pgvector', () => {
    it('should have the vector extension installed', async () => {
      const result = await prisma.$queryRaw<{ version: string }[]>`
      SELECT extversion AS version
      FROM pg_extension
      WHERE extname = 'vector'
    `;

      expect(result).toHaveLength(1);
      expect(result[0].version).toMatch(/^\d+\.\d+\.\d+$/);
    });

    it('should support vector values', async () => {
      const result = await prisma.$queryRaw<
        { dimensions: number; embedding: string }[]
      >`
      SELECT
        vector_dims('[1,2,3]'::vector) AS dimensions,
        '[1,2,3]'::vector::text AS embedding
    `;

      expect(result).toEqual([
        {
          dimensions: 3,
          embedding: '[1,2,3]',
        },
      ]);
    });

    it('should calculate Euclidean distance', async () => {
      const result = await prisma.$queryRaw<{ distance: number }[]>`
      SELECT
        '[0,0,0]'::vector
        <->
        '[3,4,0]'::vector AS distance
    `;

      expect(result[0].distance).toBeCloseTo(5, 6);
    });

    it('should calculate cosine distance and similarity', async () => {
      const result = await prisma.$queryRaw<
        { distance: number; similarity: number }[]
      >`
      SELECT
        ('[1,0,0]'::vector <=> '[2,0,0]'::vector)
          AS distance,
        1 - ('[1,0,0]'::vector <=> '[2,0,0]'::vector)
          AS similarity
    `;

      expect(result[0].distance).toBeCloseTo(0, 6);
      expect(result[0].similarity).toBeCloseTo(1, 6);
    });

    it('should rank vectors by cosine distance', async () => {
      const result = await prisma.$queryRaw<{ id: number; distance: number }[]>`
      WITH embeddings(id, embedding) AS (
        VALUES
          (1, '[1,0,0]'::vector),
          (2, '[1,1,0]'::vector),
          (3, '[0,1,0]'::vector)
      )
      SELECT
        id,
        embedding <=> '[1,0,0]'::vector AS distance
      FROM embeddings
      ORDER BY distance ASC
    `;

      expect(result.map((row) => row.id)).toEqual([1, 2, 3]);

      expect(result[0].distance).toBeCloseTo(0, 6);
      expect(result[1].distance).toBeCloseTo(1 - 1 / Math.sqrt(2), 6);
      expect(result[2].distance).toBeCloseTo(1, 6);
    });
  });
});
