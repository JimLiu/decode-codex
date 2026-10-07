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
import { n as u, t as d } from "./type-c637cb0eec12.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-fracture-healing-stages-v1-4298e4bf0992.json`,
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
        fracture: {
          id: `learningBlock.musculoskeletalFractureHealingStages.fracture`,
          defaultMessage: `Fracture`,
        },
        softCallus: {
          id: `learningBlock.musculoskeletalFractureHealingStages.softCallus`,
          defaultMessage: `Soft callus`,
        },
        hardCallus: {
          id: `learningBlock.musculoskeletalFractureHealingStages.hardCallus`,
          defaultMessage: `Hard callus`,
        },
        remodeled: {
          id: `learningBlock.musculoskeletalFractureHealingStages.remodeled`,
          defaultMessage: `Remodeled`,
        },
        aria: {
          id: `learningBlock.musculoskeletalFractureHealingStages.aria`,
          defaultMessage: `A bone fracture first produces a hematoma at the injury. A fibrocartilaginous soft callus bridges the broken ends, a hard bony callus replaces it, and subsequent remodeling reshapes the repaired tissue toward the bone's normal structure.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            fracture: t.formatMessage(h.fracture),
            softCallus: t.formatMessage(h.softCallus),
            hardCallus: t.formatMessage(h.hardCallus),
            remodeled: t.formatMessage(h.remodeled),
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
export { g as MusculoskeletalFractureHealingStagesVisualization };
//# sourceMappingURL=visualization-6d67f5bcc388.js.map
