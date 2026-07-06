import { d as defineEventHandler, c as createError } from '../../../nitro/nitro.mjs';
import { a as requireAuth, l as logAudit } from '../../../_/auth.mjs';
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

const clockIn_post = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const userId = Number(actor.sub);
  const openEntry = await prisma.timeEntry.findFirst({
    where: { userId, clockOut: null }
  });
  if (openEntry) {
    throw createError({ statusCode: 400, message: "Vous \xEAtes d\xE9j\xE0 point\xE9. Effectuez d'abord un pointage de sortie." });
  }
  const entry = await prisma.timeEntry.create({
    data: { userId, clockIn: /* @__PURE__ */ new Date() }
  });
  await logAudit({ actorId: userId, action: "create", entity: "TimeEntry", entityId: entry.id, details: { type: "clock-in" } });
  return entry;
});

export { clockIn_post as default };
//# sourceMappingURL=clock-in.post.mjs.map
