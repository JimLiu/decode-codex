import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `COMPETITION_AND_NICHES`),
      (n = `competition-and-niches-v3`),
      (r = {
        resource_dimension: {
          kind: `enum`,
          defaultValue: `food size`,
          allowedValues: [`food size`, `habitat space`, `feeding time`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = i.parameters.resource_dimension),
      (s = (e) =>
        e === `food size` || e === `habitat space` || e === `feeding time`),
      (c = o.allowedValues.filter(s)),
      (l = s(o.defaultValue) ? o.defaultValue : `food size`),
      (u = { defaultValue: 58, min: 0, max: 100, step: 1 }),
      (d = { defaultValue: 1, min: 0, max: 1, step: 1 }),
      (f = (e, t, n) => Math.min(n, Math.max(t, e))),
      (p = (e) => ({
        resource_dimension: s(e.resource_dimension) ? e.resource_dimension : l,
        resourceSimilarity: Number.isFinite(e.resourceSimilarity)
          ? f(e.resourceSimilarity, u.min, u.max)
          : u.defaultValue,
        competitorPresent: +(e.competitorPresent >= 0.5),
      })),
      (m = (e, t, n, r) => r * Math.exp(-0.5 * ((e - t) / n) ** 2)),
      (h = (e) => {
        let t = p(e),
          n = t.resourceSimilarity / 100,
          r = 3.65,
          i = 7.35 - n * 2.9,
          a = (r + i) / 2 + 0.38,
          o = [],
          s = [],
          c = [],
          l = [];
        for (let e = 0; e <= 160; e += 1) {
          let n = (e / 160) * 12,
            u = m(n, r, 1.12, 0.92),
            d = m(n, i, 1.36, 0.84),
            f =
              d *
              (t.competitorPresent === 1
                ? 0.08 + 0.82 / (1 + Math.exp(-(n - a) / 0.18))
                : 1);
          (o.push({ x: n, y: u }),
            s.push({ x: n, y: d }),
            c.push({ x: n, y: f }),
            l.push({ x: n, y: Math.min(u, f) }));
        }
        let u = l.reduce((e, t, n) => {
          if (n === 0) return e;
          let r = l[n - 1];
          return e + ((r.y + t.y) / 2) * (t.x - r.x);
        }, 0);
        return {
          ...t,
          speciesACenter: r,
          speciesBCenter: i,
          speciesA: o,
          speciesBFundamental: s,
          speciesBRealized: c,
          shared: l,
          sharedArea: u,
          overlapLevel: u > 0.74 ? `high` : u > 0.42 ? `partial` : `low`,
        };
      }));
  }))();
}
export {
  h as a,
  a as c,
  u as i,
  i as l,
  l as n,
  g as o,
  c as r,
  p as s,
  d as t,
};
//# sourceMappingURL=model-dc560f6410fb.js.map
