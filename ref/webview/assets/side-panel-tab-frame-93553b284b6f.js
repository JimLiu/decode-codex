import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $6t as t,
  $Rt as n,
  APt as r,
  D$ as i,
  Dqt as a,
  F7t as o,
  G7t as s,
  GJt as c,
  KJt as l,
  KNt as u,
  MKt as d,
  N$ as f,
  NPt as p,
  O5t as m,
  P$ as h,
  Uyt as g,
  ZRt as _,
  _7t as v,
  cfn as y,
  d8t as b,
  eln as x,
  f7t as S,
  gHt as C,
  l1t as ee,
  m7t as w,
  sfn as T,
  vYt as E,
  zyt as D,
} from "./app-shared-122c56612a72.js";
import {
  $In as O,
  Egn as te,
  Gin as k,
  HIn as A,
  Ktt as j,
  QN as M,
  Rgn as N,
  Vgn as P,
  Win as ne,
  Ytt as re,
  ZN as F,
  dBt as ie,
  jgn as ae,
  lBt as oe,
  nnt as I,
  rnt as se,
  tnt as L,
  vgn as R,
  ygn as z,
} from "./app-initial-69cd8dbddec5.js";
import { r as ce, t as le } from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import { d as ue, f as B } from "./widget-94a87e9874c1.js";
import {
  a as V,
  i as de,
  n as fe,
  o as H,
  r as U,
  t as pe,
} from "./global-view-30b54b4371a3.js";
import { n as me, t as he } from "./view-frame-2842518d8813.js";
function ge(e) {
  let t = (0, W.c)(19),
    {
      recipient: r,
      panelTabId: i,
      onRequestClose: a,
      className: o,
      filePath: s,
      fileViewer: l,
      mcpAppId: u,
      lifetime: d,
    } = e,
    f = w(c),
    p;
  t[0] === u ? (p = t[1]) : ((p = () => u ?? ee()), (t[0] = u), (t[1] = p));
  let [m] = (0, G.useState)(p),
    h = u ?? m,
    g = `codex-resource://${h}`,
    _;
  t[2] !== s || t[3] !== l || t[4] !== g
    ? ((_ = oe({ fileViewer: l, hostId: l.hostId, path: s, resourceUri: g })),
      (t[2] = s),
      (t[3] = l),
      (t[4] = g),
      (t[5] = _))
    : (_ = t[5]);
  let v = _,
    y;
  t[6] !== v || t[7] !== f
    ? ((y = async (e) => {
        let t = await v.readHostResource(e);
        return (
          t != null && n(f, C, { feature: `file_resource`, action: `read` }),
          t
        );
      }),
      (t[6] = v),
      (t[7] = f),
      (t[8] = y))
    : (y = t[8]);
  let b;
  return (
    t[9] !== o ||
    t[10] !== l ||
    t[11] !== v ||
    t[12] !== d ||
    t[13] !== h ||
    t[14] !== a ||
    t[15] !== i ||
    t[16] !== r ||
    t[17] !== y
      ? ((b = (0, K.jsx)(
          he,
          {
            className: o,
            panelTabId: i,
            onRequestClose: a,
            recipient: r,
            lifetime: d,
            ...v,
            readHostResource: y,
            mcpAppId: h,
            view: l,
          },
          h,
        )),
        (t[9] = o),
        (t[10] = l),
        (t[11] = v),
        (t[12] = d),
        (t[13] = h),
        (t[14] = a),
        (t[15] = i),
        (t[16] = r),
        (t[17] = y),
        (t[18] = b))
      : (b = t[18]),
    b
  );
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = T()), d(), S(), E(), (G = y()), _(), l(), ie(), me(), (K = x()));
  }))();
}
var _e;
function ve() {
  return (ve = e(() => {
    (S(),
      h(),
      I(),
      (_e = o(
        i,
        (e) => !1,
        (e, { get: t, set: n }) => {
          let r = t(L, e).data?.accessSignal,
            i = () => n(r?.aborted === !0);
          return (
            i(),
            r?.addEventListener(`abort`, i, { once: !0 }),
            () => r?.removeEventListener(`abort`, i)
          );
        },
        { autoDispose: !0 },
      )));
  }))();
}
function ye(e) {
  let n = (0, xe.c)(51),
    {
      view: a,
      mcpAppId: o,
      thread: s,
      tabId: c,
      recovery: l,
      deepLink: u,
      onRequestClose: d,
    } = e,
    f = w(A),
    p = w(i),
    h;
  n[0] !== s.id || n[1] !== s.kind
    ? ((h = s.kind === `chatgpt` ? m(`chatgpt:${s.id}`) : s.id),
      (n[0] = s.id),
      (n[1] = s.kind),
      (n[2] = h))
    : (h = n[2]);
  let g = h,
    _;
  n[3] !== o || n[4] !== l || n[5] !== s || n[6] !== a
    ? ((_ = { mcpAppId: o, view: a, thread: s, recovery: l }),
      (n[3] = o),
      (n[4] = l),
      (n[5] = s),
      (n[6] = a),
      (n[7] = _))
    : (_ = n[7]);
  let y = _,
    x = v(R, a),
    S = v(_e, y),
    { data: C, isFetching: ee } = v(L, y);
  if (C == null || x || S) {
    let e = !x && ee,
      t;
    n[8] !== y || n[9] !== f || n[10] !== a
      ? ((t = () => {
          f.get(R, a) || se(f, y).catch(be);
        }),
        (n[8] = y),
        (n[9] = f),
        (n[10] = a),
        (n[11] = t))
      : (t = n[11]);
    let r;
    return (
      n[12] !== e || n[13] !== t
        ? ((r = (0, J.jsx)(V, { isLoading: e, onRetry: t })),
          (n[12] = e),
          (n[13] = t),
          (n[14] = r))
        : (r = n[14]),
      r
    );
  }
  let T;
  n[15] !== C.accessSignal ||
  n[16] !== C.mcpAppHostAdapter ||
  n[17] !== p ||
  n[18] !== f ||
  n[19] !== c ||
  n[20] !== a.accountId ||
  n[21] !== a.appId ||
  n[22] !== a.hostId ||
  n[23] !== a.pluginId ||
  n[24] !== a.productContext ||
  n[25] !== a.toolName
    ? ((T = (e) => {
        let n = b(e);
        if (n?.pluginId !== `self` || n.entrypoint !== `global`) return !1;
        let i = f.get(r);
        if (
          C.accessSignal.aborted ||
          (i != null && i.pathname !== p.value.pathname)
        )
          return !0;
        C.mcpAppHostAdapter.assertActive?.();
        let o = ne(p, c),
          s = f
            .get(te, { hostId: a.hostId, productContext: a.productContext })
            .find(
              (e) =>
                e.accountId === a.accountId &&
                e.pluginId === a.pluginId &&
                e.appId === a.appId &&
                e.toolName === n.toolName,
            );
        return (
          o != null &&
            s != null &&
            re(p, s, {
              target: o,
              tabId: s.toolName === a.toolName ? c : void 0,
              replaceTabId: c,
              deepLink: { url: n.target == null ? `/` : t(n.target) },
            }),
          !0
        );
      }),
      (n[15] = C.accessSignal),
      (n[16] = C.mcpAppHostAdapter),
      (n[17] = p),
      (n[18] = f),
      (n[19] = c),
      (n[20] = a.accountId),
      (n[21] = a.appId),
      (n[22] = a.hostId),
      (n[23] = a.pluginId),
      (n[24] = a.productContext),
      (n[25] = a.toolName),
      (n[26] = T))
    : (T = n[26]);
  let E = T,
    D = u ?? l?.deepLink ?? void 0,
    O = l?.widgetState,
    k;
  n[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = {}), (n[27] = k))
    : (k = n[27]);
  let j;
  n[28] === C.mcpAppHostAdapter.experimentalCapabilities
    ? (j = n[29])
    : ((j = {
        ...C.mcpAppHostAdapter.experimentalCapabilities,
        "openai/selfDeepLinks": k,
      }),
      (n[28] = C.mcpAppHostAdapter.experimentalCapabilities),
      (n[29] = j));
  let M;
  n[30] !== C.mcpAppHostAdapter || n[31] !== a
    ? ((M = (e) => e(R, a) || C.mcpAppHostAdapter.isAccessRevoked?.(e) === !0),
      (n[30] = C.mcpAppHostAdapter),
      (n[31] = a),
      (n[32] = M))
    : (M = n[32]);
  let N;
  n[33] !== C.mcpAppHostAdapter ||
  n[34] !== E ||
  n[35] !== d ||
  n[36] !== j ||
  n[37] !== M
    ? ((N = {
        ...C.mcpAppHostAdapter,
        onRequestClose: d,
        onOpenLink: E,
        experimentalCapabilities: j,
        isAccessRevoked: M,
      }),
      (n[33] = C.mcpAppHostAdapter),
      (n[34] = E),
      (n[35] = d),
      (n[36] = j),
      (n[37] = M),
      (n[38] = N))
    : (N = n[38]);
  let P;
  n[39] !== C || n[40] !== N
    ? ((P = { ...C, mcpAppHostAdapter: N }),
      (n[39] = C),
      (n[40] = N),
      (n[41] = P))
    : (P = n[41]);
  let F;
  return (
    n[42] !== g ||
    n[43] !== o ||
    n[44] !== f ||
    n[45] !== P ||
    n[46] !== D ||
    n[47] !== O ||
    n[48] !== a.hostId ||
    n[49] !== a.pluginId
      ? ((F = (0, J.jsx)(le, {
          fullSurface: !0,
          hostedInThreadScrollLayout: !1,
          recipient: f,
          conversationId: g,
          deepLink: D,
          initialWidgetState: O,
          pluginId: a.pluginId,
          hostId: a.hostId,
          lifetime: `thread`,
          mcpAppId: o,
          result: P,
        })),
        (n[42] = g),
        (n[43] = o),
        (n[44] = f),
        (n[45] = P),
        (n[46] = D),
        (n[47] = O),
        (n[48] = a.hostId),
        (n[49] = a.pluginId),
        (n[50] = F))
      : (F = n[50]),
    F
  );
}
function be() {}
var xe, J;
function Se() {
  return (Se = e(() => {
    ((xe = T()),
      S(),
      E(),
      ce(),
      p(),
      O(),
      h(),
      k(),
      ve(),
      I(),
      z(),
      j(),
      H(),
      (J = x()));
  }))();
}
function Ce(e) {
  let t = (0, Y.c)(13),
    { children: n } = e,
    r = w(i),
    { pathname: a, routeTemplate: o, search: s } = r.value,
    c;
  t[0] === r ? (c = t[1]) : ((c = f(r)), (t[0] = r), (t[1] = c));
  let l;
  t[2] !== a || t[3] !== o || t[4] !== s || t[5] !== c
    ? ((l = {
        routeKind: `other`,
        pathname: a,
        routeTemplate: o,
        search: s,
        workspaceFilePanel: c,
      }),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === r
    ? (u = t[8])
    : ((u = (0, X.jsx)(we, { workspace: r })), (t[7] = r), (t[8] = u));
  let d;
  return (
    t[9] !== n || t[10] !== l || t[11] !== u
      ? ((d = (0, X.jsxs)(F, { route: l, children: [u, n] })),
        (t[9] = n),
        (t[10] = l),
        (t[11] = u),
        (t[12] = d))
      : (d = t[12]),
    d
  );
}
function we(e) {
  let t = (0, Y.c)(4),
    { workspace: n } = e,
    r = w(i),
    a,
    o;
  return (
    t[0] !== r || t[1] !== n
      ? ((a = () => (
          r.set(B, n),
          () => {
            r.get(B) === n && r.set(B, null);
          }
        )),
        (o = [r, n]),
        (t[0] = r),
        (t[1] = n),
        (t[2] = a),
        (t[3] = o))
      : ((a = t[2]), (o = t[3])),
    (0, Te.useLayoutEffect)(a, o),
    null
  );
}
var Y, Te, X;
function Ee() {
  return (Ee = e(() => {
    ((Y = T()), S(), (Te = y()), ue(), h(), M(), (X = x()));
  }))();
}
function De(e) {
  let t = (0, Z.c)(42),
    { content: n, deepLink: r, onClose: i, tabId: a, tabState: o } = e,
    c = w(A);
  if (n.type === `hosted-view`) {
    let e;
    return (
      t[0] !== n.recovery ||
      t[1] !== n.thread ||
      t[2] !== n.view ||
      t[3] !== r ||
      t[4] !== i ||
      t[5] !== a ||
      t[6] !== o.mcpAppId
        ? ((e = (0, Q.jsx)(ye, {
            view: n.view,
            thread: n.thread,
            mcpAppId: o.mcpAppId,
            tabId: a,
            recovery: n.recovery,
            deepLink: r,
            onRequestClose: i,
          })),
          (t[0] = n.recovery),
          (t[1] = n.thread),
          (t[2] = n.view),
          (t[3] = r),
          (t[4] = i),
          (t[5] = a),
          (t[6] = o.mcpAppId),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  if (n.type === `saved`) {
    let e;
    return (
      t[8] === n.params
        ? (e = t[9])
        : ((e = (0, Q.jsx)(Oe, { params: n.params })),
          (t[8] = n.params),
          (t[9] = e)),
      e
    );
  }
  let l = c.value.kind === `other` ? null : c,
    u = n.type === `view` ? n.sourceThreadId : null;
  if (u != null && (c.value.kind !== `local` || u !== c.value.conversationId)) {
    let e;
    (t[10] !== c || t[11] !== u
      ? ((e = s(c, A, D(c, m(u)))), (t[10] = c), (t[11] = u), (t[12] = e))
      : (e = t[12]),
      (l = e));
  }
  if (n.type === `file-viewer`) {
    let e;
    return (
      t[13] !== n.path ||
      t[14] !== n.view ||
      t[15] !== i ||
      t[16] !== l ||
      t[17] !== a ||
      t[18] !== o.mcpAppId
        ? ((e = (0, Q.jsx)(ge, {
            panelTabId: a,
            onRequestClose: i,
            recipient: l,
            lifetime: `thread`,
            mcpAppId: o.mcpAppId,
            filePath: n.path,
            fileViewer: n.view,
          })),
          (t[13] = n.path),
          (t[14] = n.view),
          (t[15] = i),
          (t[16] = l),
          (t[17] = a),
          (t[18] = o.mcpAppId),
          (t[19] = e))
        : (e = t[19]),
      e
    );
  }
  if (n.type === `global`) {
    let e = n.view.globalHeader,
      r = n.view.title,
      i;
    t[20] === n.view
      ? (i = t[21])
      : ((i = N(n.view)), (t[20] = n.view), (t[21] = i));
    let o;
    t[22] !== n.deepLink ||
    t[23] !== n.mcpAppId ||
    t[24] !== n.view ||
    t[25] !== l ||
    t[26] !== a
      ? ((o = (0, Q.jsx)(U, {
          globalSurface: !0,
          panelTabId: a,
          lifetime: `app`,
          view: n.view,
          mcpAppId: n.mcpAppId,
          deepLink: n.deepLink,
          recipient: l,
        })),
        (t[22] = n.deepLink),
        (t[23] = n.mcpAppId),
        (t[24] = n.view),
        (t[25] = l),
        (t[26] = a),
        (t[27] = o))
      : (o = t[27]);
    let s;
    return (
      t[28] !== n.mcpAppId ||
      t[29] !== n.view.globalHeader ||
      t[30] !== n.view.title ||
      t[31] !== i ||
      t[32] !== o
        ? ((s = (0, Q.jsx)(Ce, {
            children: (0, Q.jsx)(pe, {
              globalHeader: e,
              title: r,
              source: i,
              mcpAppId: n.mcpAppId,
              children: o,
            }),
          })),
          (t[28] = n.mcpAppId),
          (t[29] = n.view.globalHeader),
          (t[30] = n.view.title),
          (t[31] = i),
          (t[32] = o),
          (t[33] = s))
        : (s = t[33]),
      s
    );
  }
  let d;
  if (t[34] !== n) {
    let { type: e, ...r } = n;
    ((d = r), (t[34] = n), (t[35] = d));
  } else d = t[35];
  let f;
  return (
    t[36] !== i ||
    t[37] !== d ||
    t[38] !== l ||
    t[39] !== a ||
    t[40] !== o.mcpAppId
      ? ((f = (0, Q.jsx)(U, {
          panelTabId: a,
          lifetime: `thread`,
          ...d,
          onRequestClose: i,
          mcpAppId: o.mcpAppId,
          recipient: l,
        })),
        (t[36] = i),
        (t[37] = d),
        (t[38] = l),
        (t[39] = a),
        (t[40] = o.mcpAppId),
        (t[41] = f))
      : (f = t[41]),
    f
  );
}
function Oe(e) {
  let t = (0, Z.c)(8),
    { params: n } = e,
    r = n.type === `view` && n.server === `code-review` ? a : n.hostId,
    i;
  t[0] !== n.server || t[1] !== r
    ? ((i = { hostId: r, server: n.server }),
      (t[0] = n.server),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let o = v(ae, i),
    s = o.isPending || o.isFetching,
    c;
  t[3] === o
    ? (c = t[4])
    : ((c = () => void o.refetch().catch(ke)), (t[3] = o), (t[4] = c));
  let l;
  return (
    t[5] !== s || t[6] !== c
      ? ((l = (0, Q.jsx)(V, { isLoading: s, onRetry: c })),
        (t[5] = s),
        (t[6] = c),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
function ke() {}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = T()),
      S(),
      E(),
      de(),
      O(),
      g(),
      u(),
      P(),
      q(),
      fe(),
      Se(),
      z(),
      H(),
      Ee(),
      (Q = x()));
  }))();
}
$();
export { De as McpExtensionSidePanelTabFrame };
//# sourceMappingURL=side-panel-tab-frame-93553b284b6f.js.map
