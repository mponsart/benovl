import { d as defineEventHandler, g as getRouterParam, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
import { r as requireAdmin } from '../../../_/auth.mjs';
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

const updateSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional().nullable()
});
const index_put = defineEventHandler(async (event) => {
  await requireAdmin(event);
  const id = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = updateSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  return await prisma.pole.update({ where: { id }, data: result.data });
});

export { index_put as default };
//# sourceMappingURL=index.put.mjs.map
