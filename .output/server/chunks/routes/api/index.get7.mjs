import { d as defineEventHandler } from '../../nitro/nitro.mjs';
import { a as requireAuth } from '../../_/auth.mjs';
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

const index_get = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const userId = Number(actor.sub);
  const transactions = await prisma.pointTransaction.findMany({
    where: { userId },
    include: {
      validatedBy: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } }
    },
    orderBy: { createdAt: "desc" }
  });
  const balance = transactions.reduce((sum, t) => t.type === "credit" ? sum + t.amount : sum - t.amount, 0);
  return { balance, transactions };
});

export { index_get as default };
//# sourceMappingURL=index.get7.mjs.map
