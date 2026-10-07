import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-9c49bb26ad34.js";
import { n as l, t as u } from "./type-5c33e30ce081.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `cell-theory-microscope-field-of-view-v1-1e6d547e2027.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      i(),
      u(),
      o(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            fieldOfView: t.formatMessage({
              id: `learningBlock.cellTheoryMicroscopeFieldOfView.fieldOfView`,
              defaultMessage: `Field of view`,
            }),
            fieldDiameter: t.formatMessage({
              id: `learningBlock.cellTheoryMicroscopeFieldOfView.fieldDiameter`,
              defaultMessage: `320 µm`,
            }),
            cellEstimate: t.formatMessage({
              id: `learningBlock.cellTheoryMicroscopeFieldOfView.cellEstimate`,
              defaultMessage: `320 ÷ 4 = 80 µm`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTheoryMicroscopeFieldOfView.aria`,
            defaultMessage: `A compound light microscope reveals four similar cells spanning a 320-micrometer field diameter, so each cell is about 80 micrometers wide.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-2996120f671c.js.map
