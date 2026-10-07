import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./path-3b8129ebc7ff.js";
import { t as r } from "./constant-363a14bf6d8f.js";
import {
  a as i,
  c as a,
  d as o,
  f as s,
  i as c,
  l,
  m as u,
  n as d,
  p as f,
  r as p,
  s as m,
  t as h,
  u as g,
} from "./math-de3a0e0db4e2.js";
function _(e) {
  return e.innerRadius;
}
function v(e) {
  return e.outerRadius;
}
function y(e) {
  return e.startAngle;
}
function b(e) {
  return e.endAngle;
}
function x(e) {
  return e && e.padAngle;
}
function S(e, t, n, r, i, a, o, s) {
  var c = n - e,
    l = r - t,
    u = o - i,
    d = s - a,
    f = d * c - u * l;
  if (!(f * f < 1e-12))
    return ((f = (u * (t - a) - d * (e - i)) / f), [e + f * c, t + f * l]);
}
function C(e, t, n, r, i, a, o) {
  var s = e - n,
    c = t - r,
    u = (o ? a : -a) / f(s * s + c * c),
    d = u * c,
    p = -u * s,
    m = e + d,
    h = t + p,
    g = n + d,
    _ = r + p,
    v = (m + g) / 2,
    y = (h + _) / 2,
    b = g - m,
    x = _ - h,
    S = b * b + x * x,
    C = i - a,
    w = m * _ - g * h,
    T = (x < 0 ? -1 : 1) * f(l(0, C * C * S - w * w)),
    E = (w * x - b * T) / S,
    D = (-w * b - x * T) / S,
    O = (w * x + b * T) / S,
    k = (-w * b + x * T) / S,
    A = E - v,
    j = D - y,
    M = O - v,
    N = k - y;
  return (
    A * A + j * j > M * M + N * N && ((E = O), (D = k)),
    {
      cx: E,
      cy: D,
      x01: -d,
      y01: -p,
      x11: E * (i / C - 1),
      y11: D * (i / C - 1),
    }
  );
}
function w() {
  var e = _,
    n = v,
    a = r(0),
    l = null,
    w = y,
    T = b,
    E = x,
    D = null,
    O = t(k);
  function k() {
    var t,
      r,
      _ = +e.apply(this, arguments),
      v = +n.apply(this, arguments),
      y = w.apply(this, arguments) - m,
      b = T.apply(this, arguments) - m,
      x = h(b - y),
      k = b > y;
    if (((D ||= t = O()), v < _ && ((r = v), (v = _), (_ = r)), !(v > 1e-12)))
      D.moveTo(0, 0);
    else if (x > u - 1e-12)
      (D.moveTo(v * i(y), v * s(y)),
        D.arc(0, 0, v, y, b, !k),
        _ > 1e-12 && (D.moveTo(_ * i(b), _ * s(b)), D.arc(0, 0, _, b, y, k)));
    else {
      var A = y,
        j = b,
        M = y,
        N = b,
        P = x,
        F = x,
        I = E.apply(this, arguments) / 2,
        L = I > 1e-12 && (l ? +l.apply(this, arguments) : f(_ * _ + v * v)),
        R = g(h(v - _) / 2, +a.apply(this, arguments)),
        z = R,
        B = R,
        V,
        H;
      if (L > 1e-12) {
        var U = p((L / _) * s(I)),
          W = p((L / v) * s(I));
        ((P -= U * 2) > 1e-12
          ? ((U *= k ? 1 : -1), (M += U), (N -= U))
          : ((P = 0), (M = N = (y + b) / 2)),
          (F -= W * 2) > 1e-12
            ? ((W *= k ? 1 : -1), (A += W), (j -= W))
            : ((F = 0), (A = j = (y + b) / 2)));
      }
      var G = v * i(A),
        K = v * s(A),
        q = _ * i(N),
        J = _ * s(N);
      if (R > 1e-12) {
        var Y = v * i(j),
          X = v * s(j),
          Z = _ * i(M),
          Q = _ * s(M),
          $;
        if (x < o) {
          if (($ = S(G, K, Z, Q, Y, X, q, J))) {
            var ee = G - $[0],
              te = K - $[1],
              ne = Y - $[0],
              re = X - $[1],
              ie =
                1 /
                s(
                  d(
                    (ee * ne + te * re) /
                      (f(ee * ee + te * te) * f(ne * ne + re * re)),
                  ) / 2,
                ),
              ae = f($[0] * $[0] + $[1] * $[1]);
            ((z = g(R, (_ - ae) / (ie - 1))), (B = g(R, (v - ae) / (ie + 1))));
          } else z = B = 0;
        }
      }
      (F > 1e-12
        ? B > 1e-12
          ? ((V = C(Z, Q, G, K, v, B, k)),
            (H = C(Y, X, q, J, v, B, k)),
            D.moveTo(V.cx + V.x01, V.cy + V.y01),
            B < R
              ? D.arc(V.cx, V.cy, B, c(V.y01, V.x01), c(H.y01, H.x01), !k)
              : (D.arc(V.cx, V.cy, B, c(V.y01, V.x01), c(V.y11, V.x11), !k),
                D.arc(
                  0,
                  0,
                  v,
                  c(V.cy + V.y11, V.cx + V.x11),
                  c(H.cy + H.y11, H.cx + H.x11),
                  !k,
                ),
                D.arc(H.cx, H.cy, B, c(H.y11, H.x11), c(H.y01, H.x01), !k)))
          : (D.moveTo(G, K), D.arc(0, 0, v, A, j, !k))
        : D.moveTo(G, K),
        !(_ > 1e-12) || !(P > 1e-12)
          ? D.lineTo(q, J)
          : z > 1e-12
            ? ((V = C(q, J, Y, X, _, -z, k)),
              (H = C(G, K, Z, Q, _, -z, k)),
              D.lineTo(V.cx + V.x01, V.cy + V.y01),
              z < R
                ? D.arc(V.cx, V.cy, z, c(V.y01, V.x01), c(H.y01, H.x01), !k)
                : (D.arc(V.cx, V.cy, z, c(V.y01, V.x01), c(V.y11, V.x11), !k),
                  D.arc(
                    0,
                    0,
                    _,
                    c(V.cy + V.y11, V.cx + V.x11),
                    c(H.cy + H.y11, H.cx + H.x11),
                    k,
                  ),
                  D.arc(H.cx, H.cy, z, c(H.y11, H.x11), c(H.y01, H.x01), !k)))
            : D.arc(0, 0, _, N, M, k));
    }
    if ((D.closePath(), t)) return ((D = null), t + `` || null);
  }
  return (
    (k.centroid = function () {
      var t = (+e.apply(this, arguments) + +n.apply(this, arguments)) / 2,
        r = (+w.apply(this, arguments) + +T.apply(this, arguments)) / 2 - o / 2;
      return [i(r) * t, s(r) * t];
    }),
    (k.innerRadius = function (t) {
      return arguments.length
        ? ((e = typeof t == `function` ? t : r(+t)), k)
        : e;
    }),
    (k.outerRadius = function (e) {
      return arguments.length
        ? ((n = typeof e == `function` ? e : r(+e)), k)
        : n;
    }),
    (k.cornerRadius = function (e) {
      return arguments.length
        ? ((a = typeof e == `function` ? e : r(+e)), k)
        : a;
    }),
    (k.padRadius = function (e) {
      return arguments.length
        ? ((l = e == null ? null : typeof e == `function` ? e : r(+e)), k)
        : l;
    }),
    (k.startAngle = function (e) {
      return arguments.length
        ? ((w = typeof e == `function` ? e : r(+e)), k)
        : w;
    }),
    (k.endAngle = function (e) {
      return arguments.length
        ? ((T = typeof e == `function` ? e : r(+e)), k)
        : T;
    }),
    (k.padAngle = function (e) {
      return arguments.length
        ? ((E = typeof e == `function` ? e : r(+e)), k)
        : E;
    }),
    (k.context = function (e) {
      return arguments.length ? ((D = e ?? null), k) : D;
    }),
    k
  );
}
function T() {
  return (T = e(() => {
    (a(), n());
  }))();
}
export { T as n, w as t };
//# sourceMappingURL=arc-a62fdff23ebe.js.map
