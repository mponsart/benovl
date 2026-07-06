import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { defineComponent, ref, reactive, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrRenderComponent, ssrRenderClass } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';
import { u as useFetch } from './fetch-D5yiKSYj.mjs';
import './state-DVSaO_PC.mjs';
import './server.mjs';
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
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';
import '@vue/shared';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { isAdmin } = useAuth();
    useToast();
    const { data, pending, refresh } = useFetch(
      "/api/points",
      "$Xv64NUTAb9"
      /* nuxt-injected */
    );
    const { data: users } = useFetch(
      "/api/users",
      "$Rjl3GHYW94"
      /* nuxt-injected */
    );
    const saving = ref(false);
    const form = reactive({
      userId: null,
      amount: 10,
      type: "credit",
      reason: "",
      month: (/* @__PURE__ */ new Date()).toISOString().slice(0, 7)
    });
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR");
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><h1 class="page-title">\u2B50 Points</h1></div><div class="card p-6"><div class="flex items-center justify-between"><div><p class="text-sm text-gray-500 uppercase tracking-wide">Solde actuel</p><p class="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mt-1">${ssrInterpolate((_b = (_a = unref(data)) == null ? void 0 : _a.balance) != null ? _b : 0)} <span class="text-lg font-normal text-gray-500">pts</span></p></div><div class="text-6xl">\u{1F48E}</div></div></div>`);
      if (unref(isAdmin)) {
        _push(`<div class="card p-5"><h2 class="section-title mb-4">Attribuer des points</h2><form class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"><div><label class="label">Utilisateur</label><select class="input" required><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).userId) ? ssrLooseContain(unref(form).userId, null) : ssrLooseEqual(unref(form).userId, null)) ? " selected" : ""}>S\xE9lectionner...</option><!--[-->`);
        ssrRenderList(unref(users), (u) => {
          _push(`<option${ssrRenderAttr("value", u.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).userId) ? ssrLooseContain(unref(form).userId, u.id) : ssrLooseEqual(unref(form).userId, u.id)) ? " selected" : ""}>${ssrInterpolate(u.prenom)} ${ssrInterpolate(u.nom)}</option>`);
        });
        _push(`<!--]--></select></div><div><label class="label">Montant</label><input${ssrRenderAttr("value", unref(form).amount)} type="number" min="1" class="input" required></div><div><label class="label">Type</label><select class="input"><option value="credit"${ssrIncludeBooleanAttr(Array.isArray(unref(form).type) ? ssrLooseContain(unref(form).type, "credit") : ssrLooseEqual(unref(form).type, "credit")) ? " selected" : ""}>Cr\xE9dit (+)</option><option value="debit"${ssrIncludeBooleanAttr(Array.isArray(unref(form).type) ? ssrLooseContain(unref(form).type, "debit") : ssrLooseEqual(unref(form).type, "debit")) ? " selected" : ""}>D\xE9bit (-)</option></select></div><div><label class="label">Mois (YYYY-MM)</label><input${ssrRenderAttr("value", unref(form).month)} type="month" class="input" required></div><div class="sm:col-span-2"><label class="label">Raison</label><input${ssrRenderAttr("value", unref(form).reason)} type="text" class="input" required></div><div class="flex items-end"><button type="submit"${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} class="btn-primary w-full">${ssrInterpolate(unref(saving) ? "Enregistrement..." : "Ajouter")}</button></div></form></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="card overflow-hidden"><div class="p-4 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">Historique</h2></div>`);
      if (unref(pending)) {
        _push(`<div class="p-8">`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_d = (_c = unref(data)) == null ? void 0 : _c.transactions) == null ? void 0 : _d.length)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u2B50",
          title: "Aucune transaction",
          description: "Votre historique de points appara\xEEtra ici"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
        ssrRenderList(unref(data).transactions, (t) => {
          _push(`<div class="flex items-center justify-between px-4 py-3"><div><p class="text-sm font-medium text-gray-900 dark:text-white">${ssrInterpolate(t.reason)}</p><p class="text-xs text-gray-500">${ssrInterpolate(t.month)} \xB7 ${ssrInterpolate(formatDate(t.createdAt))}</p></div><div class="text-right"><p class="${ssrRenderClass(t.type === "credit" ? "text-green-600 font-bold" : "text-red-500 font-bold")}">${ssrInterpolate(t.type === "credit" ? "+" : "-")}${ssrInterpolate(t.amount)} pts </p>`);
          if (t.validatedAt) {
            _push(`<span class="badge badge-green text-xs">Valid\xE9</span>`);
          } else {
            _push(`<span class="badge badge-gray text-xs">En attente</span>`);
          }
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/points/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BgPqpcyB.mjs.map
