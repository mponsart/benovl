import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useFetch } from './fetch-D5yiKSYj.mjs';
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
import '@vue/shared';
import './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const page = ref(1);
    const { data, pending } = useFetch(
      "/api/audit",
      {
        query: computed(() => ({ page: page.value, perPage: 25 }))
      },
      "$YhhIGgCGDk"
      /* nuxt-injected */
    );
    const formatDate = (d) => new Date(d).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    const actionIcon = (a) => {
      var _a;
      return (_a = { create: "\u2795", update: "\u270F\uFE0F", delete: "\u{1F5D1}\uFE0F", login: "\u{1F511}", logout: "\u{1F6AA}", invite: "\u{1F4E7}", password_reset: "\u{1F512}" }[a]) != null ? _a : "\u25CF";
    };
    const actionBadge = (a) => {
      var _a;
      return (_a = {
        create: "badge badge-green",
        update: "badge badge-blue",
        delete: "badge badge-red",
        login: "badge badge-purple",
        logout: "badge",
        invite: "badge badge-yellow",
        password_reset: "badge badge-yellow"
      }[a]) != null ? _a : "badge";
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><h1 class="page-title">Journal d&#39;audit</h1><div class="card overflow-hidden">`);
      if (unref(pending)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_b = (_a = unref(data)) == null ? void 0 : _a.logs) == null ? void 0 : _b.length)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F4CB}",
          title: "Aucun log",
          description: "Le journal est vide"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div><div class="overflow-x-auto"><table class="w-full text-sm"><thead class="bg-gray-50 dark:bg-gray-800/50"><tr><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Date</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Action</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Acteur</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell">Entit\xE9</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden lg:table-cell">Cible</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
        ssrRenderList(unref(data).logs, (log) => {
          _push(`<tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"><td class="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">${ssrInterpolate(formatDate(log.createdAt))}</td><td class="px-4 py-3"><span class="${ssrRenderClass(actionBadge(log.action))}">${ssrInterpolate(actionIcon(log.action))} ${ssrInterpolate(log.action)}</span></td><td class="px-4 py-3 text-gray-700 dark:text-gray-300">${ssrInterpolate(log.actor ? `${log.actor.prenom} ${log.actor.nom}` : "Syst\xE8me")}</td><td class="px-4 py-3 text-gray-600 dark:text-gray-400 hidden md:table-cell">${ssrInterpolate(log.entity)}${ssrInterpolate(log.entityId ? ` #${log.entityId}` : "")}</td><td class="px-4 py-3 text-gray-600 dark:text-gray-400 hidden lg:table-cell">${ssrInterpolate(log.target ? `${log.target.prenom} ${log.target.nom}` : "\u2014")}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div><div class="flex items-center justify-between px-4 py-3 border-t border-gray-100 dark:border-gray-700"><p class="text-sm text-gray-500">${ssrInterpolate(unref(data).total)} entr\xE9e(s)</p><div class="flex items-center gap-2"><button${ssrIncludeBooleanAttr(unref(page) <= 1) ? " disabled" : ""} class="btn-secondary text-sm px-3 py-1.5 disabled:opacity-40">\u2039 Pr\xE9c.</button><span class="text-sm text-gray-600 dark:text-gray-400">${ssrInterpolate(unref(page))}/${ssrInterpolate(unref(data).totalPages)}</span><button${ssrIncludeBooleanAttr(unref(page) >= unref(data).totalPages) ? " disabled" : ""} class="btn-secondary text-sm px-3 py-1.5 disabled:opacity-40">Suiv. \u203A</button></div></div></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/audit/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BjcLRfhd.mjs.map
