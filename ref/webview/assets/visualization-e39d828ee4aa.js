import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-89cfdf3518e2.js";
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
            `target-cell-receptor-specificity-v1-18b241de5c6e.json`,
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
            id: `learningBlock.targetCellReceptorSpecificity.ariaLabel`,
            defaultMessage: `One signal passes a receptor-free bystander and binds a matching receptor on another cell; only the receptor-bearing target responds.`,
          }),
          mode: `animated`,
          textReplacements: {
            sender: t.formatMessage({
              id: `learningBlock.targetCellReceptorSpecificity.label.sender`,
              defaultMessage: `Sender`,
            }),
            noReceptor: t.formatMessage({
              id: `learningBlock.targetCellReceptorSpecificity.label.noReceptor`,
              defaultMessage: `No receptor`,
            }),
            target: t.formatMessage({
              id: `learningBlock.targetCellReceptorSpecificity.label.target`,
              defaultMessage: `Responds`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as TargetCellReceptorSpecificityVisualization };
//# sourceMappingURL=visualization-e39d828ee4aa.js.map
