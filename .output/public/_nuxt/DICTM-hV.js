import { _ as _sfc_main$1 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$2 } from "./Bm0ZlsGs.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import { e as defineComponent, g as onMounted, I as onUnmounted, c as createElementBlock, a as createBaseVNode, t as toDisplayString, l as unref, b as createVNode, F as Fragment, z as renderList, r as ref, o as openBlock, B as normalizeClass, x as computed } from "./Chs3Ki6-.js";
const setInterval = globalThis.setInterval;
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "card p-6" };
const _hoisted_3 = { class: "flex flex-col sm:flex-row items-center gap-6" };
const _hoisted_4 = { class: "text-center flex-1" };
const _hoisted_5 = { class: "text-4xl font-bold text-gray-900 dark:text-white mb-1" };
const _hoisted_6 = { class: "text-sm text-gray-500" };
const _hoisted_7 = { class: "flex-1 text-center" };
const _hoisted_8 = {
  key: 0,
  class: "space-y-2"
};
const _hoisted_9 = { class: "text-green-600 dark:text-green-400 font-semibold text-lg" };
const _hoisted_10 = { class: "text-sm text-gray-500" };
const _hoisted_11 = ["disabled"];
const _hoisted_12 = {
  key: 1,
  class: "space-y-2"
};
const _hoisted_13 = ["disabled"];
const _hoisted_14 = { class: "card overflow-hidden" };
const _hoisted_15 = {
  key: 0,
  class: "p-8"
};
const _hoisted_16 = { key: 1 };
const _hoisted_17 = {
  key: 2,
  class: "overflow-x-auto"
};
const _hoisted_18 = { class: "w-full text-sm" };
const _hoisted_19 = { class: "divide-y divide-gray-100 dark:divide-gray-700" };
const _hoisted_20 = { class: "px-4 py-3 text-gray-700 dark:text-gray-300" };
const _hoisted_21 = { class: "px-4 py-3 text-gray-700 dark:text-gray-300" };
const _hoisted_22 = { class: "px-4 py-3 text-gray-700 dark:text-gray-300" };
const _hoisted_23 = { class: "px-4 py-3 text-gray-700 dark:text-gray-300" };
const _hoisted_24 = { class: "px-4 py-3" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const toast = useToast();
    const { data: entries, pending, refresh } = useFetch(
      "/api/pointage",
      "$sg_CnGCHez"
      /* nuxt-injected */
    );
    const clocking = ref(false);
    const now = ref(/* @__PURE__ */ new Date());
    let timer;
    onMounted(() => {
      timer = setInterval(() => {
        now.value = /* @__PURE__ */ new Date();
      }, 1e3);
    });
    onUnmounted(() => {
      if (timer) clearInterval(timer);
    });
    const currentTime = computed(() => now.value.toLocaleTimeString("fr-FR"));
    const currentDate = computed(() => now.value.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }));
    const openEntry = computed(() => entries.value?.find((e) => !e.clockOut) ?? null);
    const elapsed = computed(() => {
      if (!openEntry.value) return "";
      const ms = now.value.getTime() - new Date(openEntry.value.clockIn).getTime();
      const h = Math.floor(ms / 36e5);
      const m = Math.floor(ms % 36e5 / 6e4);
      return `${h}h${String(m).padStart(2, "0")}`;
    });
    const statusBadge = (s) => ({ pending: "badge badge-gray", validated: "badge badge-green", anomaly: "badge badge-red" })[s] ?? "badge";
    const statusLabel = (s) => ({ pending: "En attente", validated: "Validé", anomaly: "Anomalie" })[s] ?? s;
    const formatDate = (d) => new Date(d).toLocaleDateString("fr-FR");
    const formatTime = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const duration = (start, end) => {
      const ms = new Date(end).getTime() - new Date(start).getTime();
      const h = Math.floor(ms / 36e5);
      const m = Math.floor(ms % 36e5 / 6e4);
      return `${h}h${String(m).padStart(2, "0")}`;
    };
    const clockIn = async () => {
      clocking.value = true;
      try {
        await $fetch("/api/pointage/clock-in", { method: "POST" });
        toast.success("Pointage d'entrée enregistré");
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        clocking.value = false;
      }
    };
    const clockOut = async () => {
      clocking.value = true;
      try {
        await $fetch("/api/pointage/clock-out", { method: "POST" });
        toast.success("Pointage de sortie enregistré");
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        clocking.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[3] || (_cache[3] = createBaseVNode("div", { class: "flex flex-col sm:flex-row sm:items-center justify-between gap-4" }, [
          createBaseVNode("h1", { class: "page-title" }, "⏱️ Pointage")
        ], -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("div", _hoisted_5, toDisplayString(unref(currentTime)), 1),
              createBaseVNode("div", _hoisted_6, toDisplayString(unref(currentDate)), 1)
            ]),
            createBaseVNode("div", _hoisted_7, [
              unref(openEntry) ? (openBlock(), createElementBlock("div", _hoisted_8, [
                createBaseVNode("div", _hoisted_9, "✅ Pointé depuis " + toDisplayString(formatTime(unref(openEntry).clockIn)), 1),
                createBaseVNode("div", _hoisted_10, "Durée: " + toDisplayString(unref(elapsed)), 1),
                createBaseVNode("button", {
                  onClick: clockOut,
                  disabled: unref(clocking),
                  class: "btn-danger"
                }, toDisplayString(unref(clocking) ? "En cours..." : "⏹ Pointer la sortie"), 9, _hoisted_11)
              ])) : (openBlock(), createElementBlock("div", _hoisted_12, [
                _cache[0] || (_cache[0] = createBaseVNode("div", { class: "text-gray-500 text-lg" }, "⏸ Non pointé", -1)),
                createBaseVNode("button", {
                  onClick: clockIn,
                  disabled: unref(clocking),
                  class: "btn-primary"
                }, toDisplayString(unref(clocking) ? "En cours..." : "▶ Pointer l'entrée"), 9, _hoisted_13)
              ]))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_14, [
          _cache[2] || (_cache[2] = createBaseVNode("div", { class: "p-4 border-b border-gray-100 dark:border-gray-700" }, [
            createBaseVNode("h2", { class: "section-title" }, "Historique récent")
          ], -1)),
          unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_15, [
            createVNode(_component_LoadingSpinner)
          ])) : !unref(entries)?.length ? (openBlock(), createElementBlock("div", _hoisted_16, [
            createVNode(_component_EmptyState, {
              icon: "⏱️",
              title: "Aucun pointage",
              description: "Votre historique de pointage apparaîtra ici"
            })
          ])) : (openBlock(), createElementBlock("div", _hoisted_17, [
            createBaseVNode("table", _hoisted_18, [
              _cache[1] || (_cache[1] = createBaseVNode("thead", { class: "bg-gray-50 dark:bg-gray-800/50" }, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Date"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Entrée"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Sortie"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Durée"),
                  createBaseVNode("th", { class: "text-left px-4 py-3 font-medium text-gray-600 dark:text-gray-400" }, "Statut")
                ])
              ], -1)),
              createBaseVNode("tbody", _hoisted_19, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(entries), (e) => {
                  return openBlock(), createElementBlock("tr", {
                    key: e.id,
                    class: "hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  }, [
                    createBaseVNode("td", _hoisted_20, toDisplayString(formatDate(e.clockIn)), 1),
                    createBaseVNode("td", _hoisted_21, toDisplayString(formatTime(e.clockIn)), 1),
                    createBaseVNode("td", _hoisted_22, toDisplayString(e.clockOut ? formatTime(e.clockOut) : "—"), 1),
                    createBaseVNode("td", _hoisted_23, toDisplayString(e.clockOut ? duration(e.clockIn, e.clockOut) : "—"), 1),
                    createBaseVNode("td", _hoisted_24, [
                      createBaseVNode("span", {
                        class: normalizeClass(statusBadge(e.status))
                      }, toDisplayString(statusLabel(e.status)), 3)
                    ])
                  ]);
                }), 128))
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
