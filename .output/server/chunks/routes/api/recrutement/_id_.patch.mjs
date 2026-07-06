import { d as defineEventHandler, g as getRouterParam, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
import { d as requireAdminOrResponsable, l as logAudit } from '../../../_/auth.mjs';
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
  description: z.string().min(1).optional(),
  status: z.enum(["draft", "published", "closed"]).optional(),
  poleId: z.number().optional().nullable(),
  slots: z.number().int().min(1).optional()
});
const _id__patch = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = updateSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const posting = await prisma.jobPosting.update({
    where: { id },
    data: result.data,
    include: { pole: true }
  });
  await logAudit({ actorId: Number(actor.sub), action: "update", entity: "JobPosting", entityId: id });
  return posting;
});

export { _id__patch as default };
//# sourceMappingURL=_id_.patch.mjs.map
