import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-cf5096137673.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-flatworm-branched-gastrovascular-distribution-v1-ae77e8239ff3.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.animalFlatwormBranchedGastrovascularDistribution.aria`,
          defaultMessage: `How does a planarian distribute food without a complete gut or circulatory system: trace food through one planarian mouth into a branched gastrovascular cavity and outward toward nearby tissues.`,
        },
        branchedGut: {
          id: `learningBlock.animalFlatwormBranchedGastrovascularDistribution.branchedGut`,
          defaultMessage: `Branched gut`,
        },
        oneMouth: {
          id: `learningBlock.animalFlatwormBranchedGastrovascularDistribution.oneMouth`,
          defaultMessage: `One mouth`,
        },
        nutrientsSpread: {
          id: `learningBlock.animalFlatwormBranchedGastrovascularDistribution.nutrientsSpread`,
          defaultMessage: `Nutrients spread`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            branchedGut: t.formatMessage(h.branchedGut),
            oneMouth: t.formatMessage(h.oneMouth),
            nutrientsSpread: t.formatMessage(h.nutrientsSpread),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalFlatwormBranchedGastrovascularDistributionVisualization };
//# sourceMappingURL=visualization-d5a51034c2bf.js.map
