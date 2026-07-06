import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { _ as _sfc_main$2 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$1 } from "./BFC1QlfI.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, l as unref, A as createBlock, w as withCtx, p as createCommentVNode, t as toDisplayString, F as Fragment, z as renderList, b as createVNode, r as ref, x as computed, o as openBlock, d as createTextVNode, B as normalizeClass } from "./Chs3Ki6-.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" };
const _hoisted_3 = { class: "flex items-center gap-2" };
const _hoisted_4 = { class: "card p-4" };
const _hoisted_5 = { class: "flex items-center justify-between mb-4" };
const _hoisted_6 = { class: "section-title capitalize" };
const _hoisted_7 = { class: "grid grid-cols-7 gap-1" };
const _hoisted_8 = { class: "space-y-0.5" };
const _hoisted_9 = ["onClick", "title"];
const _hoisted_10 = { class: "card" };
const _hoisted_11 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_12 = { class: "flex items-center gap-4" };
const _hoisted_13 = { class: "text-center bg-indigo-50 dark:bg-indigo-900/30 rounded-lg p-2 min-w-[50px]" };
const _hoisted_14 = { class: "text-xs text-indigo-600 dark:text-indigo-400 font-medium uppercase" };
const _hoisted_15 = { class: "text-xl font-bold text-indigo-700 dark:text-indigo-300 leading-none" };
const _hoisted_16 = { class: "text-sm font-medium text-gray-900 dark:text-white" };
const _hoisted_17 = { class: "text-xs text-gray-500 dark:text-gray-400" };
const _hoisted_18 = { key: 0 };
const _hoisted_19 = { key: 1 };
const _hoisted_20 = { class: "flex items-center gap-3" };
const _hoisted_21 = { class: "text-xs text-gray-500" };
const _hoisted_22 = ["onClick", "disabled"];
const _hoisted_23 = {
  key: 0,
  class: "space-y-4"
};
const _hoisted_24 = { class: "grid grid-cols-2 gap-3 text-sm" };
const _hoisted_25 = { class: "font-medium" };
const _hoisted_26 = { class: "font-medium" };
const _hoisted_27 = { key: 0 };
const _hoisted_28 = { class: "font-medium" };
const _hoisted_29 = { class: "font-medium" };
const _hoisted_30 = { key: 0 };
const _hoisted_31 = { class: "text-sm text-gray-700 dark:text-gray-300" };
const _hoisted_32 = { key: 1 };
const _hoisted_33 = { class: "text-xs text-gray-400 uppercase tracking-wide mb-2" };
const _hoisted_34 = { class: "space-y-1" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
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
    const prevMonth = () => {
      const d = new Date(currentDate.value);
      d.setMonth(d.getMonth() - 1);
      currentDate.value = d;
    };
    const nextMonth = () => {
      const d = new Date(currentDate.value);
      d.setMonth(d.getMonth() + 1);
      currentDate.value = d;
    };
    const calendarCells = computed(() => {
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
        const daySlots = (slots.value ?? []).filter((s) => {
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
      const now = /* @__PURE__ */ new Date();
      return (slots.value ?? []).filter((s) => new Date(s.startAt) >= now).slice(0, 10);
    });
    const isRegistered = (slotId) => (myRegistrations.value ?? []).some((r) => r.slotId === slotId);
    const getRegistrationStatus = (slotId) => (myRegistrations.value ?? []).find((r) => r.slotId === slotId)?.status ?? "";
    const registrationStatus = (slotId) => {
      const s = getRegistrationStatus(slotId);
      return { inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" }[s] ?? "badge";
    };
    const openSlot = (slot) => {
      selectedSlot.value = slot;
    };
    const slotColor = (slot) => {
      if (isRegistered(slot.id)) return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
      return "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300 hover:bg-indigo-200 dark:hover:bg-indigo-900/50";
    };
    const register = async (slot) => {
      if (!slot) return;
      try {
        await $fetch("/api/planning/registrations", { method: "POST", body: { slotId: slot.id } });
        toast.success("Inscription réussie");
        refreshSlots();
        refreshRegs();
        selectedSlot.value = null;
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const formatMonth = (d) => new Date(d).toLocaleDateString("fr-FR", { month: "short" });
    const formatDay = (d) => new Date(d).getDate();
    const formatTime = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const formatDateTime = (d) => new Date(d).toLocaleString("fr-FR", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_EmptyState = _sfc_main$2;
      const _component_AppModal = _sfc_main$1;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[4] || (_cache[4] = createBaseVNode("h1", { class: "page-title" }, "Planning", -1)),
          createBaseVNode("div", _hoisted_3, [
            unref(isAdminOrResponsable) ? (openBlock(), createBlock(_component_NuxtLink, {
              key: 0,
              to: "/planning/creneaux",
              class: "btn-primary text-sm"
            }, {
              default: withCtx(() => [..._cache[3] || (_cache[3] = [
                createTextVNode(" ➕ Gérer les créneaux ", -1)
              ])]),
              _: 1
            })) : createCommentVNode("", true)
          ])
        ]),
        createBaseVNode("div", _hoisted_4, [
          createBaseVNode("div", _hoisted_5, [
            createBaseVNode("button", {
              onClick: prevMonth,
              class: "btn-secondary text-sm px-3 py-1.5"
            }, "‹ Préc."),
            createBaseVNode("h2", _hoisted_6, toDisplayString(unref(currentMonthLabel)), 1),
            createBaseVNode("button", {
              onClick: nextMonth,
              class: "btn-secondary text-sm px-3 py-1.5"
            }, "Suiv. ›")
          ]),
          createBaseVNode("div", _hoisted_7, [
            (openBlock(), createElementBlock(Fragment, null, renderList(weekDays, (day) => {
              return createBaseVNode("div", {
                key: day,
                class: "text-center text-xs font-medium text-gray-400 py-2"
              }, toDisplayString(day), 1);
            }), 64)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(calendarCells), (cell) => {
              return openBlock(), createElementBlock("div", {
                key: cell.key,
                class: normalizeClass(["min-h-[80px] p-1 rounded-lg border transition-colors", cell.isCurrentMonth ? "bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700" : "bg-gray-50 dark:bg-gray-900 border-transparent", cell.isToday ? "border-indigo-300 dark:border-indigo-600" : ""])
              }, [
                createBaseVNode("div", {
                  class: normalizeClass(["text-xs font-medium mb-1 w-6 h-6 flex items-center justify-center rounded-full", cell.isToday ? "bg-indigo-600 text-white" : "text-gray-500 dark:text-gray-400"])
                }, toDisplayString(cell.day), 3),
                createBaseVNode("div", _hoisted_8, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(cell.slots, (slot) => {
                    return openBlock(), createElementBlock("div", {
                      key: slot.id,
                      onClick: ($event) => openSlot(slot),
                      class: normalizeClass(["text-xs px-1 py-0.5 rounded cursor-pointer truncate transition-colors", slotColor(slot)]),
                      title: slot.title
                    }, toDisplayString(slot.title), 11, _hoisted_9);
                  }), 128))
                ])
              ], 2);
            }), 128))
          ])
        ]),
        createBaseVNode("div", _hoisted_10, [
          _cache[5] || (_cache[5] = createBaseVNode("div", { class: "p-5 border-b border-gray-100 dark:border-gray-700" }, [
            createBaseVNode("h2", { class: "section-title" }, "📋 Prochains créneaux")
          ], -1)),
          unref(upcomingSlots)?.length ? (openBlock(), createElementBlock("div", _hoisted_11, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(upcomingSlots), (slot) => {
              return openBlock(), createElementBlock("div", {
                key: slot.id,
                class: "flex items-center justify-between px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
              }, [
                createBaseVNode("div", _hoisted_12, [
                  createBaseVNode("div", _hoisted_13, [
                    createBaseVNode("p", _hoisted_14, toDisplayString(formatMonth(slot.startAt)), 1),
                    createBaseVNode("p", _hoisted_15, toDisplayString(formatDay(slot.startAt)), 1)
                  ]),
                  createBaseVNode("div", null, [
                    createBaseVNode("p", _hoisted_16, toDisplayString(slot.title), 1),
                    createBaseVNode("p", _hoisted_17, [
                      createTextVNode(toDisplayString(formatTime(slot.startAt)) + " - " + toDisplayString(formatTime(slot.endAt)) + " ", 1),
                      slot.location ? (openBlock(), createElementBlock("span", _hoisted_18, " · 📍 " + toDisplayString(slot.location), 1)) : createCommentVNode("", true),
                      slot.pole ? (openBlock(), createElementBlock("span", _hoisted_19, " · " + toDisplayString(slot.pole.name), 1)) : createCommentVNode("", true)
                    ])
                  ])
                ]),
                createBaseVNode("div", _hoisted_20, [
                  createBaseVNode("span", _hoisted_21, toDisplayString(slot._count?.registrations ?? 0) + "/" + toDisplayString(slot.maxCapacity), 1),
                  !isRegistered(slot.id) && (slot.openForSelfRegistration || unref(isAdminOrResponsable)) ? (openBlock(), createElementBlock("button", {
                    key: 0,
                    onClick: ($event) => register(slot),
                    disabled: (slot._count?.registrations ?? 0) >= slot.maxCapacity,
                    class: "btn-primary text-xs px-3 py-1.5"
                  }, " S'inscrire ", 8, _hoisted_22)) : isRegistered(slot.id) ? (openBlock(), createElementBlock("span", {
                    key: 1,
                    class: normalizeClass(registrationStatus(slot.id))
                  }, toDisplayString(getRegistrationStatus(slot.id)), 3)) : createCommentVNode("", true)
                ])
              ]);
            }), 128))
          ])) : (openBlock(), createBlock(_component_EmptyState, {
            key: 1,
            icon: "📅",
            title: "Aucun créneau à venir",
            description: "Pas de créneaux planifiés pour les prochains jours"
          }))
        ]),
        createVNode(_component_AppModal, {
          show: !!unref(selectedSlot),
          title: unref(selectedSlot)?.title ?? "",
          size: "lg",
          onClose: _cache[2] || (_cache[2] = ($event) => selectedSlot.value = null)
        }, {
          footer: withCtx(() => [
            !isRegistered(unref(selectedSlot)?.id ?? 0) && (unref(selectedSlot)?.openForSelfRegistration || unref(isAdminOrResponsable)) ? (openBlock(), createElementBlock("button", {
              key: 0,
              onClick: _cache[0] || (_cache[0] = ($event) => register(unref(selectedSlot))),
              class: "btn-primary"
            }, " S'inscrire ")) : createCommentVNode("", true),
            createBaseVNode("button", {
              onClick: _cache[1] || (_cache[1] = ($event) => selectedSlot.value = null),
              class: "btn-secondary"
            }, "Fermer")
          ]),
          default: withCtx(() => [
            unref(selectedSlot) ? (openBlock(), createElementBlock("div", _hoisted_23, [
              createBaseVNode("div", _hoisted_24, [
                createBaseVNode("div", null, [
                  _cache[6] || (_cache[6] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Début", -1)),
                  createBaseVNode("p", _hoisted_25, toDisplayString(formatDateTime(unref(selectedSlot).startAt)), 1)
                ]),
                createBaseVNode("div", null, [
                  _cache[7] || (_cache[7] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Fin", -1)),
                  createBaseVNode("p", _hoisted_26, toDisplayString(formatDateTime(unref(selectedSlot).endAt)), 1)
                ]),
                unref(selectedSlot).location ? (openBlock(), createElementBlock("div", _hoisted_27, [
                  _cache[8] || (_cache[8] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Lieu", -1)),
                  createBaseVNode("p", _hoisted_28, "📍 " + toDisplayString(unref(selectedSlot).location), 1)
                ])) : createCommentVNode("", true),
                createBaseVNode("div", null, [
                  _cache[9] || (_cache[9] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Capacité", -1)),
                  createBaseVNode("p", _hoisted_29, toDisplayString(unref(selectedSlot)._count?.registrations ?? 0) + "/" + toDisplayString(unref(selectedSlot).maxCapacity), 1)
                ])
              ]),
              unref(selectedSlot).description ? (openBlock(), createElementBlock("div", _hoisted_30, [
                _cache[10] || (_cache[10] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide mb-1" }, "Description", -1)),
                createBaseVNode("p", _hoisted_31, toDisplayString(unref(selectedSlot).description), 1)
              ])) : createCommentVNode("", true),
              unref(selectedSlot).registrations?.length ? (openBlock(), createElementBlock("div", _hoisted_32, [
                createBaseVNode("p", _hoisted_33, "Inscrits (" + toDisplayString(unref(selectedSlot).registrations.length) + ")", 1),
                createBaseVNode("div", _hoisted_34, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(selectedSlot).registrations, (reg) => {
                    return openBlock(), createElementBlock("div", {
                      key: reg.id,
                      class: "flex items-center justify-between text-sm"
                    }, [
                      createBaseVNode("span", null, toDisplayString(reg.user?.prenom) + " " + toDisplayString(reg.user?.nom), 1),
                      createBaseVNode("span", {
                        class: normalizeClass({ inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" }[reg.status] ?? "badge")
                      }, toDisplayString(reg.status), 3)
                    ]);
                  }), 128))
                ])
              ])) : createCommentVNode("", true)
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
