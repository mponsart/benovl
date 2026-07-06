import { _ as _sfc_main$2 } from "./B5hOSu_Z.js";
import { _ as _sfc_main$3 } from "./Bm0ZlsGs.js";
import { _ as _sfc_main$1 } from "./BFC1QlfI.js";
import { e as defineComponent, c as createElementBlock, a as createBaseVNode, l as unref, b as createVNode, F as Fragment, z as renderList, t as toDisplayString, p as createCommentVNode, j as withModifiers, k as withDirectives, v as vModelText, D as isRef, w as withCtx, r as ref, o as openBlock, B as normalizeClass, C as vModelSelect, q as reactive, H as nextTick } from "./Chs3Ki6-.js";
import { u as useAuth } from "./BVEVGR5F.js";
import { u as useToast } from "./CGJ59mUk.js";
import { u as useFetch } from "./C1gHSp6k.js";
import "./DGWPawTO.js";
const _hoisted_1 = { class: "space-y-0" };
const _hoisted_2 = { class: "flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-700" };
const _hoisted_3 = { class: "flex h-[calc(100vh-220px)] min-h-[400px]" };
const _hoisted_4 = { class: "w-full sm:w-72 lg:w-80 border-r border-gray-100 dark:border-gray-700 overflow-y-auto flex-shrink-0" };
const _hoisted_5 = {
  key: 0,
  class: "p-8"
};
const _hoisted_6 = {
  key: 1,
  class: "p-4"
};
const _hoisted_7 = { key: 2 };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "flex-1 min-w-0" };
const _hoisted_10 = { class: "flex items-center justify-between gap-2" };
const _hoisted_11 = { class: "text-sm font-semibold text-gray-900 dark:text-white truncate" };
const _hoisted_12 = {
  key: 0,
  class: "badge badge-blue text-xs flex-shrink-0"
};
const _hoisted_13 = { class: "text-xs text-gray-500 truncate mt-0.5" };
const _hoisted_14 = { class: "text-xs text-gray-400 mt-0.5" };
const _hoisted_15 = { class: "flex-1 flex flex-col overflow-hidden" };
const _hoisted_16 = {
  key: 0,
  class: "flex-1 flex items-center justify-center text-gray-500"
};
const _hoisted_17 = { class: "p-4 border-b border-gray-100 dark:border-gray-700" };
const _hoisted_18 = { class: "font-semibold text-gray-900 dark:text-white" };
const _hoisted_19 = {
  key: 0,
  class: "flex justify-center"
};
const _hoisted_20 = { class: "w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-xs font-bold text-indigo-700 dark:text-indigo-400 flex-shrink-0" };
const _hoisted_21 = { class: "text-xs opacity-60 mt-1" };
const _hoisted_22 = ["disabled"];
const _hoisted_23 = ["disabled"];
const _hoisted_24 = { class: "space-y-2" };
const _hoisted_25 = ["onUpdate:modelValue"];
const _hoisted_26 = ["value"];
const _hoisted_27 = ["onClick"];
const _hoisted_28 = ["disabled"];
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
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
      const others = thread.participants?.filter((p) => p.userId !== currentUser.value?.id) ?? [];
      return others.map((p) => `${p.user?.prenom} ${p.user?.nom}`).join(", ") || "Conversation";
    };
    const formatDate = (d) => {
      const date = new Date(d);
      const now = /* @__PURE__ */ new Date();
      if (date.toDateString() === now.toDateString()) return date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
      return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
    };
    const formatTime = (d) => new Date(d).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const selectThread = async (thread) => {
      activeThread.value = thread;
      messagesPending.value = true;
      try {
        threadDetail.value = await $fetch(`/api/messages/${thread.id}`);
        await nextTick();
        if (messagesContainer.value) messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
        refreshThreads();
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        messagesPending.value = false;
      }
    };
    const sendMessage = async () => {
      if (!newMessage.value.trim() || !activeThread.value) return;
      sending.value = true;
      try {
        await $fetch(`/api/messages/${activeThread.value.id}`, { method: "POST", body: { content: newMessage.value } });
        newMessage.value = "";
        await selectThread(activeThread.value);
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        sending.value = false;
      }
    };
    const createThread = async () => {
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
        toast.success("Conversation créée");
        showNewModal.value = false;
        Object.assign(newForm, { participantIds: [null], subject: "", message: "" });
        await refreshThreads();
        await selectThread(thread);
      } catch (e) {
        toast.error(e?.data?.message ?? "Erreur");
      } finally {
        creatingThread.value = false;
      }
    };
    return (_ctx, _cache) => {
      const _component_LoadingSpinner = _sfc_main$2;
      const _component_EmptyState = _sfc_main$3;
      const _component_AppModal = _sfc_main$1;
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1, [
          createBaseVNode("div", _hoisted_2, [
            _cache[7] || (_cache[7] = createBaseVNode("h1", { class: "page-title mb-0" }, "💬 Messages", -1)),
            createBaseVNode("button", {
              onClick: _cache[0] || (_cache[0] = ($event) => showNewModal.value = true),
              class: "btn-primary text-sm"
            }, "✉️ Nouveau message")
          ]),
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("div", _hoisted_4, [
              unref(threadsPending) ? (openBlock(), createElementBlock("div", _hoisted_5, [
                createVNode(_component_LoadingSpinner)
              ])) : !unref(threads)?.length ? (openBlock(), createElementBlock("div", _hoisted_6, [
                createVNode(_component_EmptyState, {
                  icon: "💬",
                  title: "Aucune conversation",
                  description: "Démarrez une nouvelle conversation"
                })
              ])) : (openBlock(), createElementBlock("div", _hoisted_7, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(threads), (t) => {
                  return openBlock(), createElementBlock("div", {
                    key: t.id,
                    onClick: ($event) => selectThread(t),
                    class: normalizeClass(["flex items-start gap-3 p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border-b border-gray-100 dark:border-gray-700", unref(activeThread)?.id === t.id ? "bg-indigo-50 dark:bg-indigo-900/20" : ""])
                  }, [
                    _cache[8] || (_cache[8] = createBaseVNode("div", { class: "w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-700 dark:text-indigo-400 text-sm flex-shrink-0" }, " 💬 ", -1)),
                    createBaseVNode("div", _hoisted_9, [
                      createBaseVNode("div", _hoisted_10, [
                        createBaseVNode("p", _hoisted_11, toDisplayString(t.subject || otherParticipants(t)), 1),
                        t.unreadCount ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(t.unreadCount), 1)) : createCommentVNode("", true)
                      ]),
                      createBaseVNode("p", _hoisted_13, toDisplayString(t.messages?.[0]?.content ?? ""), 1),
                      createBaseVNode("p", _hoisted_14, toDisplayString(formatDate(t.updatedAt)), 1)
                    ])
                  ], 10, _hoisted_8);
                }), 128))
              ]))
            ]),
            createBaseVNode("div", _hoisted_15, [
              !unref(activeThread) ? (openBlock(), createElementBlock("div", _hoisted_16, [..._cache[9] || (_cache[9] = [
                createBaseVNode("div", { class: "text-center" }, [
                  createBaseVNode("div", { class: "text-4xl mb-2" }, "💬"),
                  createBaseVNode("p", null, "Sélectionnez une conversation")
                ], -1)
              ])])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createBaseVNode("div", _hoisted_17, [
                  createBaseVNode("p", _hoisted_18, toDisplayString(unref(activeThread).subject || otherParticipants(unref(activeThread))), 1)
                ]),
                createBaseVNode("div", {
                  ref_key: "messagesContainer",
                  ref: messagesContainer,
                  class: "flex-1 overflow-y-auto p-4 space-y-3"
                }, [
                  unref(messagesPending) ? (openBlock(), createElementBlock("div", _hoisted_19, [
                    createVNode(_component_LoadingSpinner)
                  ])) : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(threadDetail)?.messages, (msg) => {
                    return openBlock(), createElementBlock("div", {
                      key: msg.id,
                      class: normalizeClass(["flex gap-3", msg.senderId === unref(currentUser)?.id ? "flex-row-reverse" : ""])
                    }, [
                      createBaseVNode("div", _hoisted_20, toDisplayString(msg.sender?.prenom?.[0]) + toDisplayString(msg.sender?.nom?.[0]), 1),
                      createBaseVNode("div", {
                        class: normalizeClass(["max-w-xs lg:max-w-md px-3 py-2 rounded-lg text-sm", msg.senderId === unref(currentUser)?.id ? "bg-indigo-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"])
                      }, [
                        createBaseVNode("p", null, toDisplayString(msg.content), 1),
                        createBaseVNode("p", _hoisted_21, toDisplayString(formatTime(msg.createdAt)), 1)
                      ], 2)
                    ], 2);
                  }), 128))
                ], 512),
                createBaseVNode("form", {
                  onSubmit: withModifiers(sendMessage, ["prevent"]),
                  class: "p-4 border-t border-gray-100 dark:border-gray-700 flex gap-2"
                }, [
                  withDirectives(createBaseVNode("input", {
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(newMessage) ? newMessage.value = $event : null),
                    type: "text",
                    class: "input flex-1",
                    placeholder: "Écrire un message...",
                    disabled: unref(sending)
                  }, null, 8, _hoisted_22), [
                    [vModelText, unref(newMessage)]
                  ]),
                  createBaseVNode("button", {
                    type: "submit",
                    disabled: !unref(newMessage).trim() || unref(sending),
                    class: "btn-primary flex-shrink-0"
                  }, toDisplayString(unref(sending) ? "..." : "➤"), 9, _hoisted_23)
                ], 32)
              ], 64))
            ])
          ])
        ]),
        createVNode(_component_AppModal, {
          show: unref(showNewModal),
          title: "Nouveau message",
          onClose: _cache[6] || (_cache[6] = ($event) => showNewModal.value = false)
        }, {
          footer: withCtx(() => [
            createBaseVNode("button", {
              onClick: _cache[5] || (_cache[5] = ($event) => showNewModal.value = false),
              class: "btn-secondary"
            }, "Annuler"),
            createBaseVNode("button", {
              onClick: createThread,
              disabled: unref(creatingThread),
              class: "btn-primary"
            }, toDisplayString(unref(creatingThread) ? "Envoi..." : "Envoyer"), 9, _hoisted_28)
          ]),
          default: withCtx(() => [
            createBaseVNode("form", {
              onSubmit: withModifiers(createThread, ["prevent"]),
              class: "space-y-4"
            }, [
              createBaseVNode("div", null, [
                _cache[11] || (_cache[11] = createBaseVNode("label", { class: "label" }, "Destinataire(s)", -1)),
                createBaseVNode("div", _hoisted_24, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(unref(newForm).participantIds, (uid, i) => {
                    return openBlock(), createElementBlock("div", {
                      key: i,
                      class: "flex gap-2"
                    }, [
                      withDirectives(createBaseVNode("select", {
                        "onUpdate:modelValue": ($event) => unref(newForm).participantIds[i] = $event,
                        class: "input flex-1"
                      }, [
                        _cache[10] || (_cache[10] = createBaseVNode("option", { value: null }, "Sélectionner...", -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(users), (u) => {
                          return openBlock(), createElementBlock("option", {
                            key: u.id,
                            value: u.id
                          }, toDisplayString(u.prenom) + " " + toDisplayString(u.nom), 9, _hoisted_26);
                        }), 128))
                      ], 8, _hoisted_25), [
                        [vModelSelect, unref(newForm).participantIds[i]]
                      ]),
                      createBaseVNode("button", {
                        type: "button",
                        onClick: ($event) => unref(newForm).participantIds.splice(i, 1),
                        class: "btn-danger text-sm px-2"
                      }, "✕", 8, _hoisted_27)
                    ]);
                  }), 128)),
                  createBaseVNode("button", {
                    type: "button",
                    onClick: _cache[2] || (_cache[2] = ($event) => unref(newForm).participantIds.push(null)),
                    class: "text-sm text-indigo-600 hover:text-indigo-700"
                  }, "+ Ajouter")
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[12] || (_cache[12] = createBaseVNode("label", { class: "label" }, "Sujet (optionnel)", -1)),
                withDirectives(createBaseVNode("input", {
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(newForm).subject = $event),
                  type: "text",
                  class: "input"
                }, null, 512), [
                  [vModelText, unref(newForm).subject]
                ])
              ]),
              createBaseVNode("div", null, [
                _cache[13] || (_cache[13] = createBaseVNode("label", { class: "label" }, "Message *", -1)),
                withDirectives(createBaseVNode("textarea", {
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(newForm).message = $event),
                  class: "input",
                  rows: "4",
                  required: ""
                }, null, 512), [
                  [vModelText, unref(newForm).message]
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
