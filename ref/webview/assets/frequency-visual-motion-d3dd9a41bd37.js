import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = [
      { frequency: 0.001, visibleCycles: 1.2 },
      { frequency: 0.25, visibleCycles: 1.9 },
      { frequency: 2, visibleCycles: 3.8 },
      { frequency: 4, visibleCycles: 4.2 },
      { frequency: 100, visibleCycles: 5.6 },
      { frequency: 1e3, visibleCycles: 6.2 },
    ]),
      (n = Math.PI * 2),
      (r = 0.25),
      (i = 4),
      (a = 0.35),
      (o = n * 6),
      (s = (e, t, n) => e + (t - e) * n),
      (c = (e) => {
        if (e < r) {
          let i = Math.log(e / t[0].frequency) / Math.log(r / t[0].frequency);
          return s(a, n * r, i);
        }
        if (e <= i) return n * e;
        let c = Math.min(Math.log(e / i) / Math.log(1e3 / i), 1);
        return s(n * i, o, c);
      }),
      (l = (e) => {
        let n = t[0],
          r = t.at(-1) ?? n,
          i = Number.isFinite(e)
            ? Math.max(e, n.frequency)
            : e > 0
              ? r.frequency
              : n.frequency,
          a = n.visibleCycles;
        for (let e = 1; e < t.length; e += 1) {
          let n = t[e - 1],
            r = t[e];
          if (!n || !r || i > r.frequency) continue;
          let o =
            Math.log(i / n.frequency) / Math.log(r.frequency / n.frequency);
          a = s(n.visibleCycles, r.visibleCycles, o);
          break;
        }
        return (
          i >= r.frequency && (a = r.visibleCycles),
          { phaseSpeed: c(i), visibleCycles: a }
        );
      }));
  }))();
}
export { u as n, l as t };
//# sourceMappingURL=frequency-visual-motion-d3dd9a41bd37.js.map
