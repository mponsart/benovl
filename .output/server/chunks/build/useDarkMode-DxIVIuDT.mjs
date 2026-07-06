import { u as useState } from './state-DVSaO_PC.mjs';

const useDarkMode = () => {
  const isDark = useState("darkMode", () => false);
  const toggle = () => {
    isDark.value = !isDark.value;
  };
  const init = () => {
  };
  return { isDark, toggle, init };
};

export { useDarkMode as u };
//# sourceMappingURL=useDarkMode-DxIVIuDT.mjs.map
