import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-44959a606b0f.js";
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
            `cell-receptor-location-comparison-v1-9381fb1426ed.json`,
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
            id: `learningBlock.cellReceptorLocationComparison.ariaLabel`,
            defaultMessage: `A water-soluble signal stays outside and binds a surface receptor, while a lipid-soluble signal crosses the membrane to bind an intracellular receptor.`,
          }),
          mode: `static`,
          textReplacements: {
            outside: t.formatMessage({
              id: `learningBlock.cellReceptorLocationComparison.label.outside`,
              defaultMessage: `Outside`,
            }),
            inside: t.formatMessage({
              id: `learningBlock.cellReceptorLocationComparison.label.inside`,
              defaultMessage: `Inside`,
            }),
            surface: t.formatMessage({
              id: `learningBlock.cellReceptorLocationComparison.label.surface`,
              defaultMessage: `Surface`,
            }),
            internal: t.formatMessage({
              id: `learningBlock.cellReceptorLocationComparison.label.internal`,
              defaultMessage: `Internal`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as CellReceptorLocationComparisonVisualization };
//# sourceMappingURL=visualization-5a5d8047e3be.js.map
