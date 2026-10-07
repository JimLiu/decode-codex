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
import { n as u, t as d } from "./type-153bd2ef9e5e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-arthropod-body-plan-jointed-appendages-v1-f6097837eec5.json`,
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
          id: `learningBlock.animalArthropodBodyPlanJointedAppendages.aria`,
          defaultMessage: `Which visible traits identify the arthropod body plan: locate a chitinous external cuticle, segmented body regions, and clearly jointed appendages on an insect.`,
        },
        exoskeleton: {
          id: `learningBlock.animalArthropodBodyPlanJointedAppendages.exoskeleton`,
          defaultMessage: `Exoskeleton`,
        },
        jointedLegs: {
          id: `learningBlock.animalArthropodBodyPlanJointedAppendages.jointedLegs`,
          defaultMessage: `Jointed legs`,
        },
        head: {
          id: `learningBlock.animalArthropodBodyPlanJointedAppendages.head`,
          defaultMessage: `Head`,
        },
        thorax: {
          id: `learningBlock.animalArthropodBodyPlanJointedAppendages.thorax`,
          defaultMessage: `Thorax`,
        },
        abdomen: {
          id: `learningBlock.animalArthropodBodyPlanJointedAppendages.abdomen`,
          defaultMessage: `Abdomen`,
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
            exoskeleton: t.formatMessage(h.exoskeleton),
            jointedLegs: t.formatMessage(h.jointedLegs),
            head: t.formatMessage(h.head),
            thorax: t.formatMessage(h.thorax),
            abdomen: t.formatMessage(h.abdomen),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalArthropodBodyPlanJointedAppendagesVisualization };
//# sourceMappingURL=visualization-ae0aa4df56a6.js.map
