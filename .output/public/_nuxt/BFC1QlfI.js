import { e as defineComponent, A as createBlock, b as createVNode, w as withCtx, T as Transition, J as Teleport, o as openBlock, c as createElementBlock, a as createBaseVNode, B as normalizeClass, l as unref, t as toDisplayString, K as renderSlot, p as createCommentVNode, x as computed } from "./Chs3Ki6-.js";
const _hoisted_1 = {
  key: 0,
  class: "fixed inset-0 z-50 overflow-y-auto"
};
const _hoisted_2 = { class: "flex min-h-full items-center justify-center p-4" };
const _hoisted_3 = { class: "flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700" };
const _hoisted_4 = { class: "text-lg font-semibold text-gray-900 dark:text-white" };
const _hoisted_5 = { class: "p-6" };
const _hoisted_6 = {
  key: 0,
  class: "flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 dark:border-gray-700"
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "AppModal",
  props: {
    show: { type: Boolean },
    title: {},
    size: {}
  },
  emits: ["close"],
  setup(__props) {
    const props = __props;
    const sizeClass = computed(() => ({ sm: "max-w-sm", md: "max-w-md", lg: "max-w-lg", xl: "max-w-2xl" })[props.size ?? "md"]);
    return (_ctx, _cache) => {
      return openBlock(), createBlock(Teleport, { to: "body" }, [
        createVNode(Transition, {
          "enter-active-class": "transition ease-out duration-200",
          "enter-from-class": "opacity-0",
          "enter-to-class": "opacity-100",
          "leave-active-class": "transition ease-in duration-150",
          "leave-from-class": "opacity-100",
          "leave-to-class": "opacity-0"
        }, {
          default: withCtx(() => [
            __props.show ? (openBlock(), createElementBlock("div", _hoisted_1, [
              createBaseVNode("div", _hoisted_2, [
                createBaseVNode("div", {
                  class: "fixed inset-0 bg-black/50",
                  onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("close"))
                }),
                createVNode(Transition, {
                  "enter-active-class": "transition ease-out duration-200",
                  "enter-from-class": "opacity-0 scale-95",
                  "enter-to-class": "opacity-100 scale-100",
                  "leave-active-class": "transition ease-in duration-150",
                  "leave-from-class": "opacity-100 scale-100",
                  "leave-to-class": "opacity-0 scale-95"
                }, {
                  default: withCtx(() => [
                    __props.show ? (openBlock(), createElementBlock("div", {
                      key: 0,
                      class: normalizeClass(["relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full", unref(sizeClass)])
                    }, [
                      createBaseVNode("div", _hoisted_3, [
                        createBaseVNode("h3", _hoisted_4, toDisplayString(__props.title), 1),
                        createBaseVNode("button", {
                          onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("close")),
                          class: "p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"
                        }, [..._cache[2] || (_cache[2] = [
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
                              d: "M6 18L18 6M6 6l12 12"
                            })
                          ], -1)
                        ])])
                      ]),
                      createBaseVNode("div", _hoisted_5, [
                        renderSlot(_ctx.$slots, "default")
                      ]),
                      _ctx.$slots.footer ? (openBlock(), createElementBlock("div", _hoisted_6, [
                        renderSlot(_ctx.$slots, "footer")
                      ])) : createCommentVNode("", true)
                    ], 2)) : createCommentVNode("", true)
                  ]),
                  _: 3
                })
              ])
            ])) : createCommentVNode("", true)
          ]),
          _: 3
        })
      ]);
    };
  }
});
export {
  _sfc_main as _
};
