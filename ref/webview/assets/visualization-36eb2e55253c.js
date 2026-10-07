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
import { n as s, t as c } from "./type-549b648a502a.js";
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
            `membrane-bilayer-polarity-v1-ec98fd6fd4ae.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        outsideWater: {
          id: `learningBlock.membraneBilayerPolarity.label.outsideWater`,
          defaultMessage: `Water outside`,
        },
        insideWater: {
          id: `learningBlock.membraneBilayerPolarity.label.insideWater`,
          defaultMessage: `Water inside`,
        },
        hydrophobicCore: {
          id: `learningBlock.membraneBilayerPolarity.label.hydrophobicCore`,
          defaultMessage: `Nonpolar core`,
        },
        ariaLabel: {
          id: `learningBlock.membraneBilayerPolarity.ariaLabel`,
          defaultMessage: `Two opposing phospholipid leaflets form one membrane: hydrophilic heads face water outside and water inside, while both sets of hydrophobic tails meet in the central core.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r(),
          n = {
            outsideWater: t.formatMessage(d.outsideWater),
            insideWater: t.formatMessage(d.insideWater),
            hydrophobicCore: t.formatMessage(d.hydrophobicCore),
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
export { f as MembraneBilayerPolarityVisualization };
//# sourceMappingURL=visualization-36eb2e55253c.js.map
