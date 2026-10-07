import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-cda463d5cfd9.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `plant-root-hair-mineral-ion-uptake-v1-9c14b5762989.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            mineralIons: t.formatMessage({
              id: `learningBlock.plantRootHairMineralIonUptake.mineralIons`,
              defaultMessage: `Mineral ions`,
            }),
            rootHair: t.formatMessage({
              id: `learningBlock.plantRootHairMineralIonUptake.rootHair`,
              defaultMessage: `Root hair`,
            }),
            atpPump: t.formatMessage({
              id: `learningBlock.plantRootHairMineralIonUptake.atpPump`,
              defaultMessage: `ATP pump`,
            }),
            lowToHigh: t.formatMessage({
              id: `learningBlock.plantRootHairMineralIonUptake.lowToHigh`,
              defaultMessage: `Low → high`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantRootHairMineralIonUptake.ariaLabel`,
            defaultMessage: `Magnified root hair using an ATP-powered membrane pump to move a dissolved mineral ion from lower concentration in soil into higher concentration inside the root cell`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-daf57bc1a5a7.js.map
