import { _ as _sfc_main$1 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$2 } from "./Bm0ZlsGs.js";
import { e as defineComponent, q as reactive, c as createElementBlock, a as createBaseVNode, d as createTextVNode, t as toDisplayString, l as unref, k as withDirectives, C as vModelSelect, F as Fragment, z as renderList, v as vModelText, j as withModifiers, p as createCommentVNode, b as createVNode, o as openBlock, B as normalizeClass, r as ref } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "card p-6" };
const _hoisted_3 = { class: "flex items-center justify-between" };
const _hoisted_4 = { class: "text-4xl font-bold text-indigo-600 dark:text-indigo-400 mt-1" };
const _hoisted_5 = {
  key: 0,
  class: "card p-5"
};
const _hoisted_6 = ["value"];
const _hoisted_7 = { class: "sm:col-span-2" };
const _hoisted_8 = { class: "flex items-end" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "card overflow-hidden" };
const _hoisted_11 = {
  key: 0,
  class: "p-8"
};
const _hoisted_12 = { key: 1 };
const _hoisted_13 = {
  key: 2,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_14 = { class: "text-sm font-medium text-gray-900 dark:text-white" };
const _hoisted_15 = { class: "text-xs text-gray-500" };
const _hoisted_16 = { class: "text-right" };
const _hoisted_17 = {
  key: 0,
  class: "badge badge-green text-xs"
};
const _hoisted_18 = {
  key: 1,
  class: "badge badge-gray text-xs"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { isAdmin } = useAuth();
    const toast = useToast();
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
    const addTransaction = async () => {
      if (!form.userId) return;
      saving.value = true;
      try {
        await $fetch("/api/points", { method: "POST", body: form });
        toast.success("Transaction enregistrée");
        Object.assign(form, { userId: null, amount: 10, type: "credit", reason: "", month: (/* @__PURE__ */ new Date()).toISOString().slice(0, 7) });
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        saving.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[17] || (_cache[17] = createBaseVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, [
          createBaseVNode("h1", { class: "page-title" }, "⭐ Points")
        ], -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", null, [
              _cache[6] || (_cache[6] = createBaseVNode("p", { class: "text-sm text-gray-500 uppercase tracking-wide" }, "Solde actuel", -1)),
              createBaseVNode("p", _hoisted_4, [
                createTextVNode(toDisplayString(unref(data)?.balance ?? 0) + " ", 1),
                _cache[5] || (_cache[5] = createBaseVNode("span", { class: "text-lg font-normal text-gray-500" }, "pts", -1))
              ])
            ]),
            _cache[7] || (_cache[7] = createBaseVNode("div", { class: "text-6xl" }, "💎", -1))
          ])
        ]),
        unref(isAdmin) ? (openBlock(), createElementBlock("div", _hoisted_5, [
          _cache[15] || (_cache[15] = createBaseVNode("h2", { class: "section-title mb-4" }, "Attribuer des points", -1)),
          createBaseVNode("form", {
            onSubmit: withModifiers(addTransaction, ["prevent"]),
            class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          }, [
            createBaseVNode("div", null, [
              _cache[9] || (_cache[9] = createBaseVNode("label", { class: "label" }, "Utilisateur", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).userId = $event),
                class: "input",
                required: ""
              }, [
                _cache[8] || (_cache[8] = createBaseVNode("option", { value: null }, "Sélectionner...", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(users), (u) => {
                  return openBlock(), createElementBlock("option", {
                    key: u.id,
                    value: u.id
                  }, toDisplayString(u.prenom) + " " + toDisplayString(u.nom), 9, _hoisted_6);
                }), 128))
              ], 512), [
                [vModelSelect, unref(form).userId]
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[10] || (_cache[10] = createBaseVNode("label", { class: "label" }, "Montant", -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).amount = $event),
                type: "number",
                min: "1",
                class: "input",
                required: ""
              }, null, 512), [
                [
                  vModelText,
                  unref(form).amount,
                  void 0,
                  { number: true }
                ]
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[12] || (_cache[12] = createBaseVNode("label", { class: "label" }, "Type", -1)),
              withDirectives(createBaseVNode("select", {
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).type = $event),
                class: "input"
              }, [..._cache[11] || (_cache[11] = [
                createBaseVNode("option", { value: "credit" }, "Crédit (+)", -1),
                createBaseVNode("option", { value: "debit" }, "Débit (-)", -1)
              ])], 512), [
                [vModelSelect, unref(form).type]
              ])
            ]),
            createBaseVNode("div", null, [
              _cache[13] || (_cache[13] = createBaseVNode("label", { class: "label" }, "Mois (YYYY-MM)", -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).month = $event),
                type: "month",
                class: "input",
                required: ""
              }, null, 512), [
                [vModelText, unref(form).month]
              ])
            ]),
            createBaseVNode("div", _hoisted_7, [
              _cache[14] || (_cache[14] = createBaseVNode("label", { class: "label" }, "Raison", -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(form).reason = $event),
                type: "text",
                class: "input",
                required: ""
              }, null, 512), [
                [vModelText, unref(form).reason]
              ])
            ]),
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("button", {
                type: "submit",
                disabled: unref(saving),
                class: "btn-primary w-full"
              }, toDisplayString(unref(saving) ? "Enregistrement..." : "Ajouter"), 9, _hoisted_9)
            ])
          ], 32)
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_10, [
          _cache[16] || (_cache[16] = createBaseVNode("div", { class: "p-4 border-b border-gray-100 dark:border-gray-700" }, [
            createBaseVNode("h2", { class: "section-title" }, "Historique")
          ], -1)),
          unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_11, [
            createVNode(_component_LoadingSpinner)
          ])) : !unref(data)?.transactions?.length ? (openBlock(), createElementBlock("div", _hoisted_12, [
            createVNode(_component_EmptyState, {
              icon: "⭐",
              title: "Aucune transaction",
              description: "Votre historique de points apparaîtra ici"
            })
          ])) : (openBlock(), createElementBlock("div", _hoisted_13, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(data).transactions, (t) => {
              return openBlock(), createElementBlock("div", {
                key: t.id,
                class: "flex items-center justify-between px-4 py-3"
              }, [
                createBaseVNode("div", null, [
                  createBaseVNode("p", _hoisted_14, toDisplayString(t.reason), 1),
                  createBaseVNode("p", _hoisted_15, toDisplayString(t.month) + " · " + toDisplayString(formatDate(t.createdAt)), 1)
                ]),
                createBaseVNode("div", _hoisted_16, [
                  createBaseVNode("p", {
                    class: normalizeClass(t.type === "credit" ? "text-green-600 font-bold" : "text-red-500 font-bold")
                  }, toDisplayString(t.type === "credit" ? "+" : "-") + toDisplayString(t.amount) + " pts ", 3),
                  t.validatedAt ? (openBlock(), createElementBlock("span", _hoisted_17, "Validé")) : (openBlock(), createElementBlock("span", _hoisted_18, "En attente"))
                ])
              ]);
            }), 128))
          ]))
        ])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
