import { defineComponent, computed, reactive, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrInterpolate } from 'vue/server-renderer';
import { a as useRoute } from './server.mjs';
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

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "invite",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const token = computed(() => route.query.token);
    const form = reactive({ password: "", confirm: "" });
    const loading = ref(false);
    const errorMessage = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full max-w-md" }, _attrs))}><div class="card p-8"><div class="text-center mb-8"><div class="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"><span class="text-white font-bold text-3xl">B</span></div><h1 class="text-2xl font-bold text-gray-900 dark:text-white">Bienvenue sur B\xE9noVL</h1><p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Activez votre compte en d\xE9finissant un mot de passe</p></div>`);
      if (!unref(token)) {
        _push(`<div class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm text-center"> Lien d&#39;invitation manquant ou invalide. </div>`);
      } else {
        _push(`<form class="space-y-4"><div><label for="password" class="label">Mot de passe *</label><input id="password"${ssrRenderAttr("value", unref(form).password)} type="password" class="input" minlength="8" required placeholder="Minimum 8 caract\xE8res"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}></div><div><label for="confirm" class="label">Confirmer le mot de passe *</label><input id="confirm"${ssrRenderAttr("value", unref(form).confirm)} type="password" class="input" minlength="8" required placeholder="R\xE9p\xE9tez le mot de passe"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}></div>`);
        if (unref(errorMessage)) {
          _push(`<div class="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"><svg class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg> ${ssrInterpolate(unref(errorMessage))}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="btn-primary w-full py-2.5">`);
        if (unref(loading)) {
          _push(`<svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`);
        } else {
          _push(`<!---->`);
        }
        _push(` ${ssrInterpolate(unref(loading) ? "Activation..." : "Activer mon compte")}</button></form>`);
      }
      _push(`</div><p class="text-center text-xs text-gray-400 mt-6"> \u{1F512} Acc\xE8s priv\xE9 \u2014 usage interne uniquement </p></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/invite.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=invite-C_WB87gp.mjs.map
