import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-8b1bee59d525.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `microtubule-polarity-and-growth-v1-8ddb94cb573c.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.microtubulePolarityAndGrowth.ariaLabel`,
            defaultMessage: `Explain how tubulin dimers add preferentially at a microtubule plus end while its minus end remains associated with the organizing center.`,
          }),
          mode: `animated`,
          textReplacements: {
            minusEnd: t.formatMessage({
              id: `learningBlock.microtubulePolarityAndGrowth.minusEnd`,
              defaultMessage: `− end`,
            }),
            plusEnd: t.formatMessage({
              id: `learningBlock.microtubulePolarityAndGrowth.plusEnd`,
              defaultMessage: `+ end`,
            }),
            tubulin: t.formatMessage({
              id: `learningBlock.microtubulePolarityAndGrowth.tubulin`,
              defaultMessage: `Tubulin`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-f84178a209b2.js.map
