import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, r as n } from "./ordinal-654830f58ee1.js";
import { n as r } from "./init-cd6c1f803e47.js";
function i(e, t, n) {
  ((e = +e),
    (t = +t),
    (n = (i = arguments.length) < 2 ? ((t = e), (e = 0), 1) : i < 3 ? 1 : +n));
  for (
    var r = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, a = Array(i);
    ++r < i;

  )
    a[r] = e + r * n;
  return a;
}
function a() {
  var e = n().unknown(void 0),
    t = e.domain,
    o = e.range,
    s = 0,
    c = 1,
    l,
    u,
    d = !1,
    f = 0,
    p = 0,
    m = 0.5;
  delete e.unknown;
  function h() {
    var e = t().length,
      n = c < s,
      r = n ? c : s,
      a = n ? s : c;
    ((l = (a - r) / Math.max(1, e - f + p * 2)),
      d && (l = Math.floor(l)),
      (r += (a - r - l * (e - f)) * m),
      (u = l * (1 - f)),
      d && ((r = Math.round(r)), (u = Math.round(u))));
    var h = i(e).map(function (e) {
      return r + l * e;
    });
    return o(n ? h.reverse() : h);
  }
  return (
    (e.domain = function (e) {
      return arguments.length ? (t(e), h()) : t();
    }),
    (e.range = function (e) {
      return arguments.length
        ? (([s, c] = e), (s = +s), (c = +c), h())
        : [s, c];
    }),
    (e.rangeRound = function (e) {
      return (([s, c] = e), (s = +s), (c = +c), (d = !0), h());
    }),
    (e.bandwidth = function () {
      return u;
    }),
    (e.step = function () {
      return l;
    }),
    (e.round = function (e) {
      return arguments.length ? ((d = !!e), h()) : d;
    }),
    (e.padding = function (e) {
      return arguments.length ? ((f = Math.min(1, (p = +e))), h()) : f;
    }),
    (e.paddingInner = function (e) {
      return arguments.length ? ((f = Math.min(1, e)), h()) : f;
    }),
    (e.paddingOuter = function (e) {
      return arguments.length ? ((p = +e), h()) : p;
    }),
    (e.align = function (e) {
      return arguments.length ? ((m = Math.max(0, Math.min(1, e))), h()) : m;
    }),
    (e.copy = function () {
      return a(t(), [s, c]).round(d).paddingInner(f).paddingOuter(p).align(m);
    }),
    r.apply(h(), arguments)
  );
}
function o(e) {
  var t = e.copy;
  return (
    (e.padding = e.paddingOuter),
    delete e.paddingInner,
    delete e.paddingOuter,
    (e.copy = function () {
      return o(t());
    }),
    e
  );
}
function s() {
  return o(a.apply(null, arguments).paddingInner(1));
}
function c() {
  return (c = e(() => {
    t();
  }))();
}
export { c as n, s as r, a as t };
//# sourceMappingURL=band-7f9eb19564f9.js.map
