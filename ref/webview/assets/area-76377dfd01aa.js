import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./path-3b8129ebc7ff.js";
import { t as r } from "./constant-363a14bf6d8f.js";
import { n as i, t as a } from "./array-15adaa1bc228.js";
import { n as o, t as s } from "./linear-51abf1a86c3b.js";
import { a as c, i as l, n as u, t as d } from "./line-5171f1d885cc.js";
function f(e, n, i) {
  var s = null,
    d = r(!0),
    f = null,
    p = o,
    m = null,
    h = t(g);
  ((e = typeof e == `function` ? e : e === void 0 ? l : r(+e)),
    (n = typeof n == `function` ? n : r(n === void 0 ? 0 : +n)),
    (i = typeof i == `function` ? i : i === void 0 ? c : r(+i)));
  function g(t) {
    var r,
      o,
      c,
      l = (t = a(t)).length,
      u,
      g = !1,
      _,
      v = Array(l),
      y = Array(l);
    for (f ?? (m = p((_ = h()))), r = 0; r <= l; ++r) {
      if (!(r < l && d((u = t[r]), r, t)) === g) {
        if ((g = !g)) ((o = r), m.areaStart(), m.lineStart());
        else {
          for (m.lineEnd(), m.lineStart(), c = r - 1; c >= o; --c)
            m.point(v[c], y[c]);
          (m.lineEnd(), m.areaEnd());
        }
      }
      g &&
        ((v[r] = +e(u, r, t)),
        (y[r] = +n(u, r, t)),
        m.point(s ? +s(u, r, t) : v[r], i ? +i(u, r, t) : y[r]));
    }
    if (_) return ((m = null), _ + `` || null);
  }
  function _() {
    return u().defined(d).curve(p).context(f);
  }
  return (
    (g.x = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : r(+t)), (s = null), g)
        : e;
    }),
    (g.x0 = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : r(+t)), g)
        : e;
    }),
    (g.x1 = function (e) {
      return arguments.length
        ? ((s = e == null ? null : typeof e == `function` ? e : r(+e)), g)
        : s;
    }),
    (g.y = function (e) {
      return arguments.length
        ? ((n = typeof e == `function` ? e : r(+e)), (i = null), g)
        : n;
    }),
    (g.y0 = function (e) {
      return arguments.length
        ? ((n = typeof e == `function` ? e : r(+e)), g)
        : n;
    }),
    (g.y1 = function (e) {
      return arguments.length
        ? ((i = e == null ? null : typeof e == `function` ? e : r(+e)), g)
        : i;
    }),
    (g.lineX0 = g.lineY0 =
      function () {
        return _().x(e).y(n);
      }),
    (g.lineY1 = function () {
      return _().x(e).y(i);
    }),
    (g.lineX1 = function () {
      return _().x(s).y(n);
    }),
    (g.defined = function (e) {
      return arguments.length
        ? ((d = typeof e == `function` ? e : r(!!e)), g)
        : d;
    }),
    (g.curve = function (e) {
      return arguments.length ? ((p = e), f != null && (m = p(f)), g) : p;
    }),
    (g.context = function (e) {
      return arguments.length
        ? (e == null ? (f = m = null) : (m = p((f = e))), g)
        : f;
    }),
    g
  );
}
function p() {
  return (p = e(() => {
    (i(), s(), d(), n());
  }))();
}
export { p as n, f as t };
//# sourceMappingURL=area-76377dfd01aa.js.map
