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

const updateSlotSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional().nullable(),
  startAt: z.string().datetime().optional(),
  endAt: z.string().datetime().optional(),
  location: z.string().optional().nullable(),
  maxCapacity: z.number().int().min(1).optional(),
  poleId: z.number().optional().nullable(),
  openForSelfRegistration: z.boolean().optional()
});
const index_put = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = updateSlotSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const data = { ...result.data };
  if (result.data.startAt) data.startAt = new Date(result.data.startAt);
  if (result.data.endAt) data.endAt = new Date(result.data.endAt);
  const slot = await prisma.planningSlot.update({ where: { id }, data, include: { pole: true } });
  await logAudit({ actorId: Number(actor.sub), action: "update", entity: "PlanningSlot", entityId: id });
  return slot;
});

export { index_put as default };
//# sourceMappingURL=index.put.mjs.map
