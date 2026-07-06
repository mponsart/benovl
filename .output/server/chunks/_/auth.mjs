import { f as getHeader, i as getCookie, c as createError, k as verifyAccessToken } from '../nitro/nitro.mjs';
import { p as prisma } from './client.mjs';

async function requireAuth(event) {
  var _a;
  const authHeader = getHeader(event, "authorization");
  let token;
  if (authHeader == null ? void 0 : authHeader.startsWith("Bearer ")) {
    token = authHeader.slice(7);
  } else {
    token = (_a = getCookie(event, "access_token")) != null ? _a : void 0;
  }
  if (!token) {
    throw createError({ statusCode: 401, message: "Non authentifi\xE9" });
  }
  try {
    const payload = await verifyAccessToken(token);
    return payload;
  } catch {
    throw createError({ statusCode: 401, message: "Token invalide ou expir\xE9" });
  }
}
async function requireRole(event, roles) {
  const payload = await requireAuth(event);
  if (!roles.includes(payload.role)) {
    throw createError({ statusCode: 403, message: "Acc\xE8s refus\xE9" });
  }
  return payload;
}
async function requireAdmin(event) {
  return requireRole(event, ["admin"]);
}
async function requireAdminOrResponsable(event) {
  return requireRole(event, ["admin", "responsable"]);
}
async function logAudit(params) {
  var _a, _b, _c, _d;
  try {
    await prisma.auditLog.create({
      data: {
        actorId: (_a = params.actorId) != null ? _a : null,
        targetId: (_b = params.targetId) != null ? _b : null,
        action: params.action,
        entity: params.entity,
        entityId: (_c = params.entityId) != null ? _c : null,
        details: params.details != null ? JSON.stringify(params.details) : null,
        ipAddress: (_d = params.ipAddress) != null ? _d : null
      }
    });
  } catch (e) {
    console.error("Audit log error:", e);
  }
}
const loginAttempts = /* @__PURE__ */ new Map();
function checkRateLimit(ip, maxAttempts = 5, windowMs = 15 * 60 * 1e3) {
  const now = Date.now();
  const attempts = loginAttempts.get(ip);
  if (attempts) {
    if (now - attempts.lastAttempt > windowMs) {
      loginAttempts.set(ip, { count: 1, lastAttempt: now });
    } else {
      attempts.count++;
      attempts.lastAttempt = now;
      if (attempts.count > maxAttempts) {
        throw createError({
          statusCode: 429,
          message: "Trop de tentatives. R\xE9essayez dans 15 minutes."
        });
      }
    }
  } else {
    loginAttempts.set(ip, { count: 1, lastAttempt: now });
  }
}
function clearRateLimit(ip) {
  loginAttempts.delete(ip);
}

export { requireAuth as a, clearRateLimit as b, checkRateLimit as c, requireAdminOrResponsable as d, logAudit as l, requireAdmin as r };
//# sourceMappingURL=auth.mjs.map
