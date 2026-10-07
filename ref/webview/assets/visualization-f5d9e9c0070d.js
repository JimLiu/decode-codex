import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-1286b1e030b2.js";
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
            `cell-surface-receptor-recognition-v1-c6e6155cb483.json`,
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
            id: `learningBlock.cellSurfaceReceptorRecognition.ariaLabel`,
            defaultMessage: `A water-soluble extracellular signal binds a cell-surface receptor without entering the cell, and the receptor-bearing target responds.`,
          }),
          mode: `animated`,
          textReplacements: {
            outside: t.formatMessage({
              id: `learningBlock.cellSurfaceReceptorRecognition.label.outside`,
              defaultMessage: `Outside`,
            }),
            inside: t.formatMessage({
              id: `learningBlock.cellSurfaceReceptorRecognition.label.inside`,
              defaultMessage: `Inside`,
            }),
            receptor: t.formatMessage({
              id: `learningBlock.cellSurfaceReceptorRecognition.label.receptor`,
              defaultMessage: `Surface receptor`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as CellSurfaceReceptorRecognitionVisualization };
//# sourceMappingURL=visualization-f5d9e9c0070d.js.map
