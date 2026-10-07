import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  Hdn as r,
  IKt as i,
  LKt as a,
  O5t as o,
  PKt as s,
  QMt as c,
  RKt as l,
  Rdn as u,
  ZMt as d,
  eln as f,
  ikt as p,
  lkt as m,
  mkt as h,
  oft as g,
  sfn as _,
  udn as v,
  vYt as y,
} from "./app-shared-122c56612a72.js";
import {
  Avn as b,
  FEn as x,
  NEn as S,
  Ovn as C,
  QN as w,
  Ubn as T,
  ZN as E,
  avn as D,
  bOn as O,
  cvn as k,
  kvn as A,
  yOn as j,
} from "./app-initial-69cd8dbddec5.js";
import { n as M, r as N } from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import {
  n as P,
  r as F,
} from "./chatgpt-ecosystem-widget-launch-4c14224201e0.js";
import {
  n as I,
  r as L,
  t as R,
} from "./shop-this-image-input-10de424f78bd.js";
function z(e) {
  let t = (0, B.c)(13),
    {
      conversationId: n,
      sharedConversationId: r,
      hostId: i,
      state: a,
      onClose: s,
    } = e,
    c;
  t[0] !== n || t[1] !== r
    ? ((c =
        r == null
          ? {
              routeKind: `chatgpt-thread`,
              conversationId: n,
              pathname: `/c/${n}`,
              routeTemplate: `/c/:conversationId`,
            }
          : {
              routeKind: `other`,
              pathname: `/share/${r}`,
              routeTemplate: `/share/:sharedConversationId`,
            }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === n ? (l = t[4]) : ((l = o(n)), (t[3] = n), (t[4] = l));
  let u;
  t[5] !== i || t[6] !== s || t[7] !== a || t[8] !== l
    ? ((u = (0, V.jsx)(M, {
        conversationId: l,
        hostId: i,
        state: a,
        onClose: s,
      })),
      (t[5] = i),
      (t[6] = s),
      (t[7] = a),
      (t[8] = l),
      (t[9] = u))
    : (u = t[9]);
  let d;
  return (
    t[10] !== c || t[11] !== u
      ? ((d = (0, V.jsx)(E, { route: c, children: u })),
        (t[10] = c),
        (t[11] = u),
        (t[12] = d))
      : (d = t[12]),
    d
  );
}
var B, V;
function H() {
  return (H = e(() => {
    ((B = _()), y(), w(), N(), (V = f()));
  }))();
}
function U(e, n, r, i) {
  let o = W.safeParse(n);
  if (
    !o.success ||
    (r != null && r !== o.data.accountId) ||
    o.data.accountId !== e.get(p) ||
    o.data.userId !== e.get(m) ||
    !b()
  )
    return;
  let {
      conversationId: c,
      sharedConversationId: u,
      messageId: f,
      assetPointer: h,
      appUri: _,
      userId: v,
      accountId: y,
    } = o.data,
    x = new AbortController(),
    { signal: w } = x,
    T = (t) => {
      w.aborted ||
        l(e, z, {
          conversationId: c,
          sharedConversationId: u,
          hostId: i,
          state: t,
          onClose: () => x.abort(),
        });
    },
    E;
  T({ kind: `loading` });
  let D = e.watch((t) => {
    t.get(p) !== y || t.get(m) !== v
      ? (x.abort(), s(e, z))
      : a(t, z) || x.abort();
  });
  w.addEventListener(`abort`, D, { once: !0 });
  async function A() {
    let n =
      u == null
        ? await t.safeGet(`/conversation/{conversation_id}`, {
            parameters: { path: { conversation_id: c } },
            additionalHeaders: { "ChatGPT-Account-ID": y },
            signal: w,
          })
        : await t.safeGet(`/share/{shared_conversation_id}`, {
            parameters: { path: { shared_conversation_id: u } },
            additionalHeaders: { "ChatGPT-Account-ID": y },
            signal: w,
          });
    (await e.query.fetch(g), w.throwIfAborted(), O(e, c, n.disabled_tool_ids));
    let r = Object.values(n.mapping).find((e) => e.message?.id === f)?.message,
      a =
        r == null
          ? void 0
          : S(r, { isActiveTurn: !1, isStreaming: !1 }).find(
              (e) => e.src === h,
            ),
      o = C();
    if (
      n.is_temporary_chat ||
      (u == null && n.is_read_only) ||
      k(e, c) ||
      a == null ||
      R(a) == null ||
      !d(e, `1970737597`) ||
      (typeof o == `boolean` ? !o : !d(e, o))
    )
      throw Error(`This image is no longer available for shopping`);
    let s = await F({
      scope: e,
      hostId: i,
      onTracking: (e) => {
        ((E = e), T({ kind: `loading`, tracking: E }));
      },
      accountId: y,
      signal: w,
      chatGptConversationId: u == null ? c : null,
      sourceMessageId: f,
      payload: {
        appUri: _,
        mode: `modal`,
        template: `ui://widget/checkout-session.html`,
        toolName: `checkout_session`,
        toolInput: {},
        logging: {
          entityId: h,
          entityType: `product`,
          entrypointLabel: `Shop this design`,
          entrypointType: `button`,
          intentType: `checkout`,
          surface: `image_generation`,
        },
      },
      prepareToolInput: (e) =>
        L({
          image: a,
          sharedConversationId: u,
          appUri: e,
          accountId: y,
          signal: w,
        }),
    });
    T({ kind: `ready`, result: s });
  }
  A().catch(() => T({ kind: `error`, tracking: E }));
}
var W;
function G() {
  return (G = e(() => {
    (x(),
      v(),
      h(),
      i(),
      A(),
      c(),
      T(),
      P(),
      n(),
      D(),
      j(),
      I(),
      H(),
      (W = u({
        conversationId: r().min(1),
        sharedConversationId: r().min(1).optional(),
        messageId: r().min(1),
        assetPointer: r().startsWith(`sediment://`),
        appUri: r().regex(/^asdk_app_[A-Za-z0-9_-]+$/),
        userId: r().min(1),
        accountId: r().min(1),
      })));
  }))();
}
G();
export { U as resumeShopThisImage };
//# sourceMappingURL=shop-this-image-resume-205b9aa58769.js.map
