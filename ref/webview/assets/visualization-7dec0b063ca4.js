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
import { n as u, t as d } from "./type-24211dc7b30e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-synovial-joint-cartilage-and-fluid-v1-c8acf4f0f634.json`,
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
          id: `learningBlock.musculoskeletalSynovialJointCartilageAndFluid.cartilage`,
          defaultMessage: `Cartilage`,
        },
        fluid: {
          id: `learningBlock.musculoskeletalSynovialJointCartilageAndFluid.fluid`,
          defaultMessage: `Fluid`,
        },
        capsule: {
          id: `learningBlock.musculoskeletalSynovialJointCartilageAndFluid.capsule`,
          defaultMessage: `Capsule`,
        },
        aria: {
          id: `learningBlock.musculoskeletalSynovialJointCartilageAndFluid.aria`,
          defaultMessage: `A synovial joint places articular cartilage over opposing bone ends and encloses a narrow fluid-containing joint cavity within a capsule. Cartilage distributes contact forces, and synovial fluid lubricates movement.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            cartilage: t.formatMessage(h.cartilage),
            fluid: t.formatMessage(h.fluid),
            capsule: t.formatMessage(h.capsule),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: n,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as MusculoskeletalSynovialJointCartilageAndFluidVisualization };
//# sourceMappingURL=visualization-7dec0b063ca4.js.map
