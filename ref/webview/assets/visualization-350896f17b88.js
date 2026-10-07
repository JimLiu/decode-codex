import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-e353c31b65d6.js";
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
          new URL(`cell-communication-v1-31516227867d.json`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellCommunication.ariaLabel`,
            defaultMessage: `Three cell-communication routes compare touching cells, a nearby local target, and a distant target reached through the bloodstream.`,
          }),
          mode: `static`,
          textReplacements: {
            contact: t.formatMessage({
              id: `learningBlock.cellCommunication.label.contact`,
              defaultMessage: `Contact`,
            }),
            local: t.formatMessage({
              id: `learningBlock.cellCommunication.label.local`,
              defaultMessage: `Local`,
            }),
            distant: t.formatMessage({
              id: `learningBlock.cellCommunication.label.distant`,
              defaultMessage: `Distant`,
            }),
            blood: t.formatMessage({
              id: `learningBlock.cellCommunication.label.blood`,
              defaultMessage: `Blood`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as CellCommunicationVisualization };
//# sourceMappingURL=visualization-350896f17b88.js.map
