import { d as defineEventHandler, i as getCookie, f as getHeader, c as createError, v as verifyRefreshToken, s as signAccessToken, b as signRefreshToken, e as setCookie } from '../../../nitro/nitro.mjs';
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

const refresh_post = defineEventHandler(async (event) => {
  var _a;
  const refreshToken = (_a = getCookie(event, "refresh_token")) != null ? _a : getHeader(event, "x-refresh-token");
  if (!refreshToken) {
    throw createError({ statusCode: 401, message: "Refresh token manquant" });
  }
  let payload;
  try {
    payload = await verifyRefreshToken(refreshToken);
  } catch {
    throw createError({ statusCode: 401, message: "Refresh token invalide ou expir\xE9" });
  }
  const stored = await prisma.refreshToken.findUnique({ where: { token: refreshToken } });
  if (!stored || stored.expiresAt < /* @__PURE__ */ new Date()) {
    throw createError({ statusCode: 401, message: "Session expir\xE9e" });
  }
  const user = await prisma.user.findUnique({ where: { id: stored.userId } });
  if (!user || user.status === "suspendu") {
    throw createError({ statusCode: 403, message: "Acc\xE8s refus\xE9" });
  }
  const tokenPayload = { sub: String(user.id), email: user.email, role: user.role };
  const newAccessToken = await signAccessToken(tokenPayload);
  const newRefreshToken = await signRefreshToken(tokenPayload);
  await prisma.refreshToken.delete({ where: { id: stored.id } });
  await prisma.refreshToken.create({
    data: { token: newRefreshToken, userId: user.id, expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3) }
  });
  setCookie(event, "access_token", newAccessToken, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 15 * 60, path: "/" });
  setCookie(event, "refresh_token", newRefreshToken, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 7 * 24 * 60 * 60, path: "/" });
  return { accessToken: newAccessToken };
});

export { refresh_post as default };
//# sourceMappingURL=refresh.post.mjs.map
