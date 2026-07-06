import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { _ as _sfc_main$1 } from "./CbTfZRDn.js";
import { _ as _sfc_main$4 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$3 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$2 } from "./BFC1QlfI.js";
import { e as defineComponent, s as useRoute, y as watch, c as createElementBlock, l as unref, a as createBaseVNode, b as createVNode, w as withCtx, t as toDisplayString, p as createCommentVNode, F as Fragment, z as renderList, A as createBlock, B as normalizeClass, k as withDirectives, C as vModelSelect, v as vModelText, j as withModifiers, r as ref, o as openBlock, d as createTextVNode, q as reactive } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import "./DGWPawTO.js";
const _hoisted_1 = {
  key: 0,
  class: "max-w-3xl mx-auto space-y-6"
};
const _hoisted_2 = { class: "flex items-center gap-4" };
const _hoisted_3 = { class: "flex-1" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "text-sm text-gray-500" };
const _hoisted_6 = {
  key: 0,
  class: "flex gap-2"
};
const _hoisted_7 = { class: "border-b border-gray-200 dark:border-gray-700" };
const _hoisted_8 = { class: "flex gap-1 -mb-px" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = { class: "card p-6" };
const _hoisted_11 = { class: "flex items-start gap-4" };
const _hoisted_12 = { class: "w-16 h-16 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 font-bold text-xl flex-shrink-0" };
const _hoisted_13 = { class: "flex-1 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3" };
const _hoisted_14 = { class: "text-sm font-medium text-gray-900 dark:text-white" };
const _hoisted_15 = { class: "text-sm text-gray-700 dark:text-gray-300" };
const _hoisted_16 = { class: "text-sm text-gray-700 dark:text-gray-300" };
const _hoisted_17 = { class: "text-sm text-gray-700 dark:text-gray-300" };
const _hoisted_18 = { class: "text-sm text-gray-700 dark:text-gray-300" };
const _hoisted_19 = { class: "text-sm text-gray-700 dark:text-gray-300" };
const _hoisted_20 = {
  key: 0,
  class: "mt-4 pt-4 border-t border-gray-100 dark:border-gray-700"
};
const _hoisted_21 = { class: "text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap" };
const _hoisted_22 = { class: "card" };
const _hoisted_23 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_24 = { class: "text-sm font-medium text-gray-900 dark:text-white" };
const _hoisted_25 = { class: "text-xs text-gray-500" };
const _hoisted_26 = {
  key: 0,
  class: "card p-4 bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800"
};
const _hoisted_27 = { class: "flex items-center gap-2" };
const _hoisted_28 = { class: "flex-1 text-xs bg-white dark:bg-gray-800 rounded p-2 break-all" };
const _hoisted_29 = {
  key: 0,
  class: "card p-5 space-y-4"
};
const _hoisted_30 = { class: "flex flex-wrap gap-2" };
const _hoisted_31 = ["disabled"];
const _hoisted_32 = { class: "card overflow-hidden" };
const _hoisted_33 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_34 = { class: "text-sm font-medium text-gray-900 dark:text-white" };
const _hoisted_35 = { class: "text-xs text-gray-500 mt-1" };
const _hoisted_36 = { class: "text-right text-xs text-gray-400" };
const _hoisted_37 = {
  key: 0,
  class: "card p-5 space-y-4"
};
const _hoisted_38 = { class: "sm:col-span-2" };
const _hoisted_39 = ["disabled"];
const _hoisted_40 = { class: "card overflow-hidden" };
const _hoisted_41 = {
  key: 0,
  class: "divide-y divide-gray-100 dark:divide-gray-700"
};
const _hoisted_42 = { class: "text-sm font-medium text-gray-900 dark:text-white" };
const _hoisted_43 = { class: "text-xs text-gray-500" };
const _hoisted_44 = { class: "text-right" };
const _hoisted_45 = {
  key: 0,
  class: "text-xs text-gray-400 mt-1"
};
const _hoisted_46 = { key: 1 };
const _hoisted_47 = {
  key: 2,
  class: "text-center py-16 text-gray-500"
};
const _hoisted_48 = { class: "grid grid-cols-2 gap-3" };
const _hoisted_49 = { class: "grid grid-cols-2 gap-3" };
const _hoisted_50 = ["value"];
const _hoisted_51 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  setup(__props) {
    const route = useRoute();
    const { isAdmin, isAdminOrResponsable } = useAuth();
    const toast = useToast();
    const tabs = [
      { id: "info", label: "👤 Infos" },
      { id: "lifecycle", label: "🔄 Parcours" },
      { id: "skills", label: "🎯 Compétences" }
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
      if (u) {
        editForm.prenom = u.prenom;
        editForm.nom = u.nom;
        editForm.email = u.email;
        editForm.telephone = u.telephone ?? "";
        editForm.role = u.role;
        editForm.poleId = u.poleId ?? null;
        editForm.notesInternes = u.notesInternes ?? "";
      }
    });
    const lifecycleForm = reactive({ toStatus: "actif", reason: "" });
    const changingLifecycle = ref(false);
    const changeLifecycle = async () => {
      changingLifecycle.value = true;
      try {
        await $fetch(`/api/users/${route.params.id}/lifecycle`, {
          method: "POST",
          body: { toStatus: lifecycleForm.toStatus, reason: lifecycleForm.reason || null }
        });
        toast.success("Statut mis à jour");
        lifecycleForm.reason = "";
        refresh();
        refreshLifecycle();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        changingLifecycle.value = false;
      }
    };
    const skillForm = reactive({ name: "", level: "intermediaire", category: "", obtainedAt: "" });
    const addingSkill = ref(false);
    const addSkill = async () => {
      if (!skillForm.name.trim()) return;
      addingSkill.value = true;
      try {
        await $fetch(`/api/users/${route.params.id}/skills`, {
          method: "POST",
          body: { ...skillForm, category: skillForm.category || null, obtainedAt: skillForm.obtainedAt || null }
        });
        toast.success("Compétence ajoutée");
        Object.assign(skillForm, { name: "", level: "intermediaire", category: "", obtainedAt: "" });
        refreshSkills();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        addingSkill.value = false;
      }
    };
    const handleUpdate = async () => {
      updating.value = true;
      try {
        const body = { ...editForm };
        if (!body.password) delete body.password;
        await $fetch(`/api/users/${route.params.id}`, { method: "PUT", body });
        toast.success("Profil mis à jour");
        showEditModal.value = false;
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        updating.value = false;
      }
    };
    const handleDeactivate = async () => {
      if (!confirm("Désactiver ce compte ?")) return;
      try {
        await $fetch(`/api/users/${route.params.id}/deactivate`, { method: "POST" });
        toast.success("Compte désactivé");
        refresh();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const generateInvite = async () => {
      try {
        const data = await $fetch(`/api/users/${route.params.id}/invite`, { method: "POST" });
        inviteUrl.value = data.inviteUrl;
        toast.success("Lien d'invitation généré");
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      }
    };
    const copyInvite = async () => {
      await navigator.clipboard.writeText(inviteUrl.value);
      toast.success("Lien copié !");
    };
    const formatDate = (d) => d ? new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "—";
    const statusBadge = (s) => ({ inscrit: "badge badge-blue", confirme: "badge badge-green", absent: "badge badge-red" })[s] ?? "badge";
    const lifecycleBadge = (s) => ({ actif: "badge badge-green", pause: "badge badge-yellow", suspendu: "badge badge-red", sorti: "badge badge-gray" })[s] ?? "badge";
    const lifecycleLabel = (s) => ({ actif: "Actif", pause: "En pause", suspendu: "Suspendu", sorti: "Sorti" })[s] ?? s;
    const skillLevelBadge = (l) => ({ debutant: "badge badge-gray", intermediaire: "badge badge-blue", avance: "badge badge-yellow", expert: "badge badge-green" })[l] ?? "badge";
    const skillLevelLabel = (l) => ({ debutant: "Débutant", intermediaire: "Intermédiaire", avance: "Avancé", expert: "Expert" })[l] ?? l;
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_UserBadge = _sfc_main$1;
      const _component_EmptyState = _sfc_main$4;
      const _component_LoadingSpinner = _sfc_main$3;
      const _component_AppModal = _sfc_main$2;
      return openBlock(), createElementBlock(Fragment, null, [
        unref(user) ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createBaseVNode("div", _hoisted_2, [
            createVNode(_component_NuxtLink, {
              to: "/rh",
              class: "p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
            }, {
              default: withCtx(() => [..._cache[17] || (_cache[17] = [
                createBaseVNode("svg", {
                  class: "w-5 h-5",
                  fill: "none",
                  viewBox: "0 0 24 24",
                  stroke: "currentColor"
                }, [
                  createBaseVNode("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M15 19l-7-7 7-7"
                  })
                ], -1)
              ])]),
              _: 1
            }),
            createBaseVNode("div", _hoisted_3, [
              createBaseVNode("h1", _hoisted_4, toDisplayString(unref(user).prenom) + " " + toDisplayString(unref(user).nom), 1),
              createBaseVNode("p", _hoisted_5, toDisplayString(unref(user).email), 1)
            ]),
            unref(isAdmin) ? (openBlock(), createElementBlock("div", _hoisted_6, [
              createBaseVNode("button", {
                onClick: _cache[0] || (_cache[0] = ($event) => showEditModal.value = true),
                class: "btn-secondary text-sm"
              }, "✏️ Modifier"),
              unref(user).status === "actif" ? (openBlock(), createElementBlock("button", {
                key: 0,
                onClick: handleDeactivate,
                class: "btn-danger text-sm"
              }, "🚫 Désactiver")) : createCommentVNode("", true),
              createBaseVNode("button", {
                onClick: generateInvite,
                class: "btn-secondary text-sm"
              }, "📧 Invitation")
            ])) : createCommentVNode("", true)
          ]),
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("nav", _hoisted_8, [
              (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (tab) => {
                return createBaseVNode("button", {
                  key: tab.id,
                  onClick: ($event) => activeTab.value = tab.id,
                  class: normalizeClass(["px-4 py-2 text-sm font-medium border-b-2 transition-colors", unref(activeTab) === tab.id ? "border-indigo-500 text-indigo-600 dark:text-indigo-400" : "border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"])
                }, toDisplayString(tab.label), 11, _hoisted_9);
              }), 64))
            ])
          ]),
          unref(activeTab) === "info" ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
            createBaseVNode("div", _hoisted_10, [
              createBaseVNode("div", _hoisted_11, [
                createBaseVNode("div", _hoisted_12, toDisplayString(unref(user).prenom[0]) + toDisplayString(unref(user).nom[0]), 1),
                createBaseVNode("div", _hoisted_13, [
                  createBaseVNode("div", null, [
                    _cache[18] || (_cache[18] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Nom complet", -1)),
                    createBaseVNode("p", _hoisted_14, toDisplayString(unref(user).prenom) + " " + toDisplayString(unref(user).nom), 1)
                  ]),
                  createBaseVNode("div", null, [
                    _cache[19] || (_cache[19] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Email", -1)),
                    createBaseVNode("p", _hoisted_15, toDisplayString(unref(user).email), 1)
                  ]),
                  createBaseVNode("div", null, [
                    _cache[20] || (_cache[20] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Téléphone", -1)),
                    createBaseVNode("p", _hoisted_16, toDisplayString(unref(user).telephone ?? "—"), 1)
                  ]),
                  createBaseVNode("div", null, [
                    _cache[21] || (_cache[21] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Pôle", -1)),
                    createBaseVNode("p", _hoisted_17, toDisplayString(unref(user).pole?.name ?? "—"), 1)
                  ]),
                  createBaseVNode("div", null, [
                    _cache[22] || (_cache[22] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Rôle", -1)),
                    createVNode(_component_UserBadge, {
                      role: unref(user).role
                    }, null, 8, ["role"])
                  ]),
                  createBaseVNode("div", null, [
                    _cache[23] || (_cache[23] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Statut", -1)),
                    createVNode(_component_UserBadge, {
                      status: unref(user).status
                    }, null, 8, ["status"])
                  ]),
                  createBaseVNode("div", null, [
                    _cache[24] || (_cache[24] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Dernière connexion", -1)),
                    createBaseVNode("p", _hoisted_18, toDisplayString(unref(user).lastLoginAt ? formatDate(unref(user).lastLoginAt) : "Jamais"), 1)
                  ]),
                  createBaseVNode("div", null, [
                    _cache[25] || (_cache[25] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide" }, "Membre depuis", -1)),
                    createBaseVNode("p", _hoisted_19, toDisplayString(formatDate(unref(user).createdAt)), 1)
                  ])
                ])
              ]),
              unref(user).notesInternes ? (openBlock(), createElementBlock("div", _hoisted_20, [
                _cache[26] || (_cache[26] = createBaseVNode("p", { class: "text-xs text-gray-400 uppercase tracking-wide mb-1" }, "Notes internes", -1)),
                createBaseVNode("p", _hoisted_21, toDisplayString(unref(user).notesInternes), 1)
              ])) : createCommentVNode("", true)
            ]),
            createBaseVNode("div", _hoisted_22, [
              _cache[27] || (_cache[27] = createBaseVNode("div", { class: "p-5 border-b border-gray-100 dark:border-gray-700" }, [
                createBaseVNode("h2", { class: "section-title" }, "📅 Inscriptions récentes")
              ], -1)),
              unref(user).registrations?.length ? (openBlock(), createElementBlock("div", _hoisted_23, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(user).registrations, (reg) => {
                  return openBlock(), createElementBlock("div", {
                    key: reg.id,
                    class: "flex items-center justify-between px-5 py-3"
                  }, [
                    createBaseVNode("div", null, [
                      createBaseVNode("p", _hoisted_24, toDisplayString(reg.slot?.title), 1),
                      createBaseVNode("p", _hoisted_25, toDisplayString(formatDate(reg.slot?.startAt ?? "")), 1)
                    ]),
                    createBaseVNode("span", {
                      class: normalizeClass(statusBadge(reg.status))
                    }, toDisplayString(reg.status), 3)
                  ]);
                }), 128))
              ])) : (openBlock(), createBlock(_component_EmptyState, {
                key: 1,
                icon: "📅",
                title: "Aucune inscription",
                description: "Pas d'inscription récente"
              }))
            ]),
            unref(inviteUrl) ? (openBlock(), createElementBlock("div", _hoisted_26, [
              _cache[28] || (_cache[28] = createBaseVNode("p", { class: "text-sm font-medium text-indigo-800 dark:text-indigo-200 mb-2" }, "🔗 Lien d'invitation (valable 48h)", -1)),
              createBaseVNode("div", _hoisted_27, [
                createBaseVNode("code", _hoisted_28, toDisplayString(unref(inviteUrl)), 1),
                createBaseVNode("button", {
                  onClick: copyInvite,
                  class: "btn-secondary text-xs flex-shrink-0"
                }, "Copier")
              ])
            ])) : createCommentVNode("", true)
          ], 64)) : createCommentVNode("", true),
          unref(activeTab) === "lifecycle" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
            unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("div", _hoisted_29, [
              _cache[31] || (_cache[31] = createBaseVNode("h2", { class: "section-title" }, "Changer le statut parcours", -1)),
              createBaseVNode("div", _hoisted_30, [
                _cache[29] || (_cache[29] = createBaseVNode("span", { class: "text-sm text-gray-600 dark:text-gray-400" }, "Statut actuel :", -1)),
                createBaseVNode("span", {
                  class: normalizeClass([lifecycleBadge(unref(user).lifecycle), "text-sm"])
                }, toDisplayString(lifecycleLabel(unref(user).lifecycle)), 3)
              ]),
              createBaseVNode("form", {
                onSubmit: withModifiers(changeLifecycle, ["prevent"]),
                class: "flex flex-col sm:flex-row gap-3"
              }, [
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(lifecycleForm).toStatus = $event),
                  class: "input flex-1"
                }, [..._cache[30] || (_cache[30] = [
                  createBaseVNode("option", { value: "actif" }, "Actif", -1),
                  createBaseVNode("option", { value: "pause" }, "En pause", -1),
                  createBaseVNode("option", { value: "suspendu" }, "Suspendu", -1),
                  createBaseVNode("option", { value: "sorti" }, "Sorti", -1)
                ])], 512), [
                  [vModelSelect, unref(lifecycleForm).toStatus]
                ]),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(lifecycleForm).reason = $event),
                  type: "text",
                  class: "input flex-1",
                  placeholder: "Raison (optionnel)"
                }, null, 512), [
                  [vModelText, unref(lifecycleForm).reason]
                ]),
                createBaseVNode("button", {
                  type: "submit",
                  disabled: unref(changingLifecycle),
                  class: "btn-primary flex-shrink-0"
                }, toDisplayString(unref(changingLifecycle) ? "Enregistrement..." : "Changer"), 9, _hoisted_31)
              ], 32)
            ])) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_32, [
              _cache[33] || (_cache[33] = createBaseVNode("div", { class: "p-5 border-b border-gray-100 dark:border-gray-700" }, [
                createBaseVNode("h2", { class: "section-title" }, "📜 Historique du parcours")
              ], -1)),
              unref(lifecycleEvents)?.length ? (openBlock(), createElementBlock("div", _hoisted_33, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(lifecycleEvents), (ev) => {
                  return openBlock(), createElementBlock("div", {
                    key: ev.id,
                    class: "flex items-center justify-between px-5 py-3"
                  }, [
                    createBaseVNode("div", null, [
                      createBaseVNode("p", _hoisted_34, [
                        createBaseVNode("span", {
                          class: normalizeClass([lifecycleBadge(ev.fromStatus), "text-xs"])
                        }, toDisplayString(lifecycleLabel(ev.fromStatus)), 3),
                        _cache[32] || (_cache[32] = createTextVNode(" → ", -1)),
                        createBaseVNode("span", {
                          class: normalizeClass([lifecycleBadge(ev.toStatus), "text-xs"])
                        }, toDisplayString(lifecycleLabel(ev.toStatus)), 3)
                      ]),
                      createBaseVNode("p", _hoisted_35, toDisplayString(ev.reason ?? "—"), 1)
                    ]),
                    createBaseVNode("div", _hoisted_36, [
                      createBaseVNode("p", null, toDisplayString(ev.changedBy ? `${ev.changedBy.prenom} ${ev.changedBy.nom}` : "—"), 1),
                      createBaseVNode("p", null, toDisplayString(formatDate(ev.createdAt)), 1)
                    ])
                  ]);
                }), 128))
              ])) : (openBlock(), createBlock(_component_EmptyState, {
                key: 1,
                icon: "📜",
                title: "Aucun événement",
                description: "Aucun changement de statut enregistré"
              }))
            ])
          ], 64)) : createCommentVNode("", true),
          unref(activeTab) === "skills" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            unref(isAdminOrResponsable) ? (openBlock(), createElementBlock("div", _hoisted_37, [
              _cache[39] || (_cache[39] = createBaseVNode("h2", { class: "section-title" }, "Ajouter une compétence", -1)),
              createBaseVNode("form", {
                onSubmit: withModifiers(addSkill, ["prevent"]),
                class: "grid grid-cols-1 sm:grid-cols-2 gap-3"
              }, [
                createBaseVNode("div", null, [
                  _cache[34] || (_cache[34] = createBaseVNode("label", { class: "label" }, "Nom *", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(skillForm).name = $event),
                    type: "text",
                    class: "input",
                    required: ""
                  }, null, 512), [
                    [vModelText, unref(skillForm).name]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[36] || (_cache[36] = createBaseVNode("label", { class: "label" }, "Niveau *", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(skillForm).level = $event),
                    class: "input"
                  }, [..._cache[35] || (_cache[35] = [
                    createBaseVNode("option", { value: "debutant" }, "Débutant", -1),
                    createBaseVNode("option", { value: "intermediaire" }, "Intermédiaire", -1),
                    createBaseVNode("option", { value: "avance" }, "Avancé", -1),
                    createBaseVNode("option", { value: "expert" }, "Expert", -1)
                  ])], 512), [
                    [vModelSelect, unref(skillForm).level]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[37] || (_cache[37] = createBaseVNode("label", { class: "label" }, "Catégorie", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(skillForm).category = $event),
                    type: "text",
                    class: "input",
                    placeholder: "Ex: Technique, Communication..."
                  }, null, 512), [
                    [vModelText, unref(skillForm).category]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[38] || (_cache[38] = createBaseVNode("label", { class: "label" }, "Date d'obtention", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(skillForm).obtainedAt = $event),
                    type: "date",
                    class: "input"
                  }, null, 512), [
                    [vModelText, unref(skillForm).obtainedAt]
                  ])
                ]),
                createBaseVNode("div", _hoisted_38, [
                  createBaseVNode("button", {
                    type: "submit",
                    disabled: unref(addingSkill),
                    class: "btn-primary"
                  }, toDisplayString(unref(addingSkill) ? "Enregistrement..." : "+ Ajouter"), 9, _hoisted_39)
                ])
              ], 32)
            ])) : createCommentVNode("", true),
            createBaseVNode("div", _hoisted_40, [
              _cache[40] || (_cache[40] = createBaseVNode("div", { class: "p-5 border-b border-gray-100 dark:border-gray-700" }, [
                createBaseVNode("h2", { class: "section-title" }, "🎯 Compétences")
              ], -1)),
              unref(skills)?.length ? (openBlock(), createElementBlock("div", _hoisted_41, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(skills), (sk) => {
                  return openBlock(), createElementBlock("div", {
                    key: sk.id,
                    class: "flex items-center justify-between px-5 py-3"
                  }, [
                    createBaseVNode("div", null, [
                      createBaseVNode("p", _hoisted_42, toDisplayString(sk.name), 1),
                      createBaseVNode("p", _hoisted_43, toDisplayString(sk.category ?? "—"), 1)
                    ]),
                    createBaseVNode("div", _hoisted_44, [
                      createBaseVNode("span", {
                        class: normalizeClass([skillLevelBadge(sk.level), "text-xs"])
                      }, toDisplayString(skillLevelLabel(sk.level)), 3),
                      sk.obtainedAt ? (openBlock(), createElementBlock("p", _hoisted_45, toDisplayString(formatDate(sk.obtainedAt)), 1)) : createCommentVNode("", true)
                    ])
                  ]);
                }), 128))
              ])) : (openBlock(), createBlock(_component_EmptyState, {
                key: 1,
                icon: "🎯",
                title: "Aucune compétence",
                description: "Ajoutez des compétences au profil"
              }))
            ])
          ], 64)) : createCommentVNode("", true)
        ])) : unref(pending) ? (openBlock(), createElementBlock("div", _hoisted_46, [
          createVNode(_component_LoadingSpinner)
        ])) : (openBlock(), createElementBlock("div", _hoisted_47, "Utilisateur introuvable")),
        createVNode(_component_AppModal, {
          show: unref(showEditModal),
          title: "Modifier le profil",
          size: "lg",
          onClose: _cache[16] || (_cache[16] = ($event) => showEditModal.value = false)
        }, {
          footer: withCtx(() => [
            createBaseVNode("button", {
              onClick: _cache[15] || (_cache[15] = ($event) => showEditModal.value = false),
              class: "btn-secondary"
            }, "Annuler"),
            createBaseVNode("button", {
              onClick: handleUpdate,
              disabled: unref(updating),
              class: "btn-primary"
            }, toDisplayString(unref(updating) ? "Enregistrement..." : "Enregistrer"), 9, _hoisted_51)
          ]),
          default: withCtx(() => [
            createBaseVNode("form", {
              onSubmit: withModifiers(handleUpdate, ["prevent"]),
              class: "space-y-4"
            }, [
              createBaseVNode("div", _hoisted_48, [
                createBaseVNode("div", null, [
                  _cache[41] || (_cache[41] = createBaseVNode("label", { class: "label" }, "Prénom", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(editForm).prenom = $event),
                    type: "text",
                    class: "input"
                  }, null, 512), [
                    [vModelText, unref(editForm).prenom]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[42] || (_cache[42] = createBaseVNode("label", { class: "label" }, "Nom", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(editForm).nom = $event),
                    type: "text",
                    class: "input"
                  }, null, 512), [
                    [vModelText, unref(editForm).nom]
                  ])
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[43] || (_cache[43] = createBaseVNode("label", { class: "label" }, "Email", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(editForm).email = $event),
                  type: "email",
                  class: "input"
                }, null, 512), [
                  [vModelText, unref(editForm).email]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[44] || (_cache[44] = createBaseVNode("label", { class: "label" }, "Téléphone", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => unref(editForm).telephone = $event),
                  type: "tel",
                  class: "input"
                }, null, 512), [
                  [vModelText, unref(editForm).telephone]
                ])
              ]),
              createBaseVNode("div", _hoisted_49, [
                createBaseVNode("div", null, [
                  _cache[46] || (_cache[46] = createBaseVNode("label", { class: "label" }, "Rôle", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => unref(editForm).role = $event),
                    class: "input"
                  }, [..._cache[45] || (_cache[45] = [
                    createBaseVNode("option", { value: "benevole" }, "Bénévole", -1),
                    createBaseVNode("option", { value: "responsable" }, "Responsable", -1),
                    createBaseVNode("option", { value: "admin" }, "Admin", -1)
                  ])], 512), [
                    [vModelSelect, unref(editForm).role]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[48] || (_cache[48] = createBaseVNode("label", { class: "label" }, "Pôle", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => unref(editForm).poleId = $event),
                    class: "input"
                  }, [
                    _cache[47] || (_cache[47] = createBaseVNode("option", { value: null }, "Aucun", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(poles), (p) => {
                      return openBlock(), createElementBlock("option", {
                        key: p.id,
                        value: p.id
                      }, toDisplayString(p.name), 9, _hoisted_50);
                    }), 128))
                  ], 512), [
                    [vModelSelect, unref(editForm).poleId]
                  ])
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[49] || (_cache[49] = createBaseVNode("label", { class: "label" }, "Nouveau mot de passe (laisser vide pour ne pas changer)", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => unref(editForm).password = $event),
                  type: "password",
                  class: "input",
                  minlength: "8",
                  placeholder: "Minimum 8 caractères"
                }, null, 512), [
                  [vModelText, unref(editForm).password]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[50] || (_cache[50] = createBaseVNode("label", { class: "label" }, "Notes internes", -1)),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => unref(editForm).notesInternes = $event),
                  class: "input",
                  rows: "3"
                }, null, 512), [
                  [vModelText, unref(editForm).notesInternes]
                ])
              ])
            ], 32)
          ]),
          _: 1
        }, 8, ["show"])
      ], 64);
    };
  }
});
export {
  _sfc_main as default
};
