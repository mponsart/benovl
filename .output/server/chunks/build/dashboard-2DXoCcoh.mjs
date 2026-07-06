import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderComponent, ssrRenderClass } from 'vue/server-renderer';
import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
import { u as useDarkMode } from './useDarkMode-DxIVIuDT.mjs';
import { u as useFetch, a as useLazyFetch } from './fetch-D5yiKSYj.mjs';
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
import './state-DVSaO_PC.mjs';
import '@vue/shared';
import 'perfect-debounce';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "StatCard",
  __ssrInlineRender: true,
  props: {
    icon: {},
    label: {},
    value: {},
    iconBg: {},
    trend: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "card p-5" }, _attrs))}><div class="flex items-center justify-between mb-3"><div class="${ssrRenderClass(["w-10 h-10 rounded-xl flex items-center justify-center", __props.iconBg])}"><span class="text-xl">${ssrInterpolate(__props.icon)}</span></div>`);
      if (__props.trend !== void 0) {
        _push(`<span class="${ssrRenderClass(["text-xs font-medium", __props.trend >= 0 ? "text-green-600" : "text-red-600"])}">${ssrInterpolate(__props.trend >= 0 ? "+" : "")}${ssrInterpolate(__props.trend)}% </span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="text-2xl font-bold text-gray-900 dark:text-white mb-1">${ssrInterpolate(__props.value)}</p><p class="text-sm text-gray-500 dark:text-gray-400">${ssrInterpolate(__props.label)}</p></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/StatCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "dashboard",
  __ssrInlineRender: true,
  setup(__props) {
    var _a;
    const { user, isAdmin, isAdminOrResponsable } = useAuth();
    useDarkMode();
    const { data: stats, pending } = useFetch(
      "/api/dashboard",
      "$7YoemMpu9d"
      /* nuxt-injected */
    );
    const { data: myRegistrations } = useLazyFetch(
      "/api/planning/registrations",
      {
        query: { userId: (_a = user.value) == null ? void 0 : _a.id }
      },
      "$DN0TI7IF7B"
      /* nuxt-injected */
    );
    const greeting = computed(() => {
      const h = (/* @__PURE__ */ new Date()).getHours();
      if (h < 12) return "Bonjour";
      if (h < 18) return "Bon apr\xE8s-midi";
      return "Bonsoir";
    });
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
    const formatDateTime = (d) => d ? new Date(d).toLocaleString("fr-FR", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "\u2014";
    const actionIcon = (action) => {
      var _a2;
      return (_a2 = { create: "\u2795", update: "\u270F\uFE0F", delete: "\u{1F5D1}\uFE0F", login: "\u{1F511}", logout: "\u{1F6AA}", invite: "\u{1F4E7}", password_reset: "\u{1F512}" }[action]) != null ? _a2 : "\u25CF";
    };
    const actionLabel = (action) => {
      var _a2;
      return (_a2 = { create: " a cr\xE9\xE9 ", update: " a modifi\xE9 ", delete: " a supprim\xE9 ", login: " s'est connect\xE9(e) \u2014 ", logout: " s'est d\xE9connect\xE9(e) \u2014 ", invite: " a invit\xE9 \u2014 ", password_reset: " a r\xE9initialis\xE9 le mot de passe \u2014 " }[action]) != null ? _a2 : " \u2014 ";
    };
    const statusBadge = (status) => {
      var _a2;
      return (_a2 = { inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" }[status]) != null ? _a2 : "badge";
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a2, _b, _c, _d, _e, _f;
      const _component_StatCard = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_EmptyState = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex items-center justify-between"><h1 class="page-title">Tableau de bord</h1><span class="text-sm text-gray-500 dark:text-gray-400">${ssrInterpolate(unref(greeting))}, ${ssrInterpolate((_a2 = unref(user)) == null ? void 0 : _a2.prenom)} \u{1F44B}</span></div>`);
      if (unref(pending)) {
        _push(`<div class="grid grid-cols-2 lg:grid-cols-4 gap-4"><!--[-->`);
        ssrRenderList(4, (i) => {
          _push(`<div class="card p-5 animate-pulse"><div class="h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-xl mb-3"></div><div class="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded mb-1"></div><div class="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded"></div></div>`);
        });
        _push(`<!--]--></div>`);
      } else if (unref(stats)) {
        _push(`<div class="grid grid-cols-2 lg:grid-cols-4 gap-4">`);
        _push(ssrRenderComponent(_component_StatCard, {
          icon: "\u{1F465}",
          label: "B\xE9n\xE9voles actifs",
          value: unref(stats).activeUsers,
          "icon-bg": "bg-indigo-100 dark:bg-indigo-900/30"
        }, null, _parent));
        _push(ssrRenderComponent(_component_StatCard, {
          icon: "\u{1F4C5}",
          label: "Cr\xE9neaux \xE0 venir",
          value: unref(stats).upcomingSlots,
          "icon-bg": "bg-blue-100 dark:bg-blue-900/30"
        }, null, _parent));
        _push(ssrRenderComponent(_component_StatCard, {
          icon: "\u2705",
          label: "Confirm\xE9s",
          value: unref(stats).confirmedRegistrations,
          "icon-bg": "bg-green-100 dark:bg-green-900/30"
        }, null, _parent));
        _push(ssrRenderComponent(_component_StatCard, {
          icon: "\u274C",
          label: "Absences",
          value: unref(stats).absentRegistrations,
          "icon-bg": "bg-red-100 dark:bg-red-900/30"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="grid grid-cols-1 lg:grid-cols-2 gap-6"><div class="card"><div class="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">\u{1F4E2} Annonces r\xE9centes</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/communication",
        class: "text-sm text-indigo-600 hover:underline dark:text-indigo-400"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Voir tout`);
          } else {
            return [
              createTextVNode("Voir tout")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if ((_c = (_b = unref(stats)) == null ? void 0 : _b.announcements) == null ? void 0 : _c.length) {
        _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
        ssrRenderList(unref(stats).announcements, (a) => {
          _push(`<div class="p-4 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"><div class="flex items-start gap-3">`);
          if (a.isPinned) {
            _push(`<span class="text-yellow-500 text-sm mt-0.5">\u{1F4CC}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="flex-1 min-w-0"><p class="text-sm font-medium text-gray-900 dark:text-white truncate">${ssrInterpolate(a.title)}</p><p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">${ssrInterpolate(a.content)}</p><p class="text-xs text-gray-400 mt-1">${ssrInterpolate(formatDate(a.createdAt))}</p></div></div></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F4E2}",
          title: "Aucune annonce",
          description: "Pas d'annonce pour le moment"
        }, null, _parent));
      }
      _push(`</div>`);
      if (unref(isAdminOrResponsable)) {
        _push(`<div class="card"><div class="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">\u26A1 Activit\xE9 r\xE9cente</h2>`);
        if (unref(isAdmin)) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/audit",
            class: "text-sm text-indigo-600 hover:underline dark:text-indigo-400"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Voir tout`);
              } else {
                return [
                  createTextVNode("Voir tout")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if ((_e = (_d = unref(stats)) == null ? void 0 : _d.recentAuditLogs) == null ? void 0 : _e.length) {
          _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
          ssrRenderList(unref(stats).recentAuditLogs.slice(0, 6), (log) => {
            _push(`<div class="p-4"><div class="flex items-center gap-3"><span class="text-lg">${ssrInterpolate(actionIcon(log.action))}</span><div class="flex-1 min-w-0"><p class="text-sm text-gray-800 dark:text-gray-200"><span class="font-medium">${ssrInterpolate(log.actor ? `${log.actor.prenom} ${log.actor.nom}` : "Syst\xE8me")}</span> ${ssrInterpolate(actionLabel(log.action))} <span class="font-medium">${ssrInterpolate(log.entity)}</span></p><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(formatDate(log.createdAt))}</p></div></div></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(ssrRenderComponent(_component_EmptyState, {
            icon: "\u26A1",
            title: "Aucune activit\xE9",
            description: "Aucune action r\xE9cente"
          }, null, _parent));
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (!unref(isAdminOrResponsable)) {
        _push(`<div class="card"><div class="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">\u{1F4C5} Mes prochains cr\xE9neaux</h2>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/planning",
          class: "text-sm text-indigo-600 hover:underline dark:text-indigo-400"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Voir tout`);
            } else {
              return [
                createTextVNode("Voir tout")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
        if ((_f = unref(myRegistrations)) == null ? void 0 : _f.length) {
          _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
          ssrRenderList(unref(myRegistrations).slice(0, 5), (reg) => {
            var _a3, _b2;
            _push(`<div class="p-4"><div class="flex items-start justify-between gap-2"><div><p class="text-sm font-medium text-gray-900 dark:text-white">${ssrInterpolate((_a3 = reg.slot) == null ? void 0 : _a3.title)}</p><p class="text-xs text-gray-500 mt-0.5">${ssrInterpolate(formatDateTime((_b2 = reg.slot) == null ? void 0 : _b2.startAt))}</p></div><span class="${ssrRenderClass(statusBadge(reg.status))}">${ssrInterpolate(reg.status)}</span></div></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(ssrRenderComponent(_component_EmptyState, {
            icon: "\u{1F4C5}",
            title: "Aucun cr\xE9neau",
            description: "Vous n'\xEAtes inscrit \xE0 aucun cr\xE9neau"
          }, null, _parent));
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dashboard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=dashboard-2DXoCcoh.mjs.map
