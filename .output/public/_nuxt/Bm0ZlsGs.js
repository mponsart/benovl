import { e as defineComponent, o as openBlock, c as createElementBlock, a as createBaseVNode, t as toDisplayString, K as renderSlot } from "./Chs3Ki6-.js";
const _hoisted_1 = { class: "flex flex-col items-center justify-center py-16 text-center" };
const _hoisted_2 = { class: "text-5xl mb-4" };
const _hoisted_3 = { class: "text-lg font-semibold text-gray-900 dark:text-white mb-1" };
const _hoisted_4 = { class: "text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-4" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    description: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, toDisplayString(__props.icon), 1),
        createBaseVNode("h3", _hoisted_3, toDisplayString(__props.title), 1),
        createBaseVNode("p", _hoisted_4, toDisplayString(__props.description), 1),
        renderSlot(_ctx.$slots, "default")
      ]);
    };
  }
});
export {
  _sfc_main as _
};
