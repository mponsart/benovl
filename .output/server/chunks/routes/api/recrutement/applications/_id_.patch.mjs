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

const updateSchema = z.object({
  status: z.enum(["new", "reviewing", "interview", "accepted", "rejected"]).optional(),
  notes: z.string().optional().nullable(),
  assignedToId: z.number().optional().nullable()
});
const _id__patch = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = updateSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const existing = await prisma.application.findUnique({ where: { id } });
  if (!existing) throw createError({ statusCode: 404, message: "Candidature introuvable" });
  const application = await prisma.application.update({ where: { id }, data: result.data });
  if (result.data.status && result.data.status !== existing.status) {
    await prisma.applicationHistory.create({
      data: {
        applicationId: id,
        userId: Number(actor.sub),
        fromStatus: existing.status,
        toStatus: result.data.status
      }
    });
  }
  await logAudit({ actorId: Number(actor.sub), action: "update", entity: "Application", entityId: id });
  return application;
});

export { _id__patch as default };
//# sourceMappingURL=_id_.patch.mjs.map
