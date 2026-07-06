import { d as defineEventHandler, g as getRouterParam } from '../../../../nitro/nitro.mjs';
import { d as requireAdminOrResponsable } from '../../../../_/auth.mjs';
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

const lifecycleEvents_get = defineEventHandler(async (event) => {
  await requireAdminOrResponsable(event);
  const userId = Number(getRouterParam(event, "id"));
  const events = await prisma.lifecycleEvent.findMany({
    where: { userId },
    include: {
      changedBy: { omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true } }
    },
    orderBy: { createdAt: "desc" }
  });
  return events;
});

export { lifecycleEvents_get as default };
//# sourceMappingURL=lifecycle-events.get.mjs.map
