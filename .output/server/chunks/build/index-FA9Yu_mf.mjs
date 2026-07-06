import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { defineComponent, ref, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderComponent, ssrRenderList, ssrRenderClass } from 'vue/server-renderer';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';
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
    useToast();
    const { data: entries, pending, refresh } = useFetch(
      "/api/pointage",
      "$sg_CnGCHez"
      /* nuxt-injected */
    );
    const clocking = ref(false);
    const now = ref(/* @__PURE__ */ new Date());
    const currentTime = computed(() => now.value.toLocaleTimeString("fr-FR"));
    const currentDate = computed(() => now.value.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
    const openEntry = computed(() => {
      var _a, _b;
      return (_b = (_a = entries.value) == null ? void 0 : _a.find((e) => !e.clockOut)) != null ? _b : null;
    });
    const elapsed = computed(() => {
      if (!openEntry.value) return "";
      const ms = now.value.getTime() - new Date(openEntry.value.clockIn).getTime();
      const h = Math.floor(ms / 36e5);
      const m = Math.floor(ms % 36e5 / 6e4);
      return `${h}h${String(m).padStart(2, "0")}`;
    });
    const statusBadge = (s) => {
      var _a;
      return (_a = { pending: "badge badge-gray", validated: "badge badge-green", anomaly: "badge badge-red" }[s]) != null ? _a : "badge";
    };
    const statusLabel = (s) => {
      var _a;
      return (_a = { pending: "En attente", validated: "Valid\xE9", anomaly: "Anomalie" }[s]) != null ? _a : s;
    };
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR");
    const formatTime = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const duration = (start, end) => {
      const ms = new Date(end).getTime() - new Date(start).getTime();
      const h = Math.floor(ms / 36e5);
      const m = Math.floor(ms % 36e5 / 6e4);
      return `${h}h${String(m).padStart(2, "0")}`;
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><h1 class="page-title">\u23F1\uFE0F Pointage</h1></div><div class="card p-6"><div class="flex flex-col sm:flex-row items-center gap-6"><div class="text-center flex-1"><div class="text-4xl font-bold text-gray-900 dark:text-white mb-1">${ssrInterpolate(unref(currentTime))}</div><div class="text-sm text-gray-500">${ssrInterpolate(unref(currentDate))}</div></div><div class="flex-1 text-center">`);
      if (unref(openEntry)) {
        _push(`<div class="space-y-2"><div class="text-green-600 dark:text-green-400 font-semibold text-lg">\u2705 Point\xE9 depuis ${ssrInterpolate(formatTime(unref(openEntry).clockIn))}</div><div class="text-sm text-gray-500">Dur\xE9e: ${ssrInterpolate(unref(elapsed))}</div><button${ssrIncludeBooleanAttr(unref(clocking)) ? " disabled" : ""} class="btn-danger">${ssrInterpolate(unref(clocking) ? "En cours..." : "\u23F9 Pointer la sortie")}</button></div>`);
      } else {
        _push(`<div class="space-y-2"><div class="text-gray-500 text-lg">\u23F8 Non point\xE9</div><button${ssrIncludeBooleanAttr(unref(clocking)) ? " disabled" : ""} class="btn-primary">${ssrInterpolate(unref(clocking) ? "En cours..." : "\u25B6 Pointer l'entr\xE9e")}</button></div>`);
      }
      _push(`</div></div></div><div class="card overflow-hidden"><div class="p-4 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">Historique r\xE9cent</h2></div>`);
      if (unref(pending)) {
        _push(`<div class="p-8">`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_a = unref(entries)) == null ? void 0 : _a.length)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u23F1\uFE0F",
          title: "Aucun pointage",
          description: "Votre historique de pointage appara\xEEtra ici"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="overflow-x-auto"><table class="w-full text-sm"><thead class="bg-gray-50 dark:bg-gray-800/50"><tr><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Date</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Entr\xE9e</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Sortie</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Dur\xE9e</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Statut</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
        ssrRenderList(unref(entries), (e) => {
          _push(`<tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50"><td class="px-4 py-3 text-gray-700 dark:text-gray-300">${ssrInterpolate(formatDate(e.clockIn))}</td><td class="px-4 py-3 text-gray-700 dark:text-gray-300">${ssrInterpolate(formatTime(e.clockIn))}</td><td class="px-4 py-3 text-gray-700 dark:text-gray-300">${ssrInterpolate(e.clockOut ? formatTime(e.clockOut) : "\u2014")}</td><td class="px-4 py-3 text-gray-700 dark:text-gray-300">${ssrInterpolate(e.clockOut ? duration(e.clockIn, e.clockOut) : "\u2014")}</td><td class="px-4 py-3"><span class="${ssrRenderClass(statusBadge(e.status))}">${ssrInterpolate(statusLabel(e.status))}</span></td></tr>`);
        });
        _push(`<!--]--></tbody></table></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/pointage/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-FA9Yu_mf.mjs.map
