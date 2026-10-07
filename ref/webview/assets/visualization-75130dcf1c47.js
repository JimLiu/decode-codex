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
import { n as s, t as c } from "./type-9127482d87d3.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`linked-gene-inheritance-v1-61b39a19f210.json`, import.meta.url)
        .href;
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
        linked: {
          id: `learningBlock.linkedGeneInheritance.linked`,
          defaultMessage: `Linked loci`,
        },
        parental: {
          id: `learningBlock.linkedGeneInheritance.parental`,
          defaultMessage: `Parental`,
        },
        recombinant: {
          id: `learningBlock.linkedGeneInheritance.recombinant`,
          defaultMessage: `Recombinant`,
        },
        aria: {
          id: `learningBlock.linkedGeneInheritance.aria`,
          defaultMessage: `Two nearby loci on homologous chromosomes carry parental AB and ab combinations, which are more common than the reciprocal recombinant Ab and aB combinations.`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            linked: t.formatMessage(f.linked),
            maternalChromosome: `A     B`,
            paternalChromosome: `a     b`,
            parental: t.formatMessage(f.parental),
            recombinant: t.formatMessage(f.recombinant),
            parentalOne: `AB`,
            parentalTwo: `ab`,
            recombinantOne: `Ab`,
            recombinantTwo: `aB`,
          },
        });
      }));
  }))();
}
m();
export { p as LinkedGeneInheritanceVisualization };
//# sourceMappingURL=visualization-75130dcf1c47.js.map
