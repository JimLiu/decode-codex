import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = { min: 0, max: 4, step: 1, defaultValue: 2 }),
      (n = [
        {
          elapsedHalfLives: 0,
          remainingFraction: 1,
          fractionLabel: `1`,
          fractionLatex: `1`,
        },
        {
          elapsedHalfLives: 1,
          remainingFraction: 1 / 2,
          fractionLabel: `1/2`,
          fractionLatex: `\\frac{1}{2}`,
        },
        {
          elapsedHalfLives: 2,
          remainingFraction: 1 / 4,
          fractionLabel: `1/4`,
          fractionLatex: `\\frac{1}{4}`,
        },
        {
          elapsedHalfLives: 3,
          remainingFraction: 1 / 8,
          fractionLabel: `1/8`,
          fractionLatex: `\\frac{1}{8}`,
        },
        {
          elapsedHalfLives: 4,
          remainingFraction: 1 / 16,
          fractionLabel: `1/16`,
          fractionLatex: `\\frac{1}{16}`,
        },
      ]),
      (r = (e, t, n) => Math.min(n, Math.max(t, e))),
      (i = (e) => 2 ** -e),
      (a = (e) => ({
        elapsedHalfLives: Number.isFinite(e.elapsedHalfLives)
          ? r(Math.round(e.elapsedHalfLives), t.min, t.max)
          : t.defaultValue,
      })),
      (o = (e) => {
        let { elapsedHalfLives: r } = a(e);
        return n[r] ?? n[t.defaultValue];
      }));
  }))();
}
export { i as a, s as i, n, a as o, o as r, t };
//# sourceMappingURL=model-caf19a86c5d2.js.map
