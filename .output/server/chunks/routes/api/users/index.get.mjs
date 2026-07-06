import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../nitro/nitro.mjs';
import { d as requireAdminOrResponsable } from '../../../_/auth.mjs';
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
  await requireAdminOrResponsable(event);
  const id = Number(getRouterParam(event, "id"));
  const user = await prisma.user.findUnique({
    where: { id },
    include: { pole: true, registrations: { include: { slot: true }, orderBy: { createdAt: "desc" }, take: 10 }, documents: { orderBy: { createdAt: "desc" }, take: 10 } },
    omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true }
  });
  if (!user) throw createError({ statusCode: 404, message: "Utilisateur introuvable" });
  return user;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
