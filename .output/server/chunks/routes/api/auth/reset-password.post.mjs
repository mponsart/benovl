import { d as defineEventHandler, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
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
const resetPassword_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const result = schema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const { token, password } = result.data;
  const user = await prisma.user.findUnique({ where: { resetToken: token } });
  if (!user || !user.resetExpiry || user.resetExpiry < /* @__PURE__ */ new Date()) {
    throw createError({ statusCode: 400, message: "Lien de r\xE9initialisation invalide ou expir\xE9" });
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashedPassword, resetToken: null, resetExpiry: null }
  });
  await prisma.refreshToken.deleteMany({ where: { userId: user.id } });
  await logAudit({ actorId: user.id, action: "password_reset", entity: "User", entityId: user.id });
  return { message: "Mot de passe r\xE9initialis\xE9 avec succ\xE8s" };
});

export { resetPassword_post as default };
//# sourceMappingURL=reset-password.post.mjs.map
