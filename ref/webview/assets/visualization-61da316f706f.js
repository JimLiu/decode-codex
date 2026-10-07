import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-1610708eabce.js";
import { n as l, t as u } from "./type-2294a8d7b5d0.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `posterior-pituitary-neurohormone-release-v1-f8cf991079d7.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            hypothalamus: t.formatMessage({
              id: `learningBlock.PosteriorPituitaryNeurohormoneRelease.label.hypothalamus`,
              defaultMessage: `Hypothalamus`,
            }),
            posterior: t.formatMessage({
              id: `learningBlock.PosteriorPituitaryNeurohormoneRelease.label.posterior`,
              defaultMessage: `Posterior`,
            }),
            adh: t.formatMessage({
              id: `learningBlock.PosteriorPituitaryNeurohormoneRelease.label.adh`,
              defaultMessage: `ADH`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.PosteriorPituitaryNeurohormoneRelease.ariaLabel`,
            defaultMessage: `Posterior pituitary ADH release: hypothalamic neurons synthesize ADH, carry it along an unbroken axon to the posterior pituitary, and release that same hormone into blood.`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-61da316f706f.js.map
