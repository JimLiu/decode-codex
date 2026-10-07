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
import { n as s, t as c } from "./type-9b2ef94680d5.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `skin-wound-hemostasis-scab-and-tissue-repair-v1-fd4d97ce9f33.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        ariaLabel: {
          id: `learningBlock.skinWoundHemostasisScabAndTissueRepair.ariaLabel`,
          defaultMessage: `Wound repair progresses through hemostatic clot formation, inflammation, proliferative matrix and epithelial repair, and remodeling that restores a continuous protective surface.`,
        },
        hemostasis: {
          id: `learningBlock.skinWoundHemostasisScabAndTissueRepair.label.hemostasis`,
          defaultMessage: `Clot`,
        },
        inflammation: {
          id: `learningBlock.skinWoundHemostasisScabAndTissueRepair.label.inflammation`,
          defaultMessage: `Inflammation`,
        },
        repair: {
          id: `learningBlock.skinWoundHemostasisScabAndTissueRepair.label.repair`,
          defaultMessage: `Repair`,
        },
        remodel: {
          id: `learningBlock.skinWoundHemostasisScabAndTissueRepair.label.remodel`,
          defaultMessage: `Barrier restored`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            hemostasis: t.formatMessage(f.hemostasis),
            inflammation: t.formatMessage(f.inflammation),
            repair: t.formatMessage(f.repair),
            remodel: t.formatMessage(f.remodel),
          },
        });
      }));
  }))();
}
m();
export { p as SkinWoundHemostasisScabAndTissueRepairVisualization };
//# sourceMappingURL=visualization-5b41c81e4708.js.map
