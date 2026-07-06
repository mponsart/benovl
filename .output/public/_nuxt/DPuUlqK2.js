import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { e as defineComponent, E as useRouter, c as createElementBlock, a as createBaseVNode, b as createVNode, w as withCtx, j as withModifiers, k as withDirectives, v as vModelText, l as unref, C as vModelSelect, F as Fragment, z as renderList, t as toDisplayString, p as createCommentVNode, d as createTextVNode, o as openBlock, q as reactive, r as ref } from "./Chs3Ki6-.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
const _hoisted_1 = { class: "max-w-2xl mx-auto space-y-6" };
const _hoisted_2 = { class: "flex items-center gap-4" };
const _hoisted_3 = { class: "card p-6" };
const _hoisted_4 = { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" };
const _hoisted_5 = { class: "grid grid-cols-1 sm:grid-cols-2 gap-4" };
const _hoisted_6 = ["value"];
const _hoisted_7 = {
  key: 0,
  class: "p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm"
};
const _hoisted_8 = { class: "flex items-center justify-end gap-3 pt-2" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = {
  key: 0,
  class: "animate-spin w-4 h-4",
  fill: "none",
  viewBox: "0 0 24 24"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "nouveau",
  setup(__props) {
    const toast = useToast();
    const router = useRouter();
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
    const handleSubmit = async () => {
      error.value = "";
      loading.value = true;
      try {
        await $fetch("/api/users", { method: "POST", body: form });
        toast.success("Compte créé avec succès");
        router.push("/rh");
      } catch (e) {
        error.value = e?.data?.message ?? "Erreur lors de la création";
      } finally {
        loading.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createVNode(_component_NuxtLink, {
            to: "/rh",
            class: "p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
          }, {
            default: withCtx(() => [..._cache[8] || (_cache[8] = [
              createBaseVNode("svg", {
                class: "w-5 h-5",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                createBaseVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M15 19l-7-7 7-7"
                })
              ], -1)
            ])]),
            _: 1
          }),
          _cache[9] || (_cache[9] = createBaseVNode("h1", { class: "page-title" }, "Nouveau bénévole", -1))
        ]),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("form", {
            onSubmit: withModifiers(handleSubmit, ["prevent"]),
            class: "space-y-5"
          }, [
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("div", null, [
                _cache[10] || (_cache[10] = createBaseVNode("label", { class: "label" }, "Prénom *", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).prenom = $event),
                  type: "text",
                  class: "input",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(form).prenom]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[11] || (_cache[11] = createBaseVNode("label", { class: "label" }, "Nom *", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).nom = $event),
                  type: "text",
                  class: "input",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(form).nom]
                ])
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[12] || (_cache[12] = createBaseVNode("label", { class: "label" }, "Email *", -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).email = $event),
                type: "email",
                class: "input",
                required: ""
              }, null, 512), [
                [vModelText, unref(form).email]
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[13] || (_cache[13] = createBaseVNode("label", { class: "label" }, "Mot de passe *", -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).password = $event),
                type: "password",
                class: "input",
                minlength: "8",
                required: "",
                placeholder: "Minimum 8 caractères"
              }, null, 512), [
                [vModelText, unref(form).password]
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[14] || (_cache[14] = createBaseVNode("label", { class: "label" }, "Téléphone", -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(form).telephone = $event),
                type: "tel",
                class: "input",
                placeholder: "06 XX XX XX XX"
              }, null, 512), [
                [vModelText, unref(form).telephone]
              ])
            ]),
            createBaseVNode("div", _hoisted_5, [
              createBaseVNode("div", null, [
                _cache[16] || (_cache[16] = createBaseVNode("label", { class: "label" }, "Rôle *", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(form).role = $event),
                  class: "input"
                }, [..._cache[15] || (_cache[15] = [
                  createBaseVNode("option", { value: "benevole" }, "Bénévole", -1),
                  createBaseVNode("option", { value: "responsable" }, "Responsable", -1),
                  createBaseVNode("option", { value: "admin" }, "Admin", -1)
                ])], 512), [
                  [vModelSelect, unref(form).role]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[18] || (_cache[18] = createBaseVNode("label", { class: "label" }, "Pôle", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(form).poleId = $event),
                  class: "input"
                }, [
                  _cache[17] || (_cache[17] = createBaseVNode("option", { value: null }, "Aucun pôle", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(poles), (p) => {
                    return openBlock(), createElementBlock("option", {
                      key: p.id,
                      value: p.id
                    }, toDisplayString(p.name), 9, _hoisted_6);
                  }), 128))
                ], 512), [
                  [vModelSelect, unref(form).poleId]
                ])
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[19] || (_cache[19] = createBaseVNode("label", { class: "label" }, "Notes internes", -1)),
              withDirectives(createBaseVNode("textarea", {
                "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(form).notesInternes = $event),
                class: "input",
                rows: "3",
                placeholder: "Notes visibles uniquement par les admins et responsables"
              }, null, 512), [
                [vModelText, unref(form).notesInternes]
              ])
            ]),
            unref(error) ? (openBlock(), createElementBlock("div", _hoisted_7, toDisplayString(unref(error)), 1)) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_8, [
              createVNode(_component_NuxtLink, {
                to: "/rh",
                class: "btn-secondary"
              }, {
                default: withCtx(() => [..._cache[20] || (_cache[20] = [
                  createTextVNode("Annuler", -1)
                ])]),
                _: 1
              }),
              createBaseVNode("button", {
                type: "submit",
                disabled: unref(loading),
                class: "btn-primary"
              }, [
                unref(loading) ? (openBlock(), createElementBlock("svg", _hoisted_10, [..._cache[21] || (_cache[21] = [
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
                    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  }, null, -1)
                ])])) : createCommentVNode("", true),
                createTextVNode(" " + toDisplayString(unref(loading) ? "Création..." : "Créer le compte"), 1)
              ], 8, _hoisted_9)
            ])
          ], 32)
        ])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
