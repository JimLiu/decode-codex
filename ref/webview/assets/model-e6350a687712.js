import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `HARDY_WEINBERG_EQUILIBRIUM`),
      (n = `hardy-weinberg-equilibrium-v2`),
      (r = `p^2 + 2pq + q^2 = 1`),
      (i = {
        allele_frequency_p: {
          kind: `number`,
          defaultValue: 0.5,
          min: 0,
          max: 1,
        },
      }),
      (a = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d;
function f() {
  return (f = e(() => {
    (o(),
      (s = a.parameters.allele_frequency_p),
      (c = {
        defaultValue: s.defaultValue,
        min: s.min,
        max: s.max,
        step: 0.01,
      }),
      (l = (e) => {
        let t = e.allele_frequency_p;
        return {
          allele_frequency_p: Number.isFinite(t)
            ? Math.min(c.max, Math.max(c.min, t ?? s.defaultValue))
            : s.defaultValue,
        };
      }),
      (u = (e) => {
        let t = l(e),
          n = t.allele_frequency_p,
          r = 1 - n,
          i = n * r,
          a = n * n,
          o = 2 * i,
          s = r * r;
        return {
          ...t,
          q: r,
          aaDominant: a,
          heterozygous: o,
          aaRecessive: s,
          pq: i,
          total: a + o + s,
        };
      }),
      (d = (e) =>
        Array.from({ length: 101 }, (t, n) => {
          let r = n / 100,
            i = 1 - r;
          return {
            x: r,
            y: e === `AA` ? r * r : e === `Aa` ? 2 * r * i : i * i,
          };
        })));
  }))();
}
export { l as a, f as i, u as n, o, d as r, a as s, c as t };
//# sourceMappingURL=model-e6350a687712.js.map
