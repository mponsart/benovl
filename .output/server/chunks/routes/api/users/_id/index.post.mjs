import { d as defineEventHandler, g as getRouterParam, r as readBody, c as createError } from '../../../../nitro/nitro.mjs';
import { z } from 'zod';
import { d as requireAdminOrResponsable, l as logAudit } from '../../../../_/auth.mjs';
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

const skillSchema = z.object({
  name: z.string().min(1),
  level: z.enum(["debutant", "intermediaire", "avance", "expert"]),
  category: z.string().optional().nullable(),
  obtainedAt: z.string().optional().nullable()
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const userId = Number(getRouterParam(event, "id"));
  const body = await readBody(event);
  const result = skillSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const { obtainedAt, ...rest } = result.data;
  const skill = await prisma.skill.create({
    data: {
      ...rest,
      userId,
      obtainedAt: obtainedAt ? new Date(obtainedAt) : null
    }
  });
  await logAudit({ actorId: Number(actor.sub), targetId: userId, action: "create", entity: "Skill", entityId: skill.id, details: { name: skill.name } });
  return skill;
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
