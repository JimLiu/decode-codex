import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SOLUBILITY_CURVE`),
      (n = `solubility-curve-v1`),
      (r = {
        solute: {
          kind: `enum`,
          defaultValue: `potassium nitrate`,
          allowedValues: [
            `potassium nitrate`,
            `sodium chloride`,
            `cerium(III) sulfate`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = { defaultValue: 40, min: 0, max: 100, step: 1 }),
      (s = { defaultValue: 80, min: 0, max: 250, step: 1 }),
      ({ solute: c } = i.parameters),
      (l = { defaultValue: c.defaultValue, allowedValues: c.allowedValues }),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e) =>
        e === `potassium nitrate` ||
        e === `sodium chloride` ||
        e === `cerium(III) sulfate`),
      (f = (e) => ({
        solute: d(e.solute) ? e.solute : l.defaultValue,
        temperatureC: Number.isFinite(e.temperatureC)
          ? u(e.temperatureC, o.min, o.max)
          : o.defaultValue,
        dissolvedGrams: Number.isFinite(e.dissolvedGrams)
          ? u(e.dissolvedGrams, s.min, s.max)
          : s.defaultValue,
      })),
      (p = (e, t) =>
        e === `potassium nitrate`
          ? 13.3 + 0.4 * t + 0.019 * t ** 2
          : e === `sodium chloride`
            ? 35.7 + 0.038 * t
            : 2 + 20 * Math.exp(-t / 22)),
      (m = (e) => {
        let t = f(e),
          n = p(t.solute, t.temperatureC),
          r = t.dissolvedGrams - n,
          i = Math.max(t.temperatureC, 80),
          a = Math.min(t.temperatureC, 80),
          o = p(t.solute, i),
          s = p(t.solute, a);
        return {
          ...t,
          saturationGrams: n,
          differenceGrams: r,
          state:
            Math.abs(r) < 0.5
              ? `saturated`
              : r < 0
                ? `unsaturated`
                : `supersaturated`,
          warmTemperatureC: i,
          coldTemperatureC: a,
          warmSaturationGrams: o,
          coldSaturationGrams: s,
          crystallizedGrams: Math.max(0, o - s),
        };
      }),
      (h = (e) =>
        Array.from({ length: 101 }, (t, n) => ({ x: n, y: p(e, n) }))));
  }))();
}
export { h as a, i as c, m as i, l as n, g as o, o as r, a as s, s as t };
//# sourceMappingURL=model-17f916a4e975.js.map
