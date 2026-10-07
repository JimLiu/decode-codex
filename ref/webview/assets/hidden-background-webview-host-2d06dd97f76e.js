import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C$ as t,
  S$ as n,
  cfn as r,
  dE as i,
  eln as a,
  f7t as o,
  pE as s,
  sfn as c,
  x$ as l,
  y7t as u,
} from "./app-shared-122c56612a72.js";
import {
  FUt as d,
  GPn as f,
  HPn as p,
  MUt as m,
  PUt as h,
  Rft as g,
  UPn as _,
  _Ut as v,
  ban as y,
  gUt as b,
  gan as x,
  iFn as S,
  kUt as C,
  pan as w,
  zPn as T,
  zft as E,
} from "./app-initial-69cd8dbddec5.js";
import { n as D, t as O } from "./webview-381022d10d2d.js";
function k(e) {
  let t = (0, L.c)(14),
    { conversationId: n } = e,
    r = u(w.activeTab$),
    i = u(y.activeTab$),
    a = u(w.tabs$),
    o = u(p),
    s = u(T),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = (e) => s.on(`change`, e)), (t[0] = s), (t[1] = c));
  let l;
  t[2] === s ? (l = t[3]) : ((l = () => s.get()), (t[2] = s), (t[3] = l));
  let d = (0, R.useSyncExternalStore)(c, l, M),
    m = u(y.tabs$),
    h = u(f),
    v = u(_),
    x;
  t[4] === v
    ? (x = t[5])
    : ((x = (e) => v.on(`change`, e)), (t[4] = v), (t[5] = x));
  let S;
  t[6] === v ? (S = t[7]) : ((S = () => v.get()), (t[6] = v), (t[7] = S));
  let C = (0, R.useSyncExternalStore)(x, S, j),
    E = g({ bottom: r, right: i }, { bottom: o || d > 0, right: h || C > 0 }),
    D;
  (t[8] === n
    ? (D = t[9])
    : ((D = () => b.getBrowserUseBrowserTabIdsKey(n)), (t[8] = n), (t[9] = D)),
    (0, R.useSyncExternalStore)(b.subscribe, D, A));
  let O = P({
    conversationId: n,
    mountedBrowserTabIds: E,
    panelTabs: [...m, ...a],
  });
  if (O.length === 0) return null;
  let k;
  t[10] === n
    ? (k = t[11])
    : ((k = (e) => (0, z.jsx)(N, { browserTabId: e, conversationId: n }, e)),
      (t[10] = n),
      (t[11] = k));
  let F = O.map(k),
    I;
  return (
    t[12] === F
      ? (I = t[13])
      : ((I = (0, z.jsx)(z.Fragment, { children: F })),
        (t[12] = F),
        (t[13] = I)),
    I
  );
}
function A() {
  return ``;
}
function j() {
  return 0;
}
function M() {
  return 0;
}
function N(e) {
  let t = (0, L.c)(10),
    { browserTabId: n, conversationId: r } = e,
    i = s(),
    a = (0, R.useRef)(null),
    o;
  t[0] !== n || t[1] !== r
    ? ((o = I(r, n)), (t[0] = n), (t[1] = r), (t[2] = o))
    : (o = t[2]);
  let c = o;
  if (c == null || !F(r, n)) return null;
  let l;
  return (
    t[3] !== n ||
    t[4] !== r ||
    t[5] !== c.adoptedWebContentsId ||
    t[6] !== c.adoptionLease ||
    t[7] !== c.initialUrl ||
    t[8] !== i
      ? ((l = (0, z.jsx)(O, {
          adoptionLease: c.adoptionLease,
          adoptedWebContentsId: c.adoptedWebContentsId,
          bounds: null,
          browserTabId: n,
          conversationId: r,
          initialUrl: c.initialUrl,
          isVisible: !1,
          scale: 1,
          shouldBootstrapWhenHidden: !0,
          shouldPaint: !1,
          webviewRef: a,
          windowZoom: i,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = c.adoptedWebContentsId),
        (t[6] = c.adoptionLease),
        (t[7] = c.initialUrl),
        (t[8] = i),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function P({ conversationId: e, mountedBrowserTabIds: t, panelTabs: r }) {
  let i = new Set();
  for (let a of r) {
    let r = n(a) ?? null;
    r == null ||
      l(a) !== e ||
      b.isBrowserUseTab(e, r) ||
      t.includes(r) ||
      (F(e, r) && i.add(r));
  }
  return Array.from(i);
}
function F(e, t) {
  return !b.isBrowserUseTab(e, t) && I(e, t) != null;
}
function I(e, t) {
  let n = m(e, t),
    r = h(e, t),
    i = C(e, t);
  return n == null && (r == null || i == null)
    ? null
    : {
        adoptedWebContentsId: i,
        adoptionLease: r,
        initialUrl: n ?? `about:blank`,
      };
}
var L, R, z;
function B() {
  return (B = e(() => {
    ((L = c()),
      o(),
      (R = r()),
      x(),
      S(),
      i(),
      E(),
      t(),
      v(),
      d(),
      D(),
      (z = a()));
  }))();
}
B();
export { k as HiddenBackgroundBrowserWebviewHost };
//# sourceMappingURL=hidden-background-webview-host-2d06dd97f76e.js.map
