import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { e as defineComponent, s as useRoute, c as createElementBlock, a as createBaseVNode, t as toDisplayString, l as unref, j as withModifiers, k as withDirectives, v as vModelText, D as isRef, d as createTextVNode, p as createCommentVNode, b as createVNode, w as withCtx, r as ref, o as openBlock, x as computed, q as reactive, n as navigateTo } from "./Chs3Ki6-.js";
const _hoisted_1 = { class: "w-full max-w-md" };
const _hoisted_2 = { class: "card p-8" };
const _hoisted_3 = { class: "text-center mb-8" };
const _hoisted_4 = { class: "text-2xl font-bold text-gray-900 dark:text-white" };
const _hoisted_5 = { class: "text-gray-500 dark:text-gray-400 text-sm mt-1" };
const _hoisted_6 = ["disabled"];
const _hoisted_7 = {
  key: 0,
  class: "flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
};
const _hoisted_8 = ["disabled"];
const _hoisted_9 = {
  key: 0,
  class: "animate-spin w-4 h-4",
  fill: "none",
  viewBox: "0 0 24 24"
};
const _hoisted_10 = { class: "text-center text-sm text-gray-500" };
const _hoisted_11 = {
  key: 1,
  class: "text-center space-y-4"
};
const _hoisted_12 = { class: "text-sm text-gray-700 dark:text-gray-300" };
const _hoisted_13 = ["disabled"];
const _hoisted_14 = ["disabled"];
const _hoisted_15 = {
  key: 0,
  class: "flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
};
const _hoisted_16 = ["disabled"];
const _hoisted_17 = {
  key: 0,
  class: "animate-spin w-4 h-4",
  fill: "none",
  viewBox: "0 0 24 24"
};
const _hoisted_18 = { class: "text-center text-sm text-gray-500" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "reset-password",
  setup(__props) {
    const route = useRoute();
    const token = computed(() => route.query.token);
    const email = ref("");
    const form = reactive({ password: "", confirm: "" });
    const loading = ref(false);
    const errorMessage = ref("");
    const done = ref(false);
    const successMessage = ref("");
    const handleForgot = async () => {
      errorMessage.value = "";
      loading.value = true;
      try {
        const data = await $fetch("/api/auth/forgot-password", {
          method: "POST",
          body: { email: email.value }
        });
        successMessage.value = data.message;
        done.value = true;
      } catch (e) {
        errorMessage.value = e?.data?.message ?? "Erreur lors de la demande";
      } finally {
        loading.value = false;
      }
    };
    const handleReset = async () => {
      if (form.password !== form.confirm) {
        errorMessage.value = "Les mots de passe ne correspondent pas";
        return;
      }
      errorMessage.value = "";
      loading.value = true;
      try {
        await $fetch("/api/auth/reset-password", {
          method: "POST",
          body: { token: token.value, password: form.password }
        });
        await navigateTo("/login");
      } catch (e) {
        errorMessage.value = e?.data?.message ?? "Erreur lors de la réinitialisation";
      } finally {
        loading.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[3] || (_cache[3] = createBaseVNode("div", { class: "w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg" }, [
              createBaseVNode("span", { class: "text-white font-bold text-3xl" }, "B")
            ], -1)),
            createBaseVNode("h1", _hoisted_4, toDisplayString(unref(token) ? "Nouveau mot de passe" : "Mot de passe oublié"), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(unref(token) ? "Choisissez un nouveau mot de passe pour votre compte" : "Entrez votre adresse email pour recevoir un lien de réinitialisation"), 1)
          ]),
          !unref(token) && !unref(done) ? (openBlock(), createElementBlock("form", {
            key: 0,
            onSubmit: withModifiers(handleForgot, ["prevent"]),
            class: "space-y-4"
          }, [
            createBaseVNode("div", null, [
              _cache[4] || (_cache[4] = createBaseVNode("label", {
                for: "email",
                class: "label"
              }, "Adresse email", -1)),
              withDirectives(createBaseVNode("input", {
                id: "email",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(email) ? email.value = $event : null),
                type: "email",
                autocomplete: "email",
                required: "",
                class: "input",
                placeholder: "votre@email.com",
                disabled: unref(loading)
              }, null, 8, _hoisted_6), [
                [vModelText, unref(email)]
              ])
            ]),
            unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_7, [
              _cache[5] || (_cache[5] = createBaseVNode("svg", {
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
              unref(loading) ? (openBlock(), createElementBlock("svg", _hoisted_9, [..._cache[6] || (_cache[6] = [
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
              createTextVNode(" " + toDisplayString(unref(loading) ? "Envoi..." : "Envoyer le lien"), 1)
            ], 8, _hoisted_8),
            createBaseVNode("p", _hoisted_10, [
              createVNode(_component_NuxtLink, {
                to: "/login",
                class: "text-indigo-600 hover:underline dark:text-indigo-400"
              }, {
                default: withCtx(() => [..._cache[7] || (_cache[7] = [
                  createTextVNode("Retour à la connexion", -1)
                ])]),
                _: 1
              })
            ])
          ], 32)) : !unref(token) && unref(done) ? (openBlock(), createElementBlock("div", _hoisted_11, [
            _cache[9] || (_cache[9] = createBaseVNode("div", { class: "w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto" }, [
              createBaseVNode("svg", {
                class: "w-6 h-6 text-green-600 dark:text-green-400",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                createBaseVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M5 13l4 4L19 7"
                })
              ])
            ], -1)),
            createBaseVNode("p", _hoisted_12, toDisplayString(unref(successMessage)), 1),
            createVNode(_component_NuxtLink, {
              to: "/login",
              class: "btn-primary inline-block px-6 py-2.5"
            }, {
              default: withCtx(() => [..._cache[8] || (_cache[8] = [
                createTextVNode("Retour à la connexion", -1)
              ])]),
              _: 1
            })
          ])) : unref(token) ? (openBlock(), createElementBlock("form", {
            key: 2,
            onSubmit: withModifiers(handleReset, ["prevent"]),
            class: "space-y-4"
          }, [
            createBaseVNode("div", null, [
              _cache[10] || (_cache[10] = createBaseVNode("label", {
                for: "password",
                class: "label"
              }, "Nouveau mot de passe *", -1)),
              withDirectives(createBaseVNode("input", {
                id: "password",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).password = $event),
                type: "password",
                class: "input",
                minlength: "8",
                required: "",
                placeholder: "Minimum 8 caractères",
                disabled: unref(loading)
              }, null, 8, _hoisted_13), [
                [vModelText, unref(form).password]
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[11] || (_cache[11] = createBaseVNode("label", {
                for: "confirm",
                class: "label"
              }, "Confirmer le mot de passe *", -1)),
              withDirectives(createBaseVNode("input", {
                id: "confirm",
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).confirm = $event),
                type: "password",
                class: "input",
                minlength: "8",
                required: "",
                placeholder: "Répétez le mot de passe",
                disabled: unref(loading)
              }, null, 8, _hoisted_14), [
                [vModelText, unref(form).confirm]
              ])
            ]),
            unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_15, [
              _cache[12] || (_cache[12] = createBaseVNode("svg", {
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
              unref(loading) ? (openBlock(), createElementBlock("svg", _hoisted_17, [..._cache[13] || (_cache[13] = [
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
              createTextVNode(" " + toDisplayString(unref(loading) ? "Réinitialisation..." : "Réinitialiser le mot de passe"), 1)
            ], 8, _hoisted_16),
            createBaseVNode("p", _hoisted_18, [
              createVNode(_component_NuxtLink, {
                to: "/login",
                class: "text-indigo-600 hover:underline dark:text-indigo-400"
              }, {
                default: withCtx(() => [..._cache[14] || (_cache[14] = [
                  createTextVNode("Retour à la connexion", -1)
                ])]),
                _: 1
              })
            ])
          ], 32)) : createCommentVNode("", true)
        ]),
        _cache[15] || (_cache[15] = createBaseVNode("p", { class: "text-center text-xs text-gray-400 mt-6" }, " 🔒 Accès privé — usage interne uniquement ", -1))
      ]);
    };
  }
});
export {
  _sfc_main as default
};
