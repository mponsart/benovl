import { $ as defineNuxtRouteMiddleware, n as navigateTo } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import "./DGWPawTO.js";
const adminOnly = defineNuxtRouteMiddleware(() => {
  const { isAdmin } = useAuth();
  if (!isAdmin.value) {
    return navigateTo("/dashboard");
  }
});
export {
  adminOnly as default
};
