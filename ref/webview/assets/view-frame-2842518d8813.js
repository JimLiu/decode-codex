import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  APt as n,
  ASt as r,
  Ayt as i,
  CSt as a,
  CTt as o,
  D$ as s,
  DSt as ee,
  FOt as c,
  G6t as l,
  GJt as te,
  HMt as u,
  Hcn as ne,
  Hdn as d,
  IOt as re,
  Idn as ie,
  KJt as f,
  KNt as p,
  LOt as ae,
  M$ as m,
  ME as oe,
  MKt as h,
  NPt as g,
  Ndn as _,
  Nin as se,
  O5t as ce,
  OSt as le,
  Oin as ue,
  P$ as v,
  P7t as de,
  PE as fe,
  Qcn as y,
  ROt as pe,
  Rdn as b,
  Sdn as me,
  Ucn as x,
  Uyt as he,
  WMt as ge,
  Y5t as _e,
  ZRt as S,
  _7t as ve,
  _dn as ye,
  c8t as be,
  cE as xe,
  cfn as C,
  d8t as Se,
  eln as Ce,
  f7t as we,
  fMt as w,
  gHt as Te,
  gMt as Ee,
  hMt as T,
  i7t as De,
  l1t as Oe,
  lE as ke,
  lMt as Ae,
  m7t as je,
  n7t as Me,
  o1t as E,
  pMt as Ne,
  sfn as D,
  t8t as Pe,
  uMt as Fe,
  udn as Ie,
  vYt as O,
  wSt as Le,
  xSt as k,
  ySt as Re,
  yTt as A,
} from "./app-shared-122c56612a72.js";
import {
  Ept as ze,
  Fpt as Be,
  Hgn as j,
  Ipt as Ve,
  Lpt as He,
  Lvn as Ue,
  Npt as M,
  Ont as We,
  Opt as Ge,
  S_t as Ke,
  Ugn as qe,
  _nt as N,
  b_t as Je,
  bnt as Ye,
  cPn as Xe,
  fBt as Ze,
  fPn as Qe,
  hPn as P,
  mBt as $e,
  mnt as et,
  oPn as tt,
  pBt as nt,
  pPn as rt,
  rPn as it,
  tPn as at,
  wgn as ot,
  ygn as st,
  zvn as ct,
} from "./app-initial-69cd8dbddec5.js";
import { n as lt, r as F, t as ut } from "./resource-27ea7383abad.js";
import {
  a as dt,
  i as ft,
  n as pt,
  o as mt,
  r as I,
  t as ht,
} from "./view-queries-c99382c515df.js";
import {
  S as gt,
  a as _t,
  i as vt,
  l as yt,
  o as bt,
  r as xt,
  t as St,
  u as L,
  x as Ct,
} from "./widget-94a87e9874c1.js";
function wt(e) {
  let t = (0, Et.c)(21),
    { view: n, threadId: r, result: i, fullSurface: a, children: o } = e,
    s = je(te),
    ee;
  t[0] !== r || t[1] !== n
    ? ((ee = pt({ view: n, threadId: r })), (t[0] = r), (t[1] = n), (t[2] = ee))
    : (ee = t[2]);
  let c = ee,
    l = ve(Be, c),
    u = (0, R.useRef)(null),
    [ne, d] = (0, R.useState)(!1),
    [re, ie] = (0, R.useState)(null),
    f;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = () => () => u.current?.abort()), (t[3] = f))
    : (f = t[3]);
  let p;
  (t[4] === l ? (p = t[5]) : ((p = [l]), (t[4] = l), (t[5] = p)),
    (0, R.useEffect)(f, p));
  let ae;
  t[6] === i
    ? (ae = t[7])
    : ((ae = Dt.safeParse(i).data?._meta._codex_apps.connector_auth_failure),
      (t[6] = i),
      (t[7] = ae));
  let m = ae;
  if (
    l?.kind !== `connector` ||
    m == null ||
    m.connector_id !== l.connectorId ||
    m.link_id !== l.targetId ||
    i === re
  )
    return o;
  let h = a ? `large` : `compact`,
    g;
  t[8] !== m ||
  t[9] !== c ||
  t[10] !== l ||
  t[11] !== i ||
  t[12] !== s ||
  t[13] !== r ||
  t[14] !== n
    ? ((g = () => {
        if (u.current != null) return;
        let e = new AbortController();
        ((u.current = e),
          d(!0),
          Qe(
            { operation: `App reconnection`, starting: `Reconnecting app` },
            { hostId: n.hostId, connectorId: m.connector_id, threadId: r },
            async (t) => {
              let r = await P(s, {
                connectorId: m.connector_id,
                hostId: n.hostId,
                signal: e.signal,
                payload: {
                  requireAuth: !0,
                  reauthLinkId: m.link_id,
                  authReason: m.auth_reason ?? `missing_link`,
                  requestedScopes: m.requested_scopes,
                },
                beforeConnect: async () =>
                  s.get(He, { context: c, identity: l }) === `current`,
              });
              return (
                t(
                  r.didConnect
                    ? `App reconnected`
                    : `App reconnection did not complete`,
                ),
                r
              );
            },
            { signal: e.signal },
          )
            .then((t) => {
              let { didConnect: n } = t;
              n && !e.signal.aborted && ie(i ?? null);
            })
            .catch(Tt)
            .finally(() => {
              ((u.current = null), d(!1));
            }));
      }),
      (t[8] = m),
      (t[9] = c),
      (t[10] = l),
      (t[11] = i),
      (t[12] = s),
      (t[13] = r),
      (t[14] = n),
      (t[15] = g))
    : (g = t[15]);
  let _;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, z.jsx)(se, {
        id: `codex.mcpApp.reconnect`,
        defaultMessage: `Reconnect`,
        description: `Button opening the existing app connection dialog`,
      })),
      (t[16] = _))
    : (_ = t[16]);
  let ce;
  return (
    t[17] !== ne || t[18] !== h || t[19] !== g
      ? ((ce = (0, z.jsx)(oe, {
          color: `secondary`,
          size: h,
          loading: ne,
          disabled: ne,
          onClick: g,
          children: _,
        })),
        (t[17] = ne),
        (t[18] = h),
        (t[19] = g),
        (t[20] = ce))
      : (ce = t[20]),
    ce
  );
}
function Tt() {}
var Et, R, z, Dt;
function B() {
  return (B = e(() => {
    ((Et = D()),
      we(),
      (R = C()),
      ue(),
      Ie(),
      M(),
      rt(),
      fe(),
      Xe(),
      f(),
      I(),
      (z = Ce()),
      (Dt = b({
        isError: _(!0),
        _meta: b({
          _codex_apps: b({
            connector_auth_failure: b({
              is_auth_failure: _(!0),
              connector_id: d().min(1),
              link_id: d().min(1),
              auth_reason: ye([
                `missing_link`,
                `oauth_upgrade_required`,
                `reauthentication_required`,
              ]).optional(),
              requested_scopes: me(d()).optional(),
              connection_consent: ie().optional(),
            }),
          }),
        }),
      })));
  }))();
}
function V(e) {
  let i = (0, Nt.c)(181),
    {
      recipient: o,
      panelTabId: c,
      className: te,
      autoFocus: u,
      contentContainer: d,
      globalSurface: ie,
      fullSurface: f,
      inheritHostBackground: p,
      modalOpen: oe,
      hostToolCallMetadata: h,
      hostToolResultMetadata: g,
      inDialog: _,
      onRequestClose: se,
      onOpenLink: le,
      onToolCall: ue,
      deepLink: v,
      mcpAppId: de,
      lifetime: fe,
      readHostResource: y,
      resolveHostResourceSubscriptionPath: b,
      sourceThreadId: me,
      writeHostResource: x,
      toolArguments: he,
      toolCallPriorities: _e,
      toolResult: S,
      useHostThread: ye,
      viewParamsOverride: xe,
      view: C,
    } = e,
    Ce = o === void 0 ? null : o,
    we = ie !== void 0 && ie,
    w = f === void 0 || f,
    Ee = _ !== void 0 && _,
    T = he === void 0 ? Lt : he,
    E = je(s),
    D;
  i[0] === de ? (D = i[1]) : ((D = () => de ?? Oe()), (i[0] = de), (i[1] = D));
  let [Ie] = (0, Pt.useState)(D),
    O = de ?? Ie,
    k = ve(qe, C.icon),
    A = Me(),
    ze = De(),
    Be;
  i[2] !== C.server || i[3] !== C.tool.name
    ? ((Be = l(C.server, C.tool.name)),
      (i[2] = C.server),
      (i[3] = C.tool.name),
      (i[4] = Be))
    : (Be = i[4]);
  let j = Be,
    Ue = A.pathname === j,
    M = (0, Pt.useRef)(null),
    We =
      E.value.routeKind === `local-thread` ||
      E.value.routeKind === `remote-thread`,
    N,
    Je,
    Xe,
    Qe,
    P;
  if (
    i[5] !== We ||
    i[6] !== E.value ||
    i[7] !== me ||
    i[8] !== ye ||
    i[9] !== C
  ) {
    let e = We ? m(E.value) : null;
    ((P = me ?? e),
      (N = ye ? void 0 : (P ?? void 0)),
      (Xe = ve),
      (Qe = Ve),
      (Je = pt({ view: C, threadId: N })),
      (i[5] = We),
      (i[6] = E.value),
      (i[7] = me),
      (i[8] = ye),
      (i[9] = C),
      (i[10] = N),
      (i[11] = Je),
      (i[12] = Xe),
      (i[13] = Qe),
      (i[14] = P));
  } else ((N = i[10]), (Je = i[11]), (Xe = i[12]), (Qe = i[13]), (P = i[14]));
  let { error: $e } = Xe(Qe, Je),
    rt;
  i[15] !== N || i[16] !== C
    ? ((rt = { threadId: N, view: C }), (i[15] = N), (i[16] = C), (i[17] = rt))
    : (rt = i[17]);
  let { data: it, error: st, isPending: ct } = ve(ft, rt),
    F = $e ?? (it == null ? st : null),
    I = ct && $e == null,
    gt;
  i[18] !== h || i[19] !== O || i[20] !== N || i[21] !== T || i[22] !== C
    ? ((gt = {
        hostToolCallMetadata: h,
        mcpAppId: O,
        threadId: N,
        toolArguments: T,
        view: C,
      }),
      (i[18] = h),
      (i[19] = O),
      (i[20] = N),
      (i[21] = T),
      (i[22] = C),
      (i[23] = gt))
    : (gt = i[23]);
  let vt = gt,
    yt = S === void 0,
    bt;
  i[24] === yt
    ? (bt = i[25])
    : ((bt = { enabled: yt }), (i[24] = yt), (i[25] = bt));
  let {
      data: L,
      error: Tt,
      fetchStatus: Et,
      isFetched: R,
      isFetching: z,
      refetch: Dt,
    } = ve(dt, vt, bt),
    B;
  i[26] !== vt || i[27] !== S || i[28] !== E.query
    ? ((B = S === void 0 ? E.query.getOptions(dt, vt).queryKey : void 0),
      (i[26] = vt),
      (i[27] = S),
      (i[28] = E.query),
      (i[29] = B))
    : (B = i[29]);
  let V = B,
    zt = S === void 0 && R && Et !== `idle`,
    U = S === void 0 ? Tt : null,
    Bt;
  i[30] !== S || i[31] !== L || i[32] !== Tt
    ? ((Bt =
        S === void 0
          ? (Tt ??
            (L?.isError === !0
              ? Error(L.content.find(Ot)?.text || `MCP app launch failed`)
              : null))
          : null),
      (i[30] = S),
      (i[31] = L),
      (i[32] = Tt),
      (i[33] = Bt))
    : (Bt = i[33]);
  let W = Bt,
    Vt = S === void 0 ? L : S,
    Ht = lt(it?.resource),
    Ut;
  bb0: {
    let e;
    i[34] !== Vt || i[35] !== U
      ? ((e =
          U == null
            ? Vt
            : {
                isError: !0,
                content: [{ type: `text`, text: U.message }],
                structuredContent: { error: U.message },
              }),
        (i[34] = Vt),
        (i[35] = U),
        (i[36] = e))
      : (e = i[36]);
    let t = e;
    if (t == null || g == null) {
      Ut = t;
      break bb0;
    }
    let n;
    i[37] !== g || i[38] !== t._meta
      ? ((n = { ...t._meta, ...g }),
        (i[37] = g),
        (i[38] = t._meta),
        (i[39] = n))
      : (n = i[39]);
    let r;
    (i[40] !== t || i[41] !== n
      ? ((r = { ...t, _meta: n }), (i[40] = t), (i[41] = n), (i[42] = r))
      : (r = i[42]),
      (Ut = r));
  }
  let Wt = Ut;
  ge(`2957382457`);
  let Gt = ut({
      hasResourceError: F != null,
      isDilEnabled: !1,
      isResourceLoading: I,
      renderData: Ht,
      resourceUri: C.resourceUri,
      shouldRenderMcpApp: !0,
    }),
    Kt = Gt.kind === `html` ? Gt.renderData : null,
    qt;
  i[43] !== C.server || i[44] !== C.tool
    ? ((qt = Ae({ server: C.server, tool: C.tool })),
      (i[43] = C.server),
      (i[44] = C.tool),
      (i[45] = qt))
    : (qt = i[45]);
  let G = qt,
    Jt = P ?? O,
    Yt;
  i[46] === Jt ? (Yt = i[47]) : ((Yt = ce(Jt)), (i[46] = Jt), (i[47] = Yt));
  let K = Yt,
    Xt;
  i[48] !== K ||
  i[49] !== h ||
  i[50] !== G ||
  i[51] !== O ||
  i[52] !== ue ||
  i[53] !== N ||
  i[54] !== E ||
  i[55] !== _e ||
  i[56] !== C ||
  i[57] !== x
    ? ((Xt = async (e) => {
        let n = E.get(Ye, O)?.content.resourceIdentity ?? null,
          i = () => {
            if (E.get(He, n) !== `current`)
              throw Error(
                `MCP app identity changed before sending its request`,
              );
          };
        switch (e.method) {
          case `tools/call`: {
            let t = Ge(pe, e.params, `Invalid MCP tool call params`),
              a = r({
                toolScope:
                  C.toolScope ??
                  (G == null ? null : { kind: `connector`, connectorId: G }),
                server: C.server,
                toolName: t.name,
                toolArguments: t.arguments,
                tools: C.serverTools,
              }),
              o = Ge(ae, t.arguments ?? {}, `Invalid MCP tool arguments`),
              s = async () => {
                let e = Ct({
                  scope: E,
                  toolIdentity: a.codexAppsToolIdentity,
                  resourceIdentity: n,
                  toolArguments: o,
                });
                if (e != null) return e;
                let t = await at(E, C.hostId, C.server, a.name, o, {
                  hostToolCallMetadata:
                    C.toolScope != null && a.codexAppsResourceUri != null
                      ? {
                          _codex_apps: { resource_uri: a.codexAppsResourceUri },
                        }
                      : h,
                  requestOptions: {
                    priority: _e?.[a.name],
                    widget: { conversationId: K, mcpAppId: O },
                  },
                  threadId: N,
                  beforeRequest: i,
                });
                return Re({ isCodexAppsServer: Ne(C.server), toolResult: t });
              };
            return ue == null
              ? s()
              : ue({
                  identity: structuredClone(a.codexAppsToolIdentity),
                  arguments: structuredClone(o),
                  call: s,
                });
          }
          case `resources/read`: {
            let t = Ge(re, e.params, `Invalid MCP resource read params`);
            return (
              a({
                mcpAppScope: { originResourceUri: C.resourceUri },
                server: C.server,
                uri: t.uri,
              }),
              tt(
                E,
                C.hostId,
                {
                  server: C.server,
                  uri: t.uri,
                  threadId: N,
                  connectorId: G,
                  target: Fe(C),
                },
                { widget: { conversationId: K, mcpAppId: O } },
                i,
              )
            );
          }
          case Ze: {
            let n = Ge(nt, e.params, `Invalid MCP resource write params`),
              r = await x?.(n);
            if (r == null) throw Error(`Resource is not writable.`);
            return (
              t(E, Te, { feature: `resource_write`, action: r.outcome }),
              r
            );
          }
          case `tools/list`:
            return {
              tools: ee({
                connectorId: G,
                server: C.server,
                tools: C.serverTools,
              }),
            };
          case `resources/list`:
            return { resources: [] };
          case `resources/templates/list`:
            return { resourceTemplates: [] };
          case `prompts/list`:
            return { prompts: [] };
          default:
            throw Error(
              `Unsupported OpenAI MCP extension request: ${e.method}`,
            );
        }
      }),
      (i[48] = K),
      (i[49] = h),
      (i[50] = G),
      (i[51] = O),
      (i[52] = ue),
      (i[53] = N),
      (i[54] = E),
      (i[55] = _e),
      (i[56] = C),
      (i[57] = x),
      (i[58] = Xt))
    : (Xt = i[58]);
  let Zt = ke(Xt),
    Qt;
  i[59] !== v ||
  i[60] !== j ||
  i[61] !== A ||
  i[62] !== ze ||
  i[63] !== le ||
  i[64] !== E ||
  i[65] !== C
    ? ((Qt = (e) => {
        if (le?.(e)) return !0;
        let t = Se(e);
        if (t?.entrypoint !== `global`) return !1;
        let r = t.pluginId === `self`,
          i = E.get(n) ?? A;
        if (
          i.pathname !== j ||
          i.key !== A.key ||
          (t.toolName !== C.tool.name &&
            (!Ne(C.server) || t.toolName !== Le(C.tool)?.actionName))
        )
          return r;
        if (!r) {
          if (C.hostId !== `local`) return !1;
          if (Pe(t.pluginId) != null) {
            if (t.pluginId !== C.pluginId) return !1;
          } else if (
            kt(C) !== t.pluginId ||
            E.get(ot).some(
              (e) =>
                e.tool.name === t.toolName &&
                (e.hostId !== C.hostId || e.server !== C.server) &&
                kt(e) === t.pluginId,
            )
          )
            return !1;
        }
        let a = be.safeParse(i.state).data?.mcpAppDeepLink;
        M.current?.locationKey !== i.key &&
          (M.current = {
            locationKey: i.key,
            target: a == null && v != null && v.url !== `/` ? v.url : At(a),
          });
        let o = t.target ?? { path: [], query: [] },
          s = At(o);
        return (
          M.current.target !== s &&
            ((M.current.target = s),
            (0, Ft.flushSync)(() => {
              ze(
                { pathname: j, search: i.search, hash: i.hash },
                {
                  state: {
                    ...i.state,
                    entrypoint: `global`,
                    mcpAppDeepLink: o,
                  },
                },
              );
            })),
          !0
        );
      }),
      (i[59] = v),
      (i[60] = j),
      (i[61] = A),
      (i[62] = ze),
      (i[63] = le),
      (i[64] = E),
      (i[65] = C),
      (i[66] = Qt))
    : (Qt = i[66]);
  let $t = ke(Qt),
    en;
  i[67] !== N || i[68] !== E || i[69] !== C
    ? ((en = async () => {
        let e = await ht(E, { view: C, threadId: N }),
          t = lt(e.resource),
          n = t?.kind === `dil` ? t.htmlFallback : t;
        if (n?.kind !== `html`)
          throw Error(`The app returned an unsupported widget resource`);
        return { resource: n, resourceIdentity: e.identitySnapshot };
      }),
      (i[67] = N),
      (i[68] = E),
      (i[69] = C),
      (i[70] = en))
    : (en = i[70]);
  let tn = en,
    nn = w && !Ee ? void 0 : `inline`,
    q;
  i[71] === V
    ? (q = i[72])
    : ((q = V == null ? void 0 : (e) => Ke(e, V)), (i[71] = V), (i[72] = q));
  let J;
  i[73] !== V || i[74] !== E.queryClient
    ? ((J =
        V == null
          ? void 0
          : () => E.queryClient.removeQueries({ queryKey: V, exact: !0 })),
      (i[73] = V),
      (i[74] = E.queryClient),
      (i[75] = J))
    : (J = i[75]);
  let rn = fe === `app` ? void 0 : se,
    Y;
  i[76] === y
    ? (Y = i[77])
    : ((Y =
        y == null
          ? void 0
          : async (e) => {
              let t = await y(e);
              return t == null ? null : { contents: [{ ...t, uri: e.uri }] };
            }),
      (i[76] = y),
      (i[77] = Y));
  let X;
  i[78] === y
    ? (X = i[79])
    : ((X = y == null ? {} : { "openai/resource": {} }),
      (i[78] = y),
      (i[79] = X));
  let Z;
  i[80] === Ue
    ? (Z = i[81])
    : ((Z = Ue ? { "openai/selfDeepLinks": {} } : {}),
      (i[80] = Ue),
      (i[81] = Z));
  let Q;
  i[82] !== X || i[83] !== Z
    ? ((Q = { ...X, ...Z }), (i[82] = X), (i[83] = Z), (i[84] = Q))
    : (Q = i[84]);
  let an;
  i[85] === x
    ? (an = i[86])
    : ((an = x == null ? [] : [Ze]), (i[85] = x), (i[86] = an));
  let on;
  i[87] !== u ||
  i[88] !== Zt ||
  i[89] !== $t ||
  i[90] !== c ||
  i[91] !== nn ||
  i[92] !== q ||
  i[93] !== J ||
  i[94] !== rn ||
  i[95] !== Y ||
  i[96] !== Q ||
  i[97] !== an
    ? ((on = {
        panelTabId: c,
        autoFocus: u,
        displayMode: nn,
        retain: q,
        dispose: J,
        onOpenLink: $t,
        onRequestClose: rn,
        readHostResource: Y,
        experimentalCapabilities: Q,
        forwardedRequestMethods: an,
        handleRequest: Zt,
      }),
      (i[87] = u),
      (i[88] = Zt),
      (i[89] = $t),
      (i[90] = c),
      (i[91] = nn),
      (i[92] = q),
      (i[93] = J),
      (i[94] = rn),
      (i[95] = Y),
      (i[96] = Q),
      (i[97] = an),
      (i[98] = on))
    : (on = i[98]);
  let sn = on,
    cn;
  i[99] !== Kt || i[100] !== I || i[101] !== F
    ? ((cn = { data: Kt, error: F, isLoading: I }),
      (i[99] = Kt),
      (i[100] = I),
      (i[101] = F),
      (i[102] = cn))
    : (cn = i[102]);
  let ln = cn,
    un = w && !Ee ? It : et,
    dn = F ?? W,
    fn = I || (zt && z),
    pn;
  i[103] !== ln || i[104] !== dn || i[105] !== fn
    ? ((pn = { ...ln, error: dn, isLoading: fn }),
      (i[103] = ln),
      (i[104] = dn),
      (i[105] = fn),
      (i[106] = pn))
    : (pn = i[106]);
  let $;
  i[107] !== W ||
  i[108] !== N ||
  i[109] !== Dt ||
  i[110] !== E ||
  i[111] !== C ||
  i[112] !== F
    ? (($ = () => {
        (W != null && Dt({ cancelRefetch: !1 }),
          (F != null || W == null) && mt(E, { threadId: N, view: C }));
      }),
      (i[107] = W),
      (i[108] = N),
      (i[109] = Dt),
      (i[110] = E),
      (i[111] = C),
      (i[112] = F),
      (i[113] = $))
    : ($ = i[113]);
  let mn;
  i[114] !== w ||
  i[115] !== z ||
  i[116] !== S ||
  i[117] !== L ||
  i[118] !== N ||
  i[119] !== C
    ? ((mn = (e) =>
        S === void 0 && !z
          ? (0, H.jsx)(wt, {
              view: C,
              threadId: N,
              result: L,
              fullSurface: w,
              children: e,
            })
          : e),
      (i[114] = w),
      (i[115] = z),
      (i[116] = S),
      (i[117] = L),
      (i[118] = N),
      (i[119] = C),
      (i[120] = mn))
    : (mn = i[120]);
  let hn;
  i[121] !== w ||
  i[122] !== un ||
  i[123] !== W ||
  i[124] !== O ||
  i[125] !== pn ||
  i[126] !== $ ||
  i[127] !== mn ||
  i[128] !== C.title
    ? ((hn = (0, H.jsx)(_t, {
        hostDisplayModes: un,
        error: W,
        resource: pn,
        fullSurface: w,
        mcpAppId: O,
        pluginName: C.title,
        onRetryResourceRead: $,
        renderErrorActions: mn,
        presentation: `inline`,
      })),
      (i[121] = w),
      (i[122] = un),
      (i[123] = W),
      (i[124] = O),
      (i[125] = pn),
      (i[126] = $),
      (i[127] = mn),
      (i[128] = C.title),
      (i[129] = hn))
    : (hn = i[129]);
  let gn = hn,
    _n;
  i[130] === O
    ? (_n = i[131])
    : ((_n = (0, H.jsx)(St, { isInlineRequested: !0, mcpAppId: O })),
      (i[130] = O),
      (i[131] = _n));
  let vn;
  i[132] === C.hostId
    ? (vn = i[133])
    : ((vn = () => ({ kind: `app-server`, hostId: C.hostId })),
      (i[132] = C.hostId),
      (i[133] = vn));
  let yn = it?.identitySnapshot ?? null,
    bn;
  i[134] !== C.resourceUri || i[135] !== C.tool.name
    ? ((bn = { originResourceUri: C.resourceUri, originTool: C.tool.name }),
      (i[134] = C.resourceUri),
      (i[135] = C.tool.name),
      (i[136] = bn))
    : (bn = i[136]);
  let xn = C.pluginId ?? C.hostedPluginId,
    Sn = v ?? (Ue ? Rt : null),
    Cn = Ee ? Mt : jt,
    wn;
  i[137] === k
    ? (wn = i[138])
    : ((wn =
        k == null
          ? null
          : {
              knownAppId: k.connectorId,
              logoUrl: k.logoUrl,
              logoDarkUrl: k.logoDarkUrl,
            }),
      (i[137] = k),
      (i[138] = wn));
  let Tn = Wt ?? null,
    En;
  i[139] !== K ||
  i[140] !== w ||
  i[141] !== we ||
  i[142] !== un ||
  i[143] !== p ||
  i[144] !== fe ||
  i[145] !== sn ||
  i[146] !== O ||
  i[147] !== oe ||
  i[148] !== Ce ||
  i[149] !== tn ||
  i[150] !== b ||
  i[151] !== ln ||
  i[152] !== vn ||
  i[153] !== yn ||
  i[154] !== bn ||
  i[155] !== xn ||
  i[156] !== Sn ||
  i[157] !== Cn ||
  i[158] !== wn ||
  i[159] !== Tn ||
  i[160] !== T ||
  i[161] !== C.hostId ||
  i[162] !== C.server ||
  i[163] !== C.title ||
  i[164] !== xe
    ? ((En = (0, H.jsx)(xt, {
        getNewThreadDestination: vn,
        resourceIdentity: yn,
        resource: ln,
        hostDisplayModes: un,
        recipient: Ce,
        conversationId: K,
        fullSurface: w,
        inheritHostBackground: p,
        hostId: C.hostId,
        hostedInThreadScrollLayout: !1,
        lifetime: fe,
        mcpAppId: O,
        mcpAppScope: bn,
        sourceName: C.title,
        mcpServerStatuses: void 0,
        modalOpen: oe,
        pluginId: xn,
        deepLink: Sn,
        mcpAppHostAdapter: sn,
        refetchResource: tn,
        Frame: Cn,
        resolveResourceWatchPath: b,
        server: C.server,
        appIcon: wn,
        sidePanelTitle: C.title,
        title: C.title,
        globalSurface: we,
        toolArguments: T,
        toolResult: Tn,
        viewParamsOverride: xe,
      })),
      (i[139] = K),
      (i[140] = w),
      (i[141] = we),
      (i[142] = un),
      (i[143] = p),
      (i[144] = fe),
      (i[145] = sn),
      (i[146] = O),
      (i[147] = oe),
      (i[148] = Ce),
      (i[149] = tn),
      (i[150] = b),
      (i[151] = ln),
      (i[152] = vn),
      (i[153] = yn),
      (i[154] = bn),
      (i[155] = xn),
      (i[156] = Sn),
      (i[157] = Cn),
      (i[158] = wn),
      (i[159] = Tn),
      (i[160] = T),
      (i[161] = C.hostId),
      (i[162] = C.server),
      (i[163] = C.title),
      (i[164] = xe),
      (i[165] = En))
    : (En = i[165]);
  let Dn;
  i[166] !== d ||
  i[167] !== Gt.kind ||
  i[168] !== zt ||
  i[169] !== W ||
  i[170] !== gn
    ? ((Dn = d == null ? gn : (0, Ft.createPortal)(gn, d)),
      (i[166] = d),
      (i[167] = Gt.kind),
      (i[168] = zt),
      (i[169] = W),
      (i[170] = gn),
      (i[171] = Dn))
    : (Dn = i[171]);
  let On;
  i[172] !== _n || i[173] !== En || i[174] !== Dn
    ? ((On = (0, H.jsxs)(H.Fragment, { children: [_n, En, Dn] })),
      (i[172] = _n),
      (i[173] = En),
      (i[174] = Dn),
      (i[175] = On))
    : (On = i[175]);
  let kn = On,
    An;
  i[176] === te
    ? (An = i[177])
    : ((An = ne(`relative h-full min-h-0`, te)), (i[176] = te), (i[177] = An));
  let jn;
  return (
    i[178] !== kn || i[179] !== An
      ? ((jn = (0, H.jsx)(`div`, {
          "data-mcp-app-portal-target": `true`,
          className: An,
          children: kn,
        })),
        (i[178] = kn),
        (i[179] = An),
        (i[180] = jn))
      : (jn = i[180]),
    jn
  );
}
function Ot(e) {
  return e.type === `text`;
}
function kt(e) {
  let t =
    e.pluginId ??
    (Ne(e.server) ? Ae({ server: e.server, tool: e.tool }) : e.server);
  if (t == null) return null;
  let n = Pe(t);
  return n == null ? t : t.slice(0, -(n.length + 1));
}
function At(e) {
  return JSON.stringify([e?.path ?? [], e?.query ?? []]);
}
function jt(e) {
  let t = (0, Nt.c)(4),
    { allowGlobalHost: n, sessionId: r } = e,
    i = n === void 0 || n,
    a = ve(zt, r) === !1,
    o;
  return (
    t[0] !== i || t[1] !== r || t[2] !== a
      ? ((o = (0, H.jsx)(yt, {
          isAccessRevoked: a,
          allowGlobalHost: i,
          sessionId: r,
        })),
        (t[0] = i),
        (t[1] = r),
        (t[2] = a),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function Mt(e) {
  let t = (0, Nt.c)(2),
    { sessionId: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, H.jsx)(jt, { allowGlobalHost: !1, sessionId: n })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var Nt, Pt, Ft, H, It, Lt, Rt, zt;
function U() {
  return (U = e(() => {
    ((Nt = D()),
      h(),
      $e(),
      x(),
      we(),
      O(),
      (Pt = C()),
      (Ft = y()),
      _e(),
      M(),
      Ee(),
      w(),
      gt(),
      Ue(),
      k(),
      ze(),
      L(),
      F(),
      bt(),
      Je(),
      le(),
      N(),
      vt(),
      g(),
      S(),
      A(),
      v(),
      he(),
      p(),
      u(),
      xe(),
      j(),
      it(),
      B(),
      c(),
      st(),
      I(),
      (H = Ce()),
      (It = [`fullscreen`]),
      (Lt = {}),
      (Rt = { url: `/` }),
      (zt = de(i, (e, { get: t, scope: n }) => {
        let r = t(We, e),
          i = r == null ? null : t(Ye, r.sourceMcpAppId)?.content;
        if (i == null || !ct(n.get, i.server)) return !1;
        let { data: a } = t(o, i.hostId);
        return a?.data.some(
          ({ name: e, tools: t }) =>
            e === i.server &&
            T(t).some(
              (e) =>
                e.name === i.mcpAppScope.originTool &&
                E(e._meta) === i.mcpAppScope.originResourceUri,
            ),
        );
      })));
  }))();
}
export { U as n, V as t };
//# sourceMappingURL=view-frame-2842518d8813.js.map
