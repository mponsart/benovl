import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$3 } from './AppModal-Upxettq2.mjs';
import { defineComponent, ref, reactive, mergeProps, withCtx, openBlock, createBlock, createVNode, unref, withModifiers, withDirectives, vModelText, Fragment, renderList, toDisplayString, vModelSelect, vModelCheckbox, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';
import { u as useFetch } from './fetch-D5yiKSYj.mjs';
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
import './server.mjs';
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
  __name: "creneaux",
  __ssrInlineRender: true,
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
    const closeModal = () => {
      showModal.value = false;
      editingSlot.value = null;
      resetForm();
    };
    const handleSubmit = async () => {
      var _a, _b;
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
          toast.success("Cr\xE9neau modifi\xE9");
        } else {
          await $fetch("/api/planning/slots", { method: "POST", body });
          toast.success("Cr\xE9neau cr\xE9\xE9");
        }
        closeModal();
        refresh();
      } catch (e) {
        formError.value = (_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur";
      } finally {
        saving.value = false;
      }
    };
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
    const formatTime = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_AppModal = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between gap-4"><div class="flex items-center gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/planning",
        class: "p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"${_scopeId}></path></svg>`);
          } else {
            return [
              (openBlock(), createBlock("svg", {
                class: "w-5 h-5",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                createVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M15 19l-7-7 7-7"
                })
              ]))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<h1 class="page-title">Gestion des cr\xE9neaux</h1></div><button class="btn-primary text-sm">\u2795 Nouveau cr\xE9neau</button></div><div class="card overflow-hidden">`);
      if (unref(pending)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_a = unref(slots)) == null ? void 0 : _a.length)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F4C5}",
          title: "Aucun cr\xE9neau",
          description: "Cr\xE9ez votre premier cr\xE9neau de planning"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="overflow-x-auto"><table class="w-full text-sm"><thead class="bg-gray-50 dark:bg-gray-800/50"><tr><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Titre</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell">Date</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden lg:table-cell">Lieu</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Places</th><th class="text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden sm:table-cell">P\xF4le</th><th class="text-right px-4 py-3 font-medium text-gray-600 dark:text-gray-400">Actions</th></tr></thead><tbody class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
        ssrRenderList(unref(slots), (slot) => {
          var _a2, _b, _c, _d, _e, _f, _g;
          _push(`<tr class="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"><td class="px-4 py-3"><p class="font-medium text-gray-900 dark:text-white">${ssrInterpolate(slot.title)}</p><p class="text-xs text-gray-500 md:hidden">${ssrInterpolate(formatDate(slot.startAt))}</p></td><td class="px-4 py-3 text-gray-600 dark:text-gray-400 hidden md:table-cell"><p>${ssrInterpolate(formatDate(slot.startAt))}</p><p class="text-xs text-gray-400">${ssrInterpolate(formatTime(slot.startAt))} - ${ssrInterpolate(formatTime(slot.endAt))}</p></td><td class="px-4 py-3 text-gray-600 dark:text-gray-400 hidden lg:table-cell">${ssrInterpolate((_a2 = slot.location) != null ? _a2 : "\u2014")}</td><td class="px-4 py-3"><span class="${ssrRenderClass(["text-xs font-medium", ((_c = (_b = slot._count) == null ? void 0 : _b.registrations) != null ? _c : 0) >= slot.maxCapacity ? "text-red-600" : "text-gray-600 dark:text-gray-400"])}">${ssrInterpolate((_e = (_d = slot._count) == null ? void 0 : _d.registrations) != null ? _e : 0)}/${ssrInterpolate(slot.maxCapacity)}</span></td><td class="px-4 py-3 text-gray-600 dark:text-gray-400 hidden sm:table-cell">${ssrInterpolate((_g = (_f = slot.pole) == null ? void 0 : _f.name) != null ? _g : "\u2014")}</td><td class="px-4 py-3"><div class="flex items-center justify-end gap-1"><button class="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 transition-colors" title="Modifier"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button><button class="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-500 hover:text-red-600 transition-colors" title="Supprimer"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button></div></td></tr>`);
        });
        _push(`<!--]--></tbody></table></div>`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_AppModal, {
        show: unref(showModal),
        title: unref(editingSlot) ? "Modifier le cr\xE9neau" : "Nouveau cr\xE9neau",
        size: "lg",
        onClose: closeModal
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button class="btn-secondary"${_scopeId}>Annuler</button><button${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} class="btn-primary"${_scopeId}>${ssrInterpolate(unref(saving) ? "Enregistrement..." : unref(editingSlot) ? "Modifier" : "Cr\xE9er")}</button>`);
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
              }, toDisplayString(unref(saving) ? "Enregistrement..." : unref(editingSlot) ? "Modifier" : "Cr\xE9er"), 9, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Titre *</label><input${ssrRenderAttr("value", unref(form).title)} type="text" class="input" required${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Description</label><textarea class="input" rows="2"${_scopeId}>${ssrInterpolate(unref(form).description)}</textarea></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>D\xE9but *</label><input${ssrRenderAttr("value", unref(form).startAt)} type="datetime-local" class="input" required${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Fin *</label><input${ssrRenderAttr("value", unref(form).endAt)} type="datetime-local" class="input" required${_scopeId}></div></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Lieu</label><input${ssrRenderAttr("value", unref(form).location)} type="text" class="input"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Capacit\xE9 max *</label><input${ssrRenderAttr("value", unref(form).maxCapacity)} type="number" class="input" min="1" required${_scopeId}></div></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>P\xF4le</label><select class="input"${_scopeId}><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).poleId) ? ssrLooseContain(unref(form).poleId, null) : ssrLooseEqual(unref(form).poleId, null)) ? " selected" : ""}${_scopeId}>Aucun p\xF4le</option><!--[-->`);
            ssrRenderList(unref(poles), (p) => {
              _push2(`<option${ssrRenderAttr("value", p.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).poleId) ? ssrLooseContain(unref(form).poleId, p.id) : ssrLooseEqual(unref(form).poleId, p.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(p.name)}</option>`);
            });
            _push2(`<!--]--></select></div><div class="flex items-center gap-2 pt-6"${_scopeId}><input${ssrIncludeBooleanAttr(Array.isArray(unref(form).openForSelfRegistration) ? ssrLooseContain(unref(form).openForSelfRegistration, null) : unref(form).openForSelfRegistration) ? " checked" : ""} type="checkbox" id="selfReg" class="rounded"${_scopeId}><label for="selfReg" class="text-sm text-gray-700 dark:text-gray-300"${_scopeId}>Auto-inscription</label></div></div>`);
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
                  createVNode("label", { class: "label" }, "Description"),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(form).description = $event,
                    class: "input",
                    rows: "2"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).description]
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "D\xE9but *"),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).startAt = $event,
                      type: "datetime-local",
                      class: "input",
                      required: ""
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).startAt]
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Fin *"),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).endAt = $event,
                      type: "datetime-local",
                      class: "input",
                      required: ""
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).endAt]
                    ])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Lieu"),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).location = $event,
                      type: "text",
                      class: "input"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).location]
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Capacit\xE9 max *"),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).maxCapacity = $event,
                      type: "number",
                      class: "input",
                      min: "1",
                      required: ""
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [
                        vModelText,
                        unref(form).maxCapacity,
                        void 0,
                        { number: true }
                      ]
                    ])
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "P\xF4le"),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(form).poleId = $event,
                      class: "input"
                    }, [
                      createVNode("option", { value: null }, "Aucun p\xF4le"),
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(poles), (p) => {
                        return openBlock(), createBlock("option", {
                          key: p.id,
                          value: p.id
                        }, toDisplayString(p.name), 9, ["value"]);
                      }), 128))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(form).poleId]
                    ])
                  ]),
                  createVNode("div", { class: "flex items-center gap-2 pt-6" }, [
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).openForSelfRegistration = $event,
                      type: "checkbox",
                      id: "selfReg",
                      class: "rounded"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelCheckbox, unref(form).openForSelfRegistration]
                    ]),
                    createVNode("label", {
                      for: "selfReg",
                      class: "text-sm text-gray-700 dark:text-gray-300"
                    }, "Auto-inscription")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/planning/creneaux.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=creneaux-CDhWY3Pq.mjs.map
