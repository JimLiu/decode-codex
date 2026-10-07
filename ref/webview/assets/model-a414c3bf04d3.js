import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `FARADAYS_LAW_ELECTROLYSIS`),
      (n = `faradays-law-electrolysis-v1`),
      (r = `m=\\frac{MQ}{zF},\\quad Q=It`),
      (i = {
        electrolyte: {
          kind: `enum`,
          defaultValue: `silver nitrate`,
          allowedValues: [`silver nitrate`, `copper(II) sulfate`],
        },
      }),
      (a = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (o(),
      (s = { defaultValue: 100, min: 0, max: 200, step: 1 }),
      (c = a.parameters.electrolyte),
      (l = c.allowedValues),
      (u = 96485),
      (d = 107.87),
      (f = 63.55),
      (p = (e, t, n) => Math.min(n, Math.max(t, e))),
      (m = (e) => Math.max(0, l.indexOf(e))),
      (h = (e) => l[p(Math.round(e), 0, l.length - 1)] ?? c.defaultValue),
      (g = (e) => ({
        electrolyte: l.includes(e.electrolyte ?? ``)
          ? e.electrolyte
          : c.defaultValue,
        charge_kc: Number.isFinite(e.charge_kc)
          ? p(e.charge_kc ?? s.defaultValue, 0, s.max)
          : s.defaultValue,
      })),
      (_ = (e) => {
        let t = g(e),
          n = t.charge_kc * 1e3,
          r = n / u,
          i = r * d,
          a = (r * f) / 2,
          o = d,
          s = f / 2,
          c = (o * 1e3) / u,
          l = (s * 1e3) / u,
          p = t.electrolyte === `silver nitrate`;
        return {
          ...t,
          chargeC: n,
          electronMoles: r,
          silverMassG: i,
          copperMassG: a,
          silverEquivalentMassGPerMolElectron: o,
          copperEquivalentMassGPerMolElectron: s,
          silverSlopeGPerKc: c,
          copperSlopeGPerKc: l,
          selectedMassG: p ? i : a,
          selectedElectronCount: p ? 1 : 2,
          selectedMetalMoles: p ? r : r / 2,
        };
      }));
  }))();
}
export { v as a, m as i, _ as n, o, h as r, a as s, s as t };
//# sourceMappingURL=model-a414c3bf04d3.js.map
