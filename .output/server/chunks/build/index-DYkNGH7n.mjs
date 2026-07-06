import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { _ as _sfc_main$1 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$2 } from './AppModal-Upxettq2.mjs';
import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, openBlock, createBlock, createVNode, toDisplayString, createCommentVNode, Fragment, renderList, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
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
import './state-DVSaO_PC.mjs';
import '@vue/shared';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { isAdminOrResponsable } = useAuth();
    const toast = useToast();
    const currentDate = ref(/* @__PURE__ */ new Date());
    const selectedSlot = ref(null);
    const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
    const firstDay = computed(() => new Date(currentDate.value.getFullYear(), currentDate.value.getMonth(), 1));
    const lastDay = computed(() => new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 0));
    const { data: slots, refresh: refreshSlots } = useFetch(
      "/api/planning/slots",
      {
        query: computed(() => ({ from: firstDay.value.toISOString(), to: lastDay.value.toISOString() }))
      },
      "$Z7jN8MC2j1"
      /* nuxt-injected */
    );
    const { data: myRegistrations, refresh: refreshRegs } = useFetch(
      "/api/planning/registrations",
      "$HSVxhvUaEJ"
      /* nuxt-injected */
    );
    const currentMonthLabel = computed(() => currentDate.value.toLocaleDateString("fr-FR", { month: "long", year: "numeric" }));
    const calendarCells = computed(() => {
      var _a;
      const cells = [];
      const year = currentDate.value.getFullYear();
      const month = currentDate.value.getMonth();
      const first = new Date(year, month, 1);
      let startDow = first.getDay() - 1;
      if (startDow < 0) startDow = 6;
      for (let i = 0; i < startDow; i++) {
        const d = new Date(year, month, 1 - (startDow - i));
        cells.push({ key: `prev-${i}`, day: d.getDate(), date: d, isCurrentMonth: false, isToday: false, slots: [] });
      }
      const daysInMonth = lastDay.value.getDate();
      const today = /* @__PURE__ */ new Date();
      for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, month, d);
        const daySlots = ((_a = slots.value) != null ? _a : []).filter((s) => {
          const sd = new Date(s.startAt);
          return sd.getDate() === d && sd.getMonth() === month && sd.getFullYear() === year;
        });
        cells.push({
          key: `${year}-${month}-${d}`,
          day: d,
          date,
          isCurrentMonth: true,
          isToday: date.toDateString() === today.toDateString(),
          slots: daySlots
        });
      }
      const remaining = 42 - cells.length;
      for (let i = 1; i <= remaining; i++) {
        const d = new Date(year, month + 1, i);
        cells.push({ key: `next-${i}`, day: d.getDate(), date: d, isCurrentMonth: false, isToday: false, slots: [] });
      }
      return cells;
    });
    const upcomingSlots = computed(() => {
      var _a;
      const now = /* @__PURE__ */ new Date();
      return ((_a = slots.value) != null ? _a : []).filter((s) => new Date(s.startAt) >= now).slice(0, 10);
    });
    const isRegistered = (slotId) => {
      var _a;
      return ((_a = myRegistrations.value) != null ? _a : []).some((r) => r.slotId === slotId);
    };
    const getRegistrationStatus = (slotId) => {
      var _a, _b, _c;
      return (_c = (_b = ((_a = myRegistrations.value) != null ? _a : []).find((r) => r.slotId === slotId)) == null ? void 0 : _b.status) != null ? _c : "";
    };
    const registrationStatus = (slotId) => {
      var _a;
      const s = getRegistrationStatus(slotId);
      return (_a = { inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" }[s]) != null ? _a : "badge";
    };
    const slotColor = (slot) => {
      if (isRegistered(slot.id)) return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
      return "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 hover:bg-indigo-200 dark:hover:bg-indigo-900/50";
    };
    const register = async (slot) => {
      var _a, _b;
      if (!slot) return;
      try {
        await $fetch("/api/planning/registrations", { method: "POST", body: { slotId: slot.id } });
        toast.success("Inscription r\xE9ussie");
        refreshSlots();
        refreshRegs();
        selectedSlot.value = null;
      } catch (e) {
        toast.error((_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur");
      }
    };
    const formatMonth = (d) => new Date(d).toLocaleDateString("fr-FR", { month: "short" });
    const formatDay = (d) => new Date(d).getDate();
    const formatTime = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const formatDateTime = (d) => new Date(d).toLocaleString("fr-FR", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_EmptyState = _sfc_main$1;
      const _component_AppModal = _sfc_main$2;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4"><h1 class="page-title">Planning</h1><div class="flex items-center gap-2">`);
      if (unref(isAdminOrResponsable)) {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/planning/creneaux",
          class: "btn-primary text-sm"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` \u2795 G\xE9rer les cr\xE9neaux `);
            } else {
              return [
                createTextVNode(" \u2795 G\xE9rer les cr\xE9neaux ")
              ];
            }
          }),
          _: 1
        }, _parent));
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="card p-4"><div class="flex items-center justify-between mb-4"><button class="btn-secondary text-sm px-3 py-1.5">\u2039 Pr\xE9c.</button><h2 class="section-title capitalize">${ssrInterpolate(unref(currentMonthLabel))}</h2><button class="btn-secondary text-sm px-3 py-1.5">Suiv. \u203A</button></div><div class="grid grid-cols-7 gap-1"><!--[-->`);
      ssrRenderList(weekDays, (day) => {
        _push(`<div class="text-center text-xs font-medium text-gray-400 py-2">${ssrInterpolate(day)}</div>`);
      });
      _push(`<!--]--><!--[-->`);
      ssrRenderList(unref(calendarCells), (cell) => {
        _push(`<div class="${ssrRenderClass(["min-h-[80px] p-1 rounded-lg border transition-colors", cell.isCurrentMonth ? "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700" : "bg-gray-50 dark:bg-gray-900 border-transparent", cell.isToday ? "border-indigo-300 dark:border-indigo-600" : ""])}"><div class="${ssrRenderClass(["text-xs font-medium mb-1 w-6 h-6 flex items-center justify-center rounded-full", cell.isToday ? "bg-indigo-600 text-white" : "text-gray-500 dark:text-gray-400"])}">${ssrInterpolate(cell.day)}</div><div class="space-y-0.5"><!--[-->`);
        ssrRenderList(cell.slots, (slot) => {
          _push(`<div class="${ssrRenderClass(["text-xs px-1 py-0.5 rounded cursor-pointer truncate transition-colors", slotColor(slot)])}"${ssrRenderAttr("title", slot.title)}>${ssrInterpolate(slot.title)}</div>`);
        });
        _push(`<!--]--></div></div>`);
      });
      _push(`<!--]--></div></div><div class="card"><div class="p-5 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">\u{1F4CB} Prochains cr\xE9neaux</h2></div>`);
      if ((_a = unref(upcomingSlots)) == null ? void 0 : _a.length) {
        _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
        ssrRenderList(unref(upcomingSlots), (slot) => {
          var _a2, _b2, _c2, _d;
          _push(`<div class="flex items-center justify-between px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"><div class="flex items-center gap-4"><div class="text-center bg-indigo-50 dark:bg-indigo-900/30 rounded-lg p-2 min-w-[50px]"><p class="text-xs text-indigo-600 dark:text-indigo-400 font-medium uppercase">${ssrInterpolate(formatMonth(slot.startAt))}</p><p class="text-xl font-bold text-indigo-700 dark:text-indigo-300 leading-none">${ssrInterpolate(formatDay(slot.startAt))}</p></div><div><p class="text-sm font-medium text-gray-900 dark:text-white">${ssrInterpolate(slot.title)}</p><p class="text-xs text-gray-500 dark:text-gray-400">${ssrInterpolate(formatTime(slot.startAt))} - ${ssrInterpolate(formatTime(slot.endAt))} `);
          if (slot.location) {
            _push(`<span> \xB7 \u{1F4CD} ${ssrInterpolate(slot.location)}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (slot.pole) {
            _push(`<span> \xB7 ${ssrInterpolate(slot.pole.name)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</p></div></div><div class="flex items-center gap-3"><span class="text-xs text-gray-500">${ssrInterpolate((_b2 = (_a2 = slot._count) == null ? void 0 : _a2.registrations) != null ? _b2 : 0)}/${ssrInterpolate(slot.maxCapacity)}</span>`);
          if (!isRegistered(slot.id) && (slot.openForSelfRegistration || unref(isAdminOrResponsable))) {
            _push(`<button${ssrIncludeBooleanAttr(((_d = (_c2 = slot._count) == null ? void 0 : _c2.registrations) != null ? _d : 0) >= slot.maxCapacity) ? " disabled" : ""} class="btn-primary text-xs px-3 py-1.5"> S&#39;inscrire </button>`);
          } else if (isRegistered(slot.id)) {
            _push(`<span class="${ssrRenderClass(registrationStatus(slot.id))}">${ssrInterpolate(getRegistrationStatus(slot.id))}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F4C5}",
          title: "Aucun cr\xE9neau \xE0 venir",
          description: "Pas de cr\xE9neaux planifi\xE9s pour les prochains jours"
        }, null, _parent));
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_component_AppModal, {
        show: !!unref(selectedSlot),
        title: (_c = (_b = unref(selectedSlot)) == null ? void 0 : _b.title) != null ? _c : "",
        size: "lg",
        onClose: ($event) => selectedSlot.value = null
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2, _c2, _d, _e, _f;
          if (_push2) {
            if (!isRegistered((_b2 = (_a2 = unref(selectedSlot)) == null ? void 0 : _a2.id) != null ? _b2 : 0) && (((_c2 = unref(selectedSlot)) == null ? void 0 : _c2.openForSelfRegistration) || unref(isAdminOrResponsable))) {
              _push2(`<button class="btn-primary"${_scopeId}> S&#39;inscrire </button>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<button class="btn-secondary"${_scopeId}>Fermer</button>`);
          } else {
            return [
              !isRegistered((_e = (_d = unref(selectedSlot)) == null ? void 0 : _d.id) != null ? _e : 0) && (((_f = unref(selectedSlot)) == null ? void 0 : _f.openForSelfRegistration) || unref(isAdminOrResponsable)) ? (openBlock(), createBlock("button", {
                key: 0,
                onClick: ($event) => register(unref(selectedSlot)),
                class: "btn-primary"
              }, " S'inscrire ", 8, ["onClick"])) : createCommentVNode("", true),
              createVNode("button", {
                onClick: ($event) => selectedSlot.value = null,
                class: "btn-secondary"
              }, "Fermer", 8, ["onClick"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2, _c2, _d, _e, _f;
          if (_push2) {
            if (unref(selectedSlot)) {
              _push2(`<div class="space-y-4"${_scopeId}><div class="grid grid-cols-2 gap-3 text-sm"${_scopeId}><div${_scopeId}><p class="text-xs text-gray-400 uppercase tracking-wide"${_scopeId}>D\xE9but</p><p class="font-medium"${_scopeId}>${ssrInterpolate(formatDateTime(unref(selectedSlot).startAt))}</p></div><div${_scopeId}><p class="text-xs text-gray-400 uppercase tracking-wide"${_scopeId}>Fin</p><p class="font-medium"${_scopeId}>${ssrInterpolate(formatDateTime(unref(selectedSlot).endAt))}</p></div>`);
              if (unref(selectedSlot).location) {
                _push2(`<div${_scopeId}><p class="text-xs text-gray-400 uppercase tracking-wide"${_scopeId}>Lieu</p><p class="font-medium"${_scopeId}>\u{1F4CD} ${ssrInterpolate(unref(selectedSlot).location)}</p></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<div${_scopeId}><p class="text-xs text-gray-400 uppercase tracking-wide"${_scopeId}>Capacit\xE9</p><p class="font-medium"${_scopeId}>${ssrInterpolate((_b2 = (_a2 = unref(selectedSlot)._count) == null ? void 0 : _a2.registrations) != null ? _b2 : 0)}/${ssrInterpolate(unref(selectedSlot).maxCapacity)}</p></div></div>`);
              if (unref(selectedSlot).description) {
                _push2(`<div${_scopeId}><p class="text-xs text-gray-400 uppercase tracking-wide mb-1"${_scopeId}>Description</p><p class="text-sm text-gray-700 dark:text-gray-300"${_scopeId}>${ssrInterpolate(unref(selectedSlot).description)}</p></div>`);
              } else {
                _push2(`<!---->`);
              }
              if ((_c2 = unref(selectedSlot).registrations) == null ? void 0 : _c2.length) {
                _push2(`<div${_scopeId}><p class="text-xs text-gray-400 uppercase tracking-wide mb-2"${_scopeId}>Inscrits (${ssrInterpolate(unref(selectedSlot).registrations.length)})</p><div class="space-y-1"${_scopeId}><!--[-->`);
                ssrRenderList(unref(selectedSlot).registrations, (reg) => {
                  var _a3, _b3, _c3;
                  _push2(`<div class="flex items-center justify-between text-sm"${_scopeId}><span${_scopeId}>${ssrInterpolate((_a3 = reg.user) == null ? void 0 : _a3.prenom)} ${ssrInterpolate((_b3 = reg.user) == null ? void 0 : _b3.nom)}</span><span class="${ssrRenderClass((_c3 = { inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" }[reg.status]) != null ? _c3 : "badge")}"${_scopeId}>${ssrInterpolate(reg.status)}</span></div>`);
                });
                _push2(`<!--]--></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
          } else {
            return [
              unref(selectedSlot) ? (openBlock(), createBlock("div", {
                key: 0,
                class: "space-y-4"
              }, [
                createVNode("div", { class: "grid grid-cols-2 gap-3 text-sm" }, [
                  createVNode("div", null, [
                    createVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "D\xE9but"),
                    createVNode("p", { class: "font-medium" }, toDisplayString(formatDateTime(unref(selectedSlot).startAt)), 1)
                  ]),
                  createVNode("div", null, [
                    createVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Fin"),
                    createVNode("p", { class: "font-medium" }, toDisplayString(formatDateTime(unref(selectedSlot).endAt)), 1)
                  ]),
                  unref(selectedSlot).location ? (openBlock(), createBlock("div", { key: 0 }, [
                    createVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Lieu"),
                    createVNode("p", { class: "font-medium" }, "\u{1F4CD} " + toDisplayString(unref(selectedSlot).location), 1)
                  ])) : createCommentVNode("", true),
                  createVNode("div", null, [
                    createVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Capacit\xE9"),
                    createVNode("p", { class: "font-medium" }, toDisplayString((_e = (_d = unref(selectedSlot)._count) == null ? void 0 : _d.registrations) != null ? _e : 0) + "/" + toDisplayString(unref(selectedSlot).maxCapacity), 1)
                  ])
                ]),
                unref(selectedSlot).description ? (openBlock(), createBlock("div", { key: 0 }, [
                  createVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide mb-1" }, "Description"),
                  createVNode("p", { class: "text-sm text-gray-700 dark:text-gray-300" }, toDisplayString(unref(selectedSlot).description), 1)
                ])) : createCommentVNode("", true),
                ((_f = unref(selectedSlot).registrations) == null ? void 0 : _f.length) ? (openBlock(), createBlock("div", { key: 1 }, [
                  createVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide mb-2" }, "Inscrits (" + toDisplayString(unref(selectedSlot).registrations.length) + ")", 1),
                  createVNode("div", { class: "space-y-1" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(selectedSlot).registrations, (reg) => {
                      var _a3, _b3, _c3;
                      return openBlock(), createBlock("div", {
                        key: reg.id,
                        class: "flex items-center justify-between text-sm"
                      }, [
                        createVNode("span", null, toDisplayString((_a3 = reg.user) == null ? void 0 : _a3.prenom) + " " + toDisplayString((_b3 = reg.user) == null ? void 0 : _b3.nom), 1),
                        createVNode("span", {
                          class: (_c3 = { inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" }[reg.status]) != null ? _c3 : "badge"
                        }, toDisplayString(reg.status), 3)
                      ]);
                    }), 128))
                  ])
                ])) : createCommentVNode("", true)
              ])) : createCommentVNode("", true)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/planning/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DYkNGH7n.mjs.map
