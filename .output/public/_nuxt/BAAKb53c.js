import { _ as __nuxt_component_0 } from "./UaY0OKcy.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, k as withDirectives, v as vModelText, l as unref, C as vModelSelect, G as vModelCheckbox, F as Fragment, z as renderList, b as createVNode, w as withCtx, o as openBlock, t as toDisplayString, B as normalizeClass, d as createTextVNode, q as reactive } from "./Chs3Ki6-.js";
import { u as useToast } from "./CGJ59mUk.js";
const _hoisted_1 = { class: "space-y-6" };
const _hoisted_2 = { class: "grid grid-cols-1 md:grid-cols-2 gap-6" };
const _hoisted_3 = { class: "card p-5 space-y-4" };
const _hoisted_4 = { class: "space-y-3" };
const _hoisted_5 = { class: "card p-5 space-y-4" };
const _hoisted_6 = { class: "space-y-3" };
const _hoisted_7 = { class: "flex items-center gap-2" };
const _hoisted_8 = { class: "card p-5 space-y-4" };
const _hoisted_9 = { class: "space-y-3" };
const _hoisted_10 = { class: "grid grid-cols-2 gap-2" };
const _hoisted_11 = { class: "card p-5 space-y-4" };
const _hoisted_12 = { class: "space-y-3" };
const _hoisted_13 = { class: "card p-5 space-y-4" };
const _hoisted_14 = { class: "space-y-3" };
const _hoisted_15 = { class: "card p-5 space-y-4" };
const _hoisted_16 = { class: "space-y-3" };
const _hoisted_17 = { class: "flex items-center gap-2" };
const _hoisted_18 = { class: "card p-5 space-y-4" };
const _hoisted_19 = { class: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" };
const _hoisted_20 = { class: "flex items-center justify-between" };
const _hoisted_21 = { class: "font-medium text-gray-900 dark:text-white text-sm" };
const _hoisted_22 = { class: "text-xs text-gray-500 dark:text-gray-400" };
const _hoisted_23 = { class: "text-xs font-mono text-gray-400" };
const _hoisted_24 = { class: "card p-5 space-y-4" };
const _hoisted_25 = { class: "flex items-center justify-between" };
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  setup(__props) {
    const { success: toastSuccess } = useToast();
    const settings = reactive({
      appName: "BénoVL Intranet",
      contactEmail: "",
      timezone: "Europe/Paris",
      googleClientId: "",
      googleClientSecret: "",
      googleOauthEnabled: false,
      smtpHost: "",
      smtpPort: 587,
      smtpSecurity: "tls",
      smtpUser: "",
      smtpPassword: "",
      smtpFrom: "",
      s3Endpoint: "",
      s3Bucket: "",
      s3AccessKey: "",
      s3SecretKey: "",
      s3Region: "eu-west-1",
      retentionExitDays: 1095,
      retentionAuditDays: 365,
      retentionTimeDays: 730,
      vapidPublicKey: "",
      vapidPrivateKey: "",
      pushEnabled: false
    });
    const jobs = [
      { id: "weekly-reset", name: "Reset hebdo disponibilités", description: "Réinitialise les disponibilités chaque lundi à 00h00", cron: "0 0 * * MON", enabled: true },
      { id: "monthly-points", name: "Génération mensuelle points", description: "Génère les points des membres actifs le 1er du mois", cron: "0 6 1 * *", enabled: true },
      { id: "compliance", name: "Contrôle conformité pointage", description: "Vérifie les anomalies de pointage chaque nuit", cron: "0 2 * * *", enabled: true },
      { id: "reminders", name: "Relances automatiques", description: "Envoie les rappels de tâches en retard chaque matin", cron: "0 8 * * *", enabled: true },
      { id: "rgpd-purge", name: "Purge RGPD", description: "Supprime les données expirées selon les règles de rétention", cron: "0 3 * * SUN", enabled: true },
      { id: "weekly-recap", name: "Récap hebdomadaire", description: "Envoie un récap des activités chaque vendredi soir", cron: "0 18 * * FRI", enabled: false }
    ];
    async function saveSettings() {
      toastSuccess("Paramètres enregistrés (simulation)");
    }
    return (_ctx, _cache) => {
      const _component_NuxtLink = __nuxt_component_0;
      return openBlock(), createElementBlock("div", _hoisted_1, [
        _cache[59] || (_cache[59] = createBaseVNode("h1", { class: "page-title" }, "⚙️ Administration", -1)),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[27] || (_cache[27] = createBaseVNode("h2", { class: "section-title" }, "🏢 Paramètres généraux", -1)),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("div", null, [
                _cache[23] || (_cache[23] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Nom de l'application", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(settings).appName = $event),
                  type: "text",
                  class: "input w-full"
                }, null, 512), [
                  [vModelText, unref(settings).appName]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[24] || (_cache[24] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Email de contact", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(settings).contactEmail = $event),
                  type: "email",
                  class: "input w-full"
                }, null, 512), [
                  [vModelText, unref(settings).contactEmail]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[26] || (_cache[26] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Fuseau horaire", -1)),
                withDirectives(createBaseVNode("select", {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(settings).timezone = $event),
                  class: "input w-full"
                }, [..._cache[25] || (_cache[25] = [
                  createBaseVNode("option", { value: "Europe/Paris" }, "Europe/Paris", -1),
                  createBaseVNode("option", { value: "UTC" }, "UTC", -1)
                ])], 512), [
                  [vModelSelect, unref(settings).timezone]
                ])
              ])
            ]),
            createBaseVNode("button", {
              class: "btn-primary w-full",
              onClick: saveSettings
            }, "Enregistrer")
          ]),
          createBaseVNode("div", _hoisted_5, [
            _cache[31] || (_cache[31] = createBaseVNode("h2", { class: "section-title" }, "🔐 Authentification", -1)),
            createBaseVNode("div", _hoisted_6, [
              createBaseVNode("div", null, [
                _cache[28] || (_cache[28] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Google OAuth Client ID", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(settings).googleClientId = $event),
                  type: "text",
                  class: "input w-full",
                  placeholder: "xxxxx.apps.googleusercontent.com"
                }, null, 512), [
                  [vModelText, unref(settings).googleClientId]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[29] || (_cache[29] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Google OAuth Client Secret", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(settings).googleClientSecret = $event),
                  type: "password",
                  class: "input w-full",
                  placeholder: "••••••••"
                }, null, 512), [
                  [vModelText, unref(settings).googleClientSecret]
                ])
              ]),
              createBaseVNode("div", _hoisted_7, [
                withDirectives(createBaseVNode("input", {
                  id: "googleOauth",
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(settings).googleOauthEnabled = $event),
                  type: "checkbox",
                  class: "rounded"
                }, null, 512), [
                  [vModelCheckbox, unref(settings).googleOauthEnabled]
                ]),
                _cache[30] || (_cache[30] = createBaseVNode("label", {
                  for: "googleOauth",
                  class: "text-sm text-gray-700 dark:text-gray-300"
                }, "Activer OAuth Google", -1))
              ])
            ]),
            createBaseVNode("button", {
              class: "btn-primary w-full",
              onClick: saveSettings
            }, "Enregistrer")
          ]),
          createBaseVNode("div", _hoisted_8, [
            _cache[39] || (_cache[39] = createBaseVNode("h2", { class: "section-title" }, "📧 Configuration email (SMTP)", -1)),
            createBaseVNode("div", _hoisted_9, [
              createBaseVNode("div", null, [
                _cache[32] || (_cache[32] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Serveur SMTP", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(settings).smtpHost = $event),
                  type: "text",
                  class: "input w-full",
                  placeholder: "smtp.example.com"
                }, null, 512), [
                  [vModelText, unref(settings).smtpHost]
                ])
              ]),
              createBaseVNode("div", _hoisted_10, [
                createBaseVNode("div", null, [
                  _cache[33] || (_cache[33] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Port", -1)),
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(settings).smtpPort = $event),
                    type: "number",
                    class: "input w-full",
                    placeholder: "587"
                  }, null, 512), [
                    [
                      vModelText,
                      unref(settings).smtpPort,
                      void 0,
                      { number: true }
                    ]
                  ])
                ]),
                createBaseVNode("div", null, [
                  _cache[35] || (_cache[35] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Sécurité", -1)),
                  withDirectives(createBaseVNode("select", {
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(settings).smtpSecurity = $event),
                    class: "input w-full"
                  }, [..._cache[34] || (_cache[34] = [
                    createBaseVNode("option", { value: "tls" }, "TLS", -1),
                    createBaseVNode("option", { value: "ssl" }, "SSL", -1),
                    createBaseVNode("option", { value: "none" }, "Aucune", -1)
                  ])], 512), [
                    [vModelSelect, unref(settings).smtpSecurity]
                  ])
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[36] || (_cache[36] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Utilisateur SMTP", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(settings).smtpUser = $event),
                  type: "text",
                  class: "input w-full"
                }, null, 512), [
                  [vModelText, unref(settings).smtpUser]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[37] || (_cache[37] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Mot de passe SMTP", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => unref(settings).smtpPassword = $event),
                  type: "password",
                  class: "input w-full",
                  placeholder: "••••••••"
                }, null, 512), [
                  [vModelText, unref(settings).smtpPassword]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[38] || (_cache[38] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Email expéditeur", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => unref(settings).smtpFrom = $event),
                  type: "email",
                  class: "input w-full",
                  placeholder: "noreply@example.com"
                }, null, 512), [
                  [vModelText, unref(settings).smtpFrom]
                ])
              ])
            ]),
            createBaseVNode("button", {
              class: "btn-primary w-full",
              onClick: saveSettings
            }, "Enregistrer")
          ]),
          createBaseVNode("div", _hoisted_11, [
            _cache[45] || (_cache[45] = createBaseVNode("h2", { class: "section-title" }, "🗄️ Stockage fichiers (S3)", -1)),
            createBaseVNode("div", _hoisted_12, [
              createBaseVNode("div", null, [
                _cache[40] || (_cache[40] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Endpoint S3", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => unref(settings).s3Endpoint = $event),
                  type: "text",
                  class: "input w-full",
                  placeholder: "https://s3.amazonaws.com"
                }, null, 512), [
                  [vModelText, unref(settings).s3Endpoint]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[41] || (_cache[41] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Bucket", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => unref(settings).s3Bucket = $event),
                  type: "text",
                  class: "input w-full"
                }, null, 512), [
                  [vModelText, unref(settings).s3Bucket]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[42] || (_cache[42] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Access Key ID", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => unref(settings).s3AccessKey = $event),
                  type: "text",
                  class: "input w-full"
                }, null, 512), [
                  [vModelText, unref(settings).s3AccessKey]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[43] || (_cache[43] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Secret Access Key", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => unref(settings).s3SecretKey = $event),
                  type: "password",
                  class: "input w-full",
                  placeholder: "••••••••"
                }, null, 512), [
                  [vModelText, unref(settings).s3SecretKey]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[44] || (_cache[44] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Région", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => unref(settings).s3Region = $event),
                  type: "text",
                  class: "input w-full",
                  placeholder: "eu-west-1"
                }, null, 512), [
                  [vModelText, unref(settings).s3Region]
                ])
              ])
            ]),
            createBaseVNode("button", {
              class: "btn-primary w-full",
              onClick: saveSettings
            }, "Enregistrer")
          ]),
          createBaseVNode("div", _hoisted_13, [
            _cache[50] || (_cache[50] = createBaseVNode("h2", { class: "section-title" }, "🔏 RGPD & rétention des données", -1)),
            createBaseVNode("div", _hoisted_14, [
              createBaseVNode("div", null, [
                _cache[46] || (_cache[46] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Rétention des membres sortis (jours)", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => unref(settings).retentionExitDays = $event),
                  type: "number",
                  class: "input w-full",
                  placeholder: "1095"
                }, null, 512), [
                  [
                    vModelText,
                    unref(settings).retentionExitDays,
                    void 0,
                    { number: true }
                  ]
                ]),
                _cache[47] || (_cache[47] = createBaseVNode("p", { class: "text-xs text-gray-400 mt-1" }, "Les fiches des membres sortis sont archivées après cette durée (défaut : 3 ans)", -1))
              ]),
              createBaseVNode("div", null, [
                _cache[48] || (_cache[48] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Rétention des journaux d'audit (jours)", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => unref(settings).retentionAuditDays = $event),
                  type: "number",
                  class: "input w-full",
                  placeholder: "365"
                }, null, 512), [
                  [
                    vModelText,
                    unref(settings).retentionAuditDays,
                    void 0,
                    { number: true }
                  ]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[49] || (_cache[49] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "Rétention des logs de pointage (jours)", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => unref(settings).retentionTimeDays = $event),
                  type: "number",
                  class: "input w-full",
                  placeholder: "730"
                }, null, 512), [
                  [
                    vModelText,
                    unref(settings).retentionTimeDays,
                    void 0,
                    { number: true }
                  ]
                ])
              ])
            ]),
            createBaseVNode("button", {
              class: "btn-primary w-full",
              onClick: saveSettings
            }, "Enregistrer")
          ]),
          createBaseVNode("div", _hoisted_15, [
            _cache[54] || (_cache[54] = createBaseVNode("h2", { class: "section-title" }, "🔔 Notifications push (VAPID)", -1)),
            createBaseVNode("div", _hoisted_16, [
              createBaseVNode("div", null, [
                _cache[51] || (_cache[51] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "VAPID Public Key", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[20] || (_cache[20] = ($event) => unref(settings).vapidPublicKey = $event),
                  type: "text",
                  class: "input w-full"
                }, null, 512), [
                  [vModelText, unref(settings).vapidPublicKey]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[52] || (_cache[52] = createBaseVNode("label", { class: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" }, "VAPID Private Key", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => unref(settings).vapidPrivateKey = $event),
                  type: "password",
                  class: "input w-full",
                  placeholder: "••••••••"
                }, null, 512), [
                  [vModelText, unref(settings).vapidPrivateKey]
                ])
              ]),
              createBaseVNode("div", _hoisted_17, [
                withDirectives(createBaseVNode("input", {
                  id: "pushEnabled",
                  "onUpdate:modelValue": _cache[22] || (_cache[22] = ($event) => unref(settings).pushEnabled = $event),
                  type: "checkbox",
                  class: "rounded"
                }, null, 512), [
                  [vModelCheckbox, unref(settings).pushEnabled]
                ]),
                _cache[53] || (_cache[53] = createBaseVNode("label", {
                  for: "pushEnabled",
                  class: "text-sm text-gray-700 dark:text-gray-300"
                }, "Activer les notifications push", -1))
              ])
            ]),
            createBaseVNode("button", {
              class: "btn-primary w-full",
              onClick: saveSettings
            }, "Enregistrer")
          ])
        ]),
        createBaseVNode("div", _hoisted_18, [
          _cache[55] || (_cache[55] = createBaseVNode("h2", { class: "section-title" }, "🤖 Automatisations", -1)),
          createBaseVNode("div", _hoisted_19, [
            (openBlock(), createElementBlock(Fragment, null, renderList(jobs, (job) => {
              return createBaseVNode("div", {
                key: job.id,
                class: "border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-2"
              }, [
                createBaseVNode("div", _hoisted_20, [
                  createBaseVNode("span", _hoisted_21, toDisplayString(job.name), 1),
                  createBaseVNode("span", {
                    class: normalizeClass(job.enabled ? "badge badge-green" : "badge")
                  }, toDisplayString(job.enabled ? "Actif" : "Désactivé"), 3)
                ]),
                createBaseVNode("p", _hoisted_22, toDisplayString(job.description), 1),
                createBaseVNode("p", _hoisted_23, toDisplayString(job.cron), 1)
              ]);
            }), 64))
          ])
        ]),
        createBaseVNode("div", _hoisted_24, [
          createBaseVNode("div", _hoisted_25, [
            _cache[57] || (_cache[57] = createBaseVNode("h2", { class: "section-title" }, "👥 Gestion des utilisateurs", -1)),
            createVNode(_component_NuxtLink, {
              to: "/rh",
              class: "btn-primary text-sm"
            }, {
              default: withCtx(() => [..._cache[56] || (_cache[56] = [
                createTextVNode("Gérer les membres", -1)
              ])]),
              _: 1
            })
          ]),
          _cache[58] || (_cache[58] = createBaseVNode("p", { class: "text-sm text-gray-500 dark:text-gray-400" }, "Utilisez le module Gestion RH pour gérer les comptes, rôles et cycles de vie des membres.", -1))
        ])
      ]);
    };
  }
});
export {
  _sfc_main as default
};
