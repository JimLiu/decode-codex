import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-cbb13a39903e.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-gastrulation-germ-layer-formation-v1-9d4f9a23de20.json`,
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
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.animalGastrulationGermLayerFormation.ariaLabel`,
            defaultMessage: `Gastrulation and three germ layers: During gastrulation cells of an early embryo move inward and reorganize to establish the outer ectoderm, middle mesoderm, and inner endoderm, creating the layered foundation for later tissues and organs.`,
          }),
          mode: `animated`,
          textReplacements: {
            blastula: t.formatMessage({
              id: `learningBlock.animalGastrulationGermLayerFormation.blastula`,
              defaultMessage: `Blastula`,
            }),
            gastrulation: t.formatMessage({
              id: `learningBlock.animalGastrulationGermLayerFormation.gastrulation`,
              defaultMessage: `Invagination`,
            }),
            ectoderm: t.formatMessage({
              id: `learningBlock.animalGastrulationGermLayerFormation.ectoderm`,
              defaultMessage: `Ectoderm`,
            }),
            mesoderm: t.formatMessage({
              id: `learningBlock.animalGastrulationGermLayerFormation.mesoderm`,
              defaultMessage: `Mesoderm`,
            }),
            endoderm: t.formatMessage({
              id: `learningBlock.animalGastrulationGermLayerFormation.endoderm`,
              defaultMessage: `Endoderm`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AnimalGastrulationGermLayerFormationVisualization };
//# sourceMappingURL=visualization-624b570b1938.js.map
