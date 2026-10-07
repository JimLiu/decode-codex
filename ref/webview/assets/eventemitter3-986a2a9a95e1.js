import {
  n as e,
  o as t,
  r as n,
  t as r,
} from "./rolldown-runtime-2d059c5e81f4.js";
import { MQt as i, Usn as a } from "./app-shared-122c56612a72.js";
import {
  D as o,
  a as s,
  b as c,
  c as l,
  f as u,
  g as d,
  h as f,
  i as p,
  l as m,
  m as h,
  n as g,
  o as _,
  r as v,
  s as y,
  t as b,
  u as x,
  x as S,
} from "./linear-679e303fb101.js";
import { n as C, r as w, t as T } from "./ordinal-654830f58ee1.js";
import {
  a as E,
  c as D,
  i as O,
  l as k,
  n as A,
  o as j,
  r as M,
  s as N,
  t as P,
  u as ee,
} from "./pow-8b9b02ff1564.js";
import { n as te, r as ne, t as re } from "./band-7f9eb19564f9.js";
import { n as F, t as I } from "./init-cd6c1f803e47.js";
import {
  A as ie,
  C as ae,
  D as oe,
  E as se,
  M as ce,
  N as le,
  P as ue,
  c as de,
  d as fe,
  f as pe,
  h as me,
  i as he,
  k as ge,
  l as _e,
  m as ve,
  n as L,
  o as ye,
  r as be,
  s as xe,
  t as Se,
  u as Ce,
  w as we,
} from "./time-547e86fe1bbc.js";
function Te(e, t) {
  t === void 0 && ((t = e), (e = d));
  for (var n = 0, r = t.length - 1, i = t[0], a = Array(r < 0 ? 0 : r); n < r; )
    a[n] = e(i, (i = t[++n]));
  return function (e) {
    var t = Math.max(0, Math.min(r - 1, Math.floor((e *= r))));
    return a[t](e - t);
  };
}
function R() {
  return (R = e(() => {
    f();
  }))();
}
function Ee(e) {
  var t;
  function n(e) {
    return e == null || isNaN((e = +e)) ? t : e;
  }
  return (
    (n.invert = n),
    (n.domain = n.range =
      function (t) {
        return arguments.length ? ((e = Array.from(t, u)), n) : e.slice();
      }),
    (n.unknown = function (e) {
      return arguments.length ? ((t = e), n) : t;
    }),
    (n.copy = function () {
      return Ee(e).unknown(t);
    }),
    (e = arguments.length ? Array.from(e, u) : [0, 1]),
    v(n)
  );
}
function De() {
  return (De = e(() => {
    b();
  }))();
}
function Oe(e) {
  return function (t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function z(e) {
  return function (t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function B(e) {
  var t = 1,
    n = e(Oe(t), z(t));
  return (
    (n.constant = function (n) {
      return arguments.length ? e(Oe((t = +n)), z(t)) : t;
    }),
    v(n)
  );
}
function V() {
  var e = B(x());
  return (
    (e.copy = function () {
      return y(e, V()).constant(e.constant());
    }),
    F.apply(e, arguments)
  );
}
function H() {
  return (H = e(() => {
    (b(), m());
  }))();
}
function U(e) {
  return Math.sign(e) * e * e;
}
function ke(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function W() {
  var e = _(),
    t = [0, 1],
    n = !1,
    r;
  function i(t) {
    var i = ke(e(t));
    return isNaN(i) ? r : n ? Math.round(i) : i;
  }
  return (
    (i.invert = function (t) {
      return e.invert(U(t));
    }),
    (i.domain = function (t) {
      return arguments.length ? (e.domain(t), i) : e.domain();
    }),
    (i.range = function (n) {
      return arguments.length
        ? (e.range((t = Array.from(n, u)).map(U)), i)
        : t.slice();
    }),
    (i.rangeRound = function (e) {
      return i.range(e).round(!0);
    }),
    (i.round = function (e) {
      return arguments.length ? ((n = !!e), i) : n;
    }),
    (i.clamp = function (t) {
      return arguments.length ? (e.clamp(t), i) : e.clamp();
    }),
    (i.unknown = function (e) {
      return arguments.length ? ((r = e), i) : r;
    }),
    (i.copy = function () {
      return W(e.domain(), t).round(n).clamp(e.clamp()).unknown(r);
    }),
    F.apply(i, arguments),
    v(i)
  );
}
function G() {
  return (G = e(() => {
    (m(), b());
  }))();
}
function K() {
  var e = [],
    t = [],
    n = [],
    r;
  function i() {
    var r = 0,
      i = Math.max(1, t.length);
    for (n = Array(i - 1); ++r < i; ) n[r - 1] = ee(e, r / i);
    return a;
  }
  function a(e) {
    return e == null || isNaN((e = +e)) ? r : t[c(n, e)];
  }
  return (
    (a.invertExtent = function (r) {
      var i = t.indexOf(r);
      return i < 0
        ? [NaN, NaN]
        : [i > 0 ? n[i - 1] : e[0], i < n.length ? n[i] : e[e.length - 1]];
    }),
    (a.domain = function (t) {
      if (!arguments.length) return e.slice();
      e = [];
      for (let n of t) n != null && !isNaN((n = +n)) && e.push(n);
      return (e.sort(o), i());
    }),
    (a.range = function (e) {
      return arguments.length ? ((t = Array.from(e)), i()) : t.slice();
    }),
    (a.unknown = function (e) {
      return arguments.length ? ((r = e), a) : r;
    }),
    (a.quantiles = function () {
      return n.slice();
    }),
    (a.copy = function () {
      return K().domain(e).range(t).unknown(r);
    }),
    F.apply(a, arguments)
  );
}
function Ae() {
  return (Ae = e(() => {
    (S(), D());
  }))();
}
function je() {
  var e = 0,
    t = 1,
    n = 1,
    r = [0.5],
    i = [0, 1],
    a;
  function o(e) {
    return e != null && e <= e ? i[c(r, e, 0, n)] : a;
  }
  function s() {
    var i = -1;
    for (r = Array(n); ++i < n; ) r[i] = ((i + 1) * t - (i - n) * e) / (n + 1);
    return o;
  }
  return (
    (o.domain = function (n) {
      return arguments.length
        ? (([e, t] = n), (e = +e), (t = +t), s())
        : [e, t];
    }),
    (o.range = function (e) {
      return arguments.length
        ? ((n = (i = Array.from(e)).length - 1), s())
        : i.slice();
    }),
    (o.invertExtent = function (a) {
      var o = i.indexOf(a);
      return o < 0
        ? [NaN, NaN]
        : o < 1
          ? [e, r[0]]
          : o >= n
            ? [r[n - 1], t]
            : [r[o - 1], r[o]];
    }),
    (o.unknown = function (e) {
      return (arguments.length && (a = e), o);
    }),
    (o.thresholds = function () {
      return r.slice();
    }),
    (o.copy = function () {
      return je().domain([e, t]).range(i).unknown(a);
    }),
    F.apply(v(o), arguments)
  );
}
function Me() {
  return (Me = e(() => {
    (S(), b());
  }))();
}
function q() {
  var e = [0.5],
    t = [0, 1],
    n,
    r = 1;
  function i(i) {
    return i != null && i <= i ? t[c(e, i, 0, r)] : n;
  }
  return (
    (i.domain = function (n) {
      return arguments.length
        ? ((e = Array.from(n)), (r = Math.min(e.length, t.length - 1)), i)
        : e.slice();
    }),
    (i.range = function (n) {
      return arguments.length
        ? ((t = Array.from(n)), (r = Math.min(e.length, t.length - 1)), i)
        : t.slice();
    }),
    (i.invertExtent = function (n) {
      var r = t.indexOf(n);
      return [e[r - 1], e[r]];
    }),
    (i.unknown = function (e) {
      return arguments.length ? ((n = e), i) : n;
    }),
    (i.copy = function () {
      return q().domain(e).range(t).unknown(n);
    }),
    F.apply(i, arguments)
  );
}
function Ne() {
  return (Ne = e(() => {
    S();
  }))();
}
function Pe() {
  return F.apply(
    Se(_e, de, fe, ve, ae, se, ge, ce, ue, ye).domain([
      Date.UTC(2e3, 0, 1),
      Date.UTC(2e3, 0, 2),
    ]),
    arguments,
  );
}
function Fe() {
  return (Fe = e(() => {
    (Ce(), pe(), me(), we(), oe(), ie(), le(), xe(), he(), L());
  }))();
}
function J() {
  var e = 0,
    t = 1,
    n,
    r,
    i,
    a,
    o = l,
    s = !1,
    c;
  function u(e) {
    return e == null || isNaN((e = +e))
      ? c
      : o(
          i === 0
            ? 0.5
            : ((e = (a(e) - n) * i), s ? Math.max(0, Math.min(1, e)) : e),
        );
  }
  ((u.domain = function (o) {
    return arguments.length
      ? (([e, t] = o),
        (n = a((e = +e))),
        (r = a((t = +t))),
        (i = n === r ? 0 : 1 / (r - n)),
        u)
      : [e, t];
  }),
    (u.clamp = function (e) {
      return arguments.length ? ((s = !!e), u) : s;
    }),
    (u.interpolator = function (e) {
      return arguments.length ? ((o = e), u) : o;
    }));
  function f(e) {
    return function (t) {
      var n, r;
      return arguments.length ? (([n, r] = t), (o = e(n, r)), u) : [o(0), o(1)];
    };
  }
  return (
    (u.range = f(d)),
    (u.rangeRound = f(h)),
    (u.unknown = function (e) {
      return arguments.length ? ((c = e), u) : c;
    }),
    function (o) {
      return (
        (a = o),
        (n = o(e)),
        (r = o(t)),
        (i = n === r ? 0 : 1 / (r - n)),
        u
      );
    }
  );
}
function Y(e, t) {
  return t
    .domain(e.domain())
    .interpolator(e.interpolator())
    .clamp(e.clamp())
    .unknown(e.unknown());
}
function Ie() {
  var e = v(J()(l));
  return (
    (e.copy = function () {
      return Y(e, Ie());
    }),
    I.apply(e, arguments)
  );
}
function Le() {
  var e = N(J()).domain([1, 10]);
  return (
    (e.copy = function () {
      return Y(e, Le()).base(e.base());
    }),
    I.apply(e, arguments)
  );
}
function Re() {
  var e = B(J());
  return (
    (e.copy = function () {
      return Y(e, Re()).constant(e.constant());
    }),
    I.apply(e, arguments)
  );
}
function X() {
  var e = M(J());
  return (
    (e.copy = function () {
      return Y(e, X()).exponent(e.exponent());
    }),
    I.apply(e, arguments)
  );
}
function ze() {
  return X.apply(null, arguments).exponent(0.5);
}
function Z() {
  return (Z = e(() => {
    (f(), m(), b(), E(), H(), P());
  }))();
}
function Be() {
  var e = [],
    t = l;
  function n(n) {
    if (n != null && !isNaN((n = +n)))
      return t((c(e, n, 1) - 1) / (e.length - 1));
  }
  return (
    (n.domain = function (t) {
      if (!arguments.length) return e.slice();
      e = [];
      for (let n of t) n != null && !isNaN((n = +n)) && e.push(n);
      return (e.sort(o), n);
    }),
    (n.interpolator = function (e) {
      return arguments.length ? ((t = e), n) : t;
    }),
    (n.range = function () {
      return e.map((n, r) => t(r / (e.length - 1)));
    }),
    (n.quantiles = function (t) {
      return Array.from({ length: t + 1 }, (n, r) => k(e, r / t));
    }),
    (n.copy = function () {
      return Be(t).domain(e);
    }),
    I.apply(n, arguments)
  );
}
function Ve() {
  return (Ve = e(() => {
    (S(), D(), m());
  }))();
}
function Q() {
  var e = 0,
    t = 0.5,
    n = 1,
    r = 1,
    i,
    a,
    o,
    s,
    c,
    u = l,
    f,
    p = !1,
    m;
  function g(e) {
    return isNaN((e = +e))
      ? m
      : ((e = 0.5 + ((e = +f(e)) - a) * (r * e < r * a ? s : c)),
        u(p ? Math.max(0, Math.min(1, e)) : e));
  }
  ((g.domain = function (l) {
    return arguments.length
      ? (([e, t, n] = l),
        (i = f((e = +e))),
        (a = f((t = +t))),
        (o = f((n = +n))),
        (s = i === a ? 0 : 0.5 / (a - i)),
        (c = a === o ? 0 : 0.5 / (o - a)),
        (r = a < i ? -1 : 1),
        g)
      : [e, t, n];
  }),
    (g.clamp = function (e) {
      return arguments.length ? ((p = !!e), g) : p;
    }),
    (g.interpolator = function (e) {
      return arguments.length ? ((u = e), g) : u;
    }));
  function _(e) {
    return function (t) {
      var n, r, i;
      return arguments.length
        ? (([n, r, i] = t), (u = Te(e, [n, r, i])), g)
        : [u(0), u(0.5), u(1)];
    };
  }
  return (
    (g.range = _(d)),
    (g.rangeRound = _(h)),
    (g.unknown = function (e) {
      return arguments.length ? ((m = e), g) : m;
    }),
    function (l) {
      return (
        (f = l),
        (i = l(e)),
        (a = l(t)),
        (o = l(n)),
        (s = i === a ? 0 : 0.5 / (a - i)),
        (c = a === o ? 0 : 0.5 / (o - a)),
        (r = a < i ? -1 : 1),
        g
      );
    }
  );
}
function He() {
  var e = v(Q()(l));
  return (
    (e.copy = function () {
      return Y(e, He());
    }),
    I.apply(e, arguments)
  );
}
function Ue() {
  var e = N(Q()).domain([0.1, 1, 10]);
  return (
    (e.copy = function () {
      return Y(e, Ue()).base(e.base());
    }),
    I.apply(e, arguments)
  );
}
function We() {
  var e = B(Q());
  return (
    (e.copy = function () {
      return Y(e, We()).constant(e.constant());
    }),
    I.apply(e, arguments)
  );
}
function $() {
  var e = M(Q());
  return (
    (e.copy = function () {
      return Y(e, $()).exponent(e.exponent());
    }),
    I.apply(e, arguments)
  );
}
function Ge() {
  return $.apply(null, arguments).exponent(0.5);
}
function Ke() {
  return (Ke = e(() => {
    (f(), R(), m(), b(), E(), Z(), H(), P());
  }))();
}
var qe = r((e, t) => {
    var n = Math.ceil,
      r = Math.max;
    function i(e, t, i, a) {
      for (var o = -1, s = r(n((t - e) / (i || 1)), 0), c = Array(s); s--; )
        ((c[a ? s : ++o] = e), (e += i));
      return c;
    }
    t.exports = i;
  }),
  Je = r((e, t) => {
    var n = qe(),
      r = a(),
      o = i();
    function s(e) {
      return function (t, i, a) {
        return (
          a && typeof a != `number` && r(t, i, a) && (i = a = void 0),
          (t = o(t)),
          i === void 0 ? ((i = t), (t = 0)) : (i = o(i)),
          (a = a === void 0 ? (t < i ? 1 : -1) : o(a)),
          n(t, i, a, e)
        );
      };
    }
    t.exports = s;
  }),
  Ye = r((e, t) => {
    t.exports = Je()();
  }),
  Xe = r((e, t) => {
    (function (e) {
      var n = 1e9,
        r = {
          precision: 20,
          rounding: 4,
          toExpNeg: -7,
          toExpPos: 21,
          LN10: `2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286`,
        },
        i = !0,
        a = `[DecimalError] `,
        o = a + `Invalid argument: `,
        s = a + `Exponent out of range: `,
        c = Math.floor,
        l = Math.pow,
        u = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
        d,
        f = 1e7,
        p = 7,
        m = 9007199254740991,
        h = c(m / p),
        g = {};
      ((g.absoluteValue = g.abs =
        function () {
          var e = new this.constructor(this);
          return ((e.s &&= 1), e);
        }),
        (g.comparedTo = g.cmp =
          function (e) {
            var t,
              n,
              r,
              i,
              a = this;
            if (((e = new a.constructor(e)), a.s !== e.s)) return a.s || -e.s;
            if (a.e !== e.e) return (a.e > e.e) ^ (a.s < 0) ? 1 : -1;
            for (
              r = a.d.length, i = e.d.length, t = 0, n = r < i ? r : i;
              t < n;
              ++t
            )
              if (a.d[t] !== e.d[t])
                return (a.d[t] > e.d[t]) ^ (a.s < 0) ? 1 : -1;
            return r === i ? 0 : (r > i) ^ (a.s < 0) ? 1 : -1;
          }),
        (g.decimalPlaces = g.dp =
          function () {
            var e = this,
              t = e.d.length - 1,
              n = (t - e.e) * p;
            if (((t = e.d[t]), t)) for (; t % 10 == 0; t /= 10) n--;
            return n < 0 ? 0 : n;
          }),
        (g.dividedBy = g.div =
          function (e) {
            return b(this, new this.constructor(e));
          }),
        (g.dividedToIntegerBy = g.idiv =
          function (e) {
            var t = this,
              n = t.constructor;
            return D(b(t, new n(e), 0, 1), n.precision);
          }),
        (g.equals = g.eq =
          function (e) {
            return !this.cmp(e);
          }),
        (g.exponent = function () {
          return S(this);
        }),
        (g.greaterThan = g.gt =
          function (e) {
            return this.cmp(e) > 0;
          }),
        (g.greaterThanOrEqualTo = g.gte =
          function (e) {
            return this.cmp(e) >= 0;
          }),
        (g.isInteger = g.isint =
          function () {
            return this.e > this.d.length - 2;
          }),
        (g.isNegative = g.isneg =
          function () {
            return this.s < 0;
          }),
        (g.isPositive = g.ispos =
          function () {
            return this.s > 0;
          }),
        (g.isZero = function () {
          return this.s === 0;
        }),
        (g.lessThan = g.lt =
          function (e) {
            return this.cmp(e) < 0;
          }),
        (g.lessThanOrEqualTo = g.lte =
          function (e) {
            return this.cmp(e) < 1;
          }),
        (g.logarithm = g.log =
          function (e) {
            var t,
              n = this,
              r = n.constructor,
              o = r.precision,
              s = o + 5;
            if (e === void 0) e = new r(10);
            else if (((e = new r(e)), e.s < 1 || e.eq(d)))
              throw Error(a + `NaN`);
            if (n.s < 1) throw Error(a + (n.s ? `NaN` : `-Infinity`));
            return n.eq(d)
              ? new r(0)
              : ((i = !1), (t = b(T(n, s), T(e, s), s)), (i = !0), D(t, o));
          }),
        (g.minus = g.sub =
          function (e) {
            var t = this;
            return (
              (e = new t.constructor(e)),
              t.s == e.s ? O(t, e) : _(t, ((e.s = -e.s), e))
            );
          }),
        (g.modulo = g.mod =
          function (e) {
            var t,
              n = this,
              r = n.constructor,
              o = r.precision;
            if (((e = new r(e)), !e.s)) throw Error(a + `NaN`);
            return n.s
              ? ((i = !1), (t = b(n, e, 0, 1).times(e)), (i = !0), n.minus(t))
              : D(new r(n), o);
          }),
        (g.naturalExponential = g.exp =
          function () {
            return x(this);
          }),
        (g.naturalLogarithm = g.ln =
          function () {
            return T(this);
          }),
        (g.negated = g.neg =
          function () {
            var e = new this.constructor(this);
            return ((e.s = -e.s || 0), e);
          }),
        (g.plus = g.add =
          function (e) {
            var t = this;
            return (
              (e = new t.constructor(e)),
              t.s == e.s ? _(t, e) : O(t, ((e.s = -e.s), e))
            );
          }),
        (g.precision = g.sd =
          function (e) {
            var t,
              n,
              r,
              i = this;
            if (e !== void 0 && e !== !!e && e !== 1 && e !== 0)
              throw Error(o + e);
            if (
              ((t = S(i) + 1),
              (r = i.d.length - 1),
              (n = r * p + 1),
              (r = i.d[r]),
              r)
            ) {
              for (; r % 10 == 0; r /= 10) n--;
              for (r = i.d[0]; r >= 10; r /= 10) n++;
            }
            return e && t > n ? t : n;
          }),
        (g.squareRoot = g.sqrt =
          function () {
            var e,
              t,
              n,
              r,
              o,
              s,
              l,
              u = this,
              d = u.constructor;
            if (u.s < 1) {
              if (!u.s) return new d(0);
              throw Error(a + `NaN`);
            }
            for (
              e = S(u),
                i = !1,
                o = Math.sqrt(+u),
                o == 0 || o == 1 / 0
                  ? ((t = y(u.d)),
                    (t.length + e) % 2 == 0 && (t += `0`),
                    (o = Math.sqrt(t)),
                    (e = c((e + 1) / 2) - (e < 0 || e % 2)),
                    o == 1 / 0
                      ? (t = `5e` + e)
                      : ((t = o.toExponential()),
                        (t = t.slice(0, t.indexOf(`e`) + 1) + e)),
                    (r = new d(t)))
                  : (r = new d(o.toString())),
                n = d.precision,
                o = l = n + 3;
              ;

            )
              if (
                ((s = r),
                (r = s.plus(b(u, s, l + 2)).times(0.5)),
                y(s.d).slice(0, l) === (t = y(r.d)).slice(0, l))
              ) {
                if (((t = t.slice(l - 3, l + 1)), o == l && t == `4999`)) {
                  if ((D(s, n + 1, 0), s.times(s).eq(u))) {
                    r = s;
                    break;
                  }
                } else if (t != `9999`) break;
                l += 4;
              }
            return ((i = !0), D(r, n));
          }),
        (g.times = g.mul =
          function (e) {
            var t,
              n,
              r,
              a,
              o,
              s,
              c,
              l,
              u,
              d = this,
              p = d.constructor,
              m = d.d,
              h = (e = new p(e)).d;
            if (!d.s || !e.s) return new p(0);
            for (
              e.s *= d.s,
                n = d.e + e.e,
                l = m.length,
                u = h.length,
                l < u && ((o = m), (m = h), (h = o), (s = l), (l = u), (u = s)),
                o = [],
                s = l + u,
                r = s;
              r--;

            )
              o.push(0);
            for (r = u; --r >= 0; ) {
              for (t = 0, a = l + r; a > r; )
                ((c = o[a] + h[r] * m[a - r - 1] + t),
                  (o[a--] = c % f | 0),
                  (t = (c / f) | 0));
              o[a] = (o[a] + t) % f | 0;
            }
            for (; !o[--s]; ) o.pop();
            return (
              t ? ++n : o.shift(),
              (e.d = o),
              (e.e = n),
              i ? D(e, p.precision) : e
            );
          }),
        (g.toDecimalPlaces = g.todp =
          function (e, t) {
            var r = this,
              i = r.constructor;
            return (
              (r = new i(r)),
              e === void 0
                ? r
                : (v(e, 0, n),
                  t === void 0 ? (t = i.rounding) : v(t, 0, 8),
                  D(r, e + S(r) + 1, t))
            );
          }),
        (g.toExponential = function (e, t) {
          var r,
            i = this,
            a = i.constructor;
          return (
            e === void 0
              ? (r = k(i, !0))
              : (v(e, 0, n),
                t === void 0 ? (t = a.rounding) : v(t, 0, 8),
                (i = D(new a(i), e + 1, t)),
                (r = k(i, !0, e + 1))),
            r
          );
        }),
        (g.toFixed = function (e, t) {
          var r,
            i,
            a = this,
            o = a.constructor;
          return e === void 0
            ? k(a)
            : (v(e, 0, n),
              t === void 0 ? (t = o.rounding) : v(t, 0, 8),
              (i = D(new o(a), e + S(a) + 1, t)),
              (r = k(i.abs(), !1, e + S(i) + 1)),
              a.isneg() && !a.isZero() ? `-` + r : r);
        }),
        (g.toInteger = g.toint =
          function () {
            var e = this,
              t = e.constructor;
            return D(new t(e), S(e) + 1, t.rounding);
          }),
        (g.toNumber = function () {
          return +this;
        }),
        (g.toPower = g.pow =
          function (e) {
            var t,
              n,
              r,
              o,
              s,
              l,
              u = this,
              f = u.constructor,
              h = 12,
              g = +(e = new f(e));
            if (!e.s) return new f(d);
            if (((u = new f(u)), !u.s)) {
              if (e.s < 1) throw Error(a + `Infinity`);
              return u;
            }
            if (u.eq(d)) return u;
            if (((r = f.precision), e.eq(d))) return D(u, r);
            if (
              ((t = e.e), (n = e.d.length - 1), (l = t >= n), (s = u.s), !l)
            ) {
              if (s < 0) throw Error(a + `NaN`);
            } else if ((n = g < 0 ? -g : g) <= m) {
              for (
                o = new f(d), t = Math.ceil(r / p + 4), i = !1;
                n % 2 && ((o = o.times(u)), A(o.d, t)), (n = c(n / 2)), n !== 0;

              )
                ((u = u.times(u)), A(u.d, t));
              return ((i = !0), e.s < 0 ? new f(d).div(o) : D(o, r));
            }
            return (
              (s = s < 0 && e.d[Math.max(t, n)] & 1 ? -1 : 1),
              (u.s = 1),
              (i = !1),
              (o = e.times(T(u, r + h))),
              (i = !0),
              (o = x(o)),
              (o.s = s),
              o
            );
          }),
        (g.toPrecision = function (e, t) {
          var r,
            i,
            a = this,
            o = a.constructor;
          return (
            e === void 0
              ? ((r = S(a)), (i = k(a, r <= o.toExpNeg || r >= o.toExpPos)))
              : (v(e, 1, n),
                t === void 0 ? (t = o.rounding) : v(t, 0, 8),
                (a = D(new o(a), e, t)),
                (r = S(a)),
                (i = k(a, e <= r || r <= o.toExpNeg, e))),
            i
          );
        }),
        (g.toSignificantDigits = g.tosd =
          function (e, t) {
            var r = this,
              i = r.constructor;
            return (
              e === void 0
                ? ((e = i.precision), (t = i.rounding))
                : (v(e, 1, n), t === void 0 ? (t = i.rounding) : v(t, 0, 8)),
              D(new i(r), e, t)
            );
          }),
        (g.toString =
          g.valueOf =
          g.val =
          g.toJSON =
            function () {
              var e = this,
                t = S(e),
                n = e.constructor;
              return k(e, t <= n.toExpNeg || t >= n.toExpPos);
            }));
      function _(e, t) {
        var n,
          r,
          a,
          o,
          s,
          c,
          l,
          u,
          d = e.constructor,
          m = d.precision;
        if (!e.s || !t.s) return (t.s || (t = new d(e)), i ? D(t, m) : t);
        if (
          ((l = e.d),
          (u = t.d),
          (s = e.e),
          (a = t.e),
          (l = l.slice()),
          (o = s - a),
          o)
        ) {
          for (
            o < 0
              ? ((r = l), (o = -o), (c = u.length))
              : ((r = u), (a = s), (c = l.length)),
              s = Math.ceil(m / p),
              c = s > c ? s + 1 : c + 1,
              o > c && ((o = c), (r.length = 1)),
              r.reverse();
            o--;

          )
            r.push(0);
          r.reverse();
        }
        for (
          c = l.length,
            o = u.length,
            c - o < 0 && ((o = c), (r = u), (u = l), (l = r)),
            n = 0;
          o;

        )
          ((n = ((l[--o] = l[o] + u[o] + n) / f) | 0), (l[o] %= f));
        for (n && (l.unshift(n), ++a), c = l.length; l[--c] == 0; ) l.pop();
        return ((t.d = l), (t.e = a), i ? D(t, m) : t);
      }
      function v(e, t, n) {
        if (e !== ~~e || e < t || e > n) throw Error(o + e);
      }
      function y(e) {
        var t,
          n,
          r,
          i = e.length - 1,
          a = ``,
          o = e[0];
        if (i > 0) {
          for (a += o, t = 1; t < i; t++)
            ((r = e[t] + ``), (n = p - r.length), n && (a += w(n)), (a += r));
          ((o = e[t]), (r = o + ``), (n = p - r.length), n && (a += w(n)));
        } else if (o === 0) return `0`;
        for (; o % 10 == 0; ) o /= 10;
        return a + o;
      }
      var b = (function () {
        function e(e, t) {
          var n,
            r = 0,
            i = e.length;
          for (e = e.slice(); i--; )
            ((n = e[i] * t + r), (e[i] = n % f | 0), (r = (n / f) | 0));
          return (r && e.unshift(r), e);
        }
        function t(e, t, n, r) {
          var i, a;
          if (n != r) a = n > r ? 1 : -1;
          else
            for (i = a = 0; i < n; i++)
              if (e[i] != t[i]) {
                a = e[i] > t[i] ? 1 : -1;
                break;
              }
          return a;
        }
        function n(e, t, n) {
          for (var r = 0; n--; )
            ((e[n] -= r), (r = +(e[n] < t[n])), (e[n] = r * f + e[n] - t[n]));
          for (; !e[0] && e.length > 1; ) e.shift();
        }
        return function (r, i, o, s) {
          var c,
            l,
            u,
            d,
            m,
            h,
            g,
            _,
            v,
            y,
            b,
            x,
            C,
            w,
            T,
            E,
            O,
            k,
            A = r.constructor,
            j = r.s == i.s ? 1 : -1,
            M = r.d,
            N = i.d;
          if (!r.s) return new A(r);
          if (!i.s) throw Error(a + `Division by zero`);
          for (
            l = r.e - i.e,
              O = N.length,
              T = M.length,
              g = new A(j),
              _ = g.d = [],
              u = 0;
            N[u] == (M[u] || 0);

          )
            ++u;
          if (
            (N[u] > (M[u] || 0) && --l,
            (x = o == null ? (o = A.precision) : s ? o + (S(r) - S(i)) + 1 : o),
            x < 0)
          )
            return new A(0);
          if (((x = (x / p + 2) | 0), (u = 0), O == 1))
            for (d = 0, N = N[0], x++; (u < T || d) && x--; u++)
              ((C = d * f + (M[u] || 0)),
                (_[u] = (C / N) | 0),
                (d = C % N | 0));
          else {
            for (
              d = (f / (N[0] + 1)) | 0,
                d > 1 &&
                  ((N = e(N, d)),
                  (M = e(M, d)),
                  (O = N.length),
                  (T = M.length)),
                w = O,
                v = M.slice(0, O),
                y = v.length;
              y < O;

            )
              v[y++] = 0;
            ((k = N.slice()), k.unshift(0), (E = N[0]), N[1] >= f / 2 && ++E);
            do
              ((d = 0),
                (c = t(N, v, O, y)),
                c < 0
                  ? ((b = v[0]),
                    O != y && (b = b * f + (v[1] || 0)),
                    (d = (b / E) | 0),
                    d > 1
                      ? (d >= f && (d = f - 1),
                        (m = e(N, d)),
                        (h = m.length),
                        (y = v.length),
                        (c = t(m, v, h, y)),
                        c == 1 && (d--, n(m, O < h ? k : N, h)))
                      : (d == 0 && (c = d = 1), (m = N.slice())),
                    (h = m.length),
                    h < y && m.unshift(0),
                    n(v, m, y),
                    c == -1 &&
                      ((y = v.length),
                      (c = t(N, v, O, y)),
                      c < 1 && (d++, n(v, O < y ? k : N, y))),
                    (y = v.length))
                  : c === 0 && (d++, (v = [0])),
                (_[u++] = d),
                c && v[0] ? (v[y++] = M[w] || 0) : ((v = [M[w]]), (y = 1)));
            while ((w++ < T || v[0] !== void 0) && x--);
          }
          return (_[0] || _.shift(), (g.e = l), D(g, s ? o + S(g) + 1 : o));
        };
      })();
      function x(e, t) {
        var n,
          r,
          a,
          o,
          c,
          u,
          f = 0,
          p = 0,
          m = e.constructor,
          h = m.precision;
        if (S(e) > 16) throw Error(s + S(e));
        if (!e.s) return new m(d);
        for (
          t == null ? ((i = !1), (u = h)) : (u = t), c = new m(0.03125);
          e.abs().gte(0.1);

        )
          ((e = e.times(c)), (p += 5));
        for (
          r = ((Math.log(l(2, p)) / Math.LN10) * 2 + 5) | 0,
            u += r,
            n = a = o = new m(d),
            m.precision = u;
          ;

        ) {
          if (
            ((a = D(a.times(e), u)),
            (n = n.times(++f)),
            (c = o.plus(b(a, n, u))),
            y(c.d).slice(0, u) === y(o.d).slice(0, u))
          ) {
            for (; p--; ) o = D(o.times(o), u);
            return ((m.precision = h), t == null ? ((i = !0), D(o, h)) : o);
          }
          o = c;
        }
      }
      function S(e) {
        for (var t = e.e * p, n = e.d[0]; n >= 10; n /= 10) t++;
        return t;
      }
      function C(e, t, n) {
        if (t > e.LN10.sd())
          throw (
            (i = !0),
            n && (e.precision = n),
            Error(a + `LN10 precision limit exceeded`)
          );
        return D(new e(e.LN10), t);
      }
      function w(e) {
        for (var t = ``; e--; ) t += `0`;
        return t;
      }
      function T(e, t) {
        var n,
          r,
          o,
          s,
          c,
          l,
          u,
          f,
          p,
          m = 1,
          h = 10,
          g = e,
          _ = g.d,
          v = g.constructor,
          x = v.precision;
        if (g.s < 1) throw Error(a + (g.s ? `NaN` : `-Infinity`));
        if (g.eq(d)) return new v(0);
        if ((t == null ? ((i = !1), (f = x)) : (f = t), g.eq(10)))
          return (t ?? (i = !0), C(v, f));
        if (
          ((f += h),
          (v.precision = f),
          (n = y(_)),
          (r = n.charAt(0)),
          (s = S(g)),
          Math.abs(s) < 0x5543df729c000)
        ) {
          for (; (r < 7 && r != 1) || (r == 1 && n.charAt(1) > 3); )
            ((g = g.times(e)), (n = y(g.d)), (r = n.charAt(0)), m++);
          ((s = S(g)),
            r > 1
              ? ((g = new v(`0.` + n)), s++)
              : (g = new v(r + `.` + n.slice(1))));
        } else
          return (
            (u = C(v, f + 2, x).times(s + ``)),
            (g = T(new v(r + `.` + n.slice(1)), f - h).plus(u)),
            (v.precision = x),
            t == null ? ((i = !0), D(g, x)) : g
          );
        for (
          l = c = g = b(g.minus(d), g.plus(d), f), p = D(g.times(g), f), o = 3;
          ;

        ) {
          if (
            ((c = D(c.times(p), f)),
            (u = l.plus(b(c, new v(o), f))),
            y(u.d).slice(0, f) === y(l.d).slice(0, f))
          )
            return (
              (l = l.times(2)),
              s !== 0 && (l = l.plus(C(v, f + 2, x).times(s + ``))),
              (l = b(l, new v(m), f)),
              (v.precision = x),
              t == null ? ((i = !0), D(l, x)) : l
            );
          ((l = u), (o += 2));
        }
      }
      function E(e, t) {
        var n, r, a;
        for (
          (n = t.indexOf(`.`)) > -1 && (t = t.replace(`.`, ``)),
            (r = t.search(/e/i)) > 0
              ? (n < 0 && (n = r),
                (n += +t.slice(r + 1)),
                (t = t.substring(0, r)))
              : n < 0 && (n = t.length),
            r = 0;
          t.charCodeAt(r) === 48;

        )
          ++r;
        for (a = t.length; t.charCodeAt(a - 1) === 48; ) --a;
        if (((t = t.slice(r, a)), t)) {
          if (
            ((a -= r),
            (n = n - r - 1),
            (e.e = c(n / p)),
            (e.d = []),
            (r = (n + 1) % p),
            n < 0 && (r += p),
            r < a)
          ) {
            for (r && e.d.push(+t.slice(0, r)), a -= p; r < a; )
              e.d.push(+t.slice(r, (r += p)));
            ((t = t.slice(r)), (r = p - t.length));
          } else r -= a;
          for (; r--; ) t += `0`;
          if ((e.d.push(+t), i && (e.e > h || e.e < -h))) throw Error(s + n);
        } else ((e.s = 0), (e.e = 0), (e.d = [0]));
        return e;
      }
      function D(e, t, n) {
        var r,
          a,
          o,
          u,
          d,
          m,
          g,
          _,
          v = e.d;
        for (u = 1, o = v[0]; o >= 10; o /= 10) u++;
        if (((r = t - u), r < 0)) ((r += p), (a = t), (g = v[(_ = 0)]));
        else {
          if (((_ = Math.ceil((r + 1) / p)), (o = v.length), _ >= o)) return e;
          for (g = o = v[_], u = 1; o >= 10; o /= 10) u++;
          ((r %= p), (a = r - p + u));
        }
        if (
          (n !== void 0 &&
            ((o = l(10, u - a - 1)),
            (d = (g / o) % 10 | 0),
            (m = t < 0 || v[_ + 1] !== void 0 || g % o),
            (m =
              n < 4
                ? (d || m) && (n == 0 || n == (e.s < 0 ? 3 : 2))
                : d > 5 ||
                  (d == 5 &&
                    (n == 4 ||
                      m ||
                      (n == 6 &&
                        (r > 0 ? (a > 0 ? g / l(10, u - a) : 0) : v[_ - 1]) %
                          10 &
                          1) ||
                      n == (e.s < 0 ? 8 : 7))))),
          t < 1 || !v[0])
        )
          return (
            m
              ? ((o = S(e)),
                (v.length = 1),
                (t = t - o - 1),
                (v[0] = l(10, (p - (t % p)) % p)),
                (e.e = c(-t / p) || 0))
              : ((v.length = 1), (v[0] = e.e = e.s = 0)),
            e
          );
        if (
          (r == 0
            ? ((v.length = _), (o = 1), _--)
            : ((v.length = _ + 1),
              (o = l(10, p - r)),
              (v[_] = a > 0 ? ((g / l(10, u - a)) % l(10, a) | 0) * o : 0)),
          m)
        )
          for (;;)
            if (_ == 0) {
              (v[0] += o) == f && ((v[0] = 1), ++e.e);
              break;
            } else {
              if (((v[_] += o), v[_] != f)) break;
              ((v[_--] = 0), (o = 1));
            }
        for (r = v.length; v[--r] === 0; ) v.pop();
        if (i && (e.e > h || e.e < -h)) throw Error(s + S(e));
        return e;
      }
      function O(e, t) {
        var n,
          r,
          a,
          o,
          s,
          c,
          l,
          u,
          d,
          m,
          h = e.constructor,
          g = h.precision;
        if (!e.s || !t.s)
          return (t.s ? (t.s = -t.s) : (t = new h(e)), i ? D(t, g) : t);
        if (
          ((l = e.d),
          (m = t.d),
          (r = t.e),
          (u = e.e),
          (l = l.slice()),
          (s = u - r),
          s)
        ) {
          for (
            d = s < 0,
              d
                ? ((n = l), (s = -s), (c = m.length))
                : ((n = m), (r = u), (c = l.length)),
              a = Math.max(Math.ceil(g / p), c) + 2,
              s > a && ((s = a), (n.length = 1)),
              n.reverse(),
              a = s;
            a--;

          )
            n.push(0);
          n.reverse();
        } else {
          for (
            a = l.length, c = m.length, d = a < c, d && (c = a), a = 0;
            a < c;
            a++
          )
            if (l[a] != m[a]) {
              d = l[a] < m[a];
              break;
            }
          s = 0;
        }
        for (
          d && ((n = l), (l = m), (m = n), (t.s = -t.s)),
            c = l.length,
            a = m.length - c;
          a > 0;
          --a
        )
          l[c++] = 0;
        for (a = m.length; a > s; ) {
          if (l[--a] < m[a]) {
            for (o = a; o && l[--o] === 0; ) l[o] = f - 1;
            (--l[o], (l[a] += f));
          }
          l[a] -= m[a];
        }
        for (; l[--c] === 0; ) l.pop();
        for (; l[0] === 0; l.shift()) --r;
        return l[0] ? ((t.d = l), (t.e = r), i ? D(t, g) : t) : new h(0);
      }
      function k(e, t, n) {
        var r,
          i = S(e),
          a = y(e.d),
          o = a.length;
        return (
          t
            ? (n && (r = n - o) > 0
                ? (a = a.charAt(0) + `.` + a.slice(1) + w(r))
                : o > 1 && (a = a.charAt(0) + `.` + a.slice(1)),
              (a = a + (i < 0 ? `e` : `e+`) + i))
            : i < 0
              ? ((a = `0.` + w(-i - 1) + a),
                n && (r = n - o) > 0 && (a += w(r)))
              : i >= o
                ? ((a += w(i + 1 - o)),
                  n && (r = n - i - 1) > 0 && (a = a + `.` + w(r)))
                : ((r = i + 1) < o && (a = a.slice(0, r) + `.` + a.slice(r)),
                  n &&
                    (r = n - o) > 0 &&
                    (i + 1 === o && (a += `.`), (a += w(r)))),
          e.s < 0 ? `-` + a : a
        );
      }
      function A(e, t) {
        if (e.length > t) return ((e.length = t), !0);
      }
      function j(e) {
        var t, n, r;
        function i(e) {
          var t = this;
          if (!(t instanceof i)) return new i(e);
          if (((t.constructor = i), e instanceof i)) {
            ((t.s = e.s), (t.e = e.e), (t.d = (e = e.d) ? e.slice() : e));
            return;
          }
          if (typeof e == `number`) {
            if (e * 0 != 0) throw Error(o + e);
            if (e > 0) t.s = 1;
            else if (e < 0) ((e = -e), (t.s = -1));
            else {
              ((t.s = 0), (t.e = 0), (t.d = [0]));
              return;
            }
            if (e === ~~e && e < 1e7) {
              ((t.e = 0), (t.d = [e]));
              return;
            }
            return E(t, e.toString());
          }
          if (typeof e != `string`) throw Error(o + e);
          if (
            (e.charCodeAt(0) === 45
              ? ((e = e.slice(1)), (t.s = -1))
              : (t.s = 1),
            u.test(e))
          )
            E(t, e);
          else throw Error(o + e);
        }
        if (
          ((i.prototype = g),
          (i.ROUND_UP = 0),
          (i.ROUND_DOWN = 1),
          (i.ROUND_CEIL = 2),
          (i.ROUND_FLOOR = 3),
          (i.ROUND_HALF_UP = 4),
          (i.ROUND_HALF_DOWN = 5),
          (i.ROUND_HALF_EVEN = 6),
          (i.ROUND_HALF_CEIL = 7),
          (i.ROUND_HALF_FLOOR = 8),
          (i.clone = j),
          (i.config = i.set = M),
          e === void 0 && (e = {}),
          e)
        )
          for (
            r = [`precision`, `rounding`, `toExpNeg`, `toExpPos`, `LN10`],
              t = 0;
            t < r.length;

          )
            e.hasOwnProperty((n = r[t++])) || (e[n] = this[n]);
        return (i.config(e), i);
      }
      function M(e) {
        if (!e || typeof e != `object`) throw Error(a + `Object expected`);
        var t,
          r,
          i,
          s = [
            `precision`,
            1,
            n,
            `rounding`,
            0,
            8,
            `toExpNeg`,
            -1 / 0,
            0,
            `toExpPos`,
            0,
            1 / 0,
          ];
        for (t = 0; t < s.length; t += 3)
          if ((i = e[(r = s[t])]) !== void 0) {
            if (c(i) === i && i >= s[t + 1] && i <= s[t + 2]) this[r] = i;
            else throw Error(o + r + `: ` + i);
          }
        if ((i = e[(r = `LN10`)]) !== void 0) {
          if (i == Math.LN10) this[r] = new this(i);
          else throw Error(o + r + `: ` + i);
        }
        return this;
      }
      ((r = j(r)),
        (r.default = r.Decimal = r),
        (d = new r(1)),
        typeof define == `function` && define.amd
          ? define(function () {
              return r;
            })
          : t !== void 0 && t.exports
            ? (t.exports = r)
            : ((e ||=
                typeof self < `u` && self && self.self == self
                  ? self
                  : Function(`return this`)()),
              (e.Decimal = r)));
    })(e);
  }),
  Ze = n({
    scaleBand: () => re,
    scaleDiverging: () => He,
    scaleDivergingLog: () => Ue,
    scaleDivergingPow: () => $,
    scaleDivergingSqrt: () => Ge,
    scaleDivergingSymlog: () => We,
    scaleIdentity: () => Ee,
    scaleImplicit: () => T,
    scaleLinear: () => g,
    scaleLog: () => j,
    scaleOrdinal: () => w,
    scalePoint: () => ne,
    scalePow: () => A,
    scaleQuantile: () => K,
    scaleQuantize: () => je,
    scaleRadial: () => W,
    scaleSequential: () => Ie,
    scaleSequentialLog: () => Le,
    scaleSequentialPow: () => X,
    scaleSequentialQuantile: () => Be,
    scaleSequentialSqrt: () => ze,
    scaleSequentialSymlog: () => Re,
    scaleSqrt: () => O,
    scaleSymlog: () => V,
    scaleThreshold: () => q,
    scaleTime: () => be,
    scaleUtc: () => Pe,
    tickFormat: () => s,
  });
function Qe() {
  return (Qe = e(() => {
    (te(),
      De(),
      b(),
      E(),
      H(),
      C(),
      P(),
      G(),
      Ae(),
      Me(),
      Ne(),
      L(),
      Fe(),
      Z(),
      Ve(),
      Ke(),
      p());
  }))();
}
var $e = r((e, t) => {
    var n = Object.prototype.hasOwnProperty,
      r = `~`;
    function i() {}
    Object.create &&
      ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
    function a(e, t, n) {
      ((this.fn = e), (this.context = t), (this.once = n || !1));
    }
    function o(e, t, n, i, o) {
      if (typeof n != `function`)
        throw TypeError(`The listener must be a function`);
      var s = new a(n, i || e, o),
        c = r ? r + t : t;
      return (
        e._events[c]
          ? e._events[c].fn
            ? (e._events[c] = [e._events[c], s])
            : e._events[c].push(s)
          : ((e._events[c] = s), e._eventsCount++),
        e
      );
    }
    function s(e, t) {
      --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
    }
    function c() {
      ((this._events = new i()), (this._eventsCount = 0));
    }
    ((c.prototype.eventNames = function () {
      var e = [],
        t,
        i;
      if (this._eventsCount === 0) return e;
      for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
      return Object.getOwnPropertySymbols
        ? e.concat(Object.getOwnPropertySymbols(t))
        : e;
    }),
      (c.prototype.listeners = function (e) {
        var t = r ? r + e : e,
          n = this._events[t];
        if (!n) return [];
        if (n.fn) return [n.fn];
        for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
        return o;
      }),
      (c.prototype.listenerCount = function (e) {
        var t = r ? r + e : e,
          n = this._events[t];
        return n ? (n.fn ? 1 : n.length) : 0;
      }),
      (c.prototype.emit = function (e, t, n, i, a, o) {
        var s = r ? r + e : e;
        if (!this._events[s]) return !1;
        var c = this._events[s],
          l = arguments.length,
          u,
          d;
        if (c.fn) {
          switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
            case 1:
              return (c.fn.call(c.context), !0);
            case 2:
              return (c.fn.call(c.context, t), !0);
            case 3:
              return (c.fn.call(c.context, t, n), !0);
            case 4:
              return (c.fn.call(c.context, t, n, i), !0);
            case 5:
              return (c.fn.call(c.context, t, n, i, a), !0);
            case 6:
              return (c.fn.call(c.context, t, n, i, a, o), !0);
          }
          for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
          c.fn.apply(c.context, u);
        } else {
          var f = c.length,
            p;
          for (d = 0; d < f; d++)
            switch (
              (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)
            ) {
              case 1:
                c[d].fn.call(c[d].context);
                break;
              case 2:
                c[d].fn.call(c[d].context, t);
                break;
              case 3:
                c[d].fn.call(c[d].context, t, n);
                break;
              case 4:
                c[d].fn.call(c[d].context, t, n, i);
                break;
              default:
                if (!u)
                  for (p = 1, u = Array(l - 1); p < l; p++)
                    u[p - 1] = arguments[p];
                c[d].fn.apply(c[d].context, u);
            }
        }
        return !0;
      }),
      (c.prototype.on = function (e, t, n) {
        return o(this, e, t, n, !1);
      }),
      (c.prototype.once = function (e, t, n) {
        return o(this, e, t, n, !0);
      }),
      (c.prototype.removeListener = function (e, t, n, i) {
        var a = r ? r + e : e;
        if (!this._events[a]) return this;
        if (!t) return (s(this, a), this);
        var o = this._events[a];
        if (o.fn)
          o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
        else {
          for (var c = 0, l = [], u = o.length; c < u; c++)
            (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) &&
              l.push(o[c]);
          l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
        }
        return this;
      }),
      (c.prototype.removeAllListeners = function (e) {
        var t;
        return (
          e
            ? ((t = r ? r + e : e), this._events[t] && s(this, t))
            : ((this._events = new i()), (this._eventsCount = 0)),
          this
        );
      }),
      (c.prototype.off = c.prototype.removeListener),
      (c.prototype.addListener = c.prototype.on),
      (c.prefixed = r),
      (c.EventEmitter = c),
      t !== void 0 && (t.exports = c));
  }),
  et,
  tt;
function nt() {
  return (nt = e(() => {
    ((et = t($e(), 1)), (tt = et.default));
  }))();
}
export { Xe as a, Qe as i, nt as n, Ye as o, Ze as r, tt as t };
//# sourceMappingURL=eventemitter3-986a2a9a95e1.js.map
