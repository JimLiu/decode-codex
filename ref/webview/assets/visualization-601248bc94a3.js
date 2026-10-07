import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-14ad585f6688.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `microscopy-magnification-versus-resolving-power-v1-1f1b32afb8d6.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            same: t.formatMessage({
              id: `learningBlock.microscopyMagnificationVersusResolvingPower.same`,
              defaultMessage: `Same magnification`,
            }),
            blurred: t.formatMessage({
              id: `learningBlock.microscopyMagnificationVersusResolvingPower.blurred`,
              defaultMessage: `Blurred`,
            }),
            resolved: t.formatMessage({
              id: `learningBlock.microscopyMagnificationVersusResolvingPower.resolved`,
              defaultMessage: `Resolved`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyMagnificationVersusResolvingPower.ariaLabel`,
            defaultMessage: `Why does enlarging a blurred feature fail to reveal two separate structures?`,
          });
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: i,
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-601248bc94a3.js.map
