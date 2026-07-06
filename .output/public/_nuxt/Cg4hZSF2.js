import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { _ as _sfc_main$1 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$2 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$3 } from "./CbTfZRDn.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, l as unref, A as createBlock, w as withCtx, p as createCommentVNode, k as withDirectives, v as vModelText, D as isRef, C as vModelSelect, F as Fragment, z as renderList, b as createVNode, t as toDisplayString, r as ref, o as openBlock, d as createTextVNode, x as computed } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" };
const _hoisted_3 = { class: "flex items-center gap-2" };
const _hoisted_4 = { class: "card p-4" };
const _hoisted_5 = { class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" };
const _hoisted_6 = ["value"];
const _hoisted_7 = { class: "card overflow-hidden" };
const _hoisted_8 = {
  key: 0,
  class: "p-8"
};
const _hoisted_9 = { key: 1 };
const _hoisted_10 = {
  key: 2,
  class: "overflow-x-auto"
};
const _hoisted_11 = { class: "w-full text-sm" };
const _hoisted_12 = { class: "divide-y divide-gray-100 dark:divide-gray-700" };
const _hoisted_13 = { class: "px-4 py-3" };
const _hoisted_14 = { class: "flex items-center gap-3" };
const _hoisted_15 = { class: "w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold text-xs flex-shrink-0" };
const _hoisted_16 = { class: "font-medium text-gray-900 dark:text-white" };
const _hoisted_17 = { class: "text-xs text-gray-500 md:hidden" };
const _hoisted_18 = { class: "px-4 py-3 text-gray-600 dark:text-gray-400 hidden md:table-cell" };
const _hoisted_19 = { class: "px-4 py-3" };
const _hoisted_20 = { class: "px-4 py-3 text-gray-600 dark:text-gray-400 hidden sm:table-cell" };
const _hoisted_21 = { class: "px-4 py-3" };
const _hoisted_22 = { class: "px-4 py-3" };
const _hoisted_23 = { class: "flex items-center justify-end gap-1" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "px-4 py-3 border-t border-gray-100 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { isAdmin } = useAuth();
    const toast = useToast();
    const search = ref("");
    const filterRole = ref("");
    const filterStatus = ref("");
    const filterPole = ref("");
    const { data: users, pending, refresh } = useFetch(
      "/api/users",
      "$M2x3iDX8d3"
      /* nuxt-injected */
    );
    const { data: poles } = useFetch(
      "/api/poles",
      "$XbE1BXs4sG"
      /* nuxt-injected */
    );
    const filteredUsers = computed(() => {
      if (!users.value) return [];
      return users.value.filter((u) => {
        const s = search.value.toLowerCase();
        const matchSearch = !s || `${u.nom} ${u.prenom} ${u.email}`.toLowerCase().includes(s);
        const matchRole = !filterRole.value || u.role === filterRole.value;
        const matchStatus = !filterStatus.value || u.status === filterStatus.value;
        const matchPole = !filterPole.value || u.poleId === Number(filterPole.value);
        return matchSearch && matchRole && matchStatus && matchPole;
      });
    });
    const deactivateUser = async (u) => {
      if (!confirm(`Désactiver ${u.prenom} ${u.nom} ?`)) return;
      try {
        await $fetch(`/api/users/${u.id}/deactivate`, { method: "POST" });
        toast.success("Compte désactivé");
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const exportCSV = async () => {
      try {
        const csv = await $fetch("/api/users/export", { responseType: "text" });
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "benevoles.csv";
        a.click();
        URL.revokeObjectURL(url);
      } catch (e) {
        toast.error("Erreur lors de l'export");
      }
    };
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_UserBadge = _sfc_main$3;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[5] || (_cache[5] = createBaseVNode("h1", { class: "page-title" }, "Gestion RH", -1)),
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("button", {
              onClick: exportCSV,
              class: "btn-secondary text-sm"
            }, " 📥 Exporter CSV "),
            unref(isAdmin) ? (openBlock(), createBlock(_component_NuxtLink, {
              key: 0,
              to: "/rh/nouveau",
              class: "btn-primary text-sm"
            }, {
              default: withCtx(() => [..._cache[4] || (_cache[4] = [
                createTextVNode(" ➕ Nouveau bénévole ", -1)
              ])]),
              _: 1
            })) : createCommentVNode("", true)
          ])
        ]),
        createBaseVNode("div", _hoisted_4, [
          createBaseVNode("div", _hoisted_5, [
            withDirectives(createBaseVNode("input", {
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(search) ? search.value = $event : null),
              type: "text",
              class: "input",
              placeholder: "🔍 Rechercher..."
            }, null, 512), [
              [vModelText, unref(search)]
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(filterRole) ? filterRole.value = $event : null),
              class: "input"
            }, [..._cache[6] || (_cache[6] = [
              createBaseVNode("option", { value: "" }, "Tous les rôles", -1),
              createBaseVNode("option", { value: "admin" }, "Admin", -1),
              createBaseVNode("option", { value: "responsable" }, "Responsable", -1),
              createBaseVNode("option", { value: "benevole" }, "Bénévole", -1)
            ])], 512), [
              [vModelSelect, unref(filterRole)]
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(filterStatus) ? filterStatus.value = $event : null),
              class: "input"
            }, [..._cache[7] || (_cache[7] = [
              createBaseVNode("option", { value: "" }, "Tous les statuts", -1),
              createBaseVNode("option", { value: "actif" }, "Actif", -1),
              createBaseVNode("option", { value: "suspendu" }, "Suspendu", -1)
            ])], 512), [
              [vModelSelect, unref(filterStatus)]
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(filterPole) ? filterPole.value = $event : null),
              class: "input"
            }, [
              _cache[8] || (_cache[8] = createBaseVNode("option", { value: "" }, "Tous les pôles", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(poles), (p) => {
                return openBlock(), createElementBlock("option", {
                  key: p.id,
                  value: p.id
                }, toDisplayString(p.name), 9, _hoisted_6);
              }), 128))
            ], 512), [
              [vModelSelect, unref(filterPole)]
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_7, [
          unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_8, [
            createVNode(_component_LoadingSpinner)
          ])) : !unref(filteredUsers)?.length ? (openBlock(), createElementBlock("div", _hoisted_9, [
            createVNode(_component_EmptyState, {
              icon: "👤",
              title: "Aucun utilisateur trouvé",
              description: "Modifiez vos filtres ou créez un nouvel utilisateur"
            })
          ])) : (openBlock(), createElementBlock("div", _hoisted_10, [
            createBaseVNode("table", _hoisted_11, [
              _cache[11] || (_cache[11] = createBaseVNode("thead", { class: "bg-gray-50 dark:bg-gray-800/50" }, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Nom"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden md:table-cell" }, "Email"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Rôle"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400 hidden sm:table-cell" }, "Pôle"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Statut"),
                  createBaseVNode("th", { class: "text-right px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Actions")
                ])
              ], -1)),
              createBaseVNode("tbody", _hoisted_12, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(filteredUsers), (u) => {
                  return openBlock(), createElementBlock("tr", {
                    key: u.id,
                    class: "hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  }, [
                    createBaseVNode("td", _hoisted_13, [
                      createBaseVNode("div", _hoisted_14, [
                        createBaseVNode("div", _hoisted_15, toDisplayString(u.prenom[0]) + toDisplayString(u.nom[0]), 1),
                        createBaseVNode("div", null, [
                          createBaseVNode("p", _hoisted_16, toDisplayString(u.prenom) + " " + toDisplayString(u.nom), 1),
                          createBaseVNode("p", _hoisted_17, toDisplayString(u.email), 1)
                        ])
                      ])
                    ]),
                    createBaseVNode("td", _hoisted_18, toDisplayString(u.email), 1),
                    createBaseVNode("td", _hoisted_19, [
                      createVNode(_component_UserBadge, {
                        role: u.role
                      }, null, 8, ["role"])
                    ]),
                    createBaseVNode("td", _hoisted_20, toDisplayString(u.pole?.name ?? "—"), 1),
                    createBaseVNode("td", _hoisted_21, [
                      createVNode(_component_UserBadge, {
                        status: u.status
                      }, null, 8, ["status"])
                    ]),
                    createBaseVNode("td", _hoisted_22, [
                      createBaseVNode("div", _hoisted_23, [
                        createVNode(_component_NuxtLink, {
                          to: `/rh/${u.id}`,
                          class: "p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors",
                          title: "Voir le profil"
                        }, {
                          default: withCtx(() => [..._cache[9] || (_cache[9] = [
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
                                d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              }),
                              createBaseVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              })
                            ], -1)
                          ])]),
                          _: 1
                        }, 8, ["to"]),
                        unref(isAdmin) && u.status === "actif" ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          onClick: ($event) => deactivateUser(u),
                          class: "p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20 text-gray-500 hover:text-red-600 transition-colors",
                          title: "Désactiver"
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
                              d: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                            })
                          ], -1)
                        ])], 8, _hoisted_24)) : createCommentVNode("", true)
                      ])
                    ])
                  ]);
                }), 128))
              ])
            ]),
            createBaseVNode("div", _hoisted_25, toDisplayString(unref(filteredUsers).length) + " utilisateur(s) affiché(s) ", 1)
          ]))
        ])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
