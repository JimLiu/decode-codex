import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-c8498b391a03.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `organism-seed-structure-and-stored-food-v1-a658dbd1b335.json`,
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
            seedCoat: t.formatMessage({
              id: `learningBlock.organismSeedStructureAndStoredFood.label.seedCoat`,
              defaultMessage: `Seed coat`,
            }),
            storedFood: t.formatMessage({
              id: `learningBlock.organismSeedStructureAndStoredFood.label.storedFood`,
              defaultMessage: `Stored food`,
            }),
            embryo: t.formatMessage({
              id: `learningBlock.organismSeedStructureAndStoredFood.label.embryo`,
              defaultMessage: `Embryo`,
            }),
            rootTip: t.formatMessage({
              id: `learningBlock.organismSeedStructureAndStoredFood.label.rootTip`,
              defaultMessage: `Root tip`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismSeedStructureAndStoredFood.aria`,
            defaultMessage: `Inside a living seed: a protective seed coat surrounds stored food and a living plant embryo with an attached embryonic root.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as OrganismSeedStructureAndStoredFoodVisualization };
//# sourceMappingURL=visualization-789f128ffdcc.js.map
