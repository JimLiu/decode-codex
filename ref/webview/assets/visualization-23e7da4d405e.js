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
import { n as u, t as d } from "./type-7c7eccb9eb6a.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-annelid-peristaltic-locomotion-v1-5e604c183e4d.json`,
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
          id: `learningBlock.animalAnnelidPeristalticLocomotion.aria`,
          defaultMessage: `How do alternating muscles and anchored bristles move an earthworm forward: follow an earthworm's circular-muscle elongation, alternating bristle anchors, and longitudinal-muscle contraction.`,
        },
        elongation: {
          id: `learningBlock.animalAnnelidPeristalticLocomotion.elongation`,
          defaultMessage: `Elongates`,
        },
        contraction: {
          id: `learningBlock.animalAnnelidPeristalticLocomotion.contraction`,
          defaultMessage: `Shortens`,
        },
        setae: {
          id: `learningBlock.animalAnnelidPeristalticLocomotion.setae`,
          defaultMessage: `Anchored setae`,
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
            elongation: t.formatMessage(h.elongation),
            contraction: t.formatMessage(h.contraction),
            setae: t.formatMessage(h.setae),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalAnnelidPeristalticLocomotionVisualization };
//# sourceMappingURL=visualization-23e7da4d405e.js.map
