import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$3 } from './UserBadge-teoYRqGg.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, openBlock, createBlock, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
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
import './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';
import './state-DVSaO_PC.mjs';
import '@vue/shared';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { isAdmin } = useAuth();
    useToast();
    const search = ref("");
    const filterRole = ref("");
    const filterStatus = ref("");
    const filterPole = ref("");
    const { data: users, pending, refresh } = useFetch(
      "/api/users",
      "$M2x3iDX8d3"
      /* nuxt-injected */
    );
    const { data: poles } = useFetch(
      "/api/poles",
      "$XbE1BXs4sG"
      /* nuxt-injected */
    );
    const filteredUsers = computed(() => {
      if (!users.value) return [];
      return users.value.filter((u) => {
        const s = search.value.toLowerCase();
        const matchSearch = !s || `${u.nom} ${u.prenom} ${u.email}`.toLowerCase().includes(s);
        const matchRole = !filterRole.value || u.role === filterRole.value;
        const matchStatus = !filterStatus.value || u.status === filterStatus.value;
        const matchPole = !filterPole.value || u.poleId === Number(filterPole.value);
        return matchSearch && matchRole && matchStatus && matchPole;
      });
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_UserBadge = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><h1 class="page-title">Gestion RH</h1><div class="flex items-center gap-2"><button class="btn-secondary text-sm"> \u{1F4E5} Exporter CSV </button>`);
      if (unref(isAdmin)) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/rh/nouveau",
          class: "btn-primary text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u2795 Nouveau b\xE9n\xE9vole `);
            } else {
              return [
                createTextVNode(" \u2795 Nouveau b\xE9n\xE9vole ")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="card p-4"><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"><input${ssrRenderAttr("value", unref(search))} type="text" class="input" placeholder="\u{1F50D} Rechercher..."><select class="input"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filterRole)) ? ssrLooseContain(unref(filterRole), "") : ssrLooseEqual(unref(filterRole), "")) ? " selected" : ""}>Tous les r\xF4les</option><option value="admin"${ssrIncludeBooleanAttr(Array.isArray(unref(filterRole)) ? ssrLooseContain(unref(filterRole), "admin") : ssrLooseEqual(unref(filterRole), "admin")) ? " selected" : ""}>Admin</option><option value="responsable"${ssrIncludeBooleanAttr(Array.isArray(unref(filterRole)) ? ssrLooseContain(unref(filterRole), "responsable") : ssrLooseEqual(unref(filterRole), "responsable")) ? " selected" : ""}>Responsable</option><option value="benevole"${ssrIncludeBooleanAttr(Array.isArray(unref(filterRole)) ? ssrLooseContain(unref(filterRole), "benevole") : ssrLooseEqual(unref(filterRole), "benevole")) ? " selected" : ""}>B\xE9n\xE9vole</option></select><select class="input"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filterStatus)) ? ssrLooseContain(unref(filterStatus), "") : ssrLooseEqual(unref(filterStatus), "")) ? " selected" : ""}>Tous les statuts</option><option value="actif"${ssrIncludeBooleanAttr(Array.isArray(unref(filterStatus)) ? ssrLooseContain(unref(filterStatus), "actif") : ssrLooseEqual(unref(filterStatus), "actif")) ? " selected" : ""}>Actif</option><option value="suspendu"${ssrIncludeBooleanAttr(Array.isArray(unref(filterStatus)) ? ssrLooseContain(unref(filterStatus), "suspendu") : ssrLooseEqual(unref(filterStatus), "suspendu")) ? " selected" : ""}>Suspendu</option></select><select class="input"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(filterPole)) ? ssrLooseContain(unref(filterPole), "") : ssrLooseEqual(unref(filterPole), "")) ? " selected" : ""}>Tous les p\xF4les</option><!--[-->`);
      ssrRenderList(unref(poles), (p) => {
        _push(`<option${ssrRenderAttr("value", p.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(filterPole)) ? ssrLooseContain(unref(filterPole), p.id) : ssrLooseEqual(unref(filterPole), p.id)) ? " selected" : ""}>${ssrInterpolate(p.name)}</option>`);
      });
      _push(`<!--]--></select></div></div><div class="card overflow-hidden">`);
      if (unref(pending)) {
        _push(`<div class="p-8">`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_a = unref(filteredUsers)) == null ? void 0 : _a.length)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F464}",
          title: "Aucun utilisateur trouv\xE9",
          description: "Modifiez vos filtres ou cr\xE9ez un nouvel utilisateur"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="overflow-x-auto"><table class="w-full text-sm"><thead class="bg-gray-50 dark:bg-gray-800/50"><tr><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Nom</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell">Email</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">R\xF4le</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden sm:table-cell">P\xF4le</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Statut</th><th class="text-right px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Actions</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
        ssrRenderList(unref(filteredUsers), (u) => {
          var _a2, _b;
          _push(`<tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"><td class="px-4 py-3"><div class="flex items-center gap-3"><div class="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold text-xs flex-shrink-0">${ssrInterpolate(u.prenom[0])}${ssrInterpolate(u.nom[0])}</div><div><p class="font-medium text-gray-900 dark:text-white">${ssrInterpolate(u.prenom)} ${ssrInterpolate(u.nom)}</p><p class="text-xs text-gray-500 md:hidden">${ssrInterpolate(u.email)}</p></div></div></td><td class="px-4 py-3 text-gray-600 dark:text-gray-400 hidden md:table-cell">${ssrInterpolate(u.email)}</td><td class="px-4 py-3">`);
          _push(ssrRenderComponent(_component_UserBadge, {
            role: u.role
          }, null, _parent));
          _push(`</td><td class="px-4 py-3 text-gray-600 dark:text-gray-400 hidden sm:table-cell">${ssrInterpolate((_b = (_a2 = u.pole) == null ? void 0 : _a2.name) != null ? _b : "\u2014")}</td><td class="px-4 py-3">`);
          _push(ssrRenderComponent(_component_UserBadge, {
            status: u.status
          }, null, _parent));
          _push(`</td><td class="px-4 py-3"><div class="flex items-center justify-end gap-1">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/rh/${u.id}`,
            class: "p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors",
            title: "Voir le profil"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"${_scopeId}></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"${_scopeId}></path></svg>`);
              } else {
                return [
                  (openBlock(), createBlock("svg", {
                    class: "w-4 h-4",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor"
                  }, [
                    createVNode("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    }),
                    createVNode("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    })
                  ]))
                ];
              }
            }),
            _: 2
          }, _parent));
          if (unref(isAdmin) && u.status === "actif") {
            _push(`<button class="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-500 hover:text-red-600 transition-colors" title="D\xE9sactiver"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"></path></svg></button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></td></tr>`);
        });
        _push(`<!--]--></tbody></table><div class="px-4 py-3 border-t border-gray-100 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">${ssrInterpolate(unref(filteredUsers).length)} utilisateur(s) affich\xE9(s) </div></div>`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/rh/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-gAGwyhLu.mjs.map
