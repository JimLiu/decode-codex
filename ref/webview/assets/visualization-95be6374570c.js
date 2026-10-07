import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-49cb1621f5ba.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `rna-world-information-and-catalysis-v1-f0a38508641a.json`,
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
          r = t.formatMessage({
            id: `learningBlock.originOfLife.rnaWorldInformationAndCatalysis.aria`,
            defaultMessage: `RNA-world hypothesis: a single RNA strand stores an ordered nucleotide sequence and folds into a potentially catalytic region; observed ribozyme activity supports plausibility but does not prove Earth's first replicator.`,
          });
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: r,
          mode: `static`,
          textReplacements: {
            information: t.formatMessage({
              id: `learningBlock.originOfLife.rnaWorldInformationAndCatalysis.information`,
              defaultMessage: `Information`,
            }),
            catalysis: t.formatMessage({
              id: `learningBlock.originOfLife.rnaWorldInformationAndCatalysis.catalysis`,
              defaultMessage: `Catalysis`,
            }),
            hypothesis: t.formatMessage({
              id: `learningBlock.originOfLife.rnaWorldInformationAndCatalysis.hypothesis`,
              defaultMessage: `RNA hypothesis`,
            }),
            baseA: `A`,
            baseU: `U`,
            baseG: `G`,
            baseC: `C`,
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-95be6374570c.js.map
