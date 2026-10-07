import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./constant-363a14bf6d8f.js";
import { c as n, m as r } from "./math-de3a0e0db4e2.js";
import { n as i, t as a } from "./array-15adaa1bc228.js";
function o(e, t) {
  return t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function s(e) {
  return e;
}
function c() {
  var e = s,
    n = o,
    i = null,
    c = t(0),
    l = t(r),
    u = t(0);
  function d(t) {
    var o,
      s = (t = a(t)).length,
      d,
      f,
      p = 0,
      m = Array(s),
      h = Array(s),
      g = +c.apply(this, arguments),
      _ = Math.min(r, Math.max(-r, l.apply(this, arguments) - g)),
      v,
      y = Math.min(Math.abs(_) / s, u.apply(this, arguments)),
      b = y * (_ < 0 ? -1 : 1),
      x;
    for (o = 0; o < s; ++o)
      (x = h[(m[o] = o)] = +e(t[o], o, t)) > 0 && (p += x);
    for (
      n == null
        ? i != null &&
          m.sort(function (e, n) {
            return i(t[e], t[n]);
          })
        : m.sort(function (e, t) {
            return n(h[e], h[t]);
          }),
        o = 0,
        f = p ? (_ - s * b) / p : 0;
      o < s;
      ++o, g = v
    )
      ((d = m[o]),
        (x = h[d]),
        (v = g + (x > 0 ? x * f : 0) + b),
        (h[d] = {
          data: t[d],
          index: o,
          value: x,
          startAngle: g,
          endAngle: v,
          padAngle: y,
        }));
    return h;
  }
  return (
    (d.value = function (n) {
      return arguments.length
        ? ((e = typeof n == `function` ? n : t(+n)), d)
        : e;
    }),
    (d.sortValues = function (e) {
      return arguments.length ? ((n = e), (i = null), d) : n;
    }),
    (d.sort = function (e) {
      return arguments.length ? ((i = e), (n = null), d) : i;
    }),
    (d.startAngle = function (e) {
      return arguments.length
        ? ((c = typeof e == `function` ? e : t(+e)), d)
        : c;
    }),
    (d.endAngle = function (e) {
      return arguments.length
        ? ((l = typeof e == `function` ? e : t(+e)), d)
        : l;
    }),
    (d.padAngle = function (e) {
      return arguments.length
        ? ((u = typeof e == `function` ? e : t(+e)), d)
        : u;
    }),
    d
  );
}
function l() {
  return (l = e(() => {
    (i(), n());
  }))();
}
export { c as n, l as t };
//# sourceMappingURL=pie-f34043ff89c8.js.map
