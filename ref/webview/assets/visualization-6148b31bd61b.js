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
import { n as s, t as c } from "./type-ac1b1b4528e3.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `evolution-molecular-sequence-similarity-v1-3bd619e0b0e3.json`,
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
        aria: {
          id: `learningBlock.evolutionMolecularSequenceSimilarity.aria`,
          defaultMessage: `Why do fewer aligned DNA differences indicate closer relatedness?`,
        },
        ancestorLabel: {
          id: `learningBlock.evolutionMolecularSequenceSimilarity.ancestorLabel`,
          defaultMessage: `Ancestor`,
        },
        closeLabel: {
          id: `learningBlock.evolutionMolecularSequenceSimilarity.closeLabel`,
          defaultMessage: `A · 1`,
        },
        distantLabel: {
          id: `learningBlock.evolutionMolecularSequenceSimilarity.distantLabel`,
          defaultMessage: `B · 3`,
        },
        takeaway: {
          id: `learningBlock.evolutionMolecularSequenceSimilarity.takeaway`,
          defaultMessage: `Fewer changes = closer`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          textReplacements: {
            ancestorLabel: t.formatMessage(f.ancestorLabel),
            closeLabel: t.formatMessage(f.closeLabel),
            distantLabel: t.formatMessage(f.distantLabel),
            takeaway: t.formatMessage(f.takeaway),
          },
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as EvolutionMolecularSequenceSimilarityVisualization };
//# sourceMappingURL=visualization-6148b31bd61b.js.map
