import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FQt as n,
  Hcn as r,
  Qcn as i,
  Ucn as a,
  cfn as o,
  lW as s,
} from "./app-shared-122c56612a72.js";
import {
  a as c,
  i as l,
  n as u,
  o as d,
  r as f,
  t as p,
} from "./eventemitter3-986a2a9a95e1.js";
import {
  a as m,
  c as h,
  d as g,
  i as _,
  l as v,
  n as y,
  o as b,
  r as x,
  s as S,
  t as C,
  u as w,
} from "./redux-toolkit.modern-ba209a7ecb4a.js";
import {
  i as ee,
  n as T,
  r as te,
  t as ne,
} from "./react-redux-8835673e9568.js";
import {
  $ as E,
  A as re,
  At as D,
  Bt as ie,
  C as ae,
  Ct as oe,
  D as se,
  Dt as ce,
  Et as le,
  F as ue,
  Ft as de,
  G as fe,
  Gt as pe,
  Ht as me,
  I as he,
  It as ge,
  Kt as _e,
  L as ve,
  Lt as ye,
  M as be,
  Mt as xe,
  N as Se,
  Nt as Ce,
  O as we,
  Ot as Te,
  P as Ee,
  Pt as De,
  Q as Oe,
  R as ke,
  Rt as Ae,
  S as O,
  St as je,
  T as k,
  Tt as A,
  Ut as Me,
  Vt as Ne,
  Wt as Pe,
  Y as Fe,
  Z as j,
  _t as Ie,
  a as Le,
  b as Re,
  bt as ze,
  c as Be,
  ct as Ve,
  dt as M,
  f as He,
  ft as Ue,
  gt as We,
  h as Ge,
  ht as N,
  i as P,
  it as Ke,
  j as qe,
  jt as F,
  k as Je,
  kt as Ye,
  l as Xe,
  lt as Ze,
  m as Qe,
  mt as I,
  n as $e,
  nt as et,
  o as tt,
  ot as nt,
  pt as L,
  q as rt,
  r as R,
  rt as z,
  s as it,
  st as at,
  t as ot,
  u as st,
  ut as ct,
  v as lt,
  w as ut,
  wt as dt,
  x as ft,
  y as pt,
  yt as mt,
  z as ht,
  zt as gt,
} from "./chartLayoutContext-85a04a96d3ad.js";
function _t(e) {
  var t = {};
  for (var n in e)
    Object.prototype.hasOwnProperty.call(e, n) &&
      (me(n) || Ne(n) || _e(n)) &&
      (t[n] = e[n]);
  return t;
}
function vt(e) {
  return e == null
    ? null
    : (0, yt.isValidElement)(e)
      ? _t(e.props)
      : typeof e == `object` && !Array.isArray(e)
        ? _t(e)
        : null;
}
var yt;
function bt() {
  return (bt = e(() => {
    ((yt = o()), pe(), ie());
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
  if (e == null) return {};
  var n,
    r,
    i = Ct(e, t);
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
function Ct(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var wt, Tt, Et, Dt;
function Ot() {
  return (Ot = e(() => {
    ((wt = t(o())),
      (Tt = o()),
      a(),
      bt(),
      (Et = [
        `children`,
        `width`,
        `height`,
        `viewBox`,
        `className`,
        `style`,
        `title`,
        `desc`,
      ]),
      (Dt = (0, Tt.forwardRef)((e, t) => {
        var n = e.children,
          i = e.width,
          a = e.height,
          o = e.viewBox,
          s = e.className,
          c = e.style,
          l = e.title,
          u = e.desc,
          d = St(e, Et),
          f = o || { width: i, height: a, x: 0, y: 0 },
          p = r(`recharts-surface`, s);
        return wt.createElement(
          `svg`,
          xt({}, _t(d), {
            className: p,
            width: i,
            height: a,
            style: c,
            viewBox: `${f.x} ${f.y} ${f.width} ${f.height}`,
            ref: t,
          }),
          wt.createElement(`title`, null, l),
          wt.createElement(`desc`, null, u),
          n,
        );
      })));
  }))();
}
function kt() {
  return (
    (kt = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    kt.apply(null, arguments)
  );
}
function At(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = jt(e, t);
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
function jt(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Mt, Nt, Pt;
function Ft() {
  return (Ft = e(() => {
    ((Mt = t(o())),
      a(),
      bt(),
      (Nt = [`children`, `className`]),
      (Pt = Mt.forwardRef((e, t) => {
        var n = e.children,
          i = e.className,
          a = At(e, Nt),
          o = r(`recharts-layer`, i);
        return Mt.createElement(
          `g`,
          kt({ className: o }, _t(a), { ref: t }),
          n,
        );
      })));
  }))();
}
var It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((It = o()), (Lt = (0, It.createContext)(null)));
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
function Wt(e, t) {
  var n = Bt({}, e),
    r = t;
  return Object.keys(t).reduce(
    (e, t) => (e[t] === void 0 && r[t] !== void 0 && (e[t] = r[t]), e),
    n,
  );
}
function Gt() {
  return (Gt = e(() => {}))();
}
var Kt, qt, Jt, Yt, Xt, Zt;
function Qt() {
  return (Qt = e(() => {
    (b(),
      w(),
      (Kt = m({
        name: `legend`,
        initialState: {
          settings: {
            layout: `horizontal`,
            align: `center`,
            verticalAlign: `bottom`,
            itemSorter: `value`,
          },
          size: { width: 0, height: 0 },
          payload: [],
        },
        reducers: {
          setLegendSize(e, t) {
            ((e.size.width = t.payload.width),
              (e.size.height = t.payload.height));
          },
          setLegendSettings(e, t) {
            ((e.settings.align = t.payload.align),
              (e.settings.layout = t.payload.layout),
              (e.settings.verticalAlign = t.payload.verticalAlign),
              (e.settings.itemSorter = t.payload.itemSorter));
          },
          addLegendPayload: {
            reducer(e, t) {
              e.payload.push(h(t.payload));
            },
            prepare: S(),
          },
          replaceLegendPayload: {
            reducer(e, t) {
              var n = t.payload,
                r = n.prev,
                i = n.next,
                a = v(e).payload.indexOf(h(r));
              a > -1 && (e.payload[a] = h(i));
            },
            prepare: S(),
          },
          removeLegendPayload: {
            reducer(e, t) {
              var n = v(e).payload.indexOf(h(t.payload));
              n > -1 && e.payload.splice(n, 1);
            },
            prepare: S(),
          },
        },
      })),
      (qt = Kt.actions),
      qt.setLegendSize,
      qt.setLegendSettings,
      (Jt = qt.addLegendPayload),
      (Yt = qt.replaceLegendPayload),
      (Xt = qt.removeLegendPayload),
      (Zt = Kt.reducer));
  }))();
}
function $t(e, t) {
  return e == null && t == null
    ? !0
    : typeof e == `number` && typeof t == `number`
      ? e === t || (e !== e && t !== t)
      : e === t;
}
function en(e, t) {
  for (var n of new Set([...Object.keys(e), ...Object.keys(t)]))
    if (tn.has(n)) {
      if (e[n] == null && t[n] == null) continue;
      if (!te(e[n], t[n])) return !1;
    } else if (!$t(e[n], t[n])) return !1;
  return !0;
}
var tn;
function nn() {
  return (nn = e(() => {
    (T(),
      (tn = new Set([
        `axisLine`,
        `tickLine`,
        `activeBar`,
        `activeDot`,
        `activeLabel`,
        `activeShape`,
        `allowEscapeViewBox`,
        `background`,
        `cursor`,
        `dot`,
        `label`,
        `line`,
        `margin`,
        `padding`,
        `position`,
        `shape`,
        `style`,
        `tick`,
        `wrapperStyle`,
        `radius`,
        `throttledEvents`,
      ])));
  }))();
}
var rn, an;
function on() {
  return (on = e(() => {
    ((rn = () =>
      !(
        typeof window < `u` &&
        window.document &&
        window.document.createElement &&
        window.setTimeout
      )),
      (an = { devToolsEnabled: !0, isSsr: rn() }));
  }))();
}
function sn(e, t) {
  return fn(e) || dn(e, t) || ln(e, t) || cn();
}
function cn() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ln(e, t) {
  if (e) {
    if (typeof e == `string`) return un(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? un(e, t)
          : void 0
    );
  }
}
function un(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function dn(e, t) {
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
function fn(e) {
  if (Array.isArray(e)) return e;
}
function pn() {
  var e = sn(
      (0, mn.useState)(() =>
        an.isSsr || !window.matchMedia
          ? !1
          : window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,
      ),
      2,
    ),
    t = e[0],
    n = e[1];
  return (
    (0, mn.useEffect)(() => {
      if (window.matchMedia) {
        var e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
          t = () => {
            n(e.matches);
          };
        return (
          e.addEventListener(`change`, t),
          () => {
            e.removeEventListener(`change`, t);
          }
        );
      }
    }, []),
    t
  );
}
var mn;
function hn() {
  return (hn = e(() => {
    ((mn = o()), on());
  }))();
}
var gn;
function _n() {
  return (_n = e(() => {
    (L(), (gn = () => N((e) => e.rootProps.accessibilityLayer) ?? !0));
  }))();
}
var vn, yn, bn, xn, Sn, Cn, wn, Tn, En, Dn;
function On() {
  return (On = e(() => {
    ((vn = (e, t) => [0, 3 * e, 3 * t - 6 * e, 3 * e - 3 * t + 1]),
      (yn = (e, t) => e.map((e, n) => e * t ** n).reduce((e, t) => e + t)),
      (bn = (e, t) => (n) => yn(vn(e, t), n)),
      (xn = (e, t) => (n) =>
        yn(
          [
            ...vn(e, t)
              .map((e, t) => e * t)
              .slice(1),
            0,
          ],
          n,
        )),
      (Sn = (e) => {
        var t,
          n = e.split(`(`);
        if (n.length !== 2 || n[0] !== `cubic-bezier`) return null;
        var r =
          (t = n[1]) == null || (t = t.split(`)`)[0]) == null
            ? void 0
            : t.split(`,`);
        if (r == null || r.length !== 4) return null;
        var i = r.map((e) => parseFloat(e));
        return [i[0], i[1], i[2], i[3]];
      }),
      (Cn = function () {
        var e = [...arguments];
        if (e.length === 1)
          switch (e[0]) {
            case `linear`:
              return [0, 0, 1, 1];
            case `ease`:
              return [0.25, 0.1, 0.25, 1];
            case `ease-in`:
              return [0.42, 0, 1, 1];
            case `ease-out`:
              return [0.42, 0, 0.58, 1];
            case `ease-in-out`:
              return [0, 0, 0.58, 1];
            default:
              var t = Sn(e[0]);
              if (t) return t;
          }
        return e.length === 4 ? e : [0, 0, 1, 1];
      }),
      (wn = (e, t, n, r) => {
        var i = bn(e, n),
          a = bn(t, r),
          o = xn(e, n),
          s = (e) => (e > 1 ? 1 : e < 0 ? 0 : e),
          c = (e) => {
            for (var t = e > 1 ? 1 : e, n = t, r = 0; r < 8; ++r) {
              var c = i(n) - t,
                l = o(n);
              if (Math.abs(c - t) < 1e-4 || l < 1e-4) return a(n);
              n = s(n - c / l);
            }
            return a(n);
          };
        return ((c.isStepper = !1), c);
      }),
      (Tn = function () {
        return wn(...Cn(...arguments));
      }),
      (En = function () {
        for (
          var e =
              arguments.length > 0 && arguments[0] !== void 0
                ? arguments[0]
                : {},
            t = e.stiff,
            n = t === void 0 ? 100 : t,
            r = e.damping,
            i = r === void 0 ? 8 : r,
            a = e.dt,
            o = a === void 0 ? 16.67 : a,
            s = 1,
            c = [0],
            l = 0,
            u = 0,
            d = 1e4,
            f = 0;
          f < d;

        ) {
          var p = -(l - s) * n,
            m = u * i;
          if (
            ((u += ((p - m) * o) / 1e3),
            (l += (u * o) / 1e3),
            c.push(l),
            Math.abs(l - s) < 1e-4 && Math.abs(u) < 1e-4)
          )
            break;
          f++;
        }
        c[c.length - 1] = s;
        var h = c.length - 1;
        return (e) => {
          if (e <= 0) return 0;
          if (e >= 1) return s;
          var t = e * h,
            n = Math.floor(t),
            r = t - n;
          return (c[n] ?? 0) + ((c[n + 1] ?? 0) - (c[n] ?? 0)) * r;
        };
      }),
      (Dn = (e) => {
        if (typeof e == `string`)
          switch (e) {
            case `ease`:
            case `ease-in-out`:
            case `ease-out`:
            case `ease-in`:
            case `linear`:
              return Tn(e);
            case `spring`:
              return En();
            default:
              if (e.split(`(`)[0] === `cubic-bezier`) return Tn(e);
          }
        return typeof e == `function` ? e : null;
      }));
  }))();
}
var kn;
function An() {
  return (An = e(() => {
    kn = (e, t, n) => {
      var r,
        i = (a) => {
          var o = t.tick(a);
          if (t.getState() === `active`) {
            if ((n(t.getInterpolated()), t.getProgress() === 1)) {
              (t.complete(), (r = void 0));
              return;
            }
            r = e.setTimeout(i, o);
            return;
          }
          r = e.setTimeout(i, o);
        };
      return ((r = e.setTimeout(i, 0)), () => r?.());
    };
  }))();
}
function jn(e) {
  var t = (0, Mn.useContext)(Nn);
  return (0, Mn.useMemo)(() => e ?? t, [e, t]);
}
var Mn, Nn;
function Pn() {
  return (Pn = e(() => {
    ((Mn = o()), An(), (Nn = (0, Mn.createContext)(kn)), Nn.Provider);
  }))();
}
function Fn(e, t, n) {
  return (
    (t = In(t)) in e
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
function In(e) {
  var t = Ln(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ln(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Rn(e) {
  return Math.max(0, e);
}
var zn, Bn, Vn, Hn, Un, Wn;
function Gn() {
  return (Gn = e(() => {
    (A(),
      (zn = `init`),
      (Bn = `pending`),
      (Vn = `active`),
      (Hn = `completed`),
      (Un = class {
        getAnimationStartedTime() {
          return this.animationStartedTime;
        }
        getBeginStartedTime() {
          return this.beginStartedTime;
        }
        constructor(e) {
          var t;
          (Fn(this, `state`, zn),
            (this.animationId = e.animationId),
            (this.onAnimationEnd = e.onAnimationEnd),
            (this.animationDuration = Rn(e.animationDuration)),
            (this.animationBegin = Rn(e.animationBegin)),
            (this.progress = 0),
            (this.from = e.from),
            (this.to = e.to),
            (this.easing = e.easing),
            (t = e.onAnimationStart) == null || t.call(e));
        }
        getState() {
          return this.state;
        }
        getEasing() {
          return this.easing;
        }
        getAnimationDuration() {
          return this.animationDuration;
        }
        tick(e) {
          if (this.getState() === zn)
            return (
              (this.state = Bn),
              (this.beginStartedTime = e),
              this.animationBegin
            );
          if (this.getState() === Bn) {
            if (this.beginStartedTime == null) throw Error();
            var t = e - this.beginStartedTime;
            return t >= this.animationBegin
              ? ((this.state = Vn),
                (this.animationStartedTime = e),
                this.nextAnimationUpdate(0))
              : Rn(this.animationBegin - t);
          }
          if (this.getState() === Vn) {
            if (this.animationStartedTime == null) throw Error();
            var n = e - this.animationStartedTime;
            return (
              this.setProgress(n / this.animationDuration),
              this.nextAnimationUpdate(n)
            );
          }
          return 0;
        }
        setProgress(e) {
          this.progress = Math.min(1, Math.max(0, e));
        }
        getProgress() {
          return this.progress;
        }
        complete() {
          if (((this.progress = 1), this.state === `active`)) {
            var e;
            (e = this.onAnimationEnd) == null || e.call(this);
          }
          this.state = Hn;
        }
        getFrom() {
          return this.from;
        }
        getTo() {
          return this.to;
        }
        getAnimationId() {
          return this.animationId;
        }
        getAnimationBegin() {
          return this.animationBegin;
        }
      }),
      (Wn = class extends Un {
        nextAnimationUpdate() {
          return 0;
        }
        getInterpolated() {
          return this.easing(
            le(this.getFrom(), this.getTo(), this.getProgress()),
          );
        }
      }));
  }))();
}
var Kn;
function qn() {
  return (qn = e(() => {
    Kn = class {
      setTimeout(e) {
        var t =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
          n = performance.now(),
          r = null,
          i = (a) => {
            a - n >= t ? e(a) : (r = requestAnimationFrame(i));
          };
        return (
          (r = requestAnimationFrame(i)),
          () => {
            r != null && cancelAnimationFrame(r);
          }
        );
      }
    };
  }))();
}
function Jn(e, t) {
  return $n(e) || Qn(e, t) || Xn(e, t) || Yn();
}
function Yn() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Xn(e, t) {
  if (e) {
    if (typeof e == `string`) return Zn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Zn(e, t)
          : void 0
    );
  }
}
function Zn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Qn(e, t) {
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
function $n(e) {
  if (Array.isArray(e)) return e;
}
function er(e) {
  var t = Wt(e, nr),
    n = t.animationId,
    r = t.isActive,
    i = t.canBegin,
    a = t.duration,
    o = t.easing,
    s = t.begin,
    c = t.onAnimationEnd,
    l = t.onAnimationStart,
    u = t.children,
    d = pn(),
    f = r === `auto` ? !an.isSsr && !d : r,
    p = jn(t.animationController),
    m = Jn((0, tr.useState)(f ? rr : ir), 2),
    h = m[0],
    g = m[1];
  return (
    (0, tr.useEffect)(() => {
      f || g(ir);
    }, [f]),
    (0, tr.useEffect)(() => {
      var e = Dn(o);
      return !f || !i || e == null
        ? De
        : p(
            new Kn(),
            new Wn({
              animationId: n,
              easing: e,
              animationDuration: a,
              animationBegin: s,
              onAnimationStart: l,
              onAnimationEnd: c,
              from: rr,
              to: ir,
            }),
            g,
          );
    }, [p, n, f, i, a, o, s, l, c]),
    u(Number(h))
  );
}
var tr, nr, rr, ir;
function ar() {
  return (ar = e(() => {
    ((tr = o()),
      A(),
      On(),
      Pn(),
      on(),
      hn(),
      Gn(),
      qn(),
      (nr = {
        begin: 0,
        duration: 1e3,
        easing: `ease`,
        isActive: !0,
        canBegin: !0,
        onAnimationEnd: () => {},
        onAnimationStart: () => {},
      }),
      (rr = 0),
      (ir = 1));
  }))();
}
function or(e) {
  var t =
      arguments.length > 1 && arguments[1] !== void 0
        ? arguments[1]
        : `animation-`,
    n = (0, sr.useRef)(de(t)),
    r = (0, sr.useRef)(e);
  return (r.current !== e && ((n.current = de(t)), (r.current = e)), n.current);
}
var sr;
function cr() {
  return (cr = e(() => {
    ((sr = o()), A());
  }))();
}
var lr, ur;
function dr() {
  return (dr = e(() => {
    ((lr = (e) => e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`)),
      (ur = (e, t, n) => e.map((e) => `${lr(e)} ${t}ms ${n}`).join(`,`)));
  }))();
}
function fr(e, t) {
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
function pr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? fr(Object(n), !0).forEach(function (t) {
          mr(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : fr(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function mr(e, t, n) {
  return (
    (t = hr(t)) in e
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
function hr(e) {
  var t = gr(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function gr(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function _r() {
  return (
    (_r = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    _r.apply(null, arguments)
  );
}
function vr(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = yr(e, t);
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
function yr(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function br(e, t) {
  return Tr(e) || wr(e, t) || Sr(e, t) || xr();
}
function xr() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Sr(e, t) {
  if (e) {
    if (typeof e == `string`) return Cr(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Cr(e, t)
          : void 0
    );
  }
}
function Cr(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function wr(e, t) {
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
function Tr(e) {
  if (Array.isArray(e)) return e;
}
function Er(e, t) {
  return (
    (t ||= e.slice(0)),
    Object.freeze(
      Object.defineProperties(e, { raw: { value: Object.freeze(t) } }),
    )
  );
}
var Dr, Or, kr, Ar, jr, Mr, Nr, Pr, Fr, Ir, Lr, Rr, zr, Br, Vr, Hr, Ur;
function Wr() {
  return (Wr = e(() => {
    ((Dr = t(o())),
      (Or = o()),
      a(),
      ar(),
      A(),
      cr(),
      dr(),
      bt(),
      ye(),
      (kr = [`radius`]),
      (Ar = [`radius`]),
      (Vr = (e, t, n, r, i) => {
        var a = Ae(n),
          o = Ae(r),
          s = Math.min(Math.abs(a) / 2, Math.abs(o) / 2),
          c = o >= 0 ? 1 : -1,
          l = a >= 0 ? 1 : -1,
          u = +((o >= 0 && a >= 0) || (o < 0 && a < 0)),
          d;
        if (s > 0 && Array.isArray(i)) {
          for (var f = [0, 0, 0, 0], p = 0, m = 4; p < m; p++) {
            var h = i[p] ?? 0;
            f[p] = h > s ? s : h;
          }
          ((d = gt((jr ||= Er([`M`, `,`, ``])), e, t + c * f[0])),
            f[0] > 0 &&
              (d += gt(
                (Mr ||= Er([`A `, `,`, `,0,0,`, `,`, `,`, ``])),
                f[0],
                f[0],
                u,
                e + l * f[0],
                t,
              )),
            (d += gt((Nr ||= Er([`L `, `,`, ``])), e + n - l * f[1], t)),
            f[1] > 0 &&
              (d += gt(
                (Pr ||= Er([
                  `A `,
                  `,`,
                  `,0,0,`,
                  `,
        `,
                  `,`,
                  ``,
                ])),
                f[1],
                f[1],
                u,
                e + n,
                t + c * f[1],
              )),
            (d += gt((Fr ||= Er([`L `, `,`, ``])), e + n, t + r - c * f[2])),
            f[2] > 0 &&
              (d += gt(
                (Ir ||= Er([
                  `A `,
                  `,`,
                  `,0,0,`,
                  `,
        `,
                  `,`,
                  ``,
                ])),
                f[2],
                f[2],
                u,
                e + n - l * f[2],
                t + r,
              )),
            (d += gt((Lr ||= Er([`L `, `,`, ``])), e + l * f[3], t + r)),
            f[3] > 0 &&
              (d += gt(
                (Rr ||= Er([
                  `A `,
                  `,`,
                  `,0,0,`,
                  `,
        `,
                  `,`,
                  ``,
                ])),
                f[3],
                f[3],
                u,
                e,
                t + r - c * f[3],
              )),
            (d += `Z`));
        } else if (s > 0 && i === +i && i > 0) {
          var g = Math.min(s, i);
          d = gt(
            (zr ||= Er(
              `M .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,.
            L .,.
            A .,.,0,0,.,.,. Z`.split(`.`),
            )),
            e,
            t + c * g,
            g,
            g,
            u,
            e + l * g,
            t,
            e + n - l * g,
            t,
            g,
            g,
            u,
            e + n,
            t + c * g,
            e + n,
            t + r - c * g,
            g,
            g,
            u,
            e + n - l * g,
            t + r,
            e + l * g,
            t + r,
            g,
            g,
            u,
            e,
            t + r - c * g,
          );
        } else
          d = gt(
            (Br ||= Er([`M `, `,`, ` h `, ` v `, ` h `, ` Z`])),
            e,
            t,
            n,
            r,
            -n,
          );
        return d;
      }),
      (Hr = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        radius: 0,
        isAnimationActive: !1,
        isUpdateAnimationActive: !1,
        animationBegin: 0,
        animationDuration: 1500,
        animationEasing: `ease`,
      }),
      (Ur = (e) => {
        var t = Wt(e, Hr),
          n = (0, Or.useRef)(null),
          i = br((0, Or.useState)(-1), 2),
          a = i[0],
          o = i[1];
        (0, Or.useEffect)(() => {
          if (n.current && n.current.getTotalLength)
            try {
              var e = n.current.getTotalLength();
              e && o(e);
            } catch {}
        }, []);
        var s = t.x,
          c = t.y,
          l = t.width,
          u = t.height,
          d = t.radius,
          f = t.className,
          p = t.animationEasing,
          m = t.animationDuration,
          h = t.animationBegin,
          g = t.isAnimationActive,
          _ = t.isUpdateAnimationActive,
          v = (0, Or.useRef)(l),
          y = (0, Or.useRef)(u),
          b = (0, Or.useRef)(s),
          x = (0, Or.useRef)(c),
          S = or(
            (0, Or.useMemo)(
              () => ({ x: s, y: c, width: l, height: u, radius: d }),
              [s, c, l, u, d],
            ),
            `rectangle-`,
          );
        if (s !== +s || c !== +c || l !== +l || u !== +u || l === 0 || u === 0)
          return null;
        var C = r(`recharts-rectangle`, f);
        if (!_) {
          var w = _t(t);
          w.radius;
          var ee = vr(w, kr);
          return Dr.createElement(
            `path`,
            _r({}, ee, {
              x: Ae(s),
              y: Ae(c),
              width: Ae(l),
              height: Ae(u),
              radius: typeof d == `number` ? d : void 0,
              className: C,
              d: Vr(s, c, l, u, d),
            }),
          );
        }
        var T = v.current,
          te = y.current,
          ne = b.current,
          E = x.current,
          re = `0px ${a === -1 ? 1 : a}px`,
          D = `${a}px ${a}px`,
          ie = ur(
            [`strokeDasharray`],
            m,
            typeof p == `string` ? p : Hr.animationEasing,
          );
        return Dr.createElement(
          er,
          {
            animationId: S,
            key: S,
            canBegin: a > 0,
            duration: m,
            easing: p,
            isActive: _,
            begin: h,
          },
          (e) => {
            var r = le(T, l, e),
              i = le(te, u, e),
              a = le(ne, s, e),
              o = le(E, c, e);
            n.current &&
              ((v.current = r),
              (y.current = i),
              (b.current = a),
              (x.current = o));
            var f = g
                ? e > 0
                  ? { transition: ie, strokeDasharray: D }
                  : { strokeDasharray: re }
                : { strokeDasharray: D },
              p = _t(t);
            p.radius;
            var m = vr(p, Ar);
            return Dr.createElement(
              `path`,
              _r({}, m, {
                radius: typeof d == `number` ? d : void 0,
                className: C,
                d: Vr(a, o, r, i, d),
                ref: n,
                style: pr(pr({}, f), t.style),
              }),
            );
          },
        );
      }));
  }))();
}
function Gr(e, t) {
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
function Kr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Gr(Object(n), !0).forEach(function (t) {
          qr(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Gr(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function qr(e, t, n) {
  return (
    (t = Jr(t)) in e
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
function Jr(e) {
  var t = Yr(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Yr(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Xr, Zr, Qr, $r, ei, ti, ni, ri, ii;
function ai() {
  return (ai = e(() => {
    ((Xr = Math.PI / 180),
      (Zr = (e) => (e * 180) / Math.PI),
      (Qr = (e, t, n, r) => ({
        x: e + Math.cos(-Xr * r) * n,
        y: t + Math.sin(-Xr * r) * n,
      })),
      ($r = function (e, t) {
        var n =
          arguments.length > 2 && arguments[2] !== void 0
            ? arguments[2]
            : {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                width: 0,
                height: 0,
                brushBottom: 0,
              };
        return (
          Math.min(
            Math.abs(e - (n.left || 0) - (n.right || 0)),
            Math.abs(t - (n.top || 0) - (n.bottom || 0)),
          ) / 2
        );
      }),
      (ei = (e, t) => {
        var n = e.x,
          r = e.y,
          i = t.x,
          a = t.y;
        return Math.sqrt((n - i) ** 2 + (r - a) ** 2);
      }),
      (ti = (e, t) => {
        var n = e.x,
          r = e.y,
          i = t.cx,
          a = t.cy,
          o = ei({ x: n, y: r }, { x: i, y: a });
        if (o <= 0) return { radius: o, angle: 0 };
        var s = (n - i) / o,
          c = Math.acos(s);
        return (
          r > a && (c = 2 * Math.PI - c),
          { radius: o, angle: Zr(c), angleInRadian: c }
        );
      }),
      (ni = (e) => {
        var t = e.startAngle,
          n = e.endAngle,
          r = Math.floor(t / 360),
          i = Math.floor(n / 360),
          a = Math.min(r, i);
        return { startAngle: t - a * 360, endAngle: n - a * 360 };
      }),
      (ri = (e, t) => {
        var n = t.startAngle,
          r = t.endAngle,
          i = Math.floor(n / 360),
          a = Math.floor(r / 360);
        return e + Math.min(i, a) * 360;
      }),
      (ii = (e, t) => {
        var n = e.relativeX,
          r = e.relativeY,
          i = ti({ x: n, y: r }, t),
          a = i.radius,
          o = i.angle,
          s = t.innerRadius,
          c = t.outerRadius;
        if (a < s || a > c || a === 0) return null;
        var l = ni(t),
          u = l.startAngle,
          d = l.endAngle,
          f = o,
          p;
        if (u <= d) {
          for (; f > d; ) f -= 360;
          for (; f < u; ) f += 360;
          p = f >= u && f <= d;
        } else {
          for (; f > u; ) f -= 360;
          for (; f < d; ) f += 360;
          p = f >= d && f <= u;
        }
        return p ? Kr(Kr({}, t), {}, { radius: a, angle: ri(f, t) }) : null;
      }));
  }))();
}
var oi, si, ci, li, ui, di;
function fi() {
  return (fi = e(() => {
    (Ue(),
      (oi = (e) => e.chartData),
      (si = M([oi], (e) => {
        var t = e.chartData == null ? 0 : e.chartData.length - 1;
        return {
          chartData: e.chartData,
          computedData: e.computedData,
          dataEndIndex: t,
          dataStartIndex: 0,
        };
      })),
      (ci = (e, t, n, r) => (r ? si(e) : oi(e))),
      (li = (e, t, n) => (n ? si(e) : oi(e))),
      (ui = M([ci], (e) => {
        var t = e.chartData,
          n = e.dataStartIndex,
          r = e.dataEndIndex;
        return t == null ? [] : t.slice(n, r + 1);
      })),
      M([si], (e) => {
        var t = e.chartData,
          n = e.dataStartIndex,
          r = e.dataEndIndex;
        return t == null ? [] : t.slice(n, r + 1);
      }),
      (di = M([oi], (e) => {
        var t = e.chartData,
          n = e.dataStartIndex,
          r = e.dataEndIndex;
        return t == null ? [] : t.slice(n, r + 1);
      })));
  }))();
}
function pi(e, t) {
  return vi(e) || _i(e, t) || hi(e, t) || mi();
}
function mi() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hi(e, t) {
  if (e) {
    if (typeof e == `string`) return gi(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? gi(e, t)
          : void 0
    );
  }
}
function gi(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function _i(e, t) {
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
function vi(e) {
  if (Array.isArray(e)) return e;
}
function yi(e) {
  if (Array.isArray(e) && e.length === 2) {
    var t = pi(e, 2),
      n = t[0],
      r = t[1];
    if (z(n) && z(r)) return !0;
  }
  return !1;
}
function bi(e, t, n) {
  return n ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function xi(e, t) {
  if (t && typeof e != `function` && Array.isArray(e) && e.length === 2) {
    var n = pi(e, 2),
      r = n[0],
      i = n[1],
      a,
      o;
    if (z(r)) a = r;
    else if (typeof r == `function`) return;
    if (z(i)) o = i;
    else if (typeof i == `function`) return;
    var s = [a, o];
    if (yi(s)) return s;
  }
}
function Si(e, t, n) {
  if (n || t != null) {
    if (typeof e == `function` && t != null)
      try {
        var r = e(t, n);
        if (yi(r)) return bi(r, t, n);
      } catch {}
    if (Array.isArray(e) && e.length === 2) {
      var i = pi(e, 2),
        a = i[0],
        o = i[1],
        s,
        c;
      if (a === `auto`) t != null && (s = Math.min(...t));
      else if (F(a)) s = a;
      else if (typeof a == `function`)
        try {
          t != null && (s = a(t?.[0]));
        } catch {}
      else if (typeof a == `string` && ve.test(a)) {
        var l = ve.exec(a);
        if (l == null || l[1] == null || t == null) s = void 0;
        else {
          var u = +l[1];
          s = t[0] - u;
        }
      } else s = t?.[0];
      if (o === `auto`) t != null && (c = Math.max(...t));
      else if (F(o)) c = o;
      else if (typeof o == `function`)
        try {
          t != null && (c = o(t?.[1]));
        } catch {}
      else if (typeof o == `string` && he.test(o)) {
        var d = he.exec(o);
        if (d == null || d[1] == null || t == null) c = void 0;
        else {
          var f = +d[1];
          c = t[1] + f;
        }
      } else c = t?.[1];
      var p = [s, c];
      if (yi(p)) return t == null ? p : bi(p, t, n);
    }
  }
}
function Ci() {
  return (Ci = e(() => {
    (Oe(), A());
  }))();
}
function wi(e) {
  return e === 0
    ? 1
    : Math.floor(new Ei.default(e).abs().log(10).toNumber()) + 1;
}
function Ti(e, t, n) {
  for (var r = new Ei.default(e), i = 0, a = []; r.lt(t) && i < 1e5; )
    (a.push(r.toNumber()), (r = r.add(n)), i++);
  return a;
}
var Ei;
function Di() {
  return (Di = e(() => {
    Ei = t(c());
  }))();
}
function Oi(e, t) {
  return Ni(e) || Mi(e, t) || Ai(e, t) || ki();
}
function ki() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ai(e, t) {
  if (e) {
    if (typeof e == `string`) return ji(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? ji(e, t)
          : void 0
    );
  }
}
function ji(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Mi(e, t) {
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
function Ni(e) {
  if (Array.isArray(e)) return e;
}
var B, Pi, Fi, Ii, Li, Ri, zi, Bi;
function Vi() {
  return (Vi = e(() => {
    ((B = t(c())),
      Di(),
      (Pi = (e) => {
        var t = Oi(e, 2),
          n = t[0],
          r = t[1],
          i = n,
          a = r;
        return (n > r && ((i = r), (a = n)), [i, a]);
      }),
      (Fi = (e, t, n) => {
        if (e.lte(0)) return new B.default(0);
        var r = wi(e.toNumber()),
          i = new B.default(10).pow(r),
          a = e.div(i),
          o = r === 1 ? 0.1 : 0.05,
          s = new B.default(Math.ceil(a.div(o).toNumber()))
            .add(n)
            .mul(o)
            .mul(i);
        return t
          ? new B.default(s.toNumber())
          : new B.default(Math.ceil(s.toNumber()));
      }),
      (Ii = (e, t, n) => {
        if (e.lte(0)) return new B.default(0);
        var r = [1, 2, 2.5, 5],
          i = e.toNumber(),
          a = Math.floor(new B.default(i).abs().log(10).toNumber()),
          o = new B.default(10).pow(a),
          s = e.div(o).toNumber(),
          c = r.findIndex((e) => e >= s - 1e-10);
        if ((c === -1 && ((o = o.mul(10)), (c = 0)), (c += n), c >= r.length)) {
          var l = Math.floor(c / r.length);
          ((c %= r.length), (o = o.mul(new B.default(10).pow(l))));
        }
        var u = r[c] ?? 1,
          d = new B.default(u).mul(o);
        return t ? d : new B.default(Math.ceil(d.toNumber()));
      }),
      (Li = (e, t, n) => {
        var r = new B.default(1),
          i = new B.default(e);
        if (!i.isint() && n) {
          var a = Math.abs(e);
          a < 1
            ? ((r = new B.default(10).pow(wi(e) - 1)),
              (i = new B.default(Math.floor(i.div(r).toNumber())).mul(r)))
            : a > 1 && (i = new B.default(Math.floor(e)));
        } else
          e === 0
            ? (i = new B.default(Math.floor((t - 1) / 2)))
            : n || (i = new B.default(Math.floor(e)));
        for (var o = Math.floor((t - 1) / 2), s = [], c = 0; c < t; c++)
          s.push(i.add(new B.default(c - o).mul(r)).toNumber());
        return s;
      }),
      (Ri = function (e, t, n, r) {
        var i =
            arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0,
          a =
            arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : Fi;
        if (!Number.isFinite((t - e) / (n - 1)))
          return {
            step: new B.default(0),
            tickMin: new B.default(0),
            tickMax: new B.default(0),
          };
        var o = a(new B.default(t).sub(e).div(n - 1), r, i),
          s;
        e <= 0 && t >= 0
          ? (s = new B.default(0))
          : ((s = new B.default(e).add(t).div(2)),
            (s = s.sub(new B.default(s).mod(o))));
        var c = Math.ceil(s.sub(e).div(o).toNumber()),
          l = Math.ceil(new B.default(t).sub(s).div(o).toNumber()),
          u = c + l + 1;
        return u > n
          ? Ri(e, t, n, r, i + 1, a)
          : (u < n &&
              ((l = t > 0 ? l + (n - u) : l), (c = t > 0 ? c : c + (n - u))),
            {
              step: o,
              tickMin: s.sub(new B.default(c).mul(o)),
              tickMax: s.add(new B.default(l).mul(o)),
            });
      }),
      (zi = function (e) {
        var t = Oi(e, 2),
          n = t[0],
          r = t[1],
          i =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6,
          a =
            arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
          o =
            arguments.length > 3 && arguments[3] !== void 0
              ? arguments[3]
              : `auto`,
          s = Math.max(i, 2),
          c = Oi(Pi([n, r]), 2),
          l = c[0],
          u = c[1];
        if (l === -1 / 0 || u === 1 / 0) {
          var d =
            u === 1 / 0
              ? [l, ...Array(i - 1).fill(1 / 0)]
              : [...Array(i - 1).fill(-1 / 0), u];
          return n > r ? d.reverse() : d;
        }
        if (l === u) return Li(l, i, a);
        var f = Ri(l, u, s, a, 0, o === `snap125` ? Ii : Fi),
          p = f.step,
          m = f.tickMin,
          h = f.tickMax,
          g = Ti(m, h.add(new B.default(0.1).mul(p)), p);
        return n > r ? g.reverse() : g;
      }),
      (Bi = function (e, t) {
        var n = Oi(e, 2),
          r = n[0],
          i = n[1],
          a =
            arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
          o =
            arguments.length > 3 && arguments[3] !== void 0
              ? arguments[3]
              : `auto`,
          s = Oi(Pi([r, i]), 2),
          c = s[0],
          l = s[1];
        if (c === -1 / 0 || l === 1 / 0) return [r, i];
        if (c === l) return [c];
        var u = o === `snap125` ? Ii : Fi,
          d = Math.max(t, 2),
          f = u(new B.default(l).sub(c).div(d - 1), a, 0),
          p = [...Ti(new B.default(c), new B.default(l), f), l];
        if (a === !1) {
          p = p.map((e) => Math.round(e));
          var m = p.length - 1;
          m > 0 && p[m] === p[m - 1] && (p = p.slice(0, m));
        }
        return r > i ? p.reverse() : p;
      }));
  }))();
}
var Hi, Ui, Wi, Gi, Ki, qi, Ji, Yi, Xi, Zi;
function Qi() {
  return (Qi = e(() => {
    ((Hi = (e) => e.rootProps.maxBarSize),
      (Ui = (e) => e.rootProps.barGap),
      (Wi = (e) => e.rootProps.barCategoryGap),
      (Gi = (e) => e.rootProps.barSize),
      (Ki = (e) => e.rootProps.stackOffset),
      (qi = (e) => e.rootProps.reverseStackOrder),
      (Ji = (e) => e.options.chartName),
      (Yi = (e) => e.rootProps.syncId),
      (Xi = (e) => e.rootProps.syncMethod),
      (Zi = (e) => e.options.eventEmitter));
  }))();
}
var $i;
function ea() {
  return (ea = e(() => {
    $i = {
      grid: -100,
      barBackground: -50,
      area: 100,
      cursorRectangle: 200,
      bar: 300,
      line: 400,
      axis: 500,
      scatter: 600,
      activeBar: 1e3,
      cursorLine: 1100,
      activeDot: 1200,
      label: 2e3,
    };
  }))();
}
var ta;
function na() {
  return (na = e(() => {
    (ea(),
      (ta = {
        allowDecimals: !1,
        allowDuplicatedCategory: !0,
        allowDataOverflow: !1,
        angle: 0,
        angleAxisId: 0,
        axisLine: !0,
        axisLineType: `polygon`,
        cx: 0,
        cy: 0,
        hide: !1,
        includeHidden: !1,
        label: !1,
        niceTicks: `auto`,
        orientation: `outer`,
        reversed: !1,
        scale: `auto`,
        tick: !0,
        tickLine: !0,
        tickSize: 8,
        type: `auto`,
        zIndex: $i.axis,
      }));
  }))();
}
var ra;
function ia() {
  return (ia = e(() => {
    (ea(),
      (ra = {
        allowDataOverflow: !1,
        allowDecimals: !1,
        allowDuplicatedCategory: !0,
        angle: 0,
        axisLine: !0,
        includeHidden: !1,
        hide: !1,
        niceTicks: `auto`,
        label: !1,
        orientation: `right`,
        radiusAxisId: 0,
        reversed: !1,
        scale: `auto`,
        stroke: `#ccc`,
        tick: !0,
        tickCount: 5,
        tickLine: !0,
        type: `auto`,
        zIndex: $i.axis,
      }));
  }))();
}
var aa;
function oa() {
  return (oa = e(() => {
    aa = (e, t) => {
      if (e && t) return e != null && e.reversed ? [t[1], t[0]] : t;
    };
  }))();
}
function sa(e, t, n) {
  if (n !== `auto`) return n;
  if (e != null) return E(e, t) ? `category` : `number`;
}
function ca() {
  return (ca = e(() => {
    Oe();
  }))();
}
function la(e, t) {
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
function ua(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? la(Object(n), !0).forEach(function (t) {
          da(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : la(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function da(e, t, n) {
  return (
    (t = fa(t)) in e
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
function fa(e) {
  var t = pa(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function pa(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var ma, ha, ga, _a, va, ya, ba, xa, Sa, Ca, wa, Ta, Ea, Da;
function Oa() {
  return (Oa = e(() => {
    (Ue(),
      be(),
      ae(),
      ai(),
      A(),
      na(),
      ia(),
      oa(),
      R(),
      ca(),
      (ma = {
        allowDataOverflow: ta.allowDataOverflow,
        allowDecimals: ta.allowDecimals,
        allowDuplicatedCategory: !1,
        dataKey: void 0,
        domain: void 0,
        id: ta.angleAxisId,
        includeHidden: !1,
        name: void 0,
        reversed: ta.reversed,
        scale: ta.scale,
        tick: ta.tick,
        tickCount: void 0,
        ticks: void 0,
        type: ta.type,
        unit: void 0,
        niceTicks: `auto`,
      }),
      (ha = {
        allowDataOverflow: ra.allowDataOverflow,
        allowDecimals: ra.allowDecimals,
        allowDuplicatedCategory: ra.allowDuplicatedCategory,
        dataKey: void 0,
        domain: void 0,
        id: ra.radiusAxisId,
        includeHidden: ra.includeHidden,
        name: void 0,
        reversed: ra.reversed,
        scale: ra.scale,
        tick: ra.tick,
        tickCount: ra.tickCount,
        ticks: void 0,
        type: ra.type,
        unit: void 0,
        niceTicks: `auto`,
      }),
      (ga = (e, t) => {
        if (t != null) return e.polarAxis.angleAxis[t];
      }),
      (_a = M([ga, Le], (e, t) => {
        if (e != null) return e;
        var n = sa(t, `angleAxis`, ma.type) ?? `category`;
        return ua(ua({}, ma), {}, { type: n });
      })),
      (va = (e, t) => e.polarAxis.radiusAxis[t]),
      (ya = M([va, Le], (e, t) => {
        if (e != null) return e;
        var n = sa(t, `radiusAxis`, ha.type) ?? `category`;
        return ua(ua({}, ha), {}, { type: n });
      })),
      (ba = (e) => e.polarOptions),
      (xa = M([Ee, Se, k], $r)),
      (Sa = M([ba, xa], (e, t) => {
        if (e != null) return oe(e.innerRadius, t, 0);
      })),
      (Ca = M([ba, xa], (e, t) => {
        if (e != null) return oe(e.outerRadius, t, t * 0.8);
      })),
      (wa = (e) => (e == null ? [0, 0] : [e.startAngle, e.endAngle])),
      (Ta = M([ba], wa)),
      M([_a, Ta], aa),
      (Ea = M([xa, Sa, Ca], (e, t, n) => {
        if (e != null && t != null && n != null) return [t, n];
      })),
      M([ya, Ea], aa),
      (Da = M([P, ba, Sa, Ca, Ee, Se], (e, t, n, r, i, a) => {
        if (
          !(
            (e !== `centric` && e !== `radial`) ||
            t == null ||
            n == null ||
            r == null
          )
        ) {
          var o = t.cx,
            s = t.cy,
            c = t.startAngle,
            l = t.endAngle;
          return {
            cx: oe(o, i, i / 2),
            cy: oe(s, a, a / 2),
            innerRadius: n,
            outerRadius: r,
            startAngle: c,
            endAngle: l,
            clockWise: !1,
          };
        }
      })));
  }))();
}
var V;
function ka() {
  return (ka = e(() => {
    V = (e, t) => t;
  }))();
}
var Aa;
function ja() {
  return (ja = e(() => {
    Aa = (e, t, n) => n;
  }))();
}
function Ma(e) {
  return e?.id;
}
function Na() {
  return (Na = e(() => {}))();
}
function Pa(e, t, n) {
  var r = t.chartData,
    i = r === void 0 ? [] : r,
    a = n.allowDuplicatedCategory,
    o = n.dataKey,
    s = new Map();
  return (
    e.forEach((e) => {
      var t = e.data ?? i;
      if (t != null && t.length !== 0) {
        var n = Ma(e);
        t.forEach((t, r) => {
          var i = o == null || a ? r : String(j(t, o, null)),
            c = j(t, e.dataKey, 0),
            l = s.has(i) ? s.get(i) : {};
          (Object.assign(l, { [n]: c }), s.set(i, l));
        });
      }
    }),
    Array.from(s.values())
  );
}
function Fa() {
  return (Fa = e(() => {
    Oe();
  }))();
}
function Ia(e) {
  return `stackId` in e && e.stackId != null && e.dataKey != null;
}
function La() {
  return (La = e(() => {}))();
}
var Ra;
function za() {
  return (za = e(() => {
    Ra = (e, t) =>
      e === t
        ? !0
        : e == null || t == null
          ? !1
          : e[0] === t[0] && e[1] === t[1];
  }))();
}
function Ba(e, t) {
  return Array.isArray(e) &&
    Array.isArray(t) &&
    e.length === 0 &&
    t.length === 0
    ? !0
    : e === t;
}
function Va(e, t) {
  if (e.length === t.length) {
    for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
    return !0;
  }
  return !1;
}
var H;
function Ha() {
  return (Ha = e(() => {
    (R(),
      (H = (e) => {
        var t = P(e);
        return t === `horizontal`
          ? `xAxis`
          : t === `vertical`
            ? `yAxis`
            : t === `centric`
              ? `angleAxis`
              : `radiusAxis`;
      }));
  }))();
}
var Ua;
function Wa() {
  return (Wa = e(() => {
    Ua = (e) => e.tooltip.settings.axisId;
  }))();
}
function Ga(e) {
  if (e != null) {
    var t = e.ticks,
      n = e.bandwidth,
      r = e.range(),
      i = [Math.min(...r), Math.max(...r)];
    return {
      domain: () => e.domain(),
      range: (function (e) {
        function t() {
          return e.apply(this, arguments);
        }
        return (
          (t.toString = function () {
            return e.toString();
          }),
          t
        );
      })(() => i),
      rangeMin: () => i[0],
      rangeMax: () => i[1],
      isInRange(e) {
        var t = i[0],
          n = i[1];
        return t <= n ? e >= t && e <= n : e >= n && e <= t;
      },
      bandwidth: n ? () => n.call(e) : void 0,
      ticks: t ? (n) => t.call(e, n) : void 0,
      map: (t, n) => {
        var r = e(t);
        if (r != null) {
          if (e.bandwidth && n != null && n.position) {
            var i = e.bandwidth();
            switch (n.position) {
              case `middle`:
                r += i / 2;
                break;
              case `end`:
                r += i;
            }
          }
          return r;
        }
      },
    };
  }
}
var Ka;
function qa() {
  return (qa = e(() => {
    (Ci(),
      (Ka = (e, t) => {
        if (t != null)
          switch (e) {
            case `linear`:
              if (!yi(t)) {
                for (var n, r, i = 0; i < t.length; i++) {
                  var a = t[i];
                  z(a) &&
                    ((n === void 0 || a < n) && (n = a),
                    (r === void 0 || a > r) && (r = a));
                }
                return n !== void 0 && r !== void 0 ? [n, r] : void 0;
              }
              return t;
            default:
              return t;
          }
      }));
  }))();
}
function Ja(e) {
  var t = f;
  if (e in t && typeof t[e] == `function`) return t[e]();
  var n = `scale${ge(e)}`;
  if (n in t && typeof t[n] == `function`) return t[n]();
}
function Ya(e, t, n) {
  if (typeof e == `function`) return e.copy().domain(t).range(n);
  if (e != null) {
    var r = Ja(e);
    if (r != null) return (r.domain(t).range(n), r);
  }
}
function Xa(e, t, n, r) {
  if (n != null && r != null)
    return typeof e.scale == `function` ? Ya(e.scale, n, r) : Ya(t, n, r);
}
function Za() {
  return (Za = e(() => {
    (l(), A());
  }))();
}
function Qa(e) {
  return `scale${ge(e)}`;
}
function $a(e) {
  return Qa(e) in f;
}
var eo;
function to() {
  return (to = e(() => {
    (l(),
      A(),
      (eo = (e, t, n) => {
        if (e != null) {
          var r = e.scale,
            i = e.type;
          if (r === `auto`)
            return i === `category` &&
              n &&
              (n.indexOf(`LineChart`) >= 0 ||
                n.indexOf(`AreaChart`) >= 0 ||
                (n.indexOf(`ComposedChart`) >= 0 && !t))
              ? `point`
              : i === `category`
                ? `band`
                : `linear`;
          if (typeof r == `string`) return $a(r) ? r : `point`;
        }
      }));
  }))();
}
function no(e, t) {
  for (var n = 0, r = e.length, i = e[0] < e[e.length - 1]; n < r; ) {
    var a = Math.floor((n + r) / 2);
    (i ? e[a] < t : e[a] > t) ? (n = a + 1) : (r = a);
  }
  return n;
}
function ro(e, t) {
  if (e) {
    var n = t ?? e.domain(),
      r = n.map((t) => e(t) ?? 0),
      i = e.range();
    if (!(n.length === 0 || i.length < 2))
      return (e) => {
        var t = no(r, e);
        if (t <= 0) return n[0];
        if (t >= n.length) return n[n.length - 1];
        var i = r[t - 1] ?? 0,
          a = r[t] ?? 0;
        return Math.abs(e - i) <= Math.abs(e - a) ? n[t - 1] : n[t];
      };
  }
}
function io(e) {
  if (e != null)
    return `invert` in e && typeof e.invert == `function`
      ? e.invert.bind(e)
      : ro(e, void 0);
}
function ao() {
  return (ao = e(() => {}))();
}
function oo(e, t) {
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
function so(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? oo(Object(n), !0).forEach(function (t) {
          co(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : oo(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function co(e, t, n) {
  return (
    (t = lo(t)) in e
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
function lo(e) {
  var t = uo(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function uo(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function fo(e, t) {
  return _o(e) || go(e, t) || mo(e, t) || po();
}
function po() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function mo(e, t) {
  if (e) {
    if (typeof e == `string`) return ho(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? ho(e, t)
          : void 0
    );
  }
}
function ho(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function go(e, t) {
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
function _o(e) {
  if (Array.isArray(e)) return e;
}
function vo(e, t) {
  return (n) => {
    switch (e) {
      case `xAxis`:
        return `xAxisId` in n && n.xAxisId === t;
      case `yAxis`:
        return `yAxisId` in n && n.yAxisId === t;
      case `zAxis`:
        return `zAxisId` in n && n.zAxisId === t;
      case `angleAxis`:
        return `angleAxisId` in n && n.angleAxisId === t;
      case `radiusAxis`:
        return `radiusAxisId` in n && n.radiusAxisId === t;
      default:
        return !1;
    }
  };
}
function yo(e) {
  if (D(e) || e instanceof Date) {
    var t = Number(e);
    if (z(t)) return t;
  }
}
function bo(e) {
  if (Array.isArray(e)) {
    var t = [yo(e[0]), yo(e[1])];
    return yi(t) ? t : void 0;
  }
  var n = yo(e);
  if (n != null) return [n, n];
}
function xo(e) {
  return e.map(yo).filter(Te);
}
function So(e, t) {
  var n = yo(e),
    r = yo(t);
  return n == null && r == null ? 0 : n == null ? -1 : r == null ? 1 : n - r;
}
function Co(e, t) {
  switch (e) {
    case `xAxis`:
      return t.direction === `x`;
    case `yAxis`:
      return t.direction === `y`;
    default:
      return !1;
  }
}
function wo(e, t, n) {
  if (!n || !n.length) return [];
  var r;
  if (typeof t == `number` && !ce(t)) r = t;
  else if (Array.isArray(t)) {
    var i = xo(t);
    i.length > 0 && (r = Math.max(...i));
  }
  return r == null
    ? []
    : xo(
        n.flatMap((t) => {
          var n = j(e, t.dataKey),
            i,
            a;
          if (Array.isArray(n)) {
            var o = fo(n, 2);
            ((i = o[0]), (a = o[1]));
          } else i = a = n;
          if (z(i) && z(a)) return [r - i, r + a];
        }),
      );
}
function To(e) {
  var t = e.value;
  if (D(t) || t instanceof Date) return t;
}
function Eo(e) {
  if (e.x != null) return xo([e.x]);
  var t = e.segment?.map((e) => e.x);
  return t == null || t.length === 0 ? [] : xo(t);
}
function Do(e) {
  if (e.y != null) return xo([e.y]);
  var t = e.segment?.map((e) => e.y);
  return t == null || t.length === 0 ? [] : xo(t);
}
function Oo(e, t) {
  return e.id < t.id ? -1 : +(e.id > t.id);
}
var ko,
  Ao,
  U,
  jo,
  Mo,
  W,
  No,
  Po,
  Fo,
  Io,
  G,
  Lo,
  Ro,
  zo,
  Bo,
  Vo,
  Ho,
  Uo,
  Wo,
  Go,
  Ko,
  qo,
  Jo,
  Yo,
  Xo,
  Zo,
  Qo,
  $o,
  es,
  ts,
  K,
  ns,
  rs,
  is,
  as,
  os,
  ss,
  cs,
  ls,
  us,
  ds,
  fs,
  ps,
  ms,
  hs,
  gs,
  _s,
  vs,
  ys,
  bs,
  xs,
  Ss,
  Cs,
  ws,
  Ts,
  Es,
  Ds,
  Os,
  ks,
  As,
  js,
  Ms,
  Ns,
  Ps,
  Fs,
  Is,
  Ls,
  Rs,
  zs,
  Bs,
  Vs,
  Hs,
  Us,
  Ws,
  Gs,
  Ks,
  qs,
  Js,
  Ys,
  Xs,
  Zs,
  Qs,
  $s,
  ec,
  tc,
  nc,
  rc,
  ic,
  ac,
  oc,
  sc,
  cc,
  lc,
  uc,
  dc,
  fc,
  pc,
  mc,
  hc,
  gc,
  _c,
  vc,
  yc,
  bc,
  xc,
  Sc,
  Cc,
  wc,
  Tc,
  Ec,
  Dc,
  Oc,
  kc,
  Ac,
  jc,
  Mc,
  Nc,
  Pc;
function Fc() {
  return (Fc = e(() => {
    (Ue(),
      (ko = t(d())),
      R(),
      Oe(),
      fi(),
      Ci(),
      A(),
      Vi(),
      be(),
      Je(),
      ae(),
      lt(),
      Qi(),
      Oa(),
      ka(),
      ja(),
      oa(),
      we(),
      Fa(),
      za(),
      Ha(),
      Wa(),
      qa(),
      Za(),
      to(),
      ao(),
      (Ao = [0, `auto`]),
      (U = {
        allowDataOverflow: !1,
        allowDecimals: !0,
        allowDuplicatedCategory: !0,
        angle: 0,
        dataKey: void 0,
        domain: void 0,
        height: 30,
        hide: !0,
        id: 0,
        includeHidden: !1,
        interval: `preserveEnd`,
        minTickGap: 5,
        mirror: !1,
        name: void 0,
        orientation: `bottom`,
        padding: { left: 0, right: 0 },
        reversed: !1,
        scale: `auto`,
        tick: !0,
        tickCount: 5,
        tickFormatter: void 0,
        ticks: void 0,
        type: `category`,
        unit: void 0,
        niceTicks: `auto`,
      }),
      (jo = (e, t) => e.cartesianAxis.xAxis[t]),
      (Mo = (e, t) => jo(e, t) ?? U),
      (W = {
        allowDataOverflow: !1,
        allowDecimals: !0,
        allowDuplicatedCategory: !0,
        angle: 0,
        dataKey: void 0,
        domain: Ao,
        hide: !0,
        id: 0,
        includeHidden: !1,
        interval: `preserveEnd`,
        minTickGap: 5,
        mirror: !1,
        name: void 0,
        orientation: `left`,
        padding: { top: 0, bottom: 0 },
        reversed: !1,
        scale: `auto`,
        tick: !0,
        tickCount: 5,
        tickFormatter: void 0,
        ticks: void 0,
        type: `number`,
        unit: void 0,
        niceTicks: `auto`,
        width: 60,
      }),
      (No = (e, t) => e.cartesianAxis.yAxis[t]),
      (Po = (e, t) => No(e, t) ?? W),
      (Fo = {
        domain: [0, `auto`],
        includeHidden: !1,
        reversed: !1,
        allowDataOverflow: !1,
        allowDuplicatedCategory: !1,
        dataKey: void 0,
        id: 0,
        name: ``,
        range: [64, 64],
        scale: `auto`,
        type: `number`,
        unit: ``,
      }),
      (Io = (e, t) => e.cartesianAxis.zAxis[t] ?? Fo),
      (G = (e, t, n) => {
        switch (t) {
          case `xAxis`:
            return Mo(e, n);
          case `yAxis`:
            return Po(e, n);
          case `zAxis`:
            return Io(e, n);
          case `angleAxis`:
            return _a(e, n);
          case `radiusAxis`:
            return ya(e, n);
          default:
            throw Error(`Unexpected axis type: ${t}`);
        }
      }),
      (Lo = (e, t, n) => {
        switch (t) {
          case `xAxis`:
            return Mo(e, n);
          case `yAxis`:
            return Po(e, n);
          default:
            throw Error(`Unexpected axis type: ${t}`);
        }
      }),
      (Ro = (e, t, n) => {
        switch (t) {
          case `xAxis`:
            return Mo(e, n);
          case `yAxis`:
            return Po(e, n);
          case `angleAxis`:
            return _a(e, n);
          case `radiusAxis`:
            return ya(e, n);
          default:
            throw Error(`Unexpected axis type: ${t}`);
        }
      }),
      (zo = (e) =>
        e.graphicalItems.cartesianItems.some((e) => e.type === `bar`) ||
        e.graphicalItems.polarItems.some((e) => e.type === `radialBar`)),
      (Bo = (e) => e.graphicalItems.cartesianItems),
      (Vo = M([V, Aa], vo)),
      (Ho = (e, t, n) =>
        e.filter(n).filter((e) => t?.includeHidden === !0 || !e.hide)),
      (Uo = M([Bo, G, Vo], Ho, {
        memoizeOptions: { resultEqualityCheck: Ba },
      })),
      (Wo = M([Uo], (e) =>
        e.filter((e) => e.type === `area` || e.type === `bar`).filter(Ia),
      )),
      (Go = (e) => e.filter((e) => !(`stackId` in e) || e.stackId === void 0)),
      (Ko = M([Uo], Go)),
      (qo = (e) =>
        e
          .map((e) => e.data)
          .filter(Boolean)
          .flat(1)),
      (Jo = M([Uo], (e) => e.some((e) => !e.data))),
      (Yo = M([Uo], qo, { memoizeOptions: { resultEqualityCheck: Ba } })),
      (Xo = (e, t) => {
        var n = t.chartData,
          r = n === void 0 ? [] : n,
          i = t.dataStartIndex,
          a = t.dataEndIndex;
        return e.length > 0 ? e : r.slice(i, a + 1);
      }),
      (Zo = M([Yo, ci], Xo)),
      (Qo = (e, t, n) =>
        t?.dataKey == null
          ? n.length > 0
            ? n
                .map((e) => e.dataKey)
                .flatMap((t) => e.map((e) => ({ value: j(e, t) })))
            : e.map((e) => ({ value: e }))
          : e.map((e) => ({ value: j(e, t.dataKey) }))),
      ($o = (e, t, n, r, i, a) => {
        var o = r.chartData,
          s = o === void 0 ? [] : o,
          c = r.dataStartIndex,
          l = r.dataEndIndex,
          u = Qo(e, t, n);
        return i && t?.dataKey != null && a.length > 0
          ? [
              ...s
                .slice(c, l + 1)
                .map((e) => ({ value: j(e, t.dataKey) }))
                .filter((e) => e.value != null),
              ...u,
            ]
          : u;
      }),
      (es = M([Zo, G, Uo, ci, Jo, Yo], $o)),
      (ts = M([es], (e) => e?.map((e) => e.value).sort(So))),
      (K = (e) => Ro(e, H(e), Ua(e))),
      (ns = M([K], (e) => e?.dataKey)),
      (rs = M([Wo, ci, K], Pa)),
      (is = (e, t, n, r) => {
        var i = t.reduce((e, t) => {
          if (t.stackId == null) return e;
          var n = e[t.stackId];
          return ((n ??= []), n.push(t), (e[t.stackId] = n), e);
        }, {});
        return Object.fromEntries(
          Object.entries(i).map((t) => {
            var i = fo(t, 2),
              a = i[0],
              o = i[1],
              s = r ? [...o].reverse() : o,
              c = s.map(Ma);
            return [a, { stackedData: rt(e, c, n), graphicalItems: s }];
          }),
        );
      }),
      (as = M([rs, Wo, Ki, qi], is)),
      (os = (e, t, n, r) => {
        var i = t.dataStartIndex,
          a = t.dataEndIndex;
        if (r == null && n !== `zAxis`) return fe(e, i, a);
      }),
      (ss = M([G], (e) => e.allowDataOverflow)),
      (cs = (e) => {
        if (e == null || !(`domain` in e)) return Ao;
        if (e.domain != null) return e.domain;
        if (`ticks` in e && e.ticks != null) {
          if (e.type === `number`) {
            var t = xo(e.ticks);
            return [Math.min(...t), Math.max(...t)];
          }
          if (e.type === `category`) return e.ticks.map(String);
        }
        return e?.domain ?? Ao;
      }),
      (ls = M([G], cs)),
      (us = M([ls, ss], xi)),
      (ds = M([as, oi, V, us], os, {
        memoizeOptions: { resultEqualityCheck: Ra },
      })),
      (fs = (e) => e.errorBars),
      (ps = (e, t, n) =>
        e
          .flatMap((e) => t[e.id])
          .filter(Boolean)
          .filter((e) => Co(n, e))),
      (ms = function () {
        var e = [...arguments].filter(Boolean);
        if (e.length !== 0) {
          var t = e.flat();
          return [Math.min(...t), Math.max(...t)];
        }
      }),
      (hs = function (e, t, n, r, i) {
        var a =
            arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : [],
          o,
          s;
        if (
          (n.length > 0 &&
            n.forEach((e) => {
              var n = e.data == null ? a : [...e.data],
                c = r[e.id]?.filter((e) => Co(i, e));
              n.forEach((n) => {
                var r = j(n, t.dataKey ?? e.dataKey),
                  i = wo(n, r, c);
                if (i.length >= 2) {
                  var a = Math.min(...i),
                    l = Math.max(...i);
                  ((o == null || a < o) && (o = a),
                    (s == null || l > s) && (s = l));
                }
                var u = bo(r);
                u != null &&
                  ((o = o == null ? u[0] : Math.min(o, u[0])),
                  (s = s == null ? u[1] : Math.max(s, u[1])));
              });
            }),
          t?.dataKey != null &&
            n.length === 0 &&
            e.forEach((e) => {
              var n = bo(j(e, t.dataKey));
              n != null &&
                ((o = o == null ? n[0] : Math.min(o, n[0])),
                (s = s == null ? n[1] : Math.max(s, n[1])));
            }),
          z(o) && z(s))
        )
          return [o, s];
      }),
      (gs = M([Zo, G, Ko, fs, V, ui], hs, {
        memoizeOptions: { resultEqualityCheck: Ra },
      })),
      (_s = (e, t, n) => {
        var r = e.map(To).filter((e) => e != null);
        return n && (t.dataKey == null || (t.allowDuplicatedCategory && dt(r)))
          ? (0, ko.default)(0, e.length)
          : t.allowDuplicatedCategory
            ? r
            : Array.from(new Set(r));
      }),
      (vs = (e) => e.referenceElements.dots),
      (ys = (e, t, n) =>
        e
          .filter((e) => e.ifOverflow === `extendDomain`)
          .filter((e) => (t === `xAxis` ? e.xAxisId === n : e.yAxisId === n))),
      (bs = M([vs, V, Aa], ys)),
      (xs = (e) => e.referenceElements.areas),
      (Ss = M([xs, V, Aa], ys)),
      (Cs = (e) => e.referenceElements.lines),
      (ws = M([Cs, V, Aa], ys)),
      (Ts = (e, t) => {
        if (e != null) {
          var n = xo(e.map((e) => (t === `xAxis` ? e.x : e.y)));
          if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
        }
      }),
      (Es = M(bs, V, Ts)),
      (Ds = (e, t) => {
        if (e != null) {
          var n = xo(
            e.flatMap((e) => [
              t === `xAxis` ? e.x1 : e.y1,
              t === `xAxis` ? e.x2 : e.y2,
            ]),
          );
          if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
        }
      }),
      (Os = M([Ss, V], Ds)),
      (ks = (e, t) => {
        if (e != null) {
          var n = e.flatMap((e) => (t === `xAxis` ? Eo(e) : Do(e)));
          if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
        }
      }),
      (As = M([ws, V], ks)),
      (js = M(Es, As, Os, (e, t, n) => ms(e, n, t))),
      (Ms = (e, t, n, r, i, a, o, s, c) => {
        if (n != null) return n;
        var l =
            (o === `vertical` && s === `xAxis`) ||
            (o === `horizontal` && s === `yAxis`)
              ? ms(r, a, i)
              : ms(a, i),
          u = Si(t, l, e.allowDataOverflow);
        return u == null && e.allowDataOverflow && l == null && c != null
          ? c
          : u;
      }),
      (Ns = (e) => {
        if (
          e != null &&
          e.type === `number` &&
          `ticks` in e &&
          e.ticks != null
        ) {
          var t = xo(e.ticks);
          if (t.length !== 0) return [Math.min(...t), Math.max(...t)];
        }
      }),
      (Ps = M([G], Ns, { memoizeOptions: { resultEqualityCheck: Ra } })),
      (Fs = M([G, ls, us, ds, gs, js, P, V, Ps], Ms, {
        memoizeOptions: { resultEqualityCheck: Ra },
      })),
      (Is = [0, 1]),
      (Ls = (e, t, n, r, i, a, o) => {
        if ((e != null && n != null && n.length !== 0) || o !== void 0) {
          var s = e.dataKey,
            c = e.type,
            l = E(t, a);
          return l && s == null
            ? (0, ko.default)(0, n?.length ?? 0)
            : c === `category`
              ? _s(r, e, l)
              : i === `expand` && !l
                ? Is
                : o;
        }
      }),
      (Rs = M([G, P, Zo, es, Ki, V, Fs], Ls)),
      (zs = M([G, zo, Ji], eo)),
      (Bs = (e, t, n) => {
        var r = t.niceTicks;
        if (r !== `none`) {
          var i = cs(t),
            a = Array.isArray(i) && (i[0] === `auto` || i[1] === `auto`);
          if (
            (r === `snap125` || r === `adaptive`) &&
            t != null &&
            t.tickCount &&
            yi(e)
          ) {
            if (a) return zi(e, t.tickCount, t.allowDecimals, r);
            if (t.type === `number`)
              return Bi(e, t.tickCount, t.allowDecimals, r);
          }
          if (r === `auto` && n === `linear` && t != null && t.tickCount) {
            if (a && yi(e))
              return zi(e, t.tickCount, t.allowDecimals, `adaptive`);
            if (t.type === `number` && yi(e))
              return Bi(e, t.tickCount, t.allowDecimals, `adaptive`);
          }
        }
      }),
      (Vs = M([Rs, Ro, zs], Bs)),
      (Hs = (e, t, n, r) => {
        if (
          r !== `angleAxis` &&
          e?.type === `number` &&
          yi(t) &&
          Array.isArray(n) &&
          n.length > 0
        ) {
          var i = t[0],
            a = n[0] ?? 0,
            o = t[1],
            s = n[n.length - 1] ?? 0;
          return [Math.min(i, a), Math.max(o, s)];
        }
        return t;
      }),
      (Us = M([G, Rs, Vs, V], Hs)),
      (Ws = M(es, G, (e, t) => {
        if (t && t.type === `number`) {
          var n = 1 / 0,
            r = Array.from(xo(e.map((e) => e.value))).sort((e, t) => e - t),
            i = r[0],
            a = r[r.length - 1];
          if (i == null || a == null) return 1 / 0;
          var o = a - i;
          if (o === 0) return 1 / 0;
          for (var s = 0; s < r.length - 1; s++) {
            var c = r[s],
              l = r[s + 1];
            if (c != null && l != null) {
              var u = l - c;
              n = Math.min(n, u);
            }
          }
          return n / o;
        }
      })),
      (Gs = M(
        Ws,
        P,
        Wi,
        k,
        (e, t, n, r, i) => i,
        (e, t, n, r, i) => {
          if (!z(e)) return 0;
          var a = t === `vertical` ? r.height : r.width;
          if (i === `gap`) return (e * a) / 2;
          if (i === `no-gap`) {
            var o = oe(n, e * a),
              s = (e * a) / 2;
            return s - o - ((s - o) / a) * o;
          }
          return 0;
        },
      )),
      (Ks = (e, t, n) => {
        var r = Mo(e, t);
        return r == null || typeof r.padding != `string`
          ? 0
          : Gs(e, `xAxis`, t, n, r.padding);
      }),
      (qs = (e, t, n) => {
        var r = Po(e, t);
        return r == null || typeof r.padding != `string`
          ? 0
          : Gs(e, `yAxis`, t, n, r.padding);
      }),
      (Js = M(Mo, Ks, (e, t) => {
        if (e == null) return { left: 0, right: 0 };
        var n = e.padding;
        return typeof n == `string`
          ? { left: t, right: t }
          : { left: (n.left ?? 0) + t, right: (n.right ?? 0) + t };
      })),
      (Ys = M(Po, qs, (e, t) => {
        if (e == null) return { top: 0, bottom: 0 };
        var n = e.padding;
        return typeof n == `string`
          ? { top: t, bottom: t }
          : { top: (n.top ?? 0) + t, bottom: (n.bottom ?? 0) + t };
      })),
      (Xs = M([k, Js, pt, Re, (e, t, n) => n], (e, t, n, r, i) => {
        var a = r.padding;
        return i
          ? [a.left, n.width - a.right]
          : [e.left + t.left, e.left + e.width - t.right];
      })),
      (Zs = M([k, P, Ys, pt, Re, (e, t, n) => n], (e, t, n, r, i, a) => {
        var o = i.padding;
        return a
          ? [r.height - o.bottom, o.top]
          : t === `horizontal`
            ? [e.top + e.height - n.bottom, e.top + n.top]
            : [e.top + n.top, e.top + e.height - n.bottom];
      })),
      (Qs = (e, t, n, r) => {
        switch (t) {
          case `xAxis`:
            return Xs(e, n, r);
          case `yAxis`:
            return Zs(e, n, r);
          case `zAxis`:
            return Io(e, n)?.range;
          case `angleAxis`:
            return Ta(e);
          case `radiusAxis`:
            return Ea(e, n);
          default:
            return;
        }
      }),
      ($s = M([G, Qs], aa)),
      (ec = M([zs, Us], Ka)),
      (tc = M([G, zs, ec, $s], Xa)),
      (nc = (e, t, n, r) => {
        if (n != null && n.dataKey != null) {
          var i = n.type,
            a = n.scale;
          if (E(e, r) && (i === `number` || a !== `auto`))
            return t.map((e) => e.value);
        }
      }),
      (rc = M([P, es, Ro, V], nc)),
      (ic = M([tc], Ga)),
      (ac = M([tc], io)),
      M([tc, ts], ro),
      M([Uo, fs, V], ps),
      (oc = (e, t) => t),
      (sc = (e, t, n) => n),
      (cc = M(re, oc, sc, (e, t, n) =>
        e
          .filter((e) => e.orientation === t)
          .filter((e) => e.mirror === n)
          .sort(Oo),
      )),
      (lc = M(qe, oc, sc, (e, t, n) =>
        e
          .filter((e) => e.orientation === t)
          .filter((e) => e.mirror === n)
          .sort(Oo),
      )),
      (uc = (e, t) => ({ width: e.width, height: t.height })),
      (dc = (e, t) => ({
        width: typeof t.width == `number` ? t.width : 60,
        height: e.height,
      })),
      (fc = M(k, Mo, uc)),
      (pc = (e, t, n) => {
        switch (t) {
          case `top`:
            return e.top;
          case `bottom`:
            return n - e.bottom;
          default:
            return 0;
        }
      }),
      (mc = (e, t, n) => {
        switch (t) {
          case `left`:
            return e.left;
          case `right`:
            return n - e.right;
          default:
            return 0;
        }
      }),
      (hc = M(Se, k, cc, oc, sc, (e, t, n, r, i) => {
        var a = {},
          o;
        return (
          n.forEach((n) => {
            var s = uc(t, n);
            o ??= pc(t, r, e);
            var c = (r === `top` && !i) || (r === `bottom` && i);
            ((a[n.id] = o - Number(c) * s.height),
              (o += (c ? -1 : 1) * s.height));
          }),
          a
        );
      })),
      (gc = M(Ee, k, lc, oc, sc, (e, t, n, r, i) => {
        var a = {},
          o;
        return (
          n.forEach((n) => {
            var s = dc(t, n);
            o ??= mc(t, r, e);
            var c = (r === `left` && !i) || (r === `right` && i);
            ((a[n.id] = o - Number(c) * s.width),
              (o += (c ? -1 : 1) * s.width));
          }),
          a
        );
      })),
      (_c = (e, t) => {
        var n = Mo(e, t);
        if (n != null) return hc(e, n.orientation, n.mirror);
      }),
      (vc = M([k, Mo, _c, (e, t) => t], (e, t, n, r) => {
        if (t != null) {
          var i = n?.[r];
          return i == null ? { x: e.left, y: 0 } : { x: e.left, y: i };
        }
      })),
      (yc = (e, t) => {
        var n = Po(e, t);
        if (n != null) return gc(e, n.orientation, n.mirror);
      }),
      (bc = M([k, Po, yc, (e, t) => t], (e, t, n, r) => {
        if (t != null) {
          var i = n?.[r];
          return i == null ? { x: 0, y: e.top } : { x: i, y: e.top };
        }
      })),
      (xc = M(k, Po, (e, t) => ({
        width: typeof t.width == `number` ? t.width : 60,
        height: e.height,
      }))),
      (Sc = (e, t, n) => {
        switch (t) {
          case `xAxis`:
            return fc(e, n).width;
          case `yAxis`:
            return xc(e, n).height;
          default:
            return;
        }
      }),
      (Cc = (e, t, n, r) => {
        if (n != null) {
          var i = n.allowDuplicatedCategory,
            a = n.type,
            o = n.dataKey,
            s = E(e, r),
            c = t.map((e) => e.value),
            l = c.filter((e) => e != null);
          if (o && s && a === `category` && i && dt(l)) return c;
        }
      }),
      (wc = M([P, es, G, V], Cc)),
      (Tc = M(
        [P, Lo, zs, ic, wc, rc, Qs, Vs, V],
        (e, t, n, r, i, a, o, s, c) => {
          if (t != null) {
            var l = E(e, c);
            return {
              angle: t.angle,
              interval: t.interval,
              minTickGap: t.minTickGap,
              orientation: t.orientation,
              tick: t.tick,
              tickCount: t.tickCount,
              tickFormatter: t.tickFormatter,
              ticks: t.ticks,
              type: t.type,
              unit: t.unit,
              axisType: c,
              categoricalDomain: a,
              duplicateDomain: i,
              isCategorical: l,
              niceTicks: s,
              range: o,
              realScaleType: n,
              scale: r,
            };
          }
        },
      )),
      (Ec = (e, t, n, r, i, a, o, s, c) => {
        if (t != null && r != null) {
          var l = E(e, c),
            u = t.type,
            d = t.ticks,
            f = t.tickCount,
            p =
              n === `scaleBand` && typeof r.bandwidth == `function`
                ? r.bandwidth() / 2
                : 2,
            m = u === `category` && r.bandwidth ? r.bandwidth() / p : 0;
          m =
            c === `angleAxis` && a != null && a.length >= 2
              ? Ce(a[0] - a[1]) * 2 * m
              : m;
          var h = d || i;
          return h
            ? h
                .map((e, t) => {
                  var n = o ? o.indexOf(e) : e,
                    i = r.map(n);
                  return z(i)
                    ? { index: t, coordinate: i + m, value: e, offset: m }
                    : null;
                })
                .filter(Te)
            : l && s
              ? s
                  .map((e, t) => {
                    var n = r.map(e);
                    return z(n)
                      ? { coordinate: n + m, value: e, index: t, offset: m }
                      : null;
                  })
                  .filter(Te)
              : r.ticks
                ? r
                    .ticks(f)
                    .map((e, t) => {
                      var n = r.map(e);
                      return z(n)
                        ? { coordinate: n + m, value: e, index: t, offset: m }
                        : null;
                    })
                    .filter(Te)
                : r
                    .domain()
                    .map((e, t) => {
                      var n = r.map(e);
                      return z(n)
                        ? {
                            coordinate: n + m,
                            value: o ? o[e] : e,
                            index: t,
                            offset: m,
                          }
                        : null;
                    })
                    .filter(Te);
        }
      }),
      (Dc = M([P, Ro, zs, ic, Vs, Qs, wc, rc, V], Ec)),
      (Oc = (e, t, n, r, i, a, o) => {
        if (t != null && n != null && r != null && r[0] !== r[1]) {
          var s = E(e, o),
            c = t.tickCount,
            l = 0;
          return (
            (l =
              o === `angleAxis` && r?.length >= 2
                ? Ce(r[0] - r[1]) * 2 * l
                : l),
            s && a
              ? a
                  .map((e, t) => {
                    var r = n.map(e);
                    return z(r)
                      ? { coordinate: r + l, value: e, index: t, offset: l }
                      : null;
                  })
                  .filter(Te)
              : n.ticks
                ? n
                    .ticks(c)
                    .map((e, t) => {
                      var r = n.map(e);
                      return z(r)
                        ? { coordinate: r + l, value: e, index: t, offset: l }
                        : null;
                    })
                    .filter(Te)
                : n
                    .domain()
                    .map((e, t) => {
                      var r = n.map(e);
                      return z(r)
                        ? {
                            coordinate: r + l,
                            value: i ? i[e] : e,
                            index: t,
                            offset: l,
                          }
                        : null;
                    })
                    .filter(Te)
          );
        }
      }),
      (kc = M([P, Ro, ic, Qs, wc, rc, V], Oc)),
      (Ac = M(G, ic, (e, t) => {
        if (e != null && t != null) return so(so({}, e), {}, { scale: t });
      })),
      (jc = M([G, zs, Rs, $s], Xa)),
      (Mc = M([jc], Ga)),
      M(
        (e, t, n) => Io(e, n),
        Mc,
        (e, t) => {
          if (e != null && t != null) return so(so({}, e), {}, { scale: t });
        },
      ),
      (Nc = M([P, re, qe], (e, t, n) => {
        switch (e) {
          case `horizontal`:
            return t.some((e) => e.reversed)
              ? `right-to-left`
              : `left-to-right`;
          case `vertical`:
            return n.some((e) => e.reversed)
              ? `bottom-to-top`
              : `top-to-bottom`;
          case `centric`:
          case `radial`:
            return `left-to-right`;
          default:
            return;
        }
      })),
      (Pc = (e, t, n) => e.renderedTicks[t]?.[n]),
      M([Pc], (e) => {
        if (e && e.length !== 0)
          return (t) => {
            var n = 1 / 0,
              r = e[0];
            for (var i of e) {
              var a = Math.abs(i.coordinate - t);
              a < n && ((n = a), (r = i));
            }
            return r?.value;
          };
      }));
  }))();
}
function Ic(e, t, n) {
  if (e == null) return t;
  var r = e ? `axis` : `item`;
  return n == null ? t : n.includes(r) ? r : t;
}
function Lc(e, t) {
  return Ic(t, zc(e), Bc(e));
}
function Rc(e) {
  return N((t) => Lc(t, e));
}
var zc, Bc;
function Vc() {
  return (Vc = e(() => {
    (L(),
      (zc = (e) => e.options.defaultTooltipEventType),
      (Bc = (e) => e.options.validateTooltipEventTypes));
  }))();
}
var Hc;
function Uc() {
  return (Uc = e(() => {
    (A(),
      (Hc = (e, t) => {
        var n,
          r = Number(t);
        if (!(ce(r) || t == null))
          return r >= 0
            ? e == null || (n = e[r]) == null
              ? void 0
              : n.value
            : void 0;
      }));
  }))();
}
var Wc;
function Gc() {
  return (Gc = e(() => {
    Wc = (e) => e.tooltip.settings;
  }))();
}
var Kc, qc, Jc, q, Yc, Xc, Zc, Qc, $c, el, tl, nl, rl, il, al, ol, sl;
function cl() {
  return (cl = e(() => {
    (b(),
      w(),
      (Kc = {
        active: !1,
        index: null,
        dataKey: void 0,
        graphicalItemId: void 0,
        coordinate: void 0,
      }),
      (qc = {
        itemInteraction: { click: Kc, hover: Kc },
        axisInteraction: { click: Kc, hover: Kc },
        keyboardInteraction: Kc,
        syncInteraction: {
          active: !1,
          index: null,
          dataKey: void 0,
          label: void 0,
          coordinate: void 0,
          sourceViewBox: void 0,
          graphicalItemId: void 0,
        },
        tooltipItemPayloads: [],
        settings: {
          shared: void 0,
          trigger: `hover`,
          axisId: 0,
          active: !1,
          defaultIndex: void 0,
        },
      }),
      (Jc = m({
        name: `tooltip`,
        initialState: qc,
        reducers: {
          addTooltipEntrySettings: {
            reducer(e, t) {
              e.tooltipItemPayloads.push(h(t.payload));
            },
            prepare: S(),
          },
          replaceTooltipEntrySettings: {
            reducer(e, t) {
              var n = t.payload,
                r = n.prev,
                i = n.next,
                a = v(e).tooltipItemPayloads.indexOf(h(r));
              a > -1 && (e.tooltipItemPayloads[a] = h(i));
            },
            prepare: S(),
          },
          removeTooltipEntrySettings: {
            reducer(e, t) {
              var n = v(e).tooltipItemPayloads.indexOf(h(t.payload));
              n > -1 && e.tooltipItemPayloads.splice(n, 1);
            },
            prepare: S(),
          },
          setTooltipSettingsState(e, t) {
            e.settings = t.payload;
          },
          setActiveMouseOverItemIndex(e, t) {
            ((e.syncInteraction.active = !1),
              (e.syncInteraction.sourceViewBox = void 0),
              (e.keyboardInteraction.active = !1),
              (e.itemInteraction.hover.active = !0),
              (e.itemInteraction.hover.index = t.payload.activeIndex),
              (e.itemInteraction.hover.dataKey = t.payload.activeDataKey),
              (e.itemInteraction.hover.graphicalItemId =
                t.payload.activeGraphicalItemId),
              (e.itemInteraction.hover.coordinate =
                t.payload.activeCoordinate));
          },
          mouseLeaveChart(e) {
            ((e.itemInteraction.hover.active = !1),
              (e.axisInteraction.hover.active = !1));
          },
          mouseLeaveItem(e) {
            e.itemInteraction.hover.active = !1;
          },
          setActiveClickItemIndex(e, t) {
            ((e.syncInteraction.active = !1),
              (e.syncInteraction.sourceViewBox = void 0),
              (e.itemInteraction.click.active = !0),
              (e.keyboardInteraction.active = !1),
              (e.itemInteraction.click.index = t.payload.activeIndex),
              (e.itemInteraction.click.dataKey = t.payload.activeDataKey),
              (e.itemInteraction.click.graphicalItemId =
                t.payload.activeGraphicalItemId),
              (e.itemInteraction.click.coordinate =
                t.payload.activeCoordinate));
          },
          setMouseOverAxisIndex(e, t) {
            ((e.syncInteraction.active = !1),
              (e.syncInteraction.sourceViewBox = void 0),
              (e.axisInteraction.hover.active = !0),
              (e.keyboardInteraction.active = !1),
              (e.axisInteraction.hover.index = t.payload.activeIndex),
              (e.axisInteraction.hover.dataKey = t.payload.activeDataKey),
              (e.axisInteraction.hover.coordinate =
                t.payload.activeCoordinate));
          },
          setMouseClickAxisIndex(e, t) {
            ((e.syncInteraction.active = !1),
              (e.syncInteraction.sourceViewBox = void 0),
              (e.keyboardInteraction.active = !1),
              (e.axisInteraction.click.active = !0),
              (e.axisInteraction.click.index = t.payload.activeIndex),
              (e.axisInteraction.click.dataKey = t.payload.activeDataKey),
              (e.axisInteraction.click.coordinate =
                t.payload.activeCoordinate));
          },
          setSyncInteraction(e, t) {
            e.syncInteraction = t.payload;
          },
          setKeyboardInteraction(e, t) {
            ((e.keyboardInteraction.active = t.payload.active),
              (e.keyboardInteraction.index = t.payload.activeIndex),
              (e.keyboardInteraction.coordinate = t.payload.activeCoordinate));
          },
        },
      })),
      (q = Jc.actions),
      (Yc = q.addTooltipEntrySettings),
      (Xc = q.replaceTooltipEntrySettings),
      (Zc = q.removeTooltipEntrySettings),
      (Qc = q.setTooltipSettingsState),
      ($c = q.setActiveMouseOverItemIndex),
      (el = q.mouseLeaveItem),
      (tl = q.mouseLeaveChart),
      (nl = q.setActiveClickItemIndex),
      (rl = q.setMouseOverAxisIndex),
      (il = q.setMouseClickAxisIndex),
      (al = q.setSyncInteraction),
      (ol = q.setKeyboardInteraction),
      (sl = Jc.reducer));
  }))();
}
function ll(e, t) {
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
function ul(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ll(Object(n), !0).forEach(function (t) {
          dl(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ll(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function dl(e, t, n) {
  return (
    (t = fl(t)) in e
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
function fl(e) {
  var t = pl(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function pl(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ml(e, t, n) {
  return t === `axis`
    ? n === `click`
      ? e.axisInteraction.click
      : e.axisInteraction.hover
    : n === `click`
      ? e.itemInteraction.click
      : e.itemInteraction.hover;
}
function hl(e) {
  return e.index != null;
}
var gl;
function _l() {
  return (_l = e(() => {
    (cl(),
      (gl = (e, t, n, r) => {
        if (t == null) return Kc;
        var i = ml(e, t, n);
        if (i == null) return Kc;
        if (i.active) return i;
        if (e.keyboardInteraction.active) return e.keyboardInteraction;
        if (e.syncInteraction.active && e.syncInteraction.index != null)
          return e.syncInteraction;
        var a = e.settings.active === !0;
        if (hl(i)) {
          if (a) return ul(ul({}, i), {}, { active: !0 });
        } else if (r != null)
          return {
            active: !0,
            coordinate: void 0,
            dataKey: void 0,
            index: r,
            graphicalItemId: void 0,
          };
        return ul(ul({}, Kc), {}, { coordinate: i.coordinate });
      }));
  }))();
}
function vl(e) {
  if (typeof e == `number`) return Number.isFinite(e) ? e : void 0;
  if (e instanceof Date) {
    var t = e.valueOf();
    return Number.isFinite(t) ? t : void 0;
  }
  var n = Number(e);
  return Number.isFinite(n) ? n : void 0;
}
function yl(e, t) {
  var n = vl(e),
    r = t[0],
    i = t[1];
  return n !== void 0 && n >= Math.min(r, i) && n <= Math.max(r, i);
}
function bl(e, t, n) {
  if (n == null || t == null) return !0;
  var r = j(e, t);
  return r == null || !yi(n) || yl(r, n);
}
var xl;
function Sl() {
  return (Sl = e(() => {
    (Oe(),
      Ci(),
      (xl = (e, t, n, r) => {
        var i = e?.index;
        if (i == null) return null;
        var a = Number(i);
        if (!z(a)) return i;
        var o = 0,
          s = 1 / 0;
        t.length > 0 && (s = t.length - 1);
        var c = Math.max(o, Math.min(a, s)),
          l = t[c];
        return l == null || bl(l, n, r) ? String(c) : null;
      }));
  }))();
}
var Cl;
function wl() {
  return (wl = e(() => {
    Cl = (e, t, n, r, i, a, o) => {
      if (a != null) {
        var s = o[0]?.getPosition(a);
        if (s != null) return s;
        var c = i?.[Number(a)];
        if (c)
          switch (n) {
            case `horizontal`:
              return { x: c.coordinate, y: (r.top + t) / 2 };
            default:
              return { x: (r.left + e) / 2, y: c.coordinate };
          }
      }
    };
  }))();
}
var Tl;
function El() {
  return (El = e(() => {
    Tl = (e, t, n, r) => {
      if (t === `axis`) return e.tooltipItemPayloads;
      if (e.tooltipItemPayloads.length === 0) return [];
      var i =
        n === `hover`
          ? e.itemInteraction.hover.graphicalItemId
          : e.itemInteraction.click.graphicalItemId;
      if (e.syncInteraction.active && i == null) return e.tooltipItemPayloads;
      if (i == null && (r != null || e.keyboardInteraction.active)) {
        var a = e.tooltipItemPayloads[0];
        return a == null ? [] : [a];
      }
      return e.tooltipItemPayloads.filter(
        (e) => e.settings?.graphicalItemId === i,
      );
    };
  }))();
}
var Dl;
function Ol() {
  return (Ol = e(() => {
    Dl = (e) => e.options.tooltipPayloadSearcher;
  }))();
}
var kl;
function Al() {
  return (Al = e(() => {
    kl = (e) => e.tooltip;
  }))();
}
function jl(e, t) {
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
function Ml(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? jl(Object(n), !0).forEach(function (t) {
          Nl(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : jl(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Nl(e, t, n) {
  return (
    (t = Pl(t)) in e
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
function Pl(e) {
  var t = Fl(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Fl(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Il(e) {
  if (typeof e == `string` || typeof e == `number`) return e;
}
function Ll(e) {
  if (typeof e == `string` || typeof e == `number` || typeof e == `boolean`)
    return e;
}
function Rl(e) {
  if (typeof e == `string` || typeof e == `number`) return e;
  if (typeof e == `function`) return (t) => e(t);
}
function zl(e) {
  if (typeof e == `string`) return e;
}
function Bl(e) {
  if (typeof e == `object` && e)
    return {
      name: `name` in e ? Il(e.name) : void 0,
      unit: `unit` in e ? Ll(e.unit) : void 0,
      dataKey: `dataKey` in e ? Rl(e.dataKey) : void 0,
      payload: `payload` in e ? e.payload : void 0,
      color: `color` in e ? zl(e.color) : void 0,
      fill: `fill` in e ? zl(e.fill) : void 0,
    };
}
function Vl(e, t) {
  return e ?? t;
}
var Hl;
function Ul() {
  return (Ul = e(() => {
    (A(),
      Oe(),
      (Hl = (e, t, n, r, i, a, o) => {
        if (t != null && a != null) {
          var s = n.chartData,
            c = n.computedData,
            l = n.dataStartIndex,
            u = n.dataEndIndex;
          return e.reduce((e, n) => {
            var d = n.dataDefinedOnItem,
              f = n.settings,
              p = Vl(d, s),
              m = Array.isArray(p) ? Ke(p, l, u) : p,
              h = f?.dataKey ?? r,
              g = f?.nameKey,
              _ =
                r && Array.isArray(m) && !Array.isArray(m[0]) && o === `axis`
                  ? je(m, r, i)
                  : a(m, t, c, g);
            return (
              Array.isArray(_)
                ? _.forEach((t) => {
                    var n = Bl(t),
                      r = n?.name,
                      i = n?.dataKey,
                      a = n?.payload,
                      o = Ml(
                        Ml({}, f),
                        {},
                        {
                          name: r,
                          unit: n?.unit,
                          color: n?.color ?? f?.color,
                          fill: n?.fill ?? f?.fill,
                        },
                      );
                    e.push(
                      Fe({
                        tooltipEntrySettings: o,
                        dataKey: i,
                        payload: a,
                        value: j(a, i),
                        name: r == null ? void 0 : String(r),
                      }),
                    );
                  })
                : e.push(
                    Fe({
                      tooltipEntrySettings: f,
                      dataKey: h,
                      payload: _,
                      value: j(_, h),
                      name: j(_, g) ?? f?.name,
                    }),
                  ),
              e
            );
          }, []);
        }
      }));
  }))();
}
var Wl,
  Gl,
  Kl,
  ql,
  Jl,
  Yl,
  Xl,
  Zl,
  Ql,
  $l,
  eu,
  tu,
  nu,
  ru,
  iu,
  au,
  ou,
  su,
  cu,
  lu,
  uu,
  du,
  fu,
  pu,
  mu,
  hu,
  gu,
  _u,
  vu,
  yu,
  bu,
  xu,
  Su,
  Cu,
  wu,
  Tu,
  Eu,
  Du,
  Ou,
  ku,
  Au,
  ju,
  Mu,
  Nu,
  Pu,
  Fu,
  Iu,
  Lu,
  Ru,
  zu,
  Bu;
function Vu() {
  return (Vu = e(() => {
    (Ue(),
      Fc(),
      R(),
      Oe(),
      fi(),
      Qi(),
      A(),
      oa(),
      Vc(),
      Uc(),
      Gc(),
      _l(),
      Sl(),
      wl(),
      be(),
      ae(),
      El(),
      Ol(),
      Al(),
      Ul(),
      Wa(),
      Ha(),
      Fa(),
      Ci(),
      za(),
      to(),
      Za(),
      (Wl = M([K, zo, Ji], eo)),
      (Gl = M(
        [
          (e) => e.graphicalItems.cartesianItems,
          (e) => e.graphicalItems.polarItems,
        ],
        (e, t) => [...e, ...t],
      )),
      (Kl = M([H, Ua], vo)),
      (ql = M([Gl, K, Kl], Ho, {
        memoizeOptions: { resultEqualityCheck: Ba },
      })),
      (Jl = M([ql], (e) => e.filter(Ia))),
      (Yl = M([ql], qo, { memoizeOptions: { resultEqualityCheck: Ba } })),
      (Xl = M([ql], (e) => e.some((e) => !e.data))),
      (Zl = M([Yl, oi], Xo)),
      (Ql = M([Jl, oi, K], Pa)),
      ($l = M([Zl, K, ql, oi, Xl, Yl], $o)),
      (eu = M([K], cs)),
      (tu = M([K], (e) => e.allowDataOverflow)),
      (nu = M([eu, tu], xi)),
      (ru = M([ql], (e) => e.filter(Ia))),
      (iu = M([Ql, ru, Ki, qi], is)),
      (au = M([iu, oi, H, nu], os)),
      (ou = M([ql], Go)),
      (su = M([Zl, K, ou, fs, H, di], hs, {
        memoizeOptions: { resultEqualityCheck: Ra },
      })),
      (cu = M([vs, H, Ua], ys)),
      (lu = M([cu, H], Ts)),
      (uu = M([xs, H, Ua], ys)),
      (du = M([uu, H], Ds)),
      (fu = M([Cs, H, Ua], ys)),
      (pu = M([fu, H], ks)),
      (mu = M([lu, pu, du], ms)),
      (hu = M([K, eu, nu, au, su, mu, P, H], Ms)),
      (gu = M([K, P, Zl, $l, Ki, H, hu], Ls)),
      (_u = M([gu, K, Wl], Bs)),
      (vu = M([K, gu, _u, H], Hs)),
      (yu = (e) => {
        var t = H(e),
          n = Ua(e);
        return Qs(e, t, n, !1);
      }),
      (bu = M([K, yu], aa)),
      (xu = M([K, Wl, vu, bu], Xa)),
      (Su = M([xu], Ga)),
      (Cu = M([P, $l, K, H], Cc)),
      (wu = M([P, $l, K, H], nc)),
      (Tu = (e, t, n, r, i, a, o, s) => {
        if (t) {
          var c = t.type,
            l = E(e, s);
          if (r) {
            var u = n === `scaleBand` && r.bandwidth ? r.bandwidth() / 2 : 2,
              d = c === `category` && r.bandwidth ? r.bandwidth() / u : 0;
            return (
              (d =
                s === `angleAxis` && i != null && i?.length >= 2
                  ? Ce(i[0] - i[1]) * 2 * d
                  : d),
              l && o
                ? o
                    .map((e, t) => {
                      var n = r.map(e);
                      return z(n)
                        ? { coordinate: n + d, value: e, index: t, offset: d }
                        : null;
                    })
                    .filter(Te)
                : r
                    .domain()
                    .map((e, t) => {
                      var n = r.map(e);
                      return z(n)
                        ? {
                            coordinate: n + d,
                            value: a ? a[e] : e,
                            index: t,
                            offset: d,
                          }
                        : null;
                    })
                    .filter(Te)
            );
          }
        }
      }),
      (Eu = M([P, K, Wl, Su, yu, Cu, wu, H], Tu)),
      (Du = M([zc, Bc, Wc], (e, t, n) => Ic(n.shared, e, t))),
      (Ou = (e) => e.tooltip.settings.trigger),
      (ku = (e) => e.tooltip.settings.defaultIndex),
      (Au = M([kl, Du, Ou, ku], gl)),
      (ju = M([Au, Zl, ns, gu], xl)),
      (Mu = M([Eu, ju], Hc)),
      (Nu = M([Au], (e) => {
        if (e) return e.dataKey;
      })),
      (Pu = M([Au], (e) => {
        if (e) return e.graphicalItemId;
      })),
      (Fu = M([kl, Du, Ou, ku], Tl)),
      (Iu = M([Ee, Se, P, k, Eu, ku, Fu], Cl)),
      (Lu = M([Au, Iu], (e, t) =>
        e != null && e.coordinate ? e.coordinate : t,
      )),
      (Ru = M([Au], (e) => e?.active ?? !1)),
      (zu = M([Fu, ju, oi, ns, Mu, Dl, Du], Hl)),
      (Bu = M([zu], (e) => {
        if (e != null) {
          var t = e.map((e) => e.payload).filter((e) => e != null);
          return Array.from(new Set(t));
        }
      })));
  }))();
}
function Hu(e, t) {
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
function Uu(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Hu(Object(n), !0).forEach(function (t) {
          Wu(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Hu(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Wu(e, t, n) {
  return (
    (t = Gu(t)) in e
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
function Gu(e) {
  var t = Ku(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Ku(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function qu(e, t) {
  var n = e.relativeX,
    r = e.relativeY;
  return (
    n >= t.left && n <= t.left + t.width && r >= t.top && r <= t.top + t.height
  );
}
var Ju, Yu, Xu;
function Zu() {
  return (Zu = e(() => {
    (ai(),
      A(),
      (Ju = (e, t, n, r) => {
        var i = t.find((e) => e && e.index === n);
        if (i) {
          if (e === `horizontal`) return { x: i.coordinate, y: r.relativeY };
          if (e === `vertical`) return { x: r.relativeX, y: i.coordinate };
        }
        return { x: 0, y: 0 };
      }),
      (Yu = (e, t, n, r) => {
        var i = t.find((e) => e && e.index === n);
        if (i) {
          if (e === `centric`) {
            var a = i.coordinate,
              o = r.radius;
            return Uu(
              Uu(Uu({}, r), Qr(r.cx, r.cy, o, a)),
              {},
              { angle: a, radius: o },
            );
          }
          var s = i.coordinate,
            c = r.angle;
          return Uu(
            Uu(Uu({}, r), Qr(r.cx, r.cy, s, c)),
            {},
            { angle: c, radius: s },
          );
        }
        return {
          angle: 0,
          clockWise: !1,
          cx: 0,
          cy: 0,
          endAngle: 0,
          innerRadius: 0,
          outerRadius: 0,
          radius: 0,
          startAngle: 0,
          x: 0,
          y: 0,
        };
      }),
      (Xu = (e, t, n, r, i) => {
        var a = t?.length ?? 0;
        if (a <= 1 || e == null) return 0;
        if (
          r === `angleAxis` &&
          i != null &&
          Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6
        )
          for (var o = 0; o < a; o++) {
            var s = o > 0 ? n[o - 1]?.coordinate : n[a - 1]?.coordinate,
              c = n[o]?.coordinate,
              l = o >= a - 1 ? n[0]?.coordinate : n[o + 1]?.coordinate,
              u = void 0;
            if (s != null && c != null && l != null) {
              if (Ce(c - s) !== Ce(l - c)) {
                var d = [];
                if (Ce(l - c) === Ce(i[1] - i[0])) {
                  u = l;
                  var f = c + i[1] - i[0];
                  ((d[0] = Math.min(f, (f + s) / 2)),
                    (d[1] = Math.max(f, (f + s) / 2)));
                } else {
                  u = s;
                  var p = l + i[1] - i[0];
                  ((d[0] = Math.min(c, (p + c) / 2)),
                    (d[1] = Math.max(c, (p + c) / 2)));
                }
                var m = [Math.min(c, (u + c) / 2), Math.max(c, (u + c) / 2)];
                if ((e > m[0] && e <= m[1]) || (e >= d[0] && e <= d[1]))
                  return n[o]?.index;
              } else {
                var h = Math.min(s, l),
                  g = Math.max(s, l);
                if (e > (h + c) / 2 && e <= (g + c) / 2) return n[o]?.index;
              }
            }
          }
        else if (t)
          for (var _ = 0; _ < a; _++) {
            var v = t[_];
            if (v != null) {
              var y = t[_ + 1],
                b = t[_ - 1];
              if (
                (_ === 0 &&
                  y != null &&
                  e <= (v.coordinate + y.coordinate) / 2) ||
                (_ === a - 1 &&
                  b != null &&
                  e > (v.coordinate + b.coordinate) / 2) ||
                (_ > 0 &&
                  _ < a - 1 &&
                  b != null &&
                  y != null &&
                  e > (v.coordinate + b.coordinate) / 2 &&
                  e <= (v.coordinate + y.coordinate) / 2)
              )
                return v.index;
            }
          }
        return -1;
      }));
  }))();
}
var Qu, $u, ed, td, nd, rd, id, ad, od, sd, cd, ld, ud, dd, fd, pd, md, hd;
function gd() {
  return (gd = e(() => {
    (Ue(),
      (Qu = t(s())),
      L(),
      Oe(),
      fi(),
      Vu(),
      Fc(),
      Qi(),
      R(),
      ae(),
      be(),
      Uc(),
      _l(),
      Sl(),
      wl(),
      El(),
      Ol(),
      Al(),
      Ul(),
      Zu(),
      ai(),
      ($u = () => N(Ji)),
      (ed = (e, t) => t),
      (td = (e, t, n) => n),
      (nd = (e, t, n, r) => r),
      (rd = M(Eu, (e) => (0, Qu.default)(e, (e) => e.coordinate))),
      (id = M([kl, ed, td, nd], gl)),
      (ad = M([id, Zl, ns, gu], xl)),
      (od = (e, t, n) => {
        if (t != null) {
          var r = kl(e);
          return t === `axis`
            ? n === `hover`
              ? r.axisInteraction.hover.dataKey
              : r.axisInteraction.click.dataKey
            : n === `hover`
              ? r.itemInteraction.hover.dataKey
              : r.itemInteraction.click.dataKey;
        }
      }),
      (sd = M([kl, ed, td, nd], Tl)),
      (cd = M([Ee, Se, P, k, Eu, nd, sd], Cl)),
      (ld = M([id, cd], (e, t) => e.coordinate ?? t)),
      (ud = M([Eu, ad], Hc)),
      (dd = M([sd, ad, oi, ns, ud, Dl, ed], Hl)),
      (fd = M([id, ad], (e, t) => ({
        isActive: e.active && t != null,
        activeIndex: t,
      }))),
      (pd = (e, t, n, r, i, a, o) => {
        if (e && n && r && i && qu(e, o)) {
          var s = ke(e, t),
            c = Xu(s, a, i, n, r),
            l = Ju(t, i, c, e);
          return { activeIndex: String(c), activeCoordinate: l };
        }
      }),
      (md = (e, t, n, r, i, a, o) => {
        if (e && r && i && a && n) {
          var s = ii(e, n);
          if (s) {
            var c = ht(s, t),
              l = Xu(c, o, a, r, i),
              u = Yu(t, a, l, s);
            return { activeIndex: String(l), activeCoordinate: u };
          }
        }
      }),
      (hd = (e, t, n, r, i, a, o, s) => {
        if (e && t && r && i && a)
          return t === `horizontal` || t === `vertical`
            ? pd(e, t, r, i, a, o, s)
            : md(e, t, n, r, i, a, o);
      }));
  }))();
}
var _d, vd;
function yd() {
  return (yd = e(() => {
    (Ue(),
      ea(),
      (_d = M(
        (e) => e.zIndex.zIndexMap,
        (e, t) => t,
        (e, t, n) => n,
        (e, t, n) => {
          if (t != null) {
            var r = e[t];
            if (r != null) return n ? r.panoramaElement : r.element;
          }
        },
      )),
      (vd = M(
        (e) => e.zIndex.zIndexMap,
        (e) => {
          var t = Object.keys(e)
            .map((e) => parseInt(e, 10))
            .concat(Object.values($i));
          return Array.from(new Set(t)).sort((e, t) => e - t);
        },
        { memoizeOptions: { resultEqualityCheck: Va } },
      )));
  }))();
}
function bd(e, t) {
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
function xd(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? bd(Object(n), !0).forEach(function (t) {
          Sd(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : bd(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Sd(e, t, n) {
  return (
    (t = Cd(t)) in e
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
function Cd(e) {
  var t = wd(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function wd(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Td(e) {
  return Dd.has(e);
}
var Ed, Dd, Od, kd, Ad, jd, Md, Nd, Pd;
function Fd() {
  return (Fd = e(() => {
    (b(),
      w(),
      ea(),
      (Ed = {
        zIndexMap: Object.values($i).reduce(
          (e, t) =>
            xd(
              xd({}, e),
              {},
              {
                [t]: { element: void 0, panoramaElement: void 0, consumers: 0 },
              },
            ),
          {},
        ),
      }),
      (Dd = new Set(Object.values($i))),
      (Od = m({
        name: `zIndex`,
        initialState: Ed,
        reducers: {
          registerZIndexPortal: {
            reducer: (e, t) => {
              var n = t.payload.zIndex;
              e.zIndexMap[n]
                ? (e.zIndexMap[n].consumers += 1)
                : (e.zIndexMap[n] = {
                    consumers: 1,
                    element: void 0,
                    panoramaElement: void 0,
                  });
            },
            prepare: S(),
          },
          unregisterZIndexPortal: {
            reducer: (e, t) => {
              var n = t.payload.zIndex;
              e.zIndexMap[n] &&
                (--e.zIndexMap[n].consumers,
                e.zIndexMap[n].consumers <= 0 &&
                  !Td(n) &&
                  delete e.zIndexMap[n]);
            },
            prepare: S(),
          },
          registerZIndexPortalElement: {
            reducer: (e, t) => {
              var n = t.payload,
                r = n.zIndex,
                i = n.element,
                a = n.isPanorama;
              e.zIndexMap[r]
                ? a
                  ? (e.zIndexMap[r].panoramaElement = h(i))
                  : (e.zIndexMap[r].element = h(i))
                : (e.zIndexMap[r] = {
                    consumers: 0,
                    element: a ? void 0 : h(i),
                    panoramaElement: a ? h(i) : void 0,
                  });
            },
            prepare: S(),
          },
          unregisterZIndexPortalElement: {
            reducer: (e, t) => {
              var n = t.payload.zIndex;
              e.zIndexMap[n] &&
                (t.payload.isPanorama
                  ? (e.zIndexMap[n].panoramaElement = void 0)
                  : (e.zIndexMap[n].element = void 0));
            },
            prepare: S(),
          },
        },
      })),
      (kd = Od.actions),
      (Ad = kd.registerZIndexPortal),
      (jd = kd.unregisterZIndexPortal),
      (Md = kd.registerZIndexPortalElement),
      (Nd = kd.unregisterZIndexPortalElement),
      (Pd = Od.reducer));
  }))();
}
function Id(e) {
  var t = e.zIndex,
    n = e.children,
    r = st() && t !== void 0 && t !== 0,
    i = O(),
    a = (0, Ld.useRef)(void 0),
    o = (0, Ld.useRef)(new Set()),
    s = I(),
    c = N((e) => _d(e, t, i));
  if (
    ((0, Ld.useLayoutEffect)(() => {
      if (!r) {
        var e = o.current;
        (e.forEach((e) => {
          s(jd({ zIndex: e }));
        }),
          e.clear(),
          (a.current = void 0));
        return;
      }
      if ((o.current.has(t) || (s(Ad({ zIndex: t })), o.current.add(t)), c)) {
        a.current = c;
        var n = o.current;
        n.forEach((e) => {
          e !== t && (s(jd({ zIndex: e })), n.delete(e));
        });
      }
    }, [s, t, r, c]),
    (0, Ld.useLayoutEffect)(() => {
      var e = o.current;
      return () => {
        (e.forEach((e) => {
          s(jd({ zIndex: e }));
        }),
          e.clear());
      };
    }, [s]),
    !r)
  )
    return n;
  var l = c ?? a.current;
  return l ? (0, Rd.createPortal)(n, l) : null;
}
var Ld, Rd;
function zd() {
  return (zd = e(() => {
    ((Ld = o()), (Rd = i()), L(), yd(), Fd(), R(), ft());
  }))();
}
var Bd, Vd, Hd;
function Ud() {
  return (Ud = e(() => {
    ((Bd = o()),
      (Vd = (0, Bd.createContext)(null)),
      (Hd = () => (0, Bd.useContext)(Vd)));
  }))();
}
var Wd, Gd, Kd;
function qd() {
  return (qd = e(() => {
    (u(),
      (Wd = new p()),
      (Gd = `recharts.syncEvent.tooltip`),
      (Kd = `recharts.syncEvent.brush`));
  }))();
}
var Jd, Yd, Xd, Zd;
function Qd() {
  return (Qd = e(() => {
    (b(),
      A(),
      (Jd = (e, t) => {
        if (t && Array.isArray(e)) {
          var n = Number.parseInt(t, 10);
          if (!ce(n)) return e[n];
        }
      }),
      (Yd = m({
        name: `options`,
        initialState: {
          chartName: ``,
          tooltipPayloadSearcher: () => void 0,
          eventEmitter: void 0,
          defaultTooltipEventType: `axis`,
        },
        reducers: {
          createEventEmitter: (e) => {
            e.eventEmitter ??= Symbol(`rechartsEventEmitter`);
          },
        },
      })),
      (Xd = Yd.reducer),
      (Zd = Yd.actions.createEventEmitter));
  }))();
}
function $d(e) {
  return e.tooltip.syncInteraction;
}
var ef, tf, nf, rf, af, of;
function sf() {
  return (sf = e(() => {
    (b(),
      w(),
      (ef = {
        chartData: void 0,
        computedData: void 0,
        dataStartIndex: 0,
        dataEndIndex: 0,
      }),
      (tf = m({
        name: `chartData`,
        initialState: ef,
        reducers: {
          setChartData(e, t) {
            if (((e.chartData = h(t.payload)), t.payload == null)) {
              ((e.dataStartIndex = 0), (e.dataEndIndex = 0));
              return;
            }
            t.payload.length > 0 &&
              e.dataEndIndex !== t.payload.length - 1 &&
              (e.dataEndIndex = t.payload.length - 1);
          },
          setComputedData(e, t) {
            e.computedData = t.payload;
          },
          setDataStartEndIndexes(e, t) {
            var n = t.payload,
              r = n.startIndex,
              i = n.endIndex;
            (r != null && (e.dataStartIndex = r),
              i != null && (e.dataEndIndex = i));
          },
        },
      })),
      (nf = tf.actions),
      (rf = nf.setChartData),
      (af = nf.setDataStartEndIndexes),
      nf.setComputedData,
      (of = tf.reducer));
  }))();
}
function cf(e, t) {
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
function lf(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? cf(Object(n), !0).forEach(function (t) {
          uf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : cf(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function uf(e, t, n) {
  return (
    (t = df(t)) in e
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
function df(e) {
  var t = ff(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function ff(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function pf(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = mf(e, t);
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
function mf(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function hf() {
  var e = N(Yi),
    t = N(Zi),
    n = I(),
    r = N(Xi),
    i = N(Eu),
    a = Be(),
    o = He(),
    s = N((e) => e.rootProps.className);
  (0, yf.useEffect)(() => {
    if (e == null) return De;
    var s = (s, c, l) => {
      if (t !== l && e === s) {
        if (c.payload.active === !1) {
          n(
            al({
              active: !1,
              coordinate: void 0,
              dataKey: void 0,
              index: null,
              label: void 0,
              sourceViewBox: void 0,
              graphicalItemId: void 0,
            }),
          );
          return;
        }
        if (r === `index`) {
          var u;
          if (
            o &&
            c != null &&
            (u = c.payload) != null &&
            u.coordinate &&
            c.payload.sourceViewBox
          ) {
            var d = c.payload.coordinate,
              f = d.x,
              p = d.y,
              m = pf(d, bf),
              h = c.payload.sourceViewBox,
              g = h.x,
              _ = h.y,
              v = h.width,
              y = h.height,
              b = lf(
                lf({}, m),
                {},
                {
                  x: o.x + (v ? (f - g) / v : 0) * o.width,
                  y: o.y + (y ? (p - _) / y : 0) * o.height,
                },
              );
            n(
              lf(
                lf({}, c),
                {},
                { payload: lf(lf({}, c.payload), {}, { coordinate: b }) },
              ),
            );
          } else n(c);
          return;
        }
        if (i != null) {
          var x;
          typeof r == `function`
            ? (x =
                i[
                  r(i, {
                    activeTooltipIndex:
                      c.payload.index == null
                        ? void 0
                        : Number(c.payload.index),
                    isTooltipActive: c.payload.active,
                    activeIndex:
                      c.payload.index == null
                        ? void 0
                        : Number(c.payload.index),
                    activeLabel: c.payload.label,
                    activeDataKey: c.payload.dataKey,
                    activeCoordinate: c.payload.coordinate,
                  })
                ])
            : r === `value` &&
              (x = i.find((e) => String(e.value) === c.payload.label));
          var S = c.payload.coordinate;
          if (S == null || o == null) {
            n(
              al({
                active: !1,
                coordinate: void 0,
                dataKey: void 0,
                index: null,
                label: void 0,
                sourceViewBox: void 0,
                graphicalItemId: void 0,
              }),
            );
            return;
          }
          if (x == null) {
            n(
              al({
                active: !1,
                coordinate: void 0,
                dataKey: void 0,
                index: null,
                label: void 0,
                sourceViewBox: c.payload.sourceViewBox,
                graphicalItemId: void 0,
              }),
            );
            return;
          }
          var C = S.x,
            w = S.y,
            ee = Math.min(C, o.x + o.width),
            T = Math.min(w, o.y + o.height),
            te = {
              x: a === `horizontal` ? x.coordinate : ee,
              y: a === `horizontal` ? T : x.coordinate,
            };
          n(
            al({
              active: c.payload.active,
              coordinate: te,
              dataKey: c.payload.dataKey,
              index: String(x.index),
              label: c.payload.label,
              sourceViewBox: c.payload.sourceViewBox,
              graphicalItemId: c.payload.graphicalItemId,
            }),
          );
        }
      }
    };
    return (
      Wd.on(Gd, s),
      () => {
        Wd.off(Gd, s);
      }
    );
  }, [s, n, t, e, r, i, a, o]);
}
function gf() {
  var e = N(Yi),
    t = N(Zi),
    n = I();
  (0, yf.useEffect)(() => {
    if (e == null) return De;
    var r = (r, i, a) => {
      t !== a && e === r && n(af(i));
    };
    return (
      Wd.on(Kd, r),
      () => {
        Wd.off(Kd, r);
      }
    );
  }, [n, t, e]);
}
function _f() {
  var e = I();
  ((0, yf.useEffect)(() => {
    e(Zd());
  }, [e]),
    hf(),
    gf());
}
function vf(e, t, n, r, i, a) {
  var o = N((n) => od(n, e, t)),
    s = N(Pu),
    c = N(Zi),
    l = N(Yi),
    u = N(Xi),
    d = N($d)?.sourceViewBox != null,
    f = He();
  (0, yf.useEffect)(() => {
    if (!d && l != null && c != null) {
      var e = al({
        active: a,
        coordinate: n,
        dataKey: o,
        index: i,
        label: typeof r == `number` ? String(r) : r,
        sourceViewBox: f,
        graphicalItemId: s,
      });
      Wd.emit(Gd, l, e, c);
    }
  }, [d, n, o, s, i, r, c, l, u, a, f]);
}
var yf, bf;
function xf() {
  return (xf = e(() => {
    ((yf = o()),
      L(),
      Qi(),
      qd(),
      Qd(),
      cl(),
      gd(),
      Vu(),
      R(),
      sf(),
      A(),
      (bf = [`x`, `y`]));
  }))();
}
function Sf(e, t, n) {
  return (
    (t = Cf(t)) in e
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
function Cf(e) {
  var t = wf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function wf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Tf;
function Ef() {
  return (Ef = e(() => {
    Tf = class {
      constructor(e) {
        (Sf(this, `cache`, new Map()), (this.maxSize = e));
      }
      get(e) {
        var t = this.cache.get(e);
        return (
          t !== void 0 && (this.cache.delete(e), this.cache.set(e, t)),
          t
        );
      }
      set(e, t) {
        if (this.cache.has(e)) this.cache.delete(e);
        else if (this.cache.size >= this.maxSize) {
          var n = this.cache.keys().next().value;
          n != null && this.cache.delete(n);
        }
        this.cache.set(e, t);
      }
      clear() {
        this.cache.clear();
      }
      size() {
        return this.cache.size;
      }
    };
  }))();
}
function Df(e, t) {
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
function Of(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Df(Object(n), !0).forEach(function (t) {
          kf(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Df(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function kf(e, t, n) {
  return (
    (t = Af(t)) in e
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
function Af(e) {
  var t = jf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function jf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Mf(e, t) {
  return `${e}|${t.fontSize || ``}|${t.fontFamily || ``}|${t.fontWeight || ``}|${t.fontStyle || ``}|${t.letterSpacing || ``}|${t.textTransform || ``}`;
}
var Nf, Pf, Ff, If, Lf, Rf;
function zf() {
  return (zf = e(() => {
    (on(),
      Ef(),
      (Nf = Of({}, { cacheSize: 2e3, enableCache: !0 })),
      (Pf = new Tf(Nf.cacheSize)),
      (Ff = {
        position: `absolute`,
        top: `-20000px`,
        left: 0,
        padding: 0,
        margin: 0,
        border: `none`,
        whiteSpace: `pre`,
      }),
      (If = `recharts_measurement_span`),
      (Lf = (e, t) => {
        try {
          var n = document.getElementById(If);
          (n ||
            ((n = document.createElement(`span`)),
            n.setAttribute(`id`, If),
            n.setAttribute(`aria-hidden`, `true`),
            document.body.appendChild(n)),
            Object.assign(n.style, Ff, t),
            (n.textContent = `${e}`));
          var r = n.getBoundingClientRect();
          return { width: r.width, height: r.height };
        } catch {
          return { width: 0, height: 0 };
        }
      }),
      (Rf = function (e) {
        var t =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        if (e == null || an.isSsr) return { width: 0, height: 0 };
        if (!Nf.enableCache) return Lf(e, t);
        var n = Mf(e, t),
          r = Pf.get(n);
        if (r) return r;
        var i = Lf(e, t);
        return (Pf.set(n, i), i);
      }));
  }))();
}
function Bf(e, t) {
  return Gf(e) || Wf(e, t) || Hf(e, t) || Vf();
}
function Vf() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Hf(e, t) {
  if (e) {
    if (typeof e == `string`) return Uf(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Uf(e, t)
          : void 0
    );
  }
}
function Uf(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Wf(e, t) {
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
function Gf(e) {
  if (Array.isArray(e)) return e;
}
function Kf(e, t, n) {
  return (
    (t = qf(t)) in e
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
function qf(e) {
  var t = Jf(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Jf(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Yf(e) {
  return cp.includes(e);
}
function Xf(e, t) {
  return e * sp[t];
}
function Zf(e) {
  if (e == null || e.includes(lp)) return lp;
  for (var t = e; t.includes(`*`) || t.includes(`/`); ) {
    var n = Bf(rp.exec(t) ?? [], 4),
      r = n[1],
      i = n[2],
      a = n[3],
      o = up.parse(r ?? ``),
      s = up.parse(a ?? ``),
      c = i === `*` ? o.multiply(s) : o.divide(s);
    if (c.isNaN()) return lp;
    t = t.replace(rp, c.toString());
  }
  for (; t.includes(`+`) || /.-\d+(?:\.\d+)?/.test(t); ) {
    var l = Bf(ip.exec(t) ?? [], 4),
      u = l[1],
      d = l[2],
      f = l[3],
      p = up.parse(u ?? ``),
      m = up.parse(f ?? ``),
      h = d === `+` ? p.add(m) : p.subtract(m);
    if (h.isNaN()) return lp;
    t = t.replace(ip, h.toString());
  }
  return t;
}
function Qf(e) {
  for (var t = e, n; (n = dp.exec(t)) != null; ) {
    var r = Bf(n, 2)[1];
    t = t.replace(dp, Zf(r));
  }
  return t;
}
function $f(e) {
  var t = e.replace(/\s+/g, ``);
  return ((t = Qf(t)), (t = Zf(t)), t);
}
function ep(e) {
  try {
    return $f(e);
  } catch {
    return lp;
  }
}
function tp(e) {
  var t = ep(e.slice(5, -1));
  return t === lp ? `` : t;
}
var np, rp, ip, ap, op, sp, cp, lp, up, dp;
function fp() {
  return (fp = e(() => {
    (A(),
      (rp = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/),
      (ip = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/),
      (ap = /^(px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q)$/),
      (op = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/),
      (sp = {
        cm: 96 / 2.54,
        mm: 96 / 25.4,
        pt: 96 / 72,
        pc: 16,
        in: 96,
        Q: 96 / 101.6,
        px: 1,
      }),
      (cp = [`cm`, `mm`, `pt`, `pc`, `in`, `Q`, `px`]),
      (lp = `NaN`),
      (up = class e {
        static parse(t) {
          var n = Bf(op.exec(t) ?? [], 3),
            r = n[1],
            i = n[2];
          return r == null ? e.NaN : new e(parseFloat(r), i ?? ``);
        }
        constructor(e, t) {
          ((this.num = e),
            (this.unit = t),
            (this.num = e),
            (this.unit = t),
            ce(e) && (this.unit = ``),
            t !== `` && !ap.test(t) && ((this.num = NaN), (this.unit = ``)),
            Yf(t) && ((this.num = Xf(e, t)), (this.unit = `px`)));
        }
        add(t) {
          return this.unit === t.unit
            ? new e(this.num + t.num, this.unit)
            : new e(NaN, ``);
        }
        subtract(t) {
          return this.unit === t.unit
            ? new e(this.num - t.num, this.unit)
            : new e(NaN, ``);
        }
        multiply(t) {
          return this.unit !== `` && t.unit !== `` && this.unit !== t.unit
            ? new e(NaN, ``)
            : new e(this.num * t.num, this.unit || t.unit);
        }
        divide(t) {
          return this.unit !== `` && t.unit !== `` && this.unit !== t.unit
            ? new e(NaN, ``)
            : new e(this.num / t.num, this.unit || t.unit);
        }
        toString() {
          return `${this.num}${this.unit}`;
        }
        isNaN() {
          return ce(this.num);
        }
      }),
      (np = up),
      Kf(up, `NaN`, new np(NaN, ``)),
      (dp = /\(([^()]*)\)/));
  }))();
}
function pp() {
  return (
    (pp = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    pp.apply(null, arguments)
  );
}
function mp(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = hp(e, t);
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
function hp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function gp(e, t) {
  return xp(e) || bp(e, t) || vp(e, t) || _p();
}
function _p() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vp(e, t) {
  if (e) {
    if (typeof e == `string`) return yp(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? yp(e, t)
          : void 0
    );
  }
}
function yp(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function bp(e, t) {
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
function xp(e) {
  if (Array.isArray(e)) return e;
}
function Sp(e) {
  return e === `start` || e === `middle` || e === `end` || e === `inherit`;
}
function Cp(e) {
  return (
    Ye(e) ||
    typeof e == `string` ||
    typeof e == `number` ||
    typeof e == `boolean`
  );
}
var wp, Tp, Ep, Dp, Op, kp, Ap, jp, Mp, Np, Pp, Fp, Ip, Lp, Rp, zp;
function Bp() {
  return (Bp = e(() => {
    ((wp = t(o())),
      (Tp = o()),
      a(),
      A(),
      on(),
      zf(),
      fp(),
      bt(),
      (Ep = [
        `x`,
        `y`,
        `lineHeight`,
        `capHeight`,
        `fill`,
        `scaleToFit`,
        `textAnchor`,
        `verticalAnchor`,
      ]),
      (Dp = [`dx`, `dy`, `angle`, `className`, `breakAll`]),
      (Op = /[ \f\n\r\t\v\u2028\u2029]+/),
      (kp = (e) => {
        var t = e.children,
          n = e.breakAll,
          r = e.style;
        try {
          var i = [];
          return (
            Ye(t) || (i = n ? t.toString().split(``) : t.toString().split(Op)),
            {
              wordsWithComputedWidth: i.map((e) => ({
                word: e,
                width: Rf(e, r).width,
              })),
              spaceWidth: n ? 0 : Rf(`\xA0`, r).width,
            }
          );
        } catch {
          return null;
        }
      }),
      (Ap = (e, t, n, r) =>
        e.reduce((e, i) => {
          var a = i.word,
            o = i.width,
            s = e[e.length - 1];
          if (s && o != null && (t == null || r || s.width + o + n < Number(t)))
            (s.words.push(a), (s.width += o + n));
          else {
            var c = { words: [a], width: o };
            e.push(c);
          }
          return e;
        }, [])),
      (jp = (e) => e.reduce((e, t) => (e.width > t.width ? e : t))),
      (Mp = `…`),
      (Np = (e, t, n, r, i, a, o, s) => {
        var c = kp({ breakAll: n, style: r, children: e.slice(0, t) + Mp });
        if (!c) return [!1, []];
        var l = Ap(c.wordsWithComputedWidth, a, o, s);
        return [l.length > i || jp(l).width > Number(a), l];
      }),
      (Pp = (e, t, n, r, i) => {
        var a = e.maxLines,
          o = e.children,
          s = e.style,
          c = e.breakAll,
          l = F(a),
          u = String(o),
          d = Ap(t, r, n, i);
        if (!l || i || !(d.length > a || jp(d).width > Number(r))) return d;
        for (
          var f = 0, p = u.length - 1, m = 0, h;
          f <= p && m <= u.length - 1;

        ) {
          var g = Math.floor((f + p) / 2),
            _ = gp(Np(u, g - 1, c, s, a, r, n, i), 2),
            v = _[0],
            y = _[1],
            b = gp(Np(u, g, c, s, a, r, n, i), 1)[0];
          if ((!v && !b && (f = g + 1), v && b && (p = g - 1), !v && b)) {
            h = y;
            break;
          }
          m++;
        }
        return h || d;
      }),
      (Fp = (e) => [
        { words: Ye(e) ? [] : e.toString().split(Op), width: void 0 },
      ]),
      (Ip = (e) => {
        var t = e.width,
          n = e.scaleToFit,
          r = e.children,
          i = e.style,
          a = e.breakAll,
          o = e.maxLines;
        if ((t || n) && !an.isSsr) {
          var s,
            c,
            l = kp({ breakAll: a, children: r, style: i });
          if (l) {
            var u = l.wordsWithComputedWidth,
              d = l.spaceWidth;
            ((s = u), (c = d));
          } else return Fp(r);
          return Pp(
            { breakAll: a, children: r, maxLines: o, style: i },
            s,
            c,
            t,
            !!n,
          );
        }
        return Fp(r);
      }),
      (Lp = `#808080`),
      (Rp = {
        angle: 0,
        breakAll: !1,
        capHeight: `0.71em`,
        fill: Lp,
        lineHeight: `1em`,
        scaleToFit: !1,
        textAnchor: `start`,
        verticalAnchor: `end`,
        x: 0,
        y: 0,
      }),
      (zp = (0, Tp.forwardRef)((e, t) => {
        var n = Wt(e, Rp),
          i = n.x,
          a = n.y,
          o = n.lineHeight,
          s = n.capHeight,
          c = n.fill,
          l = n.scaleToFit,
          u = n.textAnchor,
          d = n.verticalAnchor,
          f = mp(n, Ep),
          p = (0, Tp.useMemo)(
            () =>
              Ip({
                breakAll: f.breakAll,
                children: f.children,
                maxLines: f.maxLines,
                scaleToFit: l,
                style: f.style,
                width: f.width,
              }),
            [f.breakAll, f.children, f.maxLines, l, f.style, f.width],
          ),
          m = f.dx,
          h = f.dy,
          g = f.angle,
          _ = f.className,
          v = f.breakAll,
          y = mp(f, Dp);
        if (!D(i) || !D(a) || p.length === 0) return null;
        var b = Number(i) + (F(m) ? m : 0),
          x = Number(a) + (F(h) ? h : 0);
        if (!z(b) || !z(x)) return null;
        var S;
        switch (d) {
          case `start`:
            S = tp(`calc(${s})`);
            break;
          case `middle`:
            S = tp(`calc(${(p.length - 1) / 2} * -${o} + (${s} / 2))`);
            break;
          default:
            S = tp(`calc(${p.length - 1} * -${o})`);
        }
        var C = [],
          w = p[0];
        if (l && w != null) {
          var ee = w.width,
            T = f.width;
          C.push(`scale(${F(T) && F(ee) ? T / ee : 1})`);
        }
        return (
          g && C.push(`rotate(${g}, ${b}, ${x})`),
          C.length && (y.transform = C.join(` `)),
          wp.createElement(
            `text`,
            pp({}, _t(y), {
              ref: t,
              x: b,
              y: x,
              className: r(`recharts-text`, _),
              textAnchor: u,
              fill: c.includes(`url`) ? Lp : c,
            }),
            p.map((e, t) => {
              var n = e.words.join(v ? `` : ` `);
              return wp.createElement(
                `tspan`,
                { x: b, dy: t === 0 ? S : o, key: `${n}-${t}` },
                n,
              );
            }),
          )
        );
      })),
      (zp.displayName = `Text`));
  }))();
}
function Vp(e, t) {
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
function Hp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Vp(Object(n), !0).forEach(function (t) {
          Up(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Vp(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Up(e, t, n) {
  return (
    (t = Wp(t)) in e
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
function Wp(e) {
  var t = Gp(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Gp(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Kp;
function qp() {
  return (qp = e(() => {
    (A(),
      R(),
      (Kp = (e) => {
        var t = e.viewBox,
          n = e.position,
          r = e.offset,
          i = r === void 0 ? 0 : r,
          a = e.parentViewBox,
          o = e.clamp,
          s = $e(t),
          c = s.x,
          l = s.y,
          u = s.height,
          d = s.upperWidth,
          f = s.lowerWidth,
          p = c,
          m = c + (d - f) / 2,
          h = (p + m) / 2,
          g = (d + f) / 2,
          _ = p + d / 2,
          v = u >= 0 ? 1 : -1,
          y = v * i,
          b = v > 0 ? `end` : `start`,
          x = v > 0 ? `start` : `end`,
          S = d >= 0 ? 1 : -1,
          C = S * i,
          w = S > 0 ? `end` : `start`,
          ee = S > 0 ? `start` : `end`,
          T = a;
        if (n === `top`) {
          var te = {
            x: p + d / 2,
            y: l - y,
            horizontalAnchor: `middle`,
            verticalAnchor: b,
          };
          return (
            o && T && ((te.height = Math.max(l - T.y, 0)), (te.width = d)),
            te
          );
        }
        if (n === `bottom`) {
          var ne = {
            x: m + f / 2,
            y: l + u + y,
            horizontalAnchor: `middle`,
            verticalAnchor: x,
          };
          return (
            o &&
              T &&
              ((ne.height = Math.max(T.y + T.height - (l + u), 0)),
              (ne.width = f)),
            ne
          );
        }
        if (n === `left`) {
          var E = {
            x: h - C,
            y: l + u / 2,
            horizontalAnchor: w,
            verticalAnchor: `middle`,
          };
          return (
            o && T && ((E.width = Math.max(E.x - T.x, 0)), (E.height = u)),
            E
          );
        }
        if (n === `right`) {
          var re = {
            x: h + g + C,
            y: l + u / 2,
            horizontalAnchor: ee,
            verticalAnchor: `middle`,
          };
          return (
            o &&
              T &&
              ((re.width = Math.max(T.x + T.width - re.x, 0)), (re.height = u)),
            re
          );
        }
        var D = o && T ? { width: g, height: u } : {};
        return n === `insideLeft`
          ? Hp(
              {
                x: h + C,
                y: l + u / 2,
                horizontalAnchor: ee,
                verticalAnchor: `middle`,
              },
              D,
            )
          : n === `insideRight`
            ? Hp(
                {
                  x: h + g - C,
                  y: l + u / 2,
                  horizontalAnchor: w,
                  verticalAnchor: `middle`,
                },
                D,
              )
            : n === `insideTop`
              ? Hp(
                  {
                    x: p + d / 2,
                    y: l + y,
                    horizontalAnchor: `middle`,
                    verticalAnchor: x,
                  },
                  D,
                )
              : n === `insideBottom`
                ? Hp(
                    {
                      x: m + f / 2,
                      y: l + u - y,
                      horizontalAnchor: `middle`,
                      verticalAnchor: b,
                    },
                    D,
                  )
                : n === `insideTopLeft`
                  ? Hp(
                      {
                        x: p + C,
                        y: l + y,
                        horizontalAnchor: ee,
                        verticalAnchor: x,
                      },
                      D,
                    )
                  : n === `insideTopRight`
                    ? Hp(
                        {
                          x: p + d - C,
                          y: l + y,
                          horizontalAnchor: w,
                          verticalAnchor: x,
                        },
                        D,
                      )
                    : n === `insideBottomLeft`
                      ? Hp(
                          {
                            x: m + C,
                            y: l + u - y,
                            horizontalAnchor: ee,
                            verticalAnchor: b,
                          },
                          D,
                        )
                      : n === `insideBottomRight`
                        ? Hp(
                            {
                              x: m + f - C,
                              y: l + u - y,
                              horizontalAnchor: w,
                              verticalAnchor: b,
                            },
                            D,
                          )
                        : n &&
                            typeof n == `object` &&
                            (F(n.x) || xe(n.x)) &&
                            (F(n.y) || xe(n.y))
                          ? Hp(
                              {
                                x: c + oe(n.x, g),
                                y: l + oe(n.y, u),
                                horizontalAnchor: `end`,
                                verticalAnchor: `end`,
                              },
                              D,
                            )
                          : Hp(
                              {
                                x: _,
                                y: l + u / 2,
                                horizontalAnchor: `middle`,
                                verticalAnchor: `middle`,
                              },
                              D,
                            );
      }));
  }))();
}
function Jp(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Yp(e, t);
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
function Yp(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Xp(e, t) {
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
function Zp(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Xp(Object(n), !0).forEach(function (t) {
          Qp(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Xp(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Qp(e, t, n) {
  return (
    (t = $p(t)) in e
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
function $p(e) {
  var t = em(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function em(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function tm() {
  return (
    (tm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    tm.apply(null, arguments)
  );
}
function nm(e) {
  if (!vm(e)) return e;
  var t = e.cx,
    n = e.cy,
    r = e.outerRadius,
    i = r * 2;
  return {
    x: t - r,
    y: n - r,
    width: i,
    upperWidth: i,
    lowerWidth: i,
    height: i,
  };
}
function rm(e) {
  var t = Wt(e, ym),
    n = t.viewBox,
    i = t.parentViewBox,
    a = t.position,
    o = t.value,
    s = t.children,
    c = t.content,
    l = t.className,
    u = l === void 0 ? `` : l,
    d = t.textBreakAll,
    f = t.labelRef,
    p = fm(),
    m = um(),
    h = n == null ? (a === `center` ? m : (p ?? m)) : vm(n) ? n : $e(n),
    g,
    _,
    v = nm(h);
  if (
    !h ||
    (Ye(o) && Ye(s) && !(0, am.isValidElement)(c) && typeof c != `function`)
  )
    return null;
  var y = Zp(Zp({}, t), {}, { viewBox: h });
  if ((0, am.isValidElement)(c)) {
    y.labelRef;
    var b = Jp(y, om);
    return (0, am.cloneElement)(c, b);
  }
  if (typeof c == `function`) {
    y.content;
    var x = Jp(y, sm);
    if (((g = (0, am.createElement)(c, x)), (0, am.isValidElement)(g)))
      return g;
  } else g = pm(t);
  var S = _t(t);
  if (vm(h)) {
    if (a === `insideStart` || a === `insideEnd` || a === `end`)
      return gm(t, a, g, S, h);
    _ = _m(h, t.offset, t.position);
  } else {
    if (!v) return null;
    var C = Kp({
      viewBox: v,
      position: a,
      offset: t.offset,
      parentViewBox: vm(i) ? void 0 : i,
      clamp: !0,
    });
    _ = Zp(
      Zp(
        {
          x: C.x,
          y: C.y,
          textAnchor: C.horizontalAnchor,
          verticalAnchor: C.verticalAnchor,
        },
        C.width === void 0 ? {} : { width: C.width },
      ),
      C.height === void 0 ? {} : { height: C.height },
    );
  }
  return J.createElement(
    Id,
    { zIndex: t.zIndex },
    J.createElement(
      zp,
      tm({ ref: f, className: r(`recharts-label`, u) }, S, _, {
        textAnchor: Sp(S.textAnchor) ? S.textAnchor : _.textAnchor,
        breakAll: d,
      }),
      g,
    ),
  );
}
function im(e) {
  var t = e.label,
    n = e.labelRef;
  return bm(t, um(), n) || null;
}
var J, am, om, sm, cm, lm, um, dm, fm, pm, mm, hm, gm, _m, vm, ym, bm;
function xm() {
  return (xm = e(() => {
    ((J = t(o())),
      (am = o()),
      a(),
      Bp(),
      A(),
      ai(),
      R(),
      L(),
      Oa(),
      bt(),
      zd(),
      ea(),
      qp(),
      (om = [`labelRef`]),
      (sm = [`content`]),
      (cm = (0, am.createContext)(null)),
      (lm = (e) => {
        var t = e.x,
          n = e.y,
          r = e.upperWidth,
          i = e.lowerWidth,
          a = e.width,
          o = e.height,
          s = e.children,
          c = (0, am.useMemo)(
            () => ({
              x: t,
              y: n,
              upperWidth: r,
              lowerWidth: i,
              width: a,
              height: o,
            }),
            [t, n, r, i, a, o],
          );
        return J.createElement(cm.Provider, { value: c }, s);
      }),
      (um = () => {
        var e = (0, am.useContext)(cm),
          t = He();
        return e || (t ? $e(t) : void 0);
      }),
      (dm = (0, am.createContext)(null)),
      (fm = () => {
        var e = (0, am.useContext)(dm),
          t = N(Da);
        return e || t;
      }),
      (pm = (e) => {
        var t = e.value,
          n = e.formatter,
          r = Ye(e.children) ? t : e.children;
        return typeof n == `function` ? n(r) : r;
      }),
      (mm = (e) => e != null && typeof e == `function`),
      (hm = (e, t) => Ce(t - e) * Math.min(Math.abs(t - e), 360)),
      (gm = (e, t, n, i, a) => {
        var o = e.offset,
          s = e.className,
          c = a.cx,
          l = a.cy,
          u = a.innerRadius,
          d = a.outerRadius,
          f = a.startAngle,
          p = a.endAngle,
          m = a.clockWise,
          h = (u + d) / 2,
          g = hm(f, p),
          _ = g >= 0 ? 1 : -1,
          v,
          y;
        switch (t) {
          case `insideStart`:
            ((v = f + _ * o), (y = m));
            break;
          case `insideEnd`:
            ((v = p - _ * o), (y = !m));
            break;
          case `end`:
            ((v = p + _ * o), (y = m));
            break;
          default:
            throw Error(`Unsupported position ${t}`);
        }
        y = g <= 0 ? y : !y;
        var b = Qr(c, l, h, v),
          x = Qr(c, l, h, v + (y ? 1 : -1) * 359),
          S = `M${b.x},${b.y}
    A${h},${h},0,1,${+!y},
    ${x.x},${x.y}`,
          C = Ye(e.id) ? de(`recharts-radial-line-`) : e.id;
        return J.createElement(
          `text`,
          tm({}, i, {
            dominantBaseline: `central`,
            className: r(`recharts-radial-bar-label`, s),
          }),
          J.createElement(
            `defs`,
            null,
            J.createElement(`path`, { id: C, d: S }),
          ),
          J.createElement(`textPath`, { xlinkHref: `#${C}` }, n),
        );
      }),
      (_m = (e, t, n) => {
        var r = e.cx,
          i = e.cy,
          a = e.innerRadius,
          o = e.outerRadius,
          s = (e.startAngle + e.endAngle) / 2;
        if (n === `outside`) {
          var c = Qr(r, i, o + t, s),
            l = c.x;
          return {
            x: l,
            y: c.y,
            textAnchor: l >= r ? `start` : `end`,
            verticalAnchor: `middle`,
          };
        }
        if (n === `center`)
          return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `middle` };
        if (n === `centerTop`)
          return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `start` };
        if (n === `centerBottom`)
          return { x: r, y: i, textAnchor: `middle`, verticalAnchor: `end` };
        var u = (a + o) / 2,
          d = Qr(r, i, u, s);
        return {
          x: d.x,
          y: d.y,
          textAnchor: `middle`,
          verticalAnchor: `middle`,
        };
      }),
      (vm = (e) => e != null && `cx` in e && F(e.cx)),
      (ym = {
        angle: 0,
        offset: 5,
        zIndex: $i.label,
        position: `middle`,
        textBreakAll: !1,
      }),
      (rm.displayName = `Label`),
      (bm = (e, t, n) => {
        if (!e) return null;
        var r = { viewBox: t, labelRef: n };
        return e === !0
          ? J.createElement(rm, tm({ key: `label-implicit` }, r))
          : D(e)
            ? J.createElement(rm, tm({ key: `label-implicit`, value: e }, r))
            : (0, am.isValidElement)(e)
              ? e.type === rm
                ? (0, am.cloneElement)(e, Zp({ key: `label-implicit` }, r))
                : J.createElement(
                    rm,
                    tm({ key: `label-implicit`, content: e }, r),
                  )
              : mm(e)
                ? J.createElement(
                    rm,
                    tm({ key: `label-implicit`, content: e }, r),
                  )
                : e && typeof e == `object`
                  ? J.createElement(rm, tm({}, e, { key: `label-implicit` }, r))
                  : null;
      }));
  }))();
}
function Sm() {
  return (
    (Sm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Sm.apply(null, arguments)
  );
}
function Cm(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = wm(e, t);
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
function wm(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Tm() {
  return (0, Am.useContext)(Pm);
}
function Em() {
  return (0, Am.useContext)(Im);
}
function Dm(e) {
  var t = e.valueAccessor,
    n = t === void 0 ? Nm : t,
    r = Cm(e, jm),
    i = r.dataKey;
  r.clockWise;
  var a = r.id,
    o = r.textBreakAll,
    s = r.zIndex,
    c = Cm(r, Mm),
    l = Tm(),
    u = Em(),
    d = l || u;
  return !d || !d.length
    ? null
    : km.createElement(
        Id,
        { zIndex: s ?? $i.label },
        km.createElement(
          Pt,
          { className: `recharts-label-list` },
          d.map((e, t) => {
            var s = Ye(i) ? n(e, t) : j(e.payload, i),
              l = Ye(a) ? {} : { id: `${a}-${t}` };
            return km.createElement(
              rm,
              Sm({ key: `label-${t}` }, _t(e), c, l, {
                fill: r.fill ?? e.fill,
                parentViewBox: e.parentViewBox,
                value: s,
                textBreakAll: o,
                viewBox: e.viewBox,
                index: t,
                zIndex: 0,
              }),
            );
          }),
        ),
      );
}
function Om(e) {
  var t = e.label;
  return t
    ? t === !0
      ? km.createElement(Dm, { key: `labelList-implicit` })
      : km.isValidElement(t) || mm(t)
        ? km.createElement(Dm, { key: `labelList-implicit`, content: t })
        : typeof t == `object`
          ? km.createElement(
              Dm,
              Sm({ key: `labelList-implicit` }, t, { type: String(t.type) }),
            )
          : null
    : null;
}
var km, Am, jm, Mm, Nm, Pm, Fm, Im;
function Lm() {
  return (Lm = e(() => {
    ((km = t(o())),
      (Am = o()),
      xm(),
      Ft(),
      Oe(),
      A(),
      bt(),
      zd(),
      ea(),
      Bp(),
      (jm = [`valueAccessor`]),
      (Mm = [`dataKey`, `clockWise`, `id`, `textBreakAll`, `zIndex`]),
      (Nm = (e) => {
        var t = Array.isArray(e.value) ? e.value[e.value.length - 1] : e.value;
        if (Cp(t)) return t;
      }),
      (Pm = (0, Am.createContext)(void 0)),
      (Fm = Pm.Provider),
      (Im = (0, Am.createContext)(void 0)),
      Im.Provider,
      (Dm.displayName = `LabelList`));
  }))();
}
var Rm, zm, Bm;
function Vm() {
  return (Vm = e(() => {
    (b(),
      w(),
      (Rm = m({
        name: `polarAxis`,
        initialState: { radiusAxis: {}, angleAxis: {} },
        reducers: {
          addRadiusAxis(e, t) {
            e.radiusAxis[t.payload.id] = h(t.payload);
          },
          removeRadiusAxis(e, t) {
            delete e.radiusAxis[t.payload.id];
          },
          addAngleAxis(e, t) {
            e.angleAxis[t.payload.id] = h(t.payload);
          },
          removeAngleAxis(e, t) {
            delete e.angleAxis[t.payload.id];
          },
        },
      })),
      (zm = Rm.actions),
      zm.addRadiusAxis,
      zm.removeRadiusAxis,
      zm.addAngleAxis,
      zm.removeAngleAxis,
      (Bm = Rm.reducer));
  }))();
}
function Hm(e) {
  return e &&
    typeof e == `object` &&
    `className` in e &&
    typeof e.className == `string`
    ? e.className
    : ``;
}
function Um(e, t) {
  var n = [],
    r = [];
  return (
    (r = Array.isArray(t) ? t.map((e) => qm(e)) : [qm(t)]),
    Xm(e).forEach((e) => {
      var t =
        (0, Wm.default)(e, `type.displayName`) ||
        (0, Wm.default)(e, `type.name`);
      t && r.indexOf(t) !== -1 && n.push(e);
    }),
    n
  );
}
var Wm, Gm, Km, qm, Jm, Ym, Xm, Zm;
function Qm() {
  return (Qm = e(() => {
    ((Wm = t(n())),
      (Gm = o()),
      (Km = ee()),
      A(),
      (qm = (e) =>
        typeof e == `string`
          ? e
          : e
            ? e.displayName || e.name || `Component`
            : ``),
      (Jm = null),
      (Ym = null),
      (Xm = (e) => {
        if (e === Jm && Array.isArray(Ym)) return Ym;
        var t = [];
        return (
          Gm.Children.forEach(e, (e) => {
            Ye(e) ||
              ((0, Km.isFragment)(e)
                ? (t = t.concat(Xm(e.props.children)))
                : t.push(e));
          }),
          (Ym = t),
          (Jm = e),
          t
        );
      }),
      (Zm = (e) =>
        e && typeof e == `object` && `clipDot` in e ? !!e.clipDot : !0));
  }))();
}
function $m(e, t) {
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
function eh(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? $m(Object(n), !0).forEach(function (t) {
          th(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : $m(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function th(e, t, n) {
  return (
    (t = nh(t)) in e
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
function nh(e) {
  var t = rh(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function rh(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ih(e, t) {
  return eh(eh({}, t), e);
}
function ah(e) {
  return (0, dh.isValidElement)(e) ? e.props : e;
}
function oh(e, t) {
  return (0, dh.cloneElement)(e, ih(ah(e), t));
}
function sh(e) {
  if (`index` in e) {
    var t = e.index;
    return typeof t == `number` || typeof t == `string` ? t : void 0;
  }
}
function ch(e) {
  return `isActive` in e && e.isActive === !0;
}
function lh(e) {
  var t = e.option,
    n = e.DefaultShape,
    r = e.shapeProps,
    i = e.activeClassName,
    a = i === void 0 ? `recharts-active-shape` : i,
    o = e.inActiveClassName,
    s = o === void 0 ? `recharts-shape` : o,
    c = sh(r),
    l = (0, dh.isValidElement)(t)
      ? oh(t, r)
      : t === n
        ? uh.createElement(n, r)
        : typeof t == `function`
          ? t(r, c)
          : typeof t == `object`
            ? uh.createElement(n, ih(t, r))
            : uh.createElement(n, r);
  return ch(r)
    ? uh.createElement(Pt, { className: a }, l)
    : uh.createElement(Pt, { className: s }, l);
}
var uh, dh;
function fh() {
  return (fh = e(() => {
    ((uh = t(o())), (dh = o()), Ft());
  }))();
}
function ph(e) {
  var t = e.tooltipEntrySettings,
    n = I(),
    r = O(),
    i = (0, mh.useRef)(null);
  return (
    (0, mh.useLayoutEffect)(() => {
      r ||
        (i.current === null
          ? n(Yc(t))
          : i.current !== t && n(Xc({ prev: i.current, next: t })),
        (i.current = t));
    }, [t, n, r]),
    (0, mh.useLayoutEffect)(
      () => () => {
        i.current &&= (n(Zc(i.current)), null);
      },
      [n],
    ),
    null
  );
}
var mh;
function hh() {
  return (hh = e(() => {
    ((mh = o()), L(), cl(), ft());
  }))();
}
function gh(e) {
  var t = e.legendPayload,
    n = I(),
    r = O(),
    i = (0, _h.useRef)(null);
  return (
    (0, _h.useLayoutEffect)(() => {
      r ||
        (i.current === null
          ? n(Jt(t))
          : i.current !== t && n(Yt({ prev: i.current, next: t })),
        (i.current = t));
    }, [n, r, t]),
    (0, _h.useLayoutEffect)(
      () => () => {
        i.current &&= (n(Xt(i.current)), null);
      },
      [n],
    ),
    null
  );
}
var _h;
function vh() {
  return (vh = e(() => {
    ((_h = o()), ft(), L(), Qt());
  }))();
}
function yh(e, t) {
  return wh(e) || Ch(e, t) || xh(e, t) || bh();
}
function bh() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xh(e, t) {
  if (e) {
    if (typeof e == `string`) return Sh(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Sh(e, t)
          : void 0
    );
  }
}
function Sh(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Ch(e, t) {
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
function wh(e) {
  if (Array.isArray(e)) return e;
}
function Th(e) {
  return (t) => {
    if (t.payload == null || typeof t.payload != `object`) return null;
    var n = j(t.payload, e);
    return n == null
      ? null
      : typeof n == `string` || typeof n == `number`
        ? n
        : JSON.stringify(n);
  };
}
function Eh(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [],
    r = [];
  for (var i of n) r.push({ status: `removed`, prev: i });
  for (var a = 0; a < t.length; a++) {
    var o = e[a],
      s = t[a];
    o == null
      ? r.push({ status: `added`, next: s })
      : r.push({ status: `matched`, prev: o, next: s });
  }
  return r;
}
function Dh(e, t) {
  var n = e.length / t.length;
  return Eh(
    t.map((t, r) => e[Math.floor(r * n)]),
    t,
  );
}
function Oh(e, t) {
  return Eh(
    t.map((t, n) => e[n]),
    t,
  );
}
function kh(e, t) {
  for (var n = new Map(), r = 0; r < e.length; r++) {
    var i = e[r];
    if (i != null) {
      var a = t(i, r);
      a != null && !n.has(a) && n.set(a, i);
    }
  }
  return n;
}
function Ah(e, t, n) {
  var r = kh(e, n),
    i = new Set(),
    a = t.map((e, t) => {
      var a = n(e, t);
      if (a != null) {
        var o = r.get(a);
        if (o !== void 0) return (i.add(a), o);
      }
    }),
    o = [];
  for (var s of r) {
    var c = yh(s, 2),
      l = c[0],
      u = c[1];
    i.has(l) || o.push(u);
  }
  return Eh(a, t, o);
}
function jh(e, t, n) {
  return t == null
    ? null
    : e == null
      ? t.map((e) => ({ status: `added`, next: e }))
      : n === `index`
        ? Dh(e, t)
        : n === `append`
          ? Oh(e, t)
          : Ah(e, t, n);
}
var Mh, Nh;
function Ph() {
  return (Ph = e(() => {
    (Oe(), (Mh = `index`), (Nh = `append`));
  }))();
}
function Fh(e, t) {
  var n = (0, Ih.useRef)(e),
    r = (0, Ih.useRef)(t.current),
    i = (0, Ih.useRef)(!0);
  n.current !== e &&
    ((n.current = e), (r.current = t.current), (i.current = !1));
  var a = (0, Ih.useCallback)(
    function (e, n) {
      var a =
        arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (n === 0) {
        i.current = !0;
        return;
      }
      (n === 1 && (r.current = e), n > 0 && i.current && a && (t.current = e));
    },
    [t],
  );
  return { startValue: r.current, syncStepValue: a };
}
var Ih;
function Lh() {
  return (Lh = e(() => {
    Ih = o();
  }))();
}
function Rh(e, t) {
  return Uh(e) || Hh(e, t) || Bh(e, t) || zh();
}
function zh() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bh(e, t) {
  if (e) {
    if (typeof e == `string`) return Vh(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Vh(e, t)
          : void 0
    );
  }
}
function Vh(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Hh(e, t) {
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
function Uh(e) {
  if (Array.isArray(e)) return e;
}
function Wh(e, t) {
  var n = Rh((0, qh.useState)(!1), 2),
    r = n[0],
    i = n[1];
  return {
    isAnimating: r,
    handleAnimationStart: (0, qh.useCallback)(() => {
      (typeof e == `function` && e(), i(!0));
    }, [e]),
    handleAnimationEnd: (0, qh.useCallback)(() => {
      (typeof t == `function` && t(), i(!1));
    }, [t]),
  };
}
function Gh(e) {
  var t = e.animationInput,
    n = e.animationIdPrefix,
    r = e.items,
    i = e.previousItemsRef,
    a = e.isAnimationActive,
    o = e.animationBegin,
    s = e.animationDuration,
    c = e.animationEasing,
    l = e.onAnimationStart,
    u = e.onAnimationEnd,
    d = e.animationInterpolateFn,
    f = e.animationMatchBy,
    p = e.shouldUpdatePreviousRef,
    m = e.children,
    h = e.layout,
    g = or(t, n),
    _ = Fh(g, i),
    v = _.startValue ?? null,
    y = jh(v, r, f ?? Mh);
  return Kh.createElement(
    er,
    {
      animationId: g,
      begin: o,
      duration: s,
      isActive: a,
      easing: c,
      onAnimationEnd: u,
      onAnimationStart: l,
      key: g,
    },
    (e) => {
      var t = v == null,
        n = r == null ? r : d(y, e, h),
        i = p ? p(e) : e > 0;
      return (_.syncStepValue(n, e, i), n == null ? null : m(n, e, t));
    },
  );
}
var Kh, qh;
function Jh() {
  return (Jh = e(() => {
    ((Kh = t(o())), (qh = o()), ar(), cr(), Ph(), Lh());
  }))();
}
function Yh(e, t) {
  return eg(e) || $h(e, t) || Zh(e, t) || Xh();
}
function Xh() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Zh(e, t) {
  if (e) {
    if (typeof e == `string`) return Qh(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Qh(e, t)
          : void 0
    );
  }
}
function Qh(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function $h(e, t) {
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
function eg(e) {
  if (Array.isArray(e)) return e;
}
var tg, ng, rg;
function ig() {
  return (ig = e(() => {
    ((tg = t(o())),
      A(),
      (ng = () =>
        Yh(
          tg.useState(() => de(`uid-`)),
          1,
        )[0]),
      (rg = tg.useId ?? ng));
  }))();
}
function ag(e, t) {
  var n = rg();
  return t || (e ? `${e}-${n}` : n);
}
function og() {
  return (og = e(() => {
    ig();
  }))();
}
var sg, cg, lg, ug;
function dg() {
  return (dg = e(() => {
    ((sg = t(o())),
      (cg = o()),
      og(),
      (lg = (0, cg.createContext)(void 0)),
      (ug = (e) => {
        var t = e.id,
          n = e.type,
          r = e.children,
          i = ag(`recharts-${n}`, t);
        return sg.createElement(lg.Provider, { value: i }, r(i));
      }));
  }))();
}
var fg, pg, mg, hg, gg, _g;
function vg() {
  return (vg = e(() => {
    (b(),
      w(),
      (fg = m({
        name: `graphicalItems`,
        initialState: { cartesianItems: [], polarItems: [] },
        reducers: {
          addCartesianGraphicalItem: {
            reducer(e, t) {
              e.cartesianItems.push(h(t.payload));
            },
            prepare: S(),
          },
          replaceCartesianGraphicalItem: {
            reducer(e, t) {
              var n = t.payload,
                r = n.prev,
                i = n.next,
                a = v(e).cartesianItems.indexOf(h(r));
              a > -1 && (e.cartesianItems[a] = h(i));
            },
            prepare: S(),
          },
          removeCartesianGraphicalItem: {
            reducer(e, t) {
              var n = v(e).cartesianItems.indexOf(h(t.payload));
              n > -1 && e.cartesianItems.splice(n, 1);
            },
            prepare: S(),
          },
          addPolarGraphicalItem: {
            reducer(e, t) {
              e.polarItems.push(h(t.payload));
            },
            prepare: S(),
          },
          removePolarGraphicalItem: {
            reducer(e, t) {
              var n = v(e).polarItems.indexOf(h(t.payload));
              n > -1 && e.polarItems.splice(n, 1);
            },
            prepare: S(),
          },
          replacePolarGraphicalItem: {
            reducer(e, t) {
              var n = t.payload,
                r = n.prev,
                i = n.next,
                a = v(e).polarItems.indexOf(h(r));
              a > -1 && (e.polarItems[a] = h(i));
            },
            prepare: S(),
          },
        },
      })),
      (pg = fg.actions),
      (mg = pg.addCartesianGraphicalItem),
      (hg = pg.replaceCartesianGraphicalItem),
      (gg = pg.removeCartesianGraphicalItem),
      pg.addPolarGraphicalItem,
      pg.removePolarGraphicalItem,
      pg.replacePolarGraphicalItem,
      (_g = fg.reducer));
  }))();
}
var yg, bg, xg;
function Sg() {
  return (Sg = e(() => {
    ((yg = o()),
      L(),
      vg(),
      (bg = (e) => {
        var t = I(),
          n = (0, yg.useRef)(null);
        return (
          (0, yg.useLayoutEffect)(() => {
            (n.current === null
              ? t(mg(e))
              : n.current !== e && t(hg({ prev: n.current, next: e })),
              (n.current = e));
          }, [t, e]),
          (0, yg.useLayoutEffect)(
            () => () => {
              n.current &&= (t(gg(n.current)), null);
            },
            [t],
          ),
          null
        );
      }),
      (xg = (0, yg.memo)(bg)));
  }))();
}
function Cg(e, t) {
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
function wg(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Cg(Object(n), !0).forEach(function (t) {
          Tg(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Cg(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Tg(e, t, n) {
  return (
    (t = Eg(t)) in e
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
function Eg(e) {
  var t = Dg(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Dg(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var Og, kg, Ag, jg, Mg, Ng, Pg, Fg, Ig, Lg;
function Rg() {
  return (Rg = e(() => {
    (b(),
      w(),
      (Og = m({
        name: `cartesianAxis`,
        initialState: { xAxis: {}, yAxis: {}, zAxis: {} },
        reducers: {
          addXAxis: {
            reducer(e, t) {
              e.xAxis[t.payload.id] = h(t.payload);
            },
            prepare: S(),
          },
          replaceXAxis: {
            reducer(e, t) {
              var n = t.payload,
                r = n.prev,
                i = n.next;
              e.xAxis[r.id] !== void 0 &&
                (r.id !== i.id && delete e.xAxis[r.id], (e.xAxis[i.id] = h(i)));
            },
            prepare: S(),
          },
          removeXAxis: {
            reducer(e, t) {
              delete e.xAxis[t.payload.id];
            },
            prepare: S(),
          },
          addYAxis: {
            reducer(e, t) {
              e.yAxis[t.payload.id] = h(t.payload);
            },
            prepare: S(),
          },
          replaceYAxis: {
            reducer(e, t) {
              var n = t.payload,
                r = n.prev,
                i = n.next;
              e.yAxis[r.id] !== void 0 &&
                (r.id !== i.id && delete e.yAxis[r.id], (e.yAxis[i.id] = h(i)));
            },
            prepare: S(),
          },
          removeYAxis: {
            reducer(e, t) {
              delete e.yAxis[t.payload.id];
            },
            prepare: S(),
          },
          addZAxis: {
            reducer(e, t) {
              e.zAxis[t.payload.id] = h(t.payload);
            },
            prepare: S(),
          },
          replaceZAxis: {
            reducer(e, t) {
              var n = t.payload,
                r = n.prev,
                i = n.next;
              e.zAxis[r.id] !== void 0 &&
                (r.id !== i.id && delete e.zAxis[r.id], (e.zAxis[i.id] = h(i)));
            },
            prepare: S(),
          },
          removeZAxis: {
            reducer(e, t) {
              delete e.zAxis[t.payload.id];
            },
            prepare: S(),
          },
          updateYAxisWidth(e, t) {
            var n = t.payload,
              r = n.id,
              i = n.width,
              a = e.yAxis[r];
            if (a) {
              var o = a.widthHistory || [];
              if (
                o.length === 3 &&
                o[0] === o[2] &&
                i === o[1] &&
                i !== a.width &&
                Math.abs(i - (o[0] ?? 0)) <= 1
              )
                return;
              var s = [...o, i].slice(-3);
              e.yAxis[r] = wg(wg({}, a), {}, { width: i, widthHistory: s });
            }
          },
        },
      })),
      (kg = Og.actions),
      (Ag = kg.addXAxis),
      (jg = kg.replaceXAxis),
      (Mg = kg.removeXAxis),
      (Ng = kg.addYAxis),
      (Pg = kg.replaceYAxis),
      (Fg = kg.removeYAxis),
      kg.addZAxis,
      kg.replaceZAxis,
      kg.removeZAxis,
      (Ig = kg.updateYAxisWidth),
      (Lg = Og.reducer));
  }))();
}
var zg;
function Bg() {
  return (Bg = e(() => {
    (Ue(),
      ae(),
      (zg = M([k], (e) => ({
        top: e.top,
        bottom: e.bottom,
        left: e.left,
        right: e.right,
      }))));
  }))();
}
var Vg;
function Hg() {
  return (Hg = e(() => {
    (Ue(),
      Bg(),
      be(),
      (Vg = M([zg, Ee, Se], (e, t, n) => {
        if (e && t != null && n != null)
          return {
            x: e.left,
            y: e.top,
            width: Math.max(0, t - e.left - e.right),
            height: Math.max(0, n - e.top - e.bottom),
          };
      })));
  }))();
}
var Ug, Wg, Gg, Kg, qg, Jg, Yg, Xg;
function Zg() {
  return (Zg = e(() => {
    (Rg(),
      Fc(),
      L(),
      ft(),
      Vu(),
      Hg(),
      (Ug = function () {
        var e =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
          t = O();
        return N((n) => ic(n, `xAxis`, e, t))?.map;
      }),
      (Wg = function () {
        var e =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
          t = O();
        return N((n) => ic(n, `yAxis`, e, t))?.map;
      }),
      (Gg = function () {
        var e =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
          t = O();
        return N((n) => ac(n, `yAxis`, e, t));
      }),
      (Kg = () => N(Mu)),
      (qg = () => N(Vg)),
      (Jg = () => N(Bu)),
      (Yg = function () {
        var e =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0,
          t = O();
        return N((n) => Rs(n, `xAxis`, e, t));
      }),
      (Xg = () => N(Ru) ?? !1));
  }))();
}
var Qg, $g;
function e_() {
  return (e_ = e(() => {
    ((Qg = o()),
      sf(),
      L(),
      ft(),
      ($g = (e) => {
        var t = e.chartData,
          n = I(),
          r = O();
        return (
          (0, Qg.useEffect)(
            () =>
              r
                ? () => {}
                : (n(rf(t)),
                  () => {
                    n(rf(void 0));
                  }),
            [t, n, r],
          ),
          null
        );
      }));
  }))();
}
var t_, n_, r_;
function i_() {
  return (i_ = e(() => {
    (b(),
      (t_ = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        padding: { top: 0, right: 0, bottom: 0, left: 0 },
      }),
      (n_ = m({
        name: `brush`,
        initialState: t_,
        reducers: {
          setBrushSettings(e, t) {
            return t.payload == null ? t_ : t.payload;
          },
        },
      })),
      n_.actions.setBrushSettings,
      (r_ = n_.reducer));
  }))();
}
function a_(e) {
  return ((e % 180) + 180) % 180;
}
var o_, s_, c_;
function l_() {
  return (l_ = e(() => {
    ((o_ = (e, t) => {
      var n = e.x,
        r = e.y,
        i = t.x,
        a = t.y;
      return {
        x: Math.min(n, i),
        y: Math.min(r, a),
        width: Math.abs(i - n),
        height: Math.abs(a - r),
      };
    }),
      (s_ = (e) => {
        var t = e.x1,
          n = e.y1,
          r = e.x2,
          i = e.y2;
        return o_({ x: t, y: n }, { x: r, y: i });
      }),
      (c_ = function (e) {
        var t = e.width,
          n = e.height,
          r =
            (a_(
              arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : 0,
            ) *
              Math.PI) /
            180,
          i = Math.atan(n / t),
          a = r > i && r < Math.PI - i ? n / Math.sin(r) : t / Math.cos(r);
        return Math.abs(a);
      }));
  }))();
}
var u_, d_, f_, p_, m_, h_, g_, __;
function v_() {
  return (v_ = e(() => {
    (b(),
      w(),
      (u_ = { dots: [], areas: [], lines: [] }),
      (d_ = m({
        name: `referenceElements`,
        initialState: u_,
        reducers: {
          addDot: (e, t) => {
            e.dots.push(t.payload);
          },
          removeDot: (e, t) => {
            var n = v(e).dots.findIndex((e) => e === t.payload);
            n !== -1 && e.dots.splice(n, 1);
          },
          addArea: (e, t) => {
            e.areas.push(t.payload);
          },
          removeArea: (e, t) => {
            var n = v(e).areas.findIndex((e) => e === t.payload);
            n !== -1 && e.areas.splice(n, 1);
          },
          addLine: (e, t) => {
            e.lines.push(h(t.payload));
          },
          removeLine: (e, t) => {
            var n = v(e).lines.findIndex((e) => e === t.payload);
            n !== -1 && e.lines.splice(n, 1);
          },
        },
      })),
      (f_ = d_.actions),
      f_.addDot,
      f_.removeDot,
      (p_ = f_.addArea),
      (m_ = f_.removeArea),
      (h_ = f_.addLine),
      (g_ = f_.removeLine),
      (__ = d_.reducer));
  }))();
}
function y_(e, t) {
  return w_(e) || C_(e, t) || x_(e, t) || b_();
}
function b_() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function x_(e, t) {
  if (e) {
    if (typeof e == `string`) return S_(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? S_(e, t)
          : void 0
    );
  }
}
function S_(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function C_(e, t) {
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
function w_(e) {
  if (Array.isArray(e)) return e;
}
var T_, E_, D_, O_, k_;
function A_() {
  return (A_ = e(() => {
    ((T_ = t(o())),
      (E_ = o()),
      A(),
      Zg(),
      (D_ = (0, E_.createContext)(void 0)),
      (O_ = (e) => {
        var t = e.children,
          n = y_((0, E_.useState)(`${de(`recharts`)}-clip`), 1)[0],
          r = qg();
        if (r == null) return null;
        var i = r.x,
          a = r.y,
          o = r.width,
          s = r.height;
        return T_.createElement(
          D_.Provider,
          { value: n },
          T_.createElement(
            `defs`,
            null,
            T_.createElement(
              `clipPath`,
              { id: n },
              T_.createElement(`rect`, { x: i, y: a, height: s, width: o }),
            ),
          ),
          t,
        );
      }),
      (k_ = () => (0, E_.useContext)(D_)));
  }))();
}
function j_(e, t) {
  if (t < 1) return [];
  if (t === 1) return e;
  for (var n = [], r = 0; r < e.length; r += t) {
    var i = e[r];
    i !== void 0 && n.push(i);
  }
  return n;
}
function M_(e, t, n) {
  var r = { width: e.width + t.width, height: e.height + t.height };
  return c_(r, n);
}
function N_(e, t, n) {
  var r = n === `width`,
    i = e.x,
    a = e.y,
    o = e.width,
    s = e.height;
  return t === 1
    ? { start: r ? i : a, end: r ? i + o : a + s }
    : { start: r ? i + o : a + s, end: r ? i : a };
}
function P_(e, t, n, r, i) {
  if (e * t < e * r || e * t > e * i) return !1;
  var a = n();
  return e * (t - (e * a) / 2 - r) >= 0 && e * (t + (e * a) / 2 - i) <= 0;
}
function F_(e, t) {
  return j_(e, t + 1);
}
function I_() {
  return (I_ = e(() => {
    l_();
  }))();
}
function L_(e, t, n, r, i) {
  for (
    var a = (r || []).slice(),
      o = t.start,
      s = t.end,
      c = 0,
      l = 1,
      u = o,
      d = function () {
        var t = r?.[c];
        if (t === void 0) return { v: j_(r, l) };
        var a = c,
          d,
          f = () => (d === void 0 && (d = n(t, a)), d),
          p = t.coordinate,
          m = c === 0 || P_(e, p, f, u, s);
        (m || ((c = 0), (u = o), (l += 1)),
          m && ((u = p + e * (f() / 2 + i)), (c += l)));
      },
      f;
    l <= a.length;

  )
    if (((f = d()), f)) return f.v;
  return [];
}
function R_(e, t, n, r, i) {
  var a = (r || []).slice().length;
  if (a === 0) return [];
  for (var o = t.start, s = t.end, c = 1; c <= a; c++) {
    for (
      var l = (a - 1) % c,
        u = o,
        d = !0,
        f = function () {
          var t = r[m];
          if (t == null) return 0;
          var a = m,
            o,
            c = () => (o === void 0 && (o = n(t, a)), o),
            f = t.coordinate,
            p = m === l || P_(e, f, c, u, s);
          if (!p) return ((d = !1), 1);
          p && (u = f + e * (c() / 2 + i));
        },
        p,
        m = l;
      m < a && ((p = f()), p === 0 || p !== 1);
      m += c
    );
    if (d) {
      for (var h = [], g = l; g < a; g += c) {
        var _ = r[g];
        _ != null && h.push(_);
      }
      return h;
    }
  }
  return [];
}
function z_() {
  return (z_ = e(() => {
    I_();
  }))();
}
function B_(e, t) {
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
      ? B_(Object(n), !0).forEach(function (t) {
          V_(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : B_(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function V_(e, t, n) {
  return (
    (t = H_(t)) in e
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
function H_(e) {
  var t = U_(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function U_(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function W_(e, t, n, r, i) {
  for (
    var a = (r || []).slice(),
      o = a.length,
      s = t.start,
      c = t.end,
      l = function (t) {
        var r = a[t];
        if (r == null) return 1;
        var l = r,
          u,
          d = () => (u === void 0 && (u = n(r, t)), u);
        if (t === o - 1) {
          var f = e * (l.coordinate + (e * d()) / 2 - c);
          a[t] = l = Y(
            Y({}, l),
            {},
            { tickCoord: f > 0 ? l.coordinate - f * e : l.coordinate },
          );
        } else a[t] = l = Y(Y({}, l), {}, { tickCoord: l.coordinate });
        l.tickCoord != null &&
          P_(e, l.tickCoord, d, s, c) &&
          ((c = l.tickCoord - e * (d() / 2 + i)),
          (a[t] = Y(Y({}, l), {}, { isShow: !0 })));
      },
      u = o - 1;
    u >= 0;
    u--
  )
    if (l(u)) continue;
  return a;
}
function G_(e, t, n, r, i, a) {
  var o = (r || []).slice(),
    s = o.length,
    c = t.start,
    l = t.end;
  if (a) {
    var u = r[s - 1];
    if (u != null) {
      var d = n(u, s - 1),
        f = e * (u.coordinate + (e * d) / 2 - l);
      ((o[s - 1] = u =
        Y(
          Y({}, u),
          {},
          { tickCoord: f > 0 ? u.coordinate - f * e : u.coordinate },
        )),
        u.tickCoord != null &&
          P_(e, u.tickCoord, () => d, c, l) &&
          ((l = u.tickCoord - e * (d / 2 + i)),
          (o[s - 1] = Y(Y({}, u), {}, { isShow: !0 }))));
    }
  }
  for (
    var p = a ? s - 1 : s,
      m = function (t) {
        var r = o[t];
        if (r == null) return 1;
        var a = r,
          s,
          u = () => (s === void 0 && (s = n(r, t)), s);
        if (t === 0) {
          var d = e * (a.coordinate - (e * u()) / 2 - c);
          o[t] = a = Y(
            Y({}, a),
            {},
            { tickCoord: d < 0 ? a.coordinate - d * e : a.coordinate },
          );
        } else o[t] = a = Y(Y({}, a), {}, { tickCoord: a.coordinate });
        a.tickCoord != null &&
          P_(e, a.tickCoord, u, c, l) &&
          ((c = a.tickCoord + e * (u() / 2 + i)),
          (o[t] = Y(Y({}, a), {}, { isShow: !0 })));
      },
      h = 0;
    h < p;
    h++
  )
    if (m(h)) continue;
  return o;
}
function K_(e, t, n) {
  var r = e.tick,
    i = e.ticks,
    a = e.viewBox,
    o = e.minTickGap,
    s = e.orientation,
    c = e.interval,
    l = e.tickFormatter,
    u = e.unit,
    d = e.angle;
  if (!i || !i.length || !r) return [];
  if (F(c) || an.isSsr) return F_(i, F(c) ? c : 0) ?? [];
  var f = [],
    p = s === `top` || s === `bottom` ? `width` : `height`,
    m =
      u && p === `width`
        ? Rf(u, { fontSize: t, letterSpacing: n })
        : { width: 0, height: 0 },
    h = (e, r) => {
      var i = typeof l == `function` ? l(e.value, r) : e.value;
      return p === `width`
        ? M_(Rf(i, { fontSize: t, letterSpacing: n }), m, d)
        : Rf(i, { fontSize: t, letterSpacing: n })[p];
    },
    g = i[0],
    _ = i[1],
    v =
      i.length >= 2 && g != null && _ != null
        ? Ce(_.coordinate - g.coordinate)
        : 1,
    y = N_(a, v, p);
  return c === `equidistantPreserveStart`
    ? L_(v, y, h, i, o)
    : c === `equidistantPreserveEnd`
      ? R_(v, y, h, i, o)
      : ((f =
          c === `preserveStart` || c === `preserveStartEnd`
            ? G_(v, y, h, i, o, c === `preserveStartEnd`)
            : W_(v, y, h, i, o)),
        f.filter((e) => e.isShow));
}
function q_() {
  return (q_ = e(() => {
    (A(), zf(), on(), I_(), z_());
  }))();
}
var J_;
function Y_() {
  return (Y_ = e(() => {
    J_ = (e) => {
      var t = e.ticks,
        n = e.label,
        r = e.labelGapWithTick,
        i = r === void 0 ? 5 : r,
        a = e.tickSize,
        o = a === void 0 ? 0 : a,
        s = e.tickMargin,
        c = s === void 0 ? 0 : s,
        l = 0;
      if (t) {
        Array.from(t).forEach((e) => {
          if (e) {
            var t = e.getBoundingClientRect();
            t.width > l && (l = t.width);
          }
        });
        var u = n ? n.getBoundingClientRect().width : 0,
          d = o + c,
          f = l + d + u + (n ? i : 0);
        return Math.round(f);
      }
      return 0;
    };
  }))();
}
var X_, Z_, Q_, $_, ev, tv;
function nv() {
  return (nv = e(() => {
    (b(),
      w(),
      (X_ = { xAxis: {}, yAxis: {} }),
      (Z_ = m({
        name: `renderedTicks`,
        initialState: X_,
        reducers: {
          setRenderedTicks: (e, t) => {
            var n = t.payload,
              r = n.axisType,
              i = n.axisId,
              a = n.ticks;
            e[r][i] = h(a);
          },
          removeRenderedTicks: (e, t) => {
            var n = t.payload,
              r = n.axisType,
              i = n.axisId;
            delete e[r][i];
          },
        },
      })),
      (Q_ = Z_.actions),
      ($_ = Q_.setRenderedTicks),
      (ev = Q_.removeRenderedTicks),
      (tv = Z_.reducer));
  }))();
}
function rv(e, t) {
  return cv(e) || sv(e, t) || av(e, t) || iv();
}
function iv() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function av(e, t) {
  if (e) {
    if (typeof e == `string`) return ov(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? ov(e, t)
          : void 0
    );
  }
}
function ov(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function sv(e, t) {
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
function cv(e) {
  if (Array.isArray(e)) return e;
}
function lv(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = uv(e, t);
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
function uv(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function dv() {
  return (
    (dv = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    dv.apply(null, arguments)
  );
}
function fv(e, t) {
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
      ? fv(Object(n), !0).forEach(function (t) {
          pv(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : fv(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function pv(e, t, n) {
  return (
    (t = mv(t)) in e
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
function mv(e) {
  var t = hv(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function hv(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function gv(e) {
  var t = e.x,
    n = e.y,
    i = e.width,
    a = e.height,
    o = e.orientation,
    s = e.mirror,
    c = e.axisLine,
    l = e.otherSvgProps;
  if (!c) return null;
  var u = X(X(X({}, l), Me(c)), {}, { fill: `none` });
  if (o === `top` || o === `bottom`) {
    var d = +((o === `top` && !s) || (o === `bottom` && s));
    u = X(X({}, u), {}, { x1: t, y1: n + d * a, x2: t + i, y2: n + d * a });
  } else {
    var f = +((o === `left` && !s) || (o === `right` && s));
    u = X(X({}, u), {}, { x1: t + f * i, y1: n, x2: t + f * i, y2: n + a });
  }
  return Z.createElement(
    `line`,
    dv({}, u, {
      className: r(
        `recharts-cartesian-axis-line`,
        (0, Cv.default)(c, `className`),
      ),
    }),
  );
}
function _v(e, t, n, r, i, a, o, s, c) {
  var l,
    u,
    d,
    f,
    p,
    m,
    h = s ? -1 : 1,
    g = e.tickSize || o,
    _ = F(e.tickCoord) ? e.tickCoord : e.coordinate;
  switch (a) {
    case `top`:
      ((l = u = e.coordinate),
        (f = n + +!s * i),
        (d = f - h * g),
        (m = d - h * c),
        (p = _));
      break;
    case `left`:
      ((d = f = e.coordinate),
        (u = t + +!s * r),
        (l = u - h * g),
        (p = l - h * c),
        (m = _));
      break;
    case `right`:
      ((d = f = e.coordinate),
        (u = t + +s * r),
        (l = u + h * g),
        (p = l + h * c),
        (m = _));
      break;
    default:
      ((l = u = e.coordinate),
        (f = n + +s * i),
        (d = f + h * g),
        (m = d + h * c),
        (p = _));
  }
  return { line: { x1: l, y1: d, x2: u, y2: f }, tick: { x: p, y: m } };
}
function vv(e, t) {
  switch (e) {
    case `left`:
      return t ? `start` : `end`;
    case `right`:
      return t ? `end` : `start`;
    default:
      return `middle`;
  }
}
function yv(e, t) {
  switch (e) {
    case `left`:
    case `right`:
      return `middle`;
    case `top`:
      return t ? `start` : `end`;
    default:
      return t ? `end` : `start`;
  }
}
function bv(e) {
  var t = e.option,
    n = e.tickProps,
    i = e.value,
    a,
    o = r(n.className, `recharts-cartesian-axis-tick-value`);
  if (Z.isValidElement(t))
    a = Z.cloneElement(t, X(X({}, n), {}, { className: o }));
  else if (typeof t == `function`) a = t(X(X({}, n), {}, { className: o }));
  else {
    var s = `recharts-cartesian-axis-tick-value`;
    (typeof t != `boolean` && (s = r(s, Hm(t))),
      (a = Z.createElement(zp, dv({}, n, { className: s }), i)));
  }
  return a;
}
function xv(e) {
  var t = e.ticks,
    n = e.axisType,
    r = e.axisId,
    i = I();
  return (
    (0, Sv.useEffect)(() => {
      if (r == null || n == null) return De;
      var e = t.map((e) => ({
        value: e.value,
        coordinate: e.coordinate,
        offset: e.offset,
        index: e.index,
      }));
      return (
        i($_({ ticks: e, axisId: r, axisType: n })),
        () => {
          i(ev({ axisId: r, axisType: n }));
        }
      );
    }, [i, t, r, n]),
    null
  );
}
var Z, Sv, Cv, wv, Tv, Ev, Dv, Ov;
function kv() {
  return (kv = e(() => {
    ((Z = t(o())),
      (Sv = o()),
      (Cv = t(n())),
      a(),
      Ft(),
      Bp(),
      xm(),
      A(),
      ze(),
      q_(),
      ie(),
      Y_(),
      zd(),
      ea(),
      nv(),
      L(),
      (wv = [
        `axisLine`,
        `width`,
        `height`,
        `className`,
        `hide`,
        `ticks`,
        `axisType`,
        `axisId`,
      ]),
      (Tv = {
        x: 0,
        y: 0,
        width: 0,
        height: 0,
        viewBox: { x: 0, y: 0, width: 0, height: 0 },
        orientation: `bottom`,
        ticks: [],
        stroke: `#666`,
        tickLine: !0,
        axisLine: !0,
        tick: !0,
        mirror: !1,
        minTickGap: 5,
        tickSize: 6,
        tickMargin: 2,
        interval: `preserveEnd`,
        zIndex: $i.axis,
      }),
      (Ev = (0, Sv.forwardRef)((e, t) => {
        var n = e.ticks,
          i = n === void 0 ? [] : n,
          a = e.tick,
          o = e.tickLine,
          s = e.stroke,
          c = e.tickFormatter,
          l = e.unit,
          u = e.padding,
          d = e.tickTextProps,
          f = e.orientation,
          p = e.mirror,
          m = e.x,
          h = e.y,
          g = e.width,
          _ = e.height,
          v = e.tickSize,
          y = e.tickMargin,
          b = e.fontSize,
          x = e.letterSpacing,
          S = e.getTicksConfig,
          C = e.events,
          w = e.axisType,
          ee = e.axisId,
          T = K_(X(X({}, S), {}, { ticks: i }), b, x),
          te = Me(S),
          ne = Pe(a),
          E = Sp(te.textAnchor) ? te.textAnchor : vv(f, p),
          re = yv(f, p),
          D = {};
        typeof o == `object` && (D = o);
        var ie = X(X({}, te), {}, { fill: `none` }, D),
          ae = T.map((e) => X({ entry: e }, _v(e, m, h, g, _, f, v, p, y))),
          oe = ae.map((e) => {
            var t = e.entry,
              n = e.line;
            return Z.createElement(
              Pt,
              {
                className: `recharts-cartesian-axis-tick`,
                key: `tick-${t.value}-${t.coordinate}-${t.tickCoord}`,
              },
              o &&
                Z.createElement(
                  `line`,
                  dv({}, ie, n, {
                    className: r(
                      `recharts-cartesian-axis-tick-line`,
                      (0, Cv.default)(o, `className`),
                    ),
                  }),
                ),
            );
          }),
          se = ae.map((e, t) => {
            var n = e.entry,
              r = e.tick,
              i = X(
                X(
                  {},
                  X(
                    X(
                      X(
                        X({ verticalAnchor: re }, te),
                        {},
                        { textAnchor: E, stroke: `none`, fill: s },
                        r,
                      ),
                      {},
                      {
                        index: t,
                        payload: n,
                        visibleTicksCount: T.length,
                        tickFormatter: c,
                        padding: u,
                      },
                      d,
                    ),
                    {},
                    { angle: d?.angle ?? te.angle ?? 0 },
                  ),
                ),
                ne,
              );
            return Z.createElement(
              Pt,
              dv(
                {
                  className: `recharts-cartesian-axis-tick-label`,
                  key: `tick-label-${n.value}-${n.coordinate}-${n.tickCoord}`,
                },
                mt(C, n, t),
              ),
              a &&
                Z.createElement(bv, {
                  option: a,
                  tickProps: i,
                  value: `${typeof c == `function` ? c(n.value, t) : n.value}${l || ``}`,
                }),
            );
          });
        return Z.createElement(
          `g`,
          { className: `recharts-cartesian-axis-ticks recharts-${w}-ticks` },
          Z.createElement(xv, { ticks: T, axisId: ee, axisType: w }),
          se.length > 0 &&
            Z.createElement(
              Id,
              { zIndex: $i.label },
              Z.createElement(
                `g`,
                {
                  className: `recharts-cartesian-axis-tick-labels recharts-${w}-tick-labels`,
                  ref: t,
                },
                se,
              ),
            ),
          oe.length > 0 &&
            Z.createElement(
              `g`,
              {
                className: `recharts-cartesian-axis-tick-lines recharts-${w}-tick-lines`,
              },
              oe,
            ),
        );
      })),
      (Dv = (0, Sv.forwardRef)((e, t) => {
        var n = e.axisLine,
          i = e.width,
          a = e.height,
          o = e.className,
          s = e.hide,
          c = e.ticks,
          l = e.axisType,
          u = e.axisId,
          d = lv(e, wv),
          f = rv((0, Sv.useState)(``), 2),
          p = f[0],
          m = f[1],
          h = rv((0, Sv.useState)(``), 2),
          g = h[0],
          _ = h[1],
          v = (0, Sv.useRef)(null);
        (0, Sv.useImperativeHandle)(t, () => ({
          getCalculatedWidth: () =>
            J_({
              ticks: v.current,
              label: e.labelRef?.current,
              labelGapWithTick: 5,
              tickSize: e.tickSize,
              tickMargin: e.tickMargin,
            }),
        }));
        var y = (0, Sv.useCallback)(
          (e) => {
            if (e) {
              var t = e.getElementsByClassName(
                `recharts-cartesian-axis-tick-value`,
              );
              v.current = t;
              var n = t[0];
              if (n) {
                var r = window.getComputedStyle(n),
                  i = r.fontSize,
                  a = r.letterSpacing;
                (i !== p || a !== g) && (m(i), _(a));
              }
            }
          },
          [p, g],
        );
        return s || (i != null && i <= 0) || (a != null && a <= 0)
          ? null
          : Z.createElement(
              Id,
              { zIndex: e.zIndex },
              Z.createElement(
                Pt,
                { className: r(`recharts-cartesian-axis`, o) },
                Z.createElement(gv, {
                  x: e.x,
                  y: e.y,
                  width: i,
                  height: a,
                  orientation: e.orientation,
                  mirror: e.mirror,
                  axisLine: n,
                  otherSvgProps: Me(e),
                }),
                Z.createElement(Ev, {
                  ref: y,
                  axisType: l,
                  events: d,
                  fontSize: p,
                  getTicksConfig: e,
                  height: e.height,
                  letterSpacing: g,
                  mirror: e.mirror,
                  orientation: e.orientation,
                  padding: e.padding,
                  stroke: e.stroke,
                  tick: e.tick,
                  tickFormatter: e.tickFormatter,
                  tickLine: e.tickLine,
                  tickMargin: e.tickMargin,
                  tickSize: e.tickSize,
                  tickTextProps: e.tickTextProps,
                  ticks: c,
                  unit: e.unit,
                  width: e.width,
                  x: e.x,
                  y: e.y,
                  axisId: u,
                }),
                Z.createElement(
                  lm,
                  {
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    lowerWidth: e.width,
                    upperWidth: e.width,
                  },
                  Z.createElement(im, { label: e.label, labelRef: e.labelRef }),
                  e.children,
                ),
              ),
            );
      })),
      (Ov = Z.forwardRef((e, t) => {
        var n = Wt(e, Tv);
        return Z.createElement(Dv, dv({}, n, { ref: t }));
      })),
      (Ov.displayName = `CartesianAxis`));
  }))();
}
var Av, jv, Mv;
function Nv() {
  return (Nv = e(() => {
    (b(),
      (Av = m({
        name: `errorBars`,
        initialState: {},
        reducers: {
          addErrorBar: (e, t) => {
            var n = t.payload,
              r = n.itemId,
              i = n.errorBar;
            (e[r] || (e[r] = []), e[r].push(i));
          },
          replaceErrorBar: (e, t) => {
            var n = t.payload,
              r = n.itemId,
              i = n.prev,
              a = n.next;
            e[r] &&
              (e[r] = e[r].map((e) =>
                e.dataKey === i.dataKey && e.direction === i.direction ? a : e,
              ));
          },
          removeErrorBar: (e, t) => {
            var n = t.payload,
              r = n.itemId,
              i = n.errorBar;
            e[r] &&
              (e[r] = e[r].filter(
                (e) => e.dataKey !== i.dataKey || e.direction !== i.direction,
              ));
          },
        },
      })),
      (jv = Av.actions),
      jv.addErrorBar,
      jv.replaceErrorBar,
      jv.removeErrorBar,
      (Mv = Av.reducer));
  }))();
}
function Pv(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Fv(e, t);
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
function Fv(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Iv(e) {
  var t = e.children,
    n = Pv(e, zv);
  return Lv.createElement(Bv.Provider, { value: n }, t);
}
var Lv, Rv, zv, Bv;
function Vv() {
  return (Vv = e(() => {
    ((Lv = t(o())),
      (Rv = o()),
      (zv = [`children`]),
      (Bv = (0, Rv.createContext)({
        data: [],
        xAxisId: `xAxis-0`,
        yAxisId: `yAxis-0`,
        dataPointFormatter: () => ({ x: 0, y: 0, value: 0 }),
        errorBarOffset: 0,
      })));
  }))();
}
function Hv(e, t) {
  var n = N((t) => Mo(t, e)),
    r = N((e) => Po(e, t)),
    i = n?.allowDataOverflow ?? U.allowDataOverflow,
    a = r?.allowDataOverflow ?? W.allowDataOverflow;
  return { needClip: i || a, needClipX: i, needClipY: a };
}
function Uv(e) {
  var t = e.xAxisId,
    n = e.yAxisId,
    r = e.clipPathId,
    i = qg(),
    a = Hv(t, n),
    o = a.needClipX,
    s = a.needClipY,
    c = a.needClip,
    l = N((e) => Xs(e, t, !1)),
    u = N((e) => Zs(e, n, !1));
  if (!c || !i) return null;
  var d = i.x,
    f = i.y,
    p = i.width,
    m = i.height,
    h = o && l ? Math.min(l[0], l[1]) : d - p / 2,
    g = s && u ? Math.min(u[0], u[1]) : f - m / 2,
    _ = o && l ? Math.abs(l[1] - l[0]) : p * 2,
    v = s && u ? Math.abs(u[1] - u[0]) : m * 2;
  return Wv.createElement(
    `clipPath`,
    { id: `clipPath-${r}` },
    Wv.createElement(`rect`, { x: h, y: g, width: _, height: v }),
  );
}
var Wv;
function Gv() {
  return (Gv = e(() => {
    ((Wv = t(o())), L(), Fc(), Zg());
  }))();
}
function Kv(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = qv(e, t);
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
function qv(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Jv(e, t) {
  return e === t
    ? !0
    : Array.isArray(e) && e.length === 2 && Array.isArray(t) && t.length === 2
      ? e[0] === t[0] && e[1] === t[1]
      : !1;
}
function Yv(e, t) {
  if (e === t) return !0;
  var n = e.domain,
    r = e.range,
    i = Kv(e, Xv),
    a = t.domain,
    o = t.range,
    s = Kv(t, Zv);
  return !Jv(n, a) || !Jv(r, o) ? !1 : en(i, s);
}
var Xv, Zv;
function Qv() {
  return (Qv = e(() => {
    (nn(), (Xv = [`domain`, `range`]), (Zv = [`domain`, `range`]));
  }))();
}
function $v() {
  return (
    ($v = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    $v.apply(null, arguments)
  );
}
function ey(e, t) {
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
function ty(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ey(Object(n), !0).forEach(function (t) {
          ny(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ey(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function ny(e, t, n) {
  return (
    (t = ry(t)) in e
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
function ry(e) {
  var t = iy(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function iy(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ay(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = oy(e, t);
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
function oy(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function sy(e) {
  var t = I(),
    n = (0, ly.useRef)(null),
    r = tt(),
    i = e.type,
    a = ay(e, uy),
    o = sa(r, `xAxis`, i),
    s = (0, ly.useMemo)(() => {
      if (o != null) return ty(ty({}, a), {}, { type: o });
    }, [a, o]);
  return (
    (0, ly.useLayoutEffect)(() => {
      s != null &&
        (n.current === null
          ? t(Ag(s))
          : n.current !== s && t(jg({ prev: n.current, next: s })),
        (n.current = s));
    }, [s, t]),
    (0, ly.useLayoutEffect)(
      () => () => {
        n.current &&= (t(Mg(n.current)), null);
      },
      [t],
    ),
    null
  );
}
var cy, ly, uy, dy, fy, py, my, hy, gy;
function _y() {
  return (_y = e(() => {
    ((cy = t(o())),
      (ly = o()),
      a(),
      kv(),
      L(),
      Rg(),
      Fc(),
      ae(),
      ft(),
      Qv(),
      R(),
      ca(),
      (uy = [`type`]),
      (dy = [`dangerouslySetInnerHTML`, `ticks`, `scale`]),
      (fy = [`id`, `scale`]),
      (py = (e) => {
        var t = e.xAxisId,
          n = e.className,
          i = N(ut),
          a = O(),
          o = `xAxis`,
          s = N((e) => Dc(e, o, t, a)),
          c = N((e) => fc(e, t)),
          l = N((e) => vc(e, t)),
          u = N((e) => jo(e, t));
        if (c == null || l == null || u == null) return null;
        (e.dangerouslySetInnerHTML, e.ticks, e.scale);
        var d = ay(e, dy);
        (u.id, u.scale);
        var f = ay(u, fy);
        return cy.createElement(
          Ov,
          $v({}, d, f, {
            x: l.x,
            y: l.y,
            width: c.width,
            height: c.height,
            className: r(`recharts-${o} ${o}`, n),
            viewBox: i,
            ticks: s,
            axisType: o,
            axisId: t,
          }),
        );
      }),
      (my = {
        allowDataOverflow: U.allowDataOverflow,
        allowDecimals: U.allowDecimals,
        allowDuplicatedCategory: U.allowDuplicatedCategory,
        angle: U.angle,
        axisLine: Tv.axisLine,
        height: U.height,
        hide: !1,
        includeHidden: U.includeHidden,
        interval: U.interval,
        label: !1,
        minTickGap: U.minTickGap,
        mirror: U.mirror,
        orientation: U.orientation,
        padding: U.padding,
        reversed: U.reversed,
        scale: U.scale,
        tick: U.tick,
        tickCount: U.tickCount,
        tickLine: Tv.tickLine,
        tickSize: Tv.tickSize,
        type: U.type,
        niceTicks: U.niceTicks,
        xAxisId: 0,
      }),
      (hy = (e) => {
        var t = Wt(e, my);
        return cy.createElement(
          cy.Fragment,
          null,
          cy.createElement(sy, {
            allowDataOverflow: t.allowDataOverflow,
            allowDecimals: t.allowDecimals,
            allowDuplicatedCategory: t.allowDuplicatedCategory,
            angle: t.angle,
            dataKey: t.dataKey,
            domain: t.domain,
            height: t.height,
            hide: t.hide,
            id: t.xAxisId,
            includeHidden: t.includeHidden,
            interval: t.interval,
            minTickGap: t.minTickGap,
            mirror: t.mirror,
            name: t.name,
            orientation: t.orientation,
            padding: t.padding,
            reversed: t.reversed,
            scale: t.scale,
            tick: t.tick,
            tickCount: t.tickCount,
            tickFormatter: t.tickFormatter,
            ticks: t.ticks,
            type: t.type,
            unit: t.unit,
            niceTicks: t.niceTicks,
          }),
          cy.createElement(py, t),
        );
      }),
      (gy = cy.memo(hy, Yv)),
      (gy.displayName = `XAxis`));
  }))();
}
function vy() {
  return (
    (vy = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    vy.apply(null, arguments)
  );
}
function yy(e, t) {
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
function by(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? yy(Object(n), !0).forEach(function (t) {
          xy(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : yy(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function xy(e, t, n) {
  return (
    (t = Sy(t)) in e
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
function Sy(e) {
  var t = Cy(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function Cy(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function wy(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = Ty(e, t);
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
function Ty(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Ey(e) {
  var t = I(),
    n = (0, ky.useRef)(null),
    r = tt(),
    i = e.type,
    a = wy(e, Ay),
    o = sa(r, `yAxis`, i),
    s = (0, ky.useMemo)(() => {
      if (o != null) return by(by({}, a), {}, { type: o });
    }, [o, a]);
  return (
    (0, ky.useLayoutEffect)(() => {
      s != null &&
        (n.current === null
          ? t(Ng(s))
          : n.current !== s && t(Pg({ prev: n.current, next: s })),
        (n.current = s));
    }, [s, t]),
    (0, ky.useLayoutEffect)(
      () => () => {
        n.current &&= (t(Fg(n.current)), null);
      },
      [t],
    ),
    null
  );
}
function Dy(e) {
  var t = e.yAxisId,
    n = e.className,
    i = e.width,
    a = e.label,
    o = (0, ky.useRef)(null),
    s = (0, ky.useRef)(null),
    c = N(ut),
    l = O(),
    u = I(),
    d = `yAxis`,
    f = N((e) => xc(e, t)),
    p = N((e) => bc(e, t)),
    m = N((e) => Dc(e, d, t, l)),
    h = N((e) => No(e, t));
  if (
    ((0, ky.useLayoutEffect)(() => {
      if (
        !(i !== `auto` || !f || mm(a) || (0, ky.isValidElement)(a) || h == null)
      ) {
        var e = o.current;
        if (e) {
          var n = e.getCalculatedWidth();
          Math.round(f.width) !== Math.round(n) && u(Ig({ id: t, width: n }));
        }
      }
    }, [m, f, u, a, t, i, h]),
    f == null || p == null || h == null)
  )
    return null;
  (e.dangerouslySetInnerHTML, e.ticks, e.scale);
  var g = wy(e, jy);
  (h.id, h.scale);
  var _ = wy(h, My);
  return Oy.createElement(
    Ov,
    vy({}, g, _, {
      ref: o,
      labelRef: s,
      x: p.x,
      y: p.y,
      tickTextProps: i === `auto` ? { width: void 0 } : { width: i },
      width: f.width,
      height: f.height,
      className: r(`recharts-${d} ${d}`, n),
      viewBox: c,
      ticks: m,
      axisType: d,
      axisId: t,
    }),
  );
}
var Oy, ky, Ay, jy, My, Ny, Py, Fy;
function Iy() {
  return (Iy = e(() => {
    ((Oy = t(o())),
      (ky = o()),
      a(),
      kv(),
      Rg(),
      L(),
      Fc(),
      ae(),
      ft(),
      xm(),
      Qv(),
      R(),
      ca(),
      (Ay = [`type`]),
      (jy = [`dangerouslySetInnerHTML`, `ticks`, `scale`]),
      (My = [`id`, `scale`]),
      (Ny = {
        allowDataOverflow: W.allowDataOverflow,
        allowDecimals: W.allowDecimals,
        allowDuplicatedCategory: W.allowDuplicatedCategory,
        angle: W.angle,
        axisLine: Tv.axisLine,
        hide: !1,
        includeHidden: W.includeHidden,
        interval: W.interval,
        label: !1,
        minTickGap: W.minTickGap,
        mirror: W.mirror,
        orientation: W.orientation,
        padding: W.padding,
        reversed: W.reversed,
        scale: W.scale,
        tick: W.tick,
        tickCount: W.tickCount,
        tickLine: Tv.tickLine,
        tickSize: Tv.tickSize,
        type: W.type,
        niceTicks: W.niceTicks,
        width: W.width,
        yAxisId: 0,
      }),
      (Py = (e) => {
        var t = Wt(e, Ny);
        return Oy.createElement(
          Oy.Fragment,
          null,
          Oy.createElement(Ey, {
            interval: t.interval,
            id: t.yAxisId,
            scale: t.scale,
            type: t.type,
            domain: t.domain,
            allowDataOverflow: t.allowDataOverflow,
            dataKey: t.dataKey,
            allowDuplicatedCategory: t.allowDuplicatedCategory,
            allowDecimals: t.allowDecimals,
            tickCount: t.tickCount,
            padding: t.padding,
            includeHidden: t.includeHidden,
            reversed: t.reversed,
            ticks: t.ticks,
            width: t.width,
            orientation: t.orientation,
            mirror: t.mirror,
            hide: t.hide,
            unit: t.unit,
            name: t.name,
            angle: t.angle,
            minTickGap: t.minTickGap,
            tick: t.tick,
            tickFormatter: t.tickFormatter,
            niceTicks: t.niceTicks,
          }),
          Oy.createElement(Dy, t),
        );
      }),
      (Fy = Oy.memo(Py, Yv)),
      (Fy.displayName = `YAxis`));
  }))();
}
var Ly, Ry;
function zy() {
  return (zy = e(() => {
    (Ue(),
      R(),
      Vu(),
      ae(),
      gd(),
      Oa(),
      Ha(),
      (Ly = (e, t) => t),
      (Ry = M([Ly, P, Da, H, bu, Eu, rd, k], hd)));
  }))();
}
function By(e) {
  return (
    `getBBox` in e.currentTarget && typeof e.currentTarget.getBBox == `function`
  );
}
function Vy(e) {
  var t = e.currentTarget.getBoundingClientRect(),
    n,
    r;
  if (By(e)) {
    var i = e.currentTarget.getBBox();
    ((n = i.width > 0 ? t.width / i.width : 1),
      (r = i.height > 0 ? t.height / i.height : 1));
  } else {
    var a = e.currentTarget;
    ((n = a.offsetWidth > 0 ? t.width / a.offsetWidth : 1),
      (r = a.offsetHeight > 0 ? t.height / a.offsetHeight : 1));
  }
  var o = (e, i) => ({
    relativeX: Math.round((e - t.left) / n),
    relativeY: Math.round((i - t.top) / r),
  });
  return `touches` in e
    ? Array.from(e.touches).map((e) => o(e.clientX, e.clientY))
    : o(e.clientX, e.clientY);
}
function Hy() {
  return (Hy = e(() => {}))();
}
var Uy, Wy, Gy, Ky, qy, Jy, Yy;
function Xy() {
  return (Xy = e(() => {
    (b(),
      cl(),
      zy(),
      Vc(),
      (Uy = x(`mouseClick`)),
      (Wy = _()),
      Wy.startListening({
        actionCreator: Uy,
        effect: (e, t) => {
          var n = e.payload,
            r = Ry(t.getState(), Vy(n));
          r?.activeIndex != null &&
            t.dispatch(
              il({
                activeIndex: r.activeIndex,
                activeDataKey: void 0,
                activeCoordinate: r.activeCoordinate,
              }),
            );
        },
      }),
      (Gy = x(`mouseMove`)),
      (Ky = _()),
      (qy = null),
      (Jy = null),
      (Yy = null),
      Ky.startListening({
        actionCreator: Gy,
        effect: (e, t) => {
          var n = e.payload,
            r = t.getState().eventSettings,
            i = r.throttleDelay,
            a = r.throttledEvents,
            o = a === `all` || a?.includes(`mousemove`);
          (qy !== null && (cancelAnimationFrame(qy), (qy = null)),
            Jy !== null &&
              (typeof i != `number` || !o) &&
              (clearTimeout(Jy), (Jy = null)),
            (Yy = Vy(n)));
          var s = () => {
            var e = t.getState(),
              n = Lc(e, e.tooltip.settings.shared);
            if (!Yy) {
              ((qy = null), (Jy = null));
              return;
            }
            if (n === `axis`) {
              var r = Ry(e, Yy);
              r?.activeIndex == null
                ? t.dispatch(tl())
                : t.dispatch(
                    rl({
                      activeIndex: r.activeIndex,
                      activeDataKey: void 0,
                      activeCoordinate: r.activeCoordinate,
                    }),
                  );
            }
            ((qy = null), (Jy = null));
          };
          if (!o) {
            s();
            return;
          }
          i === `raf`
            ? (qy = requestAnimationFrame(s))
            : typeof i == `number` && Jy === null && (Jy = setTimeout(s, i));
        },
      }));
  }))();
}
function Zy(e, t) {
  return t instanceof HTMLElement
    ? `HTMLElement <${t.tagName} class="${t.className}">`
    : t === window
      ? `global.window`
      : e === `children` && typeof t == `object` && t
        ? `<<CHILDREN>>`
        : t;
}
var Qy, $y, eb, tb;
function nb() {
  return (nb = e(() => {
    (b(),
      (Qy = {
        accessibilityLayer: !0,
        barCategoryGap: `10%`,
        barGap: 4,
        barSize: void 0,
        className: void 0,
        maxBarSize: void 0,
        stackOffset: `none`,
        syncId: void 0,
        syncMethod: `index`,
        baseValue: void 0,
        reverseStackOrder: !1,
      }),
      ($y = m({
        name: `rootProps`,
        initialState: Qy,
        reducers: {
          updateOptions: (e, t) => {
            ((e.accessibilityLayer = t.payload.accessibilityLayer),
              (e.barCategoryGap = t.payload.barCategoryGap),
              (e.barGap = t.payload.barGap ?? Qy.barGap),
              (e.barSize = t.payload.barSize),
              (e.maxBarSize = t.payload.maxBarSize),
              (e.stackOffset = t.payload.stackOffset),
              (e.syncId = t.payload.syncId),
              (e.syncMethod = t.payload.syncMethod),
              (e.className = t.payload.className),
              (e.baseValue = t.payload.baseValue),
              (e.reverseStackOrder = t.payload.reverseStackOrder));
          },
        },
      })),
      (eb = $y.reducer),
      (tb = $y.actions.updateOptions));
  }))();
}
var rb, ib;
function ab() {
  return (ab = e(() => {
    (b(),
      (rb = m({
        name: `polarOptions`,
        initialState: null,
        reducers: {
          updatePolarOptions: (e, t) =>
            e === null
              ? t.payload
              : ((e.startAngle = t.payload.startAngle),
                (e.endAngle = t.payload.endAngle),
                (e.cx = t.payload.cx),
                (e.cy = t.payload.cy),
                (e.innerRadius = t.payload.innerRadius),
                (e.outerRadius = t.payload.outerRadius),
                e),
        },
      })),
      rb.actions.updatePolarOptions,
      (ib = rb.reducer));
  }))();
}
var ob, sb, cb, lb, ub, db, fb;
function pb() {
  return (pb = e(() => {
    (b(),
      cl(),
      Vu(),
      gd(),
      Fc(),
      Sl(),
      Vc(),
      (ob = x(`keyDown`)),
      (sb = x(`focus`)),
      (cb = x(`blur`)),
      (lb = _()),
      (ub = null),
      (db = null),
      (fb = null),
      lb.startListening({
        actionCreator: ob,
        effect: (e, t) => {
          ((fb = e.payload),
            ub !== null && (cancelAnimationFrame(ub), (ub = null)));
          var n = t.getState().eventSettings,
            r = n.throttleDelay,
            i = n.throttledEvents,
            a = i === `all` || i.includes(`keydown`);
          db !== null &&
            (typeof r != `number` || !a) &&
            (clearTimeout(db), (db = null));
          var o = () => {
            try {
              var e = t.getState();
              if (e.rootProps.accessibilityLayer === !1) return;
              var n = e.tooltip.keyboardInteraction,
                r = fb;
              if (r !== `ArrowRight` && r !== `ArrowLeft` && r !== `Enter`)
                return;
              var i = xl(n, Zl(e), ns(e), gu(e)),
                a = i == null ? -1 : Number(i),
                o = !Number.isFinite(a) || a < 0,
                s = Eu(e),
                c = Zl(e),
                l = Lc(e, e.tooltip.settings.shared);
              if (r === `Enter`) {
                if (o) return;
                var u = cd(e, l, `hover`, String(n.index));
                t.dispatch(
                  ol({
                    active: !n.active,
                    activeIndex: n.index,
                    activeCoordinate: u,
                  }),
                );
                return;
              }
              var d = Nc(e) === `left-to-right` ? 1 : -1,
                f = r === `ArrowRight` ? 1 : -1,
                p;
              if (o) {
                var m = ns(e),
                  h = gu(e),
                  g = f * d,
                  _ = (e) => ({
                    active: !1,
                    index: String(e),
                    dataKey: void 0,
                    graphicalItemId: void 0,
                    coordinate: void 0,
                  });
                if (((p = -1), g > 0)) {
                  for (var v = 0; v < c.length; v++)
                    if (xl(_(v), c, m, h) != null) {
                      p = v;
                      break;
                    }
                } else
                  for (var y = c.length - 1; y >= 0; y--)
                    if (xl(_(y), c, m, h) != null) {
                      p = y;
                      break;
                    }
                if (p < 0) return;
              } else {
                p = a + f * d;
                var b = s?.length || c.length;
                if (b === 0 || p >= b || p < 0) return;
              }
              var x = cd(e, l, `hover`, String(p));
              t.dispatch(
                ol({
                  active: !0,
                  activeIndex: p.toString(),
                  activeCoordinate: x,
                }),
              );
            } finally {
              ((ub = null), (db = null));
            }
          };
          if (!a) {
            o();
            return;
          }
          r === `raf`
            ? (ub = requestAnimationFrame(o))
            : typeof r == `number` &&
              db === null &&
              (o(),
              (fb = null),
              (db = setTimeout(() => {
                fb ? o() : ((db = null), (ub = null));
              }, r)));
        },
      }),
      lb.startListening({
        actionCreator: sb,
        effect: (e, t) => {
          var n = t.getState();
          if (n.rootProps.accessibilityLayer !== !1) {
            var r = n.tooltip.keyboardInteraction;
            if (!r.active && r.index == null) {
              var i = `0`,
                a = Lc(n, n.tooltip.settings.shared),
                o = cd(n, a, `hover`, String(i));
              t.dispatch(
                ol({ active: !0, activeIndex: i, activeCoordinate: o }),
              );
            }
          }
        },
      }),
      lb.startListening({
        actionCreator: cb,
        effect: (e, t) => {
          var n = t.getState();
          if (n.rootProps.accessibilityLayer !== !1) {
            var r = n.tooltip.keyboardInteraction;
            r.active &&
              t.dispatch(
                ol({
                  active: !1,
                  activeIndex: r.index,
                  activeCoordinate: r.coordinate,
                }),
              );
          }
        },
      }));
  }))();
}
function mb(e) {
  e.persist();
  var t = e.currentTarget;
  return new Proxy(e, {
    get: (e, n) => {
      if (n === `currentTarget`) return t;
      var r = Reflect.get(e, n);
      return typeof r == `function` ? r.bind(e) : r;
    },
  });
}
var hb, gb, _b, vb, yb;
function bb() {
  return (bb = e(() => {
    (b(),
      Vu(),
      (hb = x(`externalEvent`)),
      (gb = _()),
      (_b = new Map()),
      (vb = new Map()),
      (yb = new Map()),
      gb.startListening({
        actionCreator: hb,
        effect: (e, t) => {
          var n = e.payload,
            r = n.handler,
            i = n.reactEvent;
          if (r != null) {
            var a = i.type,
              o = mb(i);
            yb.set(a, { handler: r, reactEvent: o });
            var s = _b.get(a);
            s !== void 0 && (cancelAnimationFrame(s), _b.delete(a));
            var c = t.getState().eventSettings,
              l = c.throttleDelay,
              u = c.throttledEvents,
              d = u === `all` || u?.includes(a),
              f = vb.get(a);
            f !== void 0 &&
              (typeof l != `number` || !d) &&
              (clearTimeout(f), vb.delete(a));
            var p = () => {
              var e = yb.get(a);
              try {
                if (!e) return;
                var n = e.handler,
                  r = e.reactEvent,
                  i = t.getState(),
                  o = {
                    activeCoordinate: Lu(i),
                    activeDataKey: Nu(i),
                    activeIndex: ju(i),
                    activeLabel: Mu(i),
                    activeTooltipIndex: ju(i),
                    isTooltipActive: Ru(i),
                  };
                n && n(o, r);
              } finally {
                (_b.delete(a), vb.delete(a), yb.delete(a));
              }
            };
            if (!d) {
              p();
              return;
            }
            if (l === `raf`) {
              var m = requestAnimationFrame(p);
              _b.set(a, m);
            } else if (typeof l == `number`) {
              if (!vb.has(a)) {
                p();
                var h = setTimeout(p, l);
                vb.set(a, h);
              }
            } else p();
          }
        },
      }));
  }))();
}
var xb, Sb;
function Cb() {
  return (Cb = e(() => {
    (Ue(),
      Al(),
      (xb = M([kl], (e) => e.tooltipItemPayloads)),
      (Sb = M([xb, (e, t) => t, (e, t, n) => n], (e, t, n) => {
        if (t != null) {
          var r = e.find((e) => e.settings.graphicalItemId === n);
          if (r != null) {
            var i = r.getPosition;
            if (i != null) return i(t);
          }
        }
      })));
  }))();
}
var wb, Tb, Eb, Db, Ob, kb;
function Ab() {
  return (Ab = e(() => {
    (b(),
      cl(),
      zy(),
      Vc(),
      we(),
      Cb(),
      Vu(),
      (wb = x(`touchMove`)),
      (Tb = _()),
      (Eb = null),
      (Db = null),
      (Ob = null),
      (kb = null),
      Tb.startListening({
        actionCreator: wb,
        effect: (e, t) => {
          var n = e.payload;
          if (n.touches != null && n.touches.length !== 0) {
            kb = mb(n);
            var r = t.getState().eventSettings,
              i = r.throttleDelay,
              a = r.throttledEvents,
              o = a === `all` || a.includes(`touchmove`);
            (Eb !== null && (cancelAnimationFrame(Eb), (Eb = null)),
              Db !== null &&
                (typeof i != `number` || !o) &&
                (clearTimeout(Db), (Db = null)),
              (Ob = Array.from(n.touches).map((e) =>
                Vy({
                  clientX: e.clientX,
                  clientY: e.clientY,
                  currentTarget: n.currentTarget,
                }),
              )));
            var s = () => {
              if (kb != null) {
                var e = t.getState(),
                  n = Lc(e, e.tooltip.settings.shared);
                if (n === `axis`) {
                  var r = Ob?.[0];
                  if (r == null) {
                    ((Eb = null), (Db = null));
                    return;
                  }
                  var i = Ry(e, r);
                  i?.activeIndex != null &&
                    t.dispatch(
                      rl({
                        activeIndex: i.activeIndex,
                        activeDataKey: void 0,
                        activeCoordinate: i.activeCoordinate,
                      }),
                    );
                } else if (n === `item`) {
                  var a = kb.touches[0];
                  if (document.elementFromPoint == null || a == null) return;
                  var o = document.elementFromPoint(a.clientX, a.clientY);
                  if (!o || !o.getAttribute) return;
                  var s = o.getAttribute(se),
                    c = o.getAttribute(`data-recharts-item-id`) ?? void 0,
                    l = ql(e).find((e) => e.id === c);
                  if (s == null || l == null || c == null) return;
                  var u = l.dataKey,
                    d = Sb(e, s, c);
                  t.dispatch(
                    $c({
                      activeDataKey: u,
                      activeIndex: s,
                      activeCoordinate: d,
                      activeGraphicalItemId: c,
                    }),
                  );
                }
                ((Eb = null), (Db = null));
              }
            };
            if (!o) {
              s();
              return;
            }
            i === `raf`
              ? (Eb = requestAnimationFrame(s))
              : typeof i == `number` &&
                Db === null &&
                (s(),
                (kb = null),
                (Db = setTimeout(() => {
                  kb ? s() : ((Db = null), (Eb = null));
                }, i)));
          }
        },
      }));
  }))();
}
var jb, Mb, Nb, Pb;
function Fb() {
  return (Fb = e(() => {
    (b(),
      w(),
      (jb = {
        throttleDelay: `raf`,
        throttledEvents: [
          `mousemove`,
          `touchmove`,
          `pointermove`,
          `scroll`,
          `wheel`,
        ],
      }),
      (Mb = m({
        name: `eventSettings`,
        initialState: jb,
        reducers: {
          setEventSettings: (e, t) => {
            (t.payload.throttleDelay != null &&
              (e.throttleDelay = t.payload.throttleDelay),
              t.payload.throttledEvents != null &&
                (e.throttledEvents = h(t.payload.throttledEvents)));
          },
        },
      })),
      (Nb = Mb.actions.setEventSettings),
      (Pb = Mb.reducer));
  }))();
}
var Ib, Lb;
function Rb() {
  return (Rb = e(() => {
    (b(),
      Qd(),
      cl(),
      sf(),
      at(),
      Xy(),
      Rg(),
      vg(),
      v_(),
      i_(),
      Qt(),
      nb(),
      Vm(),
      ab(),
      pb(),
      bb(),
      Ab(),
      Nv(),
      on(),
      Fd(),
      Fb(),
      nv(),
      (Ib = g({
        brush: r_,
        cartesianAxis: Lg,
        chartData: of,
        errorBars: Mv,
        eventSettings: Pb,
        graphicalItems: _g,
        layout: nt,
        legend: Zt,
        options: Xd,
        polarAxis: Bm,
        polarOptions: ib,
        referenceElements: __,
        renderedTicks: tv,
        rootProps: eb,
        tooltip: sl,
        zIndex: Pd,
      })),
      (Lb = function (e) {
        var t =
          arguments.length > 1 && arguments[1] !== void 0
            ? arguments[1]
            : `Chart`;
        return y({
          reducer: Ib,
          preloadedState: e,
          middleware: (e) =>
            e({
              serializableCheck: !1,
              immutableCheck: ![`commonjs`, `es6`, `production`].includes(
                `es6`,
              ),
            }).concat([
              Wy.middleware,
              Ky.middleware,
              lb.middleware,
              gb.middleware,
              Tb.middleware,
            ]),
          enhancers: (e) => {
            var t = e;
            return (
              typeof e == `function` && (t = e()),
              t.concat(C({ type: `raf` }))
            );
          },
          devTools: an.devToolsEnabled && {
            serialize: { replacer: Zy },
            name: `recharts-${t}`,
          },
        });
      }));
  }))();
}
function zb(e) {
  var t = e.preloadedState,
    n = e.children,
    r = e.reduxStoreName,
    i = O(),
    a = (0, Vb.useRef)(null);
  if (i) return n;
  a.current ??= Lb(t, r);
  var o = We;
  return Bb.createElement(ne, { context: o, store: a.current }, n);
}
var Bb, Vb;
function Hb() {
  return (Hb = e(() => {
    ((Bb = t(o())), (Vb = o()), T(), Rb(), ft(), Ie());
  }))();
}
function Ub(e) {
  var t = e.layout,
    n = e.margin,
    r = I(),
    i = O();
  return (
    (0, Wb.useEffect)(() => {
      i || (r(Ve(t)), r(Ze(n)));
    }, [r, i, t, n]),
    null
  );
}
var Wb, Gb;
function Kb() {
  return (Kb = e(() => {
    ((Wb = o()), ft(), at(), L(), nn(), (Gb = (0, Wb.memo)(Ub, en)));
  }))();
}
function qb(e) {
  var t = I();
  return (
    (0, Jb.useEffect)(() => {
      t(tb(e));
    }, [t, e]),
    null
  );
}
var Jb;
function Yb() {
  return (Yb = e(() => {
    ((Jb = o()), nb(), L());
  }))();
}
var Xb, Zb, Qb;
function $b() {
  return ($b = e(() => {
    ((Xb = o()),
      L(),
      Fb(),
      nn(),
      (Zb = (e) => {
        var t = I();
        return (
          (0, Xb.useEffect)(() => {
            t(Nb(e));
          }, [t, e]),
          null
        );
      }),
      (Qb = (0, Xb.memo)(Zb, en)));
  }))();
}
function ex(e) {
  var t = e.zIndex,
    n = e.isPanorama,
    r = (0, rx.useRef)(null),
    i = I();
  return (
    (0, rx.useLayoutEffect)(
      () => (
        r.current && i(Md({ zIndex: t, element: r.current, isPanorama: n })),
        () => {
          i(Nd({ zIndex: t, isPanorama: n }));
        }
      ),
      [i, t, n],
    ),
    nx.createElement(`g`, {
      tabIndex: -1,
      ref: r,
      className: `recharts-zIndex-layer_${t}`,
    })
  );
}
function tx(e) {
  var t = e.children,
    n = e.isPanorama,
    r = N(vd);
  if (!r || r.length === 0) return t;
  var i = r.filter((e) => e < 0),
    a = r.filter((e) => e > 0);
  return nx.createElement(
    nx.Fragment,
    null,
    i.map((e) => nx.createElement(ex, { key: e, zIndex: e, isPanorama: n })),
    t,
    a.map((e) => nx.createElement(ex, { key: e, zIndex: e, isPanorama: n })),
  );
}
var nx, rx;
function ix() {
  return (ix = e(() => {
    ((nx = t(o())), (rx = o()), L(), Fd(), yd());
  }))();
}
function ax(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = ox(e, t);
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
function ox(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function sx() {
  return (
    (sx = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    sx.apply(null, arguments)
  );
}
var cx, lx, ux, dx, fx, px, mx;
function hx() {
  return (hx = e(() => {
    ((cx = t(o())),
      (lx = o()),
      R(),
      _n(),
      ft(),
      Ot(),
      L(),
      lt(),
      ix(),
      (ux = [`children`]),
      (dx = { width: `100%`, height: `100%`, display: `block` }),
      (fx = (0, lx.forwardRef)((e, t) => {
        var n = Xe(),
          r = it(),
          i = gn();
        if (!et(n) || !et(r)) return null;
        var a = e.children,
          o = e.otherAttributes,
          s = e.title,
          c = e.desc,
          l,
          u;
        return (
          o != null &&
            ((l = typeof o.tabIndex == `number` ? o.tabIndex : i ? 0 : void 0),
            (u =
              typeof o.role == `string` ? o.role : i ? `application` : void 0)),
          cx.createElement(
            Dt,
            sx({}, o, {
              title: s,
              desc: c,
              role: u,
              tabIndex: l,
              width: n,
              height: r,
              style: dx,
              ref: t,
            }),
            a,
          )
        );
      })),
      (px = (e) => {
        var t = e.children,
          n = N(pt);
        if (!n) return null;
        var r = n.width,
          i = n.height,
          a = n.y,
          o = n.x;
        return cx.createElement(Dt, { width: r, height: i, x: o, y: a }, t);
      }),
      (mx = (0, lx.forwardRef)((e, t) => {
        var n = e.children,
          r = ax(e, ux);
        return O()
          ? cx.createElement(
              px,
              null,
              cx.createElement(tx, { isPanorama: !0 }, n),
            )
          : cx.createElement(
              fx,
              sx({ ref: t }, r),
              cx.createElement(tx, { isPanorama: !1 }, n),
            );
      })));
  }))();
}
function gx(e, t) {
  return xx(e) || bx(e, t) || vx(e, t) || _x();
}
function _x() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vx(e, t) {
  if (e) {
    if (typeof e == `string`) return yx(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? yx(e, t)
          : void 0
    );
  }
}
function yx(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function bx(e, t) {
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
function xx(e) {
  if (Array.isArray(e)) return e;
}
function Sx() {
  var e = I(),
    t = gx((0, Cx.useState)(null), 2),
    n = t[0],
    r = t[1],
    i = N(ue);
  return (
    (0, Cx.useEffect)(() => {
      if (n != null) {
        var t = n.getBoundingClientRect().width / n.offsetWidth;
        z(t) && t !== i && e(ct(t));
      }
    }, [n, e, i]),
    r
  );
}
var Cx;
function wx() {
  return (wx = e(() => {
    ((Cx = o()), L(), be(), at());
  }))();
}
function Tx(e, t) {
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
function Ex(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Tx(Object(n), !0).forEach(function (t) {
          Dx(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Tx(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Dx(e, t, n) {
  return (
    (t = Ox(t)) in e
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
function Ox(e) {
  var t = kx(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function kx(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ax() {
  return (
    (Ax = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Ax.apply(null, arguments)
  );
}
function jx(e, t) {
  return Ix(e) || Fx(e, t) || Nx(e, t) || Mx();
}
function Mx() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Nx(e, t) {
  if (e) {
    if (typeof e == `string`) return Px(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Px(e, t)
          : void 0
    );
  }
}
function Px(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Fx(e, t) {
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
function Ix(e) {
  if (Array.isArray(e)) return e;
}
function Lx(e) {
  if (typeof e == `number`) return e;
  if (typeof e == `string`) {
    var t = parseFloat(e);
    if (!Number.isNaN(t)) return t;
  }
  return 0;
}
function Rx(e) {
  return e ? Bx : Ux;
}
var Q, $, zx, Bx, Vx, Hx, Ux, Wx;
function Gx() {
  return (Gx = e(() => {
    ((Q = t(o())),
      ($ = o()),
      a(),
      cl(),
      L(),
      Xy(),
      xf(),
      pb(),
      wx(),
      bb(),
      Ab(),
      Ud(),
      Rt(),
      R(),
      Qe(),
      (zx = () => (_f(), null)),
      (Bx = (0, $.forwardRef)((e, t) => {
        var n = (0, $.useRef)(null),
          r = jx(
            (0, $.useState)({
              containerWidth: Lx(e.style?.width),
              containerHeight: Lx(e.style?.height),
            }),
            2,
          ),
          i = r[0],
          a = r[1],
          o = (0, $.useCallback)((e, t) => {
            a((n) => {
              var r = Math.round(e),
                i = Math.round(t);
              return n.containerWidth === r && n.containerHeight === i
                ? n
                : { containerWidth: r, containerHeight: i };
            });
          }, []),
          s = (0, $.useCallback)(
            (e) => {
              if (
                (typeof t == `function` && t(e),
                n.current != null &&
                  (n.current.disconnect(), (n.current = null)),
                e != null && typeof ResizeObserver < `u`)
              ) {
                var r = e.getBoundingClientRect(),
                  i = r.width,
                  a = r.height;
                o(i, a);
                var s = new ResizeObserver((e) => {
                  var t = e[0];
                  if (t != null) {
                    var n = t.contentRect,
                      r = n.width,
                      i = n.height;
                    o(r, i);
                  }
                });
                (s.observe(e), (n.current = s));
              }
            },
            [t, o],
          );
        return (
          (0, $.useEffect)(
            () => () => {
              n.current?.disconnect();
            },
            [o],
          ),
          Q.createElement(
            Q.Fragment,
            null,
            Q.createElement(ot, {
              width: i.containerWidth,
              height: i.containerHeight,
            }),
            Q.createElement(`div`, Ax({ ref: s }, e)),
          )
        );
      })),
      (Vx = (0, $.forwardRef)((e, t) => {
        var n = e.width,
          r = e.height,
          i = jx(
            (0, $.useState)({ containerWidth: Lx(n), containerHeight: Lx(r) }),
            2,
          ),
          a = i[0],
          o = i[1],
          s = (0, $.useCallback)((e, t) => {
            o((n) => {
              var r = Math.round(e),
                i = Math.round(t);
              return n.containerWidth === r && n.containerHeight === i
                ? n
                : { containerWidth: r, containerHeight: i };
            });
          }, []),
          c = (0, $.useCallback)(
            (e) => {
              if ((typeof t == `function` && t(e), e != null)) {
                var n = e.getBoundingClientRect(),
                  r = n.width,
                  i = n.height;
                s(r, i);
              }
            },
            [t, s],
          );
        return Q.createElement(
          Q.Fragment,
          null,
          Q.createElement(ot, {
            width: a.containerWidth,
            height: a.containerHeight,
          }),
          Q.createElement(`div`, Ax({ ref: c }, e)),
        );
      })),
      (Hx = (0, $.forwardRef)((e, t) => {
        var n = e.width,
          r = e.height;
        return Q.createElement(
          Q.Fragment,
          null,
          Q.createElement(ot, { width: n, height: r }),
          Q.createElement(`div`, Ax({ ref: t }, e)),
        );
      })),
      (Ux = (0, $.forwardRef)((e, t) => {
        var n = e.width,
          r = e.height;
        return typeof n == `string` || typeof r == `string`
          ? Q.createElement(Vx, Ax({}, e, { ref: t }))
          : typeof n == `number` && typeof r == `number`
            ? Q.createElement(Hx, Ax({}, e, { width: n, height: r, ref: t }))
            : Q.createElement(
                Q.Fragment,
                null,
                Q.createElement(ot, { width: n, height: r }),
                Q.createElement(`div`, Ax({ ref: t }, e)),
              );
      })),
      (Wx = (0, $.forwardRef)((e, t) => {
        var n = e.children,
          i = e.className,
          a = e.height,
          o = e.onClick,
          s = e.onContextMenu,
          c = e.onDoubleClick,
          l = e.onMouseDown,
          u = e.onMouseEnter,
          d = e.onMouseLeave,
          f = e.onMouseMove,
          p = e.onMouseUp,
          m = e.onTouchEnd,
          h = e.onTouchMove,
          g = e.onTouchStart,
          _ = e.style,
          v = e.width,
          y = e.responsive,
          b = e.dispatchTouchEvents,
          x = b === void 0 || b,
          S = (0, $.useRef)(null),
          C = I(),
          w = jx((0, $.useState)(null), 2),
          ee = w[0],
          T = w[1],
          te = jx((0, $.useState)(null), 2),
          ne = te[0],
          E = te[1],
          re = Sx(),
          D = Ge(),
          ie = D?.width > 0 ? D.width : v,
          ae = D?.height > 0 ? D.height : a,
          oe = (0, $.useCallback)(
            (e) => {
              (re(e),
                typeof t == `function` && t(e),
                T(e),
                E(e),
                e != null && (S.current = e));
            },
            [re, t, T, E],
          ),
          se = (0, $.useCallback)(
            (e) => {
              (C(Uy(e)), C(hb({ handler: o, reactEvent: e })));
            },
            [C, o],
          ),
          ce = (0, $.useCallback)(
            (e) => {
              (C(Gy(e)), C(hb({ handler: u, reactEvent: e })));
            },
            [C, u],
          ),
          le = (0, $.useCallback)(
            (e) => {
              (C(tl()), C(hb({ handler: d, reactEvent: e })));
            },
            [C, d],
          ),
          ue = (0, $.useCallback)(
            (e) => {
              (C(Gy(e)), C(hb({ handler: f, reactEvent: e })));
            },
            [C, f],
          ),
          de = (0, $.useCallback)(() => {
            C(sb());
          }, [C]),
          fe = (0, $.useCallback)(() => {
            C(cb());
          }, [C]),
          pe = (0, $.useCallback)(
            (e) => {
              C(ob(e.key));
            },
            [C],
          ),
          me = (0, $.useCallback)(
            (e) => {
              C(hb({ handler: s, reactEvent: e }));
            },
            [C, s],
          ),
          he = (0, $.useCallback)(
            (e) => {
              C(hb({ handler: c, reactEvent: e }));
            },
            [C, c],
          ),
          ge = (0, $.useCallback)(
            (e) => {
              C(hb({ handler: l, reactEvent: e }));
            },
            [C, l],
          ),
          _e = (0, $.useCallback)(
            (e) => {
              C(hb({ handler: p, reactEvent: e }));
            },
            [C, p],
          ),
          ve = (0, $.useCallback)(
            (e) => {
              C(hb({ handler: g, reactEvent: e }));
            },
            [C, g],
          ),
          ye = (0, $.useCallback)(
            (e) => {
              (x && C(wb(e)), C(hb({ handler: h, reactEvent: e })));
            },
            [C, x, h],
          ),
          be = (0, $.useCallback)(
            (e) => {
              C(hb({ handler: m, reactEvent: e }));
            },
            [C, m],
          ),
          xe = Rx(y);
        return Q.createElement(
          Vd.Provider,
          { value: ee },
          Q.createElement(
            Lt.Provider,
            { value: ne },
            Q.createElement(
              xe,
              {
                width: ie ?? _?.width,
                height: ae ?? _?.height,
                className: r(`recharts-wrapper`, i),
                style: Ex(
                  {
                    position: `relative`,
                    cursor: `default`,
                    width: ie,
                    height: ae,
                  },
                  _,
                ),
                onClick: se,
                onContextMenu: me,
                onDoubleClick: he,
                onFocus: de,
                onBlur: fe,
                onKeyDown: pe,
                onMouseDown: ge,
                onMouseEnter: ce,
                onMouseLeave: le,
                onMouseMove: ue,
                onMouseUp: _e,
                onTouchEnd: be,
                onTouchMove: ye,
                onTouchStart: ve,
                ref: oe,
              },
              Q.createElement(zx, null),
              n,
            ),
          ),
        );
      })));
  }))();
}
function Kx(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = qx(e, t);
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
function qx(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
var Jx, Yx, Xx, Zx;
function Qx() {
  return (Qx = e(() => {
    ((Jx = t(o())),
      (Yx = o()),
      hx(),
      Gx(),
      A_(),
      ie(),
      R(),
      (Xx = [
        `width`,
        `height`,
        `responsive`,
        `children`,
        `className`,
        `style`,
        `compact`,
        `title`,
        `desc`,
      ]),
      (Zx = (0, Yx.forwardRef)((e, t) => {
        var n = e.width,
          r = e.height,
          i = e.responsive,
          a = e.children,
          o = e.className,
          s = e.style,
          c = e.compact,
          l = e.title,
          u = e.desc,
          d = Kx(e, Xx),
          f = Me(d);
        return c
          ? Jx.createElement(
              Jx.Fragment,
              null,
              Jx.createElement(ot, { width: n, height: r }),
              Jx.createElement(
                mx,
                { otherAttributes: f, title: l, desc: u },
                a,
              ),
            )
          : Jx.createElement(
              Wx,
              {
                className: o,
                style: s,
                width: n,
                height: r,
                responsive: i ?? !1,
                onClick: e.onClick,
                onMouseLeave: e.onMouseLeave,
                onMouseEnter: e.onMouseEnter,
                onMouseMove: e.onMouseMove,
                onMouseDown: e.onMouseDown,
                onMouseUp: e.onMouseUp,
                onContextMenu: e.onContextMenu,
                onDoubleClick: e.onDoubleClick,
                onTouchStart: e.onTouchStart,
                onTouchMove: e.onTouchMove,
                onTouchEnd: e.onTouchEnd,
              },
              Jx.createElement(
                mx,
                { otherAttributes: f, title: l, desc: u, ref: t },
                Jx.createElement(O_, null, a),
              ),
            );
      })));
  }))();
}
function $x() {
  return (
    ($x = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    $x.apply(null, arguments)
  );
}
function eS(e, t) {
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
function tS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? eS(Object(n), !0).forEach(function (t) {
          nS(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : eS(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function nS(e, t, n) {
  return (
    (t = rS(t)) in e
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
function rS(e) {
  var t = iS(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function iS(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var aS, oS, sS, cS, lS;
function uS() {
  return (uS = e(() => {
    ((aS = t(o())),
      (oS = o()),
      Hb(),
      e_(),
      Kb(),
      Yb(),
      $b(),
      Qx(),
      Fb(),
      (sS = { top: 5, right: 5, bottom: 5, left: 5 }),
      (cS = tS(
        {
          accessibilityLayer: !0,
          barCategoryGap: `10%`,
          barGap: 4,
          layout: `horizontal`,
          margin: sS,
          responsive: !1,
          reverseStackOrder: !1,
          stackOffset: `none`,
          syncMethod: `index`,
        },
        jb,
      )),
      (lS = (0, oS.forwardRef)(function (e, t) {
        var n = Wt(e.categoricalChartProps, cS),
          r = e.chartName,
          i = e.defaultTooltipEventType,
          a = e.validateTooltipEventTypes,
          o = e.tooltipPayloadSearcher,
          s = e.categoricalChartProps,
          c = {
            chartName: r,
            defaultTooltipEventType: i,
            validateTooltipEventTypes: a,
            tooltipPayloadSearcher: o,
            eventEmitter: void 0,
          };
        return aS.createElement(
          zb,
          { preloadedState: { options: c }, reduxStoreName: s.id ?? r },
          aS.createElement($g, { chartData: s.data }),
          aS.createElement(Gb, { layout: n.layout, margin: n.margin }),
          aS.createElement(Qb, {
            throttleDelay: n.throttleDelay,
            throttledEvents: n.throttledEvents,
          }),
          aS.createElement(qb, {
            baseValue: n.baseValue,
            accessibilityLayer: n.accessibilityLayer,
            barCategoryGap: n.barCategoryGap,
            maxBarSize: n.maxBarSize,
            stackOffset: n.stackOffset,
            barGap: n.barGap,
            barSize: n.barSize,
            syncId: n.syncId,
            syncMethod: n.syncMethod,
            className: n.className,
            reverseStackOrder: n.reverseStackOrder,
          }),
          aS.createElement(Zx, $x({}, n, { ref: t })),
        );
      })));
  }))();
}
export {
  ph as $,
  Na as $t,
  Kg as A,
  Su as At,
  ug as B,
  Tc as Bt,
  m_ as C,
  Gt as Cn,
  ud as Ct,
  o_ as D,
  bt as Dn,
  Vu as Dt,
  s_ as E,
  Ft as En,
  $u as Et,
  Gg as F,
  $c as Ft,
  Jh as G,
  kc as Gt,
  og as H,
  Ac as Ht,
  Wg as I,
  Qc as It,
  Nh as J,
  Mo as Jt,
  Wh as K,
  K as Kt,
  Rg as L,
  Vc as Lt,
  qg as M,
  cl as Mt,
  Yg as N,
  el as Nt,
  Zg as O,
  _t as On,
  Nu as Ot,
  Ug as P,
  nl as Pt,
  vh as Q,
  Ma as Qt,
  xg as R,
  Rc as Rt,
  v_ as S,
  en as Sn,
  ld as St,
  l_ as T,
  Pt as Tn,
  dd as Tt,
  ag as U,
  Sc as Ut,
  dg as V,
  ic as Vt,
  Gh as W,
  as as Wt,
  Mh as X,
  La as Xt,
  Th as Y,
  Po as Yt,
  gh as Z,
  Ia as Zt,
  q_ as _,
  _n,
  Ud as _t,
  Fy as a,
  Gi as an,
  Zm as at,
  p_ as b,
  pn as bn,
  zd as bt,
  _y as c,
  Vi as cn,
  Om as ct,
  Hv as d,
  ci as dn,
  im as dt,
  $i as en,
  hh as et,
  Iv as f,
  Xr as fn,
  xm as ft,
  K_ as g,
  Wr as gn,
  Qd as gt,
  kv as h,
  Ur as hn,
  Jd as ht,
  Hy as i,
  Ui as in,
  Qm as it,
  Xg as j,
  Eu as jt,
  Jg as k,
  vt as kn,
  ju as kt,
  Uv as l,
  fi as ln,
  Lm as lt,
  Tv as m,
  Qr as mn,
  vf as mt,
  uS as n,
  Qi as nn,
  fh as nt,
  Iy as o,
  Hi as on,
  Fm as ot,
  Vv as p,
  ai as pn,
  xf as pt,
  Ph as q,
  Bo as qt,
  Vy as r,
  Wi as rn,
  Um as rt,
  gy as s,
  zi as sn,
  Dm as st,
  lS as t,
  ea as tn,
  lh as tt,
  Gv as u,
  li as un,
  lm as ut,
  A_ as v,
  gn as vn,
  Hd as vt,
  g_ as w,
  Wt as wn,
  fd as wt,
  h_ as x,
  nn as xn,
  gd as xt,
  k_ as y,
  hn as yn,
  Id as yt,
  Sg as z,
  Fc as zt,
};
//# sourceMappingURL=CartesianChart-d350b184fff1.js.map
