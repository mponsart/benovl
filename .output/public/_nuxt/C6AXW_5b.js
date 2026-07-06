import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { _ as _sfc_main$2 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$3 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$1 } from "./BFC1QlfI.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, b as createVNode, w as withCtx, l as unref, F as Fragment, z as renderList, r as ref, q as reactive, o as openBlock, t as toDisplayString, B as normalizeClass, j as withModifiers, k as withDirectives, v as vModelText, C as vModelSelect, G as vModelCheckbox, p as createCommentVNode } from "./Chs3Ki6-.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "flex items-center justify-between gap-4" };
const _hoisted_3 = { class: "flex items-center gap-4" };
const _hoisted_4 = { class: "card overflow-hidden" };
const _hoisted_5 = { key: 0 };
const _hoisted_6 = { key: 1 };
const _hoisted_7 = {
  key: 2,
  class: "overflow-x-auto"
};
const _hoisted_8 = { class: "w-full text-sm" };
const _hoisted_9 = { class: "divide-y divide-gray-100 dark:divide-gray-700" };
const _hoisted_10 = { class: "px-4 py-3" };
const _hoisted_11 = { class: "font-medium text-gray-900 dark:text-white" };
const _hoisted_12 = { class: "text-xs text-gray-500 md:hidden" };
const _hoisted_13 = { class: "px-4 py-3 text-gray-600 dark:text-gray-400 hidden md:table-cell" };
const _hoisted_14 = { class: "text-xs text-gray-400" };
const _hoisted_15 = { class: "px-4 py-3 text-gray-600 dark:text-gray-400 hidden lg:table-cell" };
const _hoisted_16 = { class: "px-4 py-3" };
const _hoisted_17 = { class: "px-4 py-3 text-gray-600 dark:text-gray-400 hidden sm:table-cell" };
const _hoisted_18 = { class: "px-4 py-3" };
const _hoisted_19 = { class: "flex items-center justify-end gap-1" };
const _hoisted_20 = ["onClick"];
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "grid grid-cols-2 gap-3" };
const _hoisted_23 = { class: "grid grid-cols-2 gap-3" };
const _hoisted_24 = { class: "grid grid-cols-2 gap-3" };
const _hoisted_25 = ["value"];
const _hoisted_26 = { class: "flex items-center gap-2 pt-6" };
const _hoisted_27 = {
  key: 0,
  class: "p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-700 dark:text-red-400 text-sm"
};
const _hoisted_28 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "creneaux",
  setup(__props) {
    const toast = useToast();
    const { data: slots, pending, refresh } = useFetch(
      "/api/planning/slots",
      "$mu1ImzVmxS"
      /* nuxt-injected */
    );
    const { data: poles } = useFetch(
      "/api/poles",
      "$zvehfTdnOy"
      /* nuxt-injected */
    );
    const showModal = ref(false);
    const editingSlot = ref(null);
    const saving = ref(false);
    const formError = ref("");
    const toLocalDatetime = (d) => new Date(d).toISOString().slice(0, 16);
    const form = reactive({
      title: "",
      description: "",
      startAt: "",
      endAt: "",
      location: "",
      maxCapacity: 10,
      poleId: null,
      openForSelfRegistration: false
    });
    const resetForm = () => {
      Object.assign(form, { title: "", description: "", startAt: "", endAt: "", location: "", maxCapacity: 10, poleId: null, openForSelfRegistration: false });
      formError.value = "";
    };
    const openCreateModal = () => {
      resetForm();
      editingSlot.value = null;
      showModal.value = true;
    };
    const closeModal = () => {
      showModal.value = false;
      editingSlot.value = null;
      resetForm();
    };
    const openEditModal = (slot) => {
      editingSlot.value = slot;
      Object.assign(form, { title: slot.title, description: slot.description ?? "", startAt: toLocalDatetime(slot.startAt), endAt: toLocalDatetime(slot.endAt), location: slot.location ?? "", maxCapacity: slot.maxCapacity, poleId: slot.poleId ?? null, openForSelfRegistration: slot.openForSelfRegistration });
      showModal.value = true;
    };
    const handleSubmit = async () => {
      formError.value = "";
      saving.value = true;
      try {
        const body = {
          ...form,
          startAt: new Date(form.startAt).toISOString(),
          endAt: new Date(form.endAt).toISOString()
        };
        if (editingSlot.value) {
          await $fetch(`/api/planning/slots/${editingSlot.value.id}`, { method: "PUT", body });
          toast.success("Créneau modifié");
        } else {
          await $fetch("/api/planning/slots", { method: "POST", body });
          toast.success("Créneau créé");
        }
        closeModal();
        refresh();
      } catch (e) {
        formError.value = e?.data?.message ?? "Erreur";
      } finally {
        saving.value = false;
      }
    };
    const deleteSlot = async (slot) => {
      if (!confirm(`Supprimer "${slot.title}" ?`)) return;
      try {
        await $fetch(`/api/planning/slots/${slot.id}`, { method: "DELETE" });
        toast.success("Créneau supprimé");
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
    const formatTime = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_LoadingSpinner = _sfc_main$2;
      const _component_EmptyState = _sfc_main$3;
      const _component_AppModal = _sfc_main$1;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_NuxtLink, {
              to: "/planning",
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
            _cache[9] || (_cache[9] = createBaseVNode("h1", { class: "page-title" }, "Gestion des créneaux", -1))
          ]),
          createBaseVNode("button", {
            onClick: openCreateModal,
            class: "btn-primary text-sm"
          }, "➕ Nouveau créneau")
        ]),
        createBaseVNode("div", _hoisted_4, [
          unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_5, [
            createVNode(_component_LoadingSpinner)
          ])) : !unref(slots)?.length ? (openBlock(), createElementBlock("div", _hoisted_6, [
            createVNode(_component_EmptyState, {
              icon: "📅",
              title: "Aucun créneau",
              description: "Créez votre premier créneau de planning"
            })
          ])) : (openBlock(), createElementBlock("div", _hoisted_7, [
            createBaseVNode("table", _hoisted_8, [
              _cache[12] || (_cache[12] = createBaseVNode("thead", { class: "bg-gray-50 dark:bg-gray-800/50" }, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Titre"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell" }, "Date"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden lg:table-cell" }, "Lieu"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Places"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden sm:table-cell" }, "Pôle"),
                  createBaseVNode("th", { class: "text-right px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Actions")
                ])
              ], -1)),
              createBaseVNode("tbody", _hoisted_9, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(slots), (slot) => {
                  return openBlock(), createElementBlock("tr", {
                    key: slot.id,
                    class: "hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  }, [
                    createBaseVNode("td", _hoisted_10, [
                      createBaseVNode("p", _hoisted_11, toDisplayString(slot.title), 1),
                      createBaseVNode("p", _hoisted_12, toDisplayString(formatDate(slot.startAt)), 1)
                    ]),
                    createBaseVNode("td", _hoisted_13, [
                      createBaseVNode("p", null, toDisplayString(formatDate(slot.startAt)), 1),
                      createBaseVNode("p", _hoisted_14, toDisplayString(formatTime(slot.startAt)) + " - " + toDisplayString(formatTime(slot.endAt)), 1)
                    ]),
                    createBaseVNode("td", _hoisted_15, toDisplayString(slot.location ?? "—"), 1),
                    createBaseVNode("td", _hoisted_16, [
                      createBaseVNode("span", {
                        class: normalizeClass(["text-xs font-medium", (slot._count?.registrations ?? 0) >= slot.maxCapacity ? "text-red-600" : "text-gray-600 dark:text-gray-400"])
                      }, toDisplayString(slot._count?.registrations ?? 0) + "/" + toDisplayString(slot.maxCapacity), 3)
                    ]),
                    createBaseVNode("td", _hoisted_17, toDisplayString(slot.pole?.name ?? "—"), 1),
                    createBaseVNode("td", _hoisted_18, [
                      createBaseVNode("div", _hoisted_19, [
                        createBaseVNode("button", {
                          onClick: ($event) => openEditModal(slot),
                          class: "p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 transition-colors",
                          title: "Modifier"
                        }, [..._cache[10] || (_cache[10] = [
                          createBaseVNode("svg", {
                            class: "w-4 h-4",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor"
                          }, [
                            createBaseVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            })
                          ], -1)
                        ])], 8, _hoisted_20),
                        createBaseVNode("button", {
                          onClick: ($event) => deleteSlot(slot),
                          class: "p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-500 hover:text-red-600 transition-colors",
                          title: "Supprimer"
                        }, [..._cache[11] || (_cache[11] = [
                          createBaseVNode("svg", {
                            class: "w-4 h-4",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor"
                          }, [
                            createBaseVNode("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              "stroke-width": "2",
                              d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            })
                          ], -1)
                        ])], 8, _hoisted_21)
                      ])
                    ])
                  ]);
                }), 128))
              ])
            ])
          ]))
        ]),
        createVNode(_component_AppModal, {
          show: unref(showModal),
          title: unref(editingSlot) ? "Modifier le créneau" : "Nouveau créneau",
          size: "lg",
          onClose: closeModal
        }, {
          footer: withCtx(() => [
            createBaseVNode("button", {
              onClick: closeModal,
              class: "btn-secondary"
            }, "Annuler"),
            createBaseVNode("button", {
              onClick: handleSubmit,
              disabled: unref(saving),
              class: "btn-primary"
            }, toDisplayString(unref(saving) ? "Enregistrement..." : unref(editingSlot) ? "Modifier" : "Créer"), 9, _hoisted_28)
          ]),
          default: withCtx(() => [
            createBaseVNode("form", {
              onSubmit: withModifiers(handleSubmit, ["prevent"]),
              class: "space-y-4"
            }, [
              createBaseVNode("div", null, [
                _cache[13] || (_cache[13] = createBaseVNode("label", { class: "label" }, "Titre *", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(form).title = $event),
                  type: "text",
                  class: "input",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(form).title]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[14] || (_cache[14] = createBaseVNode("label", { class: "label" }, "Description", -1)),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).description = $event),
                  class: "input",
                  rows: "2"
                }, null, 512), [
                  [vModelText, unref(form).description]
                ])
              ]),
              createBaseVNode("div", _hoisted_22, [
                createBaseVNode("div", null, [
                  _cache[15] || (_cache[15] = createBaseVNode("label", { class: "label" }, "Début *", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).startAt = $event),
                    type: "datetime-local",
                    class: "input",
                    required: ""
                  }, null, 512), [
                    [vModelText, unref(form).startAt]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[16] || (_cache[16] = createBaseVNode("label", { class: "label" }, "Fin *", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).endAt = $event),
                    type: "datetime-local",
                    class: "input",
                    required: ""
                  }, null, 512), [
                    [vModelText, unref(form).endAt]
                  ])
                ])
              ]),
              createBaseVNode("div", _hoisted_23, [
                createBaseVNode("div", null, [
                  _cache[17] || (_cache[17] = createBaseVNode("label", { class: "label" }, "Lieu", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(form).location = $event),
                    type: "text",
                    class: "input"
                  }, null, 512), [
                    [vModelText, unref(form).location]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[18] || (_cache[18] = createBaseVNode("label", { class: "label" }, "Capacité max *", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(form).maxCapacity = $event),
                    type: "number",
                    class: "input",
                    min: "1",
                    required: ""
                  }, null, 512), [
                    [
                      vModelText,
                      unref(form).maxCapacity,
                      void 0,
                      { number: true }
                    ]
                  ])
                ])
              ]),
              createBaseVNode("div", _hoisted_24, [
                createBaseVNode("div", null, [
                  _cache[20] || (_cache[20] = createBaseVNode("label", { class: "label" }, "Pôle", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(form).poleId = $event),
                    class: "input"
                  }, [
                    _cache[19] || (_cache[19] = createBaseVNode("option", { value: null }, "Aucun pôle", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(poles), (p) => {
                      return openBlock(), createElementBlock("option", {
                        key: p.id,
                        value: p.id
                      }, toDisplayString(p.name), 9, _hoisted_25);
                    }), 128))
                  ], 512), [
                    [vModelSelect, unref(form).poleId]
                  ])
                ]),
                createBaseVNode("div", _hoisted_26, [
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(form).openForSelfRegistration = $event),
                    type: "checkbox",
                    id: "selfReg",
                    class: "rounded"
                  }, null, 512), [
                    [vModelCheckbox, unref(form).openForSelfRegistration]
                  ]),
                  _cache[21] || (_cache[21] = createBaseVNode("label", {
                    for: "selfReg",
                    class: "text-sm text-gray-700 dark:text-gray-300"
                  }, "Auto-inscription", -1))
                ])
              ]),
              unref(formError) ? (openBlock(), createElementBlock("div", _hoisted_27, toDisplayString(unref(formError)), 1)) : createCommentVNode("", true)
            ], 32)
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
