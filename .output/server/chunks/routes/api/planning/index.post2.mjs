import { d as defineEventHandler, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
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

const slotSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional().nullable(),
  startAt: z.string().datetime(),
  endAt: z.string().datetime(),
  location: z.string().optional().nullable(),
  maxCapacity: z.number().int().min(1).default(10),
  poleId: z.number().optional().nullable(),
  openForSelfRegistration: z.boolean().default(false)
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const body = await readBody(event);
  const result = slotSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const slot = await prisma.planningSlot.create({
    data: { ...result.data, startAt: new Date(result.data.startAt), endAt: new Date(result.data.endAt) },
    include: { pole: true }
  });
  await logAudit({ actorId: Number(actor.sub), action: "create", entity: "PlanningSlot", entityId: slot.id, details: { title: slot.title } });
  return slot;
});

export { index_post as default };
//# sourceMappingURL=index.post2.mjs.map
