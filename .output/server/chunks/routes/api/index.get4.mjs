import { d as defineEventHandler } from '../../nitro/nitro.mjs';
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
  const payload = await requireAuth(event);
  const isAdminOrResp = ["admin", "responsable"].includes(payload.role);
  const docs = await prisma.document.findMany({
    where: isAdminOrResp ? {} : { userId: Number(payload.sub) },
    include: { user: { select: { id: true, nom: true, prenom: true } } },
    orderBy: { createdAt: "desc" }
  });
  return docs;
});

export { index_get as default };
//# sourceMappingURL=index.get4.mjs.map
