import { d as defineEventHandler, r as readBody, c as createError, f as getHeader } from '../../../nitro/nitro.mjs';
import nodeCrypto from 'node:crypto';
import { z } from 'zod';
import { p as prisma } from '../../../_/client.mjs';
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

const schema = z.object({
  email: z.string().email("Email invalide")
});
const forgotPassword_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const result = schema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const { email } = result.data;
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
  if (!user) {
    return { message: "Si cet email est enregistr\xE9, un lien de r\xE9initialisation a \xE9t\xE9 envoy\xE9." };
  }
  const token = nodeCrypto.randomBytes(32).toString("hex");
  const expiry = new Date(Date.now() + 60 * 60 * 1e3);
  await prisma.user.update({
    where: { id: user.id },
    data: { resetToken: token, resetExpiry: expiry }
  });
  `${getHeader(event, "origin") || "http://localhost:3000"}/reset-password?token=${token}`;
  const response = {
    message: "Si cet email est enregistr\xE9, un lien de r\xE9initialisation a \xE9t\xE9 envoy\xE9."
  };
  return response;
});

export { forgotPassword_post as default };
//# sourceMappingURL=forgot-password.post.mjs.map
