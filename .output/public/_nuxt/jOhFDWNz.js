import { _ as _sfc_main$1 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$2 } from "./Bm0ZlsGs.js";
import { u as useFetch } from "./C1gHSp6k.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, l as unref, b as createVNode, F as Fragment, z as renderList, t as toDisplayString, r as ref, x as computed, o as openBlock, B as normalizeClass } from "./Chs3Ki6-.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "card overflow-hidden" };
const _hoisted_3 = { key: 0 };
const _hoisted_4 = { key: 1 };
const _hoisted_5 = { key: 2 };
const _hoisted_6 = { class: "overflow-x-auto" };
const _hoisted_7 = { class: "w-full text-sm" };
const _hoisted_8 = { class: "divide-y divide-gray-100 dark:divide-gray-700" };
const _hoisted_9 = { class: "px-4 py-3 text-gray-500 text-xs whitespace-nowrap" };
const _hoisted_10 = { class: "px-4 py-3" };
const _hoisted_11 = { class: "px-4 py-3 text-gray-700 dark:text-gray-300" };
const _hoisted_12 = { class: "px-4 py-3 text-gray-600 dark:text-gray-400 hidden md:table-cell" };
const _hoisted_13 = { class: "px-4 py-3 text-gray-600 dark:text-gray-400 hidden lg:table-cell" };
const _hoisted_14 = { class: "flex items-center justify-between px-4 py-3 border-t border-gray-100 dark:border-gray-700" };
const _hoisted_15 = { class: "text-sm text-gray-500" };
const _hoisted_16 = { class: "flex items-center gap-2" };
const _hoisted_17 = ["disabled"];
const _hoisted_18 = { class: "text-sm text-gray-600 dark:text-gray-400" };
const _hoisted_19 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const page = ref(1);
    const { data, pending } = useFetch(
      "/api/audit",
      {
        query: computed(() => ({ page: page.value, perPage: 25 }))
      },
      "$YhhIGgCGDk"
      /* nuxt-injected */
    );
    const formatDate = (d) => new Date(d).toLocaleString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    const actionIcon = (a) => ({ create: "➕", update: "✏️", delete: "🗑️", login: "🔑", logout: "🚪", invite: "📧", password_reset: "🔒" })[a] ?? "●";
    const actionBadge = (a) => ({
      create: "badge badge-green",
      update: "badge badge-blue",
      delete: "badge badge-red",
      login: "badge badge-purple",
      logout: "badge",
      invite: "badge badge-yellow",
      password_reset: "badge badge-yellow"
    })[a] ?? "badge";
    return (_ctx, _cache) => {
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[3] || (_cache[3] = createBaseVNode("h1", { class: "page-title" }, "Journal d'audit", -1)),
        createBaseVNode("div", _hoisted_2, [
          unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_3, [
            createVNode(_component_LoadingSpinner)
          ])) : !unref(data)?.logs?.length ? (openBlock(), createElementBlock("div", _hoisted_4, [
            createVNode(_component_EmptyState, {
              icon: "📋",
              title: "Aucun log",
              description: "Le journal est vide"
            })
          ])) : (openBlock(), createElementBlock("div", _hoisted_5, [
            createBaseVNode("div", _hoisted_6, [
              createBaseVNode("table", _hoisted_7, [
                _cache[2] || (_cache[2] = createBaseVNode("thead", { class: "bg-gray-50 dark:bg-gray-800/50" }, [
                  createBaseVNode("tr", null, [
                    createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Date"),
                    createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Action"),
                    createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Acteur"),
                    createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell" }, "Entité"),
                    createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden lg:table-cell" }, "Cible")
                  ])
                ], -1)),
                createBaseVNode("tbody", _hoisted_8, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(data).logs, (log) => {
                    return openBlock(), createElementBlock("tr", {
                      key: log.id,
                      class: "hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                    }, [
                      createBaseVNode("td", _hoisted_9, toDisplayString(formatDate(log.createdAt)), 1),
                      createBaseVNode("td", _hoisted_10, [
                        createBaseVNode("span", {
                          class: normalizeClass(actionBadge(log.action))
                        }, toDisplayString(actionIcon(log.action)) + " " + toDisplayString(log.action), 3)
                      ]),
                      createBaseVNode("td", _hoisted_11, toDisplayString(log.actor ? `${log.actor.prenom} ${log.actor.nom}` : "Système"), 1),
                      createBaseVNode("td", _hoisted_12, toDisplayString(log.entity) + toDisplayString(log.entityId ? ` #${log.entityId}` : ""), 1),
                      createBaseVNode("td", _hoisted_13, toDisplayString(log.target ? `${log.target.prenom} ${log.target.nom}` : "—"), 1)
                    ]);
                  }), 128))
                ])
              ])
            ]),
            createBaseVNode("div", _hoisted_14, [
              createBaseVNode("p", _hoisted_15, toDisplayString(unref(data).total) + " entrée(s)", 1),
              createBaseVNode("div", _hoisted_16, [
                createBaseVNode("button", {
                  disabled: unref(page) <= 1,
                  onClick: _cache[0] || (_cache[0] = ($event) => page.value--),
                  class: "btn-secondary text-sm px-3 py-1.5 disabled:opacity-40"
                }, "‹ Préc.", 8, _hoisted_17),
                createBaseVNode("span", _hoisted_18, toDisplayString(unref(page)) + "/" + toDisplayString(unref(data).totalPages), 1),
                createBaseVNode("button", {
                  disabled: unref(page) >= unref(data).totalPages,
                  onClick: _cache[1] || (_cache[1] = ($event) => page.value++),
                  class: "btn-secondary text-sm px-3 py-1.5 disabled:opacity-40"
                }, "Suiv. ›", 8, _hoisted_19)
              ])
            ])
          ]))
        ])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
