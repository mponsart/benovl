import { _ as _sfc_main$2 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$3 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$1 } from "./BFC1QlfI.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, l as unref, p as createCommentVNode, b as createVNode, F as Fragment, z as renderList, w as withCtx, r as ref, o as openBlock, B as normalizeClass, t as toDisplayString, j as withModifiers, k as withDirectives, v as vModelText, C as vModelSelect, q as reactive } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "flex items-center justify-between gap-4" };
const _hoisted_3 = { key: 0 };
const _hoisted_4 = { key: 1 };
const _hoisted_5 = {
  key: 2,
  class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
};
const _hoisted_6 = { class: "flex items-start gap-3" };
const _hoisted_7 = { class: "flex-1 min-w-0" };
const _hoisted_8 = { class: "text-sm font-medium text-gray-900 dark:text-white truncate" };
const _hoisted_9 = { class: "text-xs text-gray-500 mt-0.5" };
const _hoisted_10 = {
  key: 0,
  class: "ml-2"
};
const _hoisted_11 = {
  key: 0,
  class: "text-xs text-gray-400 mt-1"
};
const _hoisted_12 = { class: "text-xs text-gray-400 mt-0.5" };
const _hoisted_13 = { class: "flex items-center justify-end gap-1 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = ["value"];
const _hoisted_16 = {
  key: 0,
  class: "p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-700 dark:text-red-400 text-sm"
};
const _hoisted_17 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { isAdminOrResponsable } = useAuth();
    const toast = useToast();
    const showCreateModal = ref(false);
    const saving = ref(false);
    const formError = ref("");
    const { data: documents, pending, refresh } = useFetch(
      "/api/documents",
      "$qtyD0eQDbP"
      /* nuxt-injected */
    );
    const { data: users } = useFetch(
      "/api/users",
      "$cJ2r2ow_qO"
      /* nuxt-injected */
    );
    const form = reactive({ name: "", filename: "", type: "autre", userId: null });
    const handleCreate = async () => {
      formError.value = "";
      saving.value = true;
      try {
        await $fetch("/api/documents", { method: "POST", body: form });
        toast.success("Document ajouté");
        showCreateModal.value = false;
        Object.assign(form, { name: "", filename: "", type: "autre", userId: null });
        refresh();
      } catch (e) {
        formError.value = e?.data?.message ?? "Erreur";
      } finally {
        saving.value = false;
      }
    };
    const deleteDoc = async (doc) => {
      if (!confirm(`Supprimer "${doc.name}" ?`)) return;
      try {
        await $fetch(`/api/documents/${doc.id}`, { method: "DELETE" });
        toast.success("Document supprimé");
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const docTypeIcon = (t) => ({ attestation: "📜", convention: "📋", autre: "📄" })[t] ?? "📄";
    const docTypeLabel = (t) => ({ attestation: "Attestation", convention: "Convention", autre: "Autre" })[t] ?? "Autre";
    const docTypeColor = (t) => ({ attestation: "bg-yellow-100 dark:bg-yellow-900/30", convention: "bg-blue-100 dark:bg-blue-900/30", autre: "bg-gray-100 dark:bg-gray-700" })[t] ?? "bg-gray-100";
    const docBadgeClass = (t) => ({ attestation: "badge badge-yellow", convention: "badge badge-blue", autre: "badge" })[t] ?? "badge";
    const formatSize = (bytes) => bytes < 1024 ? `${bytes}o` : bytes < 1048576 ? `${(bytes / 1024).toFixed(0)}Ko` : `${(bytes / 1048576).toFixed(1)}Mo`;
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
    return (_ctx, _cache) => {
      const _component_LoadingSpinner = _sfc_main$2;
      const _component_EmptyState = _sfc_main$3;
      const _component_AppModal = _sfc_main$1;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[7] || (_cache[7] = createBaseVNode("h1", { class: "page-title" }, "Documents", -1)),
          unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("button", {
            key: 0,
            onClick: _cache[0] || (_cache[0] = ($event) => showCreateModal.value = true),
            class: "btn-primary text-sm"
          }, "➕ Ajouter un document")) : createCommentVNode("", true)
        ]),
        unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_3, [
          createVNode(_component_LoadingSpinner)
        ])) : !unref(documents)?.length ? (openBlock(), createElementBlock("div", _hoisted_4, [
          createVNode(_component_EmptyState, {
            icon: "📄",
            title: "Aucun document",
            description: "Aucun document disponible pour le moment"
          })
        ])) : (openBlock(), createElementBlock("div", _hoisted_5, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(documents), (doc) => {
            return openBlock(), createElementBlock("div", {
              key: doc.id,
              class: "card p-4 hover:shadow-md transition-shadow"
            }, [
              createBaseVNode("div", _hoisted_6, [
                createBaseVNode("div", {
                  class: normalizeClass(["w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0", docTypeColor(doc.type)])
                }, toDisplayString(docTypeIcon(doc.type)), 3),
                createBaseVNode("div", _hoisted_7, [
                  createBaseVNode("p", _hoisted_8, toDisplayString(doc.name), 1),
                  createBaseVNode("p", _hoisted_9, [
                    createBaseVNode("span", {
                      class: normalizeClass(docBadgeClass(doc.type))
                    }, toDisplayString(docTypeLabel(doc.type)), 3),
                    doc.size ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(formatSize(doc.size)), 1)) : createCommentVNode("", true)
                  ]),
                  doc.user ? (openBlock(), createElementBlock("p", _hoisted_11, toDisplayString(doc.user.prenom) + " " + toDisplayString(doc.user.nom), 1)) : createCommentVNode("", true),
                  createBaseVNode("p", _hoisted_12, toDisplayString(formatDate(doc.createdAt)), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_13, [
                unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  onClick: ($event) => deleteDoc(doc),
                  class: "p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600 transition-colors"
                }, [..._cache[8] || (_cache[8] = [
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
                ])], 8, _hoisted_14)) : createCommentVNode("", true)
              ])
            ]);
          }), 128))
        ])),
        createVNode(_component_AppModal, {
          show: unref(showCreateModal),
          title: "Ajouter un document",
          onClose: _cache[6] || (_cache[6] = ($event) => showCreateModal.value = false)
        }, {
          footer: withCtx(() => [
            createBaseVNode("button", {
              onClick: _cache[5] || (_cache[5] = ($event) => showCreateModal.value = false),
              class: "btn-secondary"
            }, "Annuler"),
            createBaseVNode("button", {
              onClick: handleCreate,
              disabled: unref(saving),
              class: "btn-primary"
            }, toDisplayString(unref(saving) ? "Enregistrement..." : "Ajouter"), 9, _hoisted_17)
          ]),
          default: withCtx(() => [
            createBaseVNode("form", {
              onSubmit: withModifiers(handleCreate, ["prevent"]),
              class: "space-y-4"
            }, [
              createBaseVNode("div", null, [
                _cache[9] || (_cache[9] = createBaseVNode("label", { class: "label" }, "Nom du document *", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).name = $event),
                  type: "text",
                  class: "input",
                  required: "",
                  placeholder: "Ex: Attestation bénévole 2024"
                }, null, 512), [
                  [vModelText, unref(form).name]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[10] || (_cache[10] = createBaseVNode("label", { class: "label" }, "Nom du fichier *", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).filename = $event),
                  type: "text",
                  class: "input",
                  required: "",
                  placeholder: "Ex: attestation-2024.pdf"
                }, null, 512), [
                  [vModelText, unref(form).filename]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[12] || (_cache[12] = createBaseVNode("label", { class: "label" }, "Type *", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).type = $event),
                  class: "input"
                }, [..._cache[11] || (_cache[11] = [
                  createBaseVNode("option", { value: "attestation" }, "Attestation", -1),
                  createBaseVNode("option", { value: "convention" }, "Convention", -1),
                  createBaseVNode("option", { value: "autre" }, "Autre", -1)
                ])], 512), [
                  [vModelSelect, unref(form).type]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[14] || (_cache[14] = createBaseVNode("label", { class: "label" }, "Bénévole concerné", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(form).userId = $event),
                  class: "input"
                }, [
                  _cache[13] || (_cache[13] = createBaseVNode("option", { value: null }, "Document général", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(users), (u) => {
                    return openBlock(), createElementBlock("option", {
                      key: u.id,
                      value: u.id
                    }, toDisplayString(u.prenom) + " " + toDisplayString(u.nom), 9, _hoisted_15);
                  }), 128))
                ], 512), [
                  [vModelSelect, unref(form).userId]
                ])
              ]),
              unref(formError) ? (openBlock(), createElementBlock("div", _hoisted_16, toDisplayString(unref(formError)), 1)) : createCommentVNode("", true)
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
