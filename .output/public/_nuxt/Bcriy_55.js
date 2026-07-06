import { _ as _sfc_main$1 } from "./rHPVpo_I.js";
import { u as useDarkMode } from "./CnLEYMxR.js";
import { e as defineComponent, g as onMounted, o as openBlock, c as createElementBlock, K as renderSlot, b as createVNode } from "./Chs3Ki6-.js";
import "./CGJ59mUk.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 flex items-center justify-center p-4" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "auth",
  setup(__props) {
    const { init: initDark } = useDarkMode();
    onMounted(() => initDark());
    return (_ctx, _cache) => {
      const _component_AppToast = _sfc_main$1;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        renderSlot(_ctx.$slots, "default"),
        createVNode(_component_AppToast)
      ]);
    };
  }
});
export {
  _sfc_main as default
};
