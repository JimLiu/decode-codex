import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-f47a75a6fa96.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(`population-genetics-v1-3a5cf8121891.json`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGenetics.ariaLabel`,
            defaultMessage: `A diploid population contains equal frequencies of A and a alleles; genetic drift, gene flow, natural selection, and mutation represent distinct mechanisms capable of changing the population gene pool.`,
          }),
          i = {
            genePool: t.formatMessage({
              id: `learningBlock.populationGenetics.genePool`,
              defaultMessage: `Gene pool`,
            }),
            geneFlow: t.formatMessage({
              id: `learningBlock.populationGenetics.geneFlow`,
              defaultMessage: `Gene flow`,
            }),
            selection: t.formatMessage({
              id: `learningBlock.populationGenetics.selection`,
              defaultMessage: `Selection`,
            }),
            drift: t.formatMessage({
              id: `learningBlock.populationGenetics.drift`,
              defaultMessage: `Drift`,
            }),
            mutation: t.formatMessage({
              id: `learningBlock.populationGenetics.mutation`,
              defaultMessage: `Mutation`,
            }),
            frequencies: t.formatMessage({
              id: `learningBlock.populationGenetics.frequencies`,
              defaultMessage: `p = .50, q = .50`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-f8f6a33c6a81.js.map
