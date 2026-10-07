import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-2be4dee1b436.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(`hydrangea-blue-v1@3x-ea0151332c52.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(`hydrangea-pink-v1@3x-f1f081ad81fc.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`leafy-plant-v1@3x-9998306c7a15.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var m, h;
function g() {
  return (g = e(() => {
    (l(),
      d(),
      p(),
      (m = f.slice(0, f.lastIndexOf(`/`) + 1)),
      (h = {
        "hydrangea-blue-v1@3x.webp": c,
        "hydrangea-pink-v1@3x.webp": u,
        "leafy-plant-v1@3x.webp": f,
      }));
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(
        `phenotypic-plasticity-environmental-response-v1-7e909cbf3878.json`,
        import.meta.url,
      ).href;
  }))();
}
var y, b;
function x() {
  return (x = e(() => {
    (t(),
      g(),
      i(),
      s(),
      v(),
      (y = r()),
      (b = ({ presentationMode: e }) => {
        let t = n();
        return (0, y.jsx)(a, {
          animationUrl: _,
          assetsPath: m,
          imageAssetUrls: h,
          ariaLabel: t.formatMessage({
            id: `learningBlock.phenotypicPlasticityEnvironmentalResponse.ariaLabel`,
            defaultMessage: `One plant keeps the same inherited genotype as its environmental water supply increases and its observable height subsequently grows.`,
          }),
          mode: `animated`,
          textReplacements: {
            genotypeMarker: `G₁`,
            sameGenotype: t.formatMessage({
              id: `learningBlock.phenotypicPlasticityEnvironmentalResponse.label.sameGenotype`,
              defaultMessage: `Same genotype`,
            }),
            lessWater: t.formatMessage({
              id: `learningBlock.phenotypicPlasticityEnvironmentalResponse.label.lessWater`,
              defaultMessage: `Less water`,
            }),
            moreWater: t.formatMessage({
              id: `learningBlock.phenotypicPlasticityEnvironmentalResponse.label.moreWater`,
              defaultMessage: `More water`,
            }),
            afterGrowth: t.formatMessage({
              id: `learningBlock.phenotypicPlasticityEnvironmentalResponse.label.afterGrowth`,
              defaultMessage: `After growth`,
            }),
            heightIncreases: t.formatMessage({
              id: `learningBlock.phenotypicPlasticityEnvironmentalResponse.label.heightIncreases`,
              defaultMessage: `Height increases`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
x();
export { b as Visualization };
//# sourceMappingURL=visualization-3c3e3e5c3723.js.map
