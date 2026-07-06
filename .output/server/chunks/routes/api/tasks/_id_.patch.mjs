import { d as defineEventHandler, g as getRouterParam, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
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

const updateSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional().nullable(),
  status: z.enum(["todo", "in_progress", "review", "done"]).optional(),
  priority: z.enum(["low", "medium", "high", "urgent"]).optional(),
  assignedToId: z.number().optional().nullable(),
  poleId: z.number().optional().nullable(),
  dueDate: z.string().optional().nullable(),
  isCollective: z.boolean().optional()
});
const _id__patch = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = updateSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const { dueDate, ...rest } = result.data;
  const task = await prisma.task.update({
    where: { id },
    data: {
      ...rest,
      ...dueDate !== void 0 ? { dueDate: dueDate ? new Date(dueDate) : null } : {}
    },
    include: {
      createdBy: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } },
      assignedTo: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } },
      pole: true
    }
  });
  await logAudit({ actorId: Number(actor.sub), action: "update", entity: "Task", entityId: id });
  return task;
});

export { _id__patch as default };
//# sourceMappingURL=_id_.patch.mjs.map
