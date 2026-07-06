import { readonly, ref } from 'vue';

const toasts = ref([]);
let nextId = 0;
const useToast = () => {
  const add = (message, type = "info", duration = 4e3) => {
    const id = nextId++;
    toasts.value.push({ id, message, type, duration });
    if (duration > 0) {
      setTimeout(() => remove(id), duration);
    }
    return id;
  };
  const remove = (id) => {
    const index = toasts.value.findIndex((t) => t.id === id);
    if (index !== -1) toasts.value.splice(index, 1);
  };
  const success = (message) => add(message, "success");
  const error = (message) => add(message, "error");
  const info = (message) => add(message, "info");
  const warning = (message) => add(message, "warning");
  return { toasts: readonly(toasts), add, remove, success, error, info, warning };
};

export { useToast as u };
//# sourceMappingURL=useToast-LE8W4Hl1.mjs.map
