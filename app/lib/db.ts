import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrisma() {
  const rawConnectionString = process.env.POSTGRES_PRISMA_URL || process.env.DATABASE_URL;
  if (!rawConnectionString) throw new Error('POSTGRES_PRISMA_URL or DATABASE_URL is required');

  // pg-connection-string currently treats these legacy modes as verify-full.
  // Make that behavior explicit so local development doesn't show its SSL warning.
  const connectionUrl = new URL(rawConnectionString);
  const sslMode = connectionUrl.searchParams.get('sslmode');
  if (sslMode && ['prefer', 'require', 'verify-ca'].includes(sslMode)) {
    connectionUrl.searchParams.set('sslmode', 'verify-full');
  }

  return new PrismaClient({ adapter: new PrismaPg({ connectionString: connectionUrl.toString() }) });
}

export const prisma = globalForPrisma.prisma ?? createPrisma();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
