import { _ as _sfc_main$1 } from './LoadingSpinner-BUAN7sh-.mjs';
import { _ as _sfc_main$2 } from './EmptyState-C9r-D5dm.mjs';
import { _ as _sfc_main$3 } from './AppModal-Upxettq2.mjs';
import { defineComponent, ref, reactive, unref, withCtx, createVNode, withModifiers, openBlock, createBlock, Fragment, renderList, withDirectives, toDisplayString, vModelSelect, vModelText, nextTick, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { u as useAuth } from './useAuth-DGELyDis.mjs';
import { u as useToast } from './useToast-LE8W4Hl1.mjs';
import { u as useFetch } from './fetch-D5yiKSYj.mjs';
import './state-DVSaO_PC.mjs';
import './server.mjs';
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
import '@vue/shared';
import 'perfect-debounce';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const { user: currentUser } = useAuth();
    const toast = useToast();
    const { data: threads, pending: threadsPending, refresh: refreshThreads } = useFetch(
      "/api/messages",
      "$URXHrXL8zz"
      /* nuxt-injected */
    );
    const { data: users } = useFetch(
      "/api/users",
      "$azcPvSbZbG"
      /* nuxt-injected */
    );
    const activeThread = ref(null);
    const threadDetail = ref(null);
    const messagesPending = ref(false);
    const showNewModal = ref(false);
    const newMessage = ref("");
    const sending = ref(false);
    const creatingThread = ref(false);
    const messagesContainer = ref(null);
    const newForm = reactive({
      participantIds: [null],
      subject: "",
      message: ""
    });
    const otherParticipants = (thread) => {
      var _a, _b;
      const others = (_b = (_a = thread.participants) == null ? void 0 : _a.filter((p) => {
        var _a2;
        return p.userId !== ((_a2 = currentUser.value) == null ? void 0 : _a2.id);
      })) != null ? _b : [];
      return others.map((p) => {
        var _a2, _b2;
        return `${(_a2 = p.user) == null ? void 0 : _a2.prenom} ${(_b2 = p.user) == null ? void 0 : _b2.nom}`;
      }).join(", ") || "Conversation";
    };
    const formatDate = (d) => {
      const date = new Date(d);
      const now = /* @__PURE__ */ new Date();
      if (date.toDateString() === now.toDateString()) return date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
      return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
    };
    const formatTime = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const selectThread = async (thread) => {
      var _a, _b;
      activeThread.value = thread;
      messagesPending.value = true;
      try {
        threadDetail.value = await $fetch(`/api/messages/${thread.id}`);
        await nextTick();
        if (messagesContainer.value) messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
        refreshThreads();
      } catch (e) {
        toast.error((_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur");
      } finally {
        messagesPending.value = false;
      }
    };
    const createThread = async () => {
      var _a, _b;
      const validIds = newForm.participantIds.filter(Boolean);
      if (!validIds.length || !newForm.message.trim()) return;
      creatingThread.value = true;
      try {
        const thread = await $fetch("/api/messages", {
          method: "POST",
          body: {
            participantIds: validIds,
            subject: newForm.subject || null,
            message: newForm.message
          }
        });
        toast.success("Conversation cr\xE9\xE9e");
        showNewModal.value = false;
        Object.assign(newForm, { participantIds: [null], subject: "", message: "" });
        await refreshThreads();
        await selectThread(thread);
      } catch (e) {
        toast.error((_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.message) != null ? _b : "Erreur");
      } finally {
        creatingThread.value = false;
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_LoadingSpinner = _sfc_main$1;
      const _component_EmptyState = _sfc_main$2;
      const _component_AppModal = _sfc_main$3;
      _push(`<!--[--><div class="space-y-0"><div class="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700"><h1 class="page-title mb-0">\u{1F4AC} Messages</h1><button class="btn-primary text-sm">\u2709\uFE0F Nouveau message</button></div><div class="flex h-[calc(100vh-220px)] min-h-[400px]"><div class="w-full sm:w-72 lg:w-80 border-r border-gray-100 dark:border-gray-700 overflow-y-auto flex-shrink-0">`);
      if (unref(threadsPending)) {
        _push(`<div class="p-8">`);
        _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
        _push(`</div>`);
      } else if (!((_a = unref(threads)) == null ? void 0 : _a.length)) {
        _push(`<div class="p-4">`);
        _push(ssrRenderComponent(_component_EmptyState, {
          icon: "\u{1F4AC}",
          title: "Aucune conversation",
          description: "D\xE9marrez une nouvelle conversation"
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<div><!--[-->`);
        ssrRenderList(unref(threads), (t) => {
          var _a2, _b2, _c, _d;
          _push(`<div class="${ssrRenderClass([((_a2 = unref(activeThread)) == null ? void 0 : _a2.id) === t.id ? "bg-indigo-50 dark:bg-indigo-900/20" : "", "flex items-start gap-3 p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border-b border-gray-100 dark:border-gray-700"])}"><div class="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 text-sm flex-shrink-0"> \u{1F4AC} </div><div class="flex-1 min-w-0"><div class="flex items-center justify-between gap-2"><p class="text-sm font-semibold text-gray-900 dark:text-white truncate">${ssrInterpolate(t.subject || otherParticipants(t))}</p>`);
          if (t.unreadCount) {
            _push(`<span class="badge badge-blue text-xs flex-shrink-0">${ssrInterpolate(t.unreadCount)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><p class="text-xs text-gray-500 truncate mt-0.5">${ssrInterpolate((_d = (_c = (_b2 = t.messages) == null ? void 0 : _b2[0]) == null ? void 0 : _c.content) != null ? _d : "")}</p><p class="text-xs text-gray-400 mt-0.5">${ssrInterpolate(formatDate(t.updatedAt))}</p></div></div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div><div class="flex-1 flex flex-col overflow-hidden">`);
      if (!unref(activeThread)) {
        _push(`<div class="flex-1 flex items-center justify-center text-gray-500"><div class="text-center"><div class="text-4xl mb-2">\u{1F4AC}</div><p>S\xE9lectionnez une conversation</p></div></div>`);
      } else {
        _push(`<!--[--><div class="p-4 border-b border-gray-100 dark:border-gray-700"><p class="font-semibold text-gray-900 dark:text-white">${ssrInterpolate(unref(activeThread).subject || otherParticipants(unref(activeThread)))}</p></div><div class="flex-1 overflow-y-auto p-4 space-y-3">`);
        if (unref(messagesPending)) {
          _push(`<div class="flex justify-center">`);
          _push(ssrRenderComponent(_component_LoadingSpinner, null, null, _parent));
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--[-->`);
        ssrRenderList((_b = unref(threadDetail)) == null ? void 0 : _b.messages, (msg) => {
          var _a2, _b2, _c, _d, _e, _f;
          _push(`<div class="${ssrRenderClass([msg.senderId === ((_a2 = unref(currentUser)) == null ? void 0 : _a2.id) ? "flex-row-reverse" : "", "flex gap-3"])}"><div class="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-xs font-bold text-indigo-700 dark:text-indigo-400 flex-shrink-0">${ssrInterpolate((_c = (_b2 = msg.sender) == null ? void 0 : _b2.prenom) == null ? void 0 : _c[0])}${ssrInterpolate((_e = (_d = msg.sender) == null ? void 0 : _d.nom) == null ? void 0 : _e[0])}</div><div class="${ssrRenderClass([msg.senderId === ((_f = unref(currentUser)) == null ? void 0 : _f.id) ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white", "max-w-xs lg:max-w-md px-3 py-2 rounded-lg text-sm"])}"><p>${ssrInterpolate(msg.content)}</p><p class="text-xs opacity-60 mt-1">${ssrInterpolate(formatTime(msg.createdAt))}</p></div></div>`);
        });
        _push(`<!--]--></div><form class="p-4 border-t border-gray-100 dark:border-gray-700 flex gap-2"><input${ssrRenderAttr("value", unref(newMessage))} type="text" class="input flex-1" placeholder="\xC9crire un message..."${ssrIncludeBooleanAttr(unref(sending)) ? " disabled" : ""}><button type="submit"${ssrIncludeBooleanAttr(!unref(newMessage).trim() || unref(sending)) ? " disabled" : ""} class="btn-primary flex-shrink-0">${ssrInterpolate(unref(sending) ? "..." : "\u27A4")}</button></form><!--]-->`);
      }
      _push(`</div></div></div>`);
      _push(ssrRenderComponent(_component_AppModal, {
        show: unref(showNewModal),
        title: "Nouveau message",
        onClose: ($event) => showNewModal.value = false
      }, {
        footer: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button class="btn-secondary"${_scopeId}>Annuler</button><button${ssrIncludeBooleanAttr(unref(creatingThread)) ? " disabled" : ""} class="btn-primary"${_scopeId}>${ssrInterpolate(unref(creatingThread) ? "Envoi..." : "Envoyer")}</button>`);
          } else {
            return [
              createVNode("button", {
                onClick: ($event) => showNewModal.value = false,
                class: "btn-secondary"
              }, "Annuler", 8, ["onClick"]),
              createVNode("button", {
                onClick: createThread,
                disabled: unref(creatingThread),
                class: "btn-primary"
              }, toDisplayString(unref(creatingThread) ? "Envoi..." : "Envoyer"), 9, ["disabled"])
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<form class="space-y-4"${_scopeId}><div${_scopeId}><label class="label"${_scopeId}>Destinataire(s)</label><div class="space-y-2"${_scopeId}><!--[-->`);
            ssrRenderList(unref(newForm).participantIds, (uid, i) => {
              _push2(`<div class="flex gap-2"${_scopeId}><select class="input flex-1"${_scopeId}><option${ssrRenderAttr("value", null)}${ssrIncludeBooleanAttr(Array.isArray(unref(newForm).participantIds[i]) ? ssrLooseContain(unref(newForm).participantIds[i], null) : ssrLooseEqual(unref(newForm).participantIds[i], null)) ? " selected" : ""}${_scopeId}>S\xE9lectionner...</option><!--[-->`);
              ssrRenderList(unref(users), (u) => {
                _push2(`<option${ssrRenderAttr("value", u.id)}${ssrIncludeBooleanAttr(Array.isArray(unref(newForm).participantIds[i]) ? ssrLooseContain(unref(newForm).participantIds[i], u.id) : ssrLooseEqual(unref(newForm).participantIds[i], u.id)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(u.prenom)} ${ssrInterpolate(u.nom)}</option>`);
              });
              _push2(`<!--]--></select><button type="button" class="btn-danger text-sm px-2"${_scopeId}>\u2715</button></div>`);
            });
            _push2(`<!--]--><button type="button" class="text-sm text-indigo-600 hover:text-indigo-700"${_scopeId}>+ Ajouter</button></div></div><div${_scopeId}><label class="label"${_scopeId}>Sujet (optionnel)</label><input${ssrRenderAttr("value", unref(newForm).subject)} type="text" class="input"${_scopeId}></div><div${_scopeId}><label class="label"${_scopeId}>Message *</label><textarea class="input" rows="4" required${_scopeId}>${ssrInterpolate(unref(newForm).message)}</textarea></div></form>`);
          } else {
            return [
              createVNode("form", {
                onSubmit: withModifiers(createThread, ["prevent"]),
                class: "space-y-4"
              }, [
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Destinataire(s)"),
                  createVNode("div", { class: "space-y-2" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(unref(newForm).participantIds, (uid, i) => {
                      return openBlock(), createBlock("div", {
                        key: i,
                        class: "flex gap-2"
                      }, [
                        withDirectives(createVNode("select", {
                          "onUpdate:modelValue": ($event) => unref(newForm).participantIds[i] = $event,
                          class: "input flex-1"
                        }, [
                          createVNode("option", { value: null }, "S\xE9lectionner..."),
                          (openBlock(true), createBlock(Fragment, null, renderList(unref(users), (u) => {
                            return openBlock(), createBlock("option", {
                              key: u.id,
                              value: u.id
                            }, toDisplayString(u.prenom) + " " + toDisplayString(u.nom), 9, ["value"]);
                          }), 128))
                        ], 8, ["onUpdate:modelValue"]), [
                          [vModelSelect, unref(newForm).participantIds[i]]
                        ]),
                        createVNode("button", {
                          type: "button",
                          onClick: ($event) => unref(newForm).participantIds.splice(i, 1),
                          class: "btn-danger text-sm px-2"
                        }, "\u2715", 8, ["onClick"])
                      ]);
                    }), 128)),
                    createVNode("button", {
                      type: "button",
                      onClick: ($event) => unref(newForm).participantIds.push(null),
                      class: "text-sm text-indigo-600 hover:text-indigo-700"
                    }, "+ Ajouter", 8, ["onClick"])
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Sujet (optionnel)"),
                  withDirectives(createVNode("input", {
                    "onUpdate:modelValue": ($event) => unref(newForm).subject = $event,
                    type: "text",
                    class: "input"
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(newForm).subject]
                  ])
                ]),
                createVNode("div", null, [
                  createVNode("label", { class: "label" }, "Message *"),
                  withDirectives(createVNode("textarea", {
                    "onUpdate:modelValue": ($event) => unref(newForm).message = $event,
                    class: "input",
                    rows: "4",
                    required: ""
                  }, null, 8, ["onUpdate:modelValue"]), [
                    [vModelText, unref(newForm).message]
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/messages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-Bi1lVdRN.mjs.map
