import { d as defineEventHandler, g as getRouterParam, f as getHeader } from '../../../../nitro/nitro.mjs';
import nodeCrypto from 'node:crypto';
import { r as requireAdmin, l as logAudit } from '../../../../_/auth.mjs';
import { p as prisma } from '../../../../_/client.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:url';
import 'jose';
import '@prisma/client';
import '@prisma/adapter-libsql';
import '@libsql/client';

const invite_post = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const id = Number(getRouterParam(event, "id"));
  const token = nodeCrypto.randomBytes(32).toString("hex");
  const expiry = new Date(Date.now() + 48 * 60 * 60 * 1e3);
  const user = await prisma.user.update({
    where: { id },
    data: { inviteToken: token, inviteExpiry: expiry },
    select: { id: true, email: true, nom: true, prenom: true }
  });
  await logAudit({ actorId: Number(actor.sub), targetId: id, action: "invite", entity: "User", entityId: id });
  const inviteUrl = `${getHeader(event, "origin") || "http://localhost:3000"}/invite?token=${token}`;
  return { inviteUrl, token, expiresAt: expiry, user };
});

export { invite_post as default };
//# sourceMappingURL=invite.post.mjs.map
