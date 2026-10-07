import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-8996a01b4d7e.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `mendelian-allele-segregation-v1-278234114037.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianAlleleSegregation.ariaLabel`,
            defaultMessage: `Mendel's law of segregation: one Pp parent separates its P and p homologous alleles into different haploid gametes, each with one-half expected probability.`,
          }),
          i = {
            parent: `Pp`,
            leftAllele: `P`,
            rightAllele: `p`,
            leftChance: `1/2`,
            rightChance: `1/2`,
            separate: t.formatMessage({
              id: `learningBlock.mendelianAlleleSegregation.separate`,
              defaultMessage: `Alleles separate`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-ef114252ee29.js.map
