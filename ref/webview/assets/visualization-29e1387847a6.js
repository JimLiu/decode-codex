import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-11635086c77a.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(`plant-spores-versus-seeds-v1-cbf5b07ea478.json`, import.meta.url)
        .href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n(),
    r = {
      spore: t.formatMessage({
        id: `learningBlock.PlantSporesVersusSeeds.spore`,
        defaultMessage: `Spore · n`,
      }),
      seed: t.formatMessage({
        id: `learningBlock.PlantSporesVersusSeeds.seed`,
        defaultMessage: `Seed · embryo`,
      }),
      oneCell: t.formatMessage({
        id: `learningBlock.PlantSporesVersusSeeds.oneCell`,
        defaultMessage: `One cell`,
      }),
      storedFood: t.formatMessage({
        id: `learningBlock.PlantSporesVersusSeeds.storedFood`,
        defaultMessage: `Coat + food`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      id: `learningBlock.PlantSporesVersusSeeds.ariaLabel`,
      defaultMessage: `Compare a haploid single-celled spore with a seed containing a multicellular embryo, protective coat, and stored food.`,
    }),
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: o.thumbnailAssetKey,
    presentationMode: e,
  });
}
var d;
function f() {
  return (f = e(() => {
    (t(), i(), s(), l(), (d = r()));
  }))();
}
f();
export { u as PlantSporesVersusSeedsVisualization };
//# sourceMappingURL=visualization-29e1387847a6.js.map
