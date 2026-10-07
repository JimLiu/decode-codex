import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BSt as n,
  Bvt as r,
  Gvt as i,
  ZRt as a,
  ikt as o,
  lkt as s,
  mkt as c,
} from "./app-shared-122c56612a72.js";
import {
  $fn as l,
  Akn as u,
  Ekt as d,
  FEt as f,
  Jfn as p,
  Kfn as m,
  Kkn as h,
  MEt as g,
  SMn as _,
  Wxn as v,
  mAn as y,
  p3t as b,
  p8t as x,
  pAn as S,
  qfn as C,
  sSn as w,
  wMn as T,
  zkn as E,
} from "./app-initial-69cd8dbddec5.js";
function D(
  e,
  {
    connectorId: t,
    conversationId: n,
    includeConnectorSystemHint: r,
    triggerTurnAfterLink: i,
  },
) {
  let a = e.get(u, n),
    o = e.get(E, n),
    s = e.get(h, n);
  if (a == null || o == null || s == null || t.trim().length === 0) return null;
  let c = s[o]?.message?.metadata?.model_slug,
    l = j(s, o);
  return typeof l?.id != `string` || l.id.length === 0
    ? null
    : {
        kind: `chatgpt-pca-beacon`,
        serverConversationId: a,
        capturedLeafId: o,
        capturedPromptId: l.id,
        capturedModel: typeof c == `string` && c.trim().length > 0 ? c : void 0,
        connectorId: t,
        includeConnectorSystemHintAfterLink: r,
        triggerTurnAfterLink: i,
      };
}
async function O(e, t) {
  if (!t.triggerTurnAfterLink) return !1;
  let r = await k(e, t.connectorId);
  if (r !== `active`)
    return (
      F(e, {
        connectorId: t.connectorId,
        outcome:
          r === `lookup_failed`
            ? `link_lookup_failed`
            : `no_active_link_after_poll`,
      }),
      !1
    );
  N(e, t.connectorId);
  let i = await A(e, t.serverConversationId);
  if (i == null)
    return (
      F(e, { connectorId: t.connectorId, outcome: `leaf_changed_other` }),
      !1
    );
  if (i.currentLeafId !== t.capturedLeafId)
    return (
      F(e, {
        connectorId: t.connectorId,
        outcome: M({
          capturedLeafId: t.capturedLeafId,
          currentLeafId: i.currentLeafId,
          mapping: i.mapping,
        }),
      }),
      !1
    );
  let a = j(i.mapping, t.capturedLeafId);
  if (a?.id !== t.capturedPromptId)
    return (
      F(e, { connectorId: t.connectorId, outcome: `leaf_changed_other` }),
      !1
    );
  let o = { ...a.metadata };
  (delete o.system_hint_suggestions, delete o.system_hints);
  let s = t.includeConnectorSystemHintAfterLink
      ? [`connector:${t.connectorId}`]
      : [],
    c = n(a),
    l = d({
      messageMetadata: { ...o, is_visually_hidden_from_conversation: !0 },
      prompt: c,
      systemHints: s,
    });
  l.message.content = a.content;
  try {
    let n = f(e, {
      conversationId: t.serverConversationId,
      model: t.capturedModel,
      parentMessageId: t.capturedPromptId,
      prompt: c,
      systemHints: s,
      userCompletionMessages: l,
    });
    return (
      P(e, {
        connectorId: t.connectorId,
        conversationId: t.serverConversationId,
        messageId: t.capturedPromptId,
      }),
      n
        .then(() => {
          F(e, {
            connectorId: t.connectorId,
            outcome: `followup_request_completed`,
          });
        })
        .catch(() => {
          F(e, {
            connectorId: t.connectorId,
            outcome: `followup_request_failed`,
          });
        }),
      !0
    );
  } catch {
    return (
      F(e, { connectorId: t.connectorId, outcome: `followup_request_failed` }),
      !1
    );
  }
}
async function k(e, t) {
  let n = _({ accountId: e.get(o), userId: e.get(s) }),
    r = !1,
    i = !1;
  for (let a of R) {
    a > 0 && (await I(a));
    try {
      let r = await e.queryClient.fetchQuery({ ...n, staleTime: 0 });
      if (
        ((i = !0),
        r.some((e) => e.connector_id === t && e.auth_status === `ACTIVE`))
      )
        return `active`;
    } catch {
      r = !0;
    }
  }
  return r && !i ? `lookup_failed` : `not_active`;
}
async function A(e, t) {
  let n = e.get(E, t),
    i = e.get(h, t);
  if (n == null || i == null) {
    try {
      let n = await r.safeGet(`/conversation/{conversation_id}`, {
        parameters: { path: { conversation_id: t } },
        signal: void 0,
      });
      w(e, n);
    } catch {
      return null;
    }
    ((n = e.get(E, t)), (i = e.get(h, t)));
  }
  return n == null || i == null ? null : { currentLeafId: n, mapping: i };
}
function j(e, t) {
  let n = new Set(),
    r = t;
  for (; r != null && !n.has(r); ) {
    n.add(r);
    let t = e[r];
    if (t?.message != null && y(t.message)) return t.message;
    r = t?.parent ?? null;
  }
  return null;
}
function M({ capturedLeafId: e, currentLeafId: t, mapping: n }) {
  if (n[t] == null || n[e] == null) return `leaf_changed_other`;
  let r = new Set(),
    i = !1,
    a = t;
  for (; a != null && !r.has(a); ) {
    if (a === e)
      return i ? `leaf_changed_new_user_message` : `leaf_changed_other`;
    r.add(a);
    let t = n[a];
    (t?.message?.author.role === `user` && (i = !0), (a = t?.parent ?? null));
  }
  let o = j(n, e),
    s = j(n, t);
  return o != null && s?.id === o.id
    ? `leaf_changed_manual_regen`
    : `leaf_changed_other`;
}
function N(e, n) {
  t(e, C, { connectorId: n });
}
function P(e, { connectorId: n, conversationId: r, messageId: i }) {
  t(e, b, { connectorId: n, conversationId: r, messageId: i });
}
function F(e, { connectorId: n, outcome: r }) {
  t(e, m, { connectorId: n, outcome: L[r] });
}
function I(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
var L, R;
function z() {
  return (z = e(() => {
    (x(),
      l(),
      T(),
      c(),
      i(),
      a(),
      v(),
      S(),
      g(),
      (L = {
        followup_request_completed:
          p.CODEX_CHATGPT_INTERACTION_CONNECTOR_OUTCOME_FOLLOWUP_REQUEST_COMPLETED,
        followup_request_failed:
          p.CODEX_CHATGPT_INTERACTION_CONNECTOR_OUTCOME_FOLLOWUP_REQUEST_FAILED,
        leaf_changed_manual_regen:
          p.CODEX_CHATGPT_INTERACTION_CONNECTOR_OUTCOME_LEAF_CHANGED_MANUAL_REGEN,
        leaf_changed_new_user_message:
          p.CODEX_CHATGPT_INTERACTION_CONNECTOR_OUTCOME_LEAF_CHANGED_NEW_USER_MESSAGE,
        leaf_changed_other:
          p.CODEX_CHATGPT_INTERACTION_CONNECTOR_OUTCOME_LEAF_CHANGED_OTHER,
        link_lookup_failed:
          p.CODEX_CHATGPT_INTERACTION_CONNECTOR_OUTCOME_LINK_LOOKUP_FAILED,
        no_active_link_after_poll:
          p.CODEX_CHATGPT_INTERACTION_CONNECTOR_OUTCOME_NO_ACTIVE_LINK_AFTER_POLL,
      }),
      (R = [0, 500, 1e3, 2e3]));
  }))();
}
export { z as n, O as r, D as t };
//# sourceMappingURL=pca-connector-action-5b619dd5f9f5.js.map
