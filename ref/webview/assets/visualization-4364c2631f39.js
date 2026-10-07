import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-30b271c923a2.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `structure-of-water-hydrogen-bonding-v1-a433a0008fb9.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.structureOfWaterHydrogenBonding.ariaLabel`,
            defaultMessage: `Four neutral bent water molecules show partially negative oxygen, partially positive hydrogens, solid covalent oxygen-hydrogen bonds, and dashed intermolecular hydrogen-to-oxygen bonds.`,
          });
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `static`,
          textReplacements: {
            polarMolecule: t.formatMessage({
              id: `learningBlock.structureOfWaterHydrogenBonding.label.polarMolecule`,
              defaultMessage: `Bent polar H₂O`,
            }),
            hydrogenBond: t.formatMessage({
              id: `learningBlock.structureOfWaterHydrogenBonding.label.hydrogenBond`,
              defaultMessage: `Hydrogen bond`,
            }),
            covalentBond: t.formatMessage({
              id: `learningBlock.structureOfWaterHydrogenBonding.label.covalentBond`,
              defaultMessage: `Covalent O–H`,
            }),
            centralNegative: `δ−`,
            centralPositiveUpper: `δ+`,
            centralPositiveLower: `δ+`,
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-4364c2631f39.js.map
