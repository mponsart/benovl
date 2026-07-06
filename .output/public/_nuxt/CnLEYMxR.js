import { u as useState } from "./DGWPawTO.js";
const useDarkMode = () => {
  const isDark = useState("darkMode", () => false);
  const toggle = () => {
    isDark.value = !isDark.value;
    {
      document.documentElement.classList.toggle("dark", isDark.value);
      localStorage.setItem("darkMode", String(isDark.value));
    }
  };
  const init = () => {
    {
      const stored = localStorage.getItem("darkMode");
      isDark.value = stored === "true" || !stored && window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", isDark.value);
    }
  };
  return { isDark, toggle, init };
};
export {
  useDarkMode as u
};
