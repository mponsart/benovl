import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../nitro/nitro.mjs';
import { a as requireAuth, l as logAudit } from '../../../_/auth.mjs';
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

const _id__delete = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const id = Number(getRouterParam(event, "id"));
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw createError({ statusCode: 404, message: "T\xE2che introuvable" });
  const isAdminOrResponsable = ["admin", "responsable"].includes(actor.role);
  if (!isAdminOrResponsable && task.createdById !== Number(actor.sub)) {
    throw createError({ statusCode: 403, message: "Acc\xE8s refus\xE9" });
  }
  await prisma.task.delete({ where: { id } });
  await logAudit({ actorId: Number(actor.sub), action: "delete", entity: "Task", entityId: id, details: { title: task.title } });
  return { success: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
