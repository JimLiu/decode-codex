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
import { n as s, t as c } from "./type-f39f27209112.js";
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
            `phospholipid-structure-polarity-v1-3e10e486cee0.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        polarHead: {
          id: `learningBlock.phospholipidStructurePolarity.label.polarHead`,
          defaultMessage: `Polar head`,
        },
        glycerol: {
          id: `learningBlock.phospholipidStructurePolarity.label.glycerol`,
          defaultMessage: `Glycerol`,
        },
        nonpolarTails: {
          id: `learningBlock.phospholipidStructurePolarity.label.nonpolarTails`,
          defaultMessage: `Nonpolar tails`,
        },
        ariaLabel: {
          id: `learningBlock.phospholipidStructurePolarity.ariaLabel`,
          defaultMessage: `A single amphipathic phospholipid has one hydrophilic phosphate head, a glycerol connection, and exactly two hydrophobic fatty-acid tails.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r(),
          n = {
            polarHead: t.formatMessage(d.polarHead),
            glycerol: t.formatMessage(d.glycerol),
            nonpolarTails: t.formatMessage(d.nonpolarTails),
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
export { f as PhospholipidStructurePolarityVisualization };
//# sourceMappingURL=visualization-c27a2e30bcf4.js.map
