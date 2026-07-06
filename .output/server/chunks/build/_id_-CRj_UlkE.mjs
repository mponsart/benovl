import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { _ as _sfc_main$1 } from './UserBadge-teoYRqGg.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$3 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$4 } from './AppModal-Upxettq2.mjs';
import { defineComponent, ref, reactive, watch, unref, withCtx, openBlock, createBlock, createVNode, withModifiers, withDirectives, vModelText, vModelSelect, Fragment, renderList, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderAttr } from 'vue/server-renderer';
import { a as useRoute } from './server.mjs';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';
import { u as useFetch } from './fetch-D5yiKSYj.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'jose';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';
import './state-DVSaO_PC.mjs';
import '@vue/shared';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const { isAdmin, isAdminOrResponsable } = useAuth();
    const toast = useToast();
    const tabs = [
      { id: "info", label: "\u{1F464} Infos" },
      { id: "lifecycle", label: "\u{1F504} Parcours" },
      { id: "skills", label: "\u{1F3AF} Comp\xE9tences" }
    ];
    const activeTab = ref("info");
    const { data: user, pending, refresh } = useFetch(
      `/api/users/${route.params.id}`,
      "$-JK9dy6V0O"
      /* nuxt-injected */
    );
    const { data: poles } = useFetch(
      "/api/poles",
      "$QibNuMxzih"
      /* nuxt-injected */
    );
    const { data: lifecycleEvents, refresh: refreshLifecycle } = useFetch(
      `/api/users/${route.params.id}/lifecycle-events`,
      { default: () => [] },
      "$-u4P217gK-"
      /* nuxt-injected */
    );
    const { data: skills, refresh: refreshSkills } = useFetch(
      `/api/users/${route.params.id}/skills`,
      { default: () => [] },
      "$8CkbIJdNcl"
      /* nuxt-injected */
    );
    const showEditModal = ref(false);
    const updating = ref(false);
    const inviteUrl = ref("");
    const editForm = reactive({
      prenom: "",
      nom: "",
      email: "",
      telephone: "",
      role: "benevole",
      poleId: null,
      password: "",
      notesInternes: ""
    });
    watch(user, (u) => {
      var _a, _b, _c;
      if (u) {
        editForm.prenom = u.prenom;
        editForm.nom = u.nom;
        editForm.email = u.email;
        editForm.telephone = (_a = u.telephone) != null ? _a : "";
        editForm.role = u.role;
        editForm.poleId = (_b = u.poleId) != null ? _b : null;
        editForm.notesInternes = (_c = u.notesInternes) != null ? _c : "";
      }
    });
    const lifecycleForm = reactive({ toStatus: "actif", reason: "" });
    const changingLifecycle = ref(false);
    const skillForm = reactive({ name: "", level: "intermediaire", category: "", obtainedAt: "" });
    const addingSkill = ref(false);
    const handleUpdate = async () => {
      var _a, _b;
      updating.value = true;
      try {
        const body = { ...editForm };
        if (!body.password) delete body.password;
        await $fetch(`/api/users/${route.params.id}`, { method: "PUT", body });
        toast.success("Profil mis \xE0 jour");
        showEditModal.value = false;
        refresh();
      } catch (e) {
        toast.error((_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur");
      } finally {
        updating.value = false;
      }
    };
    const formatDate = (d) => d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "\u2014";
    const statusBadge = (s) => {
      var _a;
      return (_a = { inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" }[s]) != null ? _a : "badge";
    };
    const lifecycleBadge = (s) => {
      var _a;
      return (_a = { actif: "badge badge-green", pause: "badge badge-yellow", suspendu: "badge badge-red", sorti: "badge badge-gray" }[s]) != null ? _a : "badge";
    };
    const lifecycleLabel = (s) => {
      var _a;
      return (_a = { actif: "Actif", pause: "En pause", suspendu: "Suspendu", sorti: "Sorti" }[s]) != null ? _a : s;
    };
    const skillLevelBadge = (l) => {
      var _a;
      return (_a = { debutant: "badge badge-gray", intermediaire: "badge badge-blue", avance: "badge badge-yellow", expert: "badge badge-green" }[l]) != null ? _a : "badge";
    };
    const skillLevelLabel = (l) => {
      var _a;
      return (_a = { debutant: "D\xE9butant", intermediaire: "Interm\xE9diaire", avance: "Avanc\xE9", expert: "Expert" }[l]) != null ? _a : l;
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_UserBadge = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_LoadingSpinner = _sfc_main$3;
      const _component_AppModal = _sfc_main$4;
      _push(`<!--[-->`);
      if (unref(user)) {
        _push(`<div class="max-w-3xl mx-auto space-y-6"><div class="flex items-center gap-4">`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/rh",
          class: "p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"${_scopeId}></path></svg>`);
            } else {
              return [
                (openBlock(), createBlock("svg", {
                  class: "w-5 h-5",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  stroke: "currentColor"
                }, [
                  createVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M15 19l-7-7 7-7"
                  })
                ]))
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="flex-1"><h1 class="page-title">${ssrInterpolate(unref(user).prenom)} ${ssrInterpolate(unref(user).nom)}</h1><p class="text-sm text-gray-500">${ssrInterpolate(unref(user).email)}</p></div>`);
        if (unref(isAdmin)) {
          _push(`<div class="flex gap-2"><button class="btn-secondary text-sm">\u270F\uFE0F Modifier</button>`);
          if (unref(user).status === "actif") {
            _push(`<button class="btn-danger text-sm">\u{1F6AB} D\xE9sactiver</button>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<button class="btn-secondary text-sm">\u{1F4E7} Invitation</button></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="border-b border-gray-200 dark:border-gray-700"><nav class="flex gap-1 -mb-px"><!--[-->`);
        ssrRenderList(tabs, (tab) => {
          _push(`<button class="${ssrRenderClass([unref(activeTab) === tab.id ? "border-indigo-500 text-indigo-600 dark:text-indigo-400" : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300", "px-4 py-2 text-sm font-medium border-b-2 transition-colors"])}">${ssrInterpolate(tab.label)}</button>`);
        });
        _push(`<!--]--></nav></div>`);
        if (unref(activeTab) === "info") {
          _push(`<!--[--><div class="card p-6"><div class="flex items-start gap-4"><div class="w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold text-xl flex-shrink-0">${ssrInterpolate(unref(user).prenom[0])}${ssrInterpolate(unref(user).nom[0])}</div><div class="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3"><div><p class="text-xs text-gray-400 uppercase tracking-wide">Nom complet</p><p class="text-sm font-medium text-gray-900 dark:text-white">${ssrInterpolate(unref(user).prenom)} ${ssrInterpolate(unref(user).nom)}</p></div><div><p class="text-xs text-gray-400 uppercase tracking-wide">Email</p><p class="text-sm text-gray-700 dark:text-gray-300">${ssrInterpolate(unref(user).email)}</p></div><div><p class="text-xs text-gray-400 uppercase tracking-wide">T\xE9l\xE9phone</p><p class="text-sm text-gray-700 dark:text-gray-300">${ssrInterpolate((_a = unref(user).telephone) != null ? _a : "\u2014")}</p></div><div><p class="text-xs text-gray-400 uppercase tracking-wide">P\xF4le</p><p class="text-sm text-gray-700 dark:text-gray-300">${ssrInterpolate((_c = (_b = unref(user).pole) == null ? void 0 : _b.name) != null ? _c : "\u2014")}</p></div><div><p class="text-xs text-gray-400 uppercase tracking-wide">R\xF4le</p>`);
          _push(ssrRenderComponent(_component_UserBadge, {
            role: unref(user).role
          }, null, _parent));
          _push(`</div><div><p class="text-xs text-gray-400 uppercase tracking-wide">Statut</p>`);
          _push(ssrRenderComponent(_component_UserBadge, {
            status: unref(user).status
          }, null, _parent));
          _push(`</div><div><p class="text-xs text-gray-400 uppercase tracking-wide">Derni\xE8re connexion</p><p class="text-sm text-gray-700 dark:text-gray-300">${ssrInterpolate(unref(user).lastLoginAt ? formatDate(unref(user).lastLoginAt) : "Jamais")}</p></div><div><p class="text-xs text-gray-400 uppercase tracking-wide">Membre depuis</p><p class="text-sm text-gray-700 dark:text-gray-300">${ssrInterpolate(formatDate(unref(user).createdAt))}</p></div></div></div>`);
          if (unref(user).notesInternes) {
            _push(`<div class="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700"><p class="text-xs text-gray-400 uppercase tracking-wide mb-1">Notes internes</p><p class="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">${ssrInterpolate(unref(user).notesInternes)}</p></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="card"><div class="p-5 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">\u{1F4C5} Inscriptions r\xE9centes</h2></div>`);
          if ((_d = unref(user).registrations) == null ? void 0 : _d.length) {
            _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
            ssrRenderList(unref(user).registrations, (reg) => {
              var _a2, _b2, _c2;
              _push(`<div class="flex items-center justify-between px-5 py-3"><div><p class="text-sm font-medium text-gray-900 dark:text-white">${ssrInterpolate((_a2 = reg.slot) == null ? void 0 : _a2.title)}</p><p class="text-xs text-gray-500">${ssrInterpolate(formatDate((_c2 = (_b2 = reg.slot) == null ? void 0 : _b2.startAt) != null ? _c2 : ""))}</p></div><span class="${ssrRenderClass(statusBadge(reg.status))}">${ssrInterpolate(reg.status)}</span></div>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(ssrRenderComponent(_component_EmptyState, {
              icon: "\u{1F4C5}",
              title: "Aucune inscription",
              description: "Pas d'inscription r\xE9cente"
            }, null, _parent));
          }
          _push(`</div>`);
          if (unref(inviteUrl)) {
            _push(`<div class="card p-4 bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800"><p class="text-sm font-medium text-indigo-800 dark:text-indigo-200 mb-2">\u{1F517} Lien d&#39;invitation (valable 48h)</p><div class="flex items-center gap-2"><code class="flex-1 text-xs bg-white dark:bg-gray-800 rounded p-2 break-all">${ssrInterpolate(unref(inviteUrl))}</code><button class="btn-secondary text-xs flex-shrink-0">Copier</button></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (unref(activeTab) === "lifecycle") {
          _push(`<!--[-->`);
          if (unref(isAdminOrResponsable)) {
            _push(`<div class="card p-5 space-y-4"><h2 class="section-title">Changer le statut parcours</h2><div class="flex flex-wrap gap-2"><span class="text-sm text-gray-600 dark:text-gray-400">Statut actuel :</span><span class="${ssrRenderClass([lifecycleBadge(unref(user).lifecycle), "text-sm"])}">${ssrInterpolate(lifecycleLabel(unref(user).lifecycle))}</span></div><form class="flex flex-col sm:flex-row gap-3"><select class="input flex-1"><option value="actif"${ssrIncludeBooleanAttr(Array.isArray(unref(lifecycleForm).toStatus) ? ssrLooseContain(unref(lifecycleForm).toStatus, "actif") : ssrLooseEqual(unref(lifecycleForm).toStatus, "actif")) ? " selected" : ""}>Actif</option><option value="pause"${ssrIncludeBooleanAttr(Array.isArray(unref(lifecycleForm).toStatus) ? ssrLooseContain(unref(lifecycleForm).toStatus, "pause") : ssrLooseEqual(unref(lifecycleForm).toStatus, "pause")) ? " selected" : ""}>En pause</option><option value="suspendu"${ssrIncludeBooleanAttr(Array.isArray(unref(lifecycleForm).toStatus) ? ssrLooseContain(unref(lifecycleForm).toStatus, "suspendu") : ssrLooseEqual(unref(lifecycleForm).toStatus, "suspendu")) ? " selected" : ""}>Suspendu</option><option value="sorti"${ssrIncludeBooleanAttr(Array.isArray(unref(lifecycleForm).toStatus) ? ssrLooseContain(unref(lifecycleForm).toStatus, "sorti") : ssrLooseEqual(unref(lifecycleForm).toStatus, "sorti")) ? " selected" : ""}>Sorti</option></select><input${ssrRenderAttr("value", unref(lifecycleForm).reason)} type="text" class="input flex-1" placeholder="Raison (optionnel)"><button type="submit"${ssrIncludeBooleanAttr(unref(changingLifecycle)) ? " disabled" : ""} class="btn-primary flex-shrink-0">${ssrInterpolate(unref(changingLifecycle) ? "Enregistrement..." : "Changer")}</button></form></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="card overflow-hidden"><div class="p-5 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">\u{1F4DC} Historique du parcours</h2></div>`);
          if ((_e = unref(lifecycleEvents)) == null ? void 0 : _e.length) {
            _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
            ssrRenderList(unref(lifecycleEvents), (ev) => {
              var _a2;
              _push(`<div class="flex items-center justify-between px-5 py-3"><div><p class="text-sm font-medium text-gray-900 dark:text-white"><span class="${ssrRenderClass([lifecycleBadge(ev.fromStatus), "text-xs"])}">${ssrInterpolate(lifecycleLabel(ev.fromStatus))}</span> \u2192 <span class="${ssrRenderClass([lifecycleBadge(ev.toStatus), "text-xs"])}">${ssrInterpolate(lifecycleLabel(ev.toStatus))}</span></p><p class="text-xs text-gray-500 mt-1">${ssrInterpolate((_a2 = ev.reason) != null ? _a2 : "\u2014")}</p></div><div class="text-right text-xs text-gray-400"><p>${ssrInterpolate(ev.changedBy ? `${ev.changedBy.prenom} ${ev.changedBy.nom}` : "\u2014")}</p><p>${ssrInterpolate(formatDate(ev.createdAt))}</p></div></div>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(ssrRenderComponent(_component_EmptyState, {
              icon: "\u{1F4DC}",
              title: "Aucun \xE9v\xE9nement",
              description: "Aucun changement de statut enregistr\xE9"
            }, null, _parent));
          }
          _push(`</div><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        if (unref(activeTab) === "skills") {
          _push(`<!--[-->`);
          if (unref(isAdminOrResponsable)) {
            _push(`<div class="card p-5 space-y-4"><h2 class="section-title">Ajouter une comp\xE9tence</h2><form class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div><label class="label">Nom *</label><input${ssrRenderAttr("value", unref(skillForm).name)} type="text" class="input" required></div><div><label class="label">Niveau *</label><select class="input"><option value="debutant"${ssrIncludeBooleanAttr(Array.isArray(unref(skillForm).level) ? ssrLooseContain(unref(skillForm).level, "debutant") : ssrLooseEqual(unref(skillForm).level, "debutant")) ? " selected" : ""}>D\xE9butant</option><option value="intermediaire"${ssrIncludeBooleanAttr(Array.isArray(unref(skillForm).level) ? ssrLooseContain(unref(skillForm).level, "intermediaire") : ssrLooseEqual(unref(skillForm).level, "intermediaire")) ? " selected" : ""}>Interm\xE9diaire</option><option value="avance"${ssrIncludeBooleanAttr(Array.isArray(unref(skillForm).level) ? ssrLooseContain(unref(skillForm).level, "avance") : ssrLooseEqual(unref(skillForm).level, "avance")) ? " selected" : ""}>Avanc\xE9</option><option value="expert"${ssrIncludeBooleanAttr(Array.isArray(unref(skillForm).level) ? ssrLooseContain(unref(skillForm).level, "expert") : ssrLooseEqual(unref(skillForm).level, "expert")) ? " selected" : ""}>Expert</option></select></div><div><label class="label">Cat\xE9gorie</label><input${ssrRenderAttr("value", unref(skillForm).category)} type="text" class="input" placeholder="Ex: Technique, Communication..."></div><div><label class="label">Date d&#39;obtention</label><input${ssrRenderAttr("value", unref(skillForm).obtainedAt)} type="date" class="input"></div><div class="sm:col-span-2"><button type="submit"${ssrIncludeBooleanAttr(unref(addingSkill)) ? " disabled" : ""} class="btn-primary">${ssrInterpolate(unref(addingSkill) ? "Enregistrement..." : "+ Ajouter")}</button></div></form></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div class="card overflow-hidden"><div class="p-5 border-b border-gray-100 dark:border-gray-700"><h2 class="section-title">\u{1F3AF} Comp\xE9tences</h2></div>`);
          if ((_f = unref(skills)) == null ? void 0 : _f.length) {
            _push(`<div class="divide-y divide-gray-100 dark:divide-gray-700"><!--[-->`);
            ssrRenderList(unref(skills), (sk) => {
              var _a2;
              _push(`<div class="flex items-center justify-between px-5 py-3"><div><p class="text-sm font-medium text-gray-900 dark:text-white">${ssrInterpolate(sk.name)}</p><p class="text-xs text-gray-500">${ssrInterpolate((_a2 = sk.category) != null ? _a2 : "\u2014")}</p></div><div class="text-right"><span class="${ssrRenderClass([skillLevelBadge(sk.level), "text-xs"])}">${ssrInterpolate(skillLevelLabel(sk.level))}</span>`);
              if (sk.obtainedAt) {
                _push(`<p class="text-xs text-gray-400 mt-1">${ssrInterpolate(formatDate(sk.obtainedAt))}</p>`);
              } else {
                _push(`<!---->`);
              }
              _push(`</div></div>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(ssrRenderComponent(_component_EmptyState, {
              icon: "\u{1F3AF}",
              title: "Aucune comp\xE9tence",
              description: "Ajoutez des comp\xE9tences au profil"
            }, null, _parent));
          }
          _push(`</div><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else if (unref(pending)) {
        _push(`<div>`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="text-center py-16 text-gray-500">Utilisateur introuvable</div>`);
      }
      _push(ssrRenderComponent(_component_AppModal, {
        show: unref(showEditModal),
        title: "Modifier le profil",
        size: "lg",
        onClose: ($event) => showEditModal.value = false
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button class="btn-secondary"${_scopeId}>Annuler</button><button${ssrIncludeBooleanAttr(unref(updating)) ? " disabled" : ""} class="btn-primary"${_scopeId}>${ssrInterpolate(unref(updating) ? "Enregistrement..." : "Enregistrer")}</button>`);
          } else {
            return [
              createVNode("button", {
                onClick: ($event) => showEditModal.value = false,
                class: "btn-secondary"
              }, "Annuler", 8, ["onClick"]),
              createVNode("button", {
                onClick: handleUpdate,
                disabled: unref(updating),
                class: "btn-primary"
              }, toDisplayString(unref(updating) ? "Enregistrement..." : "Enregistrer"), 9, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Pr\xE9nom</label><input${ssrRenderAttr("value", unref(editForm).prenom)} type="text" class="input"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Nom</label><input${ssrRenderAttr("value", unref(editForm).nom)} type="text" class="input"${_scopeId}></div></div><div${_scopeId}><label class="label"${_scopeId}>Email</label><input${ssrRenderAttr("value", unref(editForm).email)} type="email" class="input"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>T\xE9l\xE9phone</label><input${ssrRenderAttr("value", unref(editForm).telephone)} type="tel" class="input"${_scopeId}></div><div class="grid grid-cols-2 gap-3"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>R\xF4le</label><select class="input"${_scopeId}><option value="benevole"${ssrIncludeBooleanAttr(Array.isArray(unref(editForm).role) ? ssrLooseContain(unref(editForm).role, "benevole") : ssrLooseEqual(unref(editForm).role, "benevole")) ? " selected" : ""}${_scopeId}>B\xE9n\xE9vole</option><option value="responsable"${ssrIncludeBooleanAttr(Array.isArray(unref(editForm).role) ? ssrLooseContain(unref(editForm).role, "responsable") : ssrLooseEqual(unref(editForm).role, "responsable")) ? " selected" : ""}${_scopeId}>Responsable</option><option value="admin"${ssrIncludeBooleanAttr(Array.isArray(unref(editForm).role) ? ssrLooseContain(unref(editForm).role, "admin") : ssrLooseEqual(unref(editForm).role, "admin")) ? " selected" : ""}${_scopeId}>Admin</option></select></div><div${_scopeId}><label class="label"${_scopeId}>P\xF4le</label><select class="input"${_scopeId}><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(editForm).poleId) ? ssrLooseContain(unref(editForm).poleId, null) : ssrLooseEqual(unref(editForm).poleId, null)) ? " selected" : ""}${_scopeId}>Aucun</option><!--[-->`);
            ssrRenderList(unref(poles), (p) => {
              _push2(`<option${ssrRenderAttr("value", p.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(editForm).poleId) ? ssrLooseContain(unref(editForm).poleId, p.id) : ssrLooseEqual(unref(editForm).poleId, p.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(p.name)}</option>`);
            });
            _push2(`<!--]--></select></div></div><div${_scopeId}><label class="label"${_scopeId}>Nouveau mot de passe (laisser vide pour ne pas changer)</label><input${ssrRenderAttr("value", unref(editForm).password)} type="password" class="input" minlength="8" placeholder="Minimum 8 caract\xE8res"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Notes internes</label><textarea class="input" rows="3"${_scopeId}>${ssrInterpolate(unref(editForm).notesInternes)}</textarea></div></form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(handleUpdate, ["prevent"]),
                class: "space-y-4"
              }, [
                createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Pr\xE9nom"),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(editForm).prenom = $event,
                      type: "text",
                      class: "input"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(editForm).prenom]
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "Nom"),
                    withDirectives(createVNode("input", {
                      "onUpdate:modelValue": ($event) => unref(editForm).nom = $event,
                      type: "text",
                      class: "input"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vModelText, unref(editForm).nom]
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Email"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(editForm).email = $event,
                    type: "email",
                    class: "input"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(editForm).email]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "T\xE9l\xE9phone"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(editForm).telephone = $event,
                    type: "tel",
                    class: "input"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(editForm).telephone]
                  ])
                ]),
                createVNode("div", { class: "grid grid-cols-2 gap-3" }, [
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "R\xF4le"),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(editForm).role = $event,
                      class: "input"
                    }, [
                      createVNode("option", { value: "benevole" }, "B\xE9n\xE9vole"),
                      createVNode("option", { value: "responsable" }, "Responsable"),
                      createVNode("option", { value: "admin" }, "Admin")
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(editForm).role]
                    ])
                  ]),
                  createVNode("div", null, [
                    createVNode("label", { class: "label" }, "P\xF4le"),
                    withDirectives(createVNode("select", {
                      "onUpdate:modelValue": ($event) => unref(editForm).poleId = $event,
                      class: "input"
                    }, [
                      createVNode("option", { value: null }, "Aucun"),
                      (openBlock(true), createBlock(Fragment, null, renderList(unref(poles), (p) => {
                        return openBlock(), createBlock("option", {
                          key: p.id,
                          value: p.id
                        }, toDisplayString(p.name), 9, ["value"]);
                      }), 128))
                    ], 8, ["onUpdate:modelValue"]), [
                      [vModelSelect, unref(editForm).poleId]
                    ])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Nouveau mot de passe (laisser vide pour ne pas changer)"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(editForm).password = $event,
                    type: "password",
                    class: "input",
                    minlength: "8",
                    placeholder: "Minimum 8 caract\xE8res"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(editForm).password]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Notes internes"),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(editForm).notesInternes = $event,
                    class: "input",
                    rows: "3"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(editForm).notesInternes]
                  ])
                ])
              ], 32)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/rh/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_id_-CRj_UlkE.mjs.map
