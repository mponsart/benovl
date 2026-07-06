import { d as defineEventHandler, r as readBody, c as createError } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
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

const appSchema = z.object({
  jobPostingId: z.number().int(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional().nullable(),
  coverLetter: z.string().optional().nullable()
});
const index_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const result = appSchema.safeParse(body);
  if (!result.success) throw createError({ statusCode: 400, message: result.error.errors[0].message });
  const posting = await prisma.jobPosting.findUnique({ where: { id: result.data.jobPostingId } });
  if (!posting || posting.status !== "published") {
    throw createError({ statusCode: 400, message: "Offre non disponible" });
  }
  const application = await prisma.application.create({
    data: result.data
  });
  return application;
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
