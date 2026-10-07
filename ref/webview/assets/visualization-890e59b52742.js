import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-1610708eabce.js";
import { n as l, t as u } from "./type-d2c67a2d1e11.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `neuroendocrine-negative-feedback-v1-fdd4e646c8c0.json`,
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
            feedback: t.formatMessage({
              id: `learningBlock.NeuroendocrineNegativeFeedback.label.feedback`,
              defaultMessage: `Feedback`,
            }),
            upstream: t.formatMessage({
              id: `learningBlock.NeuroendocrineNegativeFeedback.label.upstream`,
              defaultMessage: `CRH + ACTH`,
            }),
            cortisol: t.formatMessage({
              id: `learningBlock.NeuroendocrineNegativeFeedback.label.cortisol`,
              defaultMessage: `Cortisol`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.NeuroendocrineNegativeFeedback.ariaLabel`,
            defaultMessage: `Neuroendocrine negative feedback: hypothalamic CRH and pituitary ACTH stimulate adrenal cortisol, and cortisol then visibly reduces both upstream signals without permanently stopping hormone secretion.`,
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
//# sourceMappingURL=visualization-890e59b52742.js.map
