import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./linear-679e303fb101.js";
var r, i;
function a() {
  return (a = e(() => {
    ((r = { width: 360, height: 220, padding: 0 }),
      (i = { width: 360, height: 360, padding: 0 }),
      r.width,
      r.height,
      r.padding);
  }))();
}
var o,
  s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  ee,
  y,
  b,
  x,
  S,
  C,
  te,
  w,
  T,
  E,
  D,
  O,
  k,
  ne,
  re,
  ie,
  ae,
  A,
  oe,
  j,
  M,
  N,
  P,
  F,
  I,
  se,
  L,
  R,
  z,
  B,
  V,
  H,
  ce,
  le,
  U,
  W,
  ue,
  de,
  G,
  fe,
  K,
  pe,
  q,
  J,
  me,
  Y;
function he() {
  return (he = e(() => {
    (n(),
      a(),
      (o = [-10, 10]),
      (s = o[1] - o[0]),
      (c = 1e6),
      (l = 2 * Math.PI),
      (u = Math.PI * 0.9),
      (d = 0.25),
      (f = 4),
      (p = 2e3),
      (m = 321),
      (h = 20),
      (g = 0.1),
      (_ = 1e-12),
      (v = 600),
      (ee = 1e4),
      (y = 2e4),
      (b = 5e4),
      (x = 14),
      (S = 20),
      (C = 2),
      (te = 0.75),
      (w = (e, t, n) => Math.max(t, Math.min(n, e))),
      (T = (e) => typeof e == `number` && Number.isFinite(e)),
      (E = (e, t) => {
        let n = Math.abs(e),
          r = Math.abs(t);
        for (; r !== 0; ) {
          let e = n % r;
          ((n = r), (r = e));
        }
        return n === 0 ? 1 : n;
      }),
      (D = (e, t) => {
        if (!Number.isInteger(e) || !Number.isInteger(t) || t === 0)
          return null;
        let n = t < 0 ? -1 : 1,
          r = E(e, t);
        return { numerator: (e / r) * n, denominator: Math.abs(t / r) };
      }),
      (O = (e, t) =>
        Number.isInteger(t) ? D(e.numerator * t, e.denominator) : null),
      (k = (e, t, n) => {
        let r = n === `+` ? 1 : -1;
        return D(
          e.numerator * t.denominator + r * t.numerator * e.denominator,
          e.denominator * t.denominator,
        );
      }),
      (ne = (e, t) =>
        D(e.numerator * t.numerator, e.denominator * t.denominator)),
      (re = (e, t) =>
        t.numerator === 0
          ? null
          : D(e.numerator * t.denominator, e.denominator * t.numerator)),
      (ie = (e, t) => {
        if (t.denominator === 1) return e ** +t.numerator;
        if (e === 0 && t.numerator < 0) return NaN;
        if (e >= 0) return e ** +(t.numerator / t.denominator);
        if (t.denominator % 2 == 0) return NaN;
        let n = Math.abs(e) ** +(Math.abs(t.numerator) / t.denominator),
          r = Math.abs(t.numerator) % 2 == 0 ? n : -n;
        return t.numerator < 0 ? 1 / r : r;
      }),
      (ae = (e, t, n) =>
        e <= 0 && t >= 0 ? !0 : e >= 0 ? e <= n * 2 : Math.abs(t) <= n * 2),
      (A = (e, t) => {
        if (e.length === 0) return NaN;
        let n = (e.length - 1) * t,
          r = Math.floor(n),
          i = n - r,
          a = e[r];
        return a + (e[Math.min(r + 1, e.length - 1)] - a) * i;
      }),
      (oe = (e, t, n, r, i, a) => {
        let o = i - n,
          s = a - r,
          c = e - n,
          l = t - r,
          u = o * o + s * s;
        if (u === 0) return Math.hypot(e - n, t - r);
        let d = (c * o + l * s) / u;
        d = w(d, 0, 1);
        let f = n + d * o,
          p = r + d * s;
        return Math.hypot(e - f, t - p);
      }),
      (j = (e, t = {}) =>
        e === `pi`
          ? Math.PI
          : e === `e`
            ? Math.E
            : Object.hasOwn(t, e)
              ? (t[e] ?? NaN)
              : 1),
      (M = (e, t) => ({
        xCoefficient: e.xCoefficient * t,
        constant: e.constant * t,
      })),
      (N = (e, t) => ({
        quadratic: e.quadratic * t,
        linear: e.linear * t,
        constant: e.constant * t,
      })),
      (P = (e, t, n) => {
        if (e == null || t == null) return null;
        let r = e.quadratic === 0 ? (e.linear === 0 ? 0 : 1) : 2,
          i = t.quadratic === 0 ? (t.linear === 0 ? 0 : 1) : 2;
        switch (n) {
          case `+`:
            return {
              quadratic: e.quadratic + t.quadratic,
              linear: e.linear + t.linear,
              constant: e.constant + t.constant,
            };
          case `-`:
            return {
              quadratic: e.quadratic - t.quadratic,
              linear: e.linear - t.linear,
              constant: e.constant - t.constant,
            };
          case `*`:
            return r + i > 2
              ? null
              : {
                  quadratic:
                    e.quadratic * t.constant +
                    e.linear * t.linear +
                    e.constant * t.quadratic,
                  linear: e.linear * t.constant + e.constant * t.linear,
                  constant: e.constant * t.constant,
                };
          case `/`:
            return i !== 0 || t.constant === 0 ? null : N(e, 1 / t.constant);
          case `^`:
            return i !== 0 || !Number.isInteger(t.constant)
              ? null
              : t.constant === 0
                ? { quadratic: 0, linear: 0, constant: 1 }
                : t.constant === 1
                  ? e
                  : t.constant === 2
                    ? r > 1
                      ? null
                      : {
                          quadratic:
                            e.linear * e.linear + 2 * e.quadratic * e.constant,
                          linear: 2 * e.linear * e.constant,
                          constant: e.constant * e.constant,
                        }
                    : null;
        }
      }),
      (F = (e) => {
        if (Math.abs(e.quadratic) > 1e-9) {
          let t = e.linear * e.linear - 4 * e.quadratic * e.constant;
          if (t < 0) return [];
          let n = Math.sqrt(Math.max(0, t));
          return [
            (-e.linear - n) / (2 * e.quadratic),
            (-e.linear + n) / (2 * e.quadratic),
          ].filter(Number.isFinite);
        }
        return Math.abs(e.linear) > 1e-9
          ? [-e.constant / e.linear].filter(Number.isFinite)
          : [];
      }),
      (I = (e, t, n) => {
        if (e == null || t == null) return null;
        switch (n) {
          case `+`:
            return {
              xCoefficient: e.xCoefficient + t.xCoefficient,
              constant: e.constant + t.constant,
            };
          case `-`:
            return {
              xCoefficient: e.xCoefficient - t.xCoefficient,
              constant: e.constant - t.constant,
            };
          case `*`:
            return e.xCoefficient === 0
              ? M(t, e.constant)
              : t.xCoefficient === 0
                ? M(e, t.constant)
                : null;
          case `/`:
            return t.xCoefficient !== 0 || t.constant === 0
              ? null
              : M(e, 1 / t.constant);
          case `^`:
            return t.xCoefficient === 0
              ? t.constant === 0
                ? { xCoefficient: 0, constant: 1 }
                : t.constant === 1
                  ? e
                  : e.xCoefficient === 0
                    ? { xCoefficient: 0, constant: e.constant ** +t.constant }
                    : null
              : null;
        }
      }),
      (se = (e) => (e === `tan` ? u : l)),
      (L = (e, t, n) =>
        !Number.isFinite(e) || !Number.isFinite(t) || t <= 1e-9
          ? null
          : { offset: e, step: t, pole: n }),
      (R = (e, t = {}) => {
        let n = [];
        for (let r of e) {
          if (r.type === `number`) {
            n.push({
              affine: { xCoefficient: 0, constant: r.value },
              trigHints: [],
              polynomial: { quadratic: 0, linear: 0, constant: r.value },
              periodicAnchors: [],
              poleXs: [],
            });
            continue;
          }
          if (r.type === `identifier`) {
            n.push({
              affine:
                r.value === `x`
                  ? { xCoefficient: 1, constant: 0 }
                  : { xCoefficient: 0, constant: j(r.value, t) },
              trigHints: [],
              polynomial:
                r.value === `x`
                  ? { quadratic: 0, linear: 1, constant: 0 }
                  : { quadratic: 0, linear: 0, constant: j(r.value, t) },
              periodicAnchors: [],
              poleXs: [],
            });
            continue;
          }
          if (r.type === `operator`) {
            let e = n.pop(),
              t = n.pop();
            if (!t || !e) return o;
            n.push({
              affine: I(t.affine, e.affine, r.value),
              trigHints: t.trigHints.concat(e.trigHints),
              polynomial: P(t.polynomial, e.polynomial, r.value),
              periodicAnchors: t.periodicAnchors.concat(e.periodicAnchors),
              poleXs:
                r.value === `/` && e.polynomial != null
                  ? t.poleXs.concat(e.poleXs).concat(F(e.polynomial))
                  : t.poleXs.concat(e.poleXs),
            });
            continue;
          }
          if (r.type === `function`) {
            let e = n.pop();
            if (!e) return o;
            let t = e.trigHints.slice(),
              i = e.periodicAnchors.slice();
            if (
              (r.value === `sin` || r.value === `cos` || r.value === `tan`) &&
              e.affine != null
            ) {
              let n = Math.abs(e.affine.xCoefficient);
              if (n > 1e-9) {
                let a = Math.min(se(r.value) / n, c);
                if (Number.isFinite(a) && a > s) {
                  let n = -e.affine.constant / e.affine.xCoefficient;
                  Number.isFinite(n) && t.push({ centerX: n, span: a });
                }
                let o =
                  ((r.value === `tan` ? Math.PI : l) / n) *
                  (r.value === `tan` ? 3 : 4);
                if (Number.isFinite(o) && o < s * 0.75) {
                  let n = -e.affine.constant / e.affine.xCoefficient;
                  Number.isFinite(n) && t.push({ centerX: n, span: o });
                }
                let u = Math.PI / n;
                if (r.value === `sin`) {
                  let t = L(-e.affine.constant / e.affine.xCoefficient, u, !1),
                    n = L(
                      (Math.PI / 2 - e.affine.constant) / e.affine.xCoefficient,
                      u,
                      !1,
                    );
                  (t && i.push(t), n && i.push(n));
                } else if (r.value === `cos`) {
                  let t = L(
                      (Math.PI / 2 - e.affine.constant) / e.affine.xCoefficient,
                      u,
                      !1,
                    ),
                    n = L(-e.affine.constant / e.affine.xCoefficient, u, !1);
                  (t && i.push(t), n && i.push(n));
                } else if (r.value === `tan`) {
                  let t = L(-e.affine.constant / e.affine.xCoefficient, u, !1),
                    n = L(
                      (Math.PI / 2 - e.affine.constant) / e.affine.xCoefficient,
                      u,
                      !0,
                    );
                  (t && i.push(t), n && i.push(n));
                }
              }
            }
            n.push({
              affine:
                r.value === `neg` && e.affine != null ? M(e.affine, -1) : null,
              trigHints: t,
              polynomial:
                r.value === `neg` && e.polynomial != null
                  ? N(e.polynomial, -1)
                  : null,
              periodicAnchors: i,
              poleXs: e.poleXs,
            });
          }
        }
        if (n.length !== 1) return o;
        let r = n[0].trigHints.reduce(
          (e, t) => (e == null || t.span > e.span ? t : e),
          null,
        );
        if (!r) return o;
        let i = r.span / 2;
        return [r.centerX - i, r.centerX + i];
      }),
      (z = (e, t, n, r) => {
        let [i, a] = e,
          o = a - i,
          s = [];
        for (let e = 0; e < t && !(n.remaining <= 0); e += 1) {
          let a = i + (o * e) / (t - 1);
          --n.remaining;
          let c = r(a);
          s.push({
            x: a,
            y: Number.isFinite(c) && Math.abs(c) <= 1e100 ? c : null,
          });
        }
        return s;
      }),
      (B = (e) => {
        let t = 0,
          n = null,
          r = null;
        for (let i of e)
          i.y != null &&
            ((t += 1),
            (n = n == null ? i.x : Math.min(n, i.x)),
            (r = r == null ? i.x : Math.max(r, i.x)));
        return {
          finiteCount: t,
          finiteFraction: e.length === 0 ? 0 : t / e.length,
          finiteMinX: n,
          finiteMaxX: r,
        };
      }),
      (V = (e) => e.finiteCount < h || e.finiteFraction < g),
      (H = (e, t) => {
        let { finiteMinX: n, finiteMaxX: r } = t;
        if (
          n == null ||
          r == null ||
          t.finiteCount < 3 ||
          !Number.isFinite(n) ||
          !Number.isFinite(r)
        )
          return null;
        let [i, a] = e,
          o = a - i,
          c = r - n,
          l = s * 0.075,
          u = Math.max(l, c * 0.1),
          d = (o / 320) * 1.5,
          f = n <= i + d,
          p = r >= a - d;
        if (p && !f) {
          let e = n - l;
          return [e, e + s];
        }
        if (f && !p) {
          let e = r + l;
          return [e - s, e];
        }
        let m = Math.min(s, Math.max(s * 0.25, c + u * 2)),
          h = (n + r) / 2;
        return [h - m / 2, h + m / 2];
      }),
      (ce = (e, t, n) => {
        let r = H(o, B(t));
        if (r) return r;
        for (let t of [100, 200, 1e3, 2e4, c]) {
          if (e.remaining < m) break;
          let r = [-t / 2, t / 2],
            i = z(r, m, e, n),
            a = H(r, B(i));
          if (a) return a;
        }
        return null;
      }),
      (le = (e, t = {}, n = (n) => pe(e, n, t)) => {
        let r = R(e, t);
        if (Math.abs(r[0] - o[0]) > 1e-9 || Math.abs(r[1] - o[1]) > 1e-9)
          return r;
        let i = { remaining: p },
          a = z(o, m, i, n),
          s = B(a);
        return V(s) ? (ce(i, a, n) ?? o) : o;
      }),
      (U = (e, t, n) => {
        let r = [];
        for (let i of e) {
          let e = Math.ceil((t - i.offset) / i.step),
            a = Math.floor((n - i.offset) / i.step),
            o = a - e + 1;
          if (o <= 0) continue;
          let s = Math.max(1, Math.ceil(o / 512));
          for (let t = e; t <= a; t += s) r.push(i.offset + t * i.step);
          (a - e) % s !== 0 && r.push(i.offset + a * i.step);
        }
        return r.filter((e) => e >= t && e <= n);
      }),
      (W = (e, t = {}) => {
        let n = [];
        for (let r of e) {
          if (r.type === `number`) {
            n.push({
              affine: { xCoefficient: 0, constant: r.value },
              trigHints: [],
              polynomial: { quadratic: 0, linear: 0, constant: r.value },
              periodicAnchors: [],
              poleXs: [],
            });
            continue;
          }
          if (r.type === `identifier`) {
            n.push({
              affine:
                r.value === `x`
                  ? { xCoefficient: 1, constant: 0 }
                  : { xCoefficient: 0, constant: j(r.value, t) },
              trigHints: [],
              polynomial:
                r.value === `x`
                  ? { quadratic: 0, linear: 1, constant: 0 }
                  : { quadratic: 0, linear: 0, constant: j(r.value, t) },
              periodicAnchors: [],
              poleXs: [],
            });
            continue;
          }
          if (r.type === `operator`) {
            let e = n.pop(),
              t = n.pop();
            if (!t || !e) return { periodicAnchors: [], poleXs: [] };
            n.push({
              affine: I(t.affine, e.affine, r.value),
              trigHints: t.trigHints.concat(e.trigHints),
              polynomial: P(t.polynomial, e.polynomial, r.value),
              periodicAnchors: t.periodicAnchors.concat(e.periodicAnchors),
              poleXs:
                r.value === `/` && e.polynomial != null
                  ? t.poleXs.concat(e.poleXs).concat(F(e.polynomial))
                  : t.poleXs.concat(e.poleXs),
            });
            continue;
          }
          if (r.type === `function`) {
            let e = n.pop();
            if (!e) return { periodicAnchors: [], poleXs: [] };
            let t = e.trigHints.slice(),
              i = e.periodicAnchors.slice();
            if (
              (r.value === `sin` || r.value === `cos` || r.value === `tan`) &&
              e.affine != null
            ) {
              let t = Math.abs(e.affine.xCoefficient);
              if (t > 1e-9) {
                let n = Math.PI / t;
                if (r.value === `sin`) {
                  let t = L(-e.affine.constant / e.affine.xCoefficient, n, !1),
                    r = L(
                      (Math.PI / 2 - e.affine.constant) / e.affine.xCoefficient,
                      n,
                      !1,
                    );
                  (t && i.push(t), r && i.push(r));
                } else if (r.value === `cos`) {
                  let t = L(
                      (Math.PI / 2 - e.affine.constant) / e.affine.xCoefficient,
                      n,
                      !1,
                    ),
                    r = L(-e.affine.constant / e.affine.xCoefficient, n, !1);
                  (t && i.push(t), r && i.push(r));
                } else if (r.value === `tan`) {
                  let t = L(-e.affine.constant / e.affine.xCoefficient, n, !1),
                    r = L(
                      (Math.PI / 2 - e.affine.constant) / e.affine.xCoefficient,
                      n,
                      !0,
                    );
                  (t && i.push(t), r && i.push(r));
                }
              }
            }
            n.push({
              affine:
                r.value === `neg` && e.affine != null ? M(e.affine, -1) : null,
              trigHints: t,
              polynomial:
                r.value === `neg` && e.polynomial != null
                  ? N(e.polynomial, -1)
                  : null,
              periodicAnchors: i,
              poleXs: e.poleXs,
            });
          }
        }
        return n.length === 1
          ? { periodicAnchors: n[0].periodicAnchors, poleXs: n[0].poleXs }
          : { periodicAnchors: [], poleXs: [] };
      }),
      (ue = (e, t, n) => {
        let r = Math.ceil(e),
          i = Math.floor(t);
        if (r > i || n === 0) return [];
        let a = i - r + 1,
          o = Math.max(1, Math.ceil(a / n)),
          s = [];
        for (let e = r; e <= i; e += o) s.push(e);
        return (
          s[s.length - 1] !== i && s.push(i),
          e <= 0 && t >= 0 && !s.includes(0) && s.push(0),
          s.sort((e, t) => e - t)
        );
      }),
      (de = (e, t, n) =>
        e?.y == null || t?.y == null ? !1 : Math.abs(t.y - e.y) <= n),
      (G = (e, t) =>
        e
          .sort((e, t) => e - t)
          .filter((e, n, r) => {
            let i = r[n - 1];
            return i == null || Math.abs(e - i) > t;
          })),
      (fe = (e, t, n) => {
        let r = e.filter((e) => e.y != null);
        if (r.length < 3) return null;
        let i = n - t,
          a = Math.max(i * 0.01, 0.05),
          o = [],
          s = [];
        for (let e = 1; e < r.length; e += 1) {
          let t = r[e - 1],
            n = r[e];
          if (t.y === 0) {
            o.push(t.x);
            continue;
          }
          if (n.y === 0) {
            o.push(n.x);
            continue;
          }
          if (t.y * n.y < 0) {
            let e = -t.y / (n.y - t.y);
            o.push(t.x + e * (n.x - t.x));
          }
        }
        for (let e = 1; e < r.length - 1; e += 1) {
          let t = r[e - 1],
            n = r[e],
            i = r[e + 1],
            a = n.y <= t.y && n.y <= i.y,
            o = n.y >= t.y && n.y >= i.y;
          (a || o) && s.push(n.x);
        }
        let c = G(
          o.concat(s).filter((e) => e >= t && e <= n),
          a,
        );
        if (c.length === 0) return null;
        let l = c[0],
          u = c[c.length - 1],
          d = u - l,
          f =
            c.length === 1
              ? Math.max(i * 0.24, 1.5)
              : Math.max(d * 2.5, i * 0.2),
          p = (l + u) / 2,
          m = f / 2,
          h = Math.max(t, p - m),
          g = Math.min(n, p + m),
          _ = r
            .filter((e) => e.x >= h && e.x <= g)
            .map((e) => e.y)
            .sort((e, t) => e - t);
        return _.length < 10
          ? null
          : { yMin: _[0], yMax: _[_.length - 1], featureCount: c.length };
      }),
      (K = (e, t) => (Math.abs(t) <= _ ? NaN : e / t)),
      (pe = (e, t, n = {}, r) => {
        let i = [];
        for (let a of e) {
          if (a.type === `number`) {
            i.push({
              value: a.value,
              rational: Number.isInteger(a.value) ? D(a.value, 1) : null,
            });
            continue;
          }
          if (a.type === `identifier`) {
            a.value === `x`
              ? i.push({ value: t, rational: null })
              : i.push({ value: j(a.value, n), rational: null });
            continue;
          }
          if (a.type === `operator`) {
            let e = i.pop(),
              t = i.pop();
            if (t == null || e == null) return NaN;
            switch (a.value) {
              case `+`:
                i.push({
                  value: t.value + e.value,
                  rational:
                    t.rational && e.rational
                      ? k(t.rational, e.rational, `+`)
                      : null,
                });
                break;
              case `-`:
                i.push({
                  value: t.value - e.value,
                  rational:
                    t.rational && e.rational
                      ? k(t.rational, e.rational, `-`)
                      : null,
                });
                break;
              case `*`:
                i.push({
                  value: t.value * e.value,
                  rational:
                    t.rational && e.rational
                      ? ne(t.rational, e.rational)
                      : null,
                });
                break;
              case `/`:
                i.push({
                  value: t.value / e.value,
                  rational:
                    t.rational && e.rational
                      ? re(t.rational, e.rational)
                      : null,
                });
                break;
              case `^`:
                i.push({
                  value: e.rational
                    ? ie(t.value, e.rational)
                    : t.value ** +e.value,
                  rational: null,
                });
                break;
              default:
                return NaN;
            }
            continue;
          }
          if (a.type === `function`) {
            let e = i.pop();
            if (e == null) return NaN;
            switch (a.value) {
              case `arcsin`:
                i.push({ value: Math.asin(e.value), rational: null });
                break;
              case `arccos`:
                i.push({ value: Math.acos(e.value), rational: null });
                break;
              case `arctan`:
                i.push({ value: Math.atan(e.value), rational: null });
                break;
              case `sin`:
                i.push({ value: Math.sin(e.value), rational: null });
                break;
              case `cos`:
                i.push({ value: Math.cos(e.value), rational: null });
                break;
              case `sinh`:
                i.push({ value: Math.sinh(e.value), rational: null });
                break;
              case `cosh`:
                i.push({ value: Math.cosh(e.value), rational: null });
                break;
              case `tan`:
                i.push({
                  value: K(Math.sin(e.value), Math.cos(e.value)),
                  rational: null,
                });
                break;
              case `tanh`:
                i.push({ value: Math.tanh(e.value), rational: null });
                break;
              case `ln`:
                i.push({ value: Math.log(e.value), rational: null });
                break;
              case `log`:
                i.push({ value: Math.log10(e.value), rational: null });
                break;
              case `sqrt`:
                i.push({ value: Math.sqrt(e.value), rational: null });
                break;
              case `abs`:
                i.push({ value: Math.abs(e.value), rational: null });
                break;
              case `exp`:
                i.push({ value: Math.exp(e.value), rational: null });
                break;
              case `sigmoid`:
                i.push({ value: 1 / (1 + Math.exp(-e.value)), rational: null });
                break;
              case `relu`:
                i.push({ value: Math.max(0, e.value), rational: null });
                break;
              case `neg`:
                i.push({
                  value: -e.value,
                  rational: e.rational ? O(e.rational, -1) : null,
                });
                break;
              default:
                i.push({ value: r?.(a.value, e.value) ?? NaN, rational: null });
            }
          }
        }
        return i.length === 1 ? i[0].value : NaN;
      }),
      (q = (e, t = {}) => {
        let n = W(e, t).periodicAnchors.map(({ step: e }) => e);
        return n.length > 0 ? Math.min(...n) : null;
      }),
      (J = (e, t = {}) => {
        let n = e.filter(
          (e) =>
            e.type === `function` && (e.value === `sin` || e.value === `cos`),
        );
        if (n.length !== 1) return null;
        let r = W(e, t).periodicAnchors,
          i = r[+(n[0].value === `cos`)];
        return i
          ? {
              center: i.offset,
              halfPeriod: Math.min(...r.map(({ step: e }) => e)),
            }
          : null;
      }),
      (me = (e, t, n, r) => {
        let i = W(e, t),
          a = G(
            i.poleXs.filter((e) => e >= n && e <= r),
            1e-7,
          ),
          o = G(U(i.periodicAnchors, n, r), 1e-7),
          s = o.filter((e) =>
            i.periodicAnchors.some(
              (t) =>
                t.pole &&
                Math.abs(
                  e - (t.offset + Math.round((e - t.offset) / t.step) * t.step),
                ) <= 1e-7,
            ),
          );
        return {
          explicitPoleXs: a,
          periodicAnchorXs: o,
          periodicPoleXs: s,
          knownPoleXs: G(a.concat(s), 1e-7),
        };
      }),
      (Y = (e, n, i, a = r, o) => {
        let s = o?.discontinuityMode === `interactive`,
          c = s ? y : ee,
          l = o?.maxEvaluations;
        if (l != null && (!Number.isFinite(l) || !Number.isInteger(l) || l < v))
          throw Error(
            `buildGraphData maxEvaluations must be an integer of at least ${v}`,
          );
        let u = l == null ? c : Math.min(b, l),
          p = s ? S : x,
          m = Math.max(0, Math.floor(u * 0.6) - v),
          { width: h, height: g, padding: _ } = a,
          E = o?.evaluateAt ?? ((t) => pe(e, t, n)),
          [D, O] = i?.xDomain ?? le(e, n, E),
          k = g * 0.85,
          {
            explicitPoleXs: ne,
            periodicAnchorXs: re,
            knownPoleXs: ie,
          } = me(e, n, D, O),
          j = 0,
          M = (e) => {
            if (
              j >= u ||
              ((j += 1), s && ie.some((t) => Math.abs(e - t) <= 1e-9))
            )
              return null;
            let t = E(e);
            return !Number.isFinite(t) || Math.abs(t) > 1e100 ? null : t;
          },
          N = [],
          P = (O - D) / 599,
          F = [];
        for (let e = 0; e < v; e += 1) F.push(D + P * e);
        let I = ue(D, O, m),
          se = s
            ? F.concat(I)
                .concat(re)
                .concat(ne)
                .sort((e, t) => e - t)
            : F.concat(I).sort((e, t) => e - t),
          L = null;
        for (let e of se)
          (L != null && Math.abs(e - L) < 1e-9) ||
            (N.push({ x: e, y: M(e) }), (L = e));
        let R = N.map((e) => e.y).filter(T);
        if (R.length === 0) return null;
        let z = i?.yDomain?.[0],
          B = i?.yDomain?.[1];
        if (z == null || B == null) {
          let e = R.slice().sort((e, t) => e - t),
            t = A(e, 0.25),
            n = A(e, 0.75),
            r = n - t,
            i = t - 4 * r,
            a = n + 4 * r,
            o = e.filter((e) => e >= i && e <= a),
            s = o.length >= Math.max(30, e.length * 0.2) ? o : e,
            c = A(s, 0.05),
            l = A(s, 0.95),
            u = s[0],
            d = s[s.length - 1],
            f = d - u > (l - c) * 6,
            p = f ? c : u,
            m = f ? l : d;
          ((z ??= p), (B ??= m));
        }
        if ((z === B && (--z, (B += 1)), !i?.yDomain)) {
          let e = B - z,
            t = (D + O) / 2,
            n = (O - D) * 0.2,
            r = N.filter((e) => T(e.y) && Math.abs(e.x - t) <= n)
              .map((e) => e.y)
              .sort((e, t) => e - t);
          if (e > 0 && r.length >= 30) {
            let t = A(r, 0.05),
              n = A(r, 0.95),
              i = n - t,
              a = i > 0 ? e / i : 1 / 0;
            if (i > 0 && a > 8) {
              let e = i * 0.12;
              ((z = t - e), (B = n + e));
            } else if (i > e * 8) {
              let e = i * 0.12;
              ((z = Math.min(z, t - e)), (B = Math.max(B, n + e)));
            }
          }
        }
        let V = z,
          H = B,
          ce =
            !i?.yDomain &&
            (() => {
              let e = [],
                t = [];
              for (let n = 0; n < 7; n += 1) {
                let r = D + ((O - D) * n) / 6,
                  i = M(r);
                if (i == null) return !1;
                (e.push(r), t.push(i));
              }
              let n = t[0],
                r = (t[t.length - 1] - n) / (O - D);
              if (!Number.isFinite(r)) return !1;
              let i = n - r * D,
                a = Math.max(...t.map((e) => Math.abs(e))),
                o = 0.001 * Math.max(1, a);
              return t.every((t, n) => {
                let a = r * e[n] + i;
                return Math.abs(t - a) <= o;
              });
            })();
        if (!i?.yDomain && ce) {
          let e = M(D),
            t = M(O),
            n = (V + H) / 2,
            r = null;
          e != null &&
            t != null &&
            Number.isFinite(e) &&
            Number.isFinite(t) &&
            (r = (t - e) / (O - D));
          let i = Math.abs(r ?? 1),
            a = i < d || i > f;
          if (a) {
            let e = Math.max(H - V, 1e-12),
              t = Math.max(e * 0.1, 1e-12);
            ((z = V - t), (B = H + t));
          } else {
            let e = O - D;
            ((z = n - e / 2), (B = n + e / 2));
          }
          let o = a
            ? Math.max((B - z) * 0.02, 1e-12)
            : Math.max((B - z) * 0.02, 0.5);
          if (
            e != null &&
            t != null &&
            Number.isFinite(e) &&
            Number.isFinite(t) &&
            r != null &&
            Math.abs(r) > 1e-9
          ) {
            let t = -(e - r * D) / r;
            t >= D && t <= O && (z > -o && (z = -o), B < o && (B = o));
          }
        } else if (!i?.yDomain) {
          let e = B - z,
            t = e * 0.1,
            n = Math.max(e * 0.02, 0.5);
          z >= 0 && ae(z, B, n)
            ? ((z = -n), (B += t))
            : B <= 0 && ae(z, B, n)
              ? ((B = n), (z -= t))
              : ((z -= t), (B += t));
        }
        let U = t()
            .domain([D, O])
            .range([_, h - _]),
          W = t()
            .domain([z, B])
            .range([g - _, _]),
          G = (e) => e >= z && e <= B,
          K = (e) => w(e, z, B),
          q = (e, t, n) => {
            let r = e.x,
              i = t.x,
              a = Math.abs(U(i) - U(r));
            if (
              (!s && (a < C || n >= p || j >= u)) ||
              (s && (n >= p || j >= u))
            )
              return [t];
            let o = (r + i) / 2,
              c = M(o),
              l = { x: o, y: c };
            if (e.y == null || t.y == null || c == null)
              return s && a < C * 0.25
                ? [t]
                : q(e, l, n + 1).concat(q(l, t, n + 1));
            let d = U(r),
              f = U(i),
              m = U(o),
              h = W(K(e.y)),
              g = W(K(t.y)),
              _ = W(K(c)),
              v = oe(m, _, d, h, f, g),
              ee = Math.abs(h - g),
              y = G(e.y) && G(t.y),
              b = !G(c),
              x = G(e.y) !== G(t.y),
              S = Math.max(Math.abs(e.y), Math.abs(t.y), 1),
              w = Math.abs(c),
              T = Math.sign(e.y) !== Math.sign(t.y),
              E = Math.abs(t.y - e.y) > Math.max((B - z) * 0.5, S * 1.5),
              D = w > Math.max(S * 1.5, Math.max(Math.abs(z), Math.abs(B))),
              O = (y && b) || x || E || (T && D);
            return (a < C && (!s || !O)) ||
              !(s
                ? v > te || ee > k || O || (x && a > 6)
                : v > te || ee > k || (y && b) || (x && a > 6))
              ? [t]
              : q(e, l, n + 1).concat(q(l, t, n + 1));
          },
          J = [];
        J.push(N[0]);
        for (
          let e = 0;
          e < N.length - 1 && (J.push(...q(N[e], N[e + 1], 0)), !(j >= u));
          e += 1
        );
        if (!i?.yDomain && !ce) {
          let e = fe(J, D, O);
          if (e && e.featureCount >= 2) {
            let t = B - z,
              n = e.yMax - e.yMin;
            if (n > 0 && t / n > 2.5) {
              let t = n + Math.max(n * 0.24, 1),
                r = (O - D) * 0.8,
                i = Math.max(t, r),
                a = (e.yMin + e.yMax) / 2;
              ((z = a - i / 2), (B = a + i / 2));
            }
          }
          let t = (D + O) / 2,
            n = (O - D) * 0.3,
            r = J.filter((e) => Math.abs(e.x - t) <= n)
              .map((e) => e.y)
              .filter(T)
              .sort((e, t) => e - t);
          if (r.length > 0) {
            let e = r[0],
              t = r[r.length - 1],
              n = e < z ? e : z,
              i = t > B ? t : B;
            if (n !== z || i !== B) {
              let e = i - n,
                t = B - z;
              if (t <= 0 || e <= t * 2.5) {
                let t = Math.max(e * 0.08, 0.25);
                ((z = n - t), (B = i + t));
              }
            }
          }
        }
        W = t()
          .domain([z, B])
          .range([g - _, _]);
        let Y = Math.max((B - z) * 0.05, 0.25),
          he = N.map((e, t) => {
            if (e.y != null || t === 0 || t === N.length - 1) return null;
            let n = N[t - 1],
              r = N[t + 1];
            if (
              n?.y == null ||
              r?.y == null ||
              Math.abs(n.y - r.y) > Y ||
              !de(N[t - 2], n, Y) ||
              !de(r, N[t + 2], Y)
            )
              return null;
            let i = (n.y + r.y) / 2;
            return Number.isFinite(i) ? { x: e.x, y: i } : null;
          }).filter((e) => e != null),
          X = (e, t) =>
            Math.abs(e.x - t.x) <= 1e-9 && Math.abs(e.y - t.y) <= 1e-9,
          ge = (e, t) => {
            let n = 0,
              r = 1,
              i = t.y - e.y;
            if (i === 0) return G(e.y) ? { start: e, end: t } : null;
            if (
              (i > 0
                ? ((n = Math.max(n, (z - e.y) / i)),
                  (r = Math.min(r, (B - e.y) / i)))
                : ((n = Math.max(n, (B - e.y) / i)),
                  (r = Math.min(r, (z - e.y) / i))),
              !Number.isFinite(n + r) || n > r)
            )
              return null;
            let a = (n) => ({
              x: e.x + n * (t.x - e.x),
              y: e.y + n * (t.y - e.y),
            });
            return { start: a(w(n, 0, 1)), end: a(w(r, 0, 1)) };
          },
          _e = () => {
            let e = [],
              t = [];
            for (let n of J) {
              if (n.y == null) {
                (t.length > 1 && e.push(t), (t = []));
                continue;
              }
              t.push({ x: n.x, y: n.y });
            }
            return (t.length > 1 && e.push(t), e);
          },
          ve = (e) => {
            let t = [];
            for (let n of e) {
              let e = [],
                r = () => {
                  (e.length > 1 && t.push(e), (e = []));
                };
              for (let t = 0; t < n.length - 1; t += 1) {
                let i = ge(n[t], n[t + 1]);
                if (!i) {
                  r();
                  continue;
                }
                if (e.length === 0) e = [i.start];
                else {
                  let t = e[e.length - 1];
                  X(t, i.start) || (r(), (e = [i.start]));
                }
                X(e[e.length - 1], i.end) || e.push(i.end);
              }
              r();
            }
            return t;
          };
        if (!s) {
          let e = _e(),
            t = ve(e),
            n = [],
            r = ``,
            i = !1,
            a = () => {
              (r && n.push(r), (r = ``), (i = !1));
            },
            o = (e, t) => {
              let n = U(e),
                a = W(t);
              ((r += `M ${n} ${a}`), (i = !0));
            },
            s = (e, t) => {
              let n = U(e),
                i = W(t);
              r += ` L ${n} ${i}`;
            },
            c = (e, t, n) => {
              let r = (n - e.y) / (t.y - e.y);
              return { x: e.x + r * (t.x - e.x), y: n };
            },
            l = null;
          for (let e of J) {
            if (e.y == null) {
              (a(), (l = null));
              continue;
            }
            if (l == null || l.y == null) {
              (G(e.y) && o(e.x, e.y), (l = e));
              continue;
            }
            let t = { x: l.x, y: l.y },
              n = { x: e.x, y: e.y },
              r = G(t.y),
              u = G(n.y);
            if (r && u) (i || o(t.x, t.y), s(n.x, n.y));
            else if (r && !u) {
              i || o(t.x, t.y);
              let e = c(t, n, n.y > B ? B : z);
              (s(e.x, e.y), a());
            } else if (!r && u) {
              let e = c(t, n, t.y > B ? B : z);
              (o(e.x, e.y), s(n.x, n.y));
            } else a();
            l = e;
          }
          return (
            a(),
            {
              paths: n,
              segments: t,
              rawSegments: e,
              holes: he,
              xDomain: [D, O],
              yDomain: [z, B],
            }
          );
        }
        let ye = (e) => (e.y >= 0 ? B : z),
          be = (e, t) =>
            Math.sign(e.y) === 0 ||
            Math.sign(t) === 0 ||
            Math.sign(e.y) === Math.sign(t),
          xe = (e, t) => {
            let n = ye(e),
              r = e,
              i = t.x,
              a = !1;
            for (let t = 0; t < 40; t += 1) {
              let t = (r.x + i) * 0.5,
                o = M(t);
              if (o == null || !T(o) || !be(e, o)) {
                i = t;
                continue;
              }
              (n === B ? o >= n : o <= n)
                ? ((i = t), (a = !0))
                : (r = { x: t, y: o });
            }
            return a ? r : null;
          },
          Se = (e, t) => {
            let n = Math.max(1e-6, O - D),
              r = Math.abs(t.x - e.x),
              i = Math.abs(t.y - e.y),
              a = Math.max(Math.abs(e.y), Math.abs(t.y), 1);
            return (
              r < n * 0.02 &&
              (i > a * 3 || (Math.sign(e.y) !== Math.sign(t.y) && i > a * 1.5))
            );
          },
          Z = [],
          Q = [],
          $ = null;
        for (let e = 0; e < J.length; e += 1) {
          let t = J[e];
          if (t.y == null) {
            let t = Q[Q.length - 1],
              n = J.slice(e + 1).find((e) => e.y != null);
            if (t && n) {
              let e = xe(t, n);
              e && !X(e, t) && !X(e, n) && Q.push(e);
              let r = xe(n, t);
              $ = r && !X(r, t) && !X(r, n) ? r : null;
            } else $ = null;
            (Q.length > 1 && Z.push(Q), (Q = []));
            continue;
          }
          let n = { x: t.x, y: t.y };
          ($ && !X($, n) && Q.push($), ($ = null));
          let r = Q[Q.length - 1];
          if (r && Se(r, n)) {
            let e = xe(r, n);
            (e && !X(e, r) && !X(e, n) && Q.push(e), Q.length > 1 && Z.push(Q));
            let t = xe(n, r);
            ((Q = []), t && !X(t, r) && !X(t, n) && Q.push(t), Q.push(n));
            continue;
          }
          Q.push(n);
        }
        Q.length > 1 && Z.push(Q);
        let Ce = ve(Z);
        return {
          paths: Ce.map((e) =>
            e
              .map((e, t) => `${t === 0 ? `M` : `L`} ${U(e.x)} ${W(e.y)}`)
              .join(` `),
          ),
          segments: Ce,
          rawSegments: Z,
          holes: he,
          xDomain: [D, O],
          yDomain: [z, B],
        };
      }));
  }))();
}
export {
  J as a,
  r as c,
  me as i,
  i as l,
  pe as n,
  q as o,
  K as r,
  he as s,
  Y as t,
  a as u,
};
//# sourceMappingURL=build-graph-data-26a534f8bbfd.js.map
