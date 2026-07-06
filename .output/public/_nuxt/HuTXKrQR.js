import { _ as _sfc_main$2 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$3 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$1 } from "./BFC1QlfI.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, l as unref, p as createCommentVNode, b as createVNode, F as Fragment, z as renderList, t as toDisplayString, w as withCtx, r as ref, o as openBlock, B as normalizeClass, j as withModifiers, k as withDirectives, v as vModelText, C as vModelSelect, q as reactive } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" };
const _hoisted_3 = {
  key: 0,
  class: "p-8"
};
const _hoisted_4 = { key: 1 };
const _hoisted_5 = {
  key: 2,
  class: "grid grid-cols-1 lg:grid-cols-3 gap-6"
};
const _hoisted_6 = { class: "lg:col-span-1 space-y-3" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "flex items-start justify-between gap-2" };
const _hoisted_9 = { class: "flex-1 min-w-0" };
const _hoisted_10 = { class: "font-semibold text-gray-900 dark:text-white truncate" };
const _hoisted_11 = { class: "text-xs text-gray-500 mt-1" };
const _hoisted_12 = { class: "flex items-center justify-between mt-2 text-xs text-gray-500" };
const _hoisted_13 = { class: "lg:col-span-2" };
const _hoisted_14 = {
  key: 0,
  class: "card p-8 text-center text-gray-500"
};
const _hoisted_15 = {
  key: 1,
  class: "space-y-4"
};
const _hoisted_16 = { class: "card p-5" };
const _hoisted_17 = { class: "flex items-start justify-between gap-4" };
const _hoisted_18 = { class: "section-title" };
const _hoisted_19 = { class: "text-sm text-gray-600 dark:text-gray-400 mt-1 whitespace-pre-wrap" };
const _hoisted_20 = {
  key: 0,
  class: "flex gap-2 flex-shrink-0"
};
const _hoisted_21 = ["selected"];
const _hoisted_22 = ["selected"];
const _hoisted_23 = ["selected"];
const _hoisted_24 = { class: "card p-4" };
const _hoisted_25 = { class: "grid grid-cols-5 gap-2 text-center text-xs" };
const _hoisted_26 = { class: "font-bold text-lg text-gray-900 dark:text-white" };
const _hoisted_27 = { class: "card overflow-hidden" };
const _hoisted_28 = { key: 0 };
const _hoisted_29 = {
  key: 1,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_30 = { class: "text-sm font-medium text-gray-900 dark:text-white" };
const _hoisted_31 = { class: "text-xs text-gray-500" };
const _hoisted_32 = { class: "flex items-center gap-2" };
const _hoisted_33 = ["onChange"];
const _hoisted_34 = ["value", "selected"];
const _hoisted_35 = { class: "grid grid-cols-2 gap-3" };
const _hoisted_36 = ["value"];
const _hoisted_37 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { isAdminOrResponsable } = useAuth();
    const toast = useToast();
    const { data: postings, pending, refresh } = useFetch(
      "/api/recrutement",
      "$7ZTajLuB-3"
      /* nuxt-injected */
    );
    const { data: poles } = useFetch(
      "/api/poles",
      "$rRvsPGEM18"
      /* nuxt-injected */
    );
    const selected = ref(null);
    const detailPosting = ref(null);
    const showCreateModal = ref(false);
    const saving = ref(false);
    const form = reactive({
      title: "",
      description: "",
      status: "draft",
      slots: 1,
      poleId: null
    });
    const appStatuses = [
      { value: "new", label: "Nouveau", badge: "badge badge-gray" },
      { value: "reviewing", label: "En cours", badge: "badge badge-blue" },
      { value: "interview", label: "Entretien", badge: "badge badge-yellow" },
      { value: "accepted", label: "Accepté", badge: "badge badge-green" },
      { value: "rejected", label: "Refusé", badge: "badge badge-red" }
    ];
    const statusBadge = (s) => ({ draft: "badge badge-gray", published: "badge badge-green", closed: "badge badge-red" })[s] ?? "badge";
    const statusLabel = (s) => ({ draft: "Brouillon", published: "Publiée", closed: "Fermée" })[s] ?? s;
    const appStatusBadge = (s) => appStatuses.find((a) => a.value === s)?.badge ?? "badge";
    const appStatusLabel = (s) => appStatuses.find((a) => a.value === s)?.label ?? s;
    const countByStatus = (status) => detailPosting.value?.applications?.filter((a) => a.status === status).length ?? 0;
    const formatDate = (d) => d ? new Date(d).toLocaleDateString("fr-FR") : "";
    const selectPosting = async (p) => {
      selected.value = p;
      try {
        detailPosting.value = await $fetch(`/api/recrutement/${p.id}`);
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const updateStatus = async (p, status) => {
      try {
        await $fetch(`/api/recrutement/${p.id}`, { method: "PATCH", body: { status } });
        toast.success("Statut mis à jour");
        refresh();
        if (selected.value?.id === p.id) await selectPosting({ ...p, status });
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const updateAppStatus = async (app, status) => {
      try {
        await $fetch(`/api/recrutement/applications/${app.id}`, { method: "PATCH", body: { status } });
        toast.success("Statut mis à jour");
        if (selected.value) await selectPosting(selected.value);
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const createPosting = async () => {
      if (!form.title.trim() || !form.description.trim()) return;
      saving.value = true;
      try {
        await $fetch("/api/recrutement", { method: "POST", body: { ...form, poleId: form.poleId || null } });
        toast.success("Offre créée");
        showCreateModal.value = false;
        Object.assign(form, { title: "", description: "", status: "draft", slots: 1, poleId: null });
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        saving.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_LoadingSpinner = _sfc_main$2;
      const _component_EmptyState = _sfc_main$3;
      const _component_AppModal = _sfc_main$1;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[9] || (_cache[9] = createBaseVNode("h1", { class: "page-title" }, "💼 Recrutement", -1)),
          unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("button", {
            key: 0,
            onClick: _cache[0] || (_cache[0] = ($event) => showCreateModal.value = true),
            class: "btn-primary text-sm"
          }, "➕ Nouvelle offre")) : createCommentVNode("", true)
        ]),
        unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_3, [
          createVNode(_component_LoadingSpinner)
        ])) : !unref(postings)?.length ? (openBlock(), createElementBlock("div", _hoisted_4, [
          createVNode(_component_EmptyState, {
            icon: "💼",
            title: "Aucune offre",
            description: "Créez votre première offre d'emploi"
          })
        ])) : (openBlock(), createElementBlock("div", _hoisted_5, [
          createBaseVNode("div", _hoisted_6, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(postings), (p) => {
              return openBlock(), createElementBlock("div", {
                key: p.id,
                onClick: ($event) => selectPosting(p),
                class: normalizeClass(["card p-4 cursor-pointer transition-all hover:shadow-md", unref(selected)?.id === p.id ? "ring-2 ring-indigo-500" : ""])
              }, [
                createBaseVNode("div", _hoisted_8, [
                  createBaseVNode("div", _hoisted_9, [
                    createBaseVNode("p", _hoisted_10, toDisplayString(p.title), 1),
                    createBaseVNode("p", _hoisted_11, toDisplayString(p.pole?.name ?? "Tous pôles"), 1)
                  ]),
                  createBaseVNode("span", {
                    class: normalizeClass([statusBadge(p.status), "text-xs flex-shrink-0"])
                  }, toDisplayString(statusLabel(p.status)), 3)
                ]),
                createBaseVNode("div", _hoisted_12, [
                  createBaseVNode("span", null, toDisplayString(p._count?.applications ?? 0) + " candidature(s)", 1),
                  createBaseVNode("span", null, toDisplayString(p.slots) + " poste(s)", 1)
                ])
              ], 10, _hoisted_7);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_13, [
            !unref(selected) ? (openBlock(), createElementBlock("div", _hoisted_14, [..._cache[10] || (_cache[10] = [
              createBaseVNode("p", null, "Sélectionnez une offre pour voir les candidatures", -1)
            ])])) : (openBlock(), createElementBlock("div", _hoisted_15, [
              createBaseVNode("div", _hoisted_16, [
                createBaseVNode("div", _hoisted_17, [
                  createBaseVNode("div", null, [
                    createBaseVNode("h2", _hoisted_18, toDisplayString(unref(selected).title), 1),
                    createBaseVNode("p", _hoisted_19, toDisplayString(unref(selected).description), 1)
                  ]),
                  unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("div", _hoisted_20, [
                    createBaseVNode("select", {
                      onChange: _cache[1] || (_cache[1] = ($event) => updateStatus(unref(selected), $event.target.value)),
                      class: "input text-sm py-1"
                    }, [
                      createBaseVNode("option", {
                        value: "draft",
                        selected: unref(selected).status === "draft"
                      }, "Brouillon", 8, _hoisted_21),
                      createBaseVNode("option", {
                        value: "published",
                        selected: unref(selected).status === "published"
                      }, "Publiée", 8, _hoisted_22),
                      createBaseVNode("option", {
                        value: "closed",
                        selected: unref(selected).status === "closed"
                      }, "Fermée", 8, _hoisted_23)
                    ], 32)
                  ])) : createCommentVNode("", true)
                ])
              ]),
              createBaseVNode("div", _hoisted_24, [
                _cache[11] || (_cache[11] = createBaseVNode("h3", { class: "text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3" }, "Pipeline", -1)),
                createBaseVNode("div", _hoisted_25, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(appStatuses, (s) => {
                    return createBaseVNode("div", {
                      key: s.value,
                      class: "space-y-1"
                    }, [
                      createBaseVNode("div", _hoisted_26, toDisplayString(countByStatus(s.value)), 1),
                      createBaseVNode("div", {
                        class: normalizeClass(s.badge)
                      }, toDisplayString(s.label), 3)
                    ]);
                  }), 64))
                ])
              ]),
              createBaseVNode("div", _hoisted_27, [
                _cache[12] || (_cache[12] = createBaseVNode("div", { class: "p-4 border-b border-gray-100 dark:border-gray-700" }, [
                  createBaseVNode("h3", { class: "section-title" }, "Candidatures")
                ], -1)),
                !unref(detailPosting)?.applications?.length ? (openBlock(), createElementBlock("div", _hoisted_28, [
                  createVNode(_component_EmptyState, {
                    icon: "📋",
                    title: "Aucune candidature",
                    description: ""
                  })
                ])) : (openBlock(), createElementBlock("div", _hoisted_29, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(detailPosting).applications, (app) => {
                    return openBlock(), createElementBlock("div", {
                      key: app.id,
                      class: "flex items-center justify-between px-4 py-3"
                    }, [
                      createBaseVNode("div", null, [
                        createBaseVNode("p", _hoisted_30, toDisplayString(app.firstName) + " " + toDisplayString(app.lastName), 1),
                        createBaseVNode("p", _hoisted_31, toDisplayString(app.email) + " · " + toDisplayString(formatDate(app.createdAt)), 1)
                      ]),
                      createBaseVNode("div", _hoisted_32, [
                        createBaseVNode("span", {
                          class: normalizeClass([appStatusBadge(app.status), "text-xs"])
                        }, toDisplayString(appStatusLabel(app.status)), 3),
                        unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("select", {
                          key: 0,
                          onChange: ($event) => updateAppStatus(app, $event.target.value),
                          class: "input text-xs py-0.5 px-1"
                        }, [
                          (openBlock(), createElementBlock(Fragment, null, renderList(appStatuses, (s) => {
                            return createBaseVNode("option", {
                              key: s.value,
                              value: s.value,
                              selected: app.status === s.value
                            }, toDisplayString(s.label), 9, _hoisted_34);
                          }), 64))
                        ], 40, _hoisted_33)) : createCommentVNode("", true)
                      ])
                    ]);
                  }), 128))
                ]))
              ])
            ]))
          ])
        ])),
        createVNode(_component_AppModal, {
          show: unref(showCreateModal),
          title: "Nouvelle offre",
          onClose: _cache[8] || (_cache[8] = ($event) => showCreateModal.value = false)
        }, {
          footer: withCtx(() => [
            createBaseVNode("button", {
              onClick: _cache[7] || (_cache[7] = ($event) => showCreateModal.value = false),
              class: "btn-secondary"
            }, "Annuler"),
            createBaseVNode("button", {
              onClick: createPosting,
              disabled: unref(saving),
              class: "btn-primary"
            }, toDisplayString(unref(saving) ? "Création..." : "Créer"), 9, _hoisted_37)
          ]),
          default: withCtx(() => [
            createBaseVNode("form", {
              onSubmit: withModifiers(createPosting, ["prevent"]),
              class: "space-y-4"
            }, [
              createBaseVNode("div", null, [
                _cache[13] || (_cache[13] = createBaseVNode("label", { class: "label" }, "Titre *", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).title = $event),
                  type: "text",
                  class: "input",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(form).title]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[14] || (_cache[14] = createBaseVNode("label", { class: "label" }, "Description *", -1)),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).description = $event),
                  class: "input",
                  rows: "4",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(form).description]
                ])
              ]),
              createBaseVNode("div", _hoisted_35, [
                createBaseVNode("div", null, [
                  _cache[16] || (_cache[16] = createBaseVNode("label", { class: "label" }, "Statut", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(form).status = $event),
                    class: "input"
                  }, [..._cache[15] || (_cache[15] = [
                    createBaseVNode("option", { value: "draft" }, "Brouillon", -1),
                    createBaseVNode("option", { value: "published" }, "Publiée", -1)
                  ])], 512), [
                    [vModelSelect, unref(form).status]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[17] || (_cache[17] = createBaseVNode("label", { class: "label" }, "Postes disponibles", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(form).slots = $event),
                    type: "number",
                    min: "1",
                    class: "input"
                  }, null, 512), [
                    [
                      vModelText,
                      unref(form).slots,
                      void 0,
                      { number: true }
                    ]
                  ])
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[19] || (_cache[19] = createBaseVNode("label", { class: "label" }, "Pôle", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(form).poleId = $event),
                  class: "input"
                }, [
                  _cache[18] || (_cache[18] = createBaseVNode("option", { value: null }, "Tous pôles", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(poles), (p) => {
                    return openBlock(), createElementBlock("option", {
                      key: p.id,
                      value: p.id
                    }, toDisplayString(p.name), 9, _hoisted_36);
                  }), 128))
                ], 512), [
                  [vModelSelect, unref(form).poleId]
                ])
              ])
            ], 32)
          ]),
          _: 1
        }, 8, ["show"])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
