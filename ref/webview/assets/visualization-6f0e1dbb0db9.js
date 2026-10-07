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
import { n as u, t as d } from "./type-8ffd188b1903.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-cnidarian-polyp-versus-medusa-v1-f9944d2b2c2a.json`,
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
          id: `learningBlock.animalCnidarianPolypVersusMedusa.aria`,
          defaultMessage: `How do polyp and medusa body forms differ in mouth orientation: compare an upright attached polyp with a medusa whose mouth and tentacles extend downward.`,
        },
        polyp: {
          id: `learningBlock.animalCnidarianPolypVersusMedusa.polyp`,
          defaultMessage: `Polyp`,
        },
        medusa: {
          id: `learningBlock.animalCnidarianPolypVersusMedusa.medusa`,
          defaultMessage: `Medusa`,
        },
        mouthUp: {
          id: `learningBlock.animalCnidarianPolypVersusMedusa.mouthUp`,
          defaultMessage: `Mouth up`,
        },
        mouthDown: {
          id: `learningBlock.animalCnidarianPolypVersusMedusa.mouthDown`,
          defaultMessage: `Mouth down`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            polyp: t.formatMessage(h.polyp),
            medusa: t.formatMessage(h.medusa),
            mouthUp: t.formatMessage(h.mouthUp),
            mouthDown: t.formatMessage(h.mouthDown),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalCnidarianPolypVersusMedusaVisualization };
//# sourceMappingURL=visualization-6f0e1dbb0db9.js.map
