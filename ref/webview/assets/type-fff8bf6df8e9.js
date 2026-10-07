import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `SIMPLE_PENDULUM`),
      (n = `simple-pendulum-v1`),
      (r = `T \\approx 2\\pi\\sqrt{\\frac{L}{g}}`),
      (i = {
        lengthMeters: { kind: `number`, defaultValue: 1.2, min: 0.5, max: 2 },
        startingAngleDegrees: {
          kind: `number`,
          defaultValue: 35,
          min: 5,
          max: 60,
        },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-fff8bf6df8e9.js.map
