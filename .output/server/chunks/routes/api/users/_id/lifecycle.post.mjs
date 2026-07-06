import { d as defineEventHandler, g as getRouterParam, r as readBody, c as createError } from '../../../../nitro/nitro.mjs';
import { z } from 'zod';
import { d as requireAdminOrResponsable, l as logAudit } from '../../../../_/auth.mjs';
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

const lifecycleSchema = z.object({
  toStatus: z.enum(["actif", "pause", "suspendu", "sorti"]),
  reason: z.string().optional().nullable()
});
const lifecycle_post = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const userId = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = lifecycleSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw createError({ statusCode: 404, message: "Utilisateur introuvable" });
  const fromStatus = user.lifecycle;
  await prisma.user.update({ where: { id: userId }, data: { lifecycle: result.data.toStatus } });
  const event_ = await prisma.lifecycleEvent.create({
    data: {
      userId,
      fromStatus,
      toStatus: result.data.toStatus,
      reason: result.data.reason,
      changedById: Number(actor.sub)
    }
  });
  await logAudit({ actorId: Number(actor.sub), targetId: userId, action: "update", entity: "LifecycleEvent", entityId: event_.id, details: { from: fromStatus, to: result.data.toStatus } });
  return event_;
});

export { lifecycle_post as default };
//# sourceMappingURL=lifecycle.post.mjs.map
