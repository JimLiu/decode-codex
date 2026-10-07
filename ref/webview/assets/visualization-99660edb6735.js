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
import { n as s, t as c } from "./type-1ee3bc06b9f4.js";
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
            `membrane-selective-permeability-v1-1923eea81a51.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        nonpolar: {
          id: `learningBlock.membraneSelectivePermeability.label.nonpolar`,
          defaultMessage: `Nonpolar`,
        },
        charged: {
          id: `learningBlock.membraneSelectivePermeability.label.charged`,
          defaultMessage: `Charged`,
        },
        polar: {
          id: `learningBlock.membraneSelectivePermeability.label.polar`,
          defaultMessage: `Large polar`,
        },
        ariaLabel: {
          id: `learningBlock.membraneSelectivePermeability.ariaLabel`,
          defaultMessage: `A small nonpolar oxygen-like solute crosses directly through a phospholipid bilayer. A charged ion and a larger polar glucose-like solute are blocked by the same hydrophobic membrane core unless a suitable transport protein is available.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            nonpolar: t.formatMessage(d.nonpolar),
            charged: t.formatMessage(d.charged),
            polar: t.formatMessage(d.polar),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-99660edb6735.js.map
