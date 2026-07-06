import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
import { r as requireAdmin, l as logAudit } from '../../_/auth.mjs';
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

const announcementSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  type: z.enum(["global", "pole"]).default("global"),
  poleId: z.number().optional().nullable(),
  isPinned: z.boolean().default(false)
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const body = await readBody(event);
  const result = announcementSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const announcement = await prisma.announcement.create({ data: result.data, include: { pole: true } });
  await logAudit({ actorId: Number(actor.sub), action: "create", entity: "Announcement", entityId: announcement.id, details: { title: announcement.title } });
  return announcement;
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
