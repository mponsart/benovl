import { d as defineEventHandler, i as getCookie, j as deleteCookie } from '../../../nitro/nitro.mjs';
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

const logout_post = defineEventHandler(async (event) => {
  try {
    const payload = await requireAuth(event);
    const refreshToken = getCookie(event, "refresh_token");
    if (refreshToken) {
      await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
    }
    await logAudit({ actorId: Number(payload.sub), action: "logout", entity: "User", entityId: Number(payload.sub) });
  } catch {
  }
  deleteCookie(event, "access_token", { path: "/" });
  deleteCookie(event, "refresh_token", { path: "/" });
  return { message: "D\xE9connect\xE9 avec succ\xE8s" };
});

export { logout_post as default };
//# sourceMappingURL=logout.post.mjs.map
