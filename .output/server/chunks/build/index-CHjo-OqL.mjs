import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$3 } from './AppModal-Upxettq2.mjs';
import { defineComponent, ref, reactive, mergeProps, unref, withCtx, createVNode, withModifiers, withDirectives, vModelText, vModelSelect, openBlock, createBlock, Fragment, renderList, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrIncludeBooleanAttr, ssrRenderAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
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
      { value: "accepted", label: "Accept\xE9", badge: "badge badge-green" },
      { value: "rejected", label: "Refus\xE9", badge: "badge badge-red" }
    ];
    const statusBadge = (s) => {
      var _a;
      return (_a = { draft: "badge badge-gray", published: "badge badge-green", closed: "badge badge-red" }[s]) != null ? _a : "badge";
    };
    const statusLabel = (s) => {
      var _a;
      return (_a = { draft: "Brouillon", published: "Publi\xE9e", closed: "Ferm\xE9e" }[s]) != null ? _a : s;
    };
    const appStatusBadge = (s) => {
      var _a, _b;
      return (_b = (_a = appStatuses.find((a) => a.value === s)) == null ? void 0 : _a.badge) != null ? _b : "badge";
    };
    const appStatusLabel = (s) => {
      var _a, _b;
      return (_b = (_a = appStatuses.find((a) => a.value === s)) == null ? void 0 : _a.label) != null ? _b : s;
    };
    const countByStatus = (status) => {
      var _a, _b, _c;
      return (_c = (_b = (_a = detailPosting.value) == null ? void 0 : _a.applications) == null ? void 0 : _b.filter((a) => a.status === status).length) != null ? _c : 0;
    };
    const formatDate = (d) => d ? new Date(d).toLocaleDateString("fr-FR") : "";
    const createPosting = async () => {
      var _a, _b;
      if (!form.title.trim() || !form.description.trim()) return;
      saving.value = true;
      try {
        await $fetch("/api/recrutement", { method: "POST", body: { ...form, poleId: form.poleId || null } });
        toast.success("Offre cr\xE9\xE9e");
        showCreateModal.value = false;
        Object.assign(form, { title: "", description: "", status: "draft", slots: 1, poleId: null });
        refresh();
      } catch (e) {
        toast.error((_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur");
      } finally {
        saving.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_AppModal = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><h1 class="page-title">\u{1F4BC} Recrutement</h1>`);
      if (unref(isAdminOrResponsable)) {
        _push(`<button class="btn-primary text-sm">\u2795 Nouvelle offre</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(pending)) {
        _push(`<div class="p-8">`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_a = unref(postings)) == null ? void 0 : _a.length)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F4BC}",
          title: "Aucune offre",
          description: "Cr\xE9ez votre premi\xE8re offre d'emploi"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 lg:grid-cols-3 gap-6"><div class="lg:col-span-1 space-y-3"><!--[-->`);
        ssrRenderList(unref(postings), (p) => {
          var _a2, _b2, _c2, _d, _e;
          _push(`<div class="${ssrRenderClass([((_a2 = unref(selected)) == null ? void 0 : _a2.id) === p.id ? "ring-2 ring-indigo-500" : "", "card p-4 cursor-pointer transition-all hover:shadow-md"])}"><div class="flex items-start justify-between gap-2"><div class="flex-1 min-w-0"><p class="font-semibold text-gray-900 dark:text-white truncate">${ssrInterpolate(p.title)}</p><p class="text-xs text-gray-500 mt-1">${ssrInterpolate((_c2 = (_b2 = p.pole) == null ? void 0 : _b2.name) != null ? _c2 : "Tous p\xF4les")}</p></div><span class="${ssrRenderClass([statusBadge(p.status), "text-xs flex-shrink-0"])}">${ssrInterpolate(statusLabel(p.status))}</span></div><div class="flex items-center justify-between mt-2 text-xs text-gray-500"><span>${ssrInterpolate((_e = (_d = p._count) == null ? void 0 : _d.applications) != null ? _e : 0)} candidature(s)</span><span>${ssrInterpolate(p.slots)} poste(s)</span></div></div>`);
        });
        _push(`<!--]--></div><div class="lg:col-span-2">`);
        if (!unref(selected)) {
          _push(`<div class="card p-8 text-center text-gray-500"><p>S\xE9lectionnez une offre pour voir les candidatures</p></div>`);
        } else {
          _push(`<div class="space-y-4"><div class="card p-5"><div class="flex items-start justify-between gap-4"><div><h2 class="section-title">${ssrInterpolate(unref(selected).title)}</h2><p class="text-sm text-gray-600 dark:text-gray-400 mt-1 whitespace-pre-wrap">${ssrInterpolate(unref(selected).description)}</p></div>`);
          if (unref(isAdminOrResponsable)) {
            _push(`<div class="flex gap-2 flex-shrink-0"><select class="input text-sm py-1"><option value="draft"${ssrIncludeBooleanAttr(unref(selected).status === "draft") ? " selected" : ""}>Brouillon</option><option value="published"${ssrIncludeBooleanAttr(unref(selected).status === "published") ? " selected" : ""}>Publi\xE9e</option><option value="closed"${ssrIncludeBooleanAttr(unref(selected).status === "closed") ? " selected" : ""}>Ferm\xE9e</option></select></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div><div class="card p-4"><h3 class="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Pipeline</h3><div class="grid grid-cols-5 gap-2 text-center text-xs"><!--[-->`);
          ssrRenderList(appStatuses, (s) => {
            _push(`<div class="space-y-1"><div class="font-bold text-lg text-gray-900 dark:text-white">${ssrInterpolate(countByStatus(s.value))}</div><div class="${ssrRenderClass(s.badge)}">${ssrInterpolate(s.label)}</div></div>`);
          });
          _push(`<!--]--></div></div><div class="card overflow-hidden"><div class="p-4 border-b border-gray-100 dark:border-gray-700"><h3 class="section-title">Candidatures</h3></div>`);
          if (!((_c = (_b = unref(detailPosting)) == null ? void 0 : _b.applications) == null ? void 0 : _c.length)) {
            _push(`<div>`);
            _push(ssrRenderComponent(_component_EmptyState, {
              icon: "\u{1F4CB}",
              title: "Aucune candidature",
              description: ""
            }, null, _parent));
            _push(`</div>`);
          } else {
            _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
            ssrRenderList(unref(detailPosting).applications, (app) => {
              _push(`<div class="flex items-center justify-between px-4 py-3"><div><p class="text-sm font-medium text-gray-900 dark:text-white">${ssrInterpolate(app.firstName)} ${ssrInterpolate(app.lastName)}</p><p class="text-xs text-gray-500">${ssrInterpolate(app.email)} \xB7 ${ssrInterpolate(formatDate(app.createdAt))}</p></div><div class="flex items-center gap-2"><span class="${ssrRenderClass([appStatusBadge(app.status), "text-xs"])}">${ssrInterpolate(appStatusLabel(app.status))}</span>`);
              if (unref(isAdminOrResponsable)) {
                _push(`<select class="input text-xs py-0.5 px-1"><!--[-->`);
                ssrRenderList(appStatuses, (s) => {
                  _push(`<option${ssrRenderAttr("value", s.value)}${ssrIncludeBooleanAttr(app.status === s.value) ? " selected" : ""}>${ssrInterpolate(s.label)}</option>`);
                });
                _push(`<!--]--></select>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</div></div>`);
            });
            _push(`<!--]--></div>`);
          }
          _push(`</div></div>`);
        }
        _push(`</div></div>`);
      }
      _push(ssrRenderComponent(_component_AppModal, {
        show: unref(showCreateModal),
        title: "Nouvelle offre",
        onClose: ($event) => showCreateModal.value = false
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button class="btn-secondary"${_scopeId}>Annuler</button><button${ssrIncludeBooleanAttr(unref(saving)) ? " disabled" : ""} class="btn-primary"${_scopeId}>${ssrInterpolate(unref(saving) ? "Cr\xE9ation..." : "Cr\xE9er")}</button>`);
          } else {
            return [
              createVNode("button", {
                onClick: ($event) => showCreateModal.value = false,
                class: "btn-secondary"
              }, "Annuler", 8, ["onClick"]),
              createVNode("button", {
                onClick: createPosting,
                disabled: unref(saving),
                class: "btn-primary"
              }, toDisplayString(unref(saving) ? "Cr\xE9ation..." : "Cr\xE9er"), 9, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Titre *</label><input${ssrRenderAttr("value", unref(form).title)} type="text" class="input" required${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Description *</label><textarea class="input" rows="4" required${_scopeId}>${ssrInterpolate(unref(form).description)}</textarea></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Statut</label><select class="input"${_scopeId}><option value="draft"${ssrIncludeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "draft") : ssrLooseEqual(unref(form).status, "draft")) ? " selected" : ""}${_scopeId}>Brouillon</option><option value="published"${ssrIncludeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "published") : ssrLooseEqual(unref(form).status, "published")) ? " selected" : ""}${_scopeId}>Publi\xE9e</option></select></div><div${_scopeId}><label class="label"${_scopeId}>Postes disponibles</label><input${ssrRenderAttr("value", unref(form).slots)} type="number" min="1" class="input"${_scopeId}></div></div><div${_scopeId}><label class="label"${_scopeId}>P\xF4le</label><select class="input"${_scopeId}><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).poleId) ? ssrLooseContain(unref(form).poleId, null) : ssrLooseEqual(unref(form).poleId, null)) ? " selected" : ""}${_scopeId}>Tous p\xF4les</option><!--[-->`);
            ssrRenderList(unref(poles), (p) => {
              _push2(`<option${ssrRenderAttr("value", p.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).poleId) ? ssrLooseContain(unref(form).poleId, p.id) : ssrLooseEqual(unref(form).poleId, p.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(p.name)}</option>`);
            });
            _push2(`<!--]--></select></div></form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(createPosting, ["prevent"]),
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
                  createVNode("label", { class: "label" }, "Description *"),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(form).description = $event,
                    class: "input",
                    rows: "4",
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).description]
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Statut"),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(form).status = $event,
                      class: "input"
                    }, [
                      createVNode("option", { value: "draft" }, "Brouillon"),
                      createVNode("option", { value: "published" }, "Publi\xE9e")
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(form).status]
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Postes disponibles"),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).slots = $event,
                      type: "number",
                      min: "1",
                      class: "input"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [
                        vModelText,
                        unref(form).slots,
                        void 0,
                        { number: true }
                      ]
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "P\xF4le"),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).poleId = $event,
                    class: "input"
                  }, [
                    createVNode("option", { value: null }, "Tous p\xF4les"),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(poles), (p) => {
                      return openBlock(), createBlock("option", {
                        key: p.id,
                        value: p.id
                      }, toDisplayString(p.name), 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(form).poleId]
                  ])
                ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/recrutement/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-CHjo-OqL.mjs.map
