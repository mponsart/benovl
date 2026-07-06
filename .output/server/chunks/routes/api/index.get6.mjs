import { d as defineEventHandler, a as getQuery } from '../../nitro/nitro.mjs';
import { a as requireAuth } from '../../_/auth.mjs';
import { p as prisma } from '../../_/client.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'jose';
import '@prisma/client';
import '@prisma/adapter-libsql';
import '@libsql/client';

const index_get = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const isAdmin = ["admin", "responsable"].includes(actor.role);
  const query = getQuery(event);
  const userId = query.userId ? Number(query.userId) : void 0;
  const entries = await prisma.timeEntry.findMany({
    where: isAdmin ? userId ? { userId } : {} : { userId: Number(actor.sub) },
    include: {
      user: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } }
    },
    orderBy: { clockIn: "desc" },
    take: 50
  });
  return entries;
});

export { index_get as default };
//# sourceMappingURL=index.get6.mjs.map
