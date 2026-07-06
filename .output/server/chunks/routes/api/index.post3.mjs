import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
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

const threadSchema = z.object({
  participantIds: z.array(z.number().int()).min(1),
  subject: z.string().optional().nullable(),
  message: z.string().min(1)
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAuth(event);
  const body = await readBody(event);
  const result = threadSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const senderId = Number(actor.sub);
  const allParticipantIds = [.../* @__PURE__ */ new Set([senderId, ...result.data.participantIds])];
  const thread = await prisma.messageThread.create({
    data: {
      subject: result.data.subject,
      participants: {
        create: allParticipantIds.map((uid) => ({ userId: uid }))
      },
      messages: {
        create: { senderId, content: result.data.message }
      }
    },
    include: {
      participants: {
        include: { user: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } } }
      },
      messages: {
        include: { sender: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } } }
      }
    }
  });
  return thread;
});

export { index_post as default };
//# sourceMappingURL=index.post3.mjs.map
