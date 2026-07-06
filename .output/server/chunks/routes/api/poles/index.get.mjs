import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../nitro/nitro.mjs';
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
  const id = Number(getRouterParam(event, "id"));
  const pole = await prisma.pole.findUnique({ where: { id }, include: { users: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true }, orderBy: { nom: "asc" } } } });
  if (!pole) throw createError({ statusCode: 404, message: "P\xF4le introuvable" });
  return pole;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
