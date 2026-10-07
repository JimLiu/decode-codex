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
import { n as s, t as c } from "./type-e21ff116a578.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`linked-gene-recombination-v1-e4f2ddea86ae.json`, import.meta.url)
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
        parental: {
          id: `learningBlock.linkedGeneRecombination.parental`,
          defaultMessage: `Parental`,
        },
        crossover: {
          id: `learningBlock.linkedGeneRecombination.crossover`,
          defaultMessage: `Crossover`,
        },
        recombinant: {
          id: `learningBlock.linkedGeneRecombination.recombinant`,
          defaultMessage: `Recombinant`,
        },
        aria: {
          id: `learningBlock.linkedGeneRecombination.aria`,
          defaultMessage: `Four aligned homologous chromatids undergo one reciprocal crossover between the two non-sister middle chromatids, leaving two unchanged parental products and two recombinant products.`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            parental: t.formatMessage(f.parental),
            crossover: t.formatMessage(f.crossover),
            recombinant: t.formatMessage(f.recombinant),
            first: `AB`,
            second: `Ab`,
            third: `aB`,
            fourth: `ab`,
          },
        });
      }));
  }))();
}
m();
export { p as LinkedGeneRecombinationVisualization };
//# sourceMappingURL=visualization-8da95c06bb89.js.map
