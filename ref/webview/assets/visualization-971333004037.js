import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-559d658f1bc7.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(`nucleic-acids-v1-8b93a50fb11c.json`, import.meta.url).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            dna: t.formatMessage({
              id: `learningBlock.nucleicAcids.dna`,
              defaultMessage: `DNA`,
            }),
            rna: t.formatMessage({
              id: `learningBlock.nucleicAcids.rna`,
              defaultMessage: `RNA`,
            }),
            dnaA: t.formatMessage({
              id: `learningBlock.nucleicAcids.dnaA`,
              defaultMessage: `A`,
            }),
            dnaT: t.formatMessage({
              id: `learningBlock.nucleicAcids.dnaT`,
              defaultMessage: `T`,
            }),
            dnaG: t.formatMessage({
              id: `learningBlock.nucleicAcids.dnaG`,
              defaultMessage: `G`,
            }),
            dnaC: t.formatMessage({
              id: `learningBlock.nucleicAcids.dnaC`,
              defaultMessage: `C`,
            }),
            rnaA: t.formatMessage({
              id: `learningBlock.nucleicAcids.rnaA`,
              defaultMessage: `A`,
            }),
            rnaU: t.formatMessage({
              id: `learningBlock.nucleicAcids.rnaU`,
              defaultMessage: `U`,
            }),
            rnaG: t.formatMessage({
              id: `learningBlock.nucleicAcids.rnaG`,
              defaultMessage: `G`,
            }),
            rnaC: t.formatMessage({
              id: `learningBlock.nucleicAcids.rnaC`,
              defaultMessage: `C`,
            }),
            paired: t.formatMessage({
              id: `learningBlock.nucleicAcids.paired`,
              defaultMessage: `Two strands`,
            }),
            single: t.formatMessage({
              id: `learningBlock.nucleicAcids.single`,
              defaultMessage: `One strand`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.nucleicAcids.aria`,
            defaultMessage: `DNA has two complementary strands with A-T and G-C base pairs, while RNA is usually one strand and uses U instead of T.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-971333004037.js.map
