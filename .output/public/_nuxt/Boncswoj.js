import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { e as defineComponent, g as onMounted, h as watchEffect, c as createElementBlock, a as createBaseVNode, i as createStaticVNode, j as withModifiers, k as withDirectives, v as vModelText, l as unref, m as vModelDynamic, b as createVNode, w as withCtx, d as createTextVNode, t as toDisplayString, p as createCommentVNode, r as ref, o as openBlock, q as reactive, n as navigateTo } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useDarkMode } from "./CnLEYMxR.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "w-full max-w-md" };
const _hoisted_2 = { class: "card p-8" };
const _hoisted_3 = ["disabled"];
const _hoisted_4 = { class: "relative" };
const _hoisted_5 = ["type", "disabled"];
const _hoisted_6 = {
  key: 0,
  class: "w-5 h-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor"
};
const _hoisted_7 = {
  key: 1,
  class: "w-5 h-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor"
};
const _hoisted_8 = { class: "text-right" };
const _hoisted_9 = {
  key: 0,
  class: "flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
};
const _hoisted_10 = ["disabled"];
const _hoisted_11 = {
  key: 0,
  class: "animate-spin w-4 h-4",
  fill: "none",
  viewBox: "0 0 24 24"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "login",
  setup(__props) {
    const { login, user } = useAuth();
    const { init: initDark } = useDarkMode();
    const form = reactive({ email: "", password: "" });
    const loading = ref(false);
    const errorMessage = ref("");
    const showPassword = ref(false);
    onMounted(() => initDark());
    watchEffect(() => {
      if (user.value) navigateTo("/dashboard");
    });
    const handleLogin = async () => {
      errorMessage.value = "";
      loading.value = true;
      try {
        await login(form.email, form.password);
        await navigateTo("/dashboard");
      } catch (e) {
        errorMessage.value = e?.data?.message ?? e?.message ?? "Erreur de connexion";
      } finally {
        loading.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[10] || (_cache[10] = createStaticVNode('<div class="text-center mb-8"><div class="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"><span class="text-white font-bold text-3xl">B</span></div><h1 class="text-2xl font-bold text-gray-900 dark:text-white">BénoVL Intranet</h1><p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Accès réservé aux membres de l&#39;association</p></div>', 1)),
          createBaseVNode("form", {
            onSubmit: withModifiers(handleLogin, ["prevent"]),
            class: "space-y-4"
          }, [
            createBaseVNode("div", null, [
              _cache[3] || (_cache[3] = createBaseVNode("label", {
                for: "email",
                class: "label"
              }, "Adresse email", -1)),
              withDirectives(createBaseVNode("input", {
                id: "email",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).email = $event),
                type: "email",
                autocomplete: "email",
                required: "",
                class: "input",
                placeholder: "votre@email.com",
                disabled: unref(loading)
              }, null, 8, _hoisted_3), [
                [vModelText, unref(form).email]
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[6] || (_cache[6] = createBaseVNode("label", {
                for: "password",
                class: "label"
              }, "Mot de passe", -1)),
              createBaseVNode("div", _hoisted_4, [
                withDirectives(createBaseVNode("input", {
                  id: "password",
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).password = $event),
                  type: unref(showPassword) ? "text" : "password",
                  autocomplete: "current-password",
                  required: "",
                  class: "input pr-10",
                  placeholder: "••••••••",
                  disabled: unref(loading)
                }, null, 8, _hoisted_5), [
                  [vModelDynamic, unref(form).password]
                ]),
                createBaseVNode("button", {
                  type: "button",
                  onClick: _cache[2] || (_cache[2] = ($event) => showPassword.value = !unref(showPassword)),
                  class: "absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                }, [
                  unref(showPassword) ? (openBlock(), createElementBlock("svg", _hoisted_6, [..._cache[4] || (_cache[4] = [
                    createBaseVNode("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    }, null, -1)
                  ])])) : (openBlock(), createElementBlock("svg", _hoisted_7, [..._cache[5] || (_cache[5] = [
                    createBaseVNode("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    }, null, -1),
                    createBaseVNode("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    }, null, -1)
                  ])]))
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_8, [
              createVNode(_component_NuxtLink, {
                to: "/reset-password",
                class: "text-sm text-indigo-600 hover:underline dark:text-indigo-400"
              }, {
                default: withCtx(() => [..._cache[7] || (_cache[7] = [
                  createTextVNode("Mot de passe oublié ?", -1)
                ])]),
                _: 1
              })
            ]),
            unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_9, [
              _cache[8] || (_cache[8] = createBaseVNode("svg", {
                class: "w-4 h-4 flex-shrink-0",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                createBaseVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(errorMessage)), 1)
            ])) : createCommentVNode("", true),
            createBaseVNode("button", {
              type: "submit",
              disabled: unref(loading),
              class: "btn-primary w-full py-2.5"
            }, [
              unref(loading) ? (openBlock(), createElementBlock("svg", _hoisted_11, [..._cache[9] || (_cache[9] = [
                createBaseVNode("circle", {
                  class: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  "stroke-width": "4"
                }, null, -1),
                createBaseVNode("path", {
                  class: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                }, null, -1)
              ])])) : createCommentVNode("", true),
              createTextVNode(" " + toDisplayString(unref(loading) ? "Connexion..." : "Se connecter"), 1)
            ], 8, _hoisted_10)
          ], 32)
        ]),
        _cache[11] || (_cache[11] = createBaseVNode("p", { class: "text-center text-xs text-gray-400 mt-6" }, " 🔒 Accès privé — usage interne uniquement ", -1))
      ]);
    };
  }
});
export {
  _sfc_main as default
};
