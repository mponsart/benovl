import { d as defineEventHandler } from '../../nitro/nitro.mjs';
import { a as requireAuth } from '../../_/auth.mjs';
import { p as prisma } from '../../_/client.mjs';
import { p as parseAuditDetails } from '../../_/json.mjs';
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
  const now = /* @__PURE__ */ new Date();
  const [totalUsers, activeUsers, totalSlots, upcomingSlots, totalRegistrations, confirmedRegistrations, absentRegistrations, recentAuditLogs, announcements] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { status: "actif" } }),
    prisma.planningSlot.count(),
    prisma.planningSlot.count({ where: { startAt: { gte: now } } }),
    prisma.planningRegistration.count(),
    prisma.planningRegistration.count({ where: { status: "confirme" } }),
    prisma.planningRegistration.count({ where: { status: "absent" } }),
    prisma.auditLog.findMany({
      take: 10,
      include: { actor: { select: { id: true, nom: true, prenom: true } }, target: { select: { id: true, nom: true, prenom: true } } },
      orderBy: { createdAt: "desc" }
    }),
    prisma.announcement.findMany({
      take: 5,
      include: { pole: true },
      orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }]
    })
  ]);
  return {
    totalUsers,
    activeUsers,
    totalSlots,
    upcomingSlots,
    totalRegistrations,
    confirmedRegistrations,
    absentRegistrations,
    recentAuditLogs: recentAuditLogs.map((l) => ({ ...l, details: parseAuditDetails(l.details) })),
    announcements
  };
});

export { index_get as default };
//# sourceMappingURL=index.get3.mjs.map
