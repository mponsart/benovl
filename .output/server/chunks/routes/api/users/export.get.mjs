import { d as defineEventHandler, l as setHeader } from '../../../nitro/nitro.mjs';
import { d as requireAdminOrResponsable } from '../../../_/auth.mjs';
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

const export_get = defineEventHandler(async (event) => {
  await requireAdminOrResponsable(event);
  const users = await prisma.user.findMany({
    include: { pole: true },
    omit: { password: true, inviteToken: true, inviteExpiry: true, resetToken: true, resetExpiry: true },
    orderBy: [{ nom: "asc" }, { prenom: "asc" }]
  });
  const headers = ["ID", "Nom", "Pr\xE9nom", "Email", "T\xE9l\xE9phone", "R\xF4le", "Statut", "P\xF4le", "Cr\xE9\xE9 le"];
  const rows = users.map((u) => {
    var _a, _b, _c;
    return [
      u.id,
      u.nom,
      u.prenom,
      u.email,
      (_a = u.telephone) != null ? _a : "",
      u.role,
      u.status,
      (_c = (_b = u.pole) == null ? void 0 : _b.name) != null ? _c : "",
      new Date(u.createdAt).toLocaleDateString("fr-FR")
    ];
  });
  const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  setHeader(event, "Content-Type", "text/csv; charset=utf-8");
  setHeader(event, "Content-Disposition", 'attachment; filename="benevoles.csv"');
  return csv;
});

export { export_get as default };
//# sourceMappingURL=export.get.mjs.map
