import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  GJt as n,
  KJt as r,
  P$ as i,
  P7t as a,
  Qen as ee,
  UPt as o,
  UT as s,
  W7t as c,
  WT as l,
  Zen as u,
  _7t as d,
  _tn as f,
  btn as p,
  cfn as m,
  f7t as h,
  iin as te,
  ltn as ne,
  m7t as re,
  oin as ie,
  qPt as g,
  rin as _,
  sfn as v,
  utn as y,
  vtn as b,
  y7t as x,
  ytn as S,
} from "./app-shared-122c56612a72.js";
import {
  GPn as ae,
  Hvn as C,
  SFn as oe,
  Uvn as se,
  WPn as ce,
  XPn as le,
  _Ln as w,
  aFn as ue,
  aon as T,
  bFn as de,
  don as fe,
  fFn as pe,
  iFn as me,
  nFn as he,
  vFn as E,
  vLn as ge,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as D,
  n as _e,
  r as O,
  t as ve,
} from "./thread-summary-panel-layout-488b931a4b80.js";
var ye, k, A;
function j() {
  return (j = e(() => {
    (h(),
      me(),
      r(),
      i(),
      T(),
      D(),
      (ye = { displayMode: `overlay`, isPopoverOpen: !1 }),
      (k = c(n, ye)),
      (A = a(t, (e, { get: t }) => {
        if (t(fe)) return !1;
        let n = he(e === !0 ? t(pe) : t(ue, e), e),
          r = t(k);
        return (
          ve({
            displayMode: r.displayMode,
            isPinned: n,
            isPopoverOpen: r.isPopoverOpen || (typeof e != `boolean` && n),
          }).visibleSurface != null
        );
      })));
  }))();
}
function M(e, t) {
  let n = (0, we.c)(15),
    r = t !== void 0 && t,
    i = x(ae),
    a = x(le),
    ee = (0, F.useContext)(de),
    o = b(0),
    s = ee?.mainContentTargetWidth ?? o,
    c;
  n[0] !== r || n[1] !== s || n[2] !== e
    ? ((c = () => {
        P(e, r ? `overlay` : O(s.get()));
      }),
      (n[0] = r),
      (n[1] = s),
      (n[2] = e),
      (n[3] = c))
    : (c = n[3]);
  let l = c,
    u;
  (n[4] === l
    ? (u = n[5])
    : ((u = () => {
        te.update(l);
      }),
      (n[4] = l),
      (n[5] = u)),
    p(s, `change`, u));
  let d;
  n[6] === l
    ? (d = n[7])
    : ((d = () => (l(), () => _(l))), (n[6] = l), (n[7] = d));
  let f;
  (n[8] !== i || n[9] !== a || n[10] !== l
    ? ((f = [i, a, l]), (n[8] = i), (n[9] = a), (n[10] = l), (n[11] = f))
    : (f = n[11]),
    (0, F.useLayoutEffect)(d, f));
  let m, h;
  (n[12] === e
    ? ((m = n[13]), (h = n[14]))
    : ((m = () => () => {
        e.set(k, N);
      }),
      (h = [e]),
      (n[12] = e),
      (n[13] = m),
      (n[14] = h)),
    (0, F.useLayoutEffect)(m, h));
}
function N(e) {
  return e.isPopoverOpen ? { ...e, isPopoverOpen: !1 } : e;
}
function be(e) {
  let t = (0, we.c)(86),
    {
      contentShiftResetKey: r,
      floatingPanelWidth: i,
      getCurrentPinStateKey: a,
      isEnabled: o,
      pinStateKey: s,
    } = e === void 0 ? {} : e,
    c = o === void 0 || o,
    u = s === void 0 || s,
    f = re(n),
    m = ee(),
    h = (0, F.useId)(),
    te = x(u === !0 ? pe : null),
    ne = d(u === !0 ? null : ue, u !== !0 && u),
    ie = he(u === !0 ? te : ne, u),
    _ = x(ce),
    v = x(ge),
    y = x(ae),
    S = x(fe),
    C = x(le),
    oe = x(k),
    w = c && ie,
    T = i ?? 300,
    me = c && i == null && (oe.isPopoverOpen || (typeof u != `boolean` && ie)),
    E = x(l),
    D = x(se),
    _e = (0, F.useContext)(de),
    ye = b(0),
    A = _e?.mainContentTargetWidth ?? ye,
    j = b(
      Se({
        isSummaryPanelPinned: w,
        floatingPanelWidth: i,
        mainContentTargetWidth: A.get(),
      }),
    ),
    M;
  t[0] === A
    ? (M = t[1])
    : ((M = (e) => A.on(`change`, e)), (t[0] = A), (t[1] = M));
  let N = { subscribe: M, getSnapshot: () => O(A.get(), T) },
    be = (0, F.useSyncExternalStore)(N.subscribe, N.getSnapshot, N.getSnapshot),
    P = (0, F.useRef)(null),
    I;
  t[2] === j ? (I = t[3]) : ((I = j.get()), (t[2] = j), (t[3] = I));
  let L = (0, F.useRef)(I),
    R = (0, F.useRef)(!1),
    z = (0, F.useRef)(r),
    Te = (0, F.useRef)(_),
    Ee = (0, F.useRef)(v),
    De = ve({ displayMode: be, isPinned: w && i == null, isPopoverOpen: me }),
    B = De.shouldShow && !S,
    V = B || (i != null && be !== `overlay`) ? 308 + T - 300 : 0,
    H = b(V),
    U;
  (t[4] !== D || t[5] !== f || t[6] !== h
    ? ((U = (e) => {
        D && g(f, h, Math.abs(e) * 2);
      }),
      (t[4] = D),
      (t[5] = f),
      (t[6] = h),
      (t[7] = U))
    : (U = t[7]),
    p(j, `change`, U));
  let W;
  (t[8] !== D || t[9] !== f || t[10] !== h
    ? ((W = (e) => {
        D || g(f, h, e);
      }),
      (t[8] = D),
      (t[9] = f),
      (t[10] = h),
      (t[11] = W))
    : (W = t[11]),
    p(H, `change`, W));
  let G, K;
  (t[12] !== j || t[13] !== D || t[14] !== f || t[15] !== H || t[16] !== h
    ? ((G = () => (
        g(f, h, D ? Math.abs(j.get()) * 2 : H.get()),
        () => {
          g(f, h, null);
        }
      )),
      (K = [j, D, f, H, h]),
      (t[12] = j),
      (t[13] = D),
      (t[14] = f),
      (t[15] = H),
      (t[16] = h),
      (t[17] = G),
      (t[18] = K))
    : ((G = t[17]), (K = t[18])),
    (0, F.useLayoutEffect)(G, K));
  let q, J;
  (t[19] !== E || t[20] !== H || t[21] !== V
    ? ((J = () => {
        let e = V;
        if (H.get() === e) return;
        let t = Ce(H, e, E);
        return () => t?.stop();
      }),
      (q = [V, E, H]),
      (t[19] = E),
      (t[20] = H),
      (t[21] = V),
      (t[22] = q),
      (t[23] = J))
    : ((q = t[22]), (J = t[23])),
    (0, F.useEffect)(J, q));
  let Y;
  t[24] !== j ||
  t[25] !== r ||
  t[26] !== z ||
  t[27] !== i ||
  t[28] !== a ||
  t[29] !== v ||
  t[30] !== c ||
  t[31] !== A ||
  t[32] !== u ||
  t[33] !== _ ||
  t[34] !== f ||
  t[35] !== m
    ? ((Y = () => {
        let e = Te.current !== _,
          t = Ee.current !== v;
        if (!R.current && z.current === r && !e && !t) return;
        ((R.current = !1), (z.current = r), (Te.current = _), (Ee.current = v));
        let n = xe(f, c, a?.() ?? u, A.get(), i);
        if (((L.current = n), P.current?.stop(), e)) {
          m(() => j.set(n));
          return;
        }
        j.jump(n);
      }),
      (t[24] = j),
      (t[25] = r),
      (t[26] = z),
      (t[27] = i),
      (t[28] = a),
      (t[29] = v),
      (t[30] = c),
      (t[31] = A),
      (t[32] = u),
      (t[33] = _),
      (t[34] = f),
      (t[35] = m),
      (t[36] = Y))
    : (Y = t[36]);
  let X;
  (t[37] !== j ||
  t[38] !== r ||
  t[39] !== i ||
  t[40] !== a ||
  t[41] !== v ||
  t[42] !== c ||
  t[43] !== w ||
  t[44] !== A ||
  t[45] !== u ||
  t[46] !== _ ||
  t[47] !== f ||
  t[48] !== m
    ? ((X = [j, r, i, a, v, c, w, A, u, _, f, m]),
      (t[37] = j),
      (t[38] = r),
      (t[39] = i),
      (t[40] = a),
      (t[41] = v),
      (t[42] = c),
      (t[43] = w),
      (t[44] = A),
      (t[45] = u),
      (t[46] = _),
      (t[47] = f),
      (t[48] = m),
      (t[49] = X))
    : (X = t[49]),
    (0, F.useLayoutEffect)(Y, X));
  let Z;
  (t[50] !== j ||
  t[51] !== i ||
  t[52] !== a ||
  t[53] !== c ||
  t[54] !== u ||
  t[55] !== f ||
  t[56] !== E
    ? ((Z = (e) => {
        if (R.current) return;
        let t = xe(f, c, a?.() ?? u, e, i);
        L.current !== t &&
          ((L.current = t), P.current?.stop(), (P.current = Ce(j, t, E)));
      }),
      (t[50] = j),
      (t[51] = i),
      (t[52] = a),
      (t[53] = c),
      (t[54] = u),
      (t[55] = f),
      (t[56] = E),
      (t[57] = Z))
    : (Z = t[57]),
    p(A, `change`, Z));
  let Q;
  t[58] !== j ||
  t[59] !== i ||
  t[60] !== a ||
  t[61] !== c ||
  t[62] !== A ||
  t[63] !== u ||
  t[64] !== f ||
  t[65] !== E
    ? ((Q = () => {
        let e = xe(f, c, a?.() ?? u, A.get(), i);
        L.current !== e &&
          ((L.current = e), P.current?.stop(), (P.current = Ce(j, e, E)));
      }),
      (t[58] = j),
      (t[59] = i),
      (t[60] = a),
      (t[61] = c),
      (t[62] = A),
      (t[63] = u),
      (t[64] = f),
      (t[65] = E),
      (t[66] = Q))
    : (Q = t[66]);
  let Oe;
  (t[67] !== j ||
  t[68] !== i ||
  t[69] !== a ||
  t[70] !== c ||
  t[71] !== y ||
  t[72] !== C ||
  t[73] !== w ||
  t[74] !== A ||
  t[75] !== u ||
  t[76] !== f ||
  t[77] !== E
    ? ((Oe = [j, i, a, c, w, y, C, A, u, f, E]),
      (t[67] = j),
      (t[68] = i),
      (t[69] = a),
      (t[70] = c),
      (t[71] = y),
      (t[72] = C),
      (t[73] = w),
      (t[74] = A),
      (t[75] = u),
      (t[76] = f),
      (t[77] = E),
      (t[78] = Oe))
    : (Oe = t[78]),
    (0, F.useEffect)(Q, Oe));
  let ke, Ae;
  (t[79] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = () => () => {
        ((R.current = !0), P.current?.stop());
      }),
      (Ae = []),
      (t[79] = ke),
      (t[80] = Ae))
    : ((ke = t[79]), (Ae = t[80])),
    (0, F.useLayoutEffect)(ke, Ae));
  let je = De.shouldHideInlineImmediately || S,
    Me = S ? null : De.visibleSurface,
    $;
  return (
    t[81] !== j || t[82] !== B || t[83] !== je || t[84] !== Me
      ? (($ = {
          contentShift: j,
          shouldHideInlineImmediately: je,
          shouldShow: B,
          visibleSurface: Me,
        }),
        (t[81] = j),
        (t[82] = B),
        (t[83] = je),
        (t[84] = Me),
        (t[85] = $))
      : ($ = t[85]),
    $
  );
}
function xe(e, t, n, r, i) {
  return Se({
    isSummaryPanelPinned: t && he(n === !0 ? e.get(pe) : e.get(ue, n), n),
    floatingPanelWidth: i,
    mainContentTargetWidth: r,
  });
}
function Se({
  isSummaryPanelPinned: e,
  floatingPanelWidth: t,
  mainContentTargetWidth: n,
}) {
  let r = O(n, t);
  return _e(
    t != null && r === `overlay`
      ? { displayMode: O(n), isPinned: e }
      : { displayMode: r, isPinned: t != null || e, panelWidth: t },
  );
}
function P(e, t) {
  e.set(k, (e) => {
    let n = t === `overlay` && e.isPopoverOpen;
    return e.displayMode === t && e.isPopoverOpen === n
      ? e
      : { displayMode: t, isPopoverOpen: n };
  });
}
function Ce(e, t, n) {
  return n ? (e.set(t), null) : ne(e, t, E);
}
var we, F;
function I() {
  return (I = e(() => {
    ((we = v()),
      y(),
      ie(),
      u(),
      f(),
      S(),
      h(),
      (F = m()),
      oe(),
      w(),
      me(),
      C(),
      o(),
      r(),
      s(),
      T(),
      D(),
      j());
  }))();
}
export { A as a, j as i, be as n, k as o, M as r, I as t };
//# sourceMappingURL=use-thread-summary-panel-2e6d8c37589b.js.map
