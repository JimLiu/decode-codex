import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { n, o as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as a } from "./linear-51abf1a86c3b.js";
import {
  _ as o,
  c as s,
  d as c,
  h as l,
  i as ee,
  l as te,
  m as ne,
  n as re,
  o as ie,
  p as ae,
  r as oe,
  v as se,
  y as ce,
} from "./step-cc59eba019a7.js";
import {
  a as le,
  i as ue,
  n as de,
  o as fe,
  r as pe,
  t as me,
} from "./catmullRom-b244076d0269.js";
import { n as he, r as ge } from "./monotone-68fb4f84bd88.js";
import { n as u, r as _e } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  h as d,
  j as ve,
  p as ye,
  r as be,
  s as f,
  z as xe,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { t as Se } from "./dist-7639783f6492.js";
import { n as Ce } from "./noop-4d1a48b9db0c.js";
function we(e, t) {
  ((this._basis = new ae(e)), (this._beta = t));
}
var Te;
function Ee() {
  return (Ee = e(() => {
    (l(),
      (we.prototype = {
        lineStart: function () {
          ((this._x = []), (this._y = []), this._basis.lineStart());
        },
        lineEnd: function () {
          var e = this._x,
            t = this._y,
            n = e.length - 1;
          if (n > 0)
            for (
              var r = e[0], i = t[0], a = e[n] - r, o = t[n] - i, s = -1, c;
              ++s <= n;

            )
              ((c = s / n),
                this._basis.point(
                  this._beta * e[s] + (1 - this._beta) * (r + c * a),
                  this._beta * t[s] + (1 - this._beta) * (i + c * o),
                ));
          ((this._x = this._y = null), this._basis.lineEnd());
        },
        point: function (e, t) {
          (this._x.push(+e), this._y.push(+t));
        },
      }),
      (Te = (function e(t) {
        function n(e) {
          return t === 1 ? new ae(e) : new we(e, t);
        }
        return (
          (n.beta = function (t) {
            return e(+t);
          }),
          n
        );
      })(0.85)));
  }))();
}
function p(e, t) {
  ((this._context = e), (this._k = (1 - t) / 6));
}
var De;
function m() {
  return (m = e(() => {
    (le(),
      (p.prototype = {
        areaStart: o,
        areaEnd: o,
        lineStart: function () {
          ((this._x0 =
            this._x1 =
            this._x2 =
            this._x3 =
            this._x4 =
            this._x5 =
            this._y0 =
            this._y1 =
            this._y2 =
            this._y3 =
            this._y4 =
            this._y5 =
              NaN),
            (this._point = 0));
        },
        lineEnd: function () {
          switch (this._point) {
            case 1:
              (this._context.moveTo(this._x3, this._y3),
                this._context.closePath());
              break;
            case 2:
              (this._context.lineTo(this._x3, this._y3),
                this._context.closePath());
              break;
            case 3:
              (this.point(this._x3, this._y3),
                this.point(this._x4, this._y4),
                this.point(this._x5, this._y5));
          }
        },
        point: function (e, t) {
          switch (((e = +e), (t = +t), this._point)) {
            case 0:
              ((this._point = 1), (this._x3 = e), (this._y3 = t));
              break;
            case 1:
              ((this._point = 2),
                this._context.moveTo((this._x4 = e), (this._y4 = t)));
              break;
            case 2:
              ((this._point = 3), (this._x5 = e), (this._y5 = t));
              break;
            default:
              fe(this, e, t);
          }
          ((this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
        },
      }),
      (De = (function e(t) {
        function n(e) {
          return new p(e, t);
        }
        return (
          (n.tension = function (t) {
            return e(+t);
          }),
          n
        );
      })(0)));
  }))();
}
function h(e, t) {
  ((this._context = e), (this._k = (1 - t) / 6));
}
var Oe;
function g() {
  return (g = e(() => {
    (le(),
      (h.prototype = {
        areaStart: function () {
          this._line = 0;
        },
        areaEnd: function () {
          this._line = NaN;
        },
        lineStart: function () {
          ((this._x0 =
            this._x1 =
            this._x2 =
            this._y0 =
            this._y1 =
            this._y2 =
              NaN),
            (this._point = 0));
        },
        lineEnd: function () {
          ((this._line || (this._line !== 0 && this._point === 3)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
        },
        point: function (e, t) {
          switch (((e = +e), (t = +t), this._point)) {
            case 0:
              this._point = 1;
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              ((this._point = 3),
                this._line
                  ? this._context.lineTo(this._x2, this._y2)
                  : this._context.moveTo(this._x2, this._y2));
              break;
            case 3:
              this._point = 4;
            default:
              fe(this, e, t);
          }
          ((this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
        },
      }),
      (Oe = (function e(t) {
        function n(e) {
          return new h(e, t);
        }
        return (
          (n.tension = function (t) {
            return e(+t);
          }),
          n
        );
      })(0)));
  }))();
}
function ke(e, t) {
  ((this._context = e), (this._alpha = t));
}
var Ae;
function je() {
  return (je = e(() => {
    (m(),
      de(),
      (ke.prototype = {
        areaStart: o,
        areaEnd: o,
        lineStart: function () {
          ((this._x0 =
            this._x1 =
            this._x2 =
            this._x3 =
            this._x4 =
            this._x5 =
            this._y0 =
            this._y1 =
            this._y2 =
            this._y3 =
            this._y4 =
            this._y5 =
              NaN),
            (this._l01_a =
              this._l12_a =
              this._l23_a =
              this._l01_2a =
              this._l12_2a =
              this._l23_2a =
              this._point =
                0));
        },
        lineEnd: function () {
          switch (this._point) {
            case 1:
              (this._context.moveTo(this._x3, this._y3),
                this._context.closePath());
              break;
            case 2:
              (this._context.lineTo(this._x3, this._y3),
                this._context.closePath());
              break;
            case 3:
              (this.point(this._x3, this._y3),
                this.point(this._x4, this._y4),
                this.point(this._x5, this._y5));
          }
        },
        point: function (e, t) {
          if (((e = +e), (t = +t), this._point)) {
            var n = this._x2 - e,
              r = this._y2 - t;
            this._l23_a = Math.sqrt(
              (this._l23_2a = (n * n + r * r) ** +this._alpha),
            );
          }
          switch (this._point) {
            case 0:
              ((this._point = 1), (this._x3 = e), (this._y3 = t));
              break;
            case 1:
              ((this._point = 2),
                this._context.moveTo((this._x4 = e), (this._y4 = t)));
              break;
            case 2:
              ((this._point = 3), (this._x5 = e), (this._y5 = t));
              break;
            default:
              pe(this, e, t);
          }
          ((this._l01_a = this._l12_a),
            (this._l12_a = this._l23_a),
            (this._l01_2a = this._l12_2a),
            (this._l12_2a = this._l23_2a),
            (this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
        },
      }),
      (Ae = (function e(t) {
        function n(e) {
          return t ? new ke(e, t) : new p(e, 0);
        }
        return (
          (n.alpha = function (t) {
            return e(+t);
          }),
          n
        );
      })(0.5)));
  }))();
}
function Me(e, t) {
  ((this._context = e), (this._alpha = t));
}
var Ne;
function Pe() {
  return (Pe = e(() => {
    (g(),
      de(),
      (Me.prototype = {
        areaStart: function () {
          this._line = 0;
        },
        areaEnd: function () {
          this._line = NaN;
        },
        lineStart: function () {
          ((this._x0 =
            this._x1 =
            this._x2 =
            this._y0 =
            this._y1 =
            this._y2 =
              NaN),
            (this._l01_a =
              this._l12_a =
              this._l23_a =
              this._l01_2a =
              this._l12_2a =
              this._l23_2a =
              this._point =
                0));
        },
        lineEnd: function () {
          ((this._line || (this._line !== 0 && this._point === 3)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
        },
        point: function (e, t) {
          if (((e = +e), (t = +t), this._point)) {
            var n = this._x2 - e,
              r = this._y2 - t;
            this._l23_a = Math.sqrt(
              (this._l23_2a = (n * n + r * r) ** +this._alpha),
            );
          }
          switch (this._point) {
            case 0:
              this._point = 1;
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              ((this._point = 3),
                this._line
                  ? this._context.lineTo(this._x2, this._y2)
                  : this._context.moveTo(this._x2, this._y2));
              break;
            case 3:
              this._point = 4;
            default:
              pe(this, e, t);
          }
          ((this._l01_a = this._l12_a),
            (this._l12_a = this._l23_a),
            (this._l01_2a = this._l12_2a),
            (this._l12_2a = this._l23_2a),
            (this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
        },
      }),
      (Ne = (function e(t) {
        function n(e) {
          return t ? new Me(e, t) : new h(e, 0);
        }
        return (
          (n.alpha = function (t) {
            return e(+t);
          }),
          n
        );
      })(0.5)));
  }))();
}
function _(e) {
  if (typeof e != `object` || !e) return !1;
  if (Object.getPrototypeOf(e) === null) return !0;
  if (Object.prototype.toString.call(e) !== `[object Object]`) {
    let t = e[Symbol.toStringTag];
    return t == null ||
      !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable
      ? !1
      : e.toString() === `[object ${t}]`;
  }
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t;
}
function Fe(e) {
  return Object.getOwnPropertySymbols(e).filter((t) =>
    Object.prototype.propertyIsEnumerable.call(e, t),
  );
}
function v(e) {
  return e == null
    ? e === void 0
      ? `[object Undefined]`
      : `[object Null]`
    : Object.prototype.toString.call(e);
}
function Ie() {
  return (Ie = e(() => {}))();
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    ((y = `[object RegExp]`),
      (b = `[object String]`),
      (x = `[object Number]`),
      (S = `[object Boolean]`),
      (C = `[object Arguments]`),
      (w = `[object Symbol]`),
      (T = `[object Date]`),
      (E = `[object Map]`),
      (D = `[object Set]`),
      (O = `[object Array]`),
      (k = `[object ArrayBuffer]`),
      (A = `[object Object]`),
      (j = `[object DataView]`),
      (M = `[object Uint8Array]`),
      (N = `[object Uint8ClampedArray]`),
      (P = `[object Uint16Array]`),
      (F = `[object Uint32Array]`),
      (I = `[object Int8Array]`),
      (L = `[object Int16Array]`),
      (R = `[object Int32Array]`),
      (z = `[object Float32Array]`),
      (B = `[object Float64Array]`));
  }))();
}
var Le;
function Re() {
  return (Re = e(() => {
    Le =
      (typeof globalThis == `object` && globalThis) ||
      (typeof window == `object` && window) ||
      (typeof self == `object` && self) ||
      (typeof global == `object` && global) ||
      (function () {
        return this;
      })();
  }))();
}
function ze(e) {
  return Le.Buffer !== void 0 && Le.Buffer.isBuffer(e);
}
function H() {
  return (H = e(() => {
    Re();
  }))();
}
function Be(e) {
  return Number.isSafeInteger(e) && e >= 0;
}
function Ve(e) {
  return e != null && typeof e != `function` && Be(e.length);
}
function He() {
  return (He = e(() => {}))();
}
function Ue(e) {
  return e === `__proto__`;
}
function U(e) {
  return e == null || (typeof e != `object` && typeof e != `function`);
}
function We() {
  return (We = e(() => {}))();
}
function Ge(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Ke(e, t) {
  return W(e, void 0, e, new Map(), t);
}
function W(e, t, n, r = new Map(), i = void 0) {
  let a = i?.(e, t, n, r);
  if (a !== void 0) return a;
  if (U(e)) return e;
  if (r.has(e)) return r.get(e);
  if (Array.isArray(e)) {
    let t = Array(e.length);
    r.set(e, t);
    for (let a = 0; a < e.length; a++) t[a] = W(e[a], a, n, r, i);
    return (
      Object.hasOwn(e, `index`) && (t.index = e.index),
      Object.hasOwn(e, `input`) && (t.input = e.input),
      t
    );
  }
  if (e instanceof Date) return new Date(e.getTime());
  if (e instanceof RegExp) {
    let t = new RegExp(e.source, e.flags);
    return ((t.lastIndex = e.lastIndex), t);
  }
  if (e instanceof Map) {
    let t = new Map();
    r.set(e, t);
    for (let [a, o] of e) t.set(a, W(o, a, n, r, i));
    return t;
  }
  if (e instanceof Set) {
    let t = new Set();
    r.set(e, t);
    for (let a of e) t.add(W(a, void 0, n, r, i));
    return t;
  }
  if (ze(e)) return e.subarray();
  if (Ge(e)) {
    let t = new (Object.getPrototypeOf(e).constructor)(e.length);
    r.set(e, t);
    for (let a = 0; a < e.length; a++) t[a] = W(e[a], a, n, r, i);
    return t;
  }
  if (
    e instanceof ArrayBuffer ||
    (typeof SharedArrayBuffer < `u` && e instanceof SharedArrayBuffer)
  )
    return e.slice(0);
  if (e instanceof DataView) {
    let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
    return (r.set(e, t), G(t, e, n, r, i), t);
  }
  if (typeof File < `u` && e instanceof File) {
    let t = new File([e], e.name, { type: e.type });
    return (r.set(e, t), G(t, e, n, r, i), t);
  }
  if (typeof Blob < `u` && e instanceof Blob) {
    let t = new Blob([e], { type: e.type });
    return (r.set(e, t), G(t, e, n, r, i), t);
  }
  if (e instanceof Error) {
    let t = structuredClone(e);
    return (
      r.set(e, t),
      (t.message = e.message),
      (t.name = e.name),
      (t.stack = e.stack),
      (t.cause = e.cause),
      (t.constructor = e.constructor),
      G(t, e, n, r, i),
      t
    );
  }
  if (e instanceof Boolean) {
    let t = new Boolean(e.valueOf());
    return (r.set(e, t), G(t, e, n, r, i), t);
  }
  if (e instanceof Number) {
    let t = new Number(e.valueOf());
    return (r.set(e, t), G(t, e, n, r, i), t);
  }
  if (e instanceof String) {
    let t = new String(e.valueOf());
    return (r.set(e, t), G(t, e, n, r, i), t);
  }
  if (typeof e == `object` && qe(e)) {
    let t = Object.create(Object.getPrototypeOf(e));
    return (r.set(e, t), G(t, e, n, r, i), t);
  }
  return e;
}
function G(e, t, n = e, r, i) {
  let a = [...Object.keys(t), ...Fe(t)];
  for (let o = 0; o < a.length; o++) {
    let s = a[o],
      c = Object.getOwnPropertyDescriptor(e, s);
    (c == null || c.writable) && (e[s] = W(t[s], s, n, r, i));
  }
}
function qe(e) {
  switch (v(e)) {
    case C:
    case O:
    case k:
    case j:
    case S:
    case T:
    case z:
    case B:
    case I:
    case L:
    case R:
    case E:
    case x:
    case A:
    case y:
    case D:
    case b:
    case w:
    case M:
    case N:
    case P:
    case F:
      return !0;
    default:
      return !1;
  }
}
function Je() {
  return (Je = e(() => {
    (V(), H());
  }))();
}
function Ye(e, t) {
  return Ke(e, (n, r, i, a) => {
    let o = t?.(n, r, i, a);
    if (o !== void 0) return o;
    if (typeof e == `object`) {
      if (v(e) === `[object Object]` && typeof e.constructor != `function`) {
        let t = {};
        return (a.set(e, t), G(t, e, i, a), t);
      }
      switch (Object.prototype.toString.call(e)) {
        case x:
        case b:
        case S: {
          let t = new e.constructor(e?.valueOf());
          return (G(t, e), t);
        }
        case C: {
          let t = {};
          return (
            G(t, e),
            (t.length = e.length),
            (t[Symbol.iterator] = e[Symbol.iterator]),
            t
          );
        }
        default:
          return;
      }
    }
  });
}
function Xe() {
  return (Xe = e(() => {
    (V(), Je());
  }))();
}
function Ze(e) {
  return Ye(e);
}
function Qe() {
  return (Qe = e(() => {
    Xe();
  }))();
}
function $e(e) {
  return typeof e == `object` && !!e && v(e) === `[object Arguments]`;
}
function et() {
  return (et = e(() => {}))();
}
function tt(e) {
  return typeof e == `object` && !!e;
}
function nt(e) {
  return tt(e) && Ve(e);
}
function rt() {
  return (rt = e(() => {
    He();
  }))();
}
function K(e, t) {
  if (typeof e != `function` || (t != null && typeof t != `function`))
    throw TypeError(`Expected a function`);
  let n = function (...r) {
    let i = t ? t.apply(this, r) : r[0],
      a = n.cache;
    if (a.has(i)) return a.get(i);
    let o = e.apply(this, r);
    return ((n.cache = a.set(i, o) || a), o);
  };
  return ((n.cache = new (K.Cache || Map)()), n);
}
function it() {
  return (it = e(() => {
    K.Cache = Map;
  }))();
}
function q(e) {
  return Ge(e);
}
function at() {
  return (at = e(() => {}))();
}
function ot(e) {
  if (U(e)) return e;
  if (
    Array.isArray(e) ||
    Ge(e) ||
    e instanceof ArrayBuffer ||
    (typeof SharedArrayBuffer < `u` && e instanceof SharedArrayBuffer)
  )
    return e.slice(0);
  let t = Object.getPrototypeOf(e);
  if (t == null) return Object.assign(Object.create(t), e);
  let n = t.constructor;
  if (e instanceof Date || e instanceof Map || e instanceof Set)
    return new n(e);
  if (e instanceof RegExp) {
    let t = new n(e);
    return ((t.lastIndex = e.lastIndex), t);
  }
  if (e instanceof DataView) return new n(e.buffer.slice(0));
  if (e instanceof Error) {
    let t;
    return (
      (t =
        e instanceof AggregateError
          ? new n(e.errors, e.message, { cause: e.cause })
          : new n(e.message, { cause: e.cause })),
      (t.stack = e.stack),
      Object.assign(t, e),
      t
    );
  }
  return typeof File < `u` && e instanceof File
    ? new n([e], e.name, { type: e.type, lastModified: e.lastModified })
    : typeof e == `object`
      ? Object.assign(Object.create(t), e)
      : e;
}
function st() {
  return (st = e(() => {}))();
}
function ct(e, ...t) {
  let n = t.slice(0, -1),
    r = t[t.length - 1],
    i = e;
  for (let e = 0; e < n.length; e++) {
    let t = n[e];
    i = lt(i, t, r, new Map());
  }
  return i;
}
function lt(e, t, n, r) {
  if ((U(e) && (e = Object(e)), typeof t != `object` || !t)) return e;
  if (r.has(t)) return ot(r.get(t));
  if ((r.set(t, e), Array.isArray(t))) {
    t = t.slice();
    for (let e = 0; e < t.length; e++) t[e] = t[e] ?? void 0;
  }
  let i = [...Object.keys(t), ...Fe(t)];
  for (let a = 0; a < i.length; a++) {
    let o = i[a];
    if (Ue(o)) continue;
    let s = t[o],
      c = e[o];
    if (
      ($e(s) && (s = { ...s }),
      $e(c) && (c = { ...c }),
      ze(s) && (s = Ze(s)),
      Array.isArray(s))
    ) {
      if (Array.isArray(c)) {
        let e = [],
          t = Reflect.ownKeys(c);
        for (let n = 0; n < t.length; n++) {
          let r = t[n];
          e[r] = c[r];
        }
        c = e;
      } else if (nt(c)) {
        let e = [];
        for (let t = 0; t < c.length; t++) e[t] = c[t];
        c = e;
      } else c = [];
    }
    let l = n(c, s, o, e, t, r);
    l === void 0
      ? Array.isArray(s) || (tt(c) && tt(s) && (_(c) || _(s) || q(c) || q(s)))
        ? (e[o] = lt(c, s, n, r))
        : c == null && _(s)
          ? (e[o] = lt({}, s, n, r))
          : c == null && q(s)
            ? (e[o] = Ze(s))
            : (c === void 0 || s !== void 0) && (e[o] = s)
      : (e[o] = l);
  }
  return e;
}
function ut() {
  return (ut = e(() => {
    (st(), H(), Qe(), et(), rt(), at());
  }))();
}
function dt(e, ...t) {
  return ct(e, ...t, Ce);
}
function ft() {
  return (ft = e(() => {
    ut();
  }))();
}
function pt(e, t) {
  return e ? (Dt[`curve${e.charAt(0).toUpperCase() + e.slice(1)}`] ?? t) : t;
}
function mt(e, t) {
  let n = e.trim();
  if (n) return t.securityLevel === `loose` ? n : (0, Et.sanitizeUrl)(n);
}
function ht(e, t) {
  return !e || !t ? 0 : Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function gt(e) {
  let t,
    n = 0;
  return (
    e.forEach((e) => {
      ((n += ht(e, t)), (t = e));
    }),
    Y(e, n / 2)
  );
}
function _t(e) {
  return e.length === 1 ? e[0] : gt(e);
}
function vt(e, t, r) {
  let i = structuredClone(r);
  (n.info(`our points`, i),
    t !== `start_left` && t !== `start_right` && i.reverse());
  let a = Y(i, 25 + e),
    o = 10 + e * 0.5,
    s = Math.atan2(i[0].y - a.y, i[0].x - a.x),
    c = { x: 0, y: 0 };
  return (
    t === `start_left`
      ? ((c.x = Math.sin(s + Math.PI) * o + (i[0].x + a.x) / 2),
        (c.y = -Math.cos(s + Math.PI) * o + (i[0].y + a.y) / 2))
      : t === `end_right`
        ? ((c.x = Math.sin(s - Math.PI) * o + (i[0].x + a.x) / 2 - 5),
          (c.y = -Math.cos(s - Math.PI) * o + (i[0].y + a.y) / 2 - 5))
        : t === `end_left`
          ? ((c.x = Math.sin(s) * o + (i[0].x + a.x) / 2 - 5),
            (c.y = -Math.cos(s) * o + (i[0].y + a.y) / 2 - 5))
          : ((c.x = Math.sin(s) * o + (i[0].x + a.x) / 2),
            (c.y = -Math.cos(s) * o + (i[0].y + a.y) / 2)),
    c
  );
}
function yt(e) {
  let t = ``,
    n = ``;
  for (let r of e)
    r !== void 0 &&
      (r.startsWith(`color:`) || r.startsWith(`text-align:`)
        ? (n = n + r + `;`)
        : (t = t + r + `;`));
  return { style: t, labelStyle: n };
}
function bt(e) {
  let t = ``;
  for (let n = 0; n < e; n++)
    t += `0123456789abcdef`.charAt(Math.floor(Math.random() * 16));
  return t;
}
function xt(e, t) {
  return Z(e, t).height;
}
function J(e, t) {
  return Z(e, t).width;
}
function St(e) {
  return `str` in e;
}
function Ct(e, t) {
  return dt({}, e, t);
}
function wt(e) {
  return e ?? null;
}
function Tt(e, t) {
  let n = Math.round(e.x),
    r = Math.round(e.y),
    i = t.replace(/(\d+\.\d+)/g, (e) => Math.round(parseFloat(e)).toString());
  return i.includes(n.toString()) || i.includes(r.toString());
}
var Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Y,
  Ft,
  It,
  X,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Z,
  Ht,
  Q,
  Ut,
  Wt,
  $,
  Gt,
  Kt,
  qt,
  Jt;
function Yt() {
  return (Yt = e(() => {
    (ve(),
      i(),
      _e(),
      (Et = Se()),
      t(),
      it(),
      ft(),
      (Dt = {
        curveBasis: ne,
        curveBasisClosed: c,
        curveBasisOpen: te,
        curveBumpX: se,
        curveBumpY: ce,
        curveBundle: Te,
        curveCardinalClosed: De,
        curveCardinalOpen: Oe,
        curveCardinal: ue,
        curveCatmullRomClosed: Ae,
        curveCatmullRomOpen: Ne,
        curveCatmullRom: me,
        curveLinear: a,
        curveLinearClosed: s,
        curveMonotoneX: he,
        curveMonotoneY: ge,
        curveNatural: ie,
        curveStep: ee,
        curveStepAfter: re,
        curveStepBefore: oe,
      }),
      (Ot =
        /\s*(?:(\w+)(?=:):|(\w+))\s*(?:(\w+)|((?:(?!}%{2}).|\r?\n)*))?\s*(?:}%{2})?/gi),
      (kt = u(function (e, t) {
        let n = At(e, /(?:init\b)|(?:initialize\b)/),
          r = {};
        if (Array.isArray(n)) {
          let e = n.map((e) => e.args);
          (xe(e), (r = be(r, [...e])));
        } else r = n.args;
        if (!r) return;
        let i = ye(e, t),
          a = `config`;
        return (
          r[a] !== void 0 &&
            (i === `flowchart-v2` && (i = `flowchart`),
            (r[i] = r[a]),
            delete r[a]),
          r
        );
      }, `detectInit`)),
      (At = u(function (e, t = null) {
        try {
          let r = RegExp(
            `[%]{2}(?![{]${Ot.source})(?=[}][%]{2}).*
`,
            `ig`,
          );
          ((e = e.trim().replace(r, ``).replace(/'/gm, `"`)),
            n.debug(
              `Detecting diagram directive${t === null ? `` : ` type:` + t} based on the text:${e}`,
            ));
          let i,
            a = [];
          for (; (i = d.exec(e)) !== null; )
            if (
              (i.index === d.lastIndex && d.lastIndex++,
              (i && !t) || (t && i[1]?.match(t)) || (t && i[2]?.match(t)))
            ) {
              let e = i[1] ? i[1] : i[2],
                t = i[3] ? i[3].trim() : i[4] ? JSON.parse(i[4].trim()) : null;
              a.push({ type: e, args: t });
            }
          return a.length === 0
            ? { type: e, args: null }
            : a.length === 1
              ? a[0]
              : a;
        } catch (r) {
          return (
            n.error(
              `ERROR: ${r.message} - Unable to parse directive type: '${t}' based on the text: '${e}'`,
            ),
            { type: void 0, args: null }
          );
        }
      }, `detectDirective`)),
      (jt = u(function (e) {
        return e.replace(d, ``);
      }, `removeDirectives`)),
      (Mt = u(function (e, t) {
        for (let [n, r] of t.entries()) if (r.match(e)) return n;
        return -1;
      }, `isSubstringInArray`)),
      u(pt, `interpolateToCurve`),
      u(mt, `formatUrl`),
      (Nt = u((e, ...t) => {
        let r = e.split(`.`),
          i = r.length - 1,
          a = r[i],
          o = window;
        for (let t = 0; t < i; t++)
          if (((o = o[r[t]]), !o)) {
            n.error(`Function name: ${e} not found in window`);
            return;
          }
        o[a](...t);
      }, `runFunc`)),
      u(ht, `distance`),
      u(gt, `traverseEdge`),
      u(_t, `calcLabelPosition`),
      (Pt = u((e, t = 2) => {
        let n = 10 ** t;
        return Math.round(e * n) / n;
      }, `roundNumber`)),
      (Y = u((e, t) => {
        let n,
          r = t;
        for (let t of e) {
          if (n) {
            let e = ht(t, n);
            if (e === 0) return n;
            if (e < r) r -= e;
            else {
              let i = r / e;
              if (i <= 0) return n;
              if (i >= 1) return { x: t.x, y: t.y };
              if (i > 0 && i < 1)
                return {
                  x: Pt((1 - i) * n.x + i * t.x, 5),
                  y: Pt((1 - i) * n.y + i * t.y, 5),
                };
            }
          }
          n = t;
        }
        throw Error(`Could not find a suitable point for the given distance`);
      }, `calculatePoint`)),
      (Ft = u((e, t, r) => {
        (n.info(`our points ${JSON.stringify(t)}`),
          t[0] !== r && (t = t.reverse()));
        let i = Y(t, 25),
          a = e ? 10 : 5,
          o = Math.atan2(t[0].y - i.y, t[0].x - i.x),
          s = { x: 0, y: 0 };
        return (
          (s.x = Math.sin(o) * a + (t[0].x + i.x) / 2),
          (s.y = -Math.cos(o) * a + (t[0].y + i.y) / 2),
          s
        );
      }, `calcCardinalityPosition`)),
      u(vt, `calcTerminalLabelPosition`),
      u(yt, `getStylesFromArray`),
      (It = 0),
      (X = u(
        () => (
          It++,
          `id-` + Math.random().toString(36).substr(2, 12) + `-` + It
        ),
        `generateId`,
      )),
      u(bt, `makeRandomHex`),
      (Lt = u((e) => bt(e.length), `random`)),
      (Rt = u(function () {
        return {
          x: 0,
          y: 0,
          fill: void 0,
          anchor: `start`,
          style: `#666`,
          width: 100,
          height: 100,
          textMargin: 0,
          rx: 0,
          ry: 0,
          valign: void 0,
          text: ``,
        };
      }, `getTextObj`)),
      (zt = u(function (e, t) {
        let n = t.text.replace(f.lineBreakRegex, ` `),
          [, r] = $(t.fontSize),
          i = e.append(`text`);
        (i.attr(`x`, t.x),
          i.attr(`y`, t.y),
          i.style(`text-anchor`, t.anchor),
          i.style(`font-family`, t.fontFamily),
          i.style(`font-size`, r),
          i.style(`font-weight`, t.fontWeight),
          i.attr(`fill`, t.fill),
          t.class !== void 0 && i.attr(`class`, t.class));
        let a = i.append(`tspan`);
        return (
          a.attr(`x`, t.x + t.textMargin * 2),
          a.attr(`fill`, t.fill),
          a.text(n),
          i
        );
      }, `drawSimpleText`)),
      (Bt = K(
        (e, t, n) => {
          if (
            !e ||
            ((n = Object.assign(
              {
                fontSize: 12,
                fontWeight: 400,
                fontFamily: `Arial`,
                joinWith: `<br/>`,
              },
              n,
            )),
            f.lineBreakRegex.test(e))
          )
            return e;
          let r = e.split(` `).filter(Boolean),
            i = [],
            a = ``;
          return (
            r.forEach((e, o) => {
              let s = J(`${e} `, n),
                c = J(a, n);
              if (s > t) {
                let { hyphenatedStrings: r, remainingWord: o } = Vt(
                  e,
                  t,
                  `-`,
                  n,
                );
                (i.push(a, ...r), (a = o));
              } else
                c + s >= t
                  ? (i.push(a), (a = e))
                  : (a = [a, e].filter(Boolean).join(` `));
              o + 1 === r.length && i.push(a);
            }),
            i.filter((e) => e !== ``).join(n.joinWith)
          );
        },
        (e, t, n) =>
          `${e}${t}${n.fontSize}${n.fontWeight}${n.fontFamily}${n.joinWith}`,
      )),
      (Vt = K(
        (e, t, n = `-`, r) => {
          r = Object.assign(
            { fontSize: 12, fontWeight: 400, fontFamily: `Arial`, margin: 0 },
            r,
          );
          let i = [...e],
            a = [],
            o = ``;
          return (
            i.forEach((e, s) => {
              let c = `${o}${e}`;
              if (J(c, r) >= t) {
                let e = s + 1,
                  t = i.length === e,
                  r = `${c}${n}`;
                (a.push(t ? c : r), (o = ``));
              } else o = c;
            }),
            { hyphenatedStrings: a, remainingWord: o }
          );
        },
        (e, t, n = `-`, r) =>
          `${e}${t}${n}${r.fontSize}${r.fontWeight}${r.fontFamily}`,
      )),
      u(xt, `calculateTextHeight`),
      u(J, `calculateTextWidth`),
      (Z = K(
        (e, t) => {
          let {
            fontSize: n = 12,
            fontFamily: i = `Arial`,
            fontWeight: a = 400,
          } = t;
          if (!e) return { width: 0, height: 0 };
          let [, o] = $(n),
            s = [`sans-serif`, i],
            c = e.split(f.lineBreakRegex),
            l = [],
            ee = r(`body`);
          if (!ee.remove) return { width: 0, height: 0, lineHeight: 0 };
          let te = ee.append(`svg`);
          for (let e of s) {
            let t = 0,
              n = { width: 0, height: 0, lineHeight: 0 };
            for (let r of c) {
              let i = Rt();
              i.text = r || `​`;
              let s = zt(te, i)
                  .style(`font-size`, o)
                  .style(`font-weight`, a)
                  .style(`font-family`, e),
                c = (s._groups || s)[0][0].getBBox();
              if (c.width === 0 && c.height === 0)
                throw Error(`svg element not in render tree`);
              ((n.width = Math.round(Math.max(n.width, c.width))),
                (t = Math.round(c.height)),
                (n.height += t),
                (n.lineHeight = Math.round(Math.max(n.lineHeight, t))));
            }
            l.push(n);
          }
          return (
            te.remove(),
            l[
              isNaN(l[1].height) ||
              isNaN(l[1].width) ||
              isNaN(l[1].lineHeight) ||
              (l[0].height > l[1].height &&
                l[0].width > l[1].width &&
                l[0].lineHeight > l[1].lineHeight)
                ? 0
                : 1
            ]
          );
        },
        (e, t) => `${e}${t.fontSize}${t.fontWeight}${t.fontFamily}`,
      )),
      (Ht = class {
        constructor(e = !1, t) {
          ((this.count = 0),
            (this.count = t ? t.length : 0),
            (this.next = e ? () => this.count++ : () => Date.now()));
        }
        static {
          u(this, `InitIDGenerator`);
        }
      }),
      (Ut = u(function (e) {
        return (
          (Q ||= document.createElement(`div`)),
          (e = escape(e)
            .replace(/%26/g, `&`)
            .replace(/%23/g, `#`)
            .replace(/%3B/g, `;`)),
          (Q.innerHTML = e),
          unescape(Q.textContent)
        );
      }, `entityDecode`)),
      u(St, `isDetailedError`),
      (Wt = u((e, t, n, r) => {
        if (!r) return;
        let i = e.node()?.getBBox();
        i &&
          e
            .append(`text`)
            .text(r)
            .attr(`text-anchor`, `middle`)
            .attr(`x`, i.x + i.width / 2)
            .attr(`y`, -n)
            .attr(`class`, t);
      }, `insertTitle`)),
      ($ = u((e) => {
        if (typeof e == `number`) return [e, e + `px`];
        let t = parseInt(e ?? ``, 10);
        return Number.isNaN(t)
          ? [void 0, void 0]
          : e === String(t)
            ? [t, e + `px`]
            : [t, e];
      }, `parseFontSize`)),
      u(Ct, `cleanAndMerge`),
      (Gt = {
        assignWithDepth: be,
        wrapLabel: Bt,
        calculateTextHeight: xt,
        calculateTextWidth: J,
        calculateTextDimensions: Z,
        cleanAndMerge: Ct,
        detectInit: kt,
        detectDirective: At,
        isSubstringInArray: Mt,
        interpolateToCurve: pt,
        calcLabelPosition: _t,
        calcCardinalityPosition: Ft,
        calcTerminalLabelPosition: vt,
        formatUrl: mt,
        getStylesFromArray: yt,
        generateId: X,
        random: Lt,
        runFunc: Nt,
        entityDecode: Ut,
        insertTitle: Wt,
        isLabelCoordinateInPath: Tt,
        parseFontSize: $,
        InitIDGenerator: Ht,
      }),
      (Kt = u(function (e) {
        let t = e;
        return (
          (t = t.replace(/style.*:\S*#.*;/g, function (e) {
            return e.substring(0, e.length - 1);
          })),
          (t = t.replace(/classDef.*:\S*#.*;/g, function (e) {
            return e.substring(0, e.length - 1);
          })),
          (t = t.replace(/#\w+;/g, function (e) {
            let t = e.substring(1, e.length - 1);
            return /^\+?\d+$/.test(t) ? `ﬂ°°` + t + `¶ß` : `ﬂ°` + t + `¶ß`;
          })),
          t
        );
      }, `encodeEntities`)),
      (qt = u(function (e) {
        return e.replace(/ﬂ°°/g, `&#`).replace(/ﬂ°/g, `&`).replace(/¶ß/g, `;`);
      }, `decodeEntities`)),
      (Jt = u(
        (e, t, { counter: n = 0, prefix: r, suffix: i }, a) =>
          a || `${r ? `${r}_` : ``}${e}_${t}_${n}${i ? `_${i}` : ``}`,
        `getEdgeId`,
      )),
      u(wt, `handleUndefinedAttr`),
      u(Tt, `isLabelCoordinateInPath`));
  }))();
}
export {
  Ie as $,
  k as A,
  I as B,
  We as C,
  H as D,
  Ve as E,
  z as F,
  D as G,
  x as H,
  B as I,
  P as J,
  b as K,
  V as L,
  S as M,
  j as N,
  ze as O,
  T as P,
  v as Q,
  L as R,
  $e as S,
  He as T,
  A as U,
  E as V,
  y as W,
  M as X,
  F as Y,
  N as Z,
  Gt as _,
  qt as a,
  q as b,
  Jt as c,
  Yt as d,
  Pe as et,
  pt as f,
  jt as g,
  Lt as h,
  Ct as i,
  Ee as it,
  O as j,
  C as k,
  yt as l,
  $ as m,
  xt as n,
  g as nt,
  Kt as o,
  St as p,
  w as q,
  J as r,
  m as rt,
  X as s,
  Z as t,
  je as tt,
  wt as u,
  Bt as v,
  U as w,
  et as x,
  at as y,
  R as z,
};
//# sourceMappingURL=chunk-ICXQ74PX-2ec87746cbe8.js.map
