import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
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

const transactionSchema = z.object({
  userId: z.number().int(),
  amount: z.number().int().min(1),
  type: z.enum(["credit", "debit"]),
  reason: z.string().min(1),
  month: z.string().regex(/^\d{4}-\d{2}$/, "Format YYYY-MM requis")
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const body = await readBody(event);
  const result = transactionSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const transaction = await prisma.pointTransaction.create({ data: result.data });
  await logAudit({ actorId: Number(actor.sub), targetId: result.data.userId, action: "create", entity: "PointTransaction", entityId: transaction.id, details: { type: result.data.type, amount: result.data.amount } });
  return transaction;
});

export { index_post as default };
//# sourceMappingURL=index.post4.mjs.map
