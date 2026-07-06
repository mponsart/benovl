import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';
import { createClient } from '@libsql/client';

var _a;
const globalForPrisma = globalThis;
function createPrismaClient() {
  const log = ["error"];
  if (process.env.TURSO_DATABASE_URL) {
    const libsql = createClient({
      url: process.env.TURSO_DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN
    });
    const adapter = new PrismaLibSQL(libsql);
    return new PrismaClient({ adapter, log });
  }
  return new PrismaClient({ log });
}
const prisma = (_a = globalForPrisma.prisma) != null ? _a : createPrismaClient();

export { prisma as p };
//# sourceMappingURL=client.mjs.map
