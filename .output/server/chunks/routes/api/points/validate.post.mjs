import { d as defineEventHandler, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
import { r as requireAdmin, l as logAudit } from '../../../_/auth.mjs';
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

const validateSchema = z.object({
  transactionId: z.number().int()
});
const validate_post = defineEventHandler(async (event) => {
  const actor = await requireAdmin(event);
  const body = await readBody(event);
  const result = validateSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const transaction = await prisma.pointTransaction.update({
    where: { id: result.data.transactionId },
    data: { validatedById: Number(actor.sub), validatedAt: /* @__PURE__ */ new Date() }
  });
  await logAudit({ actorId: Number(actor.sub), action: "update", entity: "PointTransaction", entityId: transaction.id, details: { validated: true } });
  return transaction;
});

export { validate_post as default };
//# sourceMappingURL=validate.post.mjs.map
