import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = { stage: 1, management: `exposed` }),
      (n = (e) => ({
        stage: Number.isFinite(e.stage)
          ? Math.min(3, Math.max(0, Math.round(e.stage ?? 1)))
          : t.stage,
        management:
          e.management === `exposed` ||
          e.management === `cover` ||
          e.management === `contour`
            ? e.management
            : t.management,
      })),
      (r = (e) => {
        let t = n(e),
          r =
            t.management === `exposed`
              ? 1
              : t.management === `contour`
                ? 0.62
                : 0.42,
          i =
            t.management === `exposed`
              ? 1
              : t.management === `contour`
                ? 0.58
                : 0.34,
          a = t.stage >= 3 ? `gully` : t.stage === 2 ? `rill` : `none`,
          o =
            a === `gully`
              ? t.management === `exposed`
                ? 16
                : t.management === `contour`
                  ? 12
                  : 9
              : a === `rill`
                ? t.management === `exposed`
                  ? 4
                  : t.management === `contour`
                    ? 3
                    : 2
                : 0;
        return {
          ...t,
          channel: a,
          channelWidth: o,
          splashCount: t.management === `cover` ? 3 : 9,
          runoff: t.stage === 0 ? 0 : r,
          sediment: Math.round([2, 5, 9, 15][t.stage] * i),
        };
      }));
  }))();
}
export { n as i, r as n, i as r, t };
//# sourceMappingURL=model-33ec5072ad67.js.map
