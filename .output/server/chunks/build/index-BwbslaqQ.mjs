import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$3 } from './AppModal-Upxettq2.mjs';
import { defineComponent, ref, reactive, mergeProps, unref, withCtx, createVNode, withModifiers, withDirectives, vModelText, vModelSelect, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';
import { u as useFetch } from './fetch-D5yiKSYj.mjs';
import './state-DVSaO_PC.mjs';
import './server.mjs';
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
  __name: "index",
  __ssrInlineRender: true,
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
      var _a, _b;
      formError.value = "";
      saving.value = true;
      try {
        await $fetch("/api/documents", { method: "POST", body: form });
        toast.success("Document ajout\xE9");
        showCreateModal.value = false;
        Object.assign(form, { name: "", filename: "", type: "autre", userId: null });
        refresh();
      } catch (e) {
        formError.value = (_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur";
      } finally {
        saving.value = false;
      }
    };
    const docTypeIcon = (t) => {
      var _a;
      return (_a = { attestation: "\u{1F4DC}", convention: "\u{1F4CB}", autre: "\u{1F4C4}" }[t]) != null ? _a : "\u{1F4C4}";
    };
    const docTypeLabel = (t) => {
      var _a;
      return (_a = { attestation: "Attestation", convention: "Convention", autre: "Autre" }[t]) != null ? _a : "Autre";
    };
    const docTypeColor = (t) => {
      var _a;
      return (_a = { attestation: "bg-yellow-100 dark:bg-yellow-900/30", convention: "bg-blue-100 dark:bg-blue-900/30", autre: "bg-gray-100 dark:bg-gray-700" }[t]) != null ? _a : "bg-gray-100";
    };
    const docBadgeClass = (t) => {
      var _a;
      return (_a = { attestation: "badge badge-yellow", convention: "badge badge-blue", autre: "badge" }[t]) != null ? _a : "badge";
    };
    const formatSize = (bytes) => bytes < 1024 ? `${bytes}o` : bytes < 1048576 ? `${(bytes / 1024).toFixed(0)}Ko` : `${(bytes / 1048576).toFixed(1)}Mo`;
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_AppModal = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between gap-4"><h1 class="page-title">Documents</h1>`);
      if (unref(isAdminOrResponsable)) {
        _push(`<button class="btn-primary text-sm">\u2795 Ajouter un document</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(pending)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_a = unref(documents)) == null ? void 0 : _a.length)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F4C4}",
          title: "Aucun document",
          description: "Aucun document disponible pour le moment"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"><!--[-->`);
        ssrRenderList(unref(documents), (doc) => {
          _push(`<div class="card p-4 hover:shadow-md transition-shadow"><div class="flex items-start gap-3"><div class="${ssrRenderClass(["w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0", docTypeColor(doc.type)])}">${ssrInterpolate(docTypeIcon(doc.type))}</div><div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900 dark:text-white truncate">${ssrInterpolate(doc.name)}</p><p class="text-xs text-gray-500 mt-0.5"><span class="${ssrRenderClass(docBadgeClass(doc.type))}">${ssrInterpolate(docTypeLabel(doc.type))}</span>`);
          if (doc.size) {
            _push(`<span class="ml-2">${ssrInterpolate(formatSize(doc.size))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</p>`);
          if (doc.user) {
            _push(`<p class="text-xs text-gray-400 mt-1">${ssrInterpolate(doc.user.prenom)} ${ssrInterpolate(doc.user.nom)}</p>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(formatDate(doc.createdAt))}</p></div></div><div class="flex items-center justify-end gap-1 mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">`);
          if (unref(isAdminOrResponsable)) {
            _push(`<button class="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-600 transition-colors"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(ssrRenderComponent(_component_AppModal, {
        show: unref(showCreateModal),
        title: "Ajouter un document",
        onClose: ($event) => showCreateModal.value = false
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button class="btn-secondary"${_scopeId}>Annuler</button><button${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} class="btn-primary"${_scopeId}>${ssrInterpolate(unref(saving) ? "Enregistrement..." : "Ajouter")}</button>`);
          } else {
            return [
              createVNode("button", {
                onClick: ($event) => showCreateModal.value = false,
                class: "btn-secondary"
              }, "Annuler", 8, ["onClick"]),
              createVNode("button", {
                onClick: handleCreate,
                disabled: unref(saving),
                class: "btn-primary"
              }, toDisplayString(unref(saving) ? "Enregistrement..." : "Ajouter"), 9, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Nom du document *</label><input${ssrRenderAttr("value", unref(form).name)} type="text" class="input" required placeholder="Ex: Attestation b\xE9n\xE9vole 2024"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Nom du fichier *</label><input${ssrRenderAttr("value", unref(form).filename)} type="text" class="input" required placeholder="Ex: attestation-2024.pdf"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Type *</label><select class="input"${_scopeId}><option value="attestation"${ssrIncludeBooleanAttr(Array.isArray(unref(form).type) ? ssrLooseContain(unref(form).type, "attestation") : ssrLooseEqual(unref(form).type, "attestation")) ? " selected" : ""}${_scopeId}>Attestation</option><option value="convention"${ssrIncludeBooleanAttr(Array.isArray(unref(form).type) ? ssrLooseContain(unref(form).type, "convention") : ssrLooseEqual(unref(form).type, "convention")) ? " selected" : ""}${_scopeId}>Convention</option><option value="autre"${ssrIncludeBooleanAttr(Array.isArray(unref(form).type) ? ssrLooseContain(unref(form).type, "autre") : ssrLooseEqual(unref(form).type, "autre")) ? " selected" : ""}${_scopeId}>Autre</option></select></div><div${_scopeId}><label class="label"${_scopeId}>B\xE9n\xE9vole concern\xE9</label><select class="input"${_scopeId}><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).userId) ? ssrLooseContain(unref(form).userId, null) : ssrLooseEqual(unref(form).userId, null)) ? " selected" : ""}${_scopeId}>Document g\xE9n\xE9ral</option><!--[-->`);
            ssrRenderList(unref(users), (u) => {
              _push2(`<option${ssrRenderAttr("value", u.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).userId) ? ssrLooseContain(unref(form).userId, u.id) : ssrLooseEqual(unref(form).userId, u.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(u.prenom)} ${ssrInterpolate(u.nom)}</option>`);
            });
            _push2(`<!--]--></select></div>`);
            if (unref(formError)) {
              _push2(`<div class="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-700 dark:text-red-400 text-sm"${_scopeId}>${ssrInterpolate(unref(formError))}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(handleCreate, ["prevent"]),
                class: "space-y-4"
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Nom du document *"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).name = $event,
                    type: "text",
                    class: "input",
                    required: "",
                    placeholder: "Ex: Attestation b\xE9n\xE9vole 2024"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).name]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Nom du fichier *"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).filename = $event,
                    type: "text",
                    class: "input",
                    required: "",
                    placeholder: "Ex: attestation-2024.pdf"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).filename]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Type *"),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).type = $event,
                    class: "input"
                  }, [
                    createVNode("option", { value: "attestation" }, "Attestation"),
                    createVNode("option", { value: "convention" }, "Convention"),
                    createVNode("option", { value: "autre" }, "Autre")
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(form).type]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "B\xE9n\xE9vole concern\xE9"),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).userId = $event,
                    class: "input"
                  }, [
                    createVNode("option", { value: null }, "Document g\xE9n\xE9ral"),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(users), (u) => {
                      return openBlock(), createBlock("option", {
                        key: u.id,
                        value: u.id
                      }, toDisplayString(u.prenom) + " " + toDisplayString(u.nom), 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(form).userId]
                  ])
                ]),
                unref(formError) ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-700 dark:text-red-400 text-sm"
                }, toDisplayString(unref(formError)), 1)) : createCommentVNode("", true)
              ], 32)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/documents/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-BwbslaqQ.mjs.map
