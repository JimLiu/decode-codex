import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $6t as t,
  $ft as n,
  APt as r,
  Bdn as i,
  Bpt as a,
  D$ as o,
  DCt as s,
  Dqt as c,
  FG as l,
  GJt as u,
  Hdn as d,
  Hpt as f,
  J6t as p,
  KJt as m,
  KNt as h,
  ME as g,
  NPt as _,
  Nin as v,
  O5t as y,
  OCt as b,
  Oin as x,
  P$ as S,
  P7t as C,
  PE as w,
  PG as T,
  Qcn as E,
  Vpt as ee,
  XH as D,
  Xft as O,
  Y5t as k,
  YH as A,
  _7t as te,
  _qt as j,
  aqt as M,
  cE as N,
  cfn as P,
  ckt as F,
  d8t as I,
  eln as L,
  f7t as R,
  fqt as z,
  i7t as B,
  jjt as V,
  k7t as H,
  kjt as U,
  l1t as ne,
  lE as re,
  lkt as ie,
  m7t as W,
  mkt as ae,
  n7t as oe,
  r7t as se,
  rqt as ce,
  s7t as le,
  sfn as G,
  u8t as ue,
  udn as de,
  vYt as K,
  y7t as q,
  zpt as fe,
} from "./app-shared-122c56612a72.js";
import {
  $In as pe,
  Fvn as me,
  HIn as he,
  Int as ge,
  Lvn as _e,
  Pgn as ve,
  QN as ye,
  S_t as be,
  Sgn as xe,
  Ubn as Se,
  Vgn as Ce,
  ZN as we,
  _nt as Te,
  b_t as Ee,
  cE as De,
  dDn as Oe,
  hPn as ke,
  kbn as Ae,
  mDn as je,
  pPn as Me,
  sE as Ne,
  xgn as Pe,
  ygn as Fe,
} from "./app-initial-69cd8dbddec5.js";
import { r as Ie, t as Le } from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import { c as Re, t as ze } from "./chatgpt-conversation-page-9d7293dc6bf3.js";
import {
  i as Be,
  r as Ve,
} from "./plugin-connected-account-links-adb50c29349b.js";
import {
  i as He,
  n as Ue,
  t as We,
} from "./chatgpt-ecosystem-widget-launch-4c14224201e0.js";
import {
  a as Ge,
  n as Ke,
  o as qe,
  t as Je,
} from "./global-view-30b54b4371a3.js";
import { i as Ye, t as Xe } from "./view-page-f83503e2d20c.js";
function Ze(e) {
  let n = (0, Qe.c)(29),
    { appId: i, conversationId: a, pluginId: o, mcpAppId: s, result: l } = e,
    u = W(he),
    d = oe(),
    f = B(),
    m;
  if (n[0] !== d.hash) {
    let e = ue(d.hash.slice(1));
    ((m = e == null ? `/` : t(e)), (n[0] = d.hash), (n[1] = m));
  } else m = n[1];
  let h;
  n[2] === m ? (h = n[3]) : ((h = { url: m }), (n[2] = m), (n[3] = h));
  let g = h,
    _;
  n[4] !== i ||
  n[5] !== g ||
  n[6] !== d ||
  n[7] !== f ||
  n[8] !== o ||
  n[9] !== l.request ||
  n[10] !== u
    ? ((_ = (e) => {
        let n = I(e);
        if (n?.pluginId !== `self` || n.entrypoint !== `global`) return !1;
        let a = u.get(r) ?? d;
        if (a.pathname !== d.pathname || a.key !== d.key) return !0;
        let s = n.target == null ? `/` : t(n.target);
        return n.toolName === l.request.toolName
          ? (s !== g.url &&
              (0, J.flushSync)(() => {
                f({
                  pathname: d.pathname,
                  search: d.search,
                  hash: s === `/` ? `` : s,
                });
              }),
            !0)
          : ((0, J.flushSync)(() => {
              f(
                {
                  pathname: p(o, n.toolName),
                  search: new URLSearchParams({ path: s }).toString(),
                },
                {
                  state: {
                    sourceMcpApp: { appId: i, toolName: l.request.toolName },
                  },
                },
              );
            }),
            !0);
      }),
      (n[4] = i),
      (n[5] = g),
      (n[6] = d),
      (n[7] = f),
      (n[8] = o),
      (n[9] = l.request),
      (n[10] = u),
      (n[11] = _))
    : (_ = n[11]);
  let v = re(_),
    y = u.value.kind === `chatgpt` ? u : null,
    b;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = {}), (n[12] = b))
    : (b = n[12]);
  let x;
  n[13] === l.mcpAppHostAdapter.experimentalCapabilities
    ? (x = n[14])
    : ((x = {
        ...l.mcpAppHostAdapter.experimentalCapabilities,
        "openai/selfDeepLinks": b,
      }),
      (n[13] = l.mcpAppHostAdapter.experimentalCapabilities),
      (n[14] = x));
  let S;
  n[15] !== v || n[16] !== l.mcpAppHostAdapter || n[17] !== x
    ? ((S = {
        ...l.mcpAppHostAdapter,
        onOpenLink: v,
        experimentalCapabilities: x,
      }),
      (n[15] = v),
      (n[16] = l.mcpAppHostAdapter),
      (n[17] = x),
      (n[18] = S))
    : (S = n[18]);
  let C;
  n[19] !== l || n[20] !== S
    ? ((C = { ...l, mcpAppHostAdapter: S }),
      (n[19] = l),
      (n[20] = S),
      (n[21] = C))
    : (C = n[21]);
  let w;
  return (
    n[22] !== a ||
    n[23] !== g ||
    n[24] !== s ||
    n[25] !== o ||
    n[26] !== y ||
    n[27] !== C
      ? ((w = (0, $e.jsx)(Le, {
          fullSurface: !0,
          globalSurface: !0,
          lifetime: `app`,
          conversationId: a,
          recipient: y,
          pluginId: o,
          deepLink: g,
          hostId: c,
          mcpAppId: s,
          result: C,
        })),
        (n[22] = a),
        (n[23] = g),
        (n[24] = s),
        (n[25] = o),
        (n[26] = y),
        (n[27] = C),
        (n[28] = w))
      : (w = n[28]),
    w
  );
}
var Qe, J, $e;
function et() {
  return (et = e(() => {
    ((Qe = G()),
      R(),
      K(),
      (J = E()),
      k(),
      Ie(),
      _(),
      pe(),
      h(),
      N(),
      ($e = L()));
  }))();
}
async function tt(e, t) {
  await j();
  let n = e.get(X)[rt(t)];
  return typeof n == `string` ? a(n) : void 0;
}
function nt(e, t, n, r) {
  (z(Y, {
    entries: { [rt(t)]: { value: n, expectedValue: r } },
    maxEntries: 100,
  }),
    e.set(X, ce(Y, {})));
}
function rt(e) {
  return JSON.stringify([
    e.accountId,
    e.userId,
    e.pluginId,
    e.appId,
    e.linkId ?? null,
    e.toolName,
    e.resourceUri,
  ]);
}
var Y, it, X;
function Z() {
  return (Z = e(() => {
    (de(),
      M(),
      s(),
      f(),
      (Y = `hosted-mcp-conversations-v1`),
      (it = i(d(), d().nullable().catch(null)).catch({})),
      (X = b(Y, {}, { coerceStoredValue: (e) => it.parse(e) })));
  }))();
}
var at, ot;
function st() {
  return (st = e(() => {
    (R(),
      K(),
      n(),
      ae(),
      Ue(),
      f(),
      Ee(),
      Te(),
      Ce(),
      Fe(),
      Ve(),
      A(),
      m(),
      h(),
      V(),
      Se(),
      je(),
      Z(),
      (at = C(u, (e, { get: t }) => {
        if (e === `chatgpt`) return t(xe);
        if (!t(Pe)) return;
        let n = t(O),
          {
            data: r,
            isPending: i,
            isFetching: a,
            refetch: o,
          } = t(D, { accountId: n, hostId: c, roots: [], productContext: e });
        return {
          entries: r == null ? void 0 : ve(r),
          isFetching: a,
          isLoading: r == null && (a || (n != null && i)),
          refetch: o,
        };
      })),
      (ot = H(u, (e, { scope: t, get: n }) => {
        let r = n(F),
          i = [`hosted-mcp-extension`, e, r],
          a = ({ hostedEntrypoint: t, hostedPluginId: n }) =>
            n === e.pluginId &&
            t?.app_id === e.appId &&
            t.tool_name === e.toolName &&
            t.resource_uri === e.resourceUri;
        return {
          queryKey: i,
          enabled: r != null,
          queryFn: async ({ signal: n }) => {
            if (r == null)
              throw Error(`App conversation requires an authenticated user`);
            let o = { accountId: e.accountId, userId: r },
              s = await tt(t, e),
              l;
            if ((n.throwIfAborted(), s != null)) {
              t.set(Oe, s, o);
              let e = t.query.snapshot(Ae, s),
                r = () => {
                  e.cancel();
                };
              n.addEventListener(`abort`, r, { once: !0 });
              try {
                await e.fetch();
              } catch (e) {
                if (
                  (n.throwIfAborted(),
                  !(e instanceof U) ||
                    (e.errorCode !== `conversation_deleted` &&
                      e.errorCode !== `history_disabled_conversation_expired`))
                )
                  throw e;
                ((l = s), (s = void 0));
              } finally {
                n.removeEventListener(`abort`, r);
              }
            }
            n.throwIfAborted();
            let u = t.query.snapshot(D, {
                accountId: e.accountId,
                hostId: c,
                roots: [],
                productContext: e.productContext,
              }),
              d = await He({
                scope: t,
                hostId: c,
                request: {
                  appUri: `connectors://${e.appId}`,
                  chatGptThreadId: s ?? null,
                  linkId: e.linkId,
                  productSku: e.productContext === `codex` ? `CODEX` : `TPP`,
                  template: e.resourceUri,
                  toolName: e.toolName,
                  toolInput: {},
                },
                mode: `fullscreen`,
                accountId: e.accountId,
                accountSource: `apps`,
                signal: n,
              }),
              f = ne(),
              p = {
                ...d.mcpAppHostAdapter,
                retain: (n, r) => {
                  let o = be(n, i),
                    s = !1,
                    c = () => {
                      queueMicrotask(() => {
                        s || ge(n, r);
                      });
                    },
                    l = t.watch(({ get: t }) => {
                      let n = t(Be, {
                        accountId: e.accountId,
                        userId: e.userId,
                        appId: e.appId,
                      });
                      (t(at, e.productContext)?.entries?.some(a) === !1 ||
                        (n ?? void 0) !== e.linkId) &&
                        c();
                    });
                  return () => {
                    ((s = !0), l(), o());
                  };
                },
                dispose: () => {
                  if (t.queryClient.getQueryData(i)?.mcpAppId === f) {
                    let e = u.getData();
                    e != null && !ve(e).some(a)
                      ? t.queryClient.removeQueries({ queryKey: i, exact: !0 })
                      : t.queryClient.resetQueries({ queryKey: i, exact: !0 });
                  }
                },
              };
            return {
              historyRequestIdentity: o,
              recoveredConversationId: l,
              result: { ...d, mcpAppHostAdapter: p },
              mcpAppId: f,
              conversationId: y(s ?? fe()),
            };
          },
          gcTime: 0,
          refetchOnMount: !1,
          refetchOnReconnect: !1,
          refetchOnWindowFocus: !1,
          retry: !1,
          staleTime: 1 / 0,
        };
      })));
  }))();
}
function ct(e) {
  let t = (0, ut.c)(15),
    { productContext: n, UnavailableState: r } = e,
    { server: i, toolName: a } = le(),
    { isLoading: o } = l(),
    s = q(O),
    c = q(ie),
    u = q(F),
    d = te(at, n),
    f;
  t[0] !== d?.entries || t[1] !== i || t[2] !== a
    ? ((f = d?.entries?.find((e) => {
        let { hostedEntrypoint: t } = e;
        return t?.app_id === i && t?.tool_name === a;
      })),
      (t[0] = d?.entries),
      (t[1] = i),
      (t[2] = a),
      (t[3] = f))
    : (f = t[3]);
  let p = f;
  if (s == null || c == null || u == null || p?.hostedEntrypoint == null) {
    let e =
        s == null || c == null || u == null
          ? o
          : d?.isLoading === !0 || d?.isFetching === !0,
      n;
    t[4] === d
      ? (n = t[5])
      : ((n = () => void d?.refetch()), (t[4] = d), (t[5] = n));
    let r;
    return (
      t[6] !== e || t[7] !== n
        ? ((r = (0, Q.jsx)(Ge, { isLoading: e, onRetry: n })),
          (t[6] = e),
          (t[7] = n),
          (t[8] = r))
        : (r = t[8]),
      r
    );
  }
  let m;
  return (
    t[9] !== r || t[10] !== s || t[11] !== p || t[12] !== n || t[13] !== c
      ? ((m = (0, Q.jsx)(lt, {
          accountId: s,
          userId: c,
          entry: p,
          productContext: n,
          UnavailableState: r,
        })),
        (t[9] = r),
        (t[10] = s),
        (t[11] = p),
        (t[12] = n),
        (t[13] = c),
        (t[14] = m))
      : (m = t[14]),
    m
  );
}
function lt(e) {
  let n = (0, ut.c)(78),
    {
      accountId: r,
      userId: i,
      entry: a,
      productContext: s,
      UnavailableState: l,
    } = e,
    u = W(o),
    { hash: d } = oe(),
    f = ue(d.slice(1)),
    { hostedEntrypoint: p, hostedPluginId: m } = a,
    h;
  n[0] !== r || n[1] !== p.app_id || n[2] !== i
    ? ((h = { accountId: r, userId: i, appId: p.app_id }),
      (n[0] = r),
      (n[1] = p.app_id),
      (n[2] = i),
      (n[3] = h))
    : (h = n[3]);
  let g = te(Be, h) ?? void 0,
    _;
  n[4] !== r ||
  n[5] !== p.app_id ||
  n[6] !== p.resource_uri ||
  n[7] !== p.tool_name ||
  n[8] !== m ||
  n[9] !== s ||
  n[10] !== g ||
  n[11] !== i
    ? ((_ = {
        accountId: r,
        userId: i,
        appId: p.app_id,
        linkId: g,
        toolName: p.tool_name,
        resourceUri: p.resource_uri,
        pluginId: m,
        productContext: s,
      }),
      (n[4] = r),
      (n[5] = p.app_id),
      (n[6] = p.resource_uri),
      (n[7] = p.tool_name),
      (n[8] = m),
      (n[9] = s),
      (n[10] = g),
      (n[11] = i),
      (n[12] = _))
    : (_ = n[12]);
  let v = _,
    { data: y, error: b, isFetching: x, refetch: S } = te(ot, v);
  if (y == null) {
    let e;
    n[13] === v
      ? (e = n[14])
      : ((e = JSON.stringify(v)), (n[13] = v), (n[14] = e));
    let t;
    n[15] === S
      ? (t = n[16])
      : ((t = () => {
          S();
        }),
        (n[15] = S),
        (n[16] = t));
    let r;
    return (
      n[17] !== l || n[18] !== b || n[19] !== x || n[20] !== e || n[21] !== t
        ? ((r = (0, Q.jsx)(
            l,
            { error: b, hostId: c, isLoading: x, onRetry: t },
            e,
          )),
          (n[17] = l),
          (n[18] = b),
          (n[19] = x),
          (n[20] = e),
          (n[21] = t),
          (n[22] = r))
        : (r = n[22]),
      r
    );
  }
  let C = we,
    w = y.mcpAppId,
    T;
  n[23] !== y.conversationId ||
  n[24] !== u.value.pathname ||
  n[25] !== u.value.routeTemplate ||
  n[26] !== u.value.search
    ? ((T = {
        pathname: u.value.pathname,
        routeTemplate: u.value.routeTemplate,
        search: u.value.search,
        routeKind: `chatgpt-thread`,
        conversationId: y.conversationId,
      }),
      (n[23] = y.conversationId),
      (n[24] = u.value.pathname),
      (n[25] = u.value.routeTemplate),
      (n[26] = u.value.search),
      (n[27] = T))
    : (T = n[27]);
  let E = Ne,
    D = ze,
    O;
  n[28] === y.conversationId
    ? (O = n[29])
    : ((O = ee(y.conversationId)), (n[28] = y.conversationId), (n[29] = O));
  let k = y.result.widget.name || p.title,
    A;
  n[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = [{ type: `text`, text: `The user is viewing this app.` }]),
      (n[30] = A))
    : (A = n[30]);
  let j = f == null ? `/` : t(f),
    M;
  n[31] !== p.app_id ||
  n[32] !== p.resource_uri ||
  n[33] !== p.tool_name ||
  n[34] !== m ||
  n[35] !== j
    ? ((M = {
        app_id: p.app_id,
        plugin_id: m,
        tool_name: p.tool_name,
        resource_uri: p.resource_uri,
        path: j,
      }),
      (n[31] = p.app_id),
      (n[32] = p.resource_uri),
      (n[33] = p.tool_name),
      (n[34] = m),
      (n[35] = j),
      (n[36] = M))
    : (M = n[36]);
  let N;
  n[37] !== p.app_id || n[38] !== k || n[39] !== A || n[40] !== M
    ? ((N = {
        id: p.app_id,
        kind: `context`,
        untrusted: !0,
        server: `codex_apps`,
        sourceName: k,
        content: A,
        structuredContent: M,
      }),
      (n[37] = p.app_id),
      (n[38] = k),
      (n[39] = A),
      (n[40] = M),
      (n[41] = N))
    : (N = n[41]);
  let P;
  n[42] !== y.historyRequestIdentity ||
  n[43] !== y.recoveredConversationId ||
  n[44] !== v ||
  n[45] !== u
    ? ((P = (e) => {
        (u.set(Oe, e, y.historyRequestIdentity),
          nt(u, v, e, y.recoveredConversationId));
      }),
      (n[42] = y.historyRequestIdentity),
      (n[43] = y.recoveredConversationId),
      (n[44] = v),
      (n[45] = u),
      (n[46] = P))
    : (P = n[46]);
  let F = y.result.widget.name || p.title,
    I = p.global_header === !0,
    L;
  n[47] !== p.app_id || n[48] !== m
    ? ((L = {
        hostId: c,
        server: p.app_id,
        connectorId: p.app_id,
        pluginId: m,
      }),
      (n[47] = p.app_id),
      (n[48] = m),
      (n[49] = L))
    : (L = n[49]);
  let R;
  n[50] !== y.conversationId ||
  n[51] !== y.mcpAppId ||
  n[52] !== y.result ||
  n[53] !== p.app_id ||
  n[54] !== m
    ? ((R = (0, Q.jsx)(Ze, {
        appId: p.app_id,
        conversationId: y.conversationId,
        pluginId: m,
        mcpAppId: y.mcpAppId,
        result: y.result,
      })),
      (n[50] = y.conversationId),
      (n[51] = y.mcpAppId),
      (n[52] = y.result),
      (n[53] = p.app_id),
      (n[54] = m),
      (n[55] = R))
    : (R = n[55]);
  let z;
  n[56] !== y.mcpAppId ||
  n[57] !== F ||
  n[58] !== I ||
  n[59] !== L ||
  n[60] !== R
    ? ((z = (0, Q.jsx)(Je, {
        title: F,
        globalHeader: I,
        source: L,
        mcpAppId: y.mcpAppId,
        children: R,
      })),
      (n[56] = y.mcpAppId),
      (n[57] = F),
      (n[58] = I),
      (n[59] = L),
      (n[60] = R),
      (n[61] = z))
    : (z = n[61]);
  let B;
  n[62] !== N || n[63] !== P || n[64] !== z
    ? ((B = {
        mcpAppContext: N,
        onServerThreadIdChange: P,
        fullscreenContent: z,
      }),
      (n[62] = N),
      (n[63] = P),
      (n[64] = z),
      (n[65] = B))
    : (B = n[65]);
  let V;
  n[66] !== D || n[67] !== B || n[68] !== O
    ? ((V = (0, Q.jsx)(D, {
        conversationId: O,
        isTemporaryChat: !1,
        sharedConversationId: null,
        workspace: B,
      })),
      (n[66] = D),
      (n[67] = B),
      (n[68] = O),
      (n[69] = V))
    : (V = n[69]);
  let H;
  n[70] !== E || n[71] !== V
    ? ((H = (0, Q.jsx)(E, { children: V })),
      (n[70] = E),
      (n[71] = V),
      (n[72] = H))
    : (H = n[72]);
  let U;
  return (
    n[73] !== C || n[74] !== y.mcpAppId || n[75] !== H || n[76] !== T
      ? ((U = (0, Q.jsx)(C, { route: T, children: H }, w)),
        (n[73] = C),
        (n[74] = y.mcpAppId),
        (n[75] = H),
        (n[76] = T),
        (n[77] = U))
      : (U = n[77]),
    U
  );
}
var ut, Q;
function dt() {
  return (dt = e(() => {
    ((ut = G()),
      R(),
      K(),
      k(),
      n(),
      ae(),
      T(),
      Ke(),
      et(),
      qe(),
      Ve(),
      De(),
      S(),
      ye(),
      h(),
      Re(),
      f(),
      je(),
      Z(),
      st(),
      (Q = L()));
  }))();
}
function ft() {
  let e = (0, ht.c)(3),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = { path: me, caseSensitive: !0 }), (e[0] = t))
    : (t = e[0]);
  let n = se(t) == null ? `chatgpt` : `codex`,
    r;
  return (
    e[1] === n
      ? (r = e[2])
      : ((r = (0, $.jsx)(Xe, {
          hostedView: (0, $.jsx)(ct, {
            productContext: n,
            UnavailableState: pt,
          }),
        })),
        (e[1] = n),
        (e[2] = r)),
    r
  );
}
function pt(e) {
  let t = (0, ht.c)(22),
    { error: n, hostId: r, isLoading: i, onRetry: a } = e,
    o = W(u),
    [s, c] = (0, gt.useState)(null),
    l;
  t[0] === n
    ? (l = t[1])
    : ((l = (n instanceof We && n.connectorId?.trim()) || null),
      (t[0] = n),
      (t[1] = l));
  let d = l,
    f;
  t[2] === s
    ? (f = t[3])
    : ((f = () => () => s?.abort()), (t[2] = s), (t[3] = f));
  let p;
  (t[4] !== s || t[5] !== d || t[6] !== r
    ? ((p = [s, d, r]), (t[4] = s), (t[5] = d), (t[6] = r), (t[7] = p))
    : (p = t[7]),
    (0, gt.useEffect)(f, p));
  let m;
  t[8] === d
    ? (m = t[9])
    : ((m =
        d == null
          ? void 0
          : (0, $.jsx)(v, {
              id: `openaiMcpCapabilities.unavailable.connectDescription`,
              defaultMessage: `Connect this app to open it`,
              description: `Recovery guidance when a hosted MCP app needs a connection before it can open`,
            })),
      (t[8] = d),
      (t[9] = m));
  let h;
  t[10] !== s ||
  t[11] !== d ||
  t[12] !== r ||
  t[13] !== i ||
  t[14] !== a ||
  t[15] !== o
    ? ((h =
        d == null
          ? void 0
          : (0, $.jsx)(g, {
              color: `secondary`,
              disabled: s != null || i,
              loading: s != null || i,
              onClick: () => {
                let e = new AbortController();
                (c(e),
                  ke(o, {
                    connectorId: d,
                    hostId: r,
                    oauthPresentation: `popup`,
                    payload: void 0,
                    signal: e.signal,
                  })
                    .then((t) => {
                      let { didConnect: n } = t;
                      n && !e.signal.aborted && a();
                    })
                    .catch(mt)
                    .finally(() => c(null)));
              },
              children: (0, $.jsx)(v, {
                id: `openaiMcpCapabilities.unavailable.connect`,
                defaultMessage: `Connect`,
                description: `Button that opens the existing connection flow for a hosted MCP app`,
              }),
            })),
      (t[10] = s),
      (t[11] = d),
      (t[12] = r),
      (t[13] = i),
      (t[14] = a),
      (t[15] = o),
      (t[16] = h))
    : (h = t[16]);
  let _;
  return (
    t[17] !== i || t[18] !== a || t[19] !== m || t[20] !== h
      ? ((_ = (0, $.jsx)(Ge, {
          isLoading: i,
          onRetry: a,
          description: m,
          actions: h,
        })),
        (t[17] = i),
        (t[18] = a),
        (t[19] = m),
        (t[20] = h),
        (t[21] = _))
      : (_ = t[21]),
    _
  );
}
function mt() {}
var ht, gt, $;
function _t() {
  return (_t = e(() => {
    ((ht = G()),
      R(),
      (gt = P()),
      x(),
      k(),
      Me(),
      _e(),
      w(),
      qe(),
      Ye(),
      m(),
      Ue(),
      dt(),
      ($ = L()));
  }))();
}
_t();
export { ft as ChatGptMcpExtensionGlobalViewPage };
//# sourceMappingURL=chatgpt-mcp-extension-view-page-4fe7a6619aec.js.map
