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

const updateRegSchema = z.object({
  status: z.enum(["inscrit", "confirme", "absent"])
});
const index_put = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = updateRegSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const reg = await prisma.planningRegistration.update({
    where: { id },
    data: result.data,
    include: { user: { select: { id: true, nom: true, prenom: true } }, slot: true }
  });
  await logAudit({ actorId: Number(actor.sub), action: "update", entity: "PlanningRegistration", entityId: id, details: result.data });
  return reg;
});

export { index_put as default };
//# sourceMappingURL=index.put.mjs.map
