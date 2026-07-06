import { e as defineComponent, s as useRoute, c as createElementBlock, a as createBaseVNode, i as createStaticVNode, l as unref, j as withModifiers, k as withDirectives, v as vModelText, d as createTextVNode, t as toDisplayString, p as createCommentVNode, o as openBlock, x as computed, q as reactive, r as ref, n as navigateTo } from "./Chs3Ki6-.js";
const _hoisted_1 = { class: "w-full max-w-md" };
const _hoisted_2 = { class: "card p-8" };
const _hoisted_3 = {
  key: 0,
  class: "p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm text-center"
};
const _hoisted_4 = ["disabled"];
const _hoisted_5 = ["disabled"];
const _hoisted_6 = {
  key: 0,
  class: "flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
};
const _hoisted_7 = ["disabled"];
const _hoisted_8 = {
  key: 0,
  class: "animate-spin w-4 h-4",
  fill: "none",
  viewBox: "0 0 24 24"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "invite",
  setup(__props) {
    const route = useRoute();
    const token = computed(() => route.query.token);
    const form = reactive({ password: "", confirm: "" });
    const loading = ref(false);
    const errorMessage = ref("");
    const handleSubmit = async () => {
      if (form.password !== form.confirm) {
        errorMessage.value = "Les mots de passe ne correspondent pas";
        return;
      }
      errorMessage.value = "";
      loading.value = true;
      try {
        await $fetch("/api/auth/accept-invite", {
          method: "POST",
          body: { token: token.value, password: form.password }
        });
        await navigateTo("/dashboard");
      } catch (e) {
        errorMessage.value = e?.data?.message ?? "Erreur lors de l'activation";
      } finally {
        loading.value = false;
      }
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[6] || (_cache[6] = createStaticVNode('<div class="text-center mb-8"><div class="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg"><span class="text-white font-bold text-3xl">B</span></div><h1 class="text-2xl font-bold text-gray-900 dark:text-white">Bienvenue sur BénoVL</h1><p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Activez votre compte en définissant un mot de passe</p></div>', 1)),
          !unref(token) ? (openBlock(), createElementBlock("div", _hoisted_3, " Lien d'invitation manquant ou invalide. ")) : (openBlock(), createElementBlock("form", {
            key: 1,
            onSubmit: withModifiers(handleSubmit, ["prevent"]),
            class: "space-y-4"
          }, [
            createBaseVNode("div", null, [
              _cache[2] || (_cache[2] = createBaseVNode("label", {
                for: "password",
                class: "label"
              }, "Mot de passe *", -1)),
              withDirectives(createBaseVNode("input", {
                id: "password",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).password = $event),
                type: "password",
                class: "input",
                minlength: "8",
                required: "",
                placeholder: "Minimum 8 caractères",
                disabled: unref(loading)
              }, null, 8, _hoisted_4), [
                [vModelText, unref(form).password]
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[3] || (_cache[3] = createBaseVNode("label", {
                for: "confirm",
                class: "label"
              }, "Confirmer le mot de passe *", -1)),
              withDirectives(createBaseVNode("input", {
                id: "confirm",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).confirm = $event),
                type: "password",
                class: "input",
                minlength: "8",
                required: "",
                placeholder: "Répétez le mot de passe",
                disabled: unref(loading)
              }, null, 8, _hoisted_5), [
                [vModelText, unref(form).confirm]
              ])
            ]),
            unref(errorMessage) ? (openBlock(), createElementBlock("div", _hoisted_6, [
              _cache[4] || (_cache[4] = createBaseVNode("svg", {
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
              unref(loading) ? (openBlock(), createElementBlock("svg", _hoisted_8, [..._cache[5] || (_cache[5] = [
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
              createTextVNode(" " + toDisplayString(unref(loading) ? "Activation..." : "Activer mon compte"), 1)
            ], 8, _hoisted_7)
          ], 32))
        ]),
        _cache[7] || (_cache[7] = createBaseVNode("p", { class: "text-center text-xs text-gray-400 mt-6" }, " 🔒 Accès privé — usage interne uniquement ", -1))
      ]);
    };
  }
});
export {
  _sfc_main as default
};
