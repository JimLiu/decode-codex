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
import { n as s, r as c, t as l } from "./asset-urls-ef6869971804.js";
import { n as u, t as d } from "./type-43845f929544.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-long-bone-growth-plate-v1-4d0916ff86d6.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        cartilage: {
          id: `learningBlock.musculoskeletalLongBoneGrowthPlate.cartilage`,
          defaultMessage: `Cartilage`,
        },
        newBone: {
          id: `learningBlock.musculoskeletalLongBoneGrowthPlate.newBone`,
          defaultMessage: `New bone`,
        },
        growth: {
          id: `learningBlock.musculoskeletalLongBoneGrowthPlate.growth`,
          defaultMessage: `Growth`,
        },
        aria: {
          id: `learningBlock.musculoskeletalLongBoneGrowthPlate.aria`,
          defaultMessage: `Long bones lengthen at epiphyseal growth plates while these cartilage plates remain open. Chondrocytes produce new cartilage toward the epiphysis, and cartilage on the diaphyseal side is replaced by bone through endochondral ossification, increasing shaft length until the plate closes.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            cartilage: t.formatMessage(h.cartilage),
            newBone: t.formatMessage(h.newBone),
            growth: t.formatMessage(h.growth),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as MusculoskeletalLongBoneGrowthPlateVisualization };
//# sourceMappingURL=visualization-da0945a26d22.js.map
