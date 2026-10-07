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
import { n as u, t as d } from "./type-e4912b15d968.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-echinoderm-water-vascular-tube-feet-v1-a6c09cbbe388.json`,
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
          id: `learningBlock.animalEchinodermWaterVascularTubeFeet.aria`,
          defaultMessage: `How does a sea star use hydraulic tube feet to move: trace water from an echinoderm radial canal into a contracting ampulla and an extending, adhesive tube foot.`,
        },
        ampulla: {
          id: `learningBlock.animalEchinodermWaterVascularTubeFeet.ampulla`,
          defaultMessage: `Ampulla`,
        },
        tubeFoot: {
          id: `learningBlock.animalEchinodermWaterVascularTubeFeet.tubeFoot`,
          defaultMessage: `Tube foot`,
        },
        forward: {
          id: `learningBlock.animalEchinodermWaterVascularTubeFeet.forward`,
          defaultMessage: `Moves forward`,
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
            ampulla: t.formatMessage(h.ampulla),
            tubeFoot: t.formatMessage(h.tubeFoot),
            forward: t.formatMessage(h.forward),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalEchinodermWaterVascularTubeFeetVisualization };
//# sourceMappingURL=visualization-cd79d83196ff.js.map
