import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Bpt as n,
  Bvt as r,
  GJt as i,
  Gvt as a,
  Hpt as o,
  KJt as s,
  Nin as c,
  Oin as l,
  Y5t as u,
  _7t as d,
  akt as f,
  b7t as p,
  dDt as m,
  eln as h,
  f7t as g,
  h1 as _,
  i7t as v,
  ikt as y,
  k7t as b,
  mkt as x,
  n7t as S,
  okt as C,
  pDt as w,
  s7t as T,
  sfn as E,
  y7t as D,
  zpt as O,
} from "./app-shared-122c56612a72.js";
import {
  $In as k,
  $qt as A,
  HIn as j,
  Qqt as M,
  Wxn as N,
  eSn as P,
  hxn as F,
  mxn as I,
} from "./app-initial-69cd8dbddec5.js";
import { Jt as L, Yt as R } from "./app-primary-1a9a7a89414a.js";
import {
  c as z,
  h as B,
  m as V,
  t as H,
} from "./chatgpt-conversation-page-9d7293dc6bf3.js";
import { n as U, t as W } from "./conversation-load-error-fc0c1555d185.js";
function G() {
  let e = (0, q.c)(21),
    { projectId: n, conversationId: r } = T(),
    i = S(),
    a = D(y),
    o = D(C),
    s = D(f),
    c;
  e[0] === i.search
    ? (c = e[1])
    : ((c = new URLSearchParams(i.search).get(`owner_user_id`) || void 0),
      (e[0] = i.search),
      (e[1] = c));
  let l = c;
  if (n == null || r == null) {
    let n;
    return (
      e[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, J.jsx)(t, { to: `/`, replace: !0 })), (e[2] = n))
        : (n = e[2]),
      n
    );
  }
  if (a == null || o == null) {
    let t;
    return (
      e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, J.jsx)(M, {
            fillParent: !0,
            debugName: `SharedProjectConversation`,
          })),
          (e[3] = t))
        : (t = e[3]),
      t
    );
  }
  if (l === (s ? o.split(`__`)[0] : o)) {
    let i;
    e[4] !== r || e[5] !== n
      ? ((i = m(r, { gizmoId: n })), (e[4] = r), (e[5] = n), (e[6] = i))
      : (i = e[6]);
    let a;
    return (
      e[7] === i
        ? (a = e[8])
        : ((a = (0, J.jsx)(t, { to: i, replace: !0 })), (e[7] = i), (e[8] = a)),
      a
    );
  }
  let u = `${a}:${o}:${i.key}`,
    d;
  e[9] === n ? (d = e[10]) : ((d = _(n)), (e[9] = n), (e[10] = d));
  let p;
  e[11] !== a ||
  e[12] !== o ||
  e[13] !== r ||
  e[14] !== i.key ||
  e[15] !== l ||
  e[16] !== d
    ? ((p = {
        accountId: a,
        accountUserId: o,
        conversationId: r,
        ownerUserId: l,
        projectId: d,
        visitKey: i.key,
      }),
      (e[11] = a),
      (e[12] = o),
      (e[13] = r),
      (e[14] = i.key),
      (e[15] = l),
      (e[16] = d),
      (e[17] = p))
    : (p = e[17]);
  let h;
  return (
    e[18] !== u || e[19] !== p
      ? ((h = (0, J.jsx)(K, { visit: p }, u)),
        (e[18] = u),
        (e[19] = p),
        (e[20] = h))
      : (h = e[20]),
    h
  );
}
function K(e) {
  let n = (0, q.c)(27),
    { visit: r } = e,
    i = v(),
    { data: a, error: o, isError: s, refetch: l } = d(Y, r);
  if (a?.kind === `owned`) {
    let e;
    n[0] !== r.conversationId || n[1] !== r.projectId
      ? ((e = m(r.conversationId, { gizmoId: r.projectId })),
        (n[0] = r.conversationId),
        (n[1] = r.projectId),
        (n[2] = e))
      : (e = n[2]);
    let i;
    return (
      n[3] === e
        ? (i = n[4])
        : ((i = (0, J.jsx)(t, { to: e, replace: !0 })), (n[3] = e), (n[4] = i)),
      i
    );
  }
  let u;
  if (s) {
    let e;
    n[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(c, {
          id: `chatgptConversations.loadError`,
          defaultMessage: `Could not load this ChatGPT conversation`,
          description: `Error state when a ChatGPT conversation fetch fails`,
        })),
        (n[5] = e))
      : (e = n[5]);
    let t;
    (n[6] === l
      ? (t = n[7])
      : ((t = (0, J.jsx)(W, { title: e, onRetry: () => void l() })),
        (n[6] = l),
        (n[7] = t)),
      (u = t));
  } else if (a == null) {
    let e;
    (n[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, J.jsx)(M, {
          fillParent: !0,
          debugName: `SharedProjectConversation`,
        })),
        (n[8] = e))
      : (e = n[8]),
      (u = e));
  } else {
    let e;
    n[9] === a.conversationId
      ? (e = n[10])
      : ((e = {
          kind: `chatgpt`,
          conversationId: a.conversationId,
          browserTabMentionConversationId: null,
          routeConversationId: null,
        }),
        (n[9] = a.conversationId),
        (n[10] = e));
    let t;
    n[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, J.jsx)(L.Surface, {})), (n[11] = t))
      : (t = n[11]);
    let o;
    n[12] !== i || n[13] !== r.projectId
      ? ((o = (e) => {
          i(m(e, { gizmoId: r.projectId }));
        }),
        (n[12] = i),
        (n[13] = r.projectId),
        (n[14] = o))
      : (o = n[14]);
    let s;
    n[15] !== a.conversation || n[16] !== a.conversationId || n[17] !== o
      ? ((s = (0, J.jsx)(H, {
          conversationId: a.conversationId,
          isTemporaryChat: !1,
          sharedConversationId: null,
          sharedProjectConversation: a.conversation,
          onSubmitAccepted: o,
        })),
        (n[15] = a.conversation),
        (n[16] = a.conversationId),
        (n[17] = o),
        (n[18] = s))
      : (s = n[18]);
    let c;
    (n[19] !== e || n[20] !== s
      ? ((c = (0, J.jsxs)(p, { scope: j, value: e, children: [t, s] })),
        (n[19] = e),
        (n[20] = s),
        (n[21] = c))
      : (c = n[21]),
      (u = c));
  }
  let f = s ? o : null,
    h;
  return (
    n[22] !== u || n[23] !== o || n[24] !== f || n[25] !== r.conversationId
      ? ((h = (0, J.jsx)(V, {
          conversationId: r.conversationId,
          error: o,
          loadError: f,
          isWorkConversation: null,
          children: u,
        })),
        (n[22] = u),
        (n[23] = o),
        (n[24] = f),
        (n[25] = r.conversationId),
        (n[26] = h))
      : (h = n[26]),
    h
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = E()),
      g(),
      l(),
      u(),
      x(),
      R(),
      U(),
      A(),
      s(),
      k(),
      B(),
      z(),
      a(),
      o(),
      N(),
      F(),
      w(),
      (J = h()),
      (Y = b(i, (e, { scope: t }) => ({
        queryKey: [`chatgpt-shared-project-conversation`, e],
        queryFn: async ({ signal: i }) => {
          let a = await r.safeGet(`/conversation/{conversation_id}`, {
            parameters: { path: { conversation_id: e.conversationId } },
            additionalHeaders: {
              "chatgpt-project-id": e.projectId,
              ...(e.ownerUserId == null
                ? {}
                : { "chatgpt-conv-owner-id": e.ownerUserId }),
            },
            signal: i,
          });
          if (
            (i.throwIfAborted(),
            t.get(y) !== e.accountId || t.get(C) !== e.accountUserId)
          )
            return null;
          let o = e.ownerUserId ?? a.owner?.user_id;
          if (o == null)
            throw Error(`Shared project conversation owner is unavailable`);
          if (
            o === (t.get(f) ? e.accountUserId.split(`__`)[0] : e.accountUserId)
          )
            return { kind: `owned` };
          let s = O();
          return (
            P(t, {
              conversation: { ...a, gizmo_id: e.projectId },
              conversationId: s,
              source: {
                kind: `project`,
                id: n(a.conversation_id),
                ownerUserId: o,
              },
            }),
            I(t, s, `history`)(a.default_model_slug),
            {
              kind: `shared`,
              conversationId: s,
              conversation: { ...a, owner: { ...a.owner, user_id: o } },
            }
          );
        },
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnReconnect: !1,
      }))));
  }))();
}
X();
export { G as SharedProjectConversationPage };
//# sourceMappingURL=shared-conversation-page-e98d7123c093.js.map
