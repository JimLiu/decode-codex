import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-d4306cc9f2f8.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-focus-depth-of-field-v1-fe76793bbd32.json`,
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
            focus: t.formatMessage({
              id: `learningBlock.microscopyFocusDepthOfField.focus`,
              defaultMessage: `Focus plane`,
            }),
            near: t.formatMessage({
              id: `learningBlock.microscopyFocusDepthOfField.near`,
              defaultMessage: `Near`,
            }),
            far: t.formatMessage({
              id: `learningBlock.microscopyFocusDepthOfField.far`,
              defaultMessage: `Far`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyFocusDepthOfField.ariaLabel`,
            defaultMessage: `Why do structures at different specimen depths become sharp at different focus settings?`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-faea0ec9dcdf.js.map
