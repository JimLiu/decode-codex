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
import { n as s, t as c } from "./type-d48e755453d9.js";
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
            `triglyceride-structure-v1-e9b378fd12e4.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        glycerol: {
          id: `learningBlock.triglycerideStructure.label.glycerol`,
          defaultMessage: `Glycerol`,
        },
        fattyAcids: {
          id: `learningBlock.triglycerideStructure.label.fattyAcids`,
          defaultMessage: `3 fatty acids`,
        },
        esterBonds: {
          id: `learningBlock.triglycerideStructure.label.esterBonds`,
          defaultMessage: `Ester bonds`,
        },
        ariaLabel: {
          id: `learningBlock.triglycerideStructure.ariaLabel`,
          defaultMessage: `One glycerol backbone is connected through three separate ester bonds to exactly three hydrophobic fatty-acid tails, forming an energy-storage triglyceride.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r(),
          n = {
            glycerol: t.formatMessage(d.glycerol),
            fattyAcids: t.formatMessage(d.fattyAcids),
            esterBonds: t.formatMessage(d.esterBonds),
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
export { f as TriglycerideStructureVisualization };
//# sourceMappingURL=visualization-c2fec4fadd62.js.map
