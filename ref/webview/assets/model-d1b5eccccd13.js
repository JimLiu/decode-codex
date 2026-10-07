import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ECOLOGICAL_TOLERANCE_CURVE`),
      (n = `ecological-tolerance-curve-v2`),
      (r = {
        environmental_factor: {
          kind: `enum`,
          defaultValue: `temperature`,
          allowedValues: [
            `temperature`,
            `salinity`,
            `pH`,
            `dissolved oxygen`,
            `moisture`,
          ],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = { defaultValue: 50, min: 0, max: 100, step: 1 }),
      (s = {
        lowerLimit: 20,
        lowerOptimum: 35,
        upperOptimum: 65,
        upperLimit: 80,
      }),
      (c = 0.02),
      (l = (e) => i.parameters.environmental_factor.allowedValues.includes(e)),
      (u = (e) => {
        let t = Math.abs(e - 50);
        if (t > 30) return 0;
        let n = Math.exp(-0.5 * (30 / 16) ** 2),
          r = (Math.exp(-0.5 * (t / 16) ** 2) - n) / (1 - n);
        return c + 0.98 * r;
      }),
      (d = (e) => {
        let t = l(e.environmental_factor)
            ? e.environmental_factor
            : i.parameters.environmental_factor.defaultValue,
          n = Number.isFinite(e.condition)
            ? Math.min(o.max, Math.max(o.min, e.condition))
            : o.defaultValue,
          r;
        return (
          (r =
            n < s.lowerLimit
              ? `lower-intolerance`
              : n < s.lowerOptimum
                ? `lower-stress`
                : n <= s.upperOptimum
                  ? `optimum`
                  : n <= s.upperLimit
                    ? `upper-stress`
                    : `upper-intolerance`),
          {
            environmental_factor: t,
            condition: n,
            zone: r,
            relativeAbundance: u(n),
          }
        );
      }),
      (f = Array.from({ length: 161 }, (e, t) => {
        let n = o.min + (t / 160) * o.max;
        return { x: n, y: u(n) };
      })));
  }))();
}
export { p as a, d as i, f as n, a as o, s as r, i as s, o as t };
//# sourceMappingURL=model-d1b5eccccd13.js.map
