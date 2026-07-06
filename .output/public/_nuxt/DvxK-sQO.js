import { _ as _sfc_main$2 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$3 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$1 } from "./BFC1QlfI.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, l as unref, p as createCommentVNode, B as normalizeClass, b as createVNode, F as Fragment, z as renderList, w as withCtx, r as ref, q as reactive, o as openBlock, t as toDisplayString, j as withModifiers, k as withDirectives, v as vModelText, C as vModelSelect, G as vModelCheckbox, x as computed } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "flex items-center justify-between gap-4" };
const _hoisted_3 = { class: "flex items-center gap-3" };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = { key: 1 };
const _hoisted_6 = {
  key: 2,
  class: "space-y-4"
};
const _hoisted_7 = { class: "flex items-start justify-between gap-3" };
const _hoisted_8 = { class: "flex items-start gap-3 flex-1" };
const _hoisted_9 = {
  key: 0,
  class: "text-yellow-500 text-xl flex-shrink-0 mt-0.5"
};
const _hoisted_10 = { class: "flex-1" };
const _hoisted_11 = { class: "flex items-center gap-2 flex-wrap mb-1" };
const _hoisted_12 = { class: "text-base font-semibold text-gray-900 dark:text-white" };
const _hoisted_13 = { class: "text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap" };
const _hoisted_14 = { class: "text-xs text-gray-400 mt-2" };
const _hoisted_15 = {
  key: 0,
  class: "flex items-center gap-1 flex-shrink-0"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "grid grid-cols-2 gap-3" };
