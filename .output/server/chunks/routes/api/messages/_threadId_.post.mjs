import { d as defineEventHandler, g as getRouterParam, c as createError, r as readBody } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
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

const messageSchema = z.object({
  content: z.string().min(1)
});
const _threadId__post = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const threadId = Number(getRouterParam(event, "threadId"));
  const userId = Number(actor.sub);
  const thread = await prisma.messageThread.findUnique({
    where: { id: threadId },
    include: { participants: true }
  });
  if (!thread) throw createError({ statusCode: 404, message: "Thread introuvable" });
  const isParticipant = thread.participants.some((p) => p.userId === userId);
  if (!isParticipant) throw createError({ statusCode: 403, message: "Acc\xE8s refus\xE9" });
  const body = await readBody(event);
  const result = messageSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const message = await prisma.message.create({
    data: { threadId, senderId: userId, content: result.data.content },
    include: { sender: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } } }
  });
  await prisma.messageThread.update({ where: { id: threadId }, data: { updatedAt: /* @__PURE__ */ new Date() } });
  return message;
});

export { _threadId__post as default };
//# sourceMappingURL=_threadId_.post.mjs.map
