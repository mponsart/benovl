import { d as defineEventHandler, a as getQuery } from '../../nitro/nitro.mjs';
import { r as requireAdmin } from '../../_/auth.mjs';
import { p as prisma } from '../../_/client.mjs';
import { p as parseAuditDetails } from '../../_/json.mjs';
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
  await requireAdmin(event);
  const query = getQuery(event);
  const page = Math.max(1, Number(query.page || 1));
  const perPage = Math.min(100, Number(query.perPage || 20));
  const skip = (page - 1) * perPage;
  const [logs, total] = await Promise.all([
    prisma.auditLog.findMany({
      skip,
      take: perPage,
      include: {
        actor: { select: { id: true, nom: true, prenom: true, email: true } },
        target: { select: { id: true, nom: true, prenom: true, email: true } }
      },
      orderBy: { createdAt: "desc" }
    }),
    prisma.auditLog.count()
  ]);
  return {
    logs: logs.map((l) => ({ ...l, details: parseAuditDetails(l.details) })),
    total,
    page,
    perPage,
    totalPages: Math.ceil(total / perPage)
  };
});

export { index_get as default };
//# sourceMappingURL=index.get2.mjs.map
