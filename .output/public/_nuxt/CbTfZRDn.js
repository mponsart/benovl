import { e as defineComponent, c as createElementBlock, t as toDisplayString, l as unref, B as normalizeClass, o as openBlock, x as computed } from "./Chs3Ki6-.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "UserBadge",
  props: {
    role: {},
    status: {}
  },
  setup(__props) {
    const props = __props;
    const badgeClass = computed(() => {
      if (props.role) {
        return { admin: "badge badge-purple", responsable: "badge badge-blue", benevole: "badge badge-green" }[props.role] ?? "badge";
      }
      if (props.status) {
        return { actif: "badge badge-green", suspendu: "badge badge-red" }[props.status] ?? "badge";
      }
      return "badge";
    });
    const label = computed(() => props.role ?? props.status ?? "");
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(unref(badgeClass))
      }, toDisplayString(unref(label)), 3);
    };
  }
});
export {
  _sfc_main as _
};
