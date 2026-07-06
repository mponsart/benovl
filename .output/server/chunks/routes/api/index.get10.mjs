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
  const priority = query.priority ? String(query.priority) : void 0;
  const assignedToId = query.assignedToId ? Number(query.assignedToId) : void 0;
  const poleId = query.poleId ? Number(query.poleId) : void 0;
  const isCollective = query.isCollective !== void 0 ? query.isCollective === "true" : void 0;
  const where = {};
  if (status) where.status = status;
  if (priority) where.priority = priority;
  if (assignedToId) where.assignedToId = assignedToId;
  if (poleId) where.poleId = poleId;
  if (isCollective !== void 0) where.isCollective = isCollective;
  const tasks = await prisma.task.findMany({
    where,
    include: {
      createdBy: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } },
      assignedTo: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } },
      pole: true
    },
    orderBy: { createdAt: "desc" }
  });
  return tasks;
});

export { index_get as default };
//# sourceMappingURL=index.get10.mjs.map
