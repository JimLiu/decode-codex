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
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-cca2d1279025.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `cellular-structure-and-functions-v1-3bee5b1e2784.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      prokaryote: t.formatMessage(g.prokaryote),
      animal: t.formatMessage(g.animal),
      plant: t.formatMessage(g.plant),
      eukaryotes: t.formatMessage(g.eukaryotes),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.cellularStructureAndFunctions.aria`,
          defaultMessage: `How are prokaryotic, animal, and plant cells organized and related: Prokaryote, Animal, Plant, Eukaryotes.`,
        },
        prokaryote: {
          id: `learningBlock.cellularStructureAndFunctions.prokaryote`,
          defaultMessage: `Prokaryote`,
        },
        animal: {
          id: `learningBlock.cellularStructureAndFunctions.animal`,
          defaultMessage: `Animal`,
        },
        plant: {
          id: `learningBlock.cellularStructureAndFunctions.plant`,
          defaultMessage: `Plant`,
        },
        eukaryotes: {
          id: `learningBlock.cellularStructureAndFunctions.eukaryotes`,
          defaultMessage: `Eukaryotes`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9620b4afda4f.js.map
