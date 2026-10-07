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
import { n as s, t as c } from "./type-728bb0a4c34b.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-functional-group-polarity-and-water-interactions-v1-b7c043961f1a.json`,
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
        aria: {
          id: `learning_blocks.biological_functional_group_polarity_and_water_interactions.aria`,
          defaultMessage: `Oxygen in a hydroxyl group is more electronegative than its bonded atoms, producing partial charges that allow the group to donate or accept hydrogen bonds with water. The carbon-hydrogen bonds of a methyl group are comparatively nonpolar and lack the electronegative donor or acceptor required for comparable water hydrogen bonds. Hydrophobicity reflects less favorable hydration and water organization, not a separate repulsive force.`,
        },
        polar: {
          id: `learning_blocks.biological_functional_group_polarity_and_water_interactions.label.polar`,
          defaultMessage: `Polar hydroxyl`,
        },
        nonpolar: {
          id: `learning_blocks.biological_functional_group_polarity_and_water_interactions.label.nonpolar`,
          defaultMessage: `Nonpolar methyl`,
        },
        bond: {
          id: `learning_blocks.biological_functional_group_polarity_and_water_interactions.label.bond`,
          defaultMessage: `Hydrogen bonds`,
        },
        no_bond: {
          id: `learning_blocks.biological_functional_group_polarity_and_water_interactions.label.no_bond`,
          defaultMessage: `No H bonds`,
        },
        water: {
          id: `learning_blocks.biological_functional_group_polarity_and_water_interactions.label.water`,
          defaultMessage: `Water`,
        },
      })),
      (p = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            polar: t.formatMessage(f.polar),
            nonpolar: t.formatMessage(f.nonpolar),
            bond: t.formatMessage(f.bond),
            no_bond: t.formatMessage(f.no_bond),
            water: t.formatMessage(f.water),
            hydroxyl: `R–OH`,
            methyl: `R–CH₃`,
            water_left: `H₂O`,
            water_right: `H₂O`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-fa02ce9a2b16.js.map
