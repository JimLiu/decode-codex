import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-780edb36cbd7.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `microscopy-oil-immersion-refractive-index-v1-a64dae0ec4ae.json`,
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
            air: t.formatMessage({
              id: `learningBlock.microscopyOilImmersionRefractiveIndex.air`,
              defaultMessage: `Air · NA 0.87`,
            }),
            oil: t.formatMessage({
              id: `learningBlock.microscopyOilImmersionRefractiveIndex.oil`,
              defaultMessage: `Oil · NA 1.31`,
            }),
            lost: t.formatMessage({
              id: `learningBlock.microscopyOilImmersionRefractiveIndex.lost`,
              defaultMessage: `Rays escape`,
            }),
            collected: t.formatMessage({
              id: `learningBlock.microscopyOilImmersionRefractiveIndex.collected`,
              defaultMessage: `Rays collected`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyOilImmersionRefractiveIndex.ariaLabel`,
            defaultMessage: `How does immersion oil help an objective collect rays that would be lost in an air gap?`,
          });
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: i,
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-eef33472d546.js.map
