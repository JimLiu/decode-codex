import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ACID_BASE_TITRATION`),
      (n = `acid-base-titration-v1`),
      (r = {
        experiment: {
          kind: `enum`,
          defaultValue: `strong-strong`,
          allowedValues: [`strong-strong`, `strong-weak`, `weak-strong`],
        },
        acidVolumeMl: { kind: `number`, defaultValue: 0, min: 0, max: 20 },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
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
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z;
function B() {
  return (B = e(() => {
    (a(),
      ({ acidVolumeMl: o, experiment: s } = i.parameters),
      (c = { defaultValue: o.defaultValue, min: o.min, max: o.max, step: 0.5 }),
      (l = { defaultValue: s.defaultValue, allowedValues: s.allowedValues }),
      (u = 0.5),
      (d = {
        experiment: l.defaultValue,
        acidVolumeMl: c.defaultValue,
        dropPulse: 0,
      }),
      (f = 0.1),
      (p = 0.1),
      (m = 0.01),
      (h = p * m),
      (g = 1e-14),
      (_ = g / 18e-6),
      (v = 18e-6),
      (y = 0),
      (b = 14),
      (x = 80),
      (S = (e, t, n) => Math.min(n, Math.max(t, e))),
      (C = (e) =>
        e === `strong-strong` || e === `strong-weak` || e === `weak-strong`),
      (w = (e) => ({
        experiment: C(e.experiment) ? e.experiment : l.defaultValue,
        acidVolumeMl: Number.isFinite(e.acidVolumeMl)
          ? S(e.acidVolumeMl, c.min, c.max)
          : c.defaultValue,
        dropPulse:
          Number.isFinite(e.dropPulse) && e.dropPulse >= 0
            ? Math.floor(e.dropPulse)
            : 0,
      })),
      (T = (e) => {
        let t = (e / 1e3) * f,
          n = m + e / 1e3;
        return { acid: t / n, base: h / n };
      }),
      (E = (e) => {
        let t = y,
          n = b;
        for (let r = 0; r < x; r += 1) {
          let r = (t + n) / 2;
          e(10 ** -r) > 0 ? (t = r) : (n = r);
        }
        return (t + n) / 2;
      }),
      (D = (e) => {
        let t = T(e);
        return E((e) => e + t.base - g / e - t.acid);
      }),
      (O = (e) => {
        let t = T(e);
        return E((e) => e + (t.base * e) / (e + _) - g / e - t.acid);
      }),
      (k = (e) => {
        let t = T(e);
        return E((e) => {
          let n = (t.acid * v) / (e + v);
          return e + t.base - g / e - n;
        });
      }),
      (A = (e, t) =>
        e === `strong-strong` ? D(t) : e === `strong-weak` ? O(t) : k(t)),
      (j = (e) =>
        e === 10
          ? `equivalence`
          : e < 10
            ? `pre-equivalence`
            : `post-equivalence`),
      (M = (e) =>
        e <= 3.5
          ? {
              colorKey: `red-pink`,
              cssColor: `var(--learning-block-color-pink)`,
            }
          : e <= 5.5
            ? {
                colorKey: `orange`,
                cssColor: `var(--learning-block-color-orange)`,
              }
            : e <= 6.5
              ? {
                  colorKey: `yellow`,
                  cssColor: `var(--learning-block-color-yellow)`,
                }
              : e <= 8
                ? {
                    colorKey: `green`,
                    cssColor: `var(--learning-block-color-green)`,
                  }
                : e <= 11
                  ? {
                      colorKey: `blue`,
                      cssColor: `var(--learning-block-color-blue)`,
                    }
                  : {
                      colorKey: `violet`,
                      cssColor: `var(--learning-block-color-purple)`,
                    }),
      (N = (e) => {
        let t = w(e),
          n = A(t.experiment, t.acidVolumeMl);
        return {
          experiment: t.experiment,
          acidVolumeMl: t.acidVolumeMl,
          ph: n,
          region: j(t.acidVolumeMl),
          indicator: M(n),
          buretteRemainingFraction: 1 - t.acidVolumeMl / c.max,
          flaskFillFraction: (m * 1e3 + t.acidVolumeMl) / (m * 1e3 + c.max),
        };
      }),
      (P = (e) => {
        let t = w(e);
        return {
          ...t,
          acidVolumeMl: Math.min(c.max, t.acidVolumeMl + u),
          dropPulse: t.dropPulse + 1,
        };
      }),
      (F = 0.25),
      (I = (c.max - c.min) / F),
      (L = (e) =>
        Array.from({ length: I + 1 }, (t, n) => {
          let r = c.min + n * F;
          return { x: r, y: A(e, r) };
        })),
      (R = {
        "strong-strong": L(`strong-strong`),
        "strong-weak": L(`strong-weak`),
        "weak-strong": L(`weak-strong`),
      }),
      (z = (e, t) => {
        let n = R[e];
        if (t == null) return n;
        let r = n.findIndex(({ x: e }) => e >= t);
        if (r < 0 || n[r]?.x === t) return n;
        let i = { x: t, y: A(e, t) };
        return [...n.slice(0, r), i, ...n.slice(r)];
      }));
  }))();
}
export {
  N as a,
  w as c,
  P as i,
  a as l,
  d as n,
  z as o,
  l as r,
  B as s,
  c as t,
  i as u,
};
//# sourceMappingURL=model-b31ccf83cf9c.js.map
