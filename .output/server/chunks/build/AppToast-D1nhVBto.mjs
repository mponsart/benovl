import { defineComponent, unref, useSSRContext } from 'vue';
import { ssrRenderTeleport, ssrRenderList, ssrRenderClass, ssrInterpolate } from 'vue/server-renderer';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AppToast",
  __ssrInlineRender: true,
  setup(__props) {
    const { toasts } = useToast();
    const toastClass = (type) => {
      var _a;
      return (_a = {
        success: "bg-green-600 text-white",
        error: "bg-red-600 text-white",
        warning: "bg-yellow-500 text-white",
        info: "bg-indigo-600 text-white"
      }[type]) != null ? _a : "bg-gray-700 text-white";
    };
    const toastIcon = (type) => {
      var _a;
      return (_a = { success: "\u2713", error: "\u2715", warning: "\u26A0", info: "\u2139" }[type]) != null ? _a : "\u2139";
    };
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderTeleport(_push, (_push2) => {
        _push2(`<div class="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none"><!--[-->`);
        ssrRenderList(unref(toasts), (toast) => {
          _push2(`<div class="${ssrRenderClass(["pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl shadow-lg max-w-sm text-sm font-medium transition-all", toastClass(toast.type)])}"><span class="text-lg leading-none">${ssrInterpolate(toastIcon(toast.type))}</span><span class="flex-1">${ssrInterpolate(toast.message)}</span><button class="opacity-60 hover:opacity-100 ml-1">\u2715</button></div>`);
        });
        _push2(`<!--]--></div>`);
      }, "body", false, _parent);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppToast.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=AppToast-D1nhVBto.mjs.map
