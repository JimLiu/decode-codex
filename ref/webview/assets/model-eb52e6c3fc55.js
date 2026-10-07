import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, s as n } from "./build-graph-data-26a534f8bbfd.js";
import { n as r, r as i, t as a } from "./tokenize-math-block-92dba400da42.js";
var o, s, c, l;
function u() {
  return (u = e(() => {
    ((o = `POLAR_CURVES`),
      (s = `polar-curves-v1`),
      (c = {
        offset: { kind: `number`, defaultValue: 1, min: 0, max: 2 },
        amplitude: { kind: `number`, defaultValue: 2, min: 0, max: 2 },
      }),
      (l = { type: o, version: 1, thumbnailAssetKey: s, parameters: c }));
  }))();
}
var d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (r(),
      n(),
      u(),
      (d = { ...l.parameters.offset, step: 0.1 }),
      (f = { ...l.parameters.amplitude, step: 0.1 }),
      (p = `r=1+2\\cos(\\theta)`),
      (m = Math.PI * 2),
      (h = 0.208),
      (g = 8),
      (_ = 24),
      (v = new Set([`a`, `b`, `e`, `pi`])),
      (y = new Map()),
      (b = (e, t, n) => Math.min(Math.max(e, t), n)),
      (x = (e, t) => b(Number.isFinite(e) ? e : t.defaultValue, t.min, t.max)),
      (S = (e) => ({ offset: x(e.offset, d), amplitude: x(e.amplitude, f) })),
      (C = (e) => {
        let t = [];
        for (let n of e) {
          if (n.type === `number`) {
            t.push({ constant: n.value, frequency: 0 });
            continue;
          }
          if (n.type === `identifier`) {
            t.push(n.value === `x` ? { constant: 0, frequency: 1 } : null);
            continue;
          }
          if (n.type === `function`) {
            let e = t.pop() ?? null;
            if (n.value === `sin` || n.value === `cos`)
              return e?.constant === 0 && Number.isFinite(e.frequency)
                ? e.frequency
                : null;
            t.push(
              n.value === `neg` && e
                ? { constant: -e.constant, frequency: -e.frequency }
                : null,
            );
            continue;
          }
          if (n.type !== `operator`) continue;
          let e = t.pop() ?? null,
            r = t.pop() ?? null;
          if (!r || !e) {
            t.push(null);
            continue;
          }
          if (n.value === `+` || n.value === `-`) {
            let i = n.value === `+` ? 1 : -1;
            t.push({
              constant: r.constant + i * e.constant,
              frequency: r.frequency + i * e.frequency,
            });
            continue;
          }
          if (n.value === `*` && r.frequency * e.frequency === 0) {
            t.push({
              constant: r.constant * e.constant,
              frequency: r.frequency * e.constant + e.frequency * r.constant,
            });
            continue;
          }
          if (n.value === `/` && e.frequency === 0 && e.constant !== 0) {
            t.push({
              constant: r.constant / e.constant,
              frequency: r.frequency / e.constant,
            });
            continue;
          }
          t.push(null);
        }
        return null;
      }),
      (w = (e) => {
        let n = (e?.trim() || `r=1+2\\cos(\\theta)`)
            .replace(/^\$|\$$/g, ``)
            .trim(),
          r = y.get(n);
        if (r) return r;
        let o = n.match(/^r\s*=\s*(.+)$/i);
        if (!o?.[1]) return null;
        let s = o[1]
            .replace(/\\(?:theta|vartheta)\b/gi, `x`)
            .replace(/\b(?:theta|vartheta)\b/gi, `x`)
            .replace(/θ/g, `x`),
          c = i(`y=${s}`);
        if (!c) return null;
        let l = c.filter(
          (e) =>
            e.type === `function` && (e.value === `sin` || e.value === `cos`),
        );
        if (l.length > 1) return null;
        let u = a(c),
          p = C(c) ?? 1;
        if (
          u.some((e) => !v.has(e)) ||
          (l.length === 0 &&
            c.some((e) => e.type === `identifier` && e.value === `x`)) ||
          !Number.isInteger(p) ||
          p === 0 ||
          Math.abs(p) > _
        )
          return null;
        for (let e = 0; e <= 192; e += 1) {
          let n = t(c, (m * e) / 192, { a: d.defaultValue, b: f.defaultValue });
          if (!Number.isFinite(n) || Math.abs(n) > g) return null;
        }
        let h = {
          content: n,
          tokens: c,
          identifiers: u,
          angularFrequency: p,
          trigonometricFunction:
            l[0]?.value === `sin`
              ? `sin`
              : l[0]?.value === `cos`
                ? `cos`
                : null,
        };
        if (y.size >= 32) {
          let e = y.keys().next().value;
          e !== void 0 && y.delete(e);
        }
        return (y.set(n, h), h);
      }),
      (T = (e) => ({ offset: d.defaultValue, amplitude: f.defaultValue })),
      (E = (e, n, r = p) => {
        let i = w(r);
        if (!i) return NaN;
        let { offset: a, amplitude: o } = S(e);
        return t(i.tokens, n, { a, b: o });
      }),
      (D = (e, t, n = p) => {
        let r = b(Number.isFinite(t) ? t : 0, 0, m),
          i = E(e, r, n);
        return {
          angle: r,
          radius: i,
          polar: { x: i * Math.cos(r), y: i * Math.sin(r) },
        };
      }),
      (O = (e, t = 192, n = p) =>
        Array.from({ length: t + 1 }, (r, i) => D(e, (m * i) / t, n))),
      (k = (e) => {
        let t = b(Number.isFinite(e) ? e : 0, 0, 1);
        if (t >= 1) return 1;
        let n = Math.floor(t * 4),
          r = t * 4 - n,
          i = n === 0 ? h * 2 : h;
        if (r <= i) return n / 4;
        if (r >= 0.792) return (n + 1) / 4;
        let a = (r - i) / (1 - i - h);
        return (n + a * a * (3 - 2 * a)) / 4;
      }),
      (A = (e, t, n, r = p) => {
        let i = b(Number.isFinite(n) ? n : 0, 0, 1),
          a = i * m,
          o = Math.floor(i * (e.length - 1)),
          s = e.slice(0, o + 1),
          c = D(t, a, r);
        return (
          s.at(-1)?.angle !== c.angle && s.push(c),
          { current: c, samples: s }
        );
      }));
  }))();
}
export {
  A as a,
  k as c,
  l as d,
  E as i,
  S as l,
  O as n,
  j as o,
  T as r,
  w as s,
  p as t,
  u,
};
//# sourceMappingURL=model-eb52e6c3fc55.js.map
