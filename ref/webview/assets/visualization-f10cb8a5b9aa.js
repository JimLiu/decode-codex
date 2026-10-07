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
import { n as u, t as d } from "./type-ac46f1238339.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `mitochondrion-structure-and-atp-production-v1-8110ca440cdb.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      mitochondrion: t.formatMessage(g.mitochondrion),
      cristae: t.formatMessage(g.cristae),
      matrix: t.formatMessage(g.matrix),
      atp: t.formatMessage(g.atp),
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
          id: `learningBlock.mitochondrionStructureAndAtpProduction.aria`,
          defaultMessage: `How does mitochondrial structure relate to cellular ATP production: Mitochondrion, Cristae, Matrix, ATP.`,
        },
        mitochondrion: {
          id: `learningBlock.mitochondrionStructureAndAtpProduction.mitochondrion`,
          defaultMessage: `Mitochondrion`,
        },
        cristae: {
          id: `learningBlock.mitochondrionStructureAndAtpProduction.cristae`,
          defaultMessage: `Cristae`,
        },
        matrix: {
          id: `learningBlock.mitochondrionStructureAndAtpProduction.matrix`,
          defaultMessage: `Matrix`,
        },
        atp: {
          id: `learningBlock.mitochondrionStructureAndAtpProduction.atp`,
          defaultMessage: `ATP`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-f10cb8a5b9aa.js.map
