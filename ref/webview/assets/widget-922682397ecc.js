import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  D$ as n,
  Dqt as r,
  FE as i,
  GJt as a,
  Gdn as o,
  Hdn as s,
  Hpt as c,
  IE as l,
  KJt as u,
  KNt as d,
  ME as f,
  Ndn as p,
  Nin as m,
  O5t as ee,
  Oin as h,
  P$ as g,
  P7t as _,
  PE as v,
  Rdn as y,
  Rin as te,
  Sdn as b,
  Vpt as ne,
  ZS as re,
  _7t as x,
  _dn as S,
  cfn as C,
  eC as ie,
  eln as w,
  f7t as T,
  ikt as ae,
  j7t as E,
  l1t as oe,
  lkt as D,
  m7t as se,
  mkt as O,
  sfn as k,
  tC as A,
  udn as j,
  vYt as M,
  zpt as ce,
} from "./app-shared-122c56612a72.js";
import {
  $In as N,
  HIn as le,
  Mnt as P,
  Oqt as F,
  SMn as I,
  Tqt as ue,
  _nt as L,
  _pt as R,
  gpt as de,
  hpt as fe,
  jnt as z,
  wMn as B,
} from "./app-initial-69cd8dbddec5.js";
import { r as V, t as pe } from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import {
  n as me,
  r as H,
} from "./chatgpt-ecosystem-widget-resource-60da0e38a037.js";
var U, W;
function G() {
  return (G = e(() => {
    (T(),
      B(),
      O(),
      u(),
      (U = `connector_openai_olympic`),
      (W = E(a, ({ get: e }) => ({
        ...I({ accountId: e(ae), userId: e(D) }),
        select: (e) =>
          e.some(
            (e) =>
              e.connector_id === `connector_openai_olympic` &&
              e.auth_status === `ACTIVE` &&
              !e.id.startsWith(`implicit_link::`),
          ),
      }))));
  }))();
}
async function he(e, n, r) {
  let i = await n(e);
  if (e.method !== `tools/call` || typeof e.params?.name != `string`) return i;
  let a = K.safeParse(i);
  if (!a.success) return i;
  let c = a.data._meta[`openai/connector_auth`],
    l = e.params.name.split(`/`).filter((e) => e.length > 0);
  if (l.length === 0 || l.length > 3) return i;
  let u = t(s(), o()).safeParse(e.params._meta),
    d = u.success ? u.data[`openai/connector_id`] : void 0,
    f = u.success ? u.data[`openai/link_id`] : void 0,
    p = l.length === 3 ? l[1] : void 0;
  if (
    (d != null && d !== `connector_openai_olympic`) ||
    (f != null && f !== c.link_id) ||
    (p != null && p !== c.link_id)
  )
    return i;
  let m = await r(c).catch(() => null);
  return m == null || (c.link_id != null && c.link_id !== m)
    ? i
    : n({
        ...e,
        params: {
          ...e.params,
          _meta: {
            ...e.params._meta,
            "openai/connector_id": U,
            "openai/action_name": l.at(-1),
            "openai/link_id": m,
          },
        },
      });
}
var K;
function q() {
  return (q = e(() => {
    (j(),
      G(),
      (K = y({
        isError: p(!0),
        _meta: y({
          "openai/tool_error_kind": p(`connector_auth_required`),
          "openai/connector_auth": y({
            connector_id: p(U),
            link_id: s().min(1).nullish(),
            auth_reason: S([
              `missing_link`,
              `oauth_upgrade_required`,
              `reauthentication_required`,
            ]).nullish(),
            requested_scopes: b(s()).nullish(),
          }),
        }),
      })));
  }))();
}
function J(e) {
  let t = (0, Y.c)(3),
    { isError: n, onRetry: r } = e,
    a;
  return (
    t[0] !== n || t[1] !== r
      ? ((a = (0, X.jsx)(`div`, {
          className: `flex min-h-32 flex-col items-center justify-center gap-3`,
          role: `status`,
          children: n
            ? (0, X.jsxs)(X.Fragment, {
                children: [
                  (0, X.jsx)(m, {
                    id: `health.loadError`,
                    defaultMessage: `Health couldn’t be loaded`,
                    description: `Error shown when the ChatGPT Health page cannot be loaded`,
                  }),
                  (0, X.jsx)(f, {
                    color: `secondary`,
                    onClick: r,
                    children: (0, X.jsx)(m, {
                      id: `health.retry`,
                      defaultMessage: `Try again`,
                      description: `Button that retries loading the ChatGPT Health page`,
                    }),
                  }),
                ],
              })
            : (0, X.jsx)(i, {}),
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
var Y, X;
function Z() {
  return (Z = e(() => {
    ((Y = k()), h(), v(), l(), (X = w()));
  }))();
}
function ge(e) {
  let t = (0, _e.c)(60),
    {
      accountId: n,
      viewParams: i,
      host: a,
      onClose: o,
      fullSurface: s,
      viewMode: c,
      modalSize: l,
      modalTitle: u,
      shouldIgnoreClickOutside: d,
      conversationId: f,
      sourceMessageId: p,
      hostId: m,
      heightHint: h,
      widthHint: g,
      expectedReadySignal: _,
      loadingFallback: v,
    } = e,
    y = s !== void 0 && s,
    b = c === void 0 ? `inline` : c,
    S = l === void 0 ? `editor` : l,
    C = m === void 0 ? r : m,
    w = se(le),
    T = te(),
    [ae] = (0, Q.useState)(ce),
    E = f ?? ae,
    [D] = (0, Q.useState)(oe),
    O;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = new AbortController()), (t[0] = O))
    : (O = t[0]);
  let k = (0, Q.useRef)(O),
    A;
  t[1] !== n || t[2] !== C || t[3] !== D
    ? ((A = {
        mcpAppId: D,
        accountId: n,
        hostId: C,
        connectorId: U,
        appUri: `connectors://${U}`,
        template: `internal://olympic`,
      }),
      (t[1] = n),
      (t[2] = C),
      (t[3] = D),
      (t[4] = A))
    : (A = t[4]);
  let { data: j, isError: M, refetch: N } = x(me, A),
    P = x(ve, D),
    F = !P || i.modalDismissOwner === `host`,
    I,
    L;
  (t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = () => {
        let e = new AbortController();
        return (
          (k.current = e),
          () => {
            e.abort();
          }
        );
      }),
      (L = []),
      (t[5] = I),
      (t[6] = L))
    : ((I = t[5]), (L = t[6])),
    (0, Q.useLayoutEffect)(I, L));
  let R;
  t[7] !== a || t[8] !== b
    ? ((R = a == null ? void 0 : { ...a, viewMode: b }),
      (t[7] = a),
      (t[8] = b),
      (t[9] = R))
    : (R = t[9]);
  let z = b === `modal` ? `modal` : void 0,
    B;
  t[10] !== n || t[11] !== a || t[12] !== f || t[13] !== w || t[14] !== p
    ? ((B = async (e, t) => {
        let { signal: r } = k.current;
        r.throwIfAborted();
        let { handleRequest: i } = de({
          scope: w,
          appUri: `connectors://${U}`,
          chatGptConversationId: f ?? null,
          accountId: n,
          signal: r,
          messageId: p ?? null,
          originMetadata: { attribution_id: U },
        });
        return a == null
          ? i(e, t)
          : he(
              e,
              (e) => i(e, t),
              async (e) => {
                let { didConnect: t, linkId: n } =
                  await a.requestLinkToConnector({
                    connectorId: U,
                    linkId: e.link_id ?? void 0,
                    authReason: e.auth_reason ?? void 0,
                    requestedScopes: e.requested_scopes ?? void 0,
                  });
                return (r.throwIfAborted(), t ? (n ?? null) : null);
              },
            );
      }),
      (t[10] = n),
      (t[11] = a),
      (t[12] = f),
      (t[13] = w),
      (t[14] = p),
      (t[15] = B))
    : (B = t[15]);
  let V;
  t[16] !== _ ||
  t[17] !== o ||
  t[18] !== F ||
  t[19] !== z ||
  t[20] !== B ||
  t[21] !== R
    ? ((V = {
        forwardedRequestMethods: fe,
        olympic: R,
        expectedReadySignal: _,
        onRequestClose: o,
        displayMode: z,
        showModalCloseButton: F,
        handleRequest: B,
      }),
      (t[16] = _),
      (t[17] = o),
      (t[18] = F),
      (t[19] = z),
      (t[20] = B),
      (t[21] = R),
      (t[22] = V))
    : (V = t[22]);
  let H = V,
    W;
  t[23] !== M || t[24] !== v || t[25] !== N
    ? ((W =
        !M && v != null
          ? (0, $.jsx)($.Fragment, { children: v })
          : (0, $.jsx)(J, { isError: M, onRetry: () => void N() })),
      (t[23] = M),
      (t[24] = v),
      (t[25] = N),
      (t[26] = W))
    : (W = t[26]);
  let G = W,
    K;
  t[27] !== H ||
  t[28] !== E ||
  t[29] !== j ||
  t[30] !== y ||
  t[31] !== h ||
  t[32] !== C ||
  t[33] !== G ||
  t[34] !== D ||
  t[35] !== w ||
  t[36] !== p ||
  t[37] !== b ||
  t[38] !== i
    ? ((K = j
        ? (0, $.jsx)(pe, {
            recipient: w,
            lifetime: `component`,
            conversationId: ee(E),
            hostId: C,
            mcpAppId: D,
            fullSurface: y,
            hostScroll: i.hostScroll === !0,
            inDialog: b === `modal`,
            inheritHostBackground: !0,
            showDialogTitle: !1,
            heightHint: h,
            result: {
              ...j,
              toolResult: { content: [] },
              mcpAppHostAdapter: H,
              request: {
                appUri: `connectors://${U}`,
                chatGptThreadId: ne(E),
                sourceMessageId: p,
                template: `internal://olympic`,
                toolName: ``,
                toolInput: {},
                viewParams: i,
              },
            },
          })
        : G),
      (t[27] = H),
      (t[28] = E),
      (t[29] = j),
      (t[30] = y),
      (t[31] = h),
      (t[32] = C),
      (t[33] = G),
      (t[34] = D),
      (t[35] = w),
      (t[36] = p),
      (t[37] = b),
      (t[38] = i),
      (t[39] = K))
    : (K = t[39]);
  let q = K;
  if (b === `modal` && o != null) {
    let e;
    t[40] === o
      ? (e = t[41])
      : ((e = (e) => {
          e || o();
        }),
        (t[40] = o),
        (t[41] = e));
    let n;
    t[42] === u
      ? (n = t[43])
      : ((n = (0, $.jsx)(ie, { className: `sr-only`, children: u })),
        (t[42] = u),
        (t[43] = n));
    let r;
    t[44] === q
      ? (r = t[45])
      : ((r = (0, $.jsx)(`div`, {
          className: `relative z-0 h-full min-h-0`,
          children: q,
        })),
        (t[44] = q),
        (t[45] = r));
    let i;
    return (
      t[46] !== S ||
      t[47] !== d ||
      t[48] !== F ||
      t[49] !== e ||
      t[50] !== n ||
      t[51] !== r ||
      t[52] !== g
        ? ((i = (0, $.jsxs)(re, {
            open: !0,
            size: S,
            widthHint: g,
            showDialogClose: F,
            shouldIgnoreClickOutside: d,
            onOpenChange: e,
            children: [n, r],
          })),
          (t[46] = S),
          (t[47] = d),
          (t[48] = F),
          (t[49] = e),
          (t[50] = n),
          (t[51] = r),
          (t[52] = g),
          (t[53] = i))
        : (i = t[53]),
      i
    );
  }
  let Y;
  return (
    t[54] !== q || t[55] !== T || t[56] !== o || t[57] !== b || t[58] !== P
      ? ((Y =
          b === `sidebar` && o != null
            ? (0, $.jsx)(ue, {
                showHeader: !P,
                closeLabel: T.formatMessage({
                  id: `health.closeDetail`,
                  defaultMessage: `Close details`,
                  description: `Button that closes the Health record detail panel`,
                }),
                onClose: o,
                children: q,
              })
            : q),
        (t[54] = q),
        (t[55] = T),
        (t[56] = o),
        (t[57] = b),
        (t[58] = P),
        (t[59] = Y))
      : (Y = t[59]),
    Y
  );
}
var _e, Q, $, ve;
function ye() {
  return (ye = e(() => {
    ((_e = k()),
      T(),
      M(),
      (Q = C()),
      h(),
      F(),
      V(),
      H(),
      c(),
      R(),
      A(),
      L(),
      N(),
      g(),
      d(),
      q(),
      G(),
      Z(),
      ($ = w()),
      (ve = _(n, (e, { get: t }) => t(P, e) && t(z, e).sandboxError == null)));
  }))();
}
export { U as a, Z as i, ye as n, W as o, J as r, G as s, ge as t };
//# sourceMappingURL=widget-922682397ecc.js.map
