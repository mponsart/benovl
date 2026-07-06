import { $ as defineNuxtRouteMiddleware, n as navigateTo } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import "./DGWPawTO.js";
const adminOrResponsable = defineNuxtRouteMiddleware(() => {
  const { isAdminOrResponsable } = useAuth();
  if (!isAdminOrResponsable.value) {
    return navigateTo("/dashboard");
  }
});
export {
  adminOrResponsable as default
};
