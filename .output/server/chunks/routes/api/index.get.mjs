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
  const type = query.type ? String(query.type) : void 0;
  const poleId = query.poleId ? Number(query.poleId) : void 0;
  const announcements = await prisma.announcement.findMany({
    where: {
      ...type ? { type } : {},
      ...poleId ? { poleId } : {}
    },
    include: { pole: true },
    orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }]
  });
  return announcements;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
