import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-982dd19b2dc9.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `antigen-specific-clonal-selection-and-expansion-v1-a5e42b23f787.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pathogensAndImmuneDefense.antigenSpecificClonalSelectionAndExpansion.ariaLabel`,
            defaultMessage: `How does one antigen select and expand its matching lymphocyte clone? Explain why only an antigen-matched lymphocyte undergoes clonal expansion and differentiates into effector and memory descendants with the same specificity.`,
          }),
          mode: `animated`,
          textReplacements: {
            selection: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antigenSpecificClonalSelectionAndExpansion.label.selection`,
              defaultMessage: `Selection`,
            }),
            expansion: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antigenSpecificClonalSelectionAndExpansion.label.expansion`,
              defaultMessage: `Expansion`,
            }),
            plasma: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antigenSpecificClonalSelectionAndExpansion.label.plasma`,
              defaultMessage: `Plasma`,
            }),
            memory: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antigenSpecificClonalSelectionAndExpansion.label.memory`,
              defaultMessage: `Memory`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as AntigenSpecificClonalSelectionAndExpansionVisualization };
//# sourceMappingURL=visualization-9670a1b305fd.js.map
