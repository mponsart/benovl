import { _ as _sfc_main$2 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$3 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$1 } from "./BFC1QlfI.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, l as unref, b as createVNode, F as Fragment, z as renderList, w as withCtx, r as ref, o as openBlock, t as toDisplayString, B as normalizeClass, p as createCommentVNode, A as createBlock, j as withModifiers, k as withDirectives, v as vModelText, C as vModelSelect, G as vModelCheckbox, q as reactive } from "./Chs3Ki6-.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" };
const _hoisted_3 = {
  key: 0,
  class: "p-8"
};
const _hoisted_4 = {
  key: 1,
  class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
};
const _hoisted_5 = { class: "flex items-center justify-between" };
const _hoisted_6 = { class: "font-semibold text-sm text-gray-700 dark:text-gray-300 uppercase tracking-wide" };
const _hoisted_7 = { class: "badge badge-gray text-xs" };
const _hoisted_8 = { class: "space-y-2 min-h-[200px]" };
const _hoisted_9 = { class: "flex items-start justify-between gap-2" };
const _hoisted_10 = { class: "text-sm font-medium text-gray-900 dark:text-white leading-tight" };
const _hoisted_11 = { class: "flex items-center justify-between text-xs text-gray-500" };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = {
  key: 1,
  class: "text-gray-400"
};
const _hoisted_14 = { class: "flex items-center gap-1" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = ["onClick"];
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "grid grid-cols-2 gap-3" };
const _hoisted_19 = ["value"];
const _hoisted_20 = { class: "flex items-center gap-2" };
const _hoisted_21 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const toast = useToast();
    const columns = [
      { status: "todo", label: "À faire" },
      { status: "in_progress", label: "En cours" },
      { status: "review", label: "En revue" },
      { status: "done", label: "Terminé" }
    ];
    const statusOrder = ["todo", "in_progress", "review", "done"];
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
    const tasksByStatus = (status) => (tasks.value ?? []).filter((t) => t.status === status);
    const priorityBadge = (p) => ({
      low: "badge badge-gray",
      medium: "badge badge-blue",
      high: "badge badge-yellow",
      urgent: "badge badge-red"
    })[p] ?? "badge badge-gray";
    const priorityLabel = (p) => ({ low: "Faible", medium: "Moyenne", high: "Haute", urgent: "Urgente" })[p] ?? p;
    const formatDate = (d) => d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : "";
    const isOverdue = (d) => d && new Date(d) < /* @__PURE__ */ new Date();
    const moveTask = async (task, currentStatus, direction) => {
      const idx = statusOrder.indexOf(currentStatus);
      const newStatus = direction === "next" ? statusOrder[idx + 1] : statusOrder[idx - 1];
      if (!newStatus) return;
      try {
        await $fetch(`/api/tasks/${task.id}`, { method: "PATCH", body: { status: newStatus } });
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const deleteTask = async (task) => {
      if (!confirm(`Supprimer "${task.title}" ?`)) return;
      try {
        await $fetch(`/api/tasks/${task.id}`, { method: "DELETE" });
        toast.success("Tâche supprimée");
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const resetForm = () => Object.assign(form, { title: "", description: "", priority: "medium", dueDate: "", assignedToId: null, isCollective: false });
    const createTask = async () => {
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
        toast.success("Tâche créée");
        showCreateModal.value = false;
        resetForm();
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
          _cache[9] || (_cache[9] = createBaseVNode("h1", { class: "page-title" }, "📋 Tâches", -1)),
          createBaseVNode("button", {
            onClick: _cache[0] || (_cache[0] = ($event) => showCreateModal.value = true),
            class: "btn-primary text-sm"
          }, "➕ Nouvelle tâche")
        ]),
        unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_3, [
          createVNode(_component_LoadingSpinner)
        ])) : (openBlock(), createElementBlock("div", _hoisted_4, [
          (openBlock(), createElementBlock(Fragment, null, renderList(columns, (col) => {
            return createBaseVNode("div", {
              key: col.status,
              class: "space-y-3"
            }, [
              createBaseVNode("div", _hoisted_5, [
                createBaseVNode("h2", _hoisted_6, toDisplayString(col.label), 1),
                createBaseVNode("span", _hoisted_7, toDisplayString(tasksByStatus(col.status).length), 1)
              ]),
              createBaseVNode("div", _hoisted_8, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(tasksByStatus(col.status), (task) => {
                  return openBlock(), createElementBlock("div", {
                    key: task.id,
                    class: "card p-3 space-y-2 cursor-pointer hover:shadow-md transition-shadow"
                  }, [
                    createBaseVNode("div", _hoisted_9, [
                      createBaseVNode("p", _hoisted_10, toDisplayString(task.title), 1),
                      createBaseVNode("span", {
                        class: normalizeClass([priorityBadge(task.priority), "text-xs flex-shrink-0"])
                      }, toDisplayString(priorityLabel(task.priority)), 3)
                    ]),
                    createBaseVNode("div", _hoisted_11, [
                      task.assignedTo ? (openBlock(), createElementBlock("span", _hoisted_12, "👤 " + toDisplayString(task.assignedTo.prenom) + " " + toDisplayString(task.assignedTo.nom), 1)) : (openBlock(), createElementBlock("span", _hoisted_13, "Non assigné")),
                      task.dueDate ? (openBlock(), createElementBlock("span", {
                        key: 2,
                        class: normalizeClass(isOverdue(task.dueDate) ? "text-red-500" : "")
                      }, " 📅 " + toDisplayString(formatDate(task.dueDate)), 3)) : createCommentVNode("", true)
                    ]),
                    createBaseVNode("div", _hoisted_14, [
                      col.status !== "todo" ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        onClick: ($event) => moveTask(task, col.status, "prev"),
                        class: "p-1 rounded text-gray-400 hover:text-gray-600 text-xs"
                      }, "◀", 8, _hoisted_15)) : createCommentVNode("", true),
                      col.status !== "done" ? (openBlock(), createElementBlock("button", {
                        key: 1,
                        onClick: ($event) => moveTask(task, col.status, "next"),
                        class: "p-1 rounded text-gray-400 hover:text-gray-600 text-xs ml-auto"
                      }, "▶", 8, _hoisted_16)) : createCommentVNode("", true),
                      createBaseVNode("button", {
                        onClick: ($event) => deleteTask(task),
                        class: "p-1 rounded text-gray-400 hover:text-red-500 text-xs"
                      }, "🗑", 8, _hoisted_17)
                    ])
                  ]);
                }), 128)),
                !tasksByStatus(col.status).length ? (openBlock(), createBlock(_component_EmptyState, {
                  key: 0,
                  icon: "📋",
                  title: "",
                  description: "Aucune tâche",
                  class: "py-4"
                })) : createCommentVNode("", true)
              ])
            ]);
          }), 64))
        ])),
        createVNode(_component_AppModal, {
          show: unref(showCreateModal),
          title: "Nouvelle tâche",
          onClose: _cache[8] || (_cache[8] = ($event) => showCreateModal.value = false)
        }, {
          footer: withCtx(() => [
            createBaseVNode("button", {
              onClick: _cache[7] || (_cache[7] = ($event) => showCreateModal.value = false),
              class: "btn-secondary"
            }, "Annuler"),
            createBaseVNode("button", {
              onClick: createTask,
              disabled: unref(saving),
              class: "btn-primary"
            }, toDisplayString(unref(saving) ? "Création..." : "Créer"), 9, _hoisted_21)
          ]),
          default: withCtx(() => [
            createBaseVNode("form", {
              onSubmit: withModifiers(createTask, ["prevent"]),
              class: "space-y-4"
            }, [
              createBaseVNode("div", null, [
                _cache[10] || (_cache[10] = createBaseVNode("label", { class: "label" }, "Titre *", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(form).title = $event),
                  type: "text",
                  class: "input",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(form).title]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[11] || (_cache[11] = createBaseVNode("label", { class: "label" }, "Description", -1)),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(form).description = $event),
                  class: "input",
                  rows: "3"
                }, null, 512), [
                  [vModelText, unref(form).description]
                ])
              ]),
              createBaseVNode("div", _hoisted_18, [
                createBaseVNode("div", null, [
                  _cache[13] || (_cache[13] = createBaseVNode("label", { class: "label" }, "Priorité", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(form).priority = $event),
                    class: "input"
                  }, [..._cache[12] || (_cache[12] = [
                    createBaseVNode("option", { value: "low" }, "Faible", -1),
                    createBaseVNode("option", { value: "medium" }, "Moyenne", -1),
                    createBaseVNode("option", { value: "high" }, "Haute", -1),
                    createBaseVNode("option", { value: "urgent" }, "Urgente", -1)
                  ])], 512), [
                    [vModelSelect, unref(form).priority]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[14] || (_cache[14] = createBaseVNode("label", { class: "label" }, "Échéance", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(form).dueDate = $event),
                    type: "date",
                    class: "input"
                  }, null, 512), [
                    [vModelText, unref(form).dueDate]
                  ])
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[16] || (_cache[16] = createBaseVNode("label", { class: "label" }, "Assigné à", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(form).assignedToId = $event),
                  class: "input"
                }, [
                  _cache[15] || (_cache[15] = createBaseVNode("option", { value: null }, "Non assigné", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(users), (u) => {
                    return openBlock(), createElementBlock("option", {
                      key: u.id,
                      value: u.id
                    }, toDisplayString(u.prenom) + " " + toDisplayString(u.nom), 9, _hoisted_19);
                  }), 128))
                ], 512), [
                  [vModelSelect, unref(form).assignedToId]
                ])
              ]),
              createBaseVNode("div", _hoisted_20, [
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(form).isCollective = $event),
                  type: "checkbox",
                  id: "isCollective",
                  class: "rounded"
                }, null, 512), [
                  [vModelCheckbox, unref(form).isCollective]
                ]),
                _cache[17] || (_cache[17] = createBaseVNode("label", {
                  for: "isCollective",
                  class: "text-sm text-gray-700 dark:text-gray-300"
                }, "Tâche collective", -1))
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
