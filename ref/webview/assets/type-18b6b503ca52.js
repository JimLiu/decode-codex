import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `MASS_DENSITY_VOLUME_RELATION`),
      (n = `mass-density-volume-relation-v1`),
      (r = `\\rho = \\frac{m}{V}`),
      (i = [
        `m = \\rho V`,
        `rho = m / V`,
        `rho=m/v`,
        `d=m/v`,
        `m=rho v`,
        `m=dv`,
        `v=m/rho`,
        `v=m/d`,
        `m/v=rho`,
        `m/v=d`,
      ]),
      (a = {
        mass: { kind: `number`, defaultValue: 12, min: 0.01, max: 1e4 },
        volume: { kind: `number`, defaultValue: 5, min: 0.01, max: 1e4 },
      }),
      (o = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=type-18b6b503ca52.js.map
