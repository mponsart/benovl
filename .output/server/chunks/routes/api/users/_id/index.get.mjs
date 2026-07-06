import { d as defineEventHandler, g as getRouterParam } from '../../../../nitro/nitro.mjs';
import { a as requireAuth } from '../../../../_/auth.mjs';
import { p as prisma } from '../../../../_/client.mjs';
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
  const userId = Number(getRouterParam(event, "id"));
  const skills = await prisma.skill.findMany({
    where: { userId },
    orderBy: { name: "asc" }
  });
  return skills;
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
