import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { defineComponent, computed, ref, reactive, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrRenderComponent } from 'vue/server-renderer';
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
  __name: "reset-password",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const token = computed(() => route.query.token);
    const email = ref("");
    const form = reactive({ password: "", confirm: "" });
    const loading = ref(false);
    const errorMessage = ref("");
    const done = ref(false);
    const successMessage = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full max-w-md" }, _attrs))}><div class="card p-8"><div class="text-center mb-8"><div class="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"><span class="text-white font-bold text-3xl">B</span></div><h1 class="text-2xl font-bold text-gray-900 dark:text-white">${ssrInterpolate(unref(token) ? "Nouveau mot de passe" : "Mot de passe oubli\xE9")}</h1><p class="text-gray-500 dark:text-gray-400 text-sm mt-1">${ssrInterpolate(unref(token) ? "Choisissez un nouveau mot de passe pour votre compte" : "Entrez votre adresse email pour recevoir un lien de r\xE9initialisation")}</p></div>`);
      if (!unref(token) && !unref(done)) {
        _push(`<form class="space-y-4"><div><label for="email" class="label">Adresse email</label><input id="email"${ssrRenderAttr("value", unref(email))} type="email" autocomplete="email" required class="input" placeholder="votre@email.com"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}></div>`);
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
        _push(` ${ssrInterpolate(unref(loading) ? "Envoi..." : "Envoyer le lien")}</button><p class="text-center text-sm text-gray-500">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "text-indigo-600 hover:underline dark:text-indigo-400"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Retour \xE0 la connexion`);
            } else {
              return [
                createTextVNode("Retour \xE0 la connexion")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></form>`);
      } else if (!unref(token) && unref(done)) {
        _push(`<div class="text-center space-y-4"><div class="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto"><svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg></div><p class="text-sm text-gray-700 dark:text-gray-300">${ssrInterpolate(unref(successMessage))}</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "btn-primary inline-block px-6 py-2.5"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Retour \xE0 la connexion`);
            } else {
              return [
                createTextVNode("Retour \xE0 la connexion")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else if (unref(token)) {
        _push(`<form class="space-y-4"><div><label for="password" class="label">Nouveau mot de passe *</label><input id="password"${ssrRenderAttr("value", unref(form).password)} type="password" class="input" minlength="8" required placeholder="Minimum 8 caract\xE8res"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}></div><div><label for="confirm" class="label">Confirmer le mot de passe *</label><input id="confirm"${ssrRenderAttr("value", unref(form).confirm)} type="password" class="input" minlength="8" required placeholder="R\xE9p\xE9tez le mot de passe"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""}></div>`);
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
        _push(` ${ssrInterpolate(unref(loading) ? "R\xE9initialisation..." : "R\xE9initialiser le mot de passe")}</button><p class="text-center text-sm text-gray-500">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/login",
          class: "text-indigo-600 hover:underline dark:text-indigo-400"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Retour \xE0 la connexion`);
            } else {
              return [
                createTextVNode("Retour \xE0 la connexion")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</p></form>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="text-center text-xs text-gray-400 mt-6"> \u{1F512} Acc\xE8s priv\xE9 \u2014 usage interne uniquement </p></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/reset-password.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=reset-password-sG09m_NS.mjs.map
