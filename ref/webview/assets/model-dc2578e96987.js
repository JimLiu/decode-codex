import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = { min: 0, max: 8, step: 1, defaultValue: 4 }),
      (n = [0, 8, 18, 27, 35, 42, 48, 53, 57]),
      (r = (e, t, n) => Math.min(Math.max(e, t), n)),
      (i = (e) => {
        let n = Number.isFinite(e.laborInput)
          ? Math.round(e.laborInput ?? t.defaultValue)
          : t.defaultValue;
        return { laborInput: r(n, t.min, t.max) };
      }),
      (a = (e) => {
        let { laborInput: t } = i(e),
          r = n[t],
          a = t === 0 ? 0 : n[t - 1],
          o = r - a,
          s = t <= 1 ? o : n[t - 1] - n[t - 2];
        return {
          laborInput: t,
          totalProduct: r,
          previousTotalProduct: a,
          addedOutput: o,
          previousAddedOutput: s,
          isDiminishing: t > 2 && o < s,
        };
      }));
  }))();
}
export { i as a, o as i, n, a as r, t };
//# sourceMappingURL=model-dc2578e96987.js.map
