import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-1610708eabce.js";
import { n as l, t as u } from "./type-7df912491cdc.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `hpt-axis-thyroid-hormone-regulation-v1-96803edff951.json`,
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
            trh: t.formatMessage({
              id: `learningBlock.HptAxisThyroidHormoneRegulation.label.trh`,
              defaultMessage: `TRH`,
            }),
            tsh: t.formatMessage({
              id: `learningBlock.HptAxisThyroidHormoneRegulation.label.tsh`,
              defaultMessage: `TSH`,
            }),
            thyroidHormone: t.formatMessage({
              id: `learningBlock.HptAxisThyroidHormoneRegulation.label.thyroidHormone`,
              defaultMessage: `T3 / T4`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.HptAxisThyroidHormoneRegulation.ariaLabel`,
            defaultMessage: `HPT thyroid axis: hypothalamic TRH stimulates the anterior pituitary, pituitary TSH stimulates the thyroid gland, and the thyroid releases distinct T3 and T4 hormones into blood.`,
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
//# sourceMappingURL=visualization-a37f0ed61f14.js.map
