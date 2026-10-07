import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ENZYME_INHIBITION_RATE_EFFECTS`),
      (n = `enzyme-inhibition-rate-effects-v2`),
      (r = {
        relativeSubstrateConcentration: {
          kind: `number`,
          defaultValue: 2,
          min: 0,
          max: 10,
        },
        inhibitorLevel: {
          kind: `enum`,
          defaultValue: `low`,
          allowedValues: [`none`, `low`, `high`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = { ...i.parameters.relativeSubstrateConcentration, step: 0.1 }),
      (s = i.parameters.inhibitorLevel.allowedValues),
      (c = i.parameters.inhibitorLevel.defaultValue),
      (l = 1.5),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e, t) => (Number.isFinite(e) ? e : t)),
      (f = (e) => Math.max(0, s.indexOf(e))),
      (p = (e) => (s.includes(e) ? e : c)),
      (m = (e) => ({
        relativeSubstrateConcentration: u(
          d(e.relativeSubstrateConcentration, o.defaultValue),
          o.min,
          o.max,
        ),
        inhibitorLevel: p(e.inhibitorLevel),
      })),
      (h = (e) => 1 + f(e) / l),
      (g = (e, t, n) => {
        let r = Math.max(0, d(e, 0)),
          i = h(t);
        switch (n) {
          case `uninhibited`:
            return (1 * r) / (2 + r);
          case `competitive`:
            return (1 * r) / (i * 2 + r);
          case `noncompetitive`:
            return ((1 / i) * r) / (2 + r);
        }
      }),
      (_ = (e) => {
        let t = m(e),
          { inhibitorLevel: n, relativeSubstrateConcentration: r } = t,
          i = g(r, n, `uninhibited`),
          a = g(r, n, `competitive`),
          o = g(r, n, `noncompetitive`),
          s = h(n);
        return {
          safeValues: t,
          alpha: s,
          uninhibitedRate: i,
          competitiveRate: a,
          noncompetitiveRate: o,
          competitiveVmax: 1,
          noncompetitiveVmax: 1 / s,
          competitiveApparentKm: s * 2,
          noncompetitiveApparentKm: 2,
        };
      }));
  }))();
}
export {
  g as a,
  m as c,
  _ as i,
  a as l,
  s as n,
  f as o,
  o as r,
  v as s,
  c as t,
  i as u,
};
//# sourceMappingURL=model-7ecafb9fbe11.js.map
