import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { Hcn as n, Ucn as r, cfn as i } from "./app-shared-122c56612a72.js";
import {
  B as a,
  Bt as o,
  C as s,
  Ct as c,
  Dt as l,
  Et as u,
  H as d,
  J as f,
  K as p,
  Nt as m,
  Pt as h,
  Q as g,
  S as _,
  T as v,
  Tt as y,
  Ut as b,
  V as x,
  W as S,
  Wt as C,
  X as w,
  Z as T,
  _ as ee,
  bt as E,
  c as D,
  d as te,
  dt as O,
  et as ne,
  ft as k,
  g as A,
  ht as j,
  i as M,
  jt as N,
  kt as P,
  l as re,
  mt as F,
  nt as ie,
  pt as I,
  r as ae,
  rt as oe,
  s as se,
  w as ce,
  x as le,
  yt as ue,
} from "./chartLayoutContext-85a04a96d3ad.js";
import {
  $ as de,
  B as fe,
  Bt as pe,
  Dt as me,
  En as he,
  Ft as ge,
  G as _e,
  Gt as L,
  H as ve,
  Ht as R,
  J as ye,
  K as be,
  L as xe,
  Mt as Se,
  Nt as Ce,
  Ot as we,
  Pt as Te,
  Q as Ee,
  Qt as De,
  R as Oe,
  Sn as ke,
  Tn as z,
  U as Ae,
  Ut as je,
  V as Me,
  W as Ne,
  Wt as Pe,
  Z as Fe,
  Zt as Ie,
  _ as Le,
  an as Re,
  bt as ze,
  ct as Be,
  d as Ve,
  en as B,
  et as He,
  f as Ue,
  g as We,
  gn as Ge,
  gt as Ke,
  h as qe,
  hn as Je,
  ht as Ye,
  in as Xe,
  it as Ze,
  kt as Qe,
  l as $e,
  ln as et,
  lt as tt,
  m as nt,
  n as rt,
  nn as it,
  nt as at,
  on as ot,
  ot as st,
  p as ct,
  q as lt,
  qt as ut,
  rn as dt,
  rt as ft,
  t as pt,
  tn as mt,
  tt as ht,
  u as gt,
  un as _t,
  wn as vt,
  xn as yt,
  yt as V,
  z as bt,
  zt as xt,
} from "./CartesianChart-d350b184fff1.js";
import { n as St, t as Ct } from "./tiny-invariant-b34bc475860a.js";
var wt;
function Tt() {
  return (Tt = e(() => {
    ((wt = (e) => null), (wt.displayName = `Cell`));
  }))();
}
var Et, Dt, Ot;
function kt() {
  return (kt = e(() => {
    (I(),
      Se(),
      (Et = (e, t, n) => {
        var r = F();
        return (i, a) => (o) => {
          (e?.(i, a, o),
            r(
              ge({
                activeIndex: String(a),
                activeDataKey: t,
                activeCoordinate: i.tooltipPosition,
                activeGraphicalItemId: n,
              }),
            ));
        };
      }),
      (Dt = (e) => {
        var t = F();
        return (n, r) => (i) => {
          (e?.(n, r, i), t(Ce()));
        };
      }),
      (Ot = (e, t, n) => {
        var r = F();
        return (i, a) => (o) => {
          (e?.(i, a, o),
            r(
              Te({
                activeIndex: String(a),
                activeDataKey: t,
                activeCoordinate: i.tooltipPosition,
                activeGraphicalItemId: n,
              }),
            ));
        };
      }));
  }))();
}
function At(e, t) {
  return Ft(e) || Pt(e, t) || Mt(e, t) || jt();
}
function jt() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Mt(e, t) {
  if (e) {
    if (typeof e == `string`) return Nt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Nt(e, t)
          : void 0
    );
  }
}
function Nt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Pt(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function Ft(e) {
  if (Array.isArray(e)) return e;
}
var It, Lt;
function Rt() {
  return (Rt = e(() => {
    (y(),
      (It = (e, t, n) => {
        var r = n ?? e;
        if (!P(r)) return c(r, t, 0);
      }),
      (Lt = (e, t, n) => {
        var r = {},
          i = e.filter(Ie),
          a = e.filter((e) => e.stackId == null),
          o = i.reduce((e, t) => {
            var n = e[t.stackId];
            return ((n ??= []), n.push(t), (e[t.stackId] = n), e);
          }, r),
          s = Object.entries(o).map((e) => {
            var r = At(e, 2),
              i = r[0],
              a = r[1];
            return {
              stackId: i,
              dataKeys: a.map((e) => e.dataKey),
              barSize: It(t, n, a[0]?.barSize),
            };
          }),
          c = a.map((e) => ({
            stackId: void 0,
            dataKeys: [e.dataKey].filter((e) => e != null),
            barSize: It(t, n, e.barSize),
          }));
        return [...s, ...c];
      }));
  }))();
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
function Bt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? zt(Object(n), !0).forEach(function (t) {
          Vt(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : zt(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Vt(e, t, n) {
  return (
    (t = Ht(t)) in e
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
function Ht(e) {
  var t = Ut(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ut(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Wt(e, t, n, r, i) {
  var a = r.length;
  if (!(a < 1)) {
    var o = c(e, n, 0, !0),
      s,
      l = [];
    if (oe(r[0]?.barSize)) {
      var u = !1,
        d = n / a,
        f = r.reduce((e, t) => e + (t.barSize || 0), 0);
      ((f += (a - 1) * o),
        f >= n && ((f -= (a - 1) * o), (o = 0)),
        f >= n && d > 0 && ((u = !0), (d *= 0.9), (f = a * d)));
      var p = { offset: Math.round((n - f) / 2) - o, size: 0 };
      s = r.reduce((e, t) => {
        var n = {
            stackId: t.stackId,
            dataKeys: t.dataKeys,
            position: {
              offset: p.offset + p.size + o,
              size: u ? d : (t.barSize ?? 0),
            },
          },
          r = [...e, n];
        return ((p = n.position), r);
      }, l);
    } else {
      var m = c(t, n, 0, !0);
      n - 2 * m - (a - 1) * o <= 0 && (o = 0);
      var h = (n - 2 * m - (a - 1) * o) / a;
      h > 1 && (h = Math.round(h));
      var g = oe(i) ? Math.min(h, i) : h;
      s = r.reduce(
        (e, t, n) => [
          ...e,
          {
            stackId: t.stackId,
            dataKeys: t.dataKeys,
            position: { offset: m + (h + o) * n + (h - g) / 2, size: g },
          },
        ],
        l,
      );
    }
    return s;
  }
}
var Gt;
function Kt() {
  return (Kt = e(() => {
    (y(),
      (Gt = (e, t, n, r, i, a, o) => {
        var s = P(o) ? t : o,
          c = Wt(n, r, i === a ? a : i, e, s);
        return (
          i !== a &&
            c != null &&
            (c = c.map((e) =>
              Bt(
                Bt({}, e),
                {},
                {
                  position: Bt(
                    Bt({}, e.position),
                    {},
                    { offset: e.position.offset - i / 2 },
                  ),
                },
              ),
            )),
          c
        );
      }));
  }))();
}
var qt;
function Jt() {
  return (Jt = e(() => {
    qt = (e, t) => {
      var n = De(t);
      if (e && n != null && t != null) {
        var r = t.stackId;
        if (r != null) {
          var i = e[r];
          if (i) {
            var a = i.stackedData;
            if (a) return a.find((e) => e.key === n);
          }
        }
      }
    };
  }))();
}
var Yt;
function Xt() {
  return (Xt = e(() => {
    Yt = (e, t) => {
      if (e != null && t != null) {
        var n = e.find(
          (e) =>
            e.stackId === t.stackId &&
            t.dataKey != null &&
            e.dataKeys.includes(t.dataKey),
        );
        if (n != null) return n.position;
      }
    };
  }))();
}
function Zt(e, t) {
  return e &&
    typeof e == `object` &&
    `zIndex` in e &&
    typeof e.zIndex == `number` &&
    oe(e.zIndex)
    ? e.zIndex
    : t;
}
function Qt() {
  return (Qt = e(() => {}))();
}
function $t(e, t) {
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
function H(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? $t(Object(n), !0).forEach(function (t) {
          en(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : $t(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function en(e, t, n) {
  return (
    (t = tn(t)) in e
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
function tn(e) {
  var t = nn(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function nn(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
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
function rn(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = an(e, t);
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
function an(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function on(e) {
  var t = e.option,
    n = e.lineItemProps,
    r;
  if (W.isValidElement(t)) r = W.cloneElement(t, n);
  else if (typeof t == `function`) r = t(n);
  else {
    var i = n.x1,
      a = n.y1,
      o = n.x2,
      s = n.y2,
      c = n.key,
      l = rn(n, fn),
      u = b(l) ?? {};
    u.offset;
    var d = rn(u, pn);
    r = W.createElement(
      `line`,
      U({}, d, { x1: i, y1: a, x2: o, y2: s, fill: `none`, key: c }),
    );
  }
  return r;
}
function sn(e) {
  var t = e.x,
    n = e.width,
    r = e.horizontal,
    i = r === void 0 || r,
    a = e.horizontalPoints;
  if (!i || !a || !a.length) return null;
  (e.xAxisId, e.yAxisId);
  var o = rn(e, mn),
    s = a.map((e, r) => {
      var a = H(
        H({}, o),
        {},
        { x1: t, y1: e, x2: t + n, y2: e, key: `line-${r}`, index: r },
      );
      return W.createElement(on, {
        key: `line-${r}`,
        option: i,
        lineItemProps: a,
      });
    });
  return W.createElement(
    `g`,
    { className: `recharts-cartesian-grid-horizontal` },
    s,
  );
}
function cn(e) {
  var t = e.y,
    n = e.height,
    r = e.vertical,
    i = r === void 0 || r,
    a = e.verticalPoints;
  if (!i || !a || !a.length) return null;
  (e.xAxisId, e.yAxisId);
  var o = rn(e, hn),
    s = a.map((e, r) => {
      var a = H(
        H({}, o),
        {},
        { x1: e, y1: t, x2: e, y2: t + n, key: `line-${r}`, index: r },
      );
      return W.createElement(on, {
        option: i,
        lineItemProps: a,
        key: `line-${r}`,
      });
    });
  return W.createElement(
    `g`,
    { className: `recharts-cartesian-grid-vertical` },
    s,
  );
}
function ln(e) {
  var t = e.horizontalFill,
    n = e.fillOpacity,
    r = e.x,
    i = e.y,
    a = e.width,
    o = e.height,
    s = e.horizontalPoints,
    c = e.horizontal;
  if (!(c === void 0 || c) || !t || !t.length || s == null) return null;
  var l = s.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
  i !== l[0] && l.unshift(0);
  var u = l.map((e, s) => {
    var c = l[s + 1],
      u = c == null ? i + o - e : c - e;
    if (u <= 0) return null;
    var d = s % t.length;
    return W.createElement(`rect`, {
      key: `react-${s}`,
      y: e,
      x: r,
      height: u,
      width: a,
      stroke: `none`,
      fill: t[d],
      fillOpacity: n,
      className: `recharts-cartesian-grid-bg`,
    });
  });
  return W.createElement(
    `g`,
    { className: `recharts-cartesian-gridstripes-horizontal` },
    u,
  );
}
function un(e) {
  var t = e.vertical,
    n = t === void 0 || t,
    r = e.verticalFill,
    i = e.fillOpacity,
    a = e.x,
    o = e.y,
    s = e.width,
    c = e.height,
    l = e.verticalPoints;
  if (!n || !r || !r.length) return null;
  var u = l.map((e) => Math.round(e + a - a)).sort((e, t) => e - t);
  a !== u[0] && u.unshift(0);
  var d = u.map((e, t) => {
    var n = u[t + 1],
      l = n == null ? a + s - e : n - e;
    if (l <= 0) return null;
    var d = t % r.length;
    return W.createElement(`rect`, {
      key: `react-${t}`,
      x: e,
      y: o,
      width: l,
      height: c,
      stroke: `none`,
      fill: r[d],
      fillOpacity: i,
      className: `recharts-cartesian-grid-bg`,
    });
  });
  return W.createElement(
    `g`,
    { className: `recharts-cartesian-gridstripes-vertical` },
    d,
  );
}
function dn(e) {
  var t = re(),
    n = se(),
    r = te(),
    i = H(
      H({}, vt(e, yn)),
      {},
      {
        x: N(e.x) ? e.x : r.left,
        y: N(e.y) ? e.y : r.top,
        width: N(e.width) ? e.width : r.width,
        height: N(e.height) ? e.height : r.height,
      },
    ),
    a = i.xAxisId,
    o = i.yAxisId,
    s = i.x,
    c = i.y,
    l = i.width,
    u = i.height,
    d = i.syncWithTicks,
    f = i.horizontalValues,
    p = i.verticalValues,
    m = _(),
    h = j((e) => pe(e, `xAxis`, a, m)),
    g = j((e) => pe(e, `yAxis`, o, m));
  if (!ie(l) || !ie(u) || !N(s) || !N(c)) return null;
  var v = i.verticalCoordinatesGenerator || _n,
    y = i.horizontalCoordinatesGenerator || vn,
    b = i.horizontalPoints,
    x = i.verticalPoints;
  if ((!b || !b.length) && typeof y == `function`) {
    var S = f && f.length,
      C = y(
        {
          yAxis: g ? H(H({}, g), {}, { ticks: S ? f : g.ticks }) : void 0,
          width: t ?? l,
          height: n ?? u,
          offset: r,
        },
        S ? !0 : d,
      );
    (ee(
      Array.isArray(C),
      `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof C}]`,
    ),
      Array.isArray(C) && (b = C));
  }
  if ((!x || !x.length) && typeof v == `function`) {
    var w = p && p.length,
      T = v(
        {
          xAxis: h ? H(H({}, h), {}, { ticks: w ? p : h.ticks }) : void 0,
          width: t ?? l,
          height: n ?? u,
          offset: r,
        },
        w ? !0 : d,
      );
    (ee(
      Array.isArray(T),
      `verticalCoordinatesGenerator should return Array but instead it returned [${typeof T}]`,
    ),
      Array.isArray(T) && (x = T));
  }
  return W.createElement(
    V,
    { zIndex: i.zIndex },
    W.createElement(
      `g`,
      { className: `recharts-cartesian-grid` },
      W.createElement(gn, {
        fill: i.fill,
        fillOpacity: i.fillOpacity,
        x: i.x,
        y: i.y,
        width: i.width,
        height: i.height,
        ry: i.ry,
      }),
      W.createElement(ln, U({}, i, { horizontalPoints: b })),
      W.createElement(un, U({}, i, { verticalPoints: x })),
      W.createElement(
        sn,
        U({}, i, { offset: r, horizontalPoints: b, xAxis: h, yAxis: g }),
      ),
      W.createElement(
        cn,
        U({}, i, { offset: r, verticalPoints: x, xAxis: h, yAxis: g }),
      ),
    ),
  );
}
var W, fn, pn, mn, hn, gn, _n, vn, yn;
function bn() {
  return (bn = e(() => {
    ((W = t(i())),
      A(),
      y(),
      g(),
      Le(),
      qe(),
      ae(),
      xt(),
      I(),
      le(),
      o(),
      ze(),
      mt(),
      (fn = [`x1`, `y1`, `x2`, `y2`, `key`]),
      (pn = [`offset`]),
      (mn = [`xAxisId`, `yAxisId`]),
      (hn = [`xAxisId`, `yAxisId`]),
      (gn = (e) => {
        var t = e.fill;
        if (!t || t === `none`) return null;
        var n = e.fillOpacity,
          r = e.x,
          i = e.y,
          a = e.width,
          o = e.height,
          s = e.ry;
        return W.createElement(`rect`, {
          x: r,
          y: i,
          ry: s,
          width: a,
          height: o,
          stroke: `none`,
          fill: t,
          fillOpacity: n,
          className: `recharts-cartesian-grid-bg`,
        });
      }),
      (_n = (e, t) => {
        var n = e.xAxis,
          r = e.width,
          i = e.height,
          a = e.offset;
        return S(
          We(
            H(
              H(H({}, nt), n),
              {},
              { ticks: f(n, !0), viewBox: { x: 0, y: 0, width: r, height: i } },
            ),
          ),
          a.left,
          a.left + a.width,
          t,
        );
      }),
      (vn = (e, t) => {
        var n = e.yAxis,
          r = e.width,
          i = e.height,
          a = e.offset;
        return S(
          We(
            H(
              H(H({}, nt), n),
              {},
              { ticks: f(n, !0), viewBox: { x: 0, y: 0, width: r, height: i } },
            ),
          ),
          a.top,
          a.top + a.height,
          t,
        );
      }),
      (yn = {
        horizontal: !0,
        vertical: !0,
        horizontalPoints: [],
        verticalPoints: [],
        stroke: `#ccc`,
        fill: `none`,
        verticalFill: [],
        horizontalFill: [],
        xAxisId: 0,
        yAxisId: 0,
        syncWithTicks: !1,
        zIndex: B.grid,
      }),
      (dn.displayName = `CartesianGrid`));
  }))();
}
function G(e, t) {
  return e.graphicalItems.cartesianItems.find((e) => e.id === t)?.xAxisId ?? 0;
}
function K(e, t) {
  return e.graphicalItems.cartesianItems.find((e) => e.id === t)?.yAxisId ?? 0;
}
function xn() {
  return (xn = e(() => {
    xe();
  }))();
}
function Sn(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Cn(e, t);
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
function Cn(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function wn(e) {
  var t = e.option,
    n = Sn(e, En);
  return Tn.createElement(ht, {
    option: t,
    DefaultShape: Dn,
    shapeProps: n,
    activeClassName: `recharts-active-bar`,
    inActiveClassName: `recharts-inactive-bar`,
  });
}
var Tn, En, Dn, On;
function kn() {
  return (kn = e(() => {
    ((Tn = t(i())),
      Ct(),
      Ge(),
      at(),
      y(),
      (En = [`option`]),
      (Dn = Je),
      (On = function (e) {
        var t =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
        return (n, r) => {
          if (N(e)) return e;
          var i = N(n) || P(n);
          return i
            ? e(n, r)
            : (!i &&
                St(
                  !1,
                  `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`,
                ),
              t);
        };
      }));
  }))();
}
var An, jn, q, Mn, Nn, Pn, Fn, In, Ln, Rn, zn, Bn, Vn, Hn, Un, Wn, Gn, Kn, qn;
function Jn() {
  return (Jn = e(() => {
    (k(),
      xt(),
      y(),
      g(),
      Zr(),
      ae(),
      et(),
      s(),
      it(),
      Rt(),
      Kt(),
      Jt(),
      xn(),
      Xt(),
      (An = (e, t, n) => n),
      (jn = (e, t) => t),
      (q = O([ut, jn], (e, t) =>
        e.filter((e) => e.type === `bar`).find((e) => e.id === t),
      )),
      (Mn = O([q], (e) => e?.maxBarSize)),
      (Nn = (e, t, n, r) => r),
      (Pn = O([M, ut, G, K, An], (e, t, n, r, i) =>
        t
          .filter((t) =>
            e === `horizontal` ? t.xAxisId === n : t.yAxisId === r,
          )
          .filter((e) => e.isPanorama === i)
          .filter((e) => e.hide === !1)
          .filter((e) => e.type === `bar`),
      )),
      (Fn = (e, t, n) => {
        var r = M(e),
          i = G(e, t),
          a = K(e, t);
        if (i != null && a != null)
          return r === `horizontal`
            ? Pe(e, `yAxis`, a, n)
            : Pe(e, `xAxis`, i, n);
      }),
      (In = (e, t) => {
        var n = M(e),
          r = G(e, t),
          i = K(e, t);
        if (r != null && i != null)
          return n === `horizontal` ? je(e, `xAxis`, r) : je(e, `yAxis`, i);
      }),
      (Ln = O([Pn, Re, In], Lt)),
      (Rn = (e, t, n) => {
        var r = q(e, t);
        if (r == null) return 0;
        var i = G(e, t),
          o = K(e, t);
        if (i == null || o == null) return 0;
        var s = M(e),
          c = ot(e),
          l = r.maxBarSize,
          u = P(l) ? c : l,
          d,
          f;
        return (
          s === `horizontal`
            ? ((d = R(e, `xAxis`, i, n)), (f = L(e, `xAxis`, i, n)))
            : ((d = R(e, `yAxis`, o, n)), (f = L(e, `yAxis`, o, n))),
          a(d, f, !0) ?? u ?? 0
        );
      }),
      (zn = (e, t, n) => {
        var r = M(e),
          i = G(e, t),
          o = K(e, t);
        if (i != null && o != null) {
          var s, c;
          return (
            r === `horizontal`
              ? ((s = R(e, `xAxis`, i, n)), (c = L(e, `xAxis`, i, n)))
              : ((s = R(e, `yAxis`, o, n)), (c = L(e, `yAxis`, o, n))),
            a(s, c)
          );
        }
      }),
      (Bn = O([Ln, ot, Xe, dt, Rn, zn, Mn], Gt)),
      (Vn = (e, t, n) => {
        var r = G(e, t);
        if (r != null) return R(e, `xAxis`, r, n);
      }),
      (Hn = (e, t, n) => {
        var r = K(e, t);
        if (r != null) return R(e, `yAxis`, r, n);
      }),
      (Un = (e, t, n) => {
        var r = G(e, t);
        if (r != null) return L(e, `xAxis`, r, n);
      }),
      (Wn = (e, t, n) => {
        var r = K(e, t);
        if (r != null) return L(e, `yAxis`, r, n);
      }),
      (Gn = O([Bn, q], Yt)),
      (Kn = O([Fn, q], qt)),
      (qn = O(
        [v, ce, Vn, Hn, Un, Wn, Gn, M, _t, zn, Kn, q, Nn],
        (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
          var p = c.chartData,
            m = c.dataStartIndex,
            h = c.dataEndIndex;
          if (
            !(
              d == null ||
              o == null ||
              t == null ||
              (s !== `horizontal` && s !== `vertical`) ||
              n == null ||
              r == null ||
              i == null ||
              a == null ||
              l == null
            )
          ) {
            var g = d.data,
              _ = g != null && g.length > 0 ? g : p?.slice(m, h + 1);
            if (_ != null)
              return Lr({
                layout: s,
                barSettings: d,
                pos: o,
                parentViewBox: t,
                bandSize: l,
                xAxis: n,
                yAxis: r,
                xAxisTicks: i,
                yAxisTicks: a,
                stackedData: u,
                displayedData: _,
                offset: e,
                cells: f,
                dataStartIndex: m,
              });
          }
        },
      )));
  }))();
}
var Yn, Xn, Zn, Qn, $n, er, tr;
function nr() {
  return (nr = e(() => {
    (k(),
      xt(),
      Jn(),
      (Yn = (e, t) => t),
      (Xn = (e, t, n) => n),
      (Zn = O([Yn, ut, Xn], (e, t, n) =>
        t
          .filter((e) => e.type === `bar`)
          .filter((t) => t.stackId === e)
          .filter((e) => e.isPanorama === n)
          .filter((e) => !e.hide),
      )),
      (Qn = O([Zn], (e) => e.map((e) => e.id))),
      ($n = (e, t) => {
        if (!e) return t;
        if (!t) return e;
        var n = Math.min(e.x, e.x + e.width, t.x, t.x + t.width),
          r = Math.min(e.y, e.y + e.height, t.y, t.y + t.height),
          i = Math.max(e.x, e.x + e.width, t.x, t.x + t.width),
          a = Math.max(e.y, e.y + e.height, t.y, t.y + t.height);
        return { x: n, y: r, width: i - n, height: a - r };
      }),
      (er = (e, t, n) => {
        var r = Qn(e, t, n),
          i = [];
        return (
          r.forEach((t) => {
            qn(e, t, n, void 0)?.forEach((e) => {
              var t = e.originalDataIndex;
              i[t] = $n(i[t], e);
            });
          }),
          i
        );
      }),
      (tr = O([(e) => e, Yn, Xn], er)));
  }))();
}
function rr() {
  return (
    (rr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    rr.apply(null, arguments)
  );
}
function ir(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = ar(e, t);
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
function ar(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var J, Y, or, sr, cr, lr, ur, dr, fr, pr, mr, hr;
function gr() {
  return (gr = e(() => {
    ((J = t(i())),
      (Y = i()),
      g(),
      ve(),
      I(),
      nr(),
      le(),
      he(),
      Ge(),
      yt(),
      (or = [`index`]),
      (sr = (0, Y.createContext)(void 0)),
      (cr = (e) => {
        var t = (0, Y.useContext)(sr);
        if (t != null) return t.stackId;
        if (e != null) return p(e);
      }),
      (lr = { radius: 0 }),
      (ur = (e, t) => `recharts-bar-stack-clip-path-${e}-${t}`),
      (dr = (e) => {
        var t = (0, Y.useContext)(sr);
        if (t != null) {
          var n = t.stackId;
          return `url(#${ur(n, e)})`;
        }
      }),
      (fr = (e) => {
        var t = e.index,
          n = ir(e, or),
          r = dr(t);
        return J.createElement(
          z,
          rr({ className: `recharts-bar-stack-layer`, clipPath: r }, n),
        );
      }),
      (pr = (e) => {
        var t = e.stackId,
          n = e.radius,
          r = _(),
          i = j((e) => tr(e, t, r));
        return i == null || i.length === 0
          ? null
          : J.createElement(
              `defs`,
              null,
              i.map((e, r) => {
                if (e == null) return null;
                var i = ur(t, r);
                return J.createElement(
                  `clipPath`,
                  { key: i, id: i },
                  J.createElement(Je, {
                    isAnimationActive: !1,
                    isUpdateAnimationActive: !1,
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    radius: n,
                  }),
                );
              }),
            );
      }),
      (mr = (e) => {
        var t = Ae(`recharts-bar-stack`, p(e.stackId)),
          n = vt(e, lr),
          r = n.children,
          i = n.radius,
          a = (0, Y.useMemo)(() => ({ stackId: t, radius: i }), [t, i]);
        return J.createElement(
          sr.Provider,
          { value: a },
          J.createElement(pr, { stackId: t, radius: i }),
          r,
        );
      }),
      (hr = J.memo(mr, ke)));
  }))();
}
function _r(e, t) {
  return Sr(e) || xr(e, t) || yr(e, t) || vr();
}
function vr() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yr(e, t) {
  if (e) {
    if (typeof e == `string`) return br(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? br(e, t)
          : void 0
    );
  }
}
function br(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function xr(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function Sr(e) {
  if (Array.isArray(e)) return e;
}
function X() {
  return (
    (X = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    X.apply(null, arguments)
  );
}
function Cr(e, t) {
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
function Z(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Cr(Object(n), !0).forEach(function (t) {
          wr(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Cr(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function wr(e, t, n) {
  return (
    (t = Tr(t)) in e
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
function Tr(e) {
  var t = Er(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Er(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Dr(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Or(e, t);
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
function Or(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function kr(e) {
  var t = j(Qe),
    n = e.data,
    r = e.dataKey,
    i = e.background,
    a = e.allOtherBarProps,
    o = a.onMouseEnter,
    s = a.onMouseLeave,
    c = a.onClick,
    l = Dr(a, zr),
    u = Et(o, r, a.id),
    d = Dt(s),
    f = Ot(c, r, a.id);
  if (!i || n == null) return null;
  var p = C(i);
  return Q.createElement(
    V,
    { zIndex: Zt(i, B.barBackground) },
    n.map((e, n) => {
      e.value;
      var a = e.background;
      e.tooltipPosition;
      var o = Dr(e, Br);
      if (!a) return null;
      var s = u(e, e.originalDataIndex),
        c = d(e, e.originalDataIndex),
        m = f(e, e.originalDataIndex),
        h = Z(
          Z(
            Z(
              Z(
                Z(
                  { option: i, isActive: String(e.originalDataIndex) === t },
                  o,
                ),
                {},
                { fill: `#eee` },
                a,
              ),
              p,
            ),
            ue(l, e, n),
          ),
          {},
          {
            onMouseEnter: s,
            onMouseLeave: c,
            onClick: m,
            dataKey: r,
            index: n,
            className: `recharts-bar-background-rectangle`,
          },
        );
      return Q.createElement(wn, X({ key: `background-bar-${n}` }, h));
    }),
  );
}
function Ar(e) {
  var t = e.showLabels,
    n = e.children,
    r = e.rects?.map((e) => {
      var t = {
        x: e.x,
        y: e.y,
        width: e.width,
        lowerWidth: e.width,
        upperWidth: e.width,
        height: e.height,
      };
      return Z(
        Z({}, t),
        {},
        {
          value: e.value,
          payload: e.payload,
          parentViewBox: e.parentViewBox,
          viewBox: t,
          fill: e.fill,
        },
      );
    });
  return Q.createElement(st, { value: t ? r : void 0 }, n);
}
function jr(e) {
  var t = e.shape,
    n = e.activeBar,
    r = e.baseProps,
    i = e.entry,
    a = e.index,
    o = e.dataKey,
    s = j(Qe),
    c = j(we),
    l = n && String(i.originalDataIndex) === s && (c == null || o === c),
    u = _r((0, $.useState)(!1), 2),
    d = u[0],
    f = u[1],
    p = _r((0, $.useState)(!1), 2),
    m = p[0],
    h = p[1];
  (0, $.useEffect)(() => {
    var e;
    return (
      l
        ? (f(!0),
          (e = requestAnimationFrame(() => {
            h(!0);
          })))
        : h(!1),
      () => {
        cancelAnimationFrame(e);
      }
    );
  }, [l]);
  var g = (0, $.useCallback)(() => {
      l || f(!1);
    }, [l]),
    _ = l && m,
    v = l || d,
    y = l ? (n === !0 ? t : n) : t,
    b = Q.createElement(
      wn,
      X({}, r, { name: String(r.name) }, i, {
        isActive: _,
        option: y,
        index: a,
        dataKey: o,
        animationElapsedTime: e.animationElapsedTime,
        isAnimating: e.isAnimating,
        isEntrance: e.isEntrance,
        onTransitionEnd: g,
      }),
    );
  return v
    ? Q.createElement(
        V,
        { zIndex: B.activeBar },
        Q.createElement(fr, { index: i.originalDataIndex }, b),
      )
    : b;
}
function Mr(e) {
  var t = e.shape,
    n = e.baseProps,
    r = e.entry,
    i = e.index,
    a = e.dataKey;
  return Q.createElement(
    wn,
    X({}, n, { name: String(n.name) }, r, {
      isActive: !1,
      option: t,
      index: i,
      dataKey: a,
      animationElapsedTime: e.animationElapsedTime,
      isAnimating: e.isAnimating,
      isEntrance: e.isEntrance,
    }),
  );
}
function Nr(e) {
  var t = e.data,
    n = e.props,
    r = e.animationElapsedTime,
    i = e.isAnimating,
    a = e.isEntrance,
    o = b(n) ?? {},
    s = o.id,
    c = Dr(o, Vr),
    l = n.shape,
    u = n.dataKey,
    d = n.activeBar,
    f = n.onMouseEnter,
    p = n.onClick,
    m = n.onMouseLeave,
    h = Dr(n, Hr),
    g = Et(f, u, s),
    _ = Dt(m),
    v = Ot(p, u, s);
  return t
    ? Q.createElement(
        Q.Fragment,
        null,
        t.map((e, t) =>
          Q.createElement(
            fr,
            X(
              {
                index: e.originalDataIndex,
                key: `rectangle-${e?.x}-${e?.y}-${e?.value}-${t}`,
                className: `recharts-bar-rectangle`,
              },
              ue(h, e, t),
              {
                onMouseEnter: g(e, e.originalDataIndex),
                onMouseLeave: _(e, e.originalDataIndex),
                onClick: v(e, e.originalDataIndex),
              },
            ),
            d
              ? Q.createElement(jr, {
                  shape: l,
                  activeBar: d,
                  baseProps: c,
                  entry: e,
                  index: t,
                  dataKey: u,
                  animationElapsedTime: r,
                  isAnimating: i,
                  isEntrance: a,
                })
              : Q.createElement(Mr, {
                  shape: l,
                  baseProps: c,
                  entry: e,
                  index: t,
                  dataKey: u,
                  animationElapsedTime: r,
                  isAnimating: i,
                  isEntrance: a,
                }),
          ),
        ),
      )
    : null;
}
function Pr(e) {
  var t = e.props,
    n = e.previousRectanglesRef,
    r = t.data,
    i = t.isAnimationActive,
    a = t.animationBegin,
    o = t.animationDuration,
    s = t.animationEasing,
    c = t.animationInterpolateFn,
    l = t.layout,
    u = be(t.onAnimationStart, t.onAnimationEnd),
    d = u.isAnimating,
    f = u.handleAnimationStart,
    p = u.handleAnimationEnd;
  return Q.createElement(
    Ar,
    { showLabels: !d, rects: r },
    Q.createElement(
      Ne,
      {
        animationInput: r,
        animationIdPrefix: `recharts-bar-`,
        items: r,
        previousItemsRef: n,
        isAnimationActive: i,
        animationBegin: a,
        animationDuration: o,
        animationEasing: s,
        onAnimationStart: f,
        onAnimationEnd: p,
        animationInterpolateFn: c,
        animationMatchBy: t.animationMatchBy,
        layout: l,
      },
      (e, n, r) =>
        Q.createElement(
          z,
          null,
          Q.createElement(Nr, {
            props: t,
            data: e,
            animationElapsedTime: n,
            isAnimating: d || n < 1,
            isEntrance: r,
          }),
        ),
    ),
    Q.createElement(Be, { label: t.label }),
    t.children,
  );
}
function Fr(e) {
  var t = (0, $.useRef)(null);
  return Q.createElement(Pr, { previousRectanglesRef: t, props: e });
}
function Ir(e) {
  var t = e.xAxisId,
    n = e.yAxisId,
    r = e.hide,
    i = e.legendType,
    a = e.minPointSize,
    o = e.activeBar,
    s = e.animationBegin,
    c = e.animationDuration,
    l = e.animationEasing,
    u = e.isAnimationActive,
    d = Ve(t, n).needClip,
    f = D(),
    p = _(),
    m = ft(e.children, wt),
    h = j((t) => qn(t, e.id, p, m));
  if (f !== `vertical` && f !== `horizontal`) return null;
  var g,
    v = h?.[0];
  return (
    (g =
      v == null || v.height == null || v.width == null
        ? 0
        : f === `vertical`
          ? v.height / 2
          : v.width / 2),
    Q.createElement(
      Ue,
      {
        xAxisId: t,
        yAxisId: n,
        data: h,
        dataPointFormatter: qr,
        errorBarOffset: g,
      },
      Q.createElement(
        Jr,
        X({}, e, {
          layout: f,
          needClip: d,
          data: h,
          xAxisId: t,
          yAxisId: n,
          hide: r,
          legendType: i,
          minPointSize: a,
          activeBar: o,
          animationBegin: s,
          animationDuration: c,
          animationEasing: l,
          isAnimationActive: u,
        }),
      ),
    )
  );
}
function Lr(e) {
  var t = e.layout,
    n = e.barSettings,
    r = n.dataKey,
    i = n.minPointSize,
    a = n.hasCustomShape,
    o = e.pos,
    s = e.bandSize,
    c = e.xAxis,
    u = e.yAxis,
    f = e.xAxisTicks,
    p = e.yAxisTicks,
    h = e.stackedData,
    g = e.displayedData,
    _ = e.offset,
    v = e.cells,
    y = e.parentViewBox,
    b = e.dataStartIndex,
    S = t === `horizontal` ? u : c,
    C = h ? S.scale.domain() : null,
    w = x({ numericAxis: S }),
    ee = S.scale.map(w);
  return g
    .map((e, n) => {
      var g, x, S, E, D, te;
      if (h) {
        var O = h[n + b];
        if (O == null) return null;
        g = ne(O, C);
      } else ((g = T(e, r)), Array.isArray(g) || (g = [w, g]));
      var k = On(i, Kr)(g[1], n);
      if (t === `horizontal`) {
        var A = u.scale.map(g[0]),
          j = u.scale.map(g[1]);
        if (A == null || j == null) return null;
        ((x = d({
          axis: c,
          ticks: f,
          bandSize: s,
          offset: o.offset,
          entry: e,
          index: n,
        })),
          (S = j ?? A ?? void 0),
          (E = o.size));
        var M = A - j;
        if (
          ((D = l(M) ? 0 : M),
          (te = { x, y: _.top, width: E, height: _.height }),
          Math.abs(k) > 0 && Math.abs(D) < Math.abs(k))
        ) {
          var N = m(D || k) * (Math.abs(k) - Math.abs(D));
          ((S -= N), (D += N));
        }
      } else {
        var P = c.scale.map(g[0]),
          re = c.scale.map(g[1]);
        if (P == null || re == null) return null;
        if (
          ((x = P),
          (S = d({
            axis: u,
            ticks: p,
            bandSize: s,
            offset: o.offset,
            entry: e,
            index: n,
          })),
          (E = re - P),
          (D = o.size),
          (te = { x: _.left, y: S, width: _.width, height: D }),
          Math.abs(k) > 0 && Math.abs(E) < Math.abs(k))
        ) {
          var F = m(E || k) * (Math.abs(k) - Math.abs(E));
          E += F;
        }
      }
      return x == null ||
        S == null ||
        E == null ||
        D == null ||
        (!a && (E === 0 || D === 0))
        ? null
        : Z(
            Z({}, e),
            {},
            {
              stackedBarStart: ee,
              x,
              y: S,
              width: E,
              height: D,
              value: h ? g : g[1],
              payload: e,
              background: te,
              tooltipPosition: { x: x + E / 2, y: S + D / 2 },
              parentViewBox: y,
              originalDataIndex: n,
            },
            v && v[n] && v[n].props,
          );
    })
    .filter(Boolean);
}
function Rr(e) {
  var t = vt(e, Yr),
    n = cr(t.stackId),
    r = _();
  return Q.createElement(fe, { id: t.id, type: `bar` }, (e) =>
    Q.createElement(
      Q.Fragment,
      null,
      Q.createElement(Fe, { legendPayload: Ur(t) }),
      Q.createElement(Wr, {
        dataKey: t.dataKey,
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
      Q.createElement(Oe, {
        type: `bar`,
        id: e,
        data: void 0,
        xAxisId: t.xAxisId,
        yAxisId: t.yAxisId,
        zAxisId: 0,
        dataKey: t.dataKey,
        stackId: n,
        hide: t.hide,
        barSize: t.barSize,
        minPointSize: t.minPointSize,
        maxBarSize: t.maxBarSize,
        isPanorama: r,
        hasCustomShape: t.shape != null && t.shape !== Dn,
      }),
      Q.createElement(
        V,
        { zIndex: t.zIndex },
        Q.createElement(Ir, X({}, t, { id: e })),
      ),
    ),
  );
}
var Q, $, zr, Br, Vr, Hr, Ur, Wr, Gr, Kr, qr, Jr, Yr, Xr;
function Zr() {
  return (Zr = e(() => {
    ((Q = t(i())),
      ($ = i()),
      r(),
      he(),
      Tt(),
      tt(),
      y(),
      Ze(),
      g(),
      E(),
      kn(),
      kt(),
      He(),
      ct(),
      gt(),
      ae(),
      Jn(),
      I(),
      le(),
      me(),
      Ee(),
      Me(),
      bt(),
      o(),
      _e(),
      lt(),
      ze(),
      mt(),
      Qt(),
      yt(),
      gr(),
      (zr = [`onMouseEnter`, `onMouseLeave`, `onClick`]),
      (Br = [`value`, `background`, `tooltipPosition`]),
      (Vr = [`id`]),
      (Hr = [`onMouseEnter`, `onClick`, `onMouseLeave`]),
      (Ur = (e) => {
        var t = e.dataKey,
          n = e.name,
          r = e.fill,
          i = e.legendType;
        return [
          {
            inactive: e.hide,
            dataKey: t,
            type: i,
            color: r,
            value: w(n, t),
            payload: e,
          },
        ];
      }),
      (Wr = Q.memo((e) => {
        var t = e.dataKey,
          n = e.stroke,
          r = e.strokeWidth,
          i = e.fill,
          a = e.name,
          o = e.hide,
          s = e.unit,
          c = e.formatter,
          l = e.tooltipType,
          u = e.id,
          d = {
            dataDefinedOnItem: void 0,
            getPosition: h,
            settings: {
              stroke: n,
              strokeWidth: r,
              fill: i,
              dataKey: t,
              nameKey: void 0,
              name: w(a, t),
              hide: o,
              type: l,
              color: i,
              unit: s,
              formatter: c,
              graphicalItemId: u,
            },
          };
        return Q.createElement(de, { tooltipEntrySettings: d });
      })),
      (Gr = (e, t, n) =>
        e == null
          ? []
          : t === 1
            ? e.flatMap((e) => (e.status === `removed` ? [] : [e.next]))
            : e.flatMap((e) => {
                if (e.status === `removed`)
                  return n === `horizontal`
                    ? [
                        Z(
                          Z({}, e.prev),
                          {},
                          {
                            height: u(e.prev.height, 0, t),
                            y: u(e.prev.y, e.prev.y + e.prev.height, t),
                          },
                        ),
                      ]
                    : [Z(Z({}, e.prev), {}, { width: u(e.prev.width, 0, t) })];
                if (e.status === `matched`)
                  return [
                    Z(
                      Z({}, e.next),
                      {},
                      {
                        x: u(e.prev.x, e.next.x, t),
                        y: u(e.prev.y, e.next.y, t),
                        width: u(e.prev.width, e.next.width, t),
                        height: u(e.prev.height, e.next.height, t),
                      },
                    ),
                  ];
                var r = e.next;
                return n === `horizontal`
                  ? [
                      Z(
                        Z({}, r),
                        {},
                        {
                          height: u(0, r.height, t),
                          y: u(r.stackedBarStart, r.y, t),
                        },
                      ),
                    ]
                  : [
                      Z(
                        Z({}, r),
                        {},
                        {
                          width: u(0, r.width, t),
                          x: u(r.stackedBarStart, r.x, t),
                        },
                      ),
                    ];
              })),
      (Kr = 0),
      (qr = (e, t) => {
        var n = Array.isArray(e.value) ? e.value[1] : e.value;
        return { x: e.x, y: e.y, value: n, errorVal: T(e, t) };
      }),
      (Jr = class extends $.PureComponent {
        render() {
          var e = this.props,
            t = e.hide,
            r = e.data,
            i = e.dataKey,
            a = e.className,
            o = e.xAxisId,
            s = e.yAxisId,
            c = e.needClip,
            l = e.background,
            u = e.id;
          if (t || r == null) return null;
          var d = n(`recharts-bar`, a),
            f = u;
          return Q.createElement(
            z,
            { className: d, id: u },
            c &&
              Q.createElement(
                `defs`,
                null,
                Q.createElement($e, { clipPathId: f, xAxisId: o, yAxisId: s }),
              ),
            Q.createElement(
              z,
              {
                className: `recharts-bar-rectangles`,
                clipPath: c ? `url(#clipPath-${f})` : void 0,
              },
              Q.createElement(kr, {
                data: r,
                dataKey: i,
                background: l,
                allOtherBarProps: this.props,
              }),
              Q.createElement(Fr, this.props),
            ),
          );
        }
      }),
      (Yr = {
        activeBar: !1,
        animationBegin: 0,
        animationDuration: 400,
        animationEasing: `ease`,
        animationInterpolateFn: Gr,
        animationMatchBy: ye,
        background: !1,
        hide: !1,
        isAnimationActive: `auto`,
        label: !1,
        legendType: `rect`,
        minPointSize: Kr,
        shape: Dn,
        xAxisId: 0,
        yAxisId: 0,
        zIndex: B.bar,
      }),
      (Xr = Q.memo(Rr, ke)),
      (Xr.displayName = `Bar`));
  }))();
}
var Qr, $r, ei, ti;
function ni() {
  return (ni = e(() => {
    ((Qr = t(i())),
      ($r = i()),
      Ke(),
      rt(),
      (ei = [`axis`, `item`]),
      (ti = (0, $r.forwardRef)((e, t) =>
        Qr.createElement(pt, {
          chartName: `BarChart`,
          defaultTooltipEventType: `axis`,
          validateTooltipEventTypes: ei,
          tooltipPayloadSearcher: Ye,
          categoricalChartProps: e,
          ref: t,
        }),
      )));
  }))();
}
export {
  hr as a,
  bn as c,
  Zr as i,
  ni as n,
  gr as o,
  Xr as r,
  dn as s,
  ti as t,
};
//# sourceMappingURL=BarChart-afdbf64c2349.js.map
