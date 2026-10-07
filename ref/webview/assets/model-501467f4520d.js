import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `REACTION_RATE_OVER_TIME`),
      (n = `reaction-rate-over-time-v1`),
      (r = {
        observed_species: {
          kind: `enum`,
          defaultValue: `reactant`,
          allowedValues: [`reactant`, `product`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      (o = i.parameters.observed_species),
      (s = 20),
      (c = 7),
      (l = 2),
      (u = 4),
      (d = { min: 0, max: s, step: 0.5, defaultValue: 5 }),
      (f = {
        observed_species: o.defaultValue,
        selectedTimeMinutes: d.defaultValue,
      }),
      (p = (e) => e === `reactant` || e === `product`),
      (m = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (h = (e, t) => {
        let n = Math.exp(-t / c);
        return e === `reactant` ? n : 1 - n;
      }),
      (g = (e) => ({
        observed_species: p(e.observed_species)
          ? e.observed_species
          : f.observed_species,
        selectedTimeMinutes: Math.min(
          d.max,
          Math.max(d.min, m(e.selectedTimeMinutes, f.selectedTimeMinutes)),
        ),
      })),
      (_ = (e) =>
        Array.from({ length: 81 }, (t, n) => {
          let r = (s * n) / 80;
          return { x: r, y: h(e, r) };
        })),
      (v = (e) => {
        let t = g(e),
          n = t.selectedTimeMinutes,
          r = h(t.observed_species, n),
          i = Math.exp(-n / c) / c,
          a = t.observed_species === `reactant` ? -i : i,
          o = (e) => r + a * (e - n),
          s = (e) => Math.min(Math.max(n - e / 2, d.min), d.max - e),
          f = s(u),
          p = f + u,
          m = s(l),
          _ = m + l,
          v = { x: f, y: o(f) },
          y = { x: p, y: o(p) },
          b = { x: m, y: o(m) },
          x = { x: _, y: o(_) };
        return {
          values: t,
          concentration: r,
          rateMagnitude: i,
          signedGradient: a,
          tangentStart: v,
          tangentEnd: y,
          guideStart: b,
          guideEnd: x,
          guideRun: l,
          guideRise: x.y - b.y,
        };
      }));
  }))();
}
export { y as a, _ as i, d as n, a as o, v as r, i as s, f as t };
//# sourceMappingURL=model-501467f4520d.js.map
