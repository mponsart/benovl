import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { defineComponent, reactive, ref, watchEffect, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderDynamicModel, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
import { u as useDarkMode } from './useDarkMode-DxIVIuDT.mjs';
import { n as navigateTo } from './server.mjs';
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
import './state-DVSaO_PC.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login",
  __ssrInlineRender: true,
  setup(__props) {
    const { user } = useAuth();
    useDarkMode();
    const form = reactive({ email: "", password: "" });
    const loading = ref(false);
    const errorMessage = ref("");
    const showPassword = ref(false);
    watchEffect(() => {
      if (user.value) navigateTo("/dashboard");
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full max-w-md" }, _attrs))}><div class="card p-8"><div class="text-center mb-8"><div class="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"><span class="text-white font-bold text-3xl">B</span></div><h1 class="text-2xl font-bold text-gray-900 dark:text-white">B\xE9noVL Intranet</h1><p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Acc\xE8s r\xE9serv\xE9 aux membres de l&#39;association</p></div><form class="space-y-4"><div><label for="email" class="label">Adresse email</label><input id="email"${ssrRenderAttr("value", unref(form).email)} type="email" autocomplete="email" required class="input" placeholder="votre@email.com"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}></div><div><label for="password" class="label">Mot de passe</label><div class="relative"><input id="password"${ssrRenderDynamicModel(unref(showPassword) ? "text" : "password", unref(form).password, null)}${ssrRenderAttr("type", unref(showPassword) ? "text" : "password")} autocomplete="current-password" required class="input pr-10" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}><button type="button" class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600">`);
      if (unref(showPassword)) {
        _push(`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>`);
      } else {
        _push(`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>`);
      }
      _push(`</button></div></div><div class="text-right">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/reset-password",
        class: "text-sm text-indigo-600 hover:underline dark:text-indigo-400"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Mot de passe oubli\xE9 ?`);
          } else {
            return [
              createTextVNode("Mot de passe oubli\xE9 ?")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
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
      _push(` ${ssrInterpolate(unref(loading) ? "Connexion..." : "Se connecter")}</button></form></div><p class="text-center text-xs text-gray-400 mt-6"> \u{1F512} Acc\xE8s priv\xE9 \u2014 usage interne uniquement </p></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/login.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=login-k9bJdS_F.mjs.map
