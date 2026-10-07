import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  E as t,
  T as n,
  _ as r,
  l as i,
  o as a,
  s as o,
  v as s,
} from "./linear-679e303fb101.js";
import { n as c } from "./nice-2b3cc20611af.js";
import { n as l } from "./init-cd6c1f803e47.js";
function u(e, t, n, r) {
  function i(t) {
    return (e((t = arguments.length === 0 ? new Date() : new Date(+t))), t);
  }
  return (
    (i.floor = (t) => (e((t = new Date(+t))), t)),
    (i.ceil = (n) => (e((n = new Date(n - 1))), t(n, 1), e(n), n)),
    (i.round = (e) => {
      let t = i(e),
        n = i.ceil(e);
      return e - t < n - e ? t : n;
    }),
    (i.offset = (e, n) => (
      t((e = new Date(+e)), n == null ? 1 : Math.floor(n)),
      e
    )),
    (i.range = (n, r, a) => {
      let o = [];
      if (
        ((n = i.ceil(n)),
        (a = a == null ? 1 : Math.floor(a)),
        !(n < r) || !(a > 0))
      )
        return o;
      let s;
      do (o.push((s = new Date(+n))), t(n, a), e(n));
      while (s < n && n < r);
      return o;
    }),
    (i.filter = (n) =>
      u(
        (t) => {
          if (t >= t) for (; e(t), !n(t); ) t.setTime(t - 1);
        },
        (e, r) => {
          if (e >= e) {
            if (r < 0) for (; ++r <= 0; ) for (; t(e, -1), !n(e); );
            else for (; --r >= 0; ) for (; t(e, 1), !n(e); );
          }
        },
      )),
    n &&
      ((i.count = (t, r) => (
        d.setTime(+t),
        f.setTime(+r),
        e(d),
        e(f),
        Math.floor(n(d, f))
      )),
      (i.every = (e) => (
        (e = Math.floor(e)),
        !isFinite(e) || !(e > 0)
          ? null
          : e > 1
            ? i.filter(
                r ? (t) => r(t) % e === 0 : (t) => i.count(0, t) % e === 0,
              )
            : i
      ))),
    i
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = new Date()), (f = new Date()));
  }))();
}
var m;
function h() {
  return (h = e(() => {
    (p(),
      (m = u(
        () => {},
        (e, t) => {
          e.setTime(+e + t);
        },
        (e, t) => t - e,
      )),
      (m.every = (e) => (
        (e = Math.floor(e)),
        !isFinite(e) || !(e > 0)
          ? null
          : e > 1
            ? u(
                (t) => {
                  t.setTime(Math.floor(t / e) * e);
                },
                (t, n) => {
                  t.setTime(+t + n * e);
                },
                (t, n) => (n - t) / e,
              )
            : m
      )),
      m.range);
  }))();
}
var g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    ((g = 1e3),
      (_ = g * 60),
      (v = _ * 60),
      (y = v * 24),
      (b = y * 7),
      (x = y * 30),
      (S = y * 365));
  }))();
}
var w;
function T() {
  return (T = e(() => {
    (p(),
      C(),
      (w = u(
        (e) => {
          e.setTime(e - e.getMilliseconds());
        },
        (e, t) => {
          e.setTime(+e + t * g);
        },
        (e, t) => (t - e) / g,
        (e) => e.getUTCSeconds(),
      )),
      w.range);
  }))();
}
var E, D;
function O() {
  return (O = e(() => {
    (p(),
      C(),
      (E = u(
        (e) => {
          e.setTime(e - e.getMilliseconds() - e.getSeconds() * g);
        },
        (e, t) => {
          e.setTime(+e + t * _);
        },
        (e, t) => (t - e) / _,
        (e) => e.getMinutes(),
      )),
      E.range,
      (D = u(
        (e) => {
          e.setUTCSeconds(0, 0);
        },
        (e, t) => {
          e.setTime(+e + t * _);
        },
        (e, t) => (t - e) / _,
        (e) => e.getUTCMinutes(),
      )),
      D.range);
  }))();
}
var k, A;
function j() {
  return (j = e(() => {
    (p(),
      C(),
      (k = u(
        (e) => {
          e.setTime(
            e - e.getMilliseconds() - e.getSeconds() * g - e.getMinutes() * _,
          );
        },
        (e, t) => {
          e.setTime(+e + t * v);
        },
        (e, t) => (t - e) / v,
        (e) => e.getHours(),
      )),
      k.range,
      (A = u(
        (e) => {
          e.setUTCMinutes(0, 0, 0);
        },
        (e, t) => {
          e.setTime(+e + t * v);
        },
        (e, t) => (t - e) / v,
        (e) => e.getUTCHours(),
      )),
      A.range);
  }))();
}
var M, N, ee;
function P() {
  return (P = e(() => {
    (p(),
      C(),
      (M = u(
        (e) => e.setHours(0, 0, 0, 0),
        (e, t) => e.setDate(e.getDate() + t),
        (e, t) =>
          (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * _) / y,
        (e) => e.getDate() - 1,
      )),
      M.range,
      (N = u(
        (e) => {
          e.setUTCHours(0, 0, 0, 0);
        },
        (e, t) => {
          e.setUTCDate(e.getUTCDate() + t);
        },
        (e, t) => (t - e) / y,
        (e) => e.getUTCDate() - 1,
      )),
      N.range,
      (ee = u(
        (e) => {
          e.setUTCHours(0, 0, 0, 0);
        },
        (e, t) => {
          e.setUTCDate(e.getUTCDate() + t);
        },
        (e, t) => (t - e) / y,
        (e) => Math.floor(e / y),
      )),
      ee.range);
  }))();
}
function F(e) {
  return u(
    (t) => {
      (t.setDate(t.getDate() - ((t.getDay() + 7 - e) % 7)),
        t.setHours(0, 0, 0, 0));
    },
    (e, t) => {
      e.setDate(e.getDate() + t * 7);
    },
    (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * _) / b,
  );
}
function I(e) {
  return u(
    (t) => {
      (t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 7 - e) % 7)),
        t.setUTCHours(0, 0, 0, 0));
    },
    (e, t) => {
      e.setUTCDate(e.getUTCDate() + t * 7);
    },
    (e, t) => (t - e) / b,
  );
}
var L, R, te, ne, z, re, ie, B, V, ae, oe, H, se, ce;
function U() {
  return (U = e(() => {
    (p(),
      C(),
      (L = F(0)),
      (R = F(1)),
      (te = F(2)),
      (ne = F(3)),
      (z = F(4)),
      (re = F(5)),
      (ie = F(6)),
      L.range,
      R.range,
      te.range,
      ne.range,
      z.range,
      re.range,
      ie.range,
      (B = I(0)),
      (V = I(1)),
      (ae = I(2)),
      (oe = I(3)),
      (H = I(4)),
      (se = I(5)),
      (ce = I(6)),
      B.range,
      V.range,
      ae.range,
      oe.range,
      H.range,
      se.range,
      ce.range);
  }))();
}
var W, le;
function ue() {
  return (ue = e(() => {
    (p(),
      (W = u(
        (e) => {
          (e.setDate(1), e.setHours(0, 0, 0, 0));
        },
        (e, t) => {
          e.setMonth(e.getMonth() + t);
        },
        (e, t) =>
          t.getMonth() -
          e.getMonth() +
          (t.getFullYear() - e.getFullYear()) * 12,
        (e) => e.getMonth(),
      )),
      W.range,
      (le = u(
        (e) => {
          (e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0));
        },
        (e, t) => {
          e.setUTCMonth(e.getUTCMonth() + t);
        },
        (e, t) =>
          t.getUTCMonth() -
          e.getUTCMonth() +
          (t.getUTCFullYear() - e.getUTCFullYear()) * 12,
        (e) => e.getUTCMonth(),
      )),
      le.range);
  }))();
}
var G, K;
function q() {
  return (q = e(() => {
    (p(),
      (G = u(
        (e) => {
          (e.setMonth(0, 1), e.setHours(0, 0, 0, 0));
        },
        (e, t) => {
          e.setFullYear(e.getFullYear() + t);
        },
        (e, t) => t.getFullYear() - e.getFullYear(),
        (e) => e.getFullYear(),
      )),
      (G.every = (e) =>
        !isFinite((e = Math.floor(e))) || !(e > 0)
          ? null
          : u(
              (t) => {
                (t.setFullYear(Math.floor(t.getFullYear() / e) * e),
                  t.setMonth(0, 1),
                  t.setHours(0, 0, 0, 0));
              },
              (t, n) => {
                t.setFullYear(t.getFullYear() + n * e);
              },
            )),
      G.range,
      (K = u(
        (e) => {
          (e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0));
        },
        (e, t) => {
          e.setUTCFullYear(e.getUTCFullYear() + t);
        },
        (e, t) => t.getUTCFullYear() - e.getUTCFullYear(),
        (e) => e.getUTCFullYear(),
      )),
      (K.every = (e) =>
        !isFinite((e = Math.floor(e))) || !(e > 0)
          ? null
          : u(
              (t) => {
                (t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e),
                  t.setUTCMonth(0, 1),
                  t.setUTCHours(0, 0, 0, 0));
              },
              (t, n) => {
                t.setUTCFullYear(t.getUTCFullYear() + n * e);
              },
            )),
      K.range);
  }))();
}
function de(e, t, r, i, a, o) {
  let c = [
    [w, 1, g],
    [w, 5, 5 * g],
    [w, 15, 15 * g],
    [w, 30, 30 * g],
    [o, 1, _],
    [o, 5, 5 * _],
    [o, 15, 15 * _],
    [o, 30, 30 * _],
    [a, 1, v],
    [a, 3, 3 * v],
    [a, 6, 6 * v],
    [a, 12, 12 * v],
    [i, 1, y],
    [i, 2, 2 * y],
    [r, 1, b],
    [t, 1, x],
    [t, 3, 3 * x],
    [e, 1, S],
  ];
  function l(e, t, n) {
    let r = t < e;
    r && ([e, t] = [t, e]);
    let i = n && typeof n.range == `function` ? n : u(e, t, n),
      a = i ? i.range(e, +t + 1) : [];
    return r ? a.reverse() : a;
  }
  function u(t, r, i) {
    let a = Math.abs(r - t) / i,
      o = n(([, , e]) => e).right(c, a);
    if (o === c.length) return e.every(s(t / S, r / S, i));
    if (o === 0) return m.every(Math.max(s(t, r, i), 1));
    let [l, u] = c[a / c[o - 1][2] < c[o][2] / a ? o - 1 : o];
    return l.every(u);
  }
  return [l, u];
}
var fe, pe, me, he;
function ge() {
  return (ge = e(() => {
    (t(),
      r(),
      C(),
      h(),
      T(),
      O(),
      j(),
      P(),
      U(),
      ue(),
      q(),
      ([fe, pe] = de(K, le, B, ee, A, D)),
      ([me, he] = de(G, W, L, M, k, E)));
  }))();
}
function _e(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return (t.setFullYear(e.y), t);
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function ve(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return (t.setUTCFullYear(e.y), t);
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function J(e, t, n) {
  return { y: e, m: t, d: n, H: 0, M: 0, S: 0, L: 0 };
}
function ye(e) {
  var t = e.dateTime,
    n = e.date,
    r = e.time,
    i = e.periods,
    a = e.days,
    o = e.shortDays,
    s = e.months,
    c = e.shortMonths,
    l = X(i),
    u = Z(i),
    d = X(a),
    f = Z(a),
    p = X(o),
    m = Z(o),
    h = X(s),
    g = Z(s),
    _ = X(c),
    v = Z(c),
    y = {
      a: P,
      A: F,
      b: I,
      B: L,
      c: null,
      d: Ve,
      e: Ve,
      f: Ke,
      g: rt,
      G: at,
      H: He,
      I: Ue,
      j: We,
      L: Ge,
      m: qe,
      M: Je,
      p: te,
      q: ne,
      Q: Ot,
      s: kt,
      S: Ye,
      u: Xe,
      U: Ze,
      V: $e,
      w: et,
      W: tt,
      x: null,
      X: null,
      y: nt,
      Y: it,
      Z: ot,
      "%": Dt,
    },
    b = {
      a: z,
      A: re,
      b: ie,
      B,
      c: null,
      d: st,
      e: st,
      f: ft,
      g: Ct,
      G: Tt,
      H: ct,
      I: lt,
      j: ut,
      L: dt,
      m: pt,
      M: mt,
      p: ae,
      q: oe,
      Q: Ot,
      s: kt,
      S: ht,
      u: gt,
      U: _t,
      V: yt,
      w: bt,
      W: xt,
      x: null,
      X: null,
      y: St,
      Y: wt,
      Z: Et,
      "%": Dt,
    },
    x = {
      a: E,
      A: D,
      b: O,
      B: k,
      c: A,
      d: je,
      e: je,
      f: Le,
      g: De,
      G: Ee,
      H: Ne,
      I: Ne,
      j: Me,
      L: Ie,
      m: Ae,
      M: Pe,
      p: T,
      q: ke,
      Q: ze,
      s: Be,
      S: Fe,
      u: Se,
      U: Ce,
      V: we,
      w: xe,
      W: Te,
      x: j,
      X: ee,
      y: De,
      Y: Ee,
      Z: Oe,
      "%": Re,
    };
  ((y.x = S(n, y)),
    (y.X = S(r, y)),
    (y.c = S(t, y)),
    (b.x = S(n, b)),
    (b.X = S(r, b)),
    (b.c = S(t, b)));
  function S(e, t) {
    return function (n) {
      var r = [],
        i = -1,
        a = 0,
        o = e.length,
        s,
        c,
        l;
      for (n instanceof Date || (n = new Date(+n)); ++i < o; )
        e.charCodeAt(i) === 37 &&
          (r.push(e.slice(a, i)),
          (c = At[(s = e.charAt(++i))]) == null
            ? (c = s === `e` ? ` ` : `0`)
            : (s = e.charAt(++i)),
          (l = t[s]) && (s = l(n, c)),
          r.push(s),
          (a = i + 1));
      return (r.push(e.slice(a, i)), r.join(``));
    };
  }
  function C(e, t) {
    return function (n) {
      var r = J(1900, void 0, 1),
        i = w(r, e, (n += ``), 0),
        a,
        o;
      if (i != n.length) return null;
      if (`Q` in r) return new Date(r.Q);
      if (`s` in r) return new Date(r.s * 1e3 + (`L` in r ? r.L : 0));
      if (
        (t && !(`Z` in r) && (r.Z = 0),
        `p` in r && (r.H = (r.H % 12) + r.p * 12),
        r.m === void 0 && (r.m = `q` in r ? r.q : 0),
        `V` in r)
      ) {
        if (r.V < 1 || r.V > 53) return null;
        (`w` in r || (r.w = 1),
          `Z` in r
            ? ((a = ve(J(r.y, 0, 1))),
              (o = a.getUTCDay()),
              (a = o > 4 || o === 0 ? V.ceil(a) : V(a)),
              (a = N.offset(a, (r.V - 1) * 7)),
              (r.y = a.getUTCFullYear()),
              (r.m = a.getUTCMonth()),
              (r.d = a.getUTCDate() + ((r.w + 6) % 7)))
            : ((a = _e(J(r.y, 0, 1))),
              (o = a.getDay()),
              (a = o > 4 || o === 0 ? R.ceil(a) : R(a)),
              (a = M.offset(a, (r.V - 1) * 7)),
              (r.y = a.getFullYear()),
              (r.m = a.getMonth()),
              (r.d = a.getDate() + ((r.w + 6) % 7))));
      } else
        (`W` in r || `U` in r) &&
          (`w` in r || (r.w = `u` in r ? r.u % 7 : +(`W` in r)),
          (o =
            `Z` in r
              ? ve(J(r.y, 0, 1)).getUTCDay()
              : _e(J(r.y, 0, 1)).getDay()),
          (r.m = 0),
          (r.d =
            `W` in r
              ? ((r.w + 6) % 7) + r.W * 7 - ((o + 5) % 7)
              : r.w + r.U * 7 - ((o + 6) % 7)));
      return `Z` in r
        ? ((r.H += (r.Z / 100) | 0), (r.M += r.Z % 100), ve(r))
        : _e(r);
    };
  }
  function w(e, t, n, r) {
    for (var i = 0, a = t.length, o = n.length, s, c; i < a; ) {
      if (r >= o) return -1;
      if (((s = t.charCodeAt(i++)), s === 37)) {
        if (
          ((s = t.charAt(i++)),
          (c = x[s in At ? t.charAt(i++) : s]),
          !c || (r = c(e, n, r)) < 0)
        )
          return -1;
      } else if (s != n.charCodeAt(r++)) return -1;
    }
    return r;
  }
  function T(e, t, n) {
    var r = l.exec(t.slice(n));
    return r ? ((e.p = u.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function E(e, t, n) {
    var r = p.exec(t.slice(n));
    return r ? ((e.w = m.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function D(e, t, n) {
    var r = d.exec(t.slice(n));
    return r ? ((e.w = f.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function O(e, t, n) {
    var r = _.exec(t.slice(n));
    return r ? ((e.m = v.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function k(e, t, n) {
    var r = h.exec(t.slice(n));
    return r ? ((e.m = g.get(r[0].toLowerCase())), n + r[0].length) : -1;
  }
  function A(e, n, r) {
    return w(e, t, n, r);
  }
  function j(e, t, r) {
    return w(e, n, t, r);
  }
  function ee(e, t, n) {
    return w(e, r, t, n);
  }
  function P(e) {
    return o[e.getDay()];
  }
  function F(e) {
    return a[e.getDay()];
  }
  function I(e) {
    return c[e.getMonth()];
  }
  function L(e) {
    return s[e.getMonth()];
  }
  function te(e) {
    return i[+(e.getHours() >= 12)];
  }
  function ne(e) {
    return 1 + ~~(e.getMonth() / 3);
  }
  function z(e) {
    return o[e.getUTCDay()];
  }
  function re(e) {
    return a[e.getUTCDay()];
  }
  function ie(e) {
    return c[e.getUTCMonth()];
  }
  function B(e) {
    return s[e.getUTCMonth()];
  }
  function ae(e) {
    return i[+(e.getUTCHours() >= 12)];
  }
  function oe(e) {
    return 1 + ~~(e.getUTCMonth() / 3);
  }
  return {
    format: function (e) {
      var t = S((e += ``), y);
      return (
        (t.toString = function () {
          return e;
        }),
        t
      );
    },
    parse: function (e) {
      var t = C((e += ``), !1);
      return (
        (t.toString = function () {
          return e;
        }),
        t
      );
    },
    utcFormat: function (e) {
      var t = S((e += ``), b);
      return (
        (t.toString = function () {
          return e;
        }),
        t
      );
    },
    utcParse: function (e) {
      var t = C((e += ``), !0);
      return (
        (t.toString = function () {
          return e;
        }),
        t
      );
    },
  };
}
function Y(e, t, n) {
  var r = e < 0 ? `-` : ``,
    i = (r ? -e : e) + ``,
    a = i.length;
  return r + (a < n ? Array(n - a + 1).join(t) + i : i);
}
function be(e) {
  return e.replace(Mt, `\\$&`);
}
function X(e) {
  return RegExp(`^(?:` + e.map(be).join(`|`) + `)`, `i`);
}
function Z(e) {
  return new Map(e.map((e, t) => [e.toLowerCase(), t]));
}
function xe(e, t, n) {
  var r = Q.exec(t.slice(n, n + 1));
  return r ? ((e.w = +r[0]), n + r[0].length) : -1;
}
function Se(e, t, n) {
  var r = Q.exec(t.slice(n, n + 1));
  return r ? ((e.u = +r[0]), n + r[0].length) : -1;
}
function Ce(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.U = +r[0]), n + r[0].length) : -1;
}
function we(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.V = +r[0]), n + r[0].length) : -1;
}
function Te(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.W = +r[0]), n + r[0].length) : -1;
}
function Ee(e, t, n) {
  var r = Q.exec(t.slice(n, n + 4));
  return r ? ((e.y = +r[0]), n + r[0].length) : -1;
}
function De(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3)), n + r[0].length) : -1;
}
function Oe(e, t, n) {
  var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
  return r
    ? ((e.Z = r[1] ? 0 : -(r[2] + (r[3] || `00`))), n + r[0].length)
    : -1;
}
function ke(e, t, n) {
  var r = Q.exec(t.slice(n, n + 1));
  return r ? ((e.q = r[0] * 3 - 3), n + r[0].length) : -1;
}
function Ae(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.m = r[0] - 1), n + r[0].length) : -1;
}
function je(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.d = +r[0]), n + r[0].length) : -1;
}
function Me(e, t, n) {
  var r = Q.exec(t.slice(n, n + 3));
  return r ? ((e.m = 0), (e.d = +r[0]), n + r[0].length) : -1;
}
function Ne(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.H = +r[0]), n + r[0].length) : -1;
}
function Pe(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.M = +r[0]), n + r[0].length) : -1;
}
function Fe(e, t, n) {
  var r = Q.exec(t.slice(n, n + 2));
  return r ? ((e.S = +r[0]), n + r[0].length) : -1;
}
function Ie(e, t, n) {
  var r = Q.exec(t.slice(n, n + 3));
  return r ? ((e.L = +r[0]), n + r[0].length) : -1;
}
function Le(e, t, n) {
  var r = Q.exec(t.slice(n, n + 6));
  return r ? ((e.L = Math.floor(r[0] / 1e3)), n + r[0].length) : -1;
}
function Re(e, t, n) {
  var r = jt.exec(t.slice(n, n + 1));
  return r ? n + r[0].length : -1;
}
function ze(e, t, n) {
  var r = Q.exec(t.slice(n));
  return r ? ((e.Q = +r[0]), n + r[0].length) : -1;
}
function Be(e, t, n) {
  var r = Q.exec(t.slice(n));
  return r ? ((e.s = +r[0]), n + r[0].length) : -1;
}
function Ve(e, t) {
  return Y(e.getDate(), t, 2);
}
function He(e, t) {
  return Y(e.getHours(), t, 2);
}
function Ue(e, t) {
  return Y(e.getHours() % 12 || 12, t, 2);
}
function We(e, t) {
  return Y(1 + M.count(G(e), e), t, 3);
}
function Ge(e, t) {
  return Y(e.getMilliseconds(), t, 3);
}
function Ke(e, t) {
  return Ge(e, t) + `000`;
}
function qe(e, t) {
  return Y(e.getMonth() + 1, t, 2);
}
function Je(e, t) {
  return Y(e.getMinutes(), t, 2);
}
function Ye(e, t) {
  return Y(e.getSeconds(), t, 2);
}
function Xe(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function Ze(e, t) {
  return Y(L.count(G(e) - 1, e), t, 2);
}
function Qe(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? z(e) : z.ceil(e);
}
function $e(e, t) {
  return ((e = Qe(e)), Y(z.count(G(e), e) + (G(e).getDay() === 4), t, 2));
}
function et(e) {
  return e.getDay();
}
function tt(e, t) {
  return Y(R.count(G(e) - 1, e), t, 2);
}
function nt(e, t) {
  return Y(e.getFullYear() % 100, t, 2);
}
function rt(e, t) {
  return ((e = Qe(e)), Y(e.getFullYear() % 100, t, 2));
}
function it(e, t) {
  return Y(e.getFullYear() % 1e4, t, 4);
}
function at(e, t) {
  var n = e.getDay();
  return (
    (e = n >= 4 || n === 0 ? z(e) : z.ceil(e)),
    Y(e.getFullYear() % 1e4, t, 4)
  );
}
function ot(e) {
  var t = e.getTimezoneOffset();
  return (
    (t > 0 ? `-` : ((t *= -1), `+`)) +
    Y((t / 60) | 0, `0`, 2) +
    Y(t % 60, `0`, 2)
  );
}
function st(e, t) {
  return Y(e.getUTCDate(), t, 2);
}
function ct(e, t) {
  return Y(e.getUTCHours(), t, 2);
}
function lt(e, t) {
  return Y(e.getUTCHours() % 12 || 12, t, 2);
}
function ut(e, t) {
  return Y(1 + N.count(K(e), e), t, 3);
}
function dt(e, t) {
  return Y(e.getUTCMilliseconds(), t, 3);
}
function ft(e, t) {
  return dt(e, t) + `000`;
}
function pt(e, t) {
  return Y(e.getUTCMonth() + 1, t, 2);
}
function mt(e, t) {
  return Y(e.getUTCMinutes(), t, 2);
}
function ht(e, t) {
  return Y(e.getUTCSeconds(), t, 2);
}
function gt(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function _t(e, t) {
  return Y(B.count(K(e) - 1, e), t, 2);
}
function vt(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? H(e) : H.ceil(e);
}
function yt(e, t) {
  return ((e = vt(e)), Y(H.count(K(e), e) + (K(e).getUTCDay() === 4), t, 2));
}
function bt(e) {
  return e.getUTCDay();
}
function xt(e, t) {
  return Y(V.count(K(e) - 1, e), t, 2);
}
function St(e, t) {
  return Y(e.getUTCFullYear() % 100, t, 2);
}
function Ct(e, t) {
  return ((e = vt(e)), Y(e.getUTCFullYear() % 100, t, 2));
}
function wt(e, t) {
  return Y(e.getUTCFullYear() % 1e4, t, 4);
}
function Tt(e, t) {
  var n = e.getUTCDay();
  return (
    (e = n >= 4 || n === 0 ? H(e) : H.ceil(e)),
    Y(e.getUTCFullYear() % 1e4, t, 4)
  );
}
function Et() {
  return `+0000`;
}
function Dt() {
  return `%`;
}
function Ot(e) {
  return +e;
}
function kt(e) {
  return Math.floor(e / 1e3);
}
var At, Q, jt, Mt;
function Nt() {
  return (Nt = e(() => {
    (P(),
      U(),
      q(),
      (At = { "-": ``, _: ` `, 0: `0` }),
      (Q = /^\s*\d+/),
      (jt = /^%/),
      (Mt = /[\\^$*+?|[\]().{}]/g));
  }))();
}
function Pt(e) {
  return (
    ($ = ye(e)),
    (Ft = $.format),
    (It = $.parse),
    (Lt = $.utcFormat),
    (Rt = $.utcParse),
    $
  );
}
var $, Ft, It, Lt, Rt;
function zt() {
  return (zt = e(() => {
    (Nt(),
      Pt({
        dateTime: `%x, %X`,
        date: `%-m/%-d/%Y`,
        time: `%-I:%M:%S %p`,
        periods: [`AM`, `PM`],
        days: [
          `Sunday`,
          `Monday`,
          `Tuesday`,
          `Wednesday`,
          `Thursday`,
          `Friday`,
          `Saturday`,
        ],
        shortDays: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`],
        months: [
          `January`,
          `February`,
          `March`,
          `April`,
          `May`,
          `June`,
          `July`,
          `August`,
          `September`,
          `October`,
          `November`,
          `December`,
        ],
        shortMonths: [
          `Jan`,
          `Feb`,
          `Mar`,
          `Apr`,
          `May`,
          `Jun`,
          `Jul`,
          `Aug`,
          `Sep`,
          `Oct`,
          `Nov`,
          `Dec`,
        ],
      }));
  }))();
}
function Bt(e) {
  return new Date(e);
}
function Vt(e) {
  return e instanceof Date ? +e : +new Date(+e);
}
function Ht(e, t, n, r, i, s, l, u, d, f) {
  var p = a(),
    m = p.invert,
    h = p.domain,
    g = f(`.%L`),
    _ = f(`:%S`),
    v = f(`%I:%M`),
    y = f(`%I %p`),
    b = f(`%a %d`),
    x = f(`%b %d`),
    S = f(`%B`),
    C = f(`%Y`);
  function w(e) {
    return (
      d(e) < e
        ? g
        : u(e) < e
          ? _
          : l(e) < e
            ? v
            : s(e) < e
              ? y
              : r(e) < e
                ? i(e) < e
                  ? b
                  : x
                : n(e) < e
                  ? S
                  : C
    )(e);
  }
  return (
    (p.invert = function (e) {
      return new Date(m(e));
    }),
    (p.domain = function (e) {
      return arguments.length ? h(Array.from(e, Vt)) : h().map(Bt);
    }),
    (p.ticks = function (t) {
      var n = h();
      return e(n[0], n[n.length - 1], t ?? 10);
    }),
    (p.tickFormat = function (e, t) {
      return t == null ? w : f(t);
    }),
    (p.nice = function (e) {
      var n = h();
      return (
        (!e || typeof e.range != `function`) &&
          (e = t(n[0], n[n.length - 1], e ?? 10)),
        e ? h(c(n, e)) : p
      );
    }),
    (p.copy = function () {
      return o(p, Ht(e, t, n, r, i, s, l, u, d, f));
    }),
    p
  );
}
function Ut() {
  return l.apply(
    Ht(me, he, G, W, L, M, k, E, w, Ft).domain([
      new Date(2e3, 0, 1),
      new Date(2e3, 0, 2),
    ]),
    arguments,
  );
}
function Wt() {
  return (Wt = e(() => {
    (q(), ue(), U(), P(), j(), O(), T(), ge(), zt(), i());
  }))();
}
export {
  O as A,
  B as C,
  j as D,
  N as E,
  h as F,
  m as I,
  D as M,
  T as N,
  k as O,
  w as P,
  ne as S,
  M as T,
  R as _,
  Ft as a,
  z as b,
  pe as c,
  K as d,
  ue as f,
  re as g,
  U as h,
  zt as i,
  E as j,
  A as k,
  fe as l,
  le as m,
  Wt as n,
  Lt as o,
  W as p,
  Ut as r,
  ge as s,
  Ht as t,
  q as u,
  ie as v,
  P as w,
  te as x,
  L as y,
};
//# sourceMappingURL=time-547e86fe1bbc.js.map
