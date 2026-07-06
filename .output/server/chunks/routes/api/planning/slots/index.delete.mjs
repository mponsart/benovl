import { d as defineEventHandler, g as getRouterParam } from '../../../../nitro/nitro.mjs';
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

const index_delete = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const id = Number(getRouterParam(event, "id"));
  await prisma.planningSlot.delete({ where: { id } });
  await logAudit({ actorId: Number(actor.sub), action: "delete", entity: "PlanningSlot", entityId: id });
  return { message: "Cr\xE9neau supprim\xE9" };
});

export { index_delete as default };
//# sourceMappingURL=index.delete.mjs.map
