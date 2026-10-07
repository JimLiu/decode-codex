import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = [4, 8, 16, 32, 64]),
      (n = { inputIndex: 2 }),
      (r = (e) => ({
        constant: 1,
        logarithmic: Math.log2(e),
        linear: e,
        linearithmic: e * Math.log2(e),
        quadratic: e ** 2,
        exponential: 2 ** e,
      })),
      (i = (e, t, n) => {
        let i = [],
          a = n * 1.5;
        for (let n = 1; n <= t; n += 1) {
          let t = r(n)[e];
          if ((i.push({ x: n, y: t }), t >= a)) break;
        }
        return i;
      }),
      (a = (e) => {
        let i = e.inputIndex,
          a = Number.isFinite(i)
            ? Math.max(0, Math.min(t.length - 1, Math.round(i ?? 0)))
            : n.inputIndex,
          o = t[a] ?? t[2];
        return { inputIndex: a, inputSize: o, operations: r(o) };
      }));
  }))();
}
export { o as a, i, t as n, a as r, n as t };
//# sourceMappingURL=model-29b9b40f1c67.js.map
