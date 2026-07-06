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
  const payload = await requireAuth(event);
  const id = Number(getRouterParam(event, "id"));
  const doc = await prisma.document.findUnique({ where: { id }, include: { user: { select: { id: true, nom: true, prenom: true } } } });
  if (!doc) throw createError({ statusCode: 404, message: "Document introuvable" });
  const isAdminOrResp = ["admin", "responsable"].includes(payload.role);
  if (!isAdminOrResp && doc.userId !== Number(payload.sub)) throw createError({ statusCode: 403, message: "Acc\xE8s refus\xE9" });
  return doc;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
