import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { r as requireAdmin, l as logAudit } from '../../_/auth.mjs';
import { p as prisma } from '../../_/client.mjs';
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

const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Minimum 8 caract\xE8res"),
  nom: z.string().min(1),
  prenom: z.string().min(1),
  telephone: z.string().optional(),
  role: z.enum(["admin", "responsable", "benevole"]).default("benevole"),
  status: z.enum(["actif", "suspendu"]).default("actif"),
  poleId: z.number().optional().nullable(),
  notesInternes: z.string().optional().nullable()
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const body = await readBody(event);
  const result = createUserSchema.safeParse(body);
  if (!result.success) {
    throw createError({ statusCode: 400, message: result.error.errors[0].message });
  }
  const { password, ...data } = result.data;
  const hashedPassword = await bcrypt.hash(password, 12);
  const existing = await prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });
  if (existing) throw createError({ statusCode: 409, message: "Email d\xE9j\xE0 utilis\xE9" });
  const user = await prisma.user.create({
    data: {
      ...data,
      email: data.email.toLowerCase(),
      password: hashedPassword
    },
    include: { pole: true },
    omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true }
  });
  await logAudit({ actorId: Number(actor.sub), targetId: user.id, action: "create", entity: "User", entityId: user.id, details: { email: user.email, role: user.role } });
  return user;
});

export { index_post as default };
//# sourceMappingURL=index.post8.mjs.map
