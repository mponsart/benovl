import { d as defineEventHandler, r as readBody, c as createError } from '../../nitro/nitro.mjs';
import { z } from 'zod';
import { d as requireAdminOrResponsable, l as logAudit } from '../../_/auth.mjs';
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

const docSchema = z.object({
  name: z.string().min(1),
  filename: z.string().min(1),
  type: z.enum(["attestation", "convention", "autre"]).default("autre"),
  userId: z.number().optional().nullable(),
  size: z.number().optional().nullable(),
  mimeType: z.string().optional().nullable()
});
const index_post = defineEventHandler(async (event) => {
  const actor = await requireAdminOrResponsable(event);
  const body = await readBody(event);
  const result = docSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const doc = await prisma.document.create({ data: result.data, include: { user: { select: { id: true, nom: true, prenom: true } } } });
  await logAudit({ actorId: Number(actor.sub), action: "create", entity: "Document", entityId: doc.id, details: { name: doc.name } });
  return doc;
});

export { index_post as default };
//# sourceMappingURL=index.post2.mjs.map
