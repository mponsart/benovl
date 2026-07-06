import { d as defineEventHandler, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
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

const regSchema = z.object({
  slotId: z.number().int(),
  userId: z.number().int().optional(),
  status: z.enum(["inscrit", "confirme", "absent"]).default("inscrit")
});
const index_post = defineEventHandler(async (event) => {
  const payload = await requireAuth(event);
  const body = await readBody(event);
  const result = regSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const isAdminOrResp = ["admin", "responsable"].includes(payload.role);
  const targetUserId = isAdminOrResp && result.data.userId ? result.data.userId : Number(payload.sub);
  const slot = await prisma.planningSlot.findUnique({ where: { id: result.data.slotId }, include: { _count: { select: { registrations: true } } } });
  if (!slot) throw createError({ statusCode: 404, message: "Cr\xE9neau introuvable" });
  if (!slot.openForSelfRegistration && !isAdminOrResp) throw createError({ statusCode: 403, message: "Inscription non ouverte" });
  if (slot._count.registrations >= slot.maxCapacity) throw createError({ statusCode: 400, message: "Cr\xE9neau complet" });
  const existing = await prisma.planningRegistration.findUnique({ where: { userId_slotId: { userId: targetUserId, slotId: result.data.slotId } } });
  if (existing) throw createError({ statusCode: 409, message: "D\xE9j\xE0 inscrit \xE0 ce cr\xE9neau" });
  const reg = await prisma.planningRegistration.create({
    data: { userId: targetUserId, slotId: result.data.slotId, status: isAdminOrResp ? result.data.status : "inscrit" },
    include: { user: { select: { id: true, nom: true, prenom: true, email: true } }, slot: true }
  });
  await logAudit({ actorId: Number(payload.sub), targetId: targetUserId, action: "create", entity: "PlanningRegistration", entityId: reg.id });
  return reg;
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
