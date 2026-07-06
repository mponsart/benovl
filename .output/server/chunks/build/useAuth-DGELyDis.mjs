import { u as useState } from './state-DVSaO_PC.mjs';
import { computed } from 'vue';
import { n as navigateTo } from './server.mjs';

const useAuth = () => {
  const user = useState("auth.user", () => null);
  const loading = useState("auth.loading", () => false);
  const isAuthenticated = computed(() => !!user.value);
  const isAdmin = computed(() => {
    var _a;
    return ((_a = user.value) == null ? void 0 : _a.role) === "admin";
  });
  const isResponsable = computed(() => {
    var _a;
    return ((_a = user.value) == null ? void 0 : _a.role) === "responsable";
  });
  const isAdminOrResponsable = computed(() => {
    var _a, _b;
    return ["admin", "responsable"].includes((_b = (_a = user.value) == null ? void 0 : _a.role) != null ? _b : "");
  });
  const fetchUser = async () => {
    try {
      loading.value = true;
      const data = await $fetch("/api/auth/me");
      user.value = data;
    } catch {
      user.value = null;
    } finally {
      loading.value = false;
    }
  };
  const login = async (email, password) => {
    const data = await $fetch("/api/auth/login", {
      method: "POST",
      body: { email, password }
    });
    user.value = data.user;
    return data;
  };
  const logout = async () => {
    try {
      await $fetch("/api/auth/logout", { method: "POST" });
    } finally {
      user.value = null;
      await navigateTo("/login");
    }
  };
  return {
    user,
    loading,
    isAuthenticated,
    isAdmin,
    isResponsable,
    isAdminOrResponsable,
    fetchUser,
    login,
    logout
  };
};

export { useAuth as u };
//# sourceMappingURL=useAuth-DGELyDis.mjs.map
