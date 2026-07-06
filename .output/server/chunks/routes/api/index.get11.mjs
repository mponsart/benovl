import { d as defineEventHandler, a as getQuery } from '../../nitro/nitro.mjs';
import { d as requireAdminOrResponsable } from '../../_/auth.mjs';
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
  await requireAdminOrResponsable(event);
  const query = getQuery(event);
  const search = String(query.search || "");
  const role = query.role ? String(query.role) : void 0;
  const status = query.status ? String(query.status) : void 0;
  const poleId = query.poleId ? Number(query.poleId) : void 0;
  const users = await prisma.user.findMany({
    where: {
      AND: [
        search ? {
          OR: [
            { nom: { contains: search } },
            { prenom: { contains: search } },
            { email: { contains: search } }
          ]
        } : {},
        role ? { role } : {},
        status ? { status } : {},
        poleId ? { poleId } : {}
      ]
    },
    include: { pole: true },
    omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true },
    orderBy: [{ nom: "asc" }, { prenom: "asc" }]
  });
  return users;
});

export { index_get as default };
//# sourceMappingURL=index.get11.mjs.map
