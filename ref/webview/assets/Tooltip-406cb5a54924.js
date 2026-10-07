import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as n,
  Qcn as r,
  Ucn as i,
  cfn as a,
  kAt as o,
  lW as s,
} from "./app-shared-122c56612a72.js";
import {
  At as c,
  B as l,
  Bt as u,
  Ct as d,
  Lt as f,
  Nt as p,
  Q as m,
  Tt as h,
  Wt as g,
  bt as _,
  c as v,
  d as y,
  f as b,
  ht as x,
  jt as S,
  kt as C,
  mt as w,
  pt as T,
  r as E,
  xt as D,
  zt as O,
} from "./chartLayoutContext-85a04a96d3ad.js";
import {
  At as k,
  Ct as ee,
  Dn as A,
  Dt as te,
  Et as ne,
  It as re,
  Kt as ie,
  Lt as j,
  Mt as ae,
  On as oe,
  Rt as se,
  St as ce,
  Tt as le,
  _n as M,
  _t as N,
  bn as ue,
  bt as de,
  en as P,
  fn as F,
  gn as I,
  hn as fe,
  jt as pe,
  mn as L,
  mt as me,
  pn as R,
  pt as he,
  tn as ge,
  vn as _e,
  vt as ve,
  wn as ye,
  wt as be,
  xt as xe,
  yn as Se,
  yt as Ce,
  zt as we,
} from "./CartesianChart-d350b184fff1.js";
import { n as Te, t as Ee } from "./Curve-86ac28f14ca0.js";
function De(e, t, n) {
  return t === !0
    ? (0, z.default)(e, n)
    : typeof t == `function`
      ? (0, z.default)(e, t)
      : e;
}
var z;
function Oe() {
  return (Oe = e(() => {
    z = t(o());
  }))();
}
function ke(e, t) {
  return Pe(e) || Ne(e, t) || je(e, t) || Ae();
}
function Ae() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function je(e, t) {
  if (e) {
    if (typeof e == `string`) return Me(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Me(e, t)
          : void 0
    );
  }
}
function Me(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Ne(e, t) {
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
function Pe(e) {
  if (Array.isArray(e)) return e;
}
function Fe(e, t) {
  return (
    Math.abs(e.height - t.height) > V ||
    Math.abs(e.left - t.left) > V ||
    Math.abs(e.top - t.top) > V ||
    Math.abs(e.width - t.width) > V
  );
}
function Ie(e) {
  var t = e.getBoundingClientRect();
  return { height: t.height, left: t.left, top: t.top, width: t.width };
}
function Le() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
    t = ke((0, B.useState)({ height: 0, left: 0, top: 0, width: 0 }), 2),
    n = t[0],
    r = t[1],
    i = (0, B.useRef)(null),
    a = (0, B.useRef)(n);
  a.current = n;
  var o = (0, B.useCallback)(
    (e) => {
      if (
        (i.current != null && (i.current.disconnect(), (i.current = null)),
        e != null)
      ) {
        var t = Ie(e);
        if ((Fe(t, a.current) && r(t), typeof ResizeObserver < `u`)) {
          var n = new ResizeObserver(() => {
            var t = Ie(e);
            Fe(t, a.current) && r(t);
          });
          (n.observe(e), (i.current = n));
        }
      }
    },
    [...e],
  );
  return (
    (0, B.useEffect)(
      () => () => {
        var e;
        (e = i.current) == null || e.disconnect();
      },
      [],
    ),
    [n, o]
  );
}
var B, V;
function Re() {
  return (Re = e(() => {
    ((B = a()), (V = 1));
  }))();
}
function ze() {
  return (
    (ze = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    ze.apply(null, arguments)
  );
}
function Be(e, t) {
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
      ? Be(Object(n), !0).forEach(function (t) {
          Ve(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Be(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ve(e, t, n) {
  return (
    (t = He(t)) in e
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
function He(e) {
  var t = Ue(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ue(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function We(e, t) {
  return Ye(e) || Je(e, t) || Ke(e, t) || Ge();
}
function Ge() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ke(e, t) {
  if (e) {
    if (typeof e == `string`) return qe(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? qe(e, t)
          : void 0
    );
  }
}
function qe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Je(e, t) {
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
function Ye(e) {
  if (Array.isArray(e)) return e;
}
function Xe(e) {
  return Array.isArray(e) && c(e[0]) && c(e[1]) ? e.join(` ~ `) : e;
}
function Ze(e, t) {
  return t == null ? e : (0, Qe.default)(e, t);
}
var U, Qe, W, $e;
function et() {
  return (et = e(() => {
    ((U = t(a())),
      (Qe = t(s())),
      i(),
      h(),
      (W = {
        separator: ` : `,
        contentStyle: {
          margin: 0,
          padding: 10,
          backgroundColor: `#fff`,
          border: `1px solid #ccc`,
          whiteSpace: `nowrap`,
        },
        itemStyle: {
          display: `block`,
          paddingTop: 4,
          paddingBottom: 4,
          color: `#000`,
        },
        labelStyle: {},
        accessibilityLayer: !1,
      }),
      ($e = (e) => {
        var t = e.separator,
          r = t === void 0 ? W.separator : t,
          i = e.contentStyle,
          a = e.itemStyle,
          o = e.labelStyle,
          s = o === void 0 ? W.labelStyle : o,
          l = e.payload,
          u = e.formatter,
          d = e.itemSorter,
          f = e.wrapperClassName,
          p = e.labelClassName,
          m = e.label,
          h = e.labelFormatter,
          g = e.accessibilityLayer,
          _ = g === void 0 ? W.accessibilityLayer : g,
          v = () => {
            if (l && l.length) {
              var e = { padding: 0, margin: 0 },
                t = Ze(l, d).map((e, t) => {
                  if (!e || e.type === `none`) return null;
                  var n = e.formatter || u || Xe,
                    i = e.value,
                    o = e.name,
                    s = i,
                    d = o;
                  if (n) {
                    var f = n(i, o, e, t, l);
                    if (Array.isArray(f)) {
                      var p = We(f, 2);
                      ((s = p[0]), (d = p[1]));
                    } else if (f != null) s = f;
                    else return null;
                  }
                  var m = H(
                    H({}, W.itemStyle),
                    {},
                    { color: e.color || W.itemStyle.color },
                    a,
                  );
                  return U.createElement(
                    `li`,
                    {
                      className: `recharts-tooltip-item`,
                      key: `tooltip-item-${t}`,
                      style: m,
                    },
                    c(d)
                      ? U.createElement(
                          `span`,
                          { className: `recharts-tooltip-item-name` },
                          d,
                        )
                      : null,
                    c(d)
                      ? U.createElement(
                          `span`,
                          { className: `recharts-tooltip-item-separator` },
                          r,
                        )
                      : null,
                    U.createElement(
                      `span`,
                      { className: `recharts-tooltip-item-value` },
                      s,
                    ),
                    U.createElement(
                      `span`,
                      { className: `recharts-tooltip-item-unit` },
                      e.unit || ``,
                    ),
                  );
                });
              return U.createElement(
                `ul`,
                { className: `recharts-tooltip-item-list`, style: e },
                t,
              );
            }
            return null;
          },
          y = H(H({}, W.contentStyle), i),
          b = H({ margin: 0 }, s),
          x = !C(m),
          S = x ? m : ``,
          w = n(`recharts-default-tooltip`, f),
          T = n(`recharts-tooltip-label`, p);
        x && h && l != null && (S = h(m, l));
        var E = _ ? { role: `status`, "aria-live": `assertive` } : {};
        return U.createElement(
          `div`,
          ze({ className: w, style: y }, E),
          U.createElement(
            `p`,
            { className: T, style: b },
            U.isValidElement(S) ? S : `${S}`,
          ),
          v(),
        );
      }));
  }))();
}
function tt(e) {
  var t = e.coordinate,
    r = e.translateX,
    i = e.translateY;
  return n(G, {
    [`${G}-right`]: S(r) && t && S(t.x) && r >= t.x,
    [`${G}-left`]: S(r) && t && S(t.x) && r < t.x,
    [`${G}-bottom`]: S(i) && t && S(t.y) && i >= t.y,
    [`${G}-top`]: S(i) && t && S(t.y) && i < t.y,
  });
}
function nt(e) {
  var t = e.allowEscapeViewBox,
    n = e.coordinate,
    r = e.key,
    i = e.offset,
    a = e.position,
    o = e.reverseDirection,
    s = e.tooltipDimension,
    c = e.viewBox,
    l = e.viewBoxDimension;
  if (a && S(a[r])) return a[r];
  var u = n[r] - s - (i > 0 ? i : 0),
    d = n[r] + i;
  if (t[r]) return o[r] ? u : d;
  var f = c[r];
  return f == null
    ? 0
    : o[r]
      ? Math.max(u < f ? d : u, f)
      : l == null
        ? 0
        : d + s > f + l
          ? Math.max(u, f)
          : Math.max(d, f);
}
function rt(e) {
  var t = e.translateX,
    n = e.translateY;
  return {
    transform: e.useTranslate3d
      ? `translate3d(${t}px, ${n}px, 0)`
      : `translate(${t}px, ${n}px)`,
  };
}
function it(e) {
  var t = e.allowEscapeViewBox,
    n = e.coordinate,
    r = e.offsetTop,
    i = e.offsetLeft,
    a = e.position,
    o = e.reverseDirection,
    s = e.tooltipBox,
    c = e.useTranslate3d,
    l = e.viewBox,
    u,
    d,
    f;
  return (
    s.height > 0 && s.width > 0 && n
      ? ((d = nt({
          allowEscapeViewBox: t,
          coordinate: n,
          key: `x`,
          offset: i,
          position: a,
          reverseDirection: o,
          tooltipDimension: s.width,
          viewBox: l,
          viewBoxDimension: l.width,
        })),
        (f = nt({
          allowEscapeViewBox: t,
          coordinate: n,
          key: `y`,
          offset: r,
          position: a,
          reverseDirection: o,
          tooltipDimension: s.height,
          viewBox: l,
          viewBoxDimension: l.height,
        })),
        (u = rt({ translateX: d, translateY: f, useTranslate3d: c })))
      : (u = at),
    {
      cssProperties: u,
      cssClasses: tt({ translateX: d, translateY: f, coordinate: n }),
    }
  );
}
var G, at;
function ot() {
  return (ot = e(() => {
    (i(),
      h(),
      (G = `recharts-tooltip-wrapper`),
      (at = { visibility: `hidden` }));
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
function K(e) {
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
function dt(e, t) {
  return gt(e) || ht(e, t) || pt(e, t) || ft();
}
function ft() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pt(e, t) {
  if (e) {
    if (typeof e == `string`) return mt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? mt(e, t)
          : void 0
    );
  }
}
function mt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function ht(e, t) {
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
function gt(e) {
  if (Array.isArray(e)) return e;
}
function _t(e) {
  if (
    !(e.prefersReducedMotion && e.isAnimationActive === `auto`) &&
    e.isAnimationActive &&
    e.active
  ) {
    var t = typeof e.animationEasing == `string` ? e.animationEasing : `ease`;
    return `transform ${e.animationDuration}ms ${t}`;
  }
}
function vt(e) {
  var t = ue(),
    n = dt(
      q.useState(() => ({
        dismissed: !1,
        dismissedAtCoordinate: { x: 0, y: 0 },
      })),
      2,
    ),
    r = n[0],
    i = n[1];
  (q.useEffect(() => {
    var t = (t) => {
      t.key === `Escape` &&
        i({
          dismissed: !0,
          dismissedAtCoordinate: {
            x: e.coordinate?.x ?? 0,
            y: e.coordinate?.y ?? 0,
          },
        });
    };
    return (
      document.addEventListener(`keydown`, t),
      () => {
        document.removeEventListener(`keydown`, t);
      }
    );
  }, [e.coordinate?.x, e.coordinate?.y]),
    r.dismissed &&
      ((e.coordinate?.x ?? 0) !== r.dismissedAtCoordinate.x ||
        (e.coordinate?.y ?? 0) !== r.dismissedAtCoordinate.y) &&
      i(K(K({}, r), {}, { dismissed: !1 })));
  var a = it({
      allowEscapeViewBox: e.allowEscapeViewBox,
      coordinate: e.coordinate,
      offsetLeft: typeof e.offset == `number` ? e.offset : e.offset.x,
      offsetTop: typeof e.offset == `number` ? e.offset : e.offset.y,
      position: e.position,
      reverseDirection: e.reverseDirection,
      tooltipBox: {
        height: e.lastBoundingBox.height,
        width: e.lastBoundingBox.width,
      },
      useTranslate3d: e.useTranslate3d,
      viewBox: e.viewBox,
    }),
    o = a.cssClasses,
    s = a.cssProperties,
    c = K(
      K(
        {},
        e.hasPortalFromProps
          ? {}
          : K(
              K(
                {
                  transition: _t({
                    prefersReducedMotion: t,
                    isAnimationActive: e.isAnimationActive,
                    active: e.active,
                    animationDuration: e.animationDuration,
                    animationEasing: e.animationEasing,
                  }),
                },
                s,
              ),
              {},
              { pointerEvents: `none`, position: `absolute`, top: 0, left: 0 },
            ),
      ),
      {},
      {
        visibility:
          !r.dismissed && e.active && e.hasPayload ? `visible` : `hidden`,
      },
      e.wrapperStyle,
    );
  return q.createElement(
    `div`,
    {
      xmlns: `http://www.w3.org/1999/xhtml`,
      tabIndex: -1,
      className: o,
      style: c,
      ref: e.innerRef,
    },
    e.children,
  );
}
var q, yt;
function bt() {
  return (bt = e(() => {
    ((q = t(a())), ot(), Se(), (yt = q.memo(vt)));
  }))();
}
function xt() {
  return (
    (xt = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    xt.apply(null, arguments)
  );
}
function St(e, t) {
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
function Ct(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? St(Object(n), !0).forEach(function (t) {
          wt(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : St(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function wt(e, t, n) {
  return (
    (t = Tt(t)) in e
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
function Tt(e) {
  var t = Et(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Et(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Dt(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Ot(e, t);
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
function Ot(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var kt, At, jt, Mt;
function Nt() {
  return (Nt = e(() => {
    ((kt = t(a())),
      i(),
      h(),
      A(),
      (At = [`x`, `y`, `top`, `left`, `width`, `height`, `className`]),
      (jt = (e, t, n, r, i, a) => `M${e},${i}v${r}M${a},${t}h${n}`),
      (Mt = (e) => {
        var t = e.x,
          r = t === void 0 ? 0 : t,
          i = e.y,
          a = i === void 0 ? 0 : i,
          o = e.top,
          s = o === void 0 ? 0 : o,
          c = e.left,
          l = c === void 0 ? 0 : c,
          u = e.width,
          d = u === void 0 ? 0 : u,
          f = e.height,
          p = f === void 0 ? 0 : f,
          m = e.className,
          h = Dt(e, At),
          g = Ct({ x: r, y: a, top: s, left: l, width: d, height: p }, h);
        return !S(r) || !S(a) || !S(d) || !S(p) || !S(s) || !S(l)
          ? null
          : kt.createElement(
              `path`,
              xt({}, oe(g), {
                className: n(`recharts-cross`, m),
                d: jt(r, a, d, p, s, l),
              }),
            );
      }));
  }))();
}
function Pt(e, t, n, r) {
  var i = r / 2;
  return {
    stroke: `none`,
    fill: `#ccc`,
    x: e === `horizontal` ? t.x - i : n.left + 0.5,
    y: e === `horizontal` ? n.top + 0.5 : t.y - i,
    width: e === `horizontal` ? r : n.width - 1,
    height: e === `horizontal` ? n.height - 1 : r,
  };
}
function Ft(e) {
  var t = e.cx,
    n = e.cy,
    r = e.radius,
    i = e.startAngle,
    a = e.endAngle;
  return {
    points: [L(t, n, r, i), L(t, n, r, a)],
    cx: t,
    cy: n,
    radius: r,
    startAngle: i,
    endAngle: a,
  };
}
function It() {
  return (It = e(() => {
    R();
  }))();
}
function Lt() {
  return (
    (Lt = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Lt.apply(null, arguments)
  );
}
function J(e, t) {
  return (
    (t ||= e.slice(0)),
    Object.freeze(
      Object.defineProperties(e, { raw: { value: Object.freeze(t) } }),
    )
  );
}
var Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, Y, qt, Jt, Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    ((Rt = t(a())),
      i(),
      R(),
      h(),
      A(),
      f(),
      (Kt = (e, t) => p(t - e) * Math.min(Math.abs(t - e), 359.999)),
      (Y = (e) => {
        var t = e.cx,
          n = e.cy,
          r = e.radius,
          i = e.angle,
          a = e.sign,
          o = e.isExternal,
          s = e.cornerRadius,
          c = e.cornerIsExternal,
          l = s * (o ? 1 : -1) + r,
          u = Math.asin(s / l) / F,
          d = c ? i : i + a * u,
          f = L(t, n, l, d),
          p = L(t, n, r, d),
          m = c ? i - a * u : i;
        return {
          center: f,
          circleTangency: p,
          lineTangency: L(t, n, l * Math.cos(u * F), m),
          theta: u,
        };
      }),
      (qt = (e) => {
        var t = e.cx,
          n = e.cy,
          r = e.innerRadius,
          i = e.outerRadius,
          a = e.startAngle,
          o = e.endAngle,
          s = Kt(a, o),
          c = a + s,
          l = L(t, n, i, a),
          u = L(t, n, i, c),
          d = O(
            (zt ||= J([
              `M `,
              `,`,
              `
    A `,
              `,`,
              `,0,
    `,
              `,`,
              `,
    `,
              `,`,
              `
  `,
            ])),
            l.x,
            l.y,
            i,
            i,
            +(Math.abs(s) > 180),
            +(a > c),
            u.x,
            u.y,
          );
        if (r > 0) {
          var f = L(t, n, r, a),
            p = L(t, n, r, c);
          d += O(
            (Bt ||= J([
              `L `,
              `,`,
              `
            A `,
              `,`,
              `,0,
            `,
              `,`,
              `,
            `,
              `,`,
              ` Z`,
            ])),
            p.x,
            p.y,
            r,
            r,
            +(Math.abs(s) > 180),
            +(a <= c),
            f.x,
            f.y,
          );
        } else d += O((Vt ||= J([`L `, `,`, ` Z`])), t, n);
        return d;
      }),
      (Jt = (e) => {
        var t = e.cx,
          n = e.cy,
          r = e.innerRadius,
          i = e.outerRadius,
          a = e.cornerRadius,
          o = e.forceCornerRadius,
          s = e.cornerIsExternal,
          c = e.startAngle,
          l = e.endAngle,
          u = p(l - c),
          d = Y({
            cx: t,
            cy: n,
            radius: i,
            angle: c,
            sign: u,
            cornerRadius: a,
            cornerIsExternal: s,
          }),
          f = d.circleTangency,
          m = d.lineTangency,
          h = d.theta,
          g = Y({
            cx: t,
            cy: n,
            radius: i,
            angle: l,
            sign: -u,
            cornerRadius: a,
            cornerIsExternal: s,
          }),
          _ = g.circleTangency,
          v = g.lineTangency,
          y = g.theta,
          b = s ? Math.abs(c - l) : Math.abs(c - l) - h - y;
        if (b < 0)
          return o
            ? O(
                (Ht ||= J([
                  `M `,
                  `,`,
                  `
        a`,
                  `,`,
                  `,0,0,1,`,
                  `,0
        a`,
                  `,`,
                  `,0,0,1,`,
                  `,0
      `,
                ])),
                m.x,
                m.y,
                a,
                a,
                a * 2,
                a,
                a,
                -a * 2,
              )
            : qt({
                cx: t,
                cy: n,
                innerRadius: r,
                outerRadius: i,
                startAngle: c,
                endAngle: l,
              });
        var x = O(
          (Ut ||= J([
            `M `,
            `,`,
            `
    A`,
            `,`,
            `,0,0,`,
            `,`,
            `,`,
            `
    A`,
            `,`,
            `,0,`,
            `,`,
            `,`,
            `,`,
            `
    A`,
            `,`,
            `,0,0,`,
            `,`,
            `,`,
            `
  `,
          ])),
          m.x,
          m.y,
          a,
          a,
          +(u < 0),
          f.x,
          f.y,
          i,
          i,
          +(b > 180),
          +(u < 0),
          _.x,
          _.y,
          a,
          a,
          +(u < 0),
          v.x,
          v.y,
        );
        if (r > 0) {
          var S = Y({
              cx: t,
              cy: n,
              radius: r,
              angle: c,
              sign: u,
              isExternal: !0,
              cornerRadius: a,
              cornerIsExternal: s,
            }),
            C = S.circleTangency,
            w = S.lineTangency,
            T = S.theta,
            E = Y({
              cx: t,
              cy: n,
              radius: r,
              angle: l,
              sign: -u,
              isExternal: !0,
              cornerRadius: a,
              cornerIsExternal: s,
            }),
            D = E.circleTangency,
            k = E.lineTangency,
            ee = E.theta,
            A = s ? Math.abs(c - l) : Math.abs(c - l) - T - ee;
          if (A < 0 && a === 0) return `${x}L${t},${n}Z`;
          x += O(
            (Wt ||= J([
              `L`,
              `,`,
              `
      A`,
              `,`,
              `,0,0,`,
              `,`,
              `,`,
              `
      A`,
              `,`,
              `,0,`,
              `,`,
              `,`,
              `,`,
              `
      A`,
              `,`,
              `,0,0,`,
              `,`,
              `,`,
              `Z`,
            ])),
            k.x,
            k.y,
            a,
            a,
            +(u < 0),
            D.x,
            D.y,
            r,
            r,
            +(A > 180),
            +(u > 0),
            C.x,
            C.y,
            a,
            a,
            +(u < 0),
            w.x,
            w.y,
          );
        } else x += O((Gt ||= J([`L`, `,`, `Z`])), t, n);
        return x;
      }),
      (Yt = {
        cx: 0,
        cy: 0,
        innerRadius: 0,
        outerRadius: 0,
        startAngle: 0,
        endAngle: 0,
        cornerRadius: 0,
        forceCornerRadius: !1,
        cornerIsExternal: !1,
      }),
      (Xt = (e) => {
        var t = ye(e, Yt),
          r = t.cx,
          i = t.cy,
          a = t.innerRadius,
          o = t.outerRadius,
          s = t.cornerRadius,
          c = t.forceCornerRadius,
          l = t.cornerIsExternal,
          u = t.startAngle,
          f = t.endAngle,
          p = t.className;
        if (o < a || u === f) return null;
        var m = n(`recharts-sector`, p),
          h = o - a,
          g = d(s, h, 0, !0),
          _ =
            g > 0 && Math.abs(u - f) < 360
              ? Jt({
                  cx: r,
                  cy: i,
                  innerRadius: a,
                  outerRadius: o,
                  cornerRadius: Math.min(g, h / 2),
                  forceCornerRadius: c,
                  cornerIsExternal: l,
                  startAngle: u,
                  endAngle: f,
                })
              : qt({
                  cx: r,
                  cy: i,
                  innerRadius: a,
                  outerRadius: o,
                  startAngle: u,
                  endAngle: f,
                });
        return Rt.createElement(`path`, Lt({}, oe(t), { className: m, d: _ }));
      }));
  }))();
}
function Qt(e, t, n) {
  if (e === `horizontal`)
    return [
      { x: t.x, y: n.top },
      { x: t.x, y: n.top + n.height },
    ];
  if (e === `vertical`)
    return [
      { x: n.left, y: t.y },
      { x: n.left + n.width, y: t.y },
    ];
  if (D(t)) {
    if (e === `centric`) {
      var r = t.cx,
        i = t.cy,
        a = t.innerRadius,
        o = t.outerRadius,
        s = t.angle,
        c = L(r, i, a, s),
        l = L(r, i, o, s);
      return [
        { x: c.x, y: c.y },
        { x: l.x, y: l.y },
      ];
    }
    return Ft(t);
  }
}
function $t() {
  return ($t = e(() => {
    (R(), _(), It());
  }))();
}
function en(e, t) {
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
function tn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? en(Object(n), !0).forEach(function (t) {
          nn(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : en(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function nn(e, t, n) {
  return (
    (t = rn(t)) in e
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
function rn(e) {
  var t = an(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function an(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var on, sn;
function cn() {
  return (cn = e(() => {
    (T(),
      m(),
      we(),
      te(),
      (on = () => x(ie)),
      (sn = () => {
        var e = on(),
          t = x(pe),
          n = x(k);
        return l(!e || !n ? void 0 : tn(tn({}, e), {}, { scale: n }), t);
      }));
  }))();
}
function ln() {
  return (
    (ln = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    ln.apply(null, arguments)
  );
}
function un(e, t) {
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
function X(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? un(Object(n), !0).forEach(function (t) {
          dn(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : un(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function dn(e, t, n) {
  return (
    (t = fn(t)) in e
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
function fn(e) {
  var t = pn(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function pn(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function mn(e) {
  var t = e.cursor,
    n = e.cursorComp,
    r = e.cursorProps;
  return (0, Q.isValidElement)(t)
    ? (0, Q.cloneElement)(t, r)
    : (0, Q.createElement)(n, r);
}
function hn(e) {
  var t = e.coordinate,
    r = e.payload,
    i = e.index,
    a = e.offset,
    o = e.tooltipAxisBandSize,
    s = e.layout,
    c = e.cursor,
    l = e.tooltipEventType,
    u = e.chartName,
    d = t,
    f = r,
    p = i;
  if (!c || !d || (u !== `ScatterChart` && l !== `axis`)) return null;
  var m, h, _;
  if (u === `ScatterChart`) ((m = d), (h = Mt), (_ = P.cursorLine));
  else if (u === `BarChart`)
    ((m = Pt(s, d, a, o)), (h = fe), (_ = P.cursorRectangle));
  else if (s === `radial` && D(d)) {
    var v = Ft(d),
      y = v.cx,
      b = v.cy,
      x = v.radius;
    ((m = {
      cx: y,
      cy: b,
      startAngle: v.startAngle,
      endAngle: v.endAngle,
      innerRadius: x,
      outerRadius: x,
    }),
      (h = Xt),
      (_ = P.cursorLine));
  } else ((m = { points: Qt(s, d, a) }), (h = Ee), (_ = P.cursorLine));
  var S = typeof c == `object` && `className` in c ? c.className : void 0,
    C = X(
      X(X(X({ stroke: `#ccc`, pointerEvents: `none` }, a), m), g(c)),
      {},
      {
        payload: f,
        payloadIndex: p,
        className: n(`recharts-tooltip-cursor`, S),
      },
    );
  return Z.createElement(
    Ce,
    { zIndex: e.zIndex ?? _ },
    Z.createElement(mn, { cursor: c, cursorComp: h, cursorProps: C }),
  );
}
function gn(e) {
  var t = sn(),
    n = y(),
    r = v(),
    i = ne();
  return t == null || n == null || r == null || i == null
    ? null
    : Z.createElement(
        hn,
        ln({}, e, {
          offset: n,
          layout: r,
          tooltipAxisBandSize: t,
          chartName: i,
        }),
      );
}
var Z, Q;
function _n() {
  return (_n = e(() => {
    ((Z = t(a())),
      (Q = a()),
      i(),
      _(),
      Te(),
      Nt(),
      I(),
      It(),
      Zt(),
      $t(),
      E(),
      cn(),
      xe(),
      u(),
      de(),
      ge());
  }))();
}
function vn(e, t) {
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
function yn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? vn(Object(n), !0).forEach(function (t) {
          bn(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : vn(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function bn(e, t, n) {
  return (
    (t = xn(t)) in e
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
function xn(e) {
  var t = Sn(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Sn(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Cn(e, t) {
  return On(e) || Dn(e, t) || Tn(e, t) || wn();
}
function wn() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Tn(e, t) {
  if (e) {
    if (typeof e == `string`) return En(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? En(e, t)
          : void 0
    );
  }
}
function En(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Dn(e, t) {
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
function On(e) {
  if (Array.isArray(e)) return e;
}
function kn(e) {
  return e.dataKey;
}
function An(e, t) {
  return $.isValidElement(e)
    ? $.cloneElement(e, t)
    : typeof e == `function`
      ? $.createElement(e, t)
      : $.createElement($e, t);
}
function jn(e) {
  var t = ye(e, Fn),
    n = t.active,
    r = t.allowEscapeViewBox,
    i = t.animationDuration,
    a = t.animationEasing,
    o = t.content,
    s = t.filterNull,
    c = t.isAnimationActive,
    l = t.offset,
    u = t.payloadUniqBy,
    d = t.position,
    f = t.reverseDirection,
    p = t.useTranslate3d,
    m = t.wrapperStyle,
    h = t.cursor,
    g = t.shared,
    _ = t.trigger,
    v = t.defaultIndex,
    y = t.portal,
    S = t.axisId,
    C = w(),
    T = typeof v == `number` ? String(v) : v;
  (0, Mn.useEffect)(() => {
    C(re({ shared: g, trigger: _, axisId: S, active: n, defaultIndex: T }));
  }, [C, g, _, S, n, T]);
  var E = b(),
    D = _e(),
    O = se(g),
    k = x((e) => be(e, O, _, T)) ?? {},
    A = k.activeIndex,
    te = k.isActive,
    ne = x((e) => le(e, O, _, T)),
    ie = x((e) => ee(e, O, _, T)),
    j = x((e) => ce(e, O, _, T)),
    ae = ne,
    oe = ve(),
    M = n ?? te ?? !1,
    N = Cn(Le([ae, M]), 2),
    ue = N[0],
    de = N[1],
    P = O === `axis` ? ie : void 0;
  me(O, _, j, P, A, M);
  var F = y ?? oe;
  if (F == null || E == null || O == null) return null;
  var I = ae ?? Pn;
  (M || (I = Pn),
    s &&
      I.length &&
      (I = De(
        I.filter((e) => e.value != null && (e.hide !== !0 || t.includeHidden)),
        u,
        kn,
      )));
  var fe = I.length > 0,
    pe = yn(
      yn({}, t),
      {},
      {
        payload: I,
        label: P,
        active: M,
        activeIndex: A,
        coordinate: j,
        accessibilityLayer: D,
      },
    ),
    L = $.createElement(
      yt,
      {
        allowEscapeViewBox: r,
        animationDuration: i,
        animationEasing: a,
        isAnimationActive: c,
        active: M,
        coordinate: j,
        hasPayload: fe,
        offset: l,
        position: d,
        reverseDirection: f,
        useTranslate3d: p,
        viewBox: E,
        wrapperStyle: m,
        lastBoundingBox: ue,
        innerRef: de,
        hasPortalFromProps: !!y,
      },
      An(o, pe),
    );
  return $.createElement(
    $.Fragment,
    null,
    (0, Nn.createPortal)(L, F),
    M &&
      $.createElement(gn, {
        cursor: h,
        tooltipEventType: O,
        coordinate: j,
        payload: I,
        index: A,
      }),
  );
}
var $, Mn, Nn, Pn, Fn;
function In() {
  return (In = e(() => {
    (($ = t(a())),
      (Mn = a()),
      (Nn = r()),
      et(),
      bt(),
      Oe(),
      E(),
      M(),
      Re(),
      _n(),
      xe(),
      N(),
      T(),
      ae(),
      he(),
      j(),
      (Pn = []),
      (Fn = {
        allowEscapeViewBox: { x: !1, y: !1 },
        animationDuration: 400,
        animationEasing: `ease`,
        axisId: 0,
        contentStyle: {},
        cursor: !0,
        filterNull: !0,
        includeHidden: !1,
        isAnimationActive: `auto`,
        itemSorter: `name`,
        itemStyle: {},
        labelStyle: {},
        offset: 10,
        reverseDirection: { x: !1, y: !1 },
        separator: ` : `,
        trigger: `hover`,
        useTranslate3d: !1,
        wrapperStyle: {},
      }));
  }))();
}
export { In as n, jn as t };
//# sourceMappingURL=Tooltip-406cb5a54924.js.map
