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
import { n as s, t as c } from "./type-4d388e531655.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `lipid-classes-overview-v1-26fd6421906d.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        fats: {
          id: `learningBlock.lipidClassesOverview.label.fats`,
          defaultMessage: `Fats`,
        },
        phospholipids: {
          id: `learningBlock.lipidClassesOverview.label.phospholipids`,
          defaultMessage: `Phospholipids`,
        },
        steroids: {
          id: `learningBlock.lipidClassesOverview.label.steroids`,
          defaultMessage: `Steroids`,
        },
        energy: {
          id: `learningBlock.lipidClassesOverview.label.energy`,
          defaultMessage: `Energy`,
        },
        membranes: {
          id: `learningBlock.lipidClassesOverview.label.membranes`,
          defaultMessage: `Membranes`,
        },
        signals: {
          id: `learningBlock.lipidClassesOverview.label.signals`,
          defaultMessage: `Signals`,
        },
        nonpolar: {
          id: `learningBlock.lipidClassesOverview.label.nonpolar`,
          defaultMessage: `Mostly nonpolar`,
        },
        ariaLabel: {
          id: `learningBlock.lipidClassesOverview.ariaLabel`,
          defaultMessage: `Three major largely hydrophobic lipid classes: a three-tailed triglyceride stores energy and helps insulate, an amphipathic two-tailed phospholipid with a polar head forms membranes, and steroid-family molecules support hormone signaling or, as cholesterol, moderate animal-cell membrane fluidity.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r(),
          n = {
            fats: t.formatMessage(d.fats),
            phospholipids: t.formatMessage(d.phospholipids),
            steroids: t.formatMessage(d.steroids),
            energy: t.formatMessage(d.energy),
            membranes: t.formatMessage(d.membranes),
            signals: t.formatMessage(d.signals),
            nonpolar: t.formatMessage(d.nonpolar),
          };
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
p();
export { f as LipidClassesOverviewVisualization };
//# sourceMappingURL=visualization-489bdc38982a.js.map
