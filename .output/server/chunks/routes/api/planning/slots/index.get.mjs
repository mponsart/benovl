import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../../nitro/nitro.mjs';
import { a as requireAuth } from '../../../../_/auth.mjs';
import { p as prisma } from '../../../../_/client.mjs';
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
  const slot = await prisma.planningSlot.findUnique({
    where: { id },
    include: { pole: true, registrations: { include: { user: { select: { id: true, nom: true, prenom: true, email: true } } } }, _count: { select: { registrations: true } } }
  });
  if (!slot) throw createError({ statusCode: 404, message: "Cr\xE9neau introuvable" });
  return slot;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
