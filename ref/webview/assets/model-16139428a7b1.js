import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    ((t = { min: 0, max: 240, step: 1, defaultValue: 190 }),
      (n = { min: 0, max: 2, step: 1, defaultValue: 1 }),
      (r = [1030, 1353.2204081632653, 1472.7]),
      (i = 0.45),
      (a = 1.2),
      (o = 35),
      (s = 0.05),
      (c = (e, t, n) => Math.min(n, Math.max(t, e))),
      (l = (e) => ({
        depthKm: Number.isFinite(e.depthKm)
          ? c(e.depthKm ?? t.defaultValue, t.min, t.max)
          : t.defaultValue,
        mantleTemperature: c(
          Math.round(
            Number.isFinite(e.mantleTemperature)
              ? (e.mantleTemperature ?? n.defaultValue)
              : n.defaultValue,
          ),
          n.min,
          n.max,
        ),
      })),
      (u = (e) => e / o),
      (d = (e) => {
        let t = u(e);
        return 1085.7 + 132.9 * t - 5.1 * t ** 2;
      }),
      (f = (e) => {
        let t = u(e);
        return 1780 + 45 * t - 2 * t ** 2;
      }),
      (p = (e, t) => r[t] + i * e),
      (m = (e) => {
        let n = (t) => p(t, e) - d(t);
        if (n(t.min) < 0 || n(t.max) > 0) return null;
        let r = t.min,
          i = t.max;
        for (let e = 0; e < 40; e += 1) {
          let e = (r + i) / 2;
          n(e) >= 0 ? (r = e) : (i = e);
        }
        return (r + i) / 2;
      }),
      (h = (e, t) => {
        let n = m(t);
        return n === null || e >= n ? p(e, t) : p(n, t) - a * (n - e);
      }),
      (g = (e) => {
        let t = l(e),
          n = m(t.mantleTemperature),
          r =
            n === null || t.depthKm > n + s
              ? `solid`
              : Math.abs(t.depthKm - n) <= s
                ? `first-melt`
                : `partial-melt`;
        return {
          ...t,
          parcelTemperature: h(t.depthKm, t.mantleTemperature),
          solidusTemperature: d(t.depthKm),
          liquidusTemperature: f(t.depthKm),
          onsetDepthKm: n,
          onsetTemperature: n === null ? null : d(n),
          meltProgress: n === null || t.depthKm >= n ? 0 : (n - t.depthKm) / n,
          state: r,
        };
      }));
  }))();
}
export { _ as a, l as c, g as i, d as l, n, f as o, p as r, h as s, t };
//# sourceMappingURL=model-16139428a7b1.js.map
