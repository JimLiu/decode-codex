import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-b02b2dfd921a.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `positive-feedback-blood-clotting-v1-d64872cdcf81.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            platelets: t.formatMessage({
              id: `learningBlock.positiveFeedbackBloodClotting.platelets`,
              defaultMessage: `Platelets`,
            }),
            recruitment: t.formatMessage({
              id: `learningBlock.positiveFeedbackBloodClotting.recruitment`,
              defaultMessage: `Recruitment`,
            }),
            sealed: t.formatMessage({
              id: `learningBlock.positiveFeedbackBloodClotting.sealed`,
              defaultMessage: `Sealed`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.positiveFeedbackBloodClotting.ariaLabel`,
            defaultMessage: `A first platelet adheres to an open blood-vessel wound, recruits additional individually tracked platelets, and forms a plug that seals the opening and stops further recruitment.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as PositiveFeedbackBloodClottingVisualization };
//# sourceMappingURL=visualization-c79842001874.js.map
