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

const clockOut_post = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const userId = Number(actor.sub);
  const openEntry = await prisma.timeEntry.findFirst({
    where: { userId, clockOut: null },
    orderBy: { clockIn: "desc" }
  });
  if (!openEntry) {
    throw createError({ statusCode: 400, message: "Aucun pointage d'entr\xE9e actif trouv\xE9." });
  }
  const clockOut = /* @__PURE__ */ new Date();
  const durationMs = clockOut.getTime() - openEntry.clockIn.getTime();
  const durationHours = durationMs / (1e3 * 60 * 60);
  const MAX_HOURS_WITHOUT_BREAK = 6;
  const status = durationHours > MAX_HOURS_WITHOUT_BREAK && openEntry.breakMinutes === 0 ? "anomaly" : "validated";
  const entry = await prisma.timeEntry.update({
    where: { id: openEntry.id },
    data: { clockOut, status }
  });
  await logAudit({ actorId: userId, action: "update", entity: "TimeEntry", entityId: entry.id, details: { type: "clock-out", status } });
  return entry;
});

export { clockOut_post as default };
//# sourceMappingURL=clock-out.post.mjs.map
