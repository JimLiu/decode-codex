import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AE as t,
  Con as n,
  D$ as r,
  Hcn as i,
  Oin as a,
  P$ as o,
  Qcn as s,
  Rin as c,
  Son as l,
  Stn as u,
  Ucn as d,
  _7t as f,
  cE as p,
  cfn as m,
  dE as h,
  eln as g,
  f7t as _,
  gtn as v,
  htn as y,
  lE as b,
  m7t as x,
  pE as S,
  sfn as C,
  von as w,
  xon as T,
  xtn as E,
  y7t as D,
  yon as O,
} from "./app-shared-122c56612a72.js";
import {
  BLn as k,
  BPn as A,
  CFn as j,
  Cin as M,
  Cqt as ee,
  EFn as N,
  GUt as P,
  HPn as te,
  Ian as F,
  MLn as I,
  NLn as L,
  Nan as R,
  RLn as ne,
  SFn as z,
  U8t as B,
  _Gt as V,
  bGt as H,
  gGt as U,
  gan as W,
  iFn as G,
  irt as K,
  jLn as q,
  kLn as re,
  kin as ie,
  nrt as J,
  pan as ae,
  qUt as Y,
  rrt as X,
  vGt as oe,
  wFn as se,
  wqt as ce,
  z8t as le,
} from "./app-initial-69cd8dbddec5.js";
function ue() {
  let e = (0, Z.c)(35),
    n = x(r),
    i = (0, Q.useContext)(oe),
    a = (0, Q.useContext)(ee),
    o = a?.dragState ?? null,
    s = a?.chatTabDragState ?? null,
    l = f(o?.sourceController.tabById$ ?? null, o?.draggedTab.tabId ?? null),
    u = l?.dndId === o?.draggedTab.dndId ? l : null,
    d = D(A),
    p = D(N),
    m = c(),
    h;
  e[0] === m.locale
    ? (h = e[1])
    : ((h = t(m.locale)), (e[0] = m.locale), (e[1] = h));
  let g = h,
    _ = a?.registerSelectionCapture,
    v;
  e[2] === n
    ? (v = e[3])
    : ((v = () => {
        let e = n.get(L),
          t = n.get(I),
          r = n.get(q);
        return () => {
          (n.set(L, e), n.set(I, t), n.set(q, r));
        };
      }),
      (e[2] = n),
      (e[3] = v));
  let y = b(v),
    S,
    C;
  (e[4] !== y || e[5] !== _
    ? ((S = () => _?.(y)),
      (C = [y, _]),
      (e[4] = y),
      (e[5] = _),
      (e[6] = S),
      (e[7] = C))
    : ((S = e[6]), (C = e[7])),
    (0, Q.useLayoutEffect)(S, C));
  let w, T, E, O, k, j;
  if (
    e[8] !== s ||
    e[9] !== u ||
    e[10] !== g ||
    e[11] !== o ||
    e[12] !== d ||
    e[13] !== i ||
    e[14] !== p
  ) {
    w = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let t = s?.dropDestinations ?? (u == null ? void 0 : R(u));
      if (i == null || (o == null && s == null) || t == null) {
        w = null;
        break bb0;
      }
      let n;
      e[21] !== s || e[22] !== u || e[23] !== d || e[24] !== p
        ? ((n = (e) =>
            (e === `bottom` || p) &&
            (e !== `bottom` || d) &&
            (s == null
              ? u != null && J({ kind: `content`, tab: u }, e)
              : s.canDrop(e))),
          (e[21] = s),
          (e[22] = u),
          (e[23] = d),
          (e[24] = p),
          (e[25] = n))
        : (n = e[25]);
      let r = t.filter(n);
      if (r.length === 0) {
        w = null;
        break bb0;
      }
      ((j = he.createPortal),
        (T = !0),
        (E = `pointer-events-none absolute inset-0 z-50`),
        (O = g),
        (k = r.map((e) =>
          (0, $.jsx)(
            de,
            {
              destination: e,
              direction: g,
              hasBottomDestination: r.includes(`bottom`),
            },
            e,
          ),
        )));
    }
    ((e[8] = s),
      (e[9] = u),
      (e[10] = g),
      (e[11] = o),
      (e[12] = d),
      (e[13] = i),
      (e[14] = p),
      (e[15] = w),
      (e[16] = T),
      (e[17] = E),
      (e[18] = O),
      (e[19] = k),
      (e[20] = j));
  } else
    ((w = e[15]),
      (T = e[16]),
      (E = e[17]),
      (O = e[18]),
      (k = e[19]),
      (j = e[20]));
  if (w !== Symbol.for(`react.early_return_sentinel`)) return w;
  let M;
  e[26] !== T || e[27] !== E || e[28] !== O || e[29] !== k
    ? ((M = (0, $.jsx)(`div`, {
        "aria-hidden": T,
        className: E,
        dir: O,
        children: k,
      })),
      (e[26] = T),
      (e[27] = E),
      (e[28] = O),
      (e[29] = k),
      (e[30] = M))
    : (M = e[30]);
  let P;
  return (
    e[31] !== i || e[32] !== M || e[33] !== j
      ? ((P = j(M, i)), (e[31] = i), (e[32] = M), (e[33] = j), (e[34] = P))
      : (P = e[34]),
    P
  );
}
function de(e) {
  let t = (0, Z.c)(27),
    { destination: n, direction: a, hasBottomDestination: o } = e,
    s = x(r),
    c = (0, Q.useContext)(P),
    l = D(te) ? (c ?? void 0) : void 0,
    d = `unified-workspace-${n}`,
    f;
  t[0] !== n || t[1] !== s
    ? ((f = (e) => {
        let { draggedTab: t, sourceController: r } = e;
        return V(s, `tab_drag`, () => K(s, { kind: `content`, tab: t }, n, r));
      }),
      (t[0] = n),
      (t[1] = s),
      (t[2] = f))
    : (f = t[2]);
  let p;
  t[3] !== n || t[4] !== f
    ? ((p = { destination: n, kind: `app-shell-tab-drop-target`, onDrop: f }),
      (t[3] = n),
      (t[4] = f),
      (t[5] = p))
    : (p = t[5]);
  let m = p,
    h;
  t[6] !== d || t[7] !== m
    ? ((h = { id: d, data: m }), (t[6] = d), (t[7] = m), (t[8] = h))
    : (h = t[8]);
  let { isOver: g, setNodeRef: _ } = B(h),
    v;
  t[9] !== n || t[10] !== o
    ? ((v = i(
        `pointer-events-none absolute z-50`,
        n === `bottom`
          ? `inset-x-0 bottom-0 h-1/4`
          : i(
              `top-0 w-1/4`,
              n === `left` ? `left-0` : `right-0`,
              o ? `bottom-1/4` : `bottom-0`,
            ),
      )),
      (t[9] = n),
      (t[10] = o),
      (t[11] = v))
    : (v = t[11]);
  let y = n !== `bottom` && o ? l : void 0,
    b = n === `bottom` ? l : void 0,
    S;
  t[12] !== y || t[13] !== b
    ? ((S = { bottom: y, height: b }), (t[12] = y), (t[13] = b), (t[14] = S))
    : (S = t[14]);
  let C;
  t[15] !== n || t[16] !== _ || t[17] !== v || t[18] !== S
    ? ((C = (0, $.jsx)(u.div, {
        ref: _,
        "aria-hidden": !0,
        className: v,
        "data-unified-workspace-drop-target": n,
        dir: `ltr`,
        style: S,
      })),
      (t[15] = n),
      (t[16] = _),
      (t[17] = v),
      (t[18] = S),
      (t[19] = C))
    : (C = t[19]);
  let w;
  t[20] !== n || t[21] !== a || t[22] !== g
    ? ((w = g ? (0, $.jsx)(fe, { destination: n, direction: a }) : null),
      (t[20] = n),
      (t[21] = a),
      (t[22] = g),
      (t[23] = w))
    : (w = t[23]);
  let T;
  return (
    t[24] !== C || t[25] !== w
      ? ((T = (0, $.jsxs)($.Fragment, { children: [C, w] })),
        (t[24] = C),
        (t[25] = w),
        (t[26] = T))
      : (T = t[26]),
    T
  );
}
function fe(e) {
  let t = (0, Z.c)(33),
    { destination: r, direction: a, surface: o } = e,
    {
      bottomPanelTargetHeight: s,
      contentPaneWidthRatio: c,
      mainContentWidth: d,
    } = j(),
    f = (0, Q.useContext)(ee),
    p = D(re),
    m = D(ie),
    h = o ?? (f?.chatTabDragState == null ? `content` : `chat`),
    g = p
      ? h === `content` && f?.dragState?.draggedTab.tabId === m
      : h === `chat`,
    _ = (0, Q.useContext)(P),
    y = D(te),
    x = D(ae.tabIds$),
    S = f?.dragState?.sourceController === ae && x.length === 1,
    C = y && !S ? (_ ?? void 0) : void 0,
    w;
  t[0] !== c || t[1] !== d
    ? ((w = [d, c]), (t[0] = c), (t[1] = d), (t[2] = w))
    : (w = t[2]);
  let E;
  t[3] === g
    ? (E = t[4])
    : ((E = (e) => {
        let [t, n] = e,
          r = Math.min(t, ne(n, t, `unified`));
        return g ? t - r : r;
      }),
      (t[3] = g),
      (t[4] = E));
  let k = v(w, E),
    A;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = {
        placement: `bottom-start`,
        strategy: `fixed`,
        middleware: [
          O(pe),
          T({
            apply(e) {
              let { elements: t, rects: n } = e;
              Object.assign(t.floating.style, {
                height: `${n.reference.height}px`,
                width: `${n.reference.width}px`,
              });
            },
          }),
        ],
        whileElementsMounted: n,
      }),
      (t[5] = A))
    : (A = t[5]);
  let { floatingStyles: M, refs: N } = l(A),
    F;
  t[6] === N
    ? (F = t[7])
    : ((F = (e) => {
        N.setReference(e);
      }),
      (t[6] = N),
      (t[7] = F));
  let I = b(F),
    L;
  t[8] === N
    ? (L = t[9])
    : ((L = (e) => {
        N.setFloating(e);
      }),
      (t[8] = N),
      (t[9] = L));
  let R = b(L),
    z = r === `bottom` && `inset-x-0 bottom-0`,
    B = r === `left` && `inset-y-0 left-0`,
    V = r === `right` && `inset-y-0 right-0`,
    H;
  t[10] !== z || t[11] !== B || t[12] !== V
    ? ((H = i(`pointer-events-none absolute`, z, B, V)),
      (t[10] = z),
      (t[11] = B),
      (t[12] = V),
      (t[13] = H))
    : (H = t[13]);
  let U = r === `bottom` ? void 0 : C,
    W = r === `bottom` ? s : void 0,
    G = r === `bottom` ? void 0 : k,
    K;
  t[14] !== U || t[15] !== W || t[16] !== G
    ? ((K = { bottom: U, height: W, width: G }),
      (t[14] = U),
      (t[15] = W),
      (t[16] = G),
      (t[17] = K))
    : (K = t[17]);
  let q;
  t[18] !== I || t[19] !== K || t[20] !== H
    ? ((q = (0, $.jsx)(u.div, {
        ref: I,
        "aria-hidden": !0,
        className: H,
        dir: `ltr`,
        style: K,
      })),
      (t[18] = I),
      (t[19] = K),
      (t[20] = H),
      (t[21] = q))
    : (q = t[21]);
  let J;
  t[22] === r
    ? (J = t[23])
    : ((J = (0, $.jsx)(me, { destination: r })), (t[22] = r), (t[23] = J));
  let Y;
  t[24] !== r || t[25] !== a || t[26] !== M || t[27] !== R || t[28] !== J
    ? ((Y = (0, he.createPortal)(
        (0, $.jsx)(`div`, {
          ref: R,
          "aria-hidden": !0,
          className: `pointer-events-none z-50`,
          "data-unified-workspace-drop-indicator": r,
          dir: a,
          style: M,
          children: J,
        }),
        document.body,
      )),
      (t[24] = r),
      (t[25] = a),
      (t[26] = M),
      (t[27] = R),
      (t[28] = J),
      (t[29] = Y))
    : (Y = t[29]);
  let X;
  return (
    t[30] !== q || t[31] !== Y
      ? ((X = (0, $.jsxs)($.Fragment, { children: [q, Y] })),
        (t[30] = q),
        (t[31] = Y),
        (t[32] = X))
      : (X = t[32]),
    X
  );
}
function pe(e) {
  let { rects: t } = e;
  return -t.reference.height;
}
function me(e) {
  let t = (0, Z.c)(11),
    { destination: n } = e,
    r = S(),
    a = n === `bottom` && `border-t`,
    o = n === `left` && `border-r`,
    s = n === `right` && `border-l`,
    c;
  t[0] !== a || t[1] !== o || t[2] !== s
    ? ((c = i(
        `absolute top-0 left-0 border-default bg-codex-drop-overlay/60 select-none`,
        a,
        o,
        s,
      )),
      (t[0] = a),
      (t[1] = o),
      (t[2] = s),
      (t[3] = c))
    : (c = t[3]);
  let l = `calc(100% / ${r})`,
    u = `scale(${r})`,
    d = `calc(100% / ${r})`,
    f;
  t[4] !== l || t[5] !== u || t[6] !== d
    ? ((f = { height: l, transform: u, transformOrigin: `top left`, width: d }),
      (t[4] = l),
      (t[5] = u),
      (t[6] = d),
      (t[7] = f))
    : (f = t[7]);
  let p;
  return (
    t[8] !== c || t[9] !== f
      ? ((p = (0, $.jsx)(`div`, { className: c, style: f })),
        (t[8] = c),
        (t[9] = f),
        (t[10] = p))
      : (p = t[10]),
    p
  );
}
var Z, Q, he, $;
function ge() {
  return (ge = e(() => {
    ((Z = C()),
      le(),
      w(),
      d(),
      E(),
      y(),
      _(),
      (Q = m()),
      (he = s()),
      a(),
      Y(),
      z(),
      H(),
      W(),
      ce(),
      F(),
      k(),
      G(),
      h(),
      o(),
      U(),
      p(),
      X(),
      se(),
      M(),
      ($ = g()));
  }))();
}
export { ue as n, ge as r, fe as t };
//# sourceMappingURL=drop-zones-6dfee1893516.js.map
