import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../../nitro/nitro.mjs';
import { r as requireAdmin, l as logAudit } from '../../../../_/auth.mjs';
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

const deactivate_post = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const id = Number(getRouterParam(event, "id"));
  if (Number(actor.sub) === id) throw createError({ statusCode: 400, message: "Vous ne pouvez pas d\xE9sactiver votre propre compte" });
  const user = await prisma.user.update({
    where: { id },
    data: { status: "suspendu" },
    select: { id: true, email: true, status: true }
  });
  await prisma.refreshToken.deleteMany({ where: { userId: id } });
  await logAudit({ actorId: Number(actor.sub), targetId: id, action: "update", entity: "User", entityId: id, details: { status: "suspendu" } });
  return user;
});

export { deactivate_post as default };
//# sourceMappingURL=deactivate.post.mjs.map
