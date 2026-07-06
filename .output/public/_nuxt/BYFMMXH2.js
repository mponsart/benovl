import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { e as defineComponent, o as openBlock, c as createElementBlock, F as Fragment, a as createBaseVNode, p as createCommentVNode, z as renderList, A as createBlock, w as withCtx, a1 as resolveDynamicComponent, t as toDisplayString, B as normalizeClass, a2 as PageRouteSymbol, l as unref, d as createTextVNode, x as computed, S as getCurrentScope, Q as onScopeDispose, y as watch, s as useRoute, b as createVNode, T as Transition, r as ref, g as onMounted, K as renderSlot } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useDarkMode } from "./CnLEYMxR.js";
import { _ as _sfc_main$3 } from "./rHPVpo_I.js";
import "./DGWPawTO.js";
import "./CGJ59mUk.js";
const _hoisted_1$2 = { class: "flex items-center gap-3 px-4 py-5 border-b border-gray-200 dark:border-gray-700 min-h-[65px]" };
const _hoisted_2$2 = {
  key: 0,
  class: "font-bold text-gray-900 dark:text-white text-lg truncate"
};
const _hoisted_3$1 = { class: "flex-1 px-2 py-4 space-y-1 overflow-y-auto" };
const _hoisted_4$1 = {
  key: 0,
  class: "truncate"
};
const _hoisted_5$1 = { class: "p-3 border-t border-gray-200 dark:border-gray-700" };
const _hoisted_6$1 = {
  key: 0,
  class: "w-5 h-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor"
};
const _hoisted_7$1 = {
  key: 1,
  class: "w-5 h-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor"
};
const _hoisted_8$1 = { class: "flex-1 px-2 py-4 space-y-1 overflow-y-auto" };
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AppSidebar",
  props: {
    isOpen: { type: Boolean },
    mobileOpen: { type: Boolean }
  },
  emits: ["toggle", "closeMobile"],
  setup(__props) {
    const { user } = useAuth();
    const IconHome = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>' };
    const IconUsers = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>' };
    const IconCalendar = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>' };
    const IconBell = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>' };
    const IconDoc = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>' };
    const IconLog = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>' };
    const IconTask = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>' };
    const IconRecruit = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>' };
    const IconClock = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>' };
    const IconStar = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>' };
    const IconMsg = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>' };
    const IconSettings = { template: '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>' };
    const allNavItems = [
      { path: "/dashboard", label: "Tableau de bord", icon: IconHome, roles: ["admin", "responsable", "benevole"] },
      { path: "/rh", label: "Gestion RH", icon: IconUsers, roles: ["admin", "responsable"] },
      { path: "/planning", label: "Planning", icon: IconCalendar, roles: ["admin", "responsable", "benevole"] },
      { path: "/taches", label: "Tâches", icon: IconTask, roles: ["admin", "responsable", "benevole"] },
      { path: "/recrutement", label: "Recrutement", icon: IconRecruit, roles: ["admin", "responsable"] },
      { path: "/pointage", label: "Pointage", icon: IconClock, roles: ["admin", "responsable", "benevole"] },
      { path: "/points", label: "Points", icon: IconStar, roles: ["admin", "responsable", "benevole"] },
      { path: "/messages", label: "Messages", icon: IconMsg, roles: ["admin", "responsable", "benevole"] },
      { path: "/communication", label: "Communication", icon: IconBell, roles: ["admin", "responsable", "benevole"] },
      { path: "/documents", label: "Documents", icon: IconDoc, roles: ["admin", "responsable", "benevole"] },
      { path: "/audit", label: "Audit", icon: IconLog, roles: ["admin"] },
      { path: "/admin", label: "Administration", icon: IconSettings, roles: ["admin"] }
    ];
    const navItems = computed(() => allNavItems.filter((item) => !user.value || item.roles.includes(user.value.role)));
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("aside", {
          class: normalizeClass(["fixed inset-y-0 left-0 z-50 flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 shadow-sm", __props.isOpen ? "w-64" : "w-16", "hidden md:flex"])
        }, [
          createBaseVNode("div", _hoisted_1$2, [
            _cache[3] || (_cache[3] = createBaseVNode("div", { class: "w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0" }, [
              createBaseVNode("span", { class: "text-white font-bold text-sm" }, "B")
            ], -1)),
            __props.isOpen ? (openBlock(), createElementBlock("span", _hoisted_2$2, "BénoVL")) : createCommentVNode("", true)
          ]),
          createBaseVNode("nav", _hoisted_3$1, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(navItems), (item) => {
              return openBlock(), createBlock(_component_NuxtLink, {
                key: item.path,
                to: item.path,
                class: normalizeClass([
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                  (_ctx._.provides[PageRouteSymbol] || _ctx.$route).path.startsWith(item.path) && item.path !== "/dashboard" || (_ctx._.provides[PageRouteSymbol] || _ctx.$route).path === item.path ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                ]),
                title: !__props.isOpen ? item.label : void 0
              }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(item.icon), { class: "w-5 h-5 flex-shrink-0" })),
                  __props.isOpen ? (openBlock(), createElementBlock("span", _hoisted_4$1, toDisplayString(item.label), 1)) : createCommentVNode("", true)
                ]),
                _: 2
              }, 1032, ["to", "class", "title"]);
            }), 128))
          ]),
          createBaseVNode("div", _hoisted_5$1, [
            createBaseVNode("button", {
              onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("toggle")),
              class: "w-full flex items-center justify-center p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            }, [
              __props.isOpen ? (openBlock(), createElementBlock("svg", _hoisted_6$1, [..._cache[4] || (_cache[4] = [
                createBaseVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M11 19l-7-7 7-7m8 14l-7-7 7-7"
                }, null, -1)
              ])])) : (openBlock(), createElementBlock("svg", _hoisted_7$1, [..._cache[5] || (_cache[5] = [
                createBaseVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M13 5l7 7-7 7M5 5l7 7-7 7"
                }, null, -1)
              ])]))
            ])
          ])
        ], 2),
        __props.mobileOpen ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "fixed inset-0 z-40 bg-black/50 md:hidden",
          onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("closeMobile"))
        })) : createCommentVNode("", true),
        createBaseVNode("aside", {
          class: normalizeClass(["fixed inset-y-0 left-0 z-50 w-64 flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 shadow-xl md:hidden transition-transform duration-300", __props.mobileOpen ? "translate-x-0" : "-translate-x-full"])
        }, [
          _cache[6] || (_cache[6] = createBaseVNode("div", { class: "flex items-center gap-3 px-4 py-5 border-b border-gray-200 dark:border-gray-700" }, [
            createBaseVNode("div", { class: "w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center" }, [
              createBaseVNode("span", { class: "text-white font-bold text-sm" }, "B")
            ]),
            createBaseVNode("span", { class: "font-bold text-gray-900 dark:text-white text-lg" }, "BénoVL")
          ], -1)),
          createBaseVNode("nav", _hoisted_8$1, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(navItems), (item) => {
              return openBlock(), createBlock(_component_NuxtLink, {
                key: item.path,
                to: item.path,
                onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("closeMobile")),
                class: normalizeClass([
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                  (_ctx._.provides[PageRouteSymbol] || _ctx.$route).path === item.path || (_ctx._.provides[PageRouteSymbol] || _ctx.$route).path.startsWith(item.path) && item.path !== "/dashboard" ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                ])
              }, {
                default: withCtx(() => [
                  (openBlock(), createBlock(resolveDynamicComponent(item.icon), { class: "w-5 h-5 flex-shrink-0" })),
                  createTextVNode(" " + toDisplayString(item.label), 1)
                ]),
                _: 2
              }, 1032, ["to", "class"]);
            }), 128))
          ])
        ], 2)
      ], 64);
    };
  }
});
function tryOnScopeDispose(fn) {
  if (getCurrentScope()) {
    onScopeDispose(fn);
    return true;
  }
  return false;
}
function toValue(r) {
  return typeof r === "function" ? r() : unref(r);
}
const isClient = typeof window !== "undefined" && typeof document !== "undefined";
typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
const toString = Object.prototype.toString;
const isObject = (val) => toString.call(val) === "[object Object]";
const noop = () => {
};
const isIOS = /* @__PURE__ */ getIsIOS();
function getIsIOS() {
  var _a, _b;
  return isClient && ((_a = window == null ? void 0 : window.navigator) == null ? void 0 : _a.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((_b = window == null ? void 0 : window.navigator) == null ? void 0 : _b.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window == null ? void 0 : window.navigator.userAgent));
}
const defaultWindow = isClient ? window : void 0;
function unrefElement(elRef) {
  var _a;
  const plain = toValue(elRef);
  return (_a = plain == null ? void 0 : plain.$el) != null ? _a : plain;
}
function useEventListener(...args) {
  let target;
  let events2;
  let listeners;
  let options;
  if (typeof args[0] === "string" || Array.isArray(args[0])) {
    [events2, listeners, options] = args;
    target = defaultWindow;
  } else {
    [target, events2, listeners, options] = args;
  }
  if (!target)
    return noop;
  if (!Array.isArray(events2))
    events2 = [events2];
  if (!Array.isArray(listeners))
    listeners = [listeners];
  const cleanups = [];
  const cleanup = () => {
    cleanups.forEach((fn) => fn());
    cleanups.length = 0;
  };
  const register = (el, event, listener, options2) => {
    el.addEventListener(event, listener, options2);
    return () => el.removeEventListener(event, listener, options2);
  };
  const stopWatch = watch(
    () => [unrefElement(target), toValue(options)],
    ([el, options2]) => {
      cleanup();
      if (!el)
        return;
      const optionsClone = isObject(options2) ? { ...options2 } : options2;
      cleanups.push(
        ...events2.flatMap((event) => {
          return listeners.map((listener) => register(el, event, listener, optionsClone));
        })
      );
    },
    { immediate: true, flush: "post" }
  );
  const stop = () => {
    stopWatch();
    cleanup();
  };
  tryOnScopeDispose(stop);
  return stop;
}
let _iOSWorkaround = false;
function onClickOutside(target, handler, options = {}) {
  const { window: window2 = defaultWindow, ignore = [], capture = true, detectIframe = false } = options;
  if (!window2)
    return noop;
  if (isIOS && !_iOSWorkaround) {
    _iOSWorkaround = true;
    Array.from(window2.document.body.children).forEach((el) => el.addEventListener("click", noop));
    window2.document.documentElement.addEventListener("click", noop);
  }
  let shouldListen = true;
  const shouldIgnore = (event) => {
    return toValue(ignore).some((target2) => {
      if (typeof target2 === "string") {
        return Array.from(window2.document.querySelectorAll(target2)).some((el) => el === event.target || event.composedPath().includes(el));
      } else {
        const el = unrefElement(target2);
        return el && (event.target === el || event.composedPath().includes(el));
      }
    });
  };
  function hasMultipleRoots(target2) {
    const vm = toValue(target2);
    return vm && vm.$.subTree.shapeFlag === 16;
  }
  function checkMultipleRoots(target2, event) {
    const vm = toValue(target2);
    const children = vm.$.subTree && vm.$.subTree.children;
    if (children == null || !Array.isArray(children))
      return false;
    return children.some((child) => child.el === event.target || event.composedPath().includes(child.el));
  }
  const listener = (event) => {
    const el = unrefElement(target);
    if (event.target == null)
      return;
    if (!(el instanceof Element) && hasMultipleRoots(target) && checkMultipleRoots(target, event))
      return;
    if (!el || el === event.target || event.composedPath().includes(el))
      return;
    if (event.detail === 0)
      shouldListen = !shouldIgnore(event);
    if (!shouldListen) {
      shouldListen = true;
      return;
    }
    handler(event);
  };
  let isProcessingClick = false;
  const cleanup = [
    useEventListener(window2, "click", (event) => {
      if (!isProcessingClick) {
        isProcessingClick = true;
        setTimeout(() => {
          isProcessingClick = false;
        }, 0);
        listener(event);
      }
    }, { passive: true, capture }),
    useEventListener(window2, "pointerdown", (e) => {
      const el = unrefElement(target);
      shouldListen = !shouldIgnore(e) && !!(el && !e.composedPath().includes(el));
    }, { passive: true }),
    detectIframe && useEventListener(window2, "blur", (event) => {
      setTimeout(() => {
        var _a;
        const el = unrefElement(target);
        if (((_a = window2.document.activeElement) == null ? void 0 : _a.tagName) === "IFRAME" && !(el == null ? void 0 : el.contains(window2.document.activeElement))) {
          handler(event);
        }
      }, 0);
    })
  ].filter(Boolean);
  const stop = () => cleanup.forEach((fn) => fn());
  return stop;
}
const _hoisted_1$1 = { class: "flex items-center justify-between h-16 px-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex-shrink-0" };
const _hoisted_2$1 = { class: "flex items-center gap-3" };
const _hoisted_3 = { class: "text-base font-semibold text-gray-800 dark:text-gray-100 hidden sm:block" };
const _hoisted_4 = { class: "flex items-center gap-2" };
const _hoisted_5 = ["title"];
const _hoisted_6 = {
  key: 0,
  class: "w-5 h-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor"
};
const _hoisted_7 = {
  key: 1,
  class: "w-5 h-5",
  fill: "none",
  viewBox: "0 0 24 24",
  stroke: "currentColor"
};
const _hoisted_8 = { class: "w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0" };
const _hoisted_9 = { class: "hidden sm:block text-left" };
const _hoisted_10 = { class: "text-sm font-medium text-gray-800 dark:text-gray-100 leading-tight" };
const _hoisted_11 = { class: "text-xs text-gray-500 dark:text-gray-400 capitalize" };
const _hoisted_12 = {
  key: 0,
  class: "absolute right-0 top-full mt-1 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50 py-1"
};
const _hoisted_13 = { class: "px-3 py-2 border-b border-gray-100 dark:border-gray-700" };
const _hoisted_14 = { class: "text-sm font-medium text-gray-900 dark:text-white truncate" };
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AppHeader",
  emits: ["toggleMobile"],
  setup(__props) {
    const { user, logout } = useAuth();
    const { isDark, toggle: toggleDark } = useDarkMode();
    const route = useRoute();
    const showUserMenu = ref(false);
    const userMenuRef = ref();
    onClickOutside(userMenuRef, () => {
      showUserMenu.value = false;
    });
    const userInitials = computed(() => {
      if (!user.value) return "?";
      return `${user.value.prenom?.[0] ?? ""}${user.value.nom?.[0] ?? ""}`.toUpperCase();
    });
    const pageTitles = {
      "/dashboard": "Tableau de bord",
      "/rh": "Gestion RH",
      "/planning": "Planning",
      "/planning/creneaux": "Créneaux",
      "/communication": "Communication",
      "/documents": "Documents",
      "/audit": "Journal d'audit"
    };
    const pageTitle = computed(() => {
      const path = route.path;
      for (const [key, val] of Object.entries(pageTitles)) {
        if (path === key || path.startsWith(key + "/")) return val;
      }
      return "BénoVL";
    });
    const roleBadgeClass = computed(() => {
      const classes = { admin: "badge-purple", responsable: "badge-blue", benevole: "badge-green" };
      return `badge ${classes[user.value?.role] ?? "badge-blue"} mt-1`;
    });
    const handleLogout = async () => {
      showUserMenu.value = false;
      await logout();
    };
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("header", _hoisted_1$1, [
        createBaseVNode("div", _hoisted_2$1, [
          createBaseVNode("button", {
            onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("toggleMobile")),
            class: "p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 md:hidden"
          }, [..._cache[3] || (_cache[3] = [
            createBaseVNode("svg", {
              class: "w-5 h-5",
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor"
            }, [
              createBaseVNode("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M4 6h16M4 12h16M4 18h16"
              })
            ], -1)
          ])]),
          createBaseVNode("h1", _hoisted_3, toDisplayString(unref(pageTitle)), 1)
        ]),
        createBaseVNode("div", _hoisted_4, [
          createBaseVNode("button", {
            onClick: _cache[1] || (_cache[1] = //@ts-ignore
            (...args) => unref(toggleDark) && unref(toggleDark)(...args)),
            class: "p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors",
            title: unref(isDark) ? "Mode clair" : "Mode sombre"
          }, [
            unref(isDark) ? (openBlock(), createElementBlock("svg", _hoisted_6, [..._cache[4] || (_cache[4] = [
              createBaseVNode("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
              }, null, -1)
            ])])) : (openBlock(), createElementBlock("svg", _hoisted_7, [..._cache[5] || (_cache[5] = [
              createBaseVNode("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              }, null, -1)
            ])]))
          ], 8, _hoisted_5),
          createBaseVNode("div", {
            class: "relative",
            ref_key: "userMenuRef",
            ref: userMenuRef
          }, [
            createBaseVNode("button", {
              onClick: _cache[2] || (_cache[2] = ($event) => showUserMenu.value = !unref(showUserMenu)),
              class: "flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            }, [
              createBaseVNode("div", _hoisted_8, toDisplayString(unref(userInitials)), 1),
              createBaseVNode("div", _hoisted_9, [
                createBaseVNode("p", _hoisted_10, toDisplayString(unref(user)?.prenom) + " " + toDisplayString(unref(user)?.nom), 1),
                createBaseVNode("p", _hoisted_11, toDisplayString(unref(user)?.role), 1)
              ]),
              _cache[6] || (_cache[6] = createBaseVNode("svg", {
                class: "w-4 h-4 text-gray-400",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor"
              }, [
                createBaseVNode("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M19 9l-7 7-7-7"
                })
              ], -1))
            ]),
            createVNode(Transition, {
              "enter-active-class": "transition ease-out duration-100",
              "enter-from-class": "opacity-0 scale-95",
              "enter-to-class": "opacity-100 scale-100",
              "leave-active-class": "transition ease-in duration-75",
              "leave-from-class": "opacity-100 scale-100",
              "leave-to-class": "opacity-0 scale-95"
            }, {
              default: withCtx(() => [
                unref(showUserMenu) ? (openBlock(), createElementBlock("div", _hoisted_12, [
                  createBaseVNode("div", _hoisted_13, [
                    createBaseVNode("p", _hoisted_14, toDisplayString(unref(user)?.email), 1),
                    createBaseVNode("span", {
                      class: normalizeClass(unref(roleBadgeClass))
                    }, toDisplayString(unref(user)?.role), 3)
                  ]),
                  createBaseVNode("button", {
                    onClick: handleLogout,
                    class: "w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors"
                  }, [..._cache[7] || (_cache[7] = [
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
                        d: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                      })
                    ], -1),
                    createTextVNode(" Déconnexion ", -1)
                  ])])
                ])) : createCommentVNode("", true)
              ]),
              _: 1
            })
          ], 512)
        ])
      ]);
    };
  }
});
const _hoisted_1 = { class: "flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950" };
const _hoisted_2 = { class: "flex-1 overflow-auto p-4 md:p-6" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  setup(__props) {
    const sidebarOpen = ref(true);
    const mobileSidebarOpen = ref(false);
    const { init: initDark } = useDarkMode();
    onMounted(() => initDark());
    return (_ctx, _cache) => {
      const _component_AppSidebar = _sfc_main$2;
      const _component_AppHeader = _sfc_main$1;
      const _component_AppToast = _sfc_main$3;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_component_AppSidebar, {
          "is-open": unref(sidebarOpen),
          "mobile-open": unref(mobileSidebarOpen),
          onToggle: _cache[0] || (_cache[0] = ($event) => sidebarOpen.value = !unref(sidebarOpen)),
          onCloseMobile: _cache[1] || (_cache[1] = ($event) => mobileSidebarOpen.value = false)
        }, null, 8, ["is-open", "mobile-open"]),
        createBaseVNode("div", {
          class: normalizeClass(["flex flex-col flex-1 overflow-hidden transition-all duration-300", unref(sidebarOpen) ? "md:ml-64" : "md:ml-16"])
        }, [
          createVNode(_component_AppHeader, {
            onToggleMobile: _cache[2] || (_cache[2] = ($event) => mobileSidebarOpen.value = true)
          }),
          createBaseVNode("main", _hoisted_2, [
            renderSlot(_ctx.$slots, "default")
          ])
        ], 2),
        createVNode(_component_AppToast)
      ]);
    };
  }
});
export {
  _sfc_main as default
};
