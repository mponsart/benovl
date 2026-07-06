import { d as defineEventHandler, g as getRouterParam, c as createError } from '../../../nitro/nitro.mjs';
import { a as requireAuth } from '../../../_/auth.mjs';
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

const _threadId__get = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const threadId = Number(getRouterParam(event, "threadId"));
  const userId = Number(actor.sub);
  const thread = await prisma.messageThread.findUnique({
    where: { id: threadId },
    include: {
      participants: {
        include: { user: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } } }
      },
      messages: {
        include: { sender: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } } },
        orderBy: { createdAt: "asc" }
      }
    }
  });
  if (!thread) throw createError({ statusCode: 404, message: "Thread introuvable" });
  const isParticipant = thread.participants.some((p) => p.userId === userId);
  if (!isParticipant) throw createError({ statusCode: 403, message: "Acc\xE8s refus\xE9" });
  await prisma.message.updateMany({
    where: { threadId, senderId: { not: userId }, isRead: false },
    data: { isRead: true }
  });
  await prisma.messageParticipant.updateMany({
    where: { threadId, userId },
    data: { lastReadAt: /* @__PURE__ */ new Date() }
  });
  return thread;
});

export { _threadId__get as default };
//# sourceMappingURL=_threadId_.get.mjs.map
