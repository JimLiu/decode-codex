import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CE as t,
  Din as n,
  GJt as r,
  Hcn as i,
  Iy as a,
  KJt as o,
  LE as s,
  Ly as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  QT as p,
  RE as m,
  SE as h,
  SG as g,
  UJt as _,
  Ucn as v,
  WJt as y,
  XT as b,
  YH as x,
  _7t as S,
  _Rt as C,
  cfn as w,
  eU as T,
  eln as E,
  f7t as D,
  m7t as O,
  sfn as k,
  vNt as A,
  xG as j,
} from "./app-shared-122c56612a72.js";
import {
  Cd as M,
  Dt as N,
  Et as P,
  LKt as F,
  OLt as I,
  PKt as ee,
  Uln as L,
  Vln as R,
  eyn as z,
  kLt as B,
  nyn as te,
  tyn as ne,
  wd as re,
} from "./app-initial-69cd8dbddec5.js";
function ie(e) {
  let t = (0, V.c)(5),
    { children: n, className: r } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = i(
        `text-size-chat flex flex-col overflow-hidden rounded-xl border border-default bg-surface text-default`,
        r,
      )),
      (t[0] = r),
      (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== a
      ? ((o = (0, H.jsx)(`div`, { className: a, children: n })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function ae(e) {
  let t = (0, V.c)(5),
    { children: n, className: r } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = i(`flex items-center gap-2 text-secondary`, r)),
      (t[0] = r),
      (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== a
      ? ((o = (0, H.jsx)(`div`, { className: a, children: n })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function oe(e) {
  let t = (0, V.c)(5),
    { children: n, className: r } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = i(`text-codex-description`, r)), (t[0] = r), (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== a
      ? ((o = (0, H.jsx)(`div`, { className: a, children: n })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function se(e) {
  let t = (0, V.c)(5),
    { children: n, className: r } = e,
    a;
  t[0] === r
    ? (a = t[1])
    : ((a = i(`flex flex-col gap-2 p-3`, r)), (t[0] = r), (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== a
      ? ((o = (0, H.jsx)(`div`, { className: a, children: n })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function ce(e) {
  let t = (0, V.c)(10),
    n,
    r,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (a = t[3]))
    : (({ children: n, className: r, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a));
  let o;
  t[4] === r
    ? (o = t[5])
    : ((o = i(`border-t border-border/50 px-3 py-2`, r)),
      (t[4] = r),
      (t[5] = o));
  let s;
  return (
    t[6] !== n || t[7] !== a || t[8] !== o
      ? ((s = (0, H.jsx)(`form`, { className: o, ...a, children: n })),
        (t[6] = n),
        (t[7] = a),
        (t[8] = o),
        (t[9] = s))
      : (s = t[9]),
    s
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = k()), v(), (H = E()));
  }))();
}
var W;
function G() {
  return (G = e(() => {
    (U(),
      (W = { Root: ie, Header: ae, Description: oe, Content: se, Footer: ce }));
  }))();
}
function K(e) {
  let t = (0, le.c)(51),
    {
      icon: n,
      title: r,
      description: i,
      secondaryActionLabel: a,
      showDeclineShortcut: o,
      primaryActionLabel: s,
      isPrimaryActionLoading: c,
      isSecondaryActionLoading: d,
      onDecline: f,
      onPrimaryActionClick: p,
      onSubmit: m,
    } = e,
    g = o === void 0 || o,
    _ = d !== void 0 && d,
    v = re(),
    y = c || _,
    b = v && !y,
    x = S(ee, `approval.approve`),
    C = S(ee, `approval.decline`),
    w;
  (t[0] !== b || t[1] !== f || t[2] !== m
    ? ((w = { enabled: b, onApprove: m, onDecline: f }),
      (t[0] = b),
      (t[1] = f),
      (t[2] = m),
      (t[3] = w))
    : (w = t[3]),
    N(w));
  let T;
  t[4] === m
    ? (T = t[5])
    : ((T = (e) => {
        (e.preventDefault(), m());
      }),
      (t[4] = m),
      (t[5] = T));
  let E;
  t[6] === n
    ? (E = t[7])
    : ((E = (0, q.jsx)(`span`, {
        className: `flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-secondary/92 text-secondary`,
        children: n,
      })),
      (t[6] = n),
      (t[7] = E));
  let D;
  t[8] === r
    ? (D = t[9])
    : ((D = (0, q.jsx)(`div`, {
        className: `truncate text-size-chat font-medium text-default select-none`,
        children: r,
      })),
      (t[8] = r),
      (t[9] = D));
  let O;
  t[10] === i
    ? (O = t[11])
    : ((O =
        i == null
          ? null
          : (0, q.jsx)(W.Description, {
              className: `text-size-chat-sm`,
              children: i,
            })),
      (t[10] = i),
      (t[11] = O));
  let k;
  t[12] !== D || t[13] !== O
    ? ((k = (0, q.jsxs)(`div`, {
        className: `min-w-0 flex-1`,
        children: [D, O],
      })),
      (t[12] = D),
      (t[13] = O),
      (t[14] = k))
    : (k = t[14]);
  let A;
  t[15] !== E || t[16] !== k
    ? ((A = (0, q.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 basis-64 items-center gap-3`,
        children: [E, k],
      })),
      (t[15] = E),
      (t[16] = k),
      (t[17] = A))
    : (A = t[17]);
  let j;
  t[18] === a
    ? (j = t[19])
    : ((j =
        a ??
        (0, q.jsx)(u, {
          id: `composer.toolSuggestion.notNow`,
          defaultMessage: `Not now`,
          description: `Secondary action label for declining a suggestion-style request`,
        })),
      (t[18] = a),
      (t[19] = j));
  let M;
  t[20] === j
    ? (M = t[21])
    : ((M = (0, q.jsx)(`span`, { children: j })), (t[20] = j), (t[21] = M));
  let P;
  t[22] !== b || t[23] !== C || t[24] !== g
    ? ((P = g && b && C != null ? (0, q.jsx)(h, { keysLabel: C }) : null),
      (t[22] = b),
      (t[23] = C),
      (t[24] = g),
      (t[25] = P))
    : (P = t[25]);
  let F;
  t[26] !== y || t[27] !== _ || t[28] !== f || t[29] !== M || t[30] !== P
    ? ((F = (0, q.jsxs)(l, {
        color: `outline`,
        disabled: y,
        loading: _,
        size: `toolbar`,
        type: `button`,
        onClick: f,
        children: [M, P],
      })),
      (t[26] = y),
      (t[27] = _),
      (t[28] = f),
      (t[29] = M),
      (t[30] = P),
      (t[31] = F))
    : (F = t[31]);
  let I;
  t[32] === s
    ? (I = t[33])
    : ((I = (0, q.jsx)(`span`, { children: s })), (t[32] = s), (t[33] = I));
  let L;
  t[34] !== x || t[35] !== b
    ? ((L = b && x != null ? (0, q.jsx)(h, { keysLabel: x }) : null),
      (t[34] = x),
      (t[35] = b),
      (t[36] = L))
    : (L = t[36]);
  let R;
  t[37] !== y ||
  t[38] !== v ||
  t[39] !== c ||
  t[40] !== p ||
  t[41] !== I ||
  t[42] !== L
    ? ((R = (0, q.jsxs)(l, {
        autoFocus: v,
        color: `primary`,
        disabled: y,
        size: `toolbar`,
        type: `submit`,
        loading: c,
        onClick: p,
        children: [I, L],
      })),
      (t[37] = y),
      (t[38] = v),
      (t[39] = c),
      (t[40] = p),
      (t[41] = I),
      (t[42] = L),
      (t[43] = R))
    : (R = t[43]);
  let z;
  t[44] !== F || t[45] !== R
    ? ((z = (0, q.jsxs)(`div`, {
        className: `ms-auto flex max-w-full shrink-0 flex-wrap items-center justify-end gap-2`,
        children: [F, R],
      })),
      (t[44] = F),
      (t[45] = R),
      (t[46] = z))
    : (z = t[46]);
  let B;
  return (
    t[47] !== z || t[48] !== T || t[49] !== A
      ? ((B = (0, q.jsx)(W.Root, {
          children: (0, q.jsxs)(`form`, {
            className: `flex flex-wrap items-center gap-3 p-3`,
            onSubmit: T,
            children: [A, z],
          }),
        })),
        (t[47] = z),
        (t[48] = T),
        (t[49] = A),
        (t[50] = B))
      : (B = t[50]),
    B
  );
}
var le, q;
function J() {
  return (J = e(() => {
    ((le = k()), D(), d(), F(), P(), M(), f(), t(), G(), (q = E()));
  }))();
}
function ue(e) {
  let t = (0, de.c)(33),
    { conversationId: n, hostId: i, requestId: a, action: o, onReply: l } = e,
    d = O(r),
    [f, p] = (0, Y.useState)(!1),
    m = (0, Y.useRef)(!1),
    h = f ? Z.continue : Z.openLink,
    g;
  t[0] !== n || t[1] !== i || t[2] !== l || t[3] !== a || t[4] !== d
    ? ((g = (e) => {
        if (m.current) return;
        m.current = l == null;
        let t = C(e);
        (l == null
          ? _(d, i).replyWithMcpServerElicitationResponse(n, a, t)
          : l(t)
        ).catch(() => {
          m.current = !1;
        });
      }),
      (t[0] = n),
      (t[1] = i),
      (t[2] = l),
      (t[3] = a),
      (t[4] = d),
      (t[5] = g))
    : (g = t[5]);
  let v = g,
    y;
  t[6] === v
    ? (y = t[7])
    : ((y = () => {
        v(`decline`);
      }),
      (t[6] = v),
      (t[7] = y));
  let b = y,
    x;
  t[8] !== o.url || t[9] !== f || t[10] !== v
    ? ((x = () => {
        if (f) {
          v(`accept`);
          return;
        }
        (p(!0), te({ href: o.url, initiator: `mcp_app_resource` }));
      }),
      (t[8] = o.url),
      (t[9] = f),
      (t[10] = v),
      (t[11] = x))
    : (x = t[11]);
  let S = x,
    w;
  t[12] !== o.url || t[13] !== f
    ? ((w = (e) => {
        f ||
          (p(!0), ne({ event: e, href: o.url, initiator: `mcp_app_resource` }));
      }),
      (t[12] = o.url),
      (t[13] = f),
      (t[14] = w))
    : (w = t[14]);
  let T = w,
    E,
    D;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, X.jsx)(s, {
        className: `text-secondary`,
        "aria-hidden": !1,
        asset: c,
      })),
      (D = (0, X.jsx)(u, {
        id: `composer.urlAction.title`,
        defaultMessage: `Action required`,
        description: `Title for a generic URL elicitation that opens in the browser`,
      })),
      (t[15] = E),
      (t[16] = D))
    : ((E = t[15]), (D = t[16]));
  let k;
  t[17] === o.message
    ? (k = t[18])
    : ((k = (0, X.jsx)(`div`, { children: o.message })),
      (t[17] = o.message),
      (t[18] = k));
  let A;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, X.jsx)(`span`, {
        className: `shrink-0`,
        children: (0, X.jsx)(u, {
          id: `composer.urlAction.urlLabel`,
          defaultMessage: `URL`,
          description: `Label for the URL opened by a generic URL elicitation`,
        }),
      })),
      (t[19] = A))
    : (A = t[19]);
  let j;
  t[20] === o.url
    ? (j = t[21])
    : ((j = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 gap-2 text-size-chat-sm leading-5`,
        children: [
          A,
          (0, X.jsx)(`span`, {
            className: `min-w-0 wrap-anywhere text-default`,
            children: o.url,
          }),
        ],
      })),
      (t[20] = o.url),
      (t[21] = j));
  let M;
  t[22] !== k || t[23] !== j
    ? ((M = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-1`,
        children: [k, j],
      })),
      (t[22] = k),
      (t[23] = j),
      (t[24] = M))
    : (M = t[24]);
  let N;
  t[25] === h
    ? (N = t[26])
    : ((N = (0, X.jsx)(u, { ...h })), (t[25] = h), (t[26] = N));
  let P;
  return (
    t[27] !== b || t[28] !== S || t[29] !== T || t[30] !== M || t[31] !== N
      ? ((P = (0, X.jsx)(K, {
          icon: E,
          title: D,
          description: M,
          primaryActionLabel: N,
          isPrimaryActionLoading: !1,
          onDecline: b,
          onPrimaryActionClick: T,
          onSubmit: S,
        })),
        (t[27] = b),
        (t[28] = S),
        (t[29] = T),
        (t[30] = M),
        (t[31] = N),
        (t[32] = P))
      : (P = t[32]),
    P
  );
}
var de, Y, X, Z;
function fe() {
  return (fe = e(() => {
    ((de = k()),
      a(),
      D(),
      A(),
      (Y = w()),
      d(),
      y(),
      z(),
      m(),
      o(),
      J(),
      (X = E()),
      (Z = n({
        openLink: {
          id: `composer.urlAction.openLink`,
          defaultMessage: `Open link`,
          description: `Primary action label for opening a generic URL elicitation`,
        },
        continue: {
          id: `composer.urlAction.continue`,
          defaultMessage: `Continue`,
          description: `Primary action label after opening a generic URL elicitation`,
        },
      })));
  }))();
}
function pe(e) {
  let t = (0, me.c)(6),
    { message: n } = e,
    r = n.url,
    i;
  t[0] !== n.values || t[1] !== r
    ? ((i =
        r == null
          ? n.values
          : {
              ...n.values,
              link: (e) =>
                (0, Q.jsx)(R, {
                  className: `cursor-interaction text-info underline underline-offset-2`,
                  href: r,
                  initiator: `mcp_app_resource`,
                  children: e,
                }),
            }),
      (t[0] = n.values),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a;
  return (
    t[3] !== n.descriptor || t[4] !== i
      ? ((a = (0, Q.jsx)(u, { ...n.descriptor, values: i })),
        (t[3] = n.descriptor),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
    a
  );
}
var me, Q;
function he() {
  return (he = e(() => {
    ((me = k()), d(), L(), (Q = E()));
  }))();
}
function ge(e) {
  let t = (0, _e.c)(18),
    {
      className: n,
      alt: r,
      fallback: i,
      hostId: a,
      knownAppId: o,
      logoDarkUrl: s,
      logoUrl: c,
      pluginId: l,
      preferComposerIcon: u,
    } = e,
    d = u !== void 0 && u,
    f;
  t[0] === a ? (f = t[1]) : ((f = { hostId: a }), (t[0] = a), (t[1] = f));
  let p = g(f),
    m;
  t[2] !== a || t[3] !== p
    ? ((m = { enabled: p, hostId: a, roots: void 0, resolveActiveRoots: !0 }),
      (t[2] = a),
      (t[3] = p),
      (t[4] = m))
    : (m = t[4]);
  let { data: h } = T(m),
    _;
  t[5] !== h || t[6] !== l
    ? ((_ = h?.find((e) => e.plugin.id === l || e.plugin.name === l)),
      (t[5] = h),
      (t[6] = l),
      (t[7] = _))
    : (_ = t[7]);
  let v = _,
    y = d ? v?.composerIconPath : void 0,
    x = v?.displayName ?? v?.plugin.name,
    S = y ?? v?.logoPath ?? c,
    C = y ?? v?.logoDarkPath ?? s,
    w;
  t[8] !== r ||
  t[9] !== n ||
  t[10] !== i ||
  t[11] !== o ||
  t[12] !== S ||
  t[13] !== C
    ? ((w = (0, $.jsx)(I, {
        alt: r,
        className: n,
        knownAppId: o,
        logoUrl: S,
        logoDarkUrl: C,
        fallback: i,
      })),
      (t[8] = r),
      (t[9] = n),
      (t[10] = i),
      (t[11] = o),
      (t[12] = S),
      (t[13] = C),
      (t[14] = w))
    : (w = t[14]);
  let E;
  return (
    t[15] !== x || t[16] !== w
      ? ((E = (0, $.jsx)(b, { tooltipContent: x, children: w })),
        (t[15] = x),
        (t[16] = w),
        (t[17] = E))
      : (E = t[17]),
    E
  );
}
var _e, $;
function ve() {
  return (ve = e(() => {
    ((_e = k()), B(), p(), j(), x(), ($ = E()));
  }))();
}
export { ue as a, J as c, he as i, ve as n, fe as o, pe as r, K as s, ge as t };
//# sourceMappingURL=mcp-plugin-logo-3b208023b9f0.js.map
