import { e as defineComponent, c as createElementBlock, a as createBaseVNode, B as normalizeClass, t as toDisplayString, p as createCommentVNode, o as openBlock, g as onMounted, l as unref, F as Fragment, z as renderList, b as createVNode, w as withCtx, A as createBlock, d as createTextVNode, x as computed } from "./Chs3Ki6-.js";
import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { _ as _sfc_main$2 } from "./Bm0ZlsGs.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useDarkMode } from "./CnLEYMxR.js";
import { u as useFetch, a as useLazyFetch } from "./C1gHSp6k.js";
import "./DGWPawTO.js";
const _hoisted_1$1 = { class: "card p-5" };
const _hoisted_2$1 = { class: "flex items-center justify-between mb-3" };
const _hoisted_3$1 = { class: "text-xl" };
const _hoisted_4$1 = { class: "text-2xl font-bold text-gray-900 dark:text-white mb-1" };
const _hoisted_5$1 = { class: "text-sm text-gray-500 dark:text-gray-400" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "StatCard",
  props: {
    icon: {},
    label: {},
    value: {},
    iconBg: {},
    trend: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          createBaseVNode("div", {
            class: normalizeClass(["w-10 h-10 rounded-xl flex items-center justify-center", __props.iconBg])
          }, [
            createBaseVNode("span", _hoisted_3$1, toDisplayString(__props.icon), 1)
          ], 2),
          __props.trend !== void 0 ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: normalizeClass(["text-xs font-medium", __props.trend >= 0 ? "text-green-600" : "text-red-600"])
          }, toDisplayString(__props.trend >= 0 ? "+" : "") + toDisplayString(__props.trend) + "% ", 3)) : createCommentVNode("", true)
        ]),
        createBaseVNode("p", _hoisted_4$1, toDisplayString(__props.value), 1),
        createBaseVNode("p", _hoisted_5$1, toDisplayString(__props.label), 1)
      ]);
    };
  }
});
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "flex items-center justify-between" };
const _hoisted_3 = { class: "text-sm text-gray-500 dark:text-gray-400" };
const _hoisted_4 = {
  key: 0,
  class: "grid grid-cols-2 lg:grid-cols-4 gap-4"
};
const _hoisted_5 = {
  key: 1,
  class: "grid grid-cols-2 lg:grid-cols-4 gap-4"
};
const _hoisted_6 = { class: "grid grid-cols-1 lg:grid-cols-2 gap-6" };
const _hoisted_7 = { class: "card" };
const _hoisted_8 = { class: "flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700" };
const _hoisted_9 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_10 = { class: "flex items-start gap-3" };
const _hoisted_11 = {
  key: 0,
  class: "text-yellow-500 text-sm mt-0.5"
};
const _hoisted_12 = { class: "flex-1 min-w-0" };
const _hoisted_13 = { class: "text-sm font-medium text-gray-900 dark:text-white truncate" };
const _hoisted_14 = { class: "text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2" };
const _hoisted_15 = { class: "text-xs text-gray-400 mt-1" };
const _hoisted_16 = {
  key: 0,
  class: "card"
};
const _hoisted_17 = { class: "flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700" };
const _hoisted_18 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_19 = { class: "flex items-center gap-3" };
const _hoisted_20 = { class: "text-lg" };
const _hoisted_21 = { class: "flex-1 min-w-0" };
const _hoisted_22 = { class: "text-sm text-gray-800 dark:text-gray-200" };
const _hoisted_23 = { class: "font-medium" };
const _hoisted_24 = { class: "font-medium" };
const _hoisted_25 = { class: "text-xs text-gray-400 mt-0.5" };
const _hoisted_26 = {
  key: 1,
  class: "card"
};
const _hoisted_27 = { class: "flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700" };
const _hoisted_28 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_29 = { class: "flex items-start justify-between gap-2" };
const _hoisted_30 = { class: "text-sm font-medium text-gray-900 dark:text-white" };
const _hoisted_31 = { class: "text-xs text-gray-500 mt-0.5" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "dashboard",
  setup(__props) {
    const { user, isAdmin, isAdminOrResponsable } = useAuth();
    const { init: initDark } = useDarkMode();
    onMounted(() => initDark());
    const { data: stats, pending } = useFetch(
      "/api/dashboard",
      "$7YoemMpu9d"
      /* nuxt-injected */
    );
    const { data: myRegistrations } = useLazyFetch(
      "/api/planning/registrations",
      {
        query: { userId: user.value?.id }
      },
      "$DN0TI7IF7B"
      /* nuxt-injected */
    );
    const greeting = computed(() => {
      const h = (/* @__PURE__ */ new Date()).getHours();
      if (h < 12) return "Bonjour";
      if (h < 18) return "Bon après-midi";
      return "Bonsoir";
    });
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
    const formatDateTime = (d) => d ? new Date(d).toLocaleString("fr-FR", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";
    const actionIcon = (action) => ({ create: "➕", update: "✏️", delete: "🗑️", login: "🔑", logout: "🚪", invite: "📧", password_reset: "🔒" })[action] ?? "●";
    const actionLabel = (action) => ({ create: " a créé ", update: " a modifié ", delete: " a supprimé ", login: " s'est connecté(e) — ", logout: " s'est déconnecté(e) — ", invite: " a invité — ", password_reset: " a réinitialisé le mot de passe — " })[action] ?? " — ";
    const statusBadge = (status) => ({ inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" })[status] ?? "badge";
    return (_ctx, _cache) => {
      const _component_StatCard = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_EmptyState = _sfc_main$2;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[0] || (_cache[0] = createBaseVNode("h1", { class: "page-title" }, "Tableau de bord", -1)),
          createBaseVNode("span", _hoisted_3, toDisplayString(unref(greeting)) + ", " + toDisplayString(unref(user)?.prenom) + " 👋", 1)
        ]),
        unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_4, [
          (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
            return createBaseVNode("div", {
              key: i,
              class: "card p-5 animate-pulse"
            }, [..._cache[1] || (_cache[1] = [
              createBaseVNode("div", { class: "h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-xl mb-3" }, null, -1),
              createBaseVNode("div", { class: "h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded mb-1" }, null, -1),
              createBaseVNode("div", { class: "h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" }, null, -1)
            ])]);
          }), 64))
        ])) : unref(stats) ? (openBlock(), createElementBlock("div", _hoisted_5, [
          createVNode(_component_StatCard, {
            icon: "👥",
            label: "Bénévoles actifs",
            value: unref(stats).activeUsers,
            "icon-bg": "bg-indigo-100 dark:bg-indigo-900/30"
          }, null, 8, ["value"]),
          createVNode(_component_StatCard, {
            icon: "📅",
            label: "Créneaux à venir",
            value: unref(stats).upcomingSlots,
            "icon-bg": "bg-blue-100 dark:bg-blue-900/30"
          }, null, 8, ["value"]),
          createVNode(_component_StatCard, {
            icon: "✅",
            label: "Confirmés",
            value: unref(stats).confirmedRegistrations,
            "icon-bg": "bg-green-100 dark:bg-green-900/30"
          }, null, 8, ["value"]),
          createVNode(_component_StatCard, {
            icon: "❌",
            label: "Absences",
            value: unref(stats).absentRegistrations,
            "icon-bg": "bg-red-100 dark:bg-red-900/30"
          }, null, 8, ["value"])
        ])) : createCommentVNode("", true),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("div", _hoisted_8, [
              _cache[3] || (_cache[3] = createBaseVNode("h2", { class: "section-title" }, "📢 Annonces récentes", -1)),
              createVNode(_component_NuxtLink, {
                to: "/communication",
                class: "text-sm text-indigo-600 hover:underline dark:text-indigo-400"
              }, {
                default: withCtx(() => [..._cache[2] || (_cache[2] = [
                  createTextVNode("Voir tout", -1)
                ])]),
                _: 1
              })
            ]),
            unref(stats)?.announcements?.length ? (openBlock(), createElementBlock("div", _hoisted_9, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(stats).announcements, (a) => {
                return openBlock(), createElementBlock("div", {
                  key: a.id,
                  class: "p-4 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
                }, [
                  createBaseVNode("div", _hoisted_10, [
                    a.isPinned ? (openBlock(), createElementBlock("span", _hoisted_11, "📌")) : createCommentVNode("", true),
                    createBaseVNode("div", _hoisted_12, [
                      createBaseVNode("p", _hoisted_13, toDisplayString(a.title), 1),
                      createBaseVNode("p", _hoisted_14, toDisplayString(a.content), 1),
                      createBaseVNode("p", _hoisted_15, toDisplayString(formatDate(a.createdAt)), 1)
                    ])
                  ])
                ]);
              }), 128))
            ])) : (openBlock(), createBlock(_component_EmptyState, {
              key: 1,
              icon: "📢",
              title: "Aucune annonce",
              description: "Pas d'annonce pour le moment"
            }))
          ]),
          unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("div", _hoisted_16, [
            createBaseVNode("div", _hoisted_17, [
              _cache[5] || (_cache[5] = createBaseVNode("h2", { class: "section-title" }, "⚡ Activité récente", -1)),
              unref(isAdmin) ? (openBlock(), createBlock(_component_NuxtLink, {
                key: 0,
                to: "/audit",
                class: "text-sm text-indigo-600 hover:underline dark:text-indigo-400"
              }, {
                default: withCtx(() => [..._cache[4] || (_cache[4] = [
                  createTextVNode("Voir tout", -1)
                ])]),
                _: 1
              })) : createCommentVNode("", true)
            ]),
            unref(stats)?.recentAuditLogs?.length ? (openBlock(), createElementBlock("div", _hoisted_18, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(stats).recentAuditLogs.slice(0, 6), (log) => {
                return openBlock(), createElementBlock("div", {
                  key: log.id,
                  class: "p-4"
                }, [
                  createBaseVNode("div", _hoisted_19, [
                    createBaseVNode("span", _hoisted_20, toDisplayString(actionIcon(log.action)), 1),
                    createBaseVNode("div", _hoisted_21, [
                      createBaseVNode("p", _hoisted_22, [
                        createBaseVNode("span", _hoisted_23, toDisplayString(log.actor ? `${log.actor.prenom} ${log.actor.nom}` : "Système"), 1),
                        createTextVNode(" " + toDisplayString(actionLabel(log.action)) + " ", 1),
                        createBaseVNode("span", _hoisted_24, toDisplayString(log.entity), 1)
                      ]),
                      createBaseVNode("p", _hoisted_25, toDisplayString(formatDate(log.createdAt)), 1)
                    ])
                  ])
                ]);
              }), 128))
            ])) : (openBlock(), createBlock(_component_EmptyState, {
              key: 1,
              icon: "⚡",
              title: "Aucune activité",
              description: "Aucune action récente"
            }))
          ])) : createCommentVNode("", true),
          !unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("div", _hoisted_26, [
            createBaseVNode("div", _hoisted_27, [
              _cache[7] || (_cache[7] = createBaseVNode("h2", { class: "section-title" }, "📅 Mes prochains créneaux", -1)),
              createVNode(_component_NuxtLink, {
                to: "/planning",
                class: "text-sm text-indigo-600 hover:underline dark:text-indigo-400"
              }, {
                default: withCtx(() => [..._cache[6] || (_cache[6] = [
                  createTextVNode("Voir tout", -1)
                ])]),
                _: 1
              })
            ]),
            unref(myRegistrations)?.length ? (openBlock(), createElementBlock("div", _hoisted_28, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(myRegistrations).slice(0, 5), (reg) => {
                return openBlock(), createElementBlock("div", {
                  key: reg.id,
                  class: "p-4"
                }, [
                  createBaseVNode("div", _hoisted_29, [
                    createBaseVNode("div", null, [
                      createBaseVNode("p", _hoisted_30, toDisplayString(reg.slot?.title), 1),
                      createBaseVNode("p", _hoisted_31, toDisplayString(formatDateTime(reg.slot?.startAt)), 1)
                    ]),
                    createBaseVNode("span", {
                      class: normalizeClass(statusBadge(reg.status))
                    }, toDisplayString(reg.status), 3)
                  ])
                ]);
              }), 128))
            ])) : (openBlock(), createBlock(_component_EmptyState, {
              key: 1,
              icon: "📅",
              title: "Aucun créneau",
              description: "Vous n'êtes inscrit à aucun créneau"
            }))
          ])) : createCommentVNode("", true)
        ])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
