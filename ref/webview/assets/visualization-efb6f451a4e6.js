import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-c840ad7d526d.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `animal-embryonic-development-stage-sequence-v1-ec6f14e3b8c6.json`,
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
            id: `learningBlock.animalEmbryonicDevelopmentStageSequence.ariaLabel`,
            defaultMessage: `Embryonic development stage sequence: After fertilization, the one-cell zygote undergoes cleavage to form a multicellular blastula. Gastrulation reorganizes cells into ectoderm, mesoderm, and endoderm, and later neurulation folds specialized ectoderm into a neural tube; these are ordered states of one developing embryo, not separate offspring.`,
          }),
          mode: `static`,
          textReplacements: {
            zygote: t.formatMessage({
              id: `learningBlock.animalEmbryonicDevelopmentStageSequence.zygote`,
              defaultMessage: `Zygote`,
            }),
            blastula: t.formatMessage({
              id: `learningBlock.animalEmbryonicDevelopmentStageSequence.blastula`,
              defaultMessage: `Blastula`,
            }),
            gastrula: t.formatMessage({
              id: `learningBlock.animalEmbryonicDevelopmentStageSequence.gastrula`,
              defaultMessage: `Gastrula`,
            }),
            neurula: t.formatMessage({
              id: `learningBlock.animalEmbryonicDevelopmentStageSequence.neurula`,
              defaultMessage: `Neurula`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AnimalEmbryonicDevelopmentStageSequenceVisualization };
//# sourceMappingURL=visualization-efb6f451a4e6.js.map
