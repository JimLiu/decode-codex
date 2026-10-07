import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-d42c0dca9d86.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-phase-contrast-live-cells-v1-a8f65ee7c1f1.json`,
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
      c(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            brightfield: t.formatMessage({
              id: `learningBlock.microscopyPhaseContrastLiveCells.brightfield`,
              defaultMessage: `Brightfield`,
            }),
            phase: t.formatMessage({
              id: `learningBlock.microscopyPhaseContrastLiveCells.phase`,
              defaultMessage: `Phase contrast`,
            }),
            live: t.formatMessage({
              id: `learningBlock.microscopyPhaseContrastLiveCells.live`,
              defaultMessage: `Same live cell`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyPhaseContrastLiveCells.ariaLabel`,
            defaultMessage: `How does phase-contrast microscopy reveal an unstained live cell that is faint in brightfield?`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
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
//# sourceMappingURL=visualization-d90df1f09bc8.js.map
