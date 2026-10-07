import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ as t,
  $t as n,
  A as r,
  At as i,
  Bt as a,
  C as o,
  D as s,
  Dt as c,
  E as l,
  Et as u,
  F as d,
  Ft as f,
  G as p,
  Gt as ee,
  I as te,
  It as ne,
  J as re,
  Jt as m,
  K as ie,
  Kt as ae,
  M as oe,
  Mt as h,
  Nt as se,
  O as ce,
  Ot as g,
  Pt as le,
  Q as ue,
  Qt as _,
  S as de,
  St as fe,
  T as v,
  Tt as y,
  Xt as b,
  Yt as x,
  Z as pe,
  Zt as S,
  _ as me,
  _t as he,
  an as ge,
  at as _e,
  bt as ve,
  ct as ye,
  en as be,
  et as xe,
  g as Se,
  h as Ce,
  in as we,
  it as Te,
  j as Ee,
  jt as C,
  k as De,
  kt as Oe,
  ln as ke,
  mt as Ae,
  nn as w,
  nt as je,
  on as Me,
  ot as Ne,
  pt as Pe,
  q as Fe,
  qt as T,
  rn as Ie,
  rt as Le,
  st as Re,
  tn as E,
  tt as ze,
  un as Be,
  v as Ve,
  vt as He,
  w as Ue,
  x as We,
  xt as Ge,
  yt as Ke,
  zt as qe,
} from "./union-2f12e2dfc01f.js";
import {
  C as Je,
  S as Ye,
  _ as Xe,
  a as Ze,
  b as Qe,
  c as $e,
  d as et,
  f as tt,
  g as D,
  h as O,
  i as nt,
  l as rt,
  m as it,
  o as at,
  p as ot,
  r as st,
  s as ct,
  u as lt,
  v as ut,
  w as dt,
  x as ft,
  y as pt,
} from "./map-3ea4bc6d7205.js";
function mt(e) {
  for (var t = e.length; t-- && ht.test(e.charAt(t)); );
  return t;
}
var ht;
function gt() {
  return (gt = e(() => {
    ht = /\s/;
  }))();
}
function _t(e) {
  return e && e.slice(0, mt(e) + 1).replace(vt, ``);
}
var vt;
function yt() {
  return (yt = e(() => {
    (gt(), (vt = /^\s+/));
  }))();
}
function bt(e) {
  if (typeof e == `number`) return e;
  if (w(e)) return k;
  if (b(e)) {
    var t = typeof e.valueOf == `function` ? e.valueOf() : e;
    e = b(t) ? t + `` : t;
  }
  if (typeof e != `string`) return e === 0 ? e : +e;
  e = _t(e);
  var n = St.test(e);
  return n || Ct.test(e) ? wt(e.slice(2), n ? 2 : 8) : xt.test(e) ? k : +e;
}
var k, xt, St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    (yt(),
      x(),
      E(),
      (k = NaN),
      (xt = /^[-+]0x[0-9a-f]+$/i),
      (St = /^0b[01]+$/i),
      (Ct = /^0o[0-7]+$/i),
      (wt = parseInt));
  }))();
}
function A(e) {
  return e
    ? ((e = bt(e)),
      e === j || e === -j ? (e < 0 ? -1 : 1) * Et : e === e ? e : 0)
    : e === 0
      ? e
      : 0;
}
var j, Et;
function M() {
  return (M = e(() => {
    (Tt(), (j = 1 / 0), (Et = 17976931348623157e292));
  }))();
}
function Dt(e) {
  var t = A(e),
    n = t % 1;
  return t === t ? (n ? t - n : t) : 0;
}
function Ot() {
  return (Ot = e(() => {
    M();
  }))();
}
function N(e, t, n) {
  if (!b(n)) return !1;
  var r = typeof t;
  return (r == `number` ? u(n) && le(t, n.length) : r == `string` && t in n)
    ? C(n[t], e)
    : !1;
}
function P() {
  return (P = e(() => {
    (h(), y(), se(), x());
  }))();
}
function kt(e) {
  return c(function (t, n) {
    var r = -1,
      i = n.length,
      a = i > 1 ? n[i - 1] : void 0,
      o = i > 2 ? n[2] : void 0;
    for (
      a = e.length > 3 && typeof a == `function` ? (i--, a) : void 0,
        o && N(n[0], n[1], o) && ((a = i < 3 ? void 0 : a), (i = 1)),
        t = Object(t);
      ++r < i;

    ) {
      var s = n[r];
      s && e(t, s, r, a);
    }
    return t;
  });
}
function At() {
  return (At = e(() => {
    (g(), P());
  }))();
}
function jt(e) {
  return e != null && e.length ? Fe(e, 1) : [];
}
function F() {
  return (F = e(() => {
    re();
  }))();
}
function Mt(e) {
  return a(i(e, void 0, jt), e + ``);
}
function Nt() {
  return (Nt = e(() => {
    (F(), Oe(), qe());
  }))();
}
function Pt(e) {
  if (!we(e) || ge(e) != Ft) return !1;
  var t = ot(e);
  if (t === null) return !0;
  var n = Rt.call(t, `constructor`) && t.constructor;
  return typeof n == `function` && n instanceof n && I.call(n) == zt;
}
var Ft, It, Lt, I, Rt, zt;
function Bt() {
  return (Bt = e(() => {
    (Me(),
      it(),
      Ie(),
      (Ft = `[object Object]`),
      (It = Function.prototype),
      (Lt = Object.prototype),
      (I = It.toString),
      (Rt = Lt.hasOwnProperty),
      (zt = I.call(Object)));
  }))();
}
function Vt(e) {
  return Ht.test(e);
}
var Ht;
function Ut() {
  return (Ut = e(() => {
    Ht = RegExp(
      `[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]`,
    );
  }))();
}
function Wt(e) {
  return Ze(e, Gt | Kt);
}
var Gt, Kt;
function qt() {
  return (qt = e(() => {
    (at(), (Gt = 1), (Kt = 4));
  }))();
}
var Jt;
function Yt() {
  return (Yt = e(() => {
    (ke(),
      (Jt = function () {
        return Be.Date.now();
      }));
  }))();
}
var L, Xt, Zt;
function Qt() {
  return (Qt = e(() => {
    (g(),
      h(),
      P(),
      O(),
      (L = Object.prototype),
      (Xt = L.hasOwnProperty),
      (Zt = c(function (e, t) {
        e = Object(e);
        var n = -1,
          r = t.length,
          i = r > 2 ? t[2] : void 0;
        for (i && N(t[0], t[1], i) && (r = 1); ++n < r; )
          for (var a = t[n], o = D(a), s = -1, c = o.length; ++s < c; ) {
            var l = o[s],
              u = e[l];
            (u === void 0 || (C(u, L[l]) && !Xt.call(e, l))) && (e[l] = a[l]);
          }
        return e;
      })));
  }))();
}
function R(e, t, n) {
  ((n !== void 0 && !C(e[t], n)) || (n === void 0 && !(t in e))) && ft(e, t, n);
}
function z() {
  return (z = e(() => {
    (Ye(), h());
  }))();
}
function B(e, t) {
  if ((t !== `constructor` || typeof e[t] != `function`) && t != `__proto__`)
    return e[t];
}
function V() {
  return (V = e(() => {}))();
}
function $t(e) {
  return Xe(e, D(e));
}
function en() {
  return (en = e(() => {
    (ut(), O());
  }))();
}
function tn(e, t, n, r, i, a, o) {
  var s = B(e, n),
    c = B(t, n),
    l = o.get(c);
  if (l) {
    R(e, n, l);
    return;
  }
  var u = a ? a(s, c, n + ``, e, t, o) : void 0,
    d = u === void 0;
  if (d) {
    var f = _(c),
      p = !f && ve(c),
      ee = !f && !p && Ae(c);
    ((u = c),
      f || p || ee
        ? _(s)
          ? (u = s)
          : Ve(s)
            ? (u = Je(s))
            : p
              ? ((d = !1), (u = et(c, !0)))
              : ee
                ? ((d = !1), (u = rt(c, !0)))
                : (u = [])
        : Pt(c) || fe(c)
          ? ((u = s), fe(s) ? (u = $t(s)) : (!b(s) || ae(s)) && (u = ct(c)))
          : (d = !1));
  }
  (d && (o.set(c, u), i(u, c, r, a, o), o.delete(c)), R(e, n, u));
}
function nn() {
  return (nn = e(() => {
    (z(),
      tt(),
      lt(),
      dt(),
      $e(),
      Ge(),
      S(),
      me(),
      Ke(),
      ee(),
      x(),
      Bt(),
      Pe(),
      V(),
      en());
  }))();
}
function rn(e, t, n, r, i) {
  e !== t &&
    o(
      t,
      function (a, o) {
        if (((i ||= new p()), b(a))) tn(e, t, o, n, rn, r, i);
        else {
          var s = r ? r(B(e, o), a, o + ``, e, t, i) : void 0;
          (s === void 0 && (s = a), R(e, o, s));
        }
      },
      D,
    );
}
function an() {
  return (an = e(() => {
    (ie(), z(), Ue(), nn(), x(), O(), V());
  }))();
}
function on(e) {
  var t = e == null ? 0 : e.length;
  return t ? e[t - 1] : void 0;
}
function sn() {
  return (sn = e(() => {}))();
}
function cn(e) {
  return function (t, n, r) {
    var i = Object(t);
    if (!u(t)) {
      var a = v(n, 3);
      ((t = Ne(t)),
        (n = function (e) {
          return a(i[e], e, i);
        }));
    }
    var o = e(t, n, r);
    return o > -1 ? i[a ? t[o] : o] : void 0;
  };
}
function ln() {
  return (ln = e(() => {
    (l(), y(), _e());
  }))();
}
function un(e, t, n) {
  var r = e == null ? 0 : e.length;
  if (!r) return -1;
  var i = n == null ? 0 : Dt(n);
  return (i < 0 && (i = dn(r + i, 0)), f(e, v(t, 3), i));
}
var dn;
function fn() {
  return (fn = e(() => {
    (ne(), l(), Ot(), (dn = Math.max));
  }))();
}
var pn;
function mn() {
  return (mn = e(() => {
    (ln(), fn(), (pn = cn(un)));
  }))();
}
function hn(e, t) {
  return e == null ? e : o(e, Ce(t), D);
}
function gn() {
  return (gn = e(() => {
    (Ue(), Se(), O());
  }))();
}
function _n(e, t) {
  return e && We(e, Ce(t));
}
function vn() {
  return (vn = e(() => {
    (de(), Se());
  }))();
}
function yn(e, t) {
  return e > t;
}
function bn() {
  return (bn = e(() => {}))();
}
function xn(e, t) {
  return e != null && Sn.call(e, t);
}
var Sn;
function Cn() {
  return (Cn = e(() => {
    Sn = Object.prototype.hasOwnProperty;
  }))();
}
function wn(e, t) {
  return e != null && Ee(e, t, xn);
}
function Tn() {
  return (Tn = e(() => {
    (Cn(), oe());
  }))();
}
function En(e) {
  return typeof e == `string` || (!_(e) && we(e) && ge(e) == Dn);
}
var Dn;
function On() {
  return (On = e(() => {
    (Me(), S(), Ie(), (Dn = `[object String]`));
  }))();
}
function kn(e, t) {
  return e < t;
}
function H() {
  return (H = e(() => {}))();
}
function An(e, t) {
  var n = {};
  return (
    (t = v(t, 3)),
    We(e, function (e, r, i) {
      ft(n, r, t(e, r, i));
    }),
    n
  );
}
function jn() {
  return (jn = e(() => {
    (Ye(), de(), l());
  }))();
}
function U(e, t, n) {
  for (var r = -1, i = e.length; ++r < i; ) {
    var a = e[r],
      o = t(a);
    if (o != null && (s === void 0 ? o === o && !w(o) : n(o, s)))
      var s = o,
        c = a;
  }
  return c;
}
function W() {
  return (W = e(() => {
    E();
  }))();
}
function Mn(e) {
  return e && e.length ? U(e, T, yn) : void 0;
}
function Nn() {
  return (Nn = e(() => {
    (W(), bn(), m());
  }))();
}
var Pn;
function Fn() {
  return (Fn = e(() => {
    (an(),
      At(),
      (Pn = kt(function (e, t, n) {
        rn(e, t, n);
      })));
  }))();
}
function In(e) {
  return e && e.length ? U(e, T, kn) : void 0;
}
function Ln() {
  return (Ln = e(() => {
    (W(), H(), m());
  }))();
}
function Rn(e, t) {
  return e && e.length ? U(e, v(t, 2), kn) : void 0;
}
function zn() {
  return (zn = e(() => {
    (W(), l(), H());
  }))();
}
function Bn(e, t, n, r) {
  if (!b(e)) return e;
  t = ze(t, e);
  for (var i = -1, a = t.length, o = a - 1, s = e; s != null && ++i < a; ) {
    var c = xe(t[i]),
      l = n;
    if (c === `__proto__` || c === `constructor` || c === `prototype`) return e;
    if (i != o) {
      var u = s[c];
      ((l = r ? r(u, c, s) : void 0),
        l === void 0 && (l = b(u) ? u : le(t[i + 1]) ? [] : {}));
    }
    (pt(s, c, l), (s = s[c]));
  }
  return e;
}
function Vn() {
  return (Vn = e(() => {
    (Qe(), je(), se(), x(), t());
  }))();
}
function Hn(e, t, n) {
  for (var r = -1, i = t.length, a = {}; ++r < i; ) {
    var o = t[r],
      s = pe(e, o);
    n(s, o) && Bn(a, ze(o, e), s);
  }
  return a;
}
function Un() {
  return (Un = e(() => {
    (ue(), Vn(), je());
  }))();
}
function Wn(e, t) {
  var n = e.length;
  for (e.sort(t); n--; ) e[n] = e[n].value;
  return e;
}
function Gn() {
  return (Gn = e(() => {}))();
}
function Kn(e, t) {
  if (e !== t) {
    var n = e !== void 0,
      r = e === null,
      i = e === e,
      a = w(e),
      o = t !== void 0,
      s = t === null,
      c = t === t,
      l = w(t);
    if (
      (!s && !l && !a && e > t) ||
      (a && o && c && !s && !l) ||
      (r && o && c) ||
      (!n && c) ||
      !i
    )
      return 1;
    if (
      (!r && !a && !l && e < t) ||
      (l && n && i && !r && !a) ||
      (s && n && i) ||
      (!o && i) ||
      !c
    )
      return -1;
  }
  return 0;
}
function qn() {
  return (qn = e(() => {
    E();
  }))();
}
function Jn(e, t, n) {
  for (
    var r = -1, i = e.criteria, a = t.criteria, o = i.length, s = n.length;
    ++r < o;

  ) {
    var c = Kn(i[r], a[r]);
    if (c) return r >= s ? c : c * (n[r] == `desc` ? -1 : 1);
  }
  return e.index - t.index;
}
function Yn() {
  return (Yn = e(() => {
    qn();
  }))();
}
function Xn(e, t, r) {
  t = t.length
    ? n(t, function (e) {
        return _(e)
          ? function (t) {
              return pe(t, e.length === 1 ? e[0] : e);
            }
          : e;
      })
    : [T];
  var i = -1;
  return (
    (t = n(t, he(v))),
    Wn(
      st(e, function (e, r, a) {
        return {
          criteria: n(t, function (t) {
            return t(e);
          }),
          index: ++i,
          value: e,
        };
      }),
      function (e, t) {
        return Jn(e, t, r);
      },
    )
  );
}
function Zn() {
  return (Zn = e(() => {
    (be(), ue(), l(), nt(), Gn(), He(), Yn(), m(), S());
  }))();
}
var Qn;
function $n() {
  return ($n = e(() => {
    (ce(), (Qn = s(`length`)));
  }))();
}
function er(e) {
  for (var t = ($.lastIndex = 0); $.test(e); ) ++t;
  return t;
}
var G, tr, nr, rr, K, q, ir, J, Y, X, ar, Z, Q, or, sr, cr, $;
function lr() {
  return (lr = e(() => {
    ((G = `\\ud800-\\udfff`),
      (tr = `\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff`),
      (nr = `\\ufe0e\\ufe0f`),
      (rr = `[` + G + `]`),
      (K = `[` + tr + `]`),
      (q = `\\ud83c[\\udffb-\\udfff]`),
      (ir = `(?:` + K + `|` + q + `)`),
      (J = `[^` + G + `]`),
      (Y = `(?:\\ud83c[\\udde6-\\uddff]){2}`),
      (X = `[\\ud800-\\udbff][\\udc00-\\udfff]`),
      (ar = `\\u200d`),
      (Z = ir + `?`),
      (Q = `[` + nr + `]?`),
      (or = `(?:` + ar + `(?:` + [J, Y, X].join(`|`) + `)` + Q + Z + `)*`),
      (sr = Q + Z + or),
      (cr = `(?:` + [J + K + `?`, K, Y, X, rr].join(`|`) + `)`),
      ($ = RegExp(q + `(?=` + q + `)|` + cr + sr, `g`)));
  }))();
}
function ur(e) {
  return Vt(e) ? er(e) : Qn(e);
}
function dr() {
  return (dr = e(() => {
    ($n(), Ut(), lr());
  }))();
}
function fr(e, t) {
  return Hn(e, t, function (t, n) {
    return De(e, n);
  });
}
function pr() {
  return (pr = e(() => {
    (Un(), r());
  }))();
}
var mr;
function hr() {
  return (hr = e(() => {
    (pr(),
      Nt(),
      (mr = Mt(function (e, t) {
        return e == null ? {} : fr(e, t);
      })));
  }))();
}
function gr(e, t, n, r) {
  for (var i = -1, a = vr(_r((t - e) / (n || 1)), 0), o = Array(a); a--; )
    ((o[r ? a : ++i] = e), (e += n));
  return o;
}
var _r, vr;
function yr() {
  return (yr = e(() => {
    ((_r = Math.ceil), (vr = Math.max));
  }))();
}
function br(e) {
  return function (t, n, r) {
    return (
      r && typeof r != `number` && N(t, n, r) && (n = r = void 0),
      (t = A(t)),
      n === void 0 ? ((n = t), (t = 0)) : (n = A(n)),
      (r = r === void 0 ? (t < n ? 1 : -1) : A(r)),
      gr(t, n, r, e)
    );
  };
}
function xr() {
  return (xr = e(() => {
    (yr(), P(), M());
  }))();
}
var Sr;
function Cr() {
  return (Cr = e(() => {
    (xr(), (Sr = br()));
  }))();
}
function wr(e) {
  if (e == null) return 0;
  if (u(e)) return En(e) ? ur(e) : e.length;
  var t = d(e);
  return t == Tr || t == Er ? e.size : Re(e).length;
}
var Tr, Er;
function Dr() {
  return (Dr = e(() => {
    (ye(), te(), y(), On(), dr(), (Tr = `[object Map]`), (Er = `[object Set]`));
  }))();
}
var Or;
function kr() {
  return (kr = e(() => {
    (re(),
      Zn(),
      g(),
      P(),
      (Or = c(function (e, t) {
        if (e == null) return [];
        var n = t.length;
        return (
          n > 1 && N(e, t[0], t[1])
            ? (t = [])
            : n > 2 && N(t[0], t[1], t[2]) && (t = [t[0]]),
          Xn(e, Fe(t, 1), [])
        );
      })));
  }))();
}
function Ar(e) {
  var t = ++jr;
  return Te(e) + t;
}
var jr;
function Mr() {
  return (Mr = e(() => {
    (Le(), (jr = 0));
  }))();
}
function Nr(e, t, n) {
  for (var r = -1, i = e.length, a = t.length, o = {}; ++r < i; ) {
    var s = r < a ? t[r] : void 0;
    n(o, e[r], s);
  }
  return o;
}
function Pr() {
  return (Pr = e(() => {}))();
}
function Fr(e, t) {
  return Nr(e || [], t || [], pt);
}
function Ir() {
  return (Ir = e(() => {
    (Qe(), Pr());
  }))();
}
export {
  mn as A,
  F as B,
  wn as C,
  hn as D,
  vn as E,
  Yt as F,
  Jt as I,
  Wt as L,
  on as M,
  Zt as N,
  gn as O,
  Qt as P,
  qt as R,
  An as S,
  _n as T,
  Fn as _,
  kr as a,
  Mn as b,
  wr as c,
  hr as d,
  mr as f,
  In as g,
  Ln as h,
  Ar as i,
  sn as j,
  pn as k,
  Cr as l,
  Rn as m,
  Fr as n,
  Or as o,
  zn as p,
  Mr as r,
  Dr as s,
  Ir as t,
  Sr as u,
  Pn as v,
  Tn as w,
  jn as x,
  Nn as y,
  jt as z,
};
//# sourceMappingURL=zipObject-b39425e8947b.js.map
