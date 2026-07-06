import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$3 } from './AppModal-Upxettq2.mjs';
import { defineComponent, ref, reactive, mergeProps, unref, withCtx, createVNode, withModifiers, withDirectives, vModelText, vModelSelect, openBlock, createBlock, Fragment, renderList, toDisplayString, vModelCheckbox, useSSRContext } from 'vue';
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
import '@vue/shared';
import './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const toast = useToast();
    const columns = [
      { status: "todo", label: "\xC0 faire" },
      { status: "in_progress", label: "En cours" },
      { status: "review", label: "En revue" },
      { status: "done", label: "Termin\xE9" }
    ];
    const { data: tasks, pending, refresh } = useFetch(
      "/api/tasks",
      "$Jen5qR_HVZ"
      /* nuxt-injected */
    );
    const { data: users } = useFetch(
      "/api/users",
      "$nJkLCNDj2g"
      /* nuxt-injected */
    );
    const showCreateModal = ref(false);
    const saving = ref(false);
    const form = reactive({
      title: "",
      description: "",
      priority: "medium",
      dueDate: "",
      assignedToId: null,
      isCollective: false
    });
    const tasksByStatus = (status) => {
      var _a;
      return ((_a = tasks.value) != null ? _a : []).filter((t) => t.status === status);
    };
    const priorityBadge = (p) => {
      var _a;
      return (_a = {
        low: "badge badge-gray",
        medium: "badge badge-blue",
        high: "badge badge-yellow",
        urgent: "badge badge-red"
      }[p]) != null ? _a : "badge badge-gray";
    };
    const priorityLabel = (p) => {
      var _a;
      return (_a = { low: "Faible", medium: "Moyenne", high: "Haute", urgent: "Urgente" }[p]) != null ? _a : p;
    };
    const formatDate = (d) => d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : "";
    const isOverdue = (d) => d && new Date(d) < /* @__PURE__ */ new Date();
    const resetForm = () => Object.assign(form, { title: "", description: "", priority: "medium", dueDate: "", assignedToId: null, isCollective: false });
    const createTask = async () => {
      var _a, _b;
      if (!form.title.trim()) return;
      saving.value = true;
      try {
        await $fetch("/api/tasks", {
          method: "POST",
          body: {
            ...form,
            dueDate: form.dueDate || null,
            assignedToId: form.assignedToId || null
          }
        });
        toast.success("T\xE2che cr\xE9\xE9e");
        showCreateModal.value = false;
        resetForm();
        refresh();
      } catch (e) {
        toast.error((_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur");
      } finally {
        saving.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_AppModal = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><h1 class="page-title">\u{1F4CB} T\xE2ches</h1><button class="btn-primary text-sm">\u2795 Nouvelle t\xE2che</button></div>`);
      if (unref(pending)) {
        _push(`<div class="p-8">`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><!--[-->`);
        ssrRenderList(columns, (col) => {
          _push(`<div class="space-y-3"><div class="flex items-center justify-between"><h2 class="font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-wide">${ssrInterpolate(col.label)}</h2><span class="badge badge-gray text-xs">${ssrInterpolate(tasksByStatus(col.status).length)}</span></div><div class="space-y-2 min-h-[200px]"><!--[-->`);
          ssrRenderList(tasksByStatus(col.status), (task) => {
            _push(`<div class="card p-3 space-y-2 cursor-pointer hover:shadow-md transition-shadow"><div class="flex items-start justify-between gap-2"><p class="text-sm font-medium text-gray-900 dark:text-white leading-tight">${ssrInterpolate(task.title)}</p><span class="${ssrRenderClass([priorityBadge(task.priority), "text-xs flex-shrink-0"])}">${ssrInterpolate(priorityLabel(task.priority))}</span></div><div class="flex items-center justify-between text-xs text-gray-500">`);
            if (task.assignedTo) {
              _push(`<span>\u{1F464} ${ssrInterpolate(task.assignedTo.prenom)} ${ssrInterpolate(task.assignedTo.nom)}</span>`);
            } else {
              _push(`<span class="text-gray-400">Non assign\xE9</span>`);
            }
            if (task.dueDate) {
              _push(`<span class="${ssrRenderClass(isOverdue(task.dueDate) ? "text-red-500" : "")}"> \u{1F4C5} ${ssrInterpolate(formatDate(task.dueDate))}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div><div class="flex items-center gap-1">`);
            if (col.status !== "todo") {
              _push(`<button class="p-1 rounded text-gray-400 hover:text-gray-600 text-xs">\u25C0</button>`);
            } else {
              _push(`<!---->`);
            }
            if (col.status !== "done") {
              _push(`<button class="p-1 rounded text-gray-400 hover:text-gray-600 text-xs ml-auto">\u25B6</button>`);
            } else {
              _push(`<!---->`);
            }
            _push(`<button class="p-1 rounded text-gray-400 hover:text-red-500 text-xs">\u{1F5D1}</button></div></div>`);
          });
          _push(`<!--]-->`);
          if (!tasksByStatus(col.status).length) {
            _push(ssrRenderComponent(_component_EmptyState, {
              icon: "\u{1F4CB}",
              title: "",
              description: "Aucune t\xE2che",
              class: "py-4"
            }, null, _parent));
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(ssrRenderComponent(_component_AppModal, {
        show: unref(showCreateModal),
        title: "Nouvelle t\xE2che",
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
                onClick: createTask,
                disabled: unref(saving),
                class: "btn-primary"
              }, toDisplayString(unref(saving) ? "Cr\xE9ation..." : "Cr\xE9er"), 9, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Titre *</label><input${ssrRenderAttr("value", unref(form).title)} type="text" class="input" required${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Description</label><textarea class="input" rows="3"${_scopeId}>${ssrInterpolate(unref(form).description)}</textarea></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Priorit\xE9</label><select class="input"${_scopeId}><option value="low"${ssrIncludeBooleanAttr(Array.isArray(unref(form).priority) ? ssrLooseContain(unref(form).priority, "low") : ssrLooseEqual(unref(form).priority, "low")) ? " selected" : ""}${_scopeId}>Faible</option><option value="medium"${ssrIncludeBooleanAttr(Array.isArray(unref(form).priority) ? ssrLooseContain(unref(form).priority, "medium") : ssrLooseEqual(unref(form).priority, "medium")) ? " selected" : ""}${_scopeId}>Moyenne</option><option value="high"${ssrIncludeBooleanAttr(Array.isArray(unref(form).priority) ? ssrLooseContain(unref(form).priority, "high") : ssrLooseEqual(unref(form).priority, "high")) ? " selected" : ""}${_scopeId}>Haute</option><option value="urgent"${ssrIncludeBooleanAttr(Array.isArray(unref(form).priority) ? ssrLooseContain(unref(form).priority, "urgent") : ssrLooseEqual(unref(form).priority, "urgent")) ? " selected" : ""}${_scopeId}>Urgente</option></select></div><div${_scopeId}><label class="label"${_scopeId}>\xC9ch\xE9ance</label><input${ssrRenderAttr("value", unref(form).dueDate)} type="date" class="input"${_scopeId}></div></div><div${_scopeId}><label class="label"${_scopeId}>Assign\xE9 \xE0</label><select class="input"${_scopeId}><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).assignedToId) ? ssrLooseContain(unref(form).assignedToId, null) : ssrLooseEqual(unref(form).assignedToId, null)) ? " selected" : ""}${_scopeId}>Non assign\xE9</option><!--[-->`);
            ssrRenderList(unref(users), (u) => {
              _push2(`<option${ssrRenderAttr("value", u.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).assignedToId) ? ssrLooseContain(unref(form).assignedToId, u.id) : ssrLooseEqual(unref(form).assignedToId, u.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(u.prenom)} ${ssrInterpolate(u.nom)}</option>`);
            });
            _push2(`<!--]--></select></div><div class="flex items-center gap-2"${_scopeId}><input${ssrIncludeBooleanAttr(Array.isArray(unref(form).isCollective) ? ssrLooseContain(unref(form).isCollective, null) : unref(form).isCollective) ? " checked" : ""} type="checkbox" id="isCollective" class="rounded"${_scopeId}><label for="isCollective" class="text-sm text-gray-700 dark:text-gray-300"${_scopeId}>T\xE2che collective</label></div></form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(createTask, ["prevent"]),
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
                    rows: "3"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(form).description]
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Priorit\xE9"),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(form).priority = $event,
                      class: "input"
                    }, [
                      createVNode("option", { value: "low" }, "Faible"),
                      createVNode("option", { value: "medium" }, "Moyenne"),
                      createVNode("option", { value: "high" }, "Haute"),
                      createVNode("option", { value: "urgent" }, "Urgente")
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(form).priority]
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "\xC9ch\xE9ance"),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(form).dueDate = $event,
                      type: "date",
                      class: "input"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(form).dueDate]
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Assign\xE9 \xE0"),
                  withDirectives(createVNode("select", {
                    "onUpdate:modelValue": ($event) => unref(form).assignedToId = $event,
                    class: "input"
                  }, [
                    createVNode("option", { value: null }, "Non assign\xE9"),
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(users), (u) => {
                      return openBlock(), createBlock("option", {
                        key: u.id,
                        value: u.id
                      }, toDisplayString(u.prenom) + " " + toDisplayString(u.nom), 9, ["value"]);
                    }), 128))
                  ], 8, ["onUpdate:modelValue"]), [
                    [vModelSelect, unref(form).assignedToId]
                  ])
                ]),
                createVNode("div", { class: "flex items-center gap-2" }, [
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(form).isCollective = $event,
                    type: "checkbox",
                    id: "isCollective",
                    class: "rounded"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelCheckbox, unref(form).isCollective]
                  ]),
                  createVNode("label", {
                    for: "isCollective",
                    class: "text-sm text-gray-700 dark:text-gray-300"
                  }, "T\xE2che collective")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/taches/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-QWJ4sCpu.mjs.map
