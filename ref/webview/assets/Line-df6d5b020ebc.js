import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { Hcn as n, Ucn as r, cfn as i } from "./app-shared-122c56612a72.js";
import {
  $ as a,
  B as o,
  Bt as s,
  Et as c,
  Lt as l,
  Pt as u,
  Q as d,
  Rt as f,
  S as p,
  Tt as m,
  U as h,
  Ut as g,
  Wt as _,
  X as v,
  Z as y,
  bt as b,
  c as x,
  dt as S,
  ft as C,
  ht as ee,
  i as w,
  jt as T,
  kt as E,
  pt as D,
  r as te,
  vt as ne,
  x as re,
} from "./chartLayoutContext-85a04a96d3ad.js";
import {
  $ as ie,
  B as ae,
  Dn as oe,
  Dt as se,
  En as ce,
  G as le,
  Gt as ue,
  Ht as de,
  K as fe,
  M as pe,
  O as me,
  On as he,
  Q as ge,
  R as _e,
  Sn as ve,
  Tn as O,
  V as ye,
  W as be,
  X as xe,
  Z as Se,
  at as Ce,
  bt as k,
  ct as we,
  d as Te,
  dn as Ee,
  en as A,
  et as De,
  f as Oe,
  it as ke,
  k as Ae,
  kn as je,
  kt as Me,
  l as Ne,
  ln as Pe,
  lt as Fe,
  nt as Ie,
  ot as Le,
  p as Re,
  q as ze,
  qt as Be,
  tn as j,
  tt as Ve,
  u as He,
  wn as Ue,
  xn as We,
  yt as M,
  z as Ge,
  zt as Ke,
} from "./CartesianChart-d350b184fff1.js";
import { n as qe, t as Je } from "./Curve-86ac28f14ca0.js";
function N() {
  return (
    (N = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    N.apply(null, arguments)
  );
}
var Ye, P;
function F() {
  return (F = e(() => {
    ((Ye = t(i())),
      r(),
      b(),
      s(),
      m(),
      (P = (e) => {
        var t = e.cx,
          r = e.cy,
          i = e.r,
          a = e.className,
          o = n(`recharts-dot`, a);
        return T(t) && T(r) && T(i)
          ? Ye.createElement(
              `circle`,
              N({}, g(e), ne(e), { className: o, cx: t, cy: r, r: i }),
            )
          : null;
      }));
  }))();
}
function Xe(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function I(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Xe(Object(n), !0).forEach(function (t) {
          Ze(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Xe(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ze(e, t, n) {
  return (
    (t = Qe(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Qe(e) {
  var t = $e(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function $e(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function L() {
  return (
    (L = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    L.apply(null, arguments)
  );
}
function et(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = tt(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function tt(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function nt(e) {
  var t = e.option,
    r = e.dotProps,
    i = e.className;
  if ((0, z.isValidElement)(t)) return (0, z.cloneElement)(t, r);
  if (typeof t == `function`) return t(r);
  var a = n(i, typeof t == `boolean` ? `` : t.className),
    o = r ?? {};
  o.points;
  var s = et(o, at);
  return R.createElement(P, L({}, s, { className: a }));
}
function rt(e, t) {
  return e == null ? !1 : t ? !0 : e.length === 1;
}
function it(e) {
  var t = e.points,
    n = e.dot,
    r = e.className,
    i = e.dotClassName,
    a = e.dataKey,
    o = e.baseProps,
    s = e.needClip,
    c = e.clipPathId,
    l = e.zIndex,
    u = l === void 0 ? A.scatter : l;
  if (!rt(t, n)) return null;
  var d = Ce(n),
    f = je(n),
    p = t.map((e, r) => {
      var s = I(
        I(I({ r: 3 }, o), f),
        {},
        {
          index: r,
          cx: e.x ?? void 0,
          cy: e.y ?? void 0,
          dataKey: a,
          value: e.value,
          payload: e.payload,
          points: t,
        },
      );
      return R.createElement(nt, {
        key: `dot-${r}`,
        option: n,
        dotProps: s,
        className: i,
      });
    }),
    m = {};
  return (
    s && c != null && (m.clipPath = `url(#clipPath-${d ? `` : `dots-`}${c})`),
    R.createElement(
      M,
      { zIndex: u },
      R.createElement(O, L({ className: r }, m), p),
    )
  );
}
var R, z, at;
function ot() {
  return (ot = e(() => {
    ((R = t(i())),
      (z = i()),
      r(),
      F(),
      ce(),
      ke(),
      oe(),
      k(),
      j(),
      (at = [`points`]));
  }))();
}
function st(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function B(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? st(Object(n), !0).forEach(function (t) {
          ct(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : st(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ct(e, t, n) {
  return (
    (t = lt(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function lt(e) {
  var t = ut(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function ut(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function dt(e) {
  var t = e.points,
    n = e.mainColor,
    r = e.activeDot,
    i = e.itemDataKey,
    a = e.clipPath,
    o = e.zIndex,
    s = o === void 0 ? A.activeDot : o,
    c = ee(Me),
    l = Ae();
  if (t == null || l == null) return null;
  var u = t.find((e) => l.includes(e.payload));
  return E(u)
    ? null
    : V.createElement(
        M,
        { zIndex: s },
        V.createElement(ft, {
          point: u,
          childIndex: Number(c),
          mainColor: n,
          dataKey: i,
          activeDot: r,
          clipPath: a,
        }),
      );
}
var V, H, ft;
function pt() {
  return (pt = e(() => {
    ((V = t(i())),
      (H = i()),
      b(),
      F(),
      ce(),
      D(),
      se(),
      me(),
      m(),
      s(),
      k(),
      j(),
      (ft = (e) => {
        var t = e.point,
          n = e.childIndex,
          r = e.mainColor,
          i = e.activeDot,
          a = e.dataKey,
          o = e.clipPath;
        if (i === !1 || t.x == null || t.y == null) return null;
        var s = B(
            B(
              B(
                {},
                {
                  index: n,
                  dataKey: a,
                  cx: t.x,
                  cy: t.y,
                  r: 4,
                  fill: r ?? `none`,
                  strokeWidth: 2,
                  stroke: `#fff`,
                  payload: t.payload,
                  value: t.value,
                },
              ),
              _(i),
            ),
            ne(i),
          ),
          c = (0, H.isValidElement)(i)
            ? (0, H.cloneElement)(i, s)
            : typeof i == `function`
              ? i(s)
              : V.createElement(P, s);
        return V.createElement(
          O,
          { className: `recharts-active-dot`, clipPath: o },
          c,
        );
      }));
  }))();
}
function U() {
  return (
    (U = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    U.apply(null, arguments)
  );
}
function mt(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = ht(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function ht(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function gt(e) {
  try {
    return (e && e.getTotalLength && e.getTotalLength()) || 0;
  } catch {
    return 0;
  }
}
function _t(e, t) {
  return `${t}px ${e}px`;
}
function vt(e) {
  return e.length % 2 == 0 ? e : [...e, ...e];
}
function yt(e, t) {
  for (var n = [], r = 0; r < t; ++r) n.push(...e);
  return n;
}
function bt(e, t, n) {
  var r = vt(n),
    i = r.reduce((e, t) => e + t, 0);
  if (!i) return _t(t, e);
  for (
    var a = Math.floor(e / i), o = e % i, s = [], c = 0, l = 0;
    c < r.length;
    l += (u = r[c]) ?? 0, ++c
  ) {
    var u,
      d = r[c];
    if (d != null && l + d > o) {
      s = [...r.slice(0, c), o - l];
      break;
    }
  }
  var f = s.length % 2 == 0 ? [0, t] : [t];
  return [...yt(r, a), ...s, ...f].map((e) => `${e}px`).join(`, `);
}
function xt(e, t, n) {
  return e
    ? bt(
        n,
        t,
        `${e}`.split(/[,\s]+/gim).map((e) => parseFloat(e)),
      )
    : _t(t, n);
}
function St(e) {
  (e.animationElapsedTime, e.isAnimating, e.isEntrance);
  var t = e.visibleLength,
    n = e.strokeDasharray,
    r = e.connectNulls,
    i = mt(e, wt),
    a = r ?? !1,
    o;
  if (t != null) {
    var s = i.pathRef;
    o = xt(n, gt(s?.current ?? null), t);
  } else n != null && (o = String(n));
  return Ct.createElement(
    Je,
    U({}, i, { connectNulls: a, strokeDasharray: o }),
  );
}
var Ct, wt;
function Tt() {
  return (Tt = e(() => {
    ((Ct = t(i())),
      qe(),
      (wt = [
        `animationElapsedTime`,
        `isAnimating`,
        `isEntrance`,
        `visibleLength`,
        `strokeDasharray`,
        `connectNulls`,
      ]));
  }))();
}
function Et(e) {
  var t = (0, W.useRef)(0),
    n = (0, W.useRef)(0),
    r = (0, W.useRef)(!1),
    i = (0, W.useRef)(e);
  return (
    i.current !== e && ((t.current = n.current), (i.current = e)),
    (0, W.useCallback)((e, i) => {
      if (r.current) return null;
      var a = Math.min(f(t.current + e * i), i);
      return e > 0 && i > 0 && ((n.current = Math.max(n.current, a)), a >= i)
        ? ((r.current = !0), null)
        : a;
    }, [])
  );
}
var W;
function Dt() {
  return (Dt = e(() => {
    ((W = i()), l());
  }))();
}
function Ot(e) {
  return e.type === `line`;
}
var G, K, q, kt, At, jt, Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    (C(),
      $(),
      Pe(),
      te(),
      Ke(),
      d(),
      (G = (e, t, n, r) => de(e, `xAxis`, t, r)),
      (K = (e, t, n, r) => ue(e, `xAxis`, t, r)),
      (q = (e, t, n, r) => de(e, `yAxis`, n, r)),
      (kt = (e, t, n, r) => ue(e, `yAxis`, n, r)),
      (At = S([w, G, q, K, kt], (e, t, n, r, i) =>
        a(e, `xAxis`) ? o(t, r, !1) : o(n, i, !1),
      )),
      (jt = (e, t, n, r, i) => i),
      (Mt = S([Be, jt], (e, t) => e.filter(Ot).find((e) => e.id === t))),
      (Nt = S([w, G, q, K, kt, Mt, At, Ee], (e, t, n, r, i, a, o, s) => {
        var c = s.chartData,
          l = s.dataStartIndex,
          u = s.dataEndIndex;
        if (
          !(
            a == null ||
            t == null ||
            n == null ||
            r == null ||
            i == null ||
            r.length === 0 ||
            i.length === 0 ||
            o == null ||
            (e !== `horizontal` && e !== `vertical`)
          )
        ) {
          var d = a.dataKey,
            f = a.data,
            p = f != null && f.length > 0 ? f : c?.slice(l, u + 1);
          if (p != null)
            return Zt({
              layout: e,
              xAxis: t,
              yAxis: n,
              xAxisTicks: r,
              yAxisTicks: i,
              dataKey: d,
              bandSize: o,
              displayedData: p,
            });
        }
      })));
  }))();
}
function Ft(e) {
  var t = _(e),
    n = 3,
    r = 2;
  if (t != null) {
    var i = t.r,
      a = t.strokeWidth,
      o = Number(i),
      s = Number(a);
    return (
      (Number.isNaN(o) || o < 0) && (o = n),
      (Number.isNaN(s) || s < 0) && (s = r),
      { r: o, strokeWidth: s }
    );
  }
  return { r: n, strokeWidth: r };
}
function It() {
  return (It = e(() => {
    s();
  }))();
}
function J() {
  return (
    (J = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    J.apply(null, arguments)
  );
}
function Lt(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Rt(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function Rt(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function zt(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Y(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? zt(Object(n), !0).forEach(function (t) {
          Bt(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : zt(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Bt(e, t, n) {
  return (
    (t = Vt(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Vt(e) {
  var t = Ht(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ht(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ut(e) {
  try {
    return (e && e.getTotalLength && e.getTotalLength()) || 0;
  } catch {
    return 0;
  }
}
function Wt(e) {
  var t = 0,
    n = 0;
  for (var r of e)
    r.status === `matched` &&
      r.prev.x != null &&
      r.next.x != null &&
      ((t += r.next.x - r.prev.x), n++);
  return n > 0 ? t / n : 0;
}
function Gt(e) {
  var t = e.clipPathId,
    n = e.points,
    r = e.props,
    i = r.dot,
    a = r.dataKey,
    o = r.needClip;
  r.id;
  var s = Lt(r, $t),
    c = g(s);
  return X.createElement(it, {
    points: n,
    dot: i,
    className: `recharts-line-dots`,
    dotClassName: `recharts-line-dot`,
    dataKey: a,
    baseProps: c,
    needClip: o,
    clipPathId: t,
  });
}
function Kt(e) {
  var t = e.showLabels,
    n = e.children,
    r = e.points,
    i = (0, Z.useMemo)(
      () =>
        r?.map((e) => {
          var t = {
            x: e.x ?? 0,
            y: e.y ?? 0,
            width: 0,
            lowerWidth: 0,
            upperWidth: 0,
            height: 0,
          };
          return Y(
            Y({}, t),
            {},
            {
              value: e.value,
              payload: e.payload,
              viewBox: t,
              parentViewBox: void 0,
              fill: void 0,
            },
          );
        }),
      [r],
    );
  return X.createElement(Le, { value: t ? i : void 0 }, n);
}
function qt(e) {
  var t = e.clipPathId,
    n = e.pathRef,
    r = e.points,
    i = e.props,
    a = e.animationElapsedTime,
    o = e.isAnimating,
    s = e.isEntrance,
    c = e.visibleLength,
    l = i.type,
    u = i.layout,
    d = i.connectNulls,
    f = i.needClip,
    p = i.shape,
    m = i.strokeDasharray,
    h = Lt(i, en),
    g = Y(
      Y({}, he(h)),
      {},
      {
        fill: `none`,
        className: `recharts-line-curve`,
        clipPath: f ? `url(#clipPath-${t})` : void 0,
        points: r,
        type: l,
        layout: u,
        connectNulls: d,
        strokeDasharray: m ?? i.strokeDasharray,
        pathRef: n,
        animationElapsedTime: a,
        isAnimating: o,
        isEntrance: i.animateNewValues ? s : !1,
        visibleLength: c,
      },
    );
  return X.createElement(
    X.Fragment,
    null,
    r?.length > 1 &&
      X.createElement(Ve, { option: p, DefaultShape: Q.shape, shapeProps: g }),
    X.createElement(Gt, { points: r, clipPathId: t, props: i }),
  );
}
function Jt(e) {
  var t = e.clipPathId,
    n = e.props,
    r = e.pathRef,
    i = e.previousPointsRef,
    a = n.points,
    o = n.isAnimationActive,
    s = n.animationBegin,
    c = n.animationDuration,
    l = n.animationEasing,
    u = n.animationMatchBy,
    d = n.animationInterpolateFn,
    f = n.layout,
    p = Ut(r.current),
    m = fe(n.onAnimationStart, n.onAnimationEnd),
    h = m.isAnimating,
    g = m.handleAnimationStart,
    _ = m.handleAnimationEnd,
    v = !h,
    y = Et(a),
    b = (0, Z.useCallback)((e) => e > 0 && p > 0, [p]);
  return X.createElement(
    Kt,
    { points: a, showLabels: v },
    n.children,
    X.createElement(
      be,
      {
        animationInput: a,
        animationIdPrefix: `recharts-line-`,
        items: a,
        previousItemsRef: i,
        isAnimationActive: o,
        animationBegin: s,
        animationDuration: c,
        animationEasing: l,
        onAnimationStart: g,
        onAnimationEnd: _,
        animationInterpolateFn: d,
        animationMatchBy: u,
        shouldUpdatePreviousRef: b,
        layout: f,
      },
      (e, i, a) => {
        var o = h || i < 1,
          s = o ? y(i, p) : null;
        return X.createElement(qt, {
          props: n,
          points: e,
          clipPathId: t,
          pathRef: r,
          animationElapsedTime: i,
          isAnimating: o,
          isEntrance: a,
          visibleLength: s,
        });
      },
    ),
    X.createElement(we, { label: n.label }),
  );
}
function Yt(e) {
  var t = e.clipPathId,
    n = e.props,
    r = (0, Z.useRef)(null),
    i = (0, Z.useRef)(null);
  return X.createElement(Jt, {
    props: n,
    clipPathId: t,
    previousPointsRef: r,
    pathRef: i,
  });
}
function Xt(e) {
  var t = Ue(e, Q),
    n = t.activeDot,
    r = t.animateNewValues,
    i = t.animationBegin,
    a = t.animationDuration,
    o = t.animationEasing,
    s = t.connectNulls,
    c = t.dot,
    l = t.hide,
    u = t.isAnimationActive,
    d = t.label,
    f = t.legendType,
    m = t.xAxisId,
    h = t.yAxisId,
    g = t.id,
    _ = Lt(t, tn),
    v = Te(m, h).needClip,
    y = pe(),
    b = x(),
    S = p(),
    C = ee((e) => Nt(e, m, h, S, g));
  if ((b !== `horizontal` && b !== `vertical`) || C == null || y == null)
    return null;
  var w = y.height,
    T = y.width,
    E = y.x,
    D = y.y;
  return X.createElement(
    sn,
    J({}, _, {
      id: g,
      connectNulls: s,
      dot: c,
      activeDot: n,
      animateNewValues: r,
      animationBegin: i,
      animationDuration: a,
      animationEasing: o,
      isAnimationActive: u,
      hide: l,
      label: d,
      legendType: f,
      xAxisId: m,
      yAxisId: h,
      points: C,
      layout: b,
      height: w,
      width: T,
      left: E,
      top: D,
      needClip: v,
    }),
  );
}
function Zt(e) {
  var t = e.layout,
    n = e.xAxis,
    r = e.yAxis,
    i = e.xAxisTicks,
    a = e.yAxisTicks,
    o = e.dataKey,
    s = e.bandSize;
  return e.displayedData
    .map((e, c) => {
      var l = y(e, o);
      if (t === `horizontal`)
        return {
          x: h({ axis: n, ticks: i, bandSize: s, entry: e, index: c }),
          y: (E(l) ? null : r.scale.map(l)) ?? null,
          value: l,
          payload: e,
        };
      var u = E(l) ? null : n.scale.map(l),
        d = h({ axis: r, ticks: a, bandSize: s, entry: e, index: c });
      return u == null || d == null
        ? null
        : { x: u, y: d, value: l, payload: e };
    })
    .filter(Boolean);
}
function Qt(e) {
  var t = Ue(e, Q),
    n = p();
  return X.createElement(ae, { id: t.id, type: `line` }, (e) =>
    X.createElement(
      X.Fragment,
      null,
      X.createElement(Se, { legendPayload: rn(t) }),
      X.createElement(an, {
        dataKey: t.dataKey,
        data: t.data,
        stroke: t.stroke,
        strokeWidth: t.strokeWidth,
        fill: t.fill,
        name: t.name,
        hide: t.hide,
        unit: t.unit,
        formatter: t.formatter,
        tooltipType: t.tooltipType,
        id: e,
      }),
      X.createElement(_e, {
        type: `line`,
        id: e,
        data: t.data,
        xAxisId: t.xAxisId,
        yAxisId: t.yAxisId,
        zAxisId: 0,
        dataKey: t.dataKey,
        hide: t.hide,
        isPanorama: n,
      }),
      X.createElement(Xt, J({}, t, { id: e })),
    ),
  );
}
var X, Z, $t, en, tn, nn, Q, rn, an, on, sn, cn;
function $() {
  return ($ = e(() => {
    ((X = t(i())),
      (Z = i()),
      r(),
      ce(),
      Tt(),
      Dt(),
      Fe(),
      ot(),
      m(),
      ke(),
      d(),
      pt(),
      De(),
      Re(),
      He(),
      te(),
      re(),
      Pt(),
      D(),
      ge(),
      le(),
      ze(),
      me(),
      ye(),
      Ge(),
      s(),
      oe(),
      It(),
      Ie(),
      k(),
      j(),
      We(),
      ($t = [`id`]),
      (en = [
        `type`,
        `layout`,
        `connectNulls`,
        `needClip`,
        `shape`,
        `strokeDasharray`,
      ]),
      (tn = [
        `activeDot`,
        `animateNewValues`,
        `animationBegin`,
        `animationDuration`,
        `animationEasing`,
        `connectNulls`,
        `dot`,
        `hide`,
        `isAnimationActive`,
        `label`,
        `legendType`,
        `xAxisId`,
        `yAxisId`,
        `id`,
      ]),
      (nn = (e, t) => {
        if (e == null) return [];
        if (t === 1)
          return e.flatMap((e) => (e.status === `removed` ? [] : [e.next]));
        var n = Wt(e),
          r = [];
        for (var i of e)
          if (i.status === `matched`)
            r.push(
              Y(
                Y({}, i.next),
                {},
                { x: c(i.prev.x, i.next.x, t), y: c(i.prev.y, i.next.y, t) },
              ),
            );
          else if (i.status === `added`) {
            if (i.next.x != null) {
              var a = i.next.x - n;
              r.push(
                Y(Y({}, i.next), {}, { x: c(a, i.next.x, t), y: i.next.y }),
              );
            } else r.push(i.next);
          } else if (i.status === `removed` && i.prev.x != null) {
            var o = i.prev.x + n;
            r.push(Y(Y({}, i.prev), {}, { x: c(i.prev.x, o, t), y: i.prev.y }));
          }
        return r;
      }),
      (Q = {
        activeDot: !0,
        animateNewValues: !0,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
        animationInterpolateFn: nn,
        animationMatchBy: xe,
        connectNulls: !1,
        dot: !0,
        fill: `#fff`,
        hide: !1,
        isAnimationActive: `auto`,
        label: !1,
        legendType: `line`,
        shape: St,
        stroke: `#3182bd`,
        strokeWidth: 1,
        xAxisId: 0,
        yAxisId: 0,
        zIndex: A.line,
        type: `linear`,
      }),
      (rn = (e) => {
        var t = e.dataKey,
          n = e.name,
          r = e.stroke,
          i = e.legendType;
        return [
          {
            inactive: e.hide,
            dataKey: t,
            type: i,
            color: r,
            value: v(n, t),
            payload: e,
          },
        ];
      }),
      (an = X.memo((e) => {
        var t = e.dataKey,
          n = e.data,
          r = e.stroke,
          i = e.strokeWidth,
          a = e.fill,
          o = e.name,
          s = e.hide,
          c = e.unit,
          l = e.formatter,
          d = e.tooltipType,
          f = e.id,
          p = {
            dataDefinedOnItem: n,
            getPosition: u,
            settings: {
              stroke: r,
              strokeWidth: i,
              fill: a,
              dataKey: t,
              nameKey: void 0,
              name: v(o, t),
              hide: s,
              type: d,
              color: r,
              unit: c,
              formatter: l,
              graphicalItemId: f,
            },
          };
        return X.createElement(ie, { tooltipEntrySettings: p });
      })),
      (on = (e, t) => ({
        x: e.x ?? void 0,
        y: e.y ?? void 0,
        value: e.value,
        errorVal: y(e.payload, t),
      })),
      (sn = class extends Z.Component {
        render() {
          var e = this.props,
            t = e.hide,
            r = e.dot,
            i = e.points,
            a = e.className,
            o = e.xAxisId,
            s = e.yAxisId,
            c = e.top,
            l = e.left,
            u = e.width,
            d = e.height,
            f = e.id,
            p = e.needClip,
            m = e.zIndex;
          if (t) return null;
          var h = n(`recharts-line`, a),
            g = f,
            _ = Ft(r),
            v = _.r,
            y = _.strokeWidth,
            b = Ce(r),
            x = v * 2 + y,
            S = p ? `url(#clipPath-${b ? `` : `dots-`}${g})` : void 0;
          return X.createElement(
            M,
            { zIndex: m },
            X.createElement(
              O,
              { className: h },
              p &&
                X.createElement(
                  `defs`,
                  null,
                  X.createElement(Ne, {
                    clipPathId: g,
                    xAxisId: o,
                    yAxisId: s,
                  }),
                  !b &&
                    X.createElement(
                      `clipPath`,
                      { id: `clipPath-dots-${g}` },
                      X.createElement(`rect`, {
                        x: l - x / 2,
                        y: c - x / 2,
                        width: u + x,
                        height: d + x,
                      }),
                    ),
                ),
              X.createElement(
                Oe,
                {
                  xAxisId: o,
                  yAxisId: s,
                  data: i,
                  dataPointFormatter: on,
                  errorBarOffset: 0,
                },
                X.createElement(Yt, { props: this.props, clipPathId: g }),
              ),
            ),
            X.createElement(dt, {
              activeDot: this.props.activeDot,
              points: i,
              mainColor: this.props.stroke,
              itemDataKey: this.props.dataKey,
              clipPath: S,
            }),
          );
        }
      }),
      (cn = X.memo(Qt, ve)),
      (cn.displayName = `Line`));
  }))();
}
export { $ as n, cn as t };
//# sourceMappingURL=Line-df6d5b020ebc.js.map
