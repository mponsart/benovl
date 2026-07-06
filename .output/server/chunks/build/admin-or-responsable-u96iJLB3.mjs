import { g as defineNuxtRouteMiddleware, n as navigateTo } from './server.mjs';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
import 'vue';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'jose';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'vue/server-renderer';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';
import './state-DVSaO_PC.mjs';

const adminOrResponsable = defineNuxtRouteMiddleware(() => {
  const { isAdminOrResponsable } = useAuth();
  if (!isAdminOrResponsable.value) {
    return navigateTo("/dashboard");
  }
});

export { adminOrResponsable as default };
//# sourceMappingURL=admin-or-responsable-u96iJLB3.mjs.map
