import { $ as defineNuxtRouteMiddleware, a0 as executeAsync, n as navigateTo } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import "./DGWPawTO.js";
const auth = defineNuxtRouteMiddleware(async (to) => {
  let __temp, __restore;
  if (to.path === "/login" || to.path === "/invite" || to.path === "/reset-password") return;
  const { user, fetchUser } = useAuth();
  if (!user.value) {
    [__temp, __restore] = executeAsync(() => fetchUser()), await __temp, __restore();
  }
  if (!user.value) {
    return navigateTo("/login");
  }
});
export {
  auth as default
};
