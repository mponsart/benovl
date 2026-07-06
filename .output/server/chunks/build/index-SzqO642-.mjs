import { _ as __nuxt_component_0 } from './nuxt-link-BIrlWfVk.mjs';
import { defineComponent, reactive, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';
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
import './server.mjs';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useToast();
    const settings = reactive({
      appName: "B\xE9noVL Intranet",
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
      { id: "weekly-reset", name: "Reset hebdo disponibilit\xE9s", description: "R\xE9initialise les disponibilit\xE9s chaque lundi \xE0 00h00", cron: "0 0 * * MON", enabled: true },
      { id: "monthly-points", name: "G\xE9n\xE9ration mensuelle points", description: "G\xE9n\xE8re les points des membres actifs le 1er du mois", cron: "0 6 1 * *", enabled: true },
      { id: "compliance", name: "Contr\xF4le conformit\xE9 pointage", description: "V\xE9rifie les anomalies de pointage chaque nuit", cron: "0 2 * * *", enabled: true },
      { id: "reminders", name: "Relances automatiques", description: "Envoie les rappels de t\xE2ches en retard chaque matin", cron: "0 8 * * *", enabled: true },
      { id: "rgpd-purge", name: "Purge RGPD", description: "Supprime les donn\xE9es expir\xE9es selon les r\xE8gles de r\xE9tention", cron: "0 3 * * SUN", enabled: true },
      { id: "weekly-recap", name: "R\xE9cap hebdomadaire", description: "Envoie un r\xE9cap des activit\xE9s chaque vendredi soir", cron: "0 18 * * FRI", enabled: false }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><h1 class="page-title">\u2699\uFE0F Administration</h1><div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="card p-5 space-y-4"><h2 class="section-title">\u{1F3E2} Param\xE8tres g\xE9n\xE9raux</h2><div class="space-y-3"><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nom de l&#39;application</label><input${ssrRenderAttr("value", unref(settings).appName)} type="text" class="input w-full"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email de contact</label><input${ssrRenderAttr("value", unref(settings).contactEmail)} type="email" class="input w-full"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Fuseau horaire</label><select class="input w-full"><option value="Europe/Paris"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).timezone) ? ssrLooseContain(unref(settings).timezone, "Europe/Paris") : ssrLooseEqual(unref(settings).timezone, "Europe/Paris")) ? " selected" : ""}>Europe/Paris</option><option value="UTC"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).timezone) ? ssrLooseContain(unref(settings).timezone, "UTC") : ssrLooseEqual(unref(settings).timezone, "UTC")) ? " selected" : ""}>UTC</option></select></div></div><button class="btn-primary w-full">Enregistrer</button></div><div class="card p-5 space-y-4"><h2 class="section-title">\u{1F510} Authentification</h2><div class="space-y-3"><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Google OAuth Client ID</label><input${ssrRenderAttr("value", unref(settings).googleClientId)} type="text" class="input w-full" placeholder="xxxxx.apps.googleusercontent.com"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Google OAuth Client Secret</label><input${ssrRenderAttr("value", unref(settings).googleClientSecret)} type="password" class="input w-full" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"></div><div class="flex items-center gap-2"><input id="googleOauth"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).googleOauthEnabled) ? ssrLooseContain(unref(settings).googleOauthEnabled, null) : unref(settings).googleOauthEnabled) ? " checked" : ""} type="checkbox" class="rounded"><label for="googleOauth" class="text-sm text-gray-700 dark:text-gray-300">Activer OAuth Google</label></div></div><button class="btn-primary w-full">Enregistrer</button></div><div class="card p-5 space-y-4"><h2 class="section-title">\u{1F4E7} Configuration email (SMTP)</h2><div class="space-y-3"><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Serveur SMTP</label><input${ssrRenderAttr("value", unref(settings).smtpHost)} type="text" class="input w-full" placeholder="smtp.example.com"></div><div class="grid grid-cols-2 gap-2"><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Port</label><input${ssrRenderAttr("value", unref(settings).smtpPort)} type="number" class="input w-full" placeholder="587"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">S\xE9curit\xE9</label><select class="input w-full"><option value="tls"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).smtpSecurity) ? ssrLooseContain(unref(settings).smtpSecurity, "tls") : ssrLooseEqual(unref(settings).smtpSecurity, "tls")) ? " selected" : ""}>TLS</option><option value="ssl"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).smtpSecurity) ? ssrLooseContain(unref(settings).smtpSecurity, "ssl") : ssrLooseEqual(unref(settings).smtpSecurity, "ssl")) ? " selected" : ""}>SSL</option><option value="none"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).smtpSecurity) ? ssrLooseContain(unref(settings).smtpSecurity, "none") : ssrLooseEqual(unref(settings).smtpSecurity, "none")) ? " selected" : ""}>Aucune</option></select></div></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Utilisateur SMTP</label><input${ssrRenderAttr("value", unref(settings).smtpUser)} type="text" class="input w-full"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mot de passe SMTP</label><input${ssrRenderAttr("value", unref(settings).smtpPassword)} type="password" class="input w-full" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email exp\xE9diteur</label><input${ssrRenderAttr("value", unref(settings).smtpFrom)} type="email" class="input w-full" placeholder="noreply@example.com"></div></div><button class="btn-primary w-full">Enregistrer</button></div><div class="card p-5 space-y-4"><h2 class="section-title">\u{1F5C4}\uFE0F Stockage fichiers (S3)</h2><div class="space-y-3"><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Endpoint S3</label><input${ssrRenderAttr("value", unref(settings).s3Endpoint)} type="text" class="input w-full" placeholder="https://s3.amazonaws.com"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bucket</label><input${ssrRenderAttr("value", unref(settings).s3Bucket)} type="text" class="input w-full"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Access Key ID</label><input${ssrRenderAttr("value", unref(settings).s3AccessKey)} type="text" class="input w-full"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Secret Access Key</label><input${ssrRenderAttr("value", unref(settings).s3SecretKey)} type="password" class="input w-full" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">R\xE9gion</label><input${ssrRenderAttr("value", unref(settings).s3Region)} type="text" class="input w-full" placeholder="eu-west-1"></div></div><button class="btn-primary w-full">Enregistrer</button></div><div class="card p-5 space-y-4"><h2 class="section-title">\u{1F50F} RGPD &amp; r\xE9tention des donn\xE9es</h2><div class="space-y-3"><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">R\xE9tention des membres sortis (jours)</label><input${ssrRenderAttr("value", unref(settings).retentionExitDays)} type="number" class="input w-full" placeholder="1095"><p class="text-xs text-gray-400 mt-1">Les fiches des membres sortis sont archiv\xE9es apr\xE8s cette dur\xE9e (d\xE9faut : 3 ans)</p></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">R\xE9tention des journaux d&#39;audit (jours)</label><input${ssrRenderAttr("value", unref(settings).retentionAuditDays)} type="number" class="input w-full" placeholder="365"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">R\xE9tention des logs de pointage (jours)</label><input${ssrRenderAttr("value", unref(settings).retentionTimeDays)} type="number" class="input w-full" placeholder="730"></div></div><button class="btn-primary w-full">Enregistrer</button></div><div class="card p-5 space-y-4"><h2 class="section-title">\u{1F514} Notifications push (VAPID)</h2><div class="space-y-3"><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">VAPID Public Key</label><input${ssrRenderAttr("value", unref(settings).vapidPublicKey)} type="text" class="input w-full"></div><div><label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">VAPID Private Key</label><input${ssrRenderAttr("value", unref(settings).vapidPrivateKey)} type="password" class="input w-full" placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"></div><div class="flex items-center gap-2"><input id="pushEnabled"${ssrIncludeBooleanAttr(Array.isArray(unref(settings).pushEnabled) ? ssrLooseContain(unref(settings).pushEnabled, null) : unref(settings).pushEnabled) ? " checked" : ""} type="checkbox" class="rounded"><label for="pushEnabled" class="text-sm text-gray-700 dark:text-gray-300">Activer les notifications push</label></div></div><button class="btn-primary w-full">Enregistrer</button></div></div><div class="card p-5 space-y-4"><h2 class="section-title">\u{1F916} Automatisations</h2><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"><!--[-->`);
      ssrRenderList(jobs, (job) => {
        _push(`<div class="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-2"><div class="flex items-center justify-between"><span class="font-medium text-gray-900 dark:text-white text-sm">${ssrInterpolate(job.name)}</span><span class="${ssrRenderClass(job.enabled ? "badge badge-green" : "badge")}">${ssrInterpolate(job.enabled ? "Actif" : "D\xE9sactiv\xE9")}</span></div><p class="text-xs text-gray-500 dark:text-gray-400">${ssrInterpolate(job.description)}</p><p class="text-xs font-mono text-gray-400">${ssrInterpolate(job.cron)}</p></div>`);
      });
      _push(`<!--]--></div></div><div class="card p-5 space-y-4"><div class="flex items-center justify-between"><h2 class="section-title">\u{1F465} Gestion des utilisateurs</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/rh",
        class: "btn-primary text-sm"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`G\xE9rer les membres`);
          } else {
            return [
              createTextVNode("G\xE9rer les membres")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><p class="text-sm text-gray-500 dark:text-gray-400">Utilisez le module Gestion RH pour g\xE9rer les comptes, r\xF4les et cycles de vie des membres.</p></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-SzqO642-.mjs.map
