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
import { n as s, t as c } from "./type-fb4a17bf09e8.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `animal-connective-tissue-cells-fibers-matrix-v1-d73ba9928136.json`,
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
        ariaLabel: {
          id: `learningBlock.animalConnectiveTissueCellsFibersMatrix.ariaLabel`,
          defaultMessage: `Connective tissue contains relatively separated cells embedded in an extracellular matrix made of protein fibers and ground substance.`,
        },
        fibroblast: {
          id: `learningBlock.animalConnectiveTissueCellsFibersMatrix.label.fibroblast`,
          defaultMessage: `Fibroblast`,
        },
        collagen: {
          id: `learningBlock.animalConnectiveTissueCellsFibersMatrix.label.collagen`,
          defaultMessage: `Collagen`,
        },
        elastic: {
          id: `learningBlock.animalConnectiveTissueCellsFibersMatrix.label.elastic`,
          defaultMessage: `Elastic fiber`,
        },
        matrix: {
          id: `learningBlock.animalConnectiveTissueCellsFibersMatrix.label.matrix`,
          defaultMessage: `Ground substance`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            fibroblast: t.formatMessage(f.fibroblast),
            collagen: t.formatMessage(f.collagen),
            elastic: t.formatMessage(f.elastic),
            matrix: t.formatMessage(f.matrix),
          },
        });
      }));
  }))();
}
m();
export { p as AnimalConnectiveTissueCellsFibersMatrixVisualization };
//# sourceMappingURL=visualization-2ebca3baab0f.js.map
