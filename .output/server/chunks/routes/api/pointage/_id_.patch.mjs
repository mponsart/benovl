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
  clockIn: z.string().datetime().optional(),
  clockOut: z.string().datetime().optional().nullable(),
  breakMinutes: z.number().int().min(0).optional(),
  note: z.string().optional().nullable(),
  status: z.enum(["pending", "validated", "anomaly"]).optional()
});
const _id__patch = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = updateSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const { clockIn, clockOut, ...rest } = result.data;
  const entry = await prisma.timeEntry.update({
    where: { id },
    data: {
      ...rest,
      ...clockIn ? { clockIn: new Date(clockIn) } : {},
      ...clockOut !== void 0 ? { clockOut: clockOut ? new Date(clockOut) : null } : {}
    }
  });
  await logAudit({ actorId: Number(actor.sub), action: "update", entity: "TimeEntry", entityId: id, details: { correction: true } });
  return entry;
});

export { _id__patch as default };
//# sourceMappingURL=_id_.patch.mjs.map
