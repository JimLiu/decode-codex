import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `BUFFER_COMPOSITION`),
      (n = `buffer-composition-v1`),
      (r = `\\mathrm{pH}=\\mathrm{p}K_a+\\log_{10}\\!\\left(\\frac{[A^-]}{[HA]}\\right)`),
      (i = {
        pKa: { kind: `number`, defaultValue: 4.76, min: 2, max: 12 },
        baseToAcidRatio: {
          kind: `number`,
          defaultValue: 1,
          min: 0.01,
          max: 100,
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
export { a as n, o as t };
//# sourceMappingURL=type-4aeefa8d363c.js.map
