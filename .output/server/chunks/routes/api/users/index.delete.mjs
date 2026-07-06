import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../nitro/nitro.mjs';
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

const index_delete = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const id = Number(getRouterParam(event, "id"));
  if (Number(actor.sub) === id) throw createError({ statusCode: 400, message: "Vous ne pouvez pas supprimer votre propre compte" });
  await prisma.user.delete({ where: { id } });
  await logAudit({ actorId: Number(actor.sub), targetId: id, action: "delete", entity: "User", entityId: id });
  return { message: "Utilisateur supprim\xE9" };
});

export { index_delete as default };
//# sourceMappingURL=index.delete.mjs.map
