import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../../nitro/nitro.mjs';
import { a as requireAuth, l as logAudit } from '../../../../_/auth.mjs';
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

const index_delete = defineEventHandler(async (event) => {
  const payload = await requireAuth(event);
  const id = Number(getRouterParam(event, "id"));
  const reg = await prisma.planningRegistration.findUnique({ where: { id } });
  if (!reg) throw createError({ statusCode: 404, message: "Inscription introuvable" });
  const isAdminOrResp = ["admin", "responsable"].includes(payload.role);
  if (!isAdminOrResp && reg.userId !== Number(payload.sub)) throw createError({ statusCode: 403, message: "Acc\xE8s refus\xE9" });
  await prisma.planningRegistration.delete({ where: { id } });
  await logAudit({ actorId: Number(payload.sub), action: "delete", entity: "PlanningRegistration", entityId: id });
  return { message: "Inscription supprim\xE9e" };
});

export { index_delete as default };
//# sourceMappingURL=index.delete.mjs.map
