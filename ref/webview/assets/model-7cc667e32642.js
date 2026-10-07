import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = { domain: 0, amplitude: 1.4, repeat: 4 }),
      (n = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (r = (e) => {
        let t = +(e.domain === 1),
          r = n(e.amplitude, 0.8, 2, 1.4),
          i = n(e.repeat, 2, 6, 4);
        return {
          domain: t,
          amplitude: r,
          repeat: i,
          firstCrest: 2,
          trough: 2 + i / 2,
          secondCrest: 2 + i,
          frequency: 1 / i,
        };
      }),
      (i = (e) =>
        Array.from({ length: 241 }, (t, n) => {
          let r = n / 20;
          return {
            x: r,
            y:
              e.amplitude *
              Math.cos((2 * Math.PI * (r - e.firstCrest)) / e.repeat),
          };
        })));
  }))();
}
export { a as i, r as n, i as r, t };
//# sourceMappingURL=model-7cc667e32642.js.map
