import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { defineComponent, reactive, ref, mergeProps, withCtx, openBlock, createBlock, createVNode, unref, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';
import { b as useRouter } from './server.mjs';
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
  __name: "nouveau",
  __ssrInlineRender: true,
  setup(__props) {
    useToast();
    useRouter();
    const { data: poles } = useFetch(
      "/api/poles",
      "$WuOg3SY5JR"
      /* nuxt-injected */
    );
    const form = reactive({
      prenom: "",
      nom: "",
      email: "",
      password: "",
      telephone: "",
      role: "benevole",
      poleId: null,
      notesInternes: ""
    });
    const loading = ref(false);
    const error = ref("");
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-2xl mx-auto space-y-6" }, _attrs))}><div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/rh",
        class: "p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"${_scopeId}></path></svg>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M15 19l-7-7 7-7"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<h1 class="page-title">Nouveau b\xE9n\xE9vole</h1></div><div class="card p-6"><form class="space-y-5"><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="label">Pr\xE9nom *</label><input${ssrRenderAttr("value", unref(form).prenom)} type="text" class="input" required></div><div><label class="label">Nom *</label><input${ssrRenderAttr("value", unref(form).nom)} type="text" class="input" required></div></div><div><label class="label">Email *</label><input${ssrRenderAttr("value", unref(form).email)} type="email" class="input" required></div><div><label class="label">Mot de passe *</label><input${ssrRenderAttr("value", unref(form).password)} type="password" class="input" minlength="8" required placeholder="Minimum 8 caract\xE8res"></div><div><label class="label">T\xE9l\xE9phone</label><input${ssrRenderAttr("value", unref(form).telephone)} type="tel" class="input" placeholder="06 XX XX XX XX"></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="label">R\xF4le *</label><select class="input"><option value="benevole"${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, "benevole") : ssrLooseEqual(unref(form).role, "benevole")) ? " selected" : ""}>B\xE9n\xE9vole</option><option value="responsable"${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, "responsable") : ssrLooseEqual(unref(form).role, "responsable")) ? " selected" : ""}>Responsable</option><option value="admin"${ssrIncludeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, "admin") : ssrLooseEqual(unref(form).role, "admin")) ? " selected" : ""}>Admin</option></select></div><div><label class="label">P\xF4le</label><select class="input"><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).poleId) ? ssrLooseContain(unref(form).poleId, null) : ssrLooseEqual(unref(form).poleId, null)) ? " selected" : ""}>Aucun p\xF4le</option><!--[-->`);
      ssrRenderList(unref(poles), (p) => {
        _push(`<option${ssrRenderAttr("value", p.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).poleId) ? ssrLooseContain(unref(form).poleId, p.id) : ssrLooseEqual(unref(form).poleId, p.id)) ? " selected" : ""}>${ssrInterpolate(p.name)}</option>`);
      });
      _push(`<!--]--></select></div></div><div><label class="label">Notes internes</label><textarea class="input" rows="3" placeholder="Notes visibles uniquement par les admins et responsables">${ssrInterpolate(unref(form).notesInternes)}</textarea></div>`);
      if (unref(error)) {
        _push(`<div class="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm">${ssrInterpolate(unref(error))}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex items-center justify-end gap-3 pt-2">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/rh",
        class: "btn-secondary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Annuler`);
          } else {
            return [
              createTextVNode("Annuler")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<button type="submit"${ssrIncludeBooleanAttr(unref(loading)) ? " disabled" : ""} class="btn-primary">`);
      if (unref(loading)) {
        _push(`<svg class="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>`);
      } else {
        _push(`<!---->`);
      }
      _push(` ${ssrInterpolate(unref(loading) ? "Cr\xE9ation..." : "Cr\xE9er le compte")}</button></div></form></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/rh/nouveau.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=nouveau-r3mSZ2bX.mjs.map