const _hoisted_19 = { key: 0 };
const _hoisted_20 = ["value"];
const _hoisted_21 = { class: "flex items-center gap-2" };
const _hoisted_22 = {
  key: 0,
  class: "p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-700 dark:text-red-400 text-sm"
};
const _hoisted_23 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { isAdmin } = useAuth();
    const toast = useToast();
    const filter = ref("");
    const showModal = ref(false);
    const editing = ref(null);
    const saving = ref(false);
    const formError = ref("");
    const { data: announcements, pending, refresh } = useFetch(
      "/api/announcements",
      "$-61wJtG-dS"
      /* nuxt-injected */
    );
    const { data: poles } = useFetch(
      "/api/poles",
      "$xKN7zhaJEq"
      /* nuxt-injected */
    );
    const form = reactive({ title: "", content: "", type: "global", poleId: null, isPinned: false });
    const filteredAnnouncements = computed(() => {
      if (!announcements.value) return [];
      if (!filter.value) return announcements.value;
      return announcements.value.filter((a) => a.type === filter.value);
    });
    const resetForm = () => Object.assign(form, { title: "", content: "", type: "global", poleId: null, isPinned: false });
    const openCreate = () => {
      resetForm();
      editing.value = null;
      showModal.value = true;
    };
    const closeModal = () => {
      showModal.value = false;
      editing.value = null;
      formError.value = "";
    };
    const openEdit = (a) => {
      editing.value = a;
      Object.assign(form, { title: a.title, content: a.content, type: a.type, poleId: a.poleId ?? null, isPinned: a.isPinned });
      showModal.value = true;
    };
    const handleSubmit = async () => {
      formError.value = "";
      saving.value = true;
      try {
        if (editing.value) {
          await $fetch(`/api/announcements/${editing.value.id}`, { method: "PUT", body: form });
          toast.success("Annonce modifiée");
        } else {
          await $fetch("/api/announcements", { method: "POST", body: form });
          toast.success("Annonce publiée");
        }
        closeModal();
        refresh();
      } catch (e) {
        formError.value = e?.data?.message ?? "Erreur";
      } finally {
        saving.value = false;
      }
    };
    const deleteAnnouncement = async (a) => {
      if (!confirm(`Supprimer "${a.title}" ?`)) return;
      try {
        await $fetch(`/api/announcements/${a.id}`, { method: "DELETE" });
        toast.success("Annonce supprimée");
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
    return (_ctx, _cache) => {
      const _component_LoadingSpinner = _sfc_main$2;
      const _component_EmptyState = _sfc_main$3;
      const _component_AppModal = _sfc_main$1;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[8] || (_cache[8] = createBaseVNode("h1", { class: "page-title" }, "Communication", -1)),
          unref(isAdmin) ? (openBlock(), createElementBlock("button", {
            key: 0,
            onClick: openCreate,
            class: "btn-primary text-sm"
          }, "➕ Nouvelle annonce")) : createCommentVNode("", true)
        ]),
        createBaseVNode("div", _hoisted_3, [
          createBaseVNode("button", {
            onClick: _cache[0] || (_cache[0] = ($event) => filter.value = ""),
            class: normalizeClass(["btn text-sm px-3 py-1.5", !unref(filter) ? "btn-primary" : "btn-secondary"])
          }, "Toutes", 2),
          createBaseVNode("button", {
            onClick: _cache[1] || (_cache[1] = ($event) => filter.value = "global"),
            class: normalizeClass(["btn text-sm px-3 py-1.5", unref(filter) === "global" ? "btn-primary" : "btn-secondary"])
          }, "Globales", 2),
          createBaseVNode("button", {
            onClick: _cache[2] || (_cache[2] = ($event) => filter.value = "pole"),
            class: normalizeClass(["btn text-sm px-3 py-1.5", unref(filter) === "pole" ? "btn-primary" : "btn-secondary"])
          }, "Par pôle", 2)
        ]),
        unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_4, [
          createVNode(_component_LoadingSpinner)
        ])) : !unref(filteredAnnouncements)?.length ? (openBlock(), createElementBlock("div", _hoisted_5, [
          createVNode(_component_EmptyState, {
            icon: "📢",
            title: "Aucune annonce",
            description: "Pas d'annonce pour le moment"
          })
        ])) : (openBlock(), createElementBlock("div", _hoisted_6, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(filteredAnnouncements), (a) => {
            return openBlock(), createElementBlock("div", {
              key: a.id,
              class: "card p-5 hover:shadow-md transition-shadow"
            }, [
              createBaseVNode("div", _hoisted_7, [
                createBaseVNode("div", _hoisted_8, [
                  a.isPinned ? (openBlock(), createElementBlock("span", _hoisted_9, "📌")) : createCommentVNode("", true),
                  createBaseVNode("div", _hoisted_10, [
                    createBaseVNode("div", _hoisted_11, [
                      createBaseVNode("h3", _hoisted_12, toDisplayString(a.title), 1),
                      createBaseVNode("span", {
                        class: normalizeClass(a.type === "global" ? "badge badge-blue" : "badge badge-purple")
                      }, toDisplayString(a.type === "global" ? "🌍 Global" : `📍 ${a.pole?.name ?? "Pôle"}`), 3)
                    ]),
                    createBaseVNode("p", _hoisted_13, toDisplayString(a.content), 1),
                    createBaseVNode("p", _hoisted_14, toDisplayString(formatDate(a.createdAt)), 1)
                  ])
                ]),
                unref(isAdmin) ? (openBlock(), createElementBlock("div", _hoisted_15, [
                  createBaseVNode("button", {
                    onClick: ($event) => openEdit(a),
                    class: "p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 transition-colors"
                  }, [..._cache[9] || (_cache[9] = [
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
                  ])], 8, _hoisted_16),
                  createBaseVNode("button", {
                    onClick: ($event) => deleteAnnouncement(a),
                    class: "p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-500 hover:text-red-600 transition-colors"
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
                        d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      })
                    ], -1)
                  ])], 8, _hoisted_17)
                ])) : createCommentVNode("", true)
              ])
            ]);
          }), 128))
        ])),
        createVNode(_component_AppModal, {
          show: unref(showModal),
          title: unref(editing) ? "Modifier l'annonce" : "Nouvelle annonce",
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
            }, toDisplayString(unref(saving) ? "Enregistrement..." : unref(editing) ? "Modifier" : "Publier"), 9, _hoisted_23)
          ]),
          default: withCtx(() => [
            createBaseVNode("form", {
              onSubmit: withModifiers(handleSubmit, ["prevent"]),
              class: "space-y-4"
            }, [
              createBaseVNode("div", null, [
                _cache[11] || (_cache[11] = createBaseVNode("label", { class: "label" }, "Titre *", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).title = $event),
                  type: "text",
                  class: "input",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(form).title]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[12] || (_cache[12] = createBaseVNode("label", { class: "label" }, "Contenu *", -1)),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(form).content = $event),
                  class: "input",
                  rows: "5",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(form).content]
                ])
              ]),
              createBaseVNode("div", _hoisted_18, [
                createBaseVNode("div", null, [
                  _cache[14] || (_cache[14] = createBaseVNode("label", { class: "label" }, "Type *", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(form).type = $event),
                    class: "input"
                  }, [..._cache[13] || (_cache[13] = [
                    createBaseVNode("option", { value: "global" }, "Global", -1),
                    createBaseVNode("option", { value: "pole" }, "Par pôle", -1)
                  ])], 512), [
                    [vModelSelect, unref(form).type]
                  ])
                ]),
                unref(form).type === "pole" ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  _cache[16] || (_cache[16] = createBaseVNode("label", { class: "label" }, "Pôle", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(form).poleId = $event),
                    class: "input"
                  }, [
                    _cache[15] || (_cache[15] = createBaseVNode("option", { value: null }, "Sélectionner...", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(poles), (p) => {
                      return openBlock(), createElementBlock("option", {
                        key: p.id,
                        value: p.id
                      }, toDisplayString(p.name), 9, _hoisted_20);
                    }), 128))
                  ], 512), [
                    [vModelSelect, unref(form).poleId]
                  ])
                ])) : createCommentVNode("", true)
              ]),
              createBaseVNode("div", _hoisted_21, [
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(form).isPinned = $event),
                  type: "checkbox",
                  id: "pinned",
                  class: "rounded"
                }, null, 512), [
                  [vModelCheckbox, unref(form).isPinned]
                ]),
                _cache[17] || (_cache[17] = createBaseVNode("label", {
                  for: "pinned",
                  class: "text-sm text-gray-700 dark:text-gray-300"
                }, "Épingler cette annonce", -1))
              ]),
              unref(formError) ? (openBlock(), createElementBlock("div", _hoisted_22, toDisplayString(unref(formError)), 1)) : createCommentVNode("", true)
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
