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
import {
  i as s,
  n as c,
  r as l,
  t as u,
} from "./hair-follicle-v1@3x-9335c0f8868a.js";
import { n as d, t as f } from "./type-6e4674121c5a.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `animal-tissues-integument-and-barrier-repair-v1-663566547ee9.json`,
        import.meta.url,
      ).href;
  }))();
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    (l(),
      n(),
      a(),
      f(),
      c(),
      m(),
      (h = i()),
      (g = `${u}?lottieAsset=`),
      (_ = t({
        ariaLabel: {
          id: `learningBlock.animalTissuesIntegumentAndBarrierRepair.ariaLabel`,
          defaultMessage: `The skin is an organ whose epithelial epidermis covers vascular connective dermis, while small muscles and sensory nerves provide additional functions.`,
        },
        epithelium: {
          id: `learningBlock.animalTissuesIntegumentAndBarrierRepair.label.epithelium`,
          defaultMessage: `Epithelium`,
        },
        connective: {
          id: `learningBlock.animalTissuesIntegumentAndBarrierRepair.label.connective`,
          defaultMessage: `Connective`,
        },
        muscle: {
          id: `learningBlock.animalTissuesIntegumentAndBarrierRepair.label.muscle`,
          defaultMessage: `Muscle`,
        },
        nervous: {
          id: `learningBlock.animalTissuesIntegumentAndBarrierRepair.label.nervous`,
          defaultMessage: `Nerve`,
        },
      })),
      (v = ({ presentationMode: e }) => {
        let t = r();
        return (0, h.jsx)(o, {
          animationUrl: p,
          assetsPath: g,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(_.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            epithelium: t.formatMessage(_.epithelium),
            connective: t.formatMessage(_.connective),
            muscle: t.formatMessage(_.muscle),
            nervous: t.formatMessage(_.nervous),
          },
        });
      }));
  }))();
}
y();
export { v as AnimalTissuesIntegumentAndBarrierRepairVisualization };
//# sourceMappingURL=visualization-ae09157e7c3e.js.map
