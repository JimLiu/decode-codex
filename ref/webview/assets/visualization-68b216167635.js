import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-afc926098422.js";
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
            `interferon-antiviral-signaling-between-cells-v1-6f1823db25fa.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.interferonAntiviralSignalingBetweenCells.ariaLabel`,
            defaultMessage: `How does an infected cell warn nearby cells with antiviral interferon? Explain how antiviral interferon released by an infected cell induces protective gene expression in neighboring cells instead of directly destroying extracellular viruses.`,
          }),
          mode: `animated`,
          textReplacements: {
            infected: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.interferonAntiviralSignalingBetweenCells.label.infected`,
              defaultMessage: `Infected`,
            }),
            interferon: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.interferonAntiviralSignalingBetweenCells.label.interferon`,
              defaultMessage: `Interferon`,
            }),
            protected: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.interferonAntiviralSignalingBetweenCells.label.protected`,
              defaultMessage: `Protected`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as InterferonAntiviralSignalingBetweenCellsVisualization };
//# sourceMappingURL=visualization-68b216167635.js.map
