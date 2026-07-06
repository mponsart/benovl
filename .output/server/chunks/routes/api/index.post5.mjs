import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
import { r as requireAdmin } from '../../_/auth.mjs';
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

const poleSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional().nullable()
});
const index_post = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const body = await readBody(event);
  const result = poleSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const existing = await prisma.pole.findUnique({ where: { name: result.data.name } });
  if (existing) throw createError({ statusCode: 409, message: "P\xF4le d\xE9j\xE0 existant" });
  return await prisma.pole.create({ data: result.data });
});

export { index_post as default };
//# sourceMappingURL=index.post5.mjs.map
