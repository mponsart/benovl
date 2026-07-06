import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UserBadge",
  __ssrInlineRender: true,
  props: {
    role: {},
    status: {}
  },
  setup(__props) {
    const props = __props;
    const badgeClass = computed(() => {
      var _a, _b;
      if (props.role) {
        return (_a = { admin: "badge badge-purple", responsable: "badge badge-blue", benevole: "badge badge-green" }[props.role]) != null ? _a : "badge";
      }
      if (props.status) {
        return (_b = { actif: "badge badge-green", suspendu: "badge badge-red" }[props.status]) != null ? _b : "badge";
      }
      return "badge";
    });
    const label = computed(() => {
      var _a, _b;
      return (_b = (_a = props.role) != null ? _a : props.status) != null ? _b : "";
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({ class: unref(badgeClass) }, _attrs))}>${ssrInterpolate(unref(label))}</span>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/UserBadge.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=UserBadge-teoYRqGg.mjs.map
