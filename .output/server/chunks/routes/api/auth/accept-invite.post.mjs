import { d as defineEventHandler, r as readBody, c as createError, s as signAccessToken, b as signRefreshToken, e as setCookie } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { l as logAudit } from '../../../_/auth.mjs';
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

const schema = z.object({
  token: z.string().min(1, "Token requis"),
  password: z.string().min(8, "Minimum 8 caract\xE8res")
});
const acceptInvite_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const result = schema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const { token, password } = result.data;
  const user = await prisma.user.findUnique({ where: { inviteToken: token } });
  if (!user || !user.inviteExpiry || user.inviteExpiry < /* @__PURE__ */ new Date()) {
    throw createError({ statusCode: 400, message: "Lien d'invitation invalide ou expir\xE9" });
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: { password: hashedPassword, inviteToken: null, inviteExpiry: null, status: "actif" }
  });
  await logAudit({ actorId: user.id, action: "invite", entity: "User", entityId: user.id });
  const tokenPayload = { sub: String(updatedUser.id), email: updatedUser.email, role: updatedUser.role };
  const accessToken = await signAccessToken(tokenPayload);
  const refreshToken = await signRefreshToken(tokenPayload);
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3);
  await prisma.refreshToken.create({ data: { token: refreshToken, userId: updatedUser.id, expiresAt } });
  setCookie(event, "access_token", accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 15 * 60,
    path: "/"
  });
  setCookie(event, "refresh_token", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60,
    path: "/"
  });
  return { message: "Compte activ\xE9 avec succ\xE8s", accessToken };
});

export { acceptInvite_post as default };
//# sourceMappingURL=accept-invite.post.mjs.map
