import { d as defineEventHandler, a as getQuery } from '../../../nitro/nitro.mjs';
import { a as requireAuth } from '../../../_/auth.mjs';
import { p as prisma } from '../../../_/client.mjs';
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
  await requireAuth(event);
  const query = getQuery(event);
  const from = query.from ? new Date(String(query.from)) : void 0;
  const to = query.to ? new Date(String(query.to)) : void 0;
  const poleId = query.poleId ? Number(query.poleId) : void 0;
  const slots = await prisma.planningSlot.findMany({
    where: {
      ...from || to ? { startAt: { ...from ? { gte: from } : {}, ...to ? { lte: to } : {} } } : {},
      ...poleId ? { poleId } : {}
    },
    include: {
      pole: true,
      registrations: { include: { user: { select: { id: true, nom: true, prenom: true, email: true } } } },
      _count: { select: { registrations: true } }
    },
    orderBy: { startAt: "asc" }
  });
  return slots;
});

export { index_get as default };
//# sourceMappingURL=index.get2.mjs.map
