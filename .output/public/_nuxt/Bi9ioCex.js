import { $ as defineNuxtRouteMiddleware, n as navigateTo } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import "./DGWPawTO.js";
const admin = defineNuxtRouteMiddleware(() => {
  const { isAdmin } = useAuth();
  if (!isAdmin.value) {
    return navigateTo("/dashboard");
  }
});
export {
  admin as default
};
