import { d as defineEventHandler, a as getQuery } from '../../nitro/nitro.mjs';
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
  await requireAuth(event);
  const query = getQuery(event);
  const status = query.status ? String(query.status) : void 0;
  const postings = await prisma.jobPosting.findMany({
    where: status ? { status } : {},
    include: {
      pole: true,
      createdBy: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } },
      _count: { select: { applications: true } }
    },
    orderBy: { createdAt: "desc" }
  });
  return postings;
});

export { index_get as default };
//# sourceMappingURL=index.get9.mjs.map
