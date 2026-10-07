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
import { n as s, t as c } from "./type-4bad07577538.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `animal-four-tissue-types-structure-and-function-v1-61ef83c85a45.json`,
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
          id: `learningBlock.animalFourTissueTypesStructureAndFunction.ariaLabel`,
          defaultMessage: `Epithelial sheets cover boundaries, connective tissue supports through extracellular matrix, muscle fibers contract, and nervous tissue conveys signals.`,
        },
        epithelial: {
          id: `learningBlock.animalFourTissueTypesStructureAndFunction.label.epithelial`,
          defaultMessage: `Epithelial`,
        },
        connective: {
          id: `learningBlock.animalFourTissueTypesStructureAndFunction.label.connective`,
          defaultMessage: `Connective`,
        },
        muscle: {
          id: `learningBlock.animalFourTissueTypesStructureAndFunction.label.muscle`,
          defaultMessage: `Muscle`,
        },
        nervous: {
          id: `learningBlock.animalFourTissueTypesStructureAndFunction.label.nervous`,
          defaultMessage: `Nervous`,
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
            epithelial: t.formatMessage(f.epithelial),
            connective: t.formatMessage(f.connective),
            muscle: t.formatMessage(f.muscle),
            nervous: t.formatMessage(f.nervous),
          },
        });
      }));
  }))();
}
m();
export { p as AnimalFourTissueTypesStructureAndFunctionVisualization };
//# sourceMappingURL=visualization-bc819d516269.js.map
