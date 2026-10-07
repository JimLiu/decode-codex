import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $t as t,
  B as n,
  Ct as r,
  E as i,
  Et as a,
  F as o,
  G as s,
  H as c,
  Ht as l,
  I as u,
  K as ee,
  L as te,
  Lt as ne,
  Mt as d,
  N as f,
  P as p,
  Qt as re,
  R as m,
  Rt as h,
  T as ie,
  Tt as ae,
  U as oe,
  V as se,
  Vt as ce,
  W as le,
  X as ue,
  Xt as g,
  Y as de,
  Yt as _,
  Zt as fe,
  _t as pe,
  at as me,
  b as he,
  bt as ge,
  cn as _e,
  dt as ve,
  en as ye,
  ft as be,
  gt as v,
  ht as xe,
  in as Se,
  jt as Ce,
  ln as we,
  lt as Te,
  ot as Ee,
  rn as De,
  sn as Oe,
  un as ke,
  ut as Ae,
  vt as je,
  wt as Me,
  y as Ne,
  yt as Pe,
  z as Fe,
} from "./union-2f12e2dfc01f.js";
var y, Ie;
function Le() {
  return (Le = e(() => {
    (_(),
      (y = Object.create),
      (Ie = (function () {
        function e() {}
        return function (t) {
          if (!g(t)) return {};
          if (y) return y(t);
          e.prototype = t;
          var n = new e();
          return ((e.prototype = void 0), n);
        };
      })()));
  }))();
}
function Re(e, t) {
  var n = -1,
    r = e.length;
  for (t ||= Array(r); ++n < r; ) t[n] = e[n];
  return t;
}
function b() {
  return (b = e(() => {}))();
}
function x(e, t, n) {
  t == `__proto__` && ce
    ? ce(e, t, { configurable: !0, enumerable: !0, value: n, writable: !0 })
    : (e[t] = n);
}
function S() {
  return (S = e(() => {
    l();
  }))();
}
function C(e, t, n) {
  var r = e[t];
  (!(ze.call(e, t) && Ce(r, n)) || (n === void 0 && !(t in e))) && x(e, t, n);
}
var ze;
function w() {
  return (w = e(() => {
    (S(), d(), (ze = Object.prototype.hasOwnProperty));
  }))();
}
function T(e, t, n, r) {
  var i = !n;
  n ||= {};
  for (var a = -1, o = t.length; ++a < o; ) {
    var s = t[a],
      c = r ? r(n[s], e[s], s, n, e) : void 0;
    (c === void 0 && (c = e[s]), i ? x(n, s, c) : C(n, s, c));
  }
  return n;
}
function E() {
  return (E = e(() => {
    (w(), S());
  }))();
}
function Be(e) {
  var t = [];
  if (e != null) for (var n in Object(e)) t.push(n);
  return t;
}
function Ve() {
  return (Ve = e(() => {}))();
}
function He(e) {
  if (!g(e)) return Be(e);
  var t = Me(e),
    n = [];
  for (var r in e) (r != `constructor` || (!t && Ue.call(e, r))) && n.push(r);
  return n;
}
var Ue;
function We() {
  return (We = e(() => {
    (_(), r(), Ve(), (Ue = Object.prototype.hasOwnProperty));
  }))();
}
function D(e) {
  return a(e) ? ve(e, !0) : He(e);
}
function O() {
  return (O = e(() => {
    (be(), We(), ae());
  }))();
}
var k;
function A() {
  return (A = e(() => {
    (Te(), (k = Ae(Object.getPrototypeOf, Object)));
  }))();
}
function Ge(e, t) {
  return e && T(t, Ee(t), e);
}
function Ke() {
  return (Ke = e(() => {
    (E(), me());
  }))();
}
function qe(e, t) {
  return e && T(t, D(t), e);
}
function Je() {
  return (Je = e(() => {
    (E(), O());
  }))();
}
function Ye(e, t) {
  if (t) return e.slice();
  var n = e.length,
    r = P ? P(n) : new e.constructor(n);
  return (e.copy(r), r);
}
var j, M, N, P;
function F() {
  return (F = e(() => {
    (we(),
      (j =
        typeof exports == `object` && exports && !exports.nodeType && exports),
      (M =
        j && typeof module == `object` && module && !module.nodeType && module),
      (N = M && M.exports === j ? ke.Buffer : void 0),
      (P = N ? N.allocUnsafe : void 0));
  }))();
}
function Xe(e, t) {
  return T(e, se(e), t);
}
function Ze() {
  return (Ze = e(() => {
    (E(), c());
  }))();
}
var I;
function L() {
  return (L = e(() => {
    (ue(),
      A(),
      c(),
      oe(),
      (I = Object.getOwnPropertySymbols
        ? function (e) {
            for (var t = []; e; ) (de(t, se(e)), (e = k(e)));
            return t;
          }
        : le));
  }))();
}
function Qe(e, t) {
  return T(e, I(e), t);
}
function $e() {
  return ($e = e(() => {
    (E(), L());
  }))();
}
function et(e) {
  return Fe(e, D, I);
}
function tt() {
  return (tt = e(() => {
    (n(), L(), O());
  }))();
}
function nt(e) {
  var t = e.length,
    n = new e.constructor(t);
  return (
    t &&
      typeof e[0] == `string` &&
      rt.call(e, `index`) &&
      ((n.index = e.index), (n.input = e.input)),
    n
  );
}
var rt;
function it() {
  return (it = e(() => {
    rt = Object.prototype.hasOwnProperty;
  }))();
}
function R(e) {
  var t = new e.constructor(e.byteLength);
  return (new f(t).set(new f(e)), t);
}
function z() {
  return (z = e(() => {
    p();
  }))();
}
function at(e, t) {
  var n = t ? R(e.buffer) : e.buffer;
  return new e.constructor(n, e.byteOffset, e.byteLength);
}
function ot() {
  return (ot = e(() => {
    z();
  }))();
}
function st(e) {
  var t = new e.constructor(e.source, ct.exec(e));
  return ((t.lastIndex = e.lastIndex), t);
}
var ct;
function lt() {
  return (lt = e(() => {
    ct = /\w*$/;
  }))();
}
function ut(e) {
  return V ? Object(V.call(e)) : {};
}
var B, V;
function dt() {
  return (dt = e(() => {
    (_e(), (B = Oe ? Oe.prototype : void 0), (V = B ? B.valueOf : void 0));
  }))();
}
function ft(e, t) {
  var n = t ? R(e.buffer) : e.buffer;
  return new e.constructor(n, e.byteOffset, e.length);
}
function H() {
  return (H = e(() => {
    z();
  }))();
}
function pt(e, t, n) {
  var r = e.constructor;
  switch (t) {
    case St:
      return R(e);
    case mt:
    case ht:
      return new r(+e);
    case Ct:
      return at(e, n);
    case wt:
    case Tt:
    case Et:
    case Dt:
    case Ot:
    case kt:
    case At:
    case jt:
    case Mt:
      return ft(e, n);
    case gt:
      return new r();
    case _t:
    case bt:
      return new r(e);
    case vt:
      return st(e);
    case yt:
      return new r();
    case xt:
      return ut(e);
  }
}
var mt, ht, gt, _t, vt, yt, bt, xt, St, Ct, wt, Tt, Et, Dt, Ot, kt, At, jt, Mt;
function Nt() {
  return (Nt = e(() => {
    (z(),
      ot(),
      lt(),
      dt(),
      H(),
      (mt = `[object Boolean]`),
      (ht = `[object Date]`),
      (gt = `[object Map]`),
      (_t = `[object Number]`),
      (vt = `[object RegExp]`),
      (yt = `[object Set]`),
      (bt = `[object String]`),
      (xt = `[object Symbol]`),
      (St = `[object ArrayBuffer]`),
      (Ct = `[object DataView]`),
      (wt = `[object Float32Array]`),
      (Tt = `[object Float64Array]`),
      (Et = `[object Int8Array]`),
      (Dt = `[object Int16Array]`),
      (Ot = `[object Int32Array]`),
      (kt = `[object Uint8Array]`),
      (At = `[object Uint8ClampedArray]`),
      (jt = `[object Uint16Array]`),
      (Mt = `[object Uint32Array]`));
  }))();
}
function Pt(e) {
  return typeof e.constructor == `function` && !Me(e) ? Ie(k(e)) : {};
}
function U() {
  return (U = e(() => {
    (Le(), A(), r());
  }))();
}
function Ft(e) {
  return Se(e) && o(e) == It;
}
var It;
function Lt() {
  return (Lt = e(() => {
    (u(), De(), (It = `[object Map]`));
  }))();
}
var W, Rt;
function zt() {
  return (zt = e(() => {
    (Lt(), je(), xe(), (W = v && v.isMap), (Rt = W ? pe(W) : Ft));
  }))();
}
function Bt(e) {
  return Se(e) && o(e) == Vt;
}
var Vt;
function Ht() {
  return (Ht = e(() => {
    (u(), De(), (Vt = `[object Set]`));
  }))();
}
var G, Ut;
function Wt() {
  return (Wt = e(() => {
    (Ht(), je(), xe(), (G = v && v.isSet), (Ut = G ? pe(G) : Bt));
  }))();
}
function K(e, t, n, r, i, a) {
  var c,
    l = t & Gt,
    u = t & Kt,
    ee = t & qt;
  if ((n && (c = i ? n(e, r, i, a) : n(e)), c !== void 0)) return c;
  if (!g(e)) return e;
  var d = re(e);
  if (d) {
    if (((c = nt(e)), !l)) return Re(e, c);
  } else {
    var f = o(e),
      p = f == J || f == Qt;
    if (ge(e)) return Ye(e, l);
    if (f == Y || f == q || (p && !i)) {
      if (((c = u || p ? {} : Pt(e)), !l))
        return u ? Qe(e, qe(c, e)) : Xe(e, Ge(c, e));
    } else {
      if (!Z[f]) return i ? e : {};
      c = pt(e, f, l);
    }
  }
  a ||= new s();
  var m = a.get(e);
  if (m) return m;
  (a.set(e, c),
    Ut(e)
      ? e.forEach(function (r) {
          c.add(K(r, t, n, r, e, a));
        })
      : Rt(e) &&
        e.forEach(function (r, i) {
          c.set(i, K(r, t, n, i, e, a));
        }));
  var h = d ? void 0 : (ee ? (u ? et : te) : u ? D : Ee)(e);
  return (
    ne(h || e, function (r, i) {
      (h && ((i = r), (r = e[i])), C(c, i, K(r, t, n, i, e, a)));
    }),
    c
  );
}
var Gt,
  Kt,
  qt,
  q,
  Jt,
  Yt,
  Xt,
  Zt,
  J,
  Qt,
  $t,
  en,
  Y,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  X,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  Z;
