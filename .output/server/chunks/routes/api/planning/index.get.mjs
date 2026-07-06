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
  const payload = await requireAuth(event);
  const query = getQuery(event);
  const slotId = query.slotId ? Number(query.slotId) : void 0;
  const userId = query.userId ? Number(query.userId) : void 0;
  const isAdminOrResp = ["admin", "responsable"].includes(payload.role);
  const registrations = await prisma.planningRegistration.findMany({
    where: {
      ...slotId ? { slotId } : {},
      ...userId ? { userId } : !isAdminOrResp ? { userId: Number(payload.sub) } : {}
    },
    include: {
      user: { select: { id: true, nom: true, prenom: true, email: true } },
      slot: { include: { pole: true } }
    },
    orderBy: { createdAt: "desc" }
  });
  return registrations;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
