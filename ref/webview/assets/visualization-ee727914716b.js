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
import { n as s, t as c } from "./type-a315e1c4a7f6.js";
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
            `lipid-hydrophobicity-in-water-v1-e85c13c54309.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        water: {
          id: `learningBlock.lipidHydrophobicityInWater.label.water`,
          defaultMessage: `Water`,
        },
        nonpolarFat: {
          id: `learningBlock.lipidHydrophobicityInWater.label.nonpolarFat`,
          defaultMessage: `Nonpolar fat`,
        },
        fatsCluster: {
          id: `learningBlock.lipidHydrophobicityInWater.label.fatsCluster`,
          defaultMessage: `Fats cluster`,
        },
        ariaLabel: {
          id: `learningBlock.lipidHydrophobicityInWater.ariaLabel`,
          defaultMessage: `Three initially separate nonpolar triglycerides cluster together in water while nearby water molecules move around the shared hydrocarbon-rich surface, reducing the total nonpolar area exposed to water without forming new covalent bonds.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            water: t.formatMessage(d.water),
            nonpolarFat: t.formatMessage(d.nonpolarFat),
            fatsCluster: t.formatMessage(d.fatsCluster),
          },
        });
      }));
  }))();
}
p();
export { f as LipidHydrophobicityInWaterVisualization };
//# sourceMappingURL=visualization-ee727914716b.js.map
