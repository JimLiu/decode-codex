import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-7bfc4ad9b598.js";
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
          new URL(
            `population-genetics-gene-flow-migration-v1-1093b28bfcc2.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsGeneFlowMigration.ariaLabel`,
            defaultMessage: `One unchanged diploid AA migrant carries two A alleles from an existing source population into an existing recipient population; source A frequency falls from two thirds to one half while recipient A frequency rises from one third to one half.`,
          }),
          i = {
            source: t.formatMessage({
              id: `learningBlock.populationGeneticsGeneFlowMigration.source`,
              defaultMessage: `Source`,
            }),
            recipient: t.formatMessage({
              id: `learningBlock.populationGeneticsGeneFlowMigration.recipient`,
              defaultMessage: `Recipient`,
            }),
            beforeFrequency: t.formatMessage({
              id: `learningBlock.populationGeneticsGeneFlowMigration.beforeFrequency`,
              defaultMessage: `p = .33`,
            }),
            afterFrequency: t.formatMessage({
              id: `learningBlock.populationGeneticsGeneFlowMigration.afterFrequency`,
              defaultMessage: `p = .50`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-183651df9f0f.js.map
