import { e as defineComponent, o as openBlock, A as createBlock, a as createBaseVNode, b as createVNode, aj as TransitionGroup, w as withCtx, c as createElementBlock, F as Fragment, z as renderList, l as unref, B as normalizeClass, t as toDisplayString, J as Teleport } from "./Chs3Ki6-.js";
import { u as useToast } from "./CGJ59mUk.js";
const _hoisted_1 = { class: "fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none" };
const _hoisted_2 = { class: "text-lg leading-none" };
const _hoisted_3 = { class: "flex-1" };
const _hoisted_4 = ["onClick"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AppToast",
  setup(__props) {
    const { toasts, remove } = useToast();
    const toastClass = (type) => ({
      success: "bg-green-600 text-white",
      error: "bg-red-600 text-white",
      warning: "bg-yellow-500 text-white",
      info: "bg-indigo-600 text-white"
    })[type] ?? "bg-gray-700 text-white";
    const toastIcon = (type) => ({ success: "✓", error: "✕", warning: "⚠", info: "ℹ" })[type] ?? "ℹ";
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        createBaseVNode("div", _hoisted_1, [
          createVNode(TransitionGroup, { name: "toast" }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(unref(toasts), (toast) => {
                return openBlock(), createElementBlock("div", {
                  key: toast.id,
                  class: normalizeClass(["pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl shadow-lg max-w-sm text-sm font-medium transition-all", toastClass(toast.type)])
                }, [
                  createBaseVNode("span", _hoisted_2, toDisplayString(toastIcon(toast.type)), 1),
                  createBaseVNode("span", _hoisted_3, toDisplayString(toast.message), 1),
                  createBaseVNode("button", {
                    onClick: ($event) => unref(remove)(toast.id),
                    class: "opacity-60 hover:opacity-100 ml-1"
                  }, "✕", 8, _hoisted_4)
                ], 2);
              }), 128))
            ]),
            _: 1
          })
        ])
      ]);
    };
  }
});
export {
  _sfc_main as _
};
