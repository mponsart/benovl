import { e as defineComponent, o as openBlock, c as createElementBlock, a as createBaseVNode, L as normalizeStyle } from "./Chs3Ki6-.js";
const _hoisted_1 = { class: "flex items-center justify-center p-8" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "LoadingSpinner",
  props: {
    size: {}
  },
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", {
          class: "animate-spin rounded-full border-4 border-gray-200 border-t-indigo-600",
          style: normalizeStyle({ width: __props.size + "px", height: __props.size + "px" })
        }, null, 4)
      ]);
    };
  }
});
export {
  _sfc_main as _
};
