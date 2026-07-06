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

const _id__get = defineEventHandler(async (event) => {
  await requireAuth(event);
  const id = Number(getRouterParam(event, "id"));
  const posting = await prisma.jobPosting.findUnique({
    where: { id },
    include: {
      pole: true,
      createdBy: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } },
      applications: {
        include: { assignedTo: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } } },
        orderBy: { createdAt: "desc" }
      }
    }
  });
  if (!posting) throw createError({ statusCode: 404, message: "Offre introuvable" });
  return posting;
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