function _n() {
  return (_n = e(() => {
    (ee(),
      h(),
      w(),
      Ke(),
      Je(),
      F(),
      b(),
      Ze(),
      $e(),
      m(),
      tt(),
      u(),
      it(),
      Nt(),
      U(),
      fe(),
      Pe(),
      zt(),
      _(),
      Wt(),
      me(),
      O(),
      (Gt = 1),
      (Kt = 2),
      (qt = 4),
      (q = `[object Arguments]`),
      (Jt = `[object Array]`),
      (Yt = `[object Boolean]`),
      (Xt = `[object Date]`),
      (Zt = `[object Error]`),
      (J = `[object Function]`),
      (Qt = `[object GeneratorFunction]`),
      ($t = `[object Map]`),
      (en = `[object Number]`),
      (Y = `[object Object]`),
      (tn = `[object RegExp]`),
      (nn = `[object Set]`),
      (rn = `[object String]`),
      (an = `[object Symbol]`),
      (on = `[object WeakMap]`),
      (sn = `[object ArrayBuffer]`),
      (cn = `[object DataView]`),
      (ln = `[object Float32Array]`),
      (un = `[object Float64Array]`),
      (X = `[object Int8Array]`),
      (dn = `[object Int16Array]`),
      (fn = `[object Int32Array]`),
      (pn = `[object Uint8Array]`),
      (mn = `[object Uint8ClampedArray]`),
      (hn = `[object Uint16Array]`),
      (gn = `[object Uint32Array]`),
      (Z = {}),
      (Z[q] =
        Z[Jt] =
        Z[sn] =
        Z[cn] =
        Z[Yt] =
        Z[Xt] =
        Z[ln] =
        Z[un] =
        Z[X] =
        Z[dn] =
        Z[fn] =
        Z[$t] =
        Z[en] =
        Z[Y] =
        Z[tn] =
        Z[nn] =
        Z[rn] =
        Z[an] =
        Z[pn] =
        Z[mn] =
        Z[hn] =
        Z[gn] =
          !0),
      (Z[Zt] = Z[J] = Z[on] = !1));
  }))();
}
function vn(e, t) {
  var n = -1,
    r = a(e) ? Array(e.length) : [];
  return (
    Ne(e, function (e, i, a) {
      r[++n] = t(e, i, a);
    }),
    r
  );
}
function Q() {
  return (Q = e(() => {
    (he(), ae());
  }))();
}
function yn(e, n) {
  return (re(e) ? t : vn)(e, ie(n, 3));
}
function $() {
  return ($ = e(() => {
    (ye(), i(), Q(), fe());
  }))();
}
export {
  Re as C,
  S,
  T as _,
  K as a,
  w as b,
  U as c,
  Ye as d,
  F as f,
  D as g,
  O as h,
  Q as i,
  ft as l,
  A as m,
  yn as n,
  _n as o,
  k as p,
  vn as r,
  Pt as s,
  $ as t,
  H as u,
  E as v,
  b as w,
  x,
  C as y,
};
//# sourceMappingURL=map-3ea4bc6d7205.js.map
