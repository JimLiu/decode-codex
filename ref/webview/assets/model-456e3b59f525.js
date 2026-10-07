import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = [
      `similar spread`,
      `wider middle spread`,
      `right-skewed`,
      `left-skewed`,
      `possible outlier`,
    ]),
      (n = { low: 20, q1: 40, median: 52, q3: 64, high: 82, outliers: [] }),
      (r = {
        "similar spread": {
          low: 22,
          q1: 42,
          median: 54,
          q3: 66,
          high: 84,
          outliers: [],
        },
        "wider middle spread": {
          low: 10,
          q1: 28,
          median: 50,
          q3: 74,
          high: 92,
          outliers: [],
        },
        "right-skewed": {
          low: 20,
          q1: 36,
          median: 43,
          q3: 54,
          high: 78,
          outliers: [],
        },
        "left-skewed": {
          low: 22,
          q1: 46,
          median: 57,
          q3: 64,
          high: 80,
          outliers: [],
        },
        "possible outlier": {
          low: 20,
          q1: 40,
          median: 50,
          q3: 60,
          high: 78,
          outliers: [96],
        },
      }),
      (i = (e) => t.find((t) => t === e) ?? t[0]),
      (a = (e) => {
        let t = e.q3 - e.q1;
        return {
          ...e,
          iqr: t,
          lowerFence: e.q1 - 1.5 * t,
          upperFence: e.q3 + 1.5 * t,
        };
      }));
  }))();
}
export { o as a, a as i, t as n, i as o, n as r, r as t };
//# sourceMappingURL=model-456e3b59f525.js.map
