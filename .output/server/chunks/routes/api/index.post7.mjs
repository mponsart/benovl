import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
import { a as requireAuth, l as logAudit } from '../../_/auth.mjs';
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

const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  status: z.enum(["todo", "in_progress", "review", "done"]).default("todo"),
  priority: z.enum(["low", "medium", "high", "urgent"]).default("medium"),
  assignedToId: z.number().optional().nullable(),
  poleId: z.number().optional().nullable(),
  dueDate: z.string().optional().nullable(),
  isCollective: z.boolean().default(false)
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const body = await readBody(event);
  const result = taskSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const { dueDate, ...rest } = result.data;
  const task = await prisma.task.create({
    data: {
      ...rest,
      createdById: Number(actor.sub),
      dueDate: dueDate ? new Date(dueDate) : null
    },
    include: {
      createdBy: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } },
      assignedTo: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } },
      pole: true
    }
  });
  await logAudit({ actorId: Number(actor.sub), action: "create", entity: "Task", entityId: task.id, details: { title: task.title } });
  return task;
});

export { index_post as default };
//# sourceMappingURL=index.post7.mjs.map
