import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-5166bb8452fd.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-single-versus-double-circulation-v1-f51923e3c41d.json`,
        import.meta.url,
      ).href;
  }))();
}
function f({ presentationMode: e }) {
  let t = n();
  return (0, p.jsx)(a, {
    animationUrl: u,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalSingleVersusDoubleCirculation.aria`,
      defaultMessage: `Recognizable fish and mammal circulation comparison: the fish's exposed gills and heart form a single heart-to-gills-to-body circuit with one heart passage, while the mammal's lungs and divided heart form connected pulmonary and systemic circuits with two heart passages.`,
    }),
    mode: `static`,
    textReplacements: {
      single: t.formatMessage({
        id: `learningBlock.animalSingleVersusDoubleCirculation.label.single`,
        defaultMessage: `Fish · single`,
      }),
      double: t.formatMessage({
        id: `learningBlock.animalSingleVersusDoubleCirculation.label.double`,
        defaultMessage: `Mammal · double`,
      }),
      gills: t.formatMessage({
        id: `learningBlock.animalSingleVersusDoubleCirculation.label.gills`,
        defaultMessage: `Gills`,
      }),
      lungs: t.formatMessage({
        id: `learningBlock.animalSingleVersusDoubleCirculation.label.lungs`,
        defaultMessage: `Lungs`,
      }),
      heartOnce: t.formatMessage({
        id: `learningBlock.animalSingleVersusDoubleCirculation.label.heartOnce`,
        defaultMessage: `1 heart pass`,
      }),
      heartTwice: t.formatMessage({
        id: `learningBlock.animalSingleVersusDoubleCirculation.label.heartTwice`,
        defaultMessage: `2 heart passes`,
      }),
    },
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var p;
function m() {
  return (m = e(() => {
    (s(), t(), i(), l(), d(), (p = r()));
  }))();
}
m();
export { f as AnimalSingleVersusDoubleCirculationVisualization };
//# sourceMappingURL=visualization-64a384bfabf1.js.map
