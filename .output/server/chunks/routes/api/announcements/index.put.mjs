import { d as defineEventHandler, g as getRouterParam, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
import { r as requireAdmin, l as logAudit } from '../../../_/auth.mjs';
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
  content: z.string().min(1).optional(),
  type: z.enum(["global", "pole"]).optional(),
  poleId: z.number().optional().nullable(),
  isPinned: z.boolean().optional()
});
const index_put = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = updateSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const a = await prisma.announcement.update({ where: { id }, data: result.data, include: { pole: true } });
  await logAudit({ actorId: Number(actor.sub), action: "update", entity: "Announcement", entityId: id });
  return a;
});

export { index_put as default };
//# sourceMappingURL=index.put.mjs.map
