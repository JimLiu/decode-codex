import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  IKt as n,
  KJt as r,
  PKt as i,
  RKt as a,
  W7t as o,
  Y5t as s,
  _7t as c,
  cfn as l,
  eln as u,
  f7t as d,
  l1t as f,
  n7t as p,
  qG as m,
  sfn as h,
  vYt as g,
} from "./app-shared-122c56612a72.js";
import {
  Akn as _,
  DMn as v,
  EMn as y,
  Fpt as b,
  Hjn as x,
  Lpt as S,
  Npt as C,
  Ppt as w,
  QN as T,
  SMn as E,
  TMn as D,
  Ujn as O,
  Wxn as k,
  ZN as A,
  _pt as j,
  gpt as M,
  hPn as N,
  pPn as P,
  wMn as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as I,
  r as L,
} from "./chatgpt-ecosystem-widget-resource-60da0e38a037.js";
async function R(e, t, n) {
  let { result: r, signal: i } = t,
    a = O.parse(t.payload),
    o = r.modalOwner ?? { result: r, signal: i },
    s = () => {
      if (
        (i.throwIfAborted(),
        r.mcpAppHostAdapter.assertActive?.(),
        e.get(S, r.resourceIdentity) !== `current`)
      )
        throw Error(`The widget connection changed`);
    };
  if ((s(), a.app == null)) {
    z(e, t);
    return;
  }
  if (r.widget.is_verified_first_party !== !0)
    throw Error(`Cross-app modals require a first-party widget`);
  if (a.template == null) return;
  let { accountId: c, userId: l } = r.resourceIdentity.identity;
  if (c == null || l == null) throw Error(`Sign in before opening another app`);
  let [u, d] = await Promise.all([
    D(
      e.queryClient,
      y({
        accountId: c,
        appIds: [a.app],
        enabled: !0,
        productContext: `chatgpt`,
      }),
    ),
    e.queryClient.fetchQuery(E({ accountId: c, userId: l })),
  ]);
  s();
  let f = m(a.app),
    p = u.find((e) => m(e.id) === f);
  if (p == null) throw Error(`The requested app is unavailable`);
  let h = d.filter((e) => m(e.connector_id) === f),
    g = h.find(
      (e) =>
        e.connector_status !== `DISABLED_BY_ADMIN` &&
        e.unavailable_reason == null &&
        e.auth_status !== `REAUTH_REQUIRED`,
    ),
    v = g?.connector_id ?? h[0]?.connector_id ?? p.id,
    x = n?.linkId ?? g?.id;
  if (g == null && n?.didConnect !== !0) {
    let n = await N(e, {
      connectorId: v,
      hostId: t.hostId,
      payload: void 0,
      signal: i,
      beforeConnect: async () => (s(), !0),
      widgetModal: {
        accountId: c,
        userId: l,
        sourceAppUri: o.result.request.appUri,
        sourceTemplate: o.result.request.template,
        sourceMessageId: o.result.request.sourceMessageId,
        sourceThreadId: o.result.request.threadId,
        sourceConversationId: e.get(_, o.result.request.chatGptThreadId),
        returnTo: e.value.pathname,
        payload: { ...a, app: v, template: a.template },
      },
    });
    if ((s(), !n.didConnect)) return;
    x = n.linkId;
  }
  let C = `connectors://${v}`,
    w = {
      hostId: t.hostId,
      server: `codex_apps`,
      accountSource: r.resourceIdentity.context.accountSource,
      threadId: r.request.threadId ?? null,
      connectorTarget: { connectorId: v, targetId: x ?? null },
    },
    T = e.get(b, w);
  if (T == null) throw Error(`The app connection is unavailable`);
  z(e, {
    ...t,
    payload: a,
    signal: o.signal,
    result: {
      ...r,
      modalOwner: o,
      distributionChannel: void 0,
      redirectDomains: void 0,
      attributionId: v,
      widgetSessionId: void 0,
      widgetStatePersistence: void 0,
      resourceIdentity: { context: w, identity: T },
      request: { ...r.request, appUri: C, template: a.template },
      mcpAppHostAdapter: {
        ...M({
          scope: e,
          accountId: c,
          accountSource: r.resourceIdentity.context.accountSource,
          signal: o.signal,
          appUri: C,
          chatGptConversationId: r.request.chatGptThreadId,
          threadId: r.request.threadId,
          productSku: r.request.productSku,
          messageId: r.request.sourceMessageId ?? null,
          originMetadata: { "openai/connector_id": v, "openai/link_id": x },
        }),
        assertActive: () => {
          (o.signal.throwIfAborted(),
            o.result.mcpAppHostAdapter.assertActive?.());
        },
      },
    },
  });
}
function z(e, { payload: t, ...n }, r) {
  let i = O.parse(t);
  (n.signal.throwIfAborted(),
    e.set(J, r),
    a(e, V, {
      ...n,
      signal: n.result.modalOwner?.signal ?? n.signal,
      result: {
        ...n.result,
        modalOwner: n.result.modalOwner ?? {
          result: n.result,
          signal: n.signal,
        },
      },
      route: e.value,
      payload: i,
      modalId: f(),
    }));
}
function B(e, t) {
  e.get(J) === t && (e.set(J, void 0), i(e, V));
}
function V(e) {
  let t = (0, G.c)(9),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ modalId: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] !== n || t[4] !== r
    ? ((i = (0, q.jsx)(H, { modalId: n, ...r }, n)),
      (t[3] = n),
      (t[4] = r),
      (t[5] = i))
    : (i = t[5]);
  let a;
  return (
    t[6] !== r.route || t[7] !== i
      ? ((a = (0, q.jsx)(A, { route: r.route, children: i })),
        (t[6] = r.route),
        (t[7] = i),
        (t[8] = a))
      : (a = t[8]),
    a
  );
}
function H(e) {
  let t = (0, G.c)(32),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({ result: a, payload: r, signal: o, onClose: n, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s = c(b, a.resourceIdentity.context),
    l;
  t[6] !== s || t[7] !== a.resourceIdentity.identity
    ? ((l = w(s, a.resourceIdentity.identity)),
      (t[6] = s),
      (t[7] = a.resourceIdentity.identity),
      (t[8] = l))
    : (l = t[8]);
  let u = l,
    { pathname: d } = p(),
    f,
    m;
  if (
    (t[9] !== u ||
    t[10] !== n ||
    t[11] !== d ||
    t[12] !== i.route.pathname ||
    t[13] !== o
      ? ((f = () => {
          if (o.aborted || !u || d !== i.route.pathname) {
            n();
            return;
          }
          return (
            o.addEventListener(`abort`, n, { once: !0 }),
            () => o.removeEventListener(`abort`, n)
          );
        }),
        (m = [o, n, u, d, i.route.pathname]),
        (t[9] = u),
        (t[10] = n),
        (t[11] = d),
        (t[12] = i.route.pathname),
        (t[13] = o),
        (t[14] = f),
        (t[15] = m))
      : ((f = t[14]), (m = t[15])),
    (0, K.useEffect)(f, m),
    u && r.template != null)
  ) {
    let e;
    return (
      t[16] !== n || t[17] !== r || t[18] !== i || t[19] !== a || t[20] !== o
        ? ((e = (0, q.jsx)(U, {
            ...i,
            result: a,
            payload: r,
            signal: o,
            onClose: n,
            template: r.template,
          })),
          (t[16] = n),
          (t[17] = r),
          (t[18] = i),
          (t[19] = a),
          (t[20] = o),
          (t[21] = e))
        : (e = t[21]),
      e
    );
  }
  let h;
  t[22] !== u || t[23] !== a
    ? ((h = u ? { kind: `ready`, result: a } : { kind: `error` }),
      (t[22] = u),
      (t[23] = a),
      (t[24] = h))
    : (h = t[24]);
  let g;
  return (
    t[25] !== n ||
    t[26] !== r ||
    t[27] !== i ||
    t[28] !== a ||
    t[29] !== o ||
    t[30] !== h
      ? ((g = (0, q.jsx)(W, {
          ...i,
          result: a,
          payload: r,
          signal: o,
          onClose: n,
          state: h,
        })),
        (t[25] = n),
        (t[26] = r),
        (t[27] = i),
        (t[28] = a),
        (t[29] = o),
        (t[30] = h),
        (t[31] = g))
      : (g = t[31]),
    g
  );
}
function U(e) {
  let t = (0, G.c)(12),
    { template: n, ...r } = e,
    { resourceIdentity: i, request: a } = r.result,
    o = i.context.connectorTarget,
    { data: s, isError: l } = c(I, {
      mcpAppId: r.modalId,
      hostId: r.hostId,
      accountId: i.identity.accountId ?? void 0,
      accountSource: i.context.accountSource,
      connectorId: o?.connectorId ?? null,
      targetId: o?.targetId,
      appUri: a.appUri,
      publicMcpLinkId: r.result.resource == null ? void 0 : (a.linkId ?? null),
      productSku: a.productSku,
      productContext: a.productContext,
      template: n,
    }),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { kind: `loading` }), (t[0] = u))
    : (u = t[0]);
  let d = u;
  if (
    (l && s == null) ||
    (s != null && !w(s.resourceIdentity.identity, i.identity))
  ) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = { kind: `error` }), (t[1] = e))
      : (e = t[1]),
      (d = e));
  } else if (s != null) {
    let e;
    t[2] !== a || t[3] !== n
      ? ((e = { ...a, template: n }), (t[2] = a), (t[3] = n), (t[4] = e))
      : (e = t[4]);
    let i;
    (t[5] !== s || t[6] !== r.result || t[7] !== e
      ? ((i = { kind: `ready`, result: { ...r.result, ...s, request: e } }),
        (t[5] = s),
        (t[6] = r.result),
        (t[7] = e),
        (t[8] = i))
      : (i = t[8]),
      (d = i));
  }
  let f;
  return (
    t[9] !== r || t[10] !== d
      ? ((f = (0, q.jsx)(W, { ...r, state: d })),
        (t[9] = r),
        (t[10] = d),
        (t[11] = f))
      : (f = t[11]),
    f
  );
}
function W(e) {
  let t = (0, G.c)(17),
    {
      WidgetDialog: n,
      recipient: r,
      state: i,
      payload: a,
      onClose: o,
      conversationId: s,
      hostId: c,
      modalId: l,
    } = e,
    u;
  t[0] !== o ||
  t[1] !== a.allowsInteractiveDismissal ||
  t[2] !== a.params ||
  t[3] !== a.title ||
  t[4] !== i
    ? ((u =
        i.kind === `ready`
          ? {
              kind: `ready`,
              result: {
                ...i.result,
                request: {
                  ...i.result.request,
                  mode: `modal`,
                  viewParams: a.params,
                },
                title: a.title,
                mcpAppHostAdapter: {
                  ...i.result.mcpAppHostAdapter,
                  retain: void 0,
                  dispose: void 0,
                  displayMode: `modal`,
                  allowsInteractiveDismissal: a.allowsInteractiveDismissal,
                  onRequestClose: o,
                },
              },
            }
          : i),
      (t[0] = o),
      (t[1] = a.allowsInteractiveDismissal),
      (t[2] = a.params),
      (t[3] = a.title),
      (t[4] = i),
      (t[5] = u))
    : (u = t[5]);
  let d;
  return (
    t[6] !== n ||
    t[7] !== s ||
    t[8] !== c ||
    t[9] !== l ||
    t[10] !== o ||
    t[11] !== a.allowsInteractiveDismissal ||
    t[12] !== a.heightHint ||
    t[13] !== a.widthHint ||
    t[14] !== r ||
    t[15] !== u
      ? ((d = (0, q.jsx)(n, {
          mcpAppId: l,
          conversationId: s,
          hostId: c,
          recipient: r,
          onClose: o,
          heightHint: a.heightHint,
          widthHint: a.widthHint,
          allowsInteractiveDismissal: a.allowsInteractiveDismissal,
          state: u,
        })),
        (t[6] = n),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l),
        (t[10] = o),
        (t[11] = a.allowsInteractiveDismissal),
        (t[12] = a.heightHint),
        (t[13] = a.widthHint),
        (t[14] = r),
        (t[15] = u),
        (t[16] = d))
      : (d = t[16]),
    d
  );
}
var G, K, q, J;
function Y() {
  return (Y = e(() => {
    ((G = h()),
      d(),
      g(),
      (K = l()),
      s(),
      C(),
      P(),
      v(),
      F(),
      n(),
      r(),
      T(),
      L(),
      k(),
      j(),
      x(),
      (q = u()),
      (J = o(t, () => void 0)));
  }))();
}
export { R as i, Y as n, z as r, B as t };
//# sourceMappingURL=chatgpt-ecosystem-widget-modal-b0741f37e0f1.js.map
