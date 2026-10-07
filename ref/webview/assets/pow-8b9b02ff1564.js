import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C as t,
  D as n,
  _ as r,
  c as i,
  l as a,
  r as o,
  s,
  t as c,
  u as l,
  w as u,
  y as d,
} from "./linear-679e303fb101.js";
import { i as f, n as p, o as m } from "./nice-2b3cc20611af.js";
import {
  o as h,
  r as g,
  s as _,
  t as v,
} from "./defaultLocale-1a6eeada7f42.js";
import { n as y } from "./init-cd6c1f803e47.js";
function b(e = n) {
  if (e === n) return x;
  if (typeof e != `function`) throw TypeError(`compare is not a function`);
  return (t, n) => {
    let r = e(t, n);
    return r || r === 0 ? r : (e(n, n) === 0) - (e(t, t) === 0);
  };
}
function x(e, t) {
  return (
    (e == null || !(e >= e)) - (t == null || !(t >= t)) ||
    (e < t ? -1 : +(e > t))
  );
}
function S() {
  return (S = e(() => {}))();
}
function C(e, t, n = 0, r = 1 / 0, i) {
  if (
    ((t = Math.floor(t)),
    (n = Math.floor(Math.max(0, n))),
    (r = Math.floor(Math.min(e.length - 1, r))),
    !(n <= t && t <= r))
  )
    return e;
  for (i = i === void 0 ? x : b(i); r > n; ) {
    if (r - n > 600) {
      let a = r - n + 1,
        o = t - n + 1,
        s = Math.log(a),
        c = 0.5 * Math.exp((2 * s) / 3),
        l = 0.5 * Math.sqrt((s * c * (a - c)) / a) * (o - a / 2 < 0 ? -1 : 1),
        u = Math.max(n, Math.floor(t - (o * c) / a + l)),
        d = Math.min(r, Math.floor(t + ((a - o) * c) / a + l));
      C(e, t, u, d, i);
    }
    let a = e[t],
      o = n,
      s = r;
    for (w(e, n, t), i(e[r], a) > 0 && w(e, n, r); o < s; ) {
      for (w(e, o, s), ++o, --s; i(e[o], a) < 0; ) ++o;
      for (; i(e[s], a) > 0; ) --s;
    }
    (i(e[n], a) === 0 ? w(e, n, s) : (++s, w(e, s, r)),
      s <= t && (n = s + 1),
      t <= s && (r = s - 1));
  }
  return e;
}
function w(e, t, n) {
  let r = e[t];
  ((e[t] = e[n]), (e[n] = r));
}
function T() {
  return (T = e(() => {
    S();
  }))();
}
function E(e, t, n) {
  if (((e = Float64Array.from(u(e, n))), (r = e.length) && !isNaN((t = +t)))) {
    if (t <= 0 || r < 2) return f(e);
    if (t >= 1) return m(e);
    var r,
      i = (r - 1) * t,
      a = Math.floor(i),
      o = m(C(e, a).subarray(0, a + 1));
    return o + (f(e.subarray(a + 1)) - o) * (i - a);
  }
}
function D(e, n, r = t) {
  if ((i = e.length) && !isNaN((n = +n))) {
    if (n <= 0 || i < 2) return +r(e[0], 0, e);
    if (n >= 1) return +r(e[i - 1], i - 1, e);
    var i,
      a = (i - 1) * n,
      o = Math.floor(a),
      s = +r(e[o], o, e);
    return s + (+r(e[o + 1], o + 1, e) - s) * (a - o);
  }
}
function O() {
  return (O = e(() => {
    T();
  }))();
}
function k(e) {
  return Math.log(e);
}
function A(e) {
  return Math.exp(e);
}
function j(e) {
  return -Math.log(-e);
}
function M(e) {
  return -Math.exp(-e);
}
function N(e) {
  return isFinite(e) ? +(`1e` + e) : e < 0 ? 0 : e;
}
function P(e) {
  return e === 10 ? N : e === Math.E ? Math.exp : (t) => e ** +t;
}
function F(e) {
  return e === Math.E
    ? Math.log
    : (e === 10 && Math.log10) ||
        (e === 2 && Math.log2) ||
        ((e = Math.log(e)), (t) => Math.log(t) / e);
}
function I(e) {
  return (t, n) => -e(-t, n);
}
function L(e) {
  let t = e(k, A),
    n = t.domain,
    r = 10,
    i,
    a;
  function o() {
    return (
      (i = F(r)),
      (a = P(r)),
      n()[0] < 0 ? ((i = I(i)), (a = I(a)), e(j, M)) : e(k, A),
      t
    );
  }
  return (
    (t.base = function (e) {
      return arguments.length ? ((r = +e), o()) : r;
    }),
    (t.domain = function (e) {
      return arguments.length ? (n(e), o()) : n();
    }),
    (t.ticks = (e) => {
      let t = n(),
        o = t[0],
        s = t[t.length - 1],
        c = s < o;
      c && ([o, s] = [s, o]);
      let l = i(o),
        u = i(s),
        f,
        p,
        m = e == null ? 10 : +e,
        h = [];
      if (!(r % 1) && u - l < m) {
        if (((l = Math.floor(l)), (u = Math.ceil(u)), o > 0)) {
          for (; l <= u; ++l)
            for (f = 1; f < r; ++f)
              if (((p = l < 0 ? f / a(-l) : f * a(l)), !(p < o))) {
                if (p > s) break;
                h.push(p);
              }
        } else
          for (; l <= u; ++l)
            for (f = r - 1; f >= 1; --f)
              if (((p = l > 0 ? f / a(-l) : f * a(l)), !(p < o))) {
                if (p > s) break;
                h.push(p);
              }
        h.length * 2 < m && (h = d(o, s, m));
      } else h = d(l, u, Math.min(u - l, m)).map(a);
      return c ? h.reverse() : h;
    }),
    (t.tickFormat = (e, n) => {
      if (
        ((e ??= 10),
        (n ??= r === 10 ? `s` : `,`),
        typeof n != `function` &&
          (!(r % 1) && (n = h(n)).precision == null && (n.trim = !0),
          (n = v(n))),
        e === 1 / 0)
      )
        return n;
      let o = Math.max(1, (r * e) / t.ticks().length);
      return (e) => {
        let t = e / a(Math.round(i(e)));
        return (t * r < r - 0.5 && (t *= r), t <= o ? n(e) : ``);
      };
    }),
    (t.nice = () =>
      n(
        p(n(), {
          floor: (e) => a(Math.floor(i(e))),
          ceil: (e) => a(Math.ceil(i(e))),
        }),
      )),
    t
  );
}
function R() {
  let e = L(l()).domain([1, 10]);
  return ((e.copy = () => s(e, R()).base(e.base())), y.apply(e, arguments), e);
}
function z() {
  return (z = e(() => {
    (r(), g(), _(), a());
  }))();
}
function B(e) {
  return function (t) {
    return t < 0 ? -((-t) ** +e) : t ** +e;
  };
}
function V(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function H(e) {
  return e < 0 ? -e * e : e * e;
}
function U(e) {
  var t = e(i, i),
    n = 1;
  function r() {
    return n === 1 ? e(i, i) : n === 0.5 ? e(V, H) : e(B(n), B(1 / n));
  }
  return (
    (t.exponent = function (e) {
      return arguments.length ? ((n = +e), r()) : n;
    }),
    o(t)
  );
}
function W() {
  var e = U(l());
  return (
    (e.copy = function () {
      return s(e, W()).exponent(e.exponent());
    }),
    y.apply(e, arguments),
    e
  );
}
function G() {
  return W.apply(null, arguments).exponent(0.5);
}
function K() {
  return (K = e(() => {
    (c(), a());
  }))();
}
export {
  z as a,
  O as c,
  G as i,
  E as l,
  W as n,
  R as o,
  U as r,
  L as s,
  K as t,
  D as u,
};
//# sourceMappingURL=pow-8b9b02ff1564.js.map
