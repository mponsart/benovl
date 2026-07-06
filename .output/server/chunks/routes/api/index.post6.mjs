import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
import { d as requireAdminOrResponsable, l as logAudit } from '../../_/auth.mjs';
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

const postingSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  status: z.enum(["draft", "published", "closed"]).default("draft"),
  poleId: z.number().optional().nullable(),
  slots: z.number().int().min(1).default(1)
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const body = await readBody(event);
  const result = postingSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const posting = await prisma.jobPosting.create({
    data: { ...result.data, createdById: Number(actor.sub) },
    include: { pole: true }
  });
  await logAudit({ actorId: Number(actor.sub), action: "create", entity: "JobPosting", entityId: posting.id, details: { title: posting.title } });
  return posting;
});

export { index_post as default };
//# sourceMappingURL=index.post6.mjs.map
