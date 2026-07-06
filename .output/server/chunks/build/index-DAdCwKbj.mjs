import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$3 } from './AppModal-Upxettq2.mjs';
import { defineComponent, ref, reactive, computed, mergeProps, unref, withCtx, createVNode, withModifiers, withDirectives, vModelText, vModelSelect, openBlock, createBlock, Fragment, renderList, toDisplayString, createCommentVNode, vModelCheckbox, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
    const closeModal = () => {
      showModal.value = false;
      editing.value = null;
      formError.value = "";
    };
    const handleSubmit = async () => {
      var _a, _b;
      formError.value = "";
      saving.value = true;
      try {
        if (editing.value) {
          await $fetch(`/api/announcements/${editing.value.id}`, { method: "PUT", body: form });
          toast.success("Annonce modifi\xE9e");
        } else {
          await $fetch("/api/announcements", { method: "POST", body: form });
          toast.success("Annonce publi\xE9e");
        }
        closeModal();
        refresh();
      } catch (e) {
        formError.value = (_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur";
      } finally {
        saving.value = false;
      }
    };
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_AppModal = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between gap-4"><h1 class="page-title">Communication</h1>`);
      if (unref(isAdmin)) {
        _push(`<button class="btn-primary text-sm">\u2795 Nouvelle annonce</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="flex items-center gap-3"><button class="${ssrRenderClass(["btn text-sm px-3 py-1.5", !unref(filter) ? "btn-primary" : "btn-secondary"])}">Toutes</button><button class="${ssrRenderClass(["btn text-sm px-3 py-1.5", unref(filter) === "global" ? "btn-primary" : "btn-secondary"])}">Globales</button><button class="${ssrRenderClass(["btn text-sm px-3 py-1.5", unref(filter) === "pole" ? "btn-primary" : "btn-secondary"])}">Par p\xF4le</button></div>`);
      if (unref(pending)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_a = unref(filteredAnnouncements)) == null ? void 0 : _a.length)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F4E2}",
          title: "Aucune annonce",
          description: "Pas d'annonce pour le moment"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="space-y-4"><!--[-->`);
        ssrRenderList(unref(filteredAnnouncements), (a) => {
          var _a2, _b;
          _push(`<div class="card p-5 hover:shadow-md transition-shadow"><div class="flex items-start justify-between gap-3"><div class="flex items-start gap-3 flex-1">`);
          if (a.isPinned) {
            _push(`<span class="text-yellow-500 text-xl flex-shrink-0 mt-0.5">\u{1F4CC}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="flex-1"><div class="flex items-center gap-2 flex-wrap mb-1"><h3 class="text-base font-semibold text-gray-900 dark:text-white">${ssrInterpolate(a.title)}</h3><span class="${ssrRenderClass(a.type === "global" ? "badge badge-blue" : "badge badge-purple")}">${ssrInterpolate(a.type === "global" ? "\u{1F30D} Global" : `\u{1F4CD} ${(_b = (_a2 = a.pole) == null ? void 0 : _a2.name) != null ? _b : "P\xF4le"}`)}</span></div><p class="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-wrap">${ssrInterpolate(a.content)}</p><p class="text-xs text-gray-400 mt-2">${ssrInterpolate(formatDate(a.createdAt))}</p></div></div>`);
          if (unref(isAdmin)) {
            _push(`<div class="flex items-center gap-1 flex-shrink-0"><button class="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 transition-colors"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button><button class="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-500 hover:text-red-600 transition-colors"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(ssrRenderComponent(_component_AppModal, {
        show: unref(showModal),
        title: unref(editing) ? "Modifier l'annonce" : "Nouvelle annonce",
        size: "lg",
        onClose: closeModal
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button class="btn-secondary"${_scopeId}>Annuler</button><button${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} class="btn-primary"${_scopeId}>${ssrInterpolate(unref(saving) ? "Enregistrement..." : unref(editing) ? "Modifier" : "Publier")}</button>`);
          } else {
            return [
              createVNode("button", {
                onClick: closeModal,
                class: "btn-secondary"
              }, "Annuler"),
              createVNode("button", {
                onClick: handleSubmit,
                disabled: unref(saving),
                class: "btn-primary"
              }, toDisplayString(unref(saving) ? "Enregistrement..." : unref(editing) ? "Modifier" : "Publier"), 9, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Titre *</label><input${ssrRenderAttr("value", unref(form).title)} type="text" class="input" required${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Contenu *</label><textarea class="input" rows="5" required${_scopeId}>${ssrInterpolate(unref(form).content)}</textarea></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Type *</label><select class="input"${_scopeId}><option value="global"${ssrIncludeBooleanAttr(Array.isArray(unref(form).type) ? ssrLooseContain(unref(form).type, "global") : ssrLooseEqual(unref(form).type, "global")) ? " selected" : ""}${_scopeId}>Global</option><option value="pole"${ssrIncludeBooleanAttr(Array.isArray(unref(form).type) ? ssrLooseContain(unref(form).type, "pole") : ssrLooseEqual(unref(form).type, "pole")) ? " selected" : ""}${_scopeId}>Par p\xF4le</option></select></div>`);
            if (unref(form).type === "pole") {
              _push2(`<div${_scopeId}><label class="label"${_scopeId}>P\xF4le</label><select class="input"${_scopeId}><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).poleId) ? ssrLooseContain(unref(form).poleId, null) : ssrLooseEqual(unref(form).poleId, null)) ? " selected" : ""}${_scopeId}>S\xE9lectionner...</option><!--[-->`);
              ssrRenderList(unref(poles), (p) => {
                _push2(`<option${ssrRenderAttr("value", p.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).poleId) ? ssrLooseContain(unref(form).poleId, p.id) : ssrLooseEqual(unref(form).poleId, p.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(p.name)}</option>`);
              });
              _push2(`<!--]--></select></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div><div class="flex items-center gap-2"${_scopeId}><input${ssrIncludeBooleanAttr(Array.isArray(unref(form).isPinned) ? ssrLooseContain(unref(form).isPinned, null) : unref(form).isPinned) ? " checked" : ""} type="checkbox" id="pinned" class="rounded"${_scopeId}><label for="pinned" class="text-sm text-gray-700 dark:text-gray-300"${_scopeId}>\xC9pingler cette annonce</label></div>`);
            if (unref(formError)) {
              _push2(`<div class="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg text-red-700 dark:text-red-400 text-sm"${_scopeId}>${ssrInterpolate(unref(formError))}</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(handleSubmit, ["prevent"]),
                class: "space-y-4"
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Titre *"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).title = $event,
                    type: "text",
                    class: "input",
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).title]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Contenu *"),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(form).content = $event,
                    class: "input",
                    rows: "5",
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).content]
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Type *"),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(form).type = $event,
                      class: "input"
                    }, [
                      createVNode("option", { value: "global" }, "Global"),
                      createVNode("option", { value: "pole" }, "Par p\xF4le")
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(form).type]
                    ])
                  ]),
                  unref(form).type === "pole" ? (openBlock(), createBlock("div", { key: 0 }, [
                    createVNode("label", { class: "label" }, "P\xF4le"),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(form).poleId = $event,
                      class: "input"
                    }, [
                      createVNode("option", { value: null }, "S\xE9lectionner..."),
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(poles), (p) => {
                        return openBlock(), createBlock("option", {
                          key: p.id,
                          value: p.id
                        }, toDisplayString(p.name), 9, ["value"]);
                      }), 128))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(form).poleId]
                    ])
                  ])) : createCommentVNode("", true)
                ]),
                createVNode("div", { class: "flex items-center gap-2" }, [
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).isPinned = $event,
                    type: "checkbox",
                    id: "pinned",
                    class: "rounded"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelCheckbox, unref(form).isPinned]
                  ]),
                  createVNode("label", {
                    for: "pinned",
                    class: "text-sm text-gray-700 dark:text-gray-300"
                  }, "\xC9pingler cette annonce")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/communication/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DAdCwKbj.mjs.map
