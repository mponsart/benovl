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
  const threads = await prisma.messageThread.findMany({
    where: {
      participants: { some: { userId } }
    },
    include: {
      participants: {
        include: { user: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } } }
      },
      messages: {
        orderBy: { createdAt: "desc" },
        take: 1,
        include: { sender: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } } }
      }
    },
    orderBy: { updatedAt: "desc" }
  });
  const threadIds = threads.map((t) => t.id);
  if (threadIds.length === 0) return [];
  const unreadRows = await prisma.message.groupBy({
    by: ["threadId"],
    where: { threadId: { in: threadIds }, senderId: { not: userId }, isRead: false },
    _count: { _all: true }
  });
  const unreadMap = new Map(unreadRows.map((r) => [r.threadId, r._count._all]));
  return threads.map((thread) => {
    var _a;
    return { ...thread, unreadCount: (_a = unreadMap.get(thread.id)) != null ? _a : 0 };
  });
});

export { index_get as default };
//# sourceMappingURL=index.get5.mjs.map
