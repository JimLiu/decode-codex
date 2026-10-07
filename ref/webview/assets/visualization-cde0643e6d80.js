import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-1610708eabce.js";
import { n as l, t as u } from "./type-2f43bdec8785.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `hpa-axis-cortisol-stress-response-v1-2e375d79cacc.json`,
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
            stress: t.formatMessage({
              id: `learningBlock.HpaAxisCortisolStressResponse.label.stress`,
              defaultMessage: `Stress`,
            }),
            crh: t.formatMessage({
              id: `learningBlock.HpaAxisCortisolStressResponse.label.crh`,
              defaultMessage: `CRH`,
            }),
            acth: t.formatMessage({
              id: `learningBlock.HpaAxisCortisolStressResponse.label.acth`,
              defaultMessage: `ACTH`,
            }),
            cortisol: t.formatMessage({
              id: `learningBlock.HpaAxisCortisolStressResponse.label.cortisol`,
              defaultMessage: `Cortisol`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.HpaAxisCortisolStressResponse.ariaLabel`,
            defaultMessage: `HPA stress axis: hypothalamic CRH stimulates the anterior pituitary, pituitary ACTH stimulates the adrenal cortex, and the adrenal cortex releases cortisol into blood.`,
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
//# sourceMappingURL=visualization-cde0643e6d80.js.map
