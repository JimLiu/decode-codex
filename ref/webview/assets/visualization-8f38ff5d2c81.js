import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-2c26d444906d.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-asexual-runner-propagation-v1-4d1670fefd74.json`,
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
            parent: t.formatMessage({
              id: `learningBlock.plantAsexualRunnerPropagation.parent`,
              defaultMessage: `Parent`,
            }),
            runner: t.formatMessage({
              id: `learningBlock.plantAsexualRunnerPropagation.runner`,
              defaultMessage: `Runner`,
            }),
            newPlant: t.formatMessage({
              id: `learningBlock.plantAsexualRunnerPropagation.newPlant`,
              defaultMessage: `New plant`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantAsexualRunnerPropagation.ariaLabel`,
            defaultMessage: `A parent flowering plant extends a horizontal above-ground runner, roots form at its node, and a connected new daughter plant grows without pollination or seed formation`,
          }),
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
//# sourceMappingURL=visualization-8f38ff5d2c81.js.map
