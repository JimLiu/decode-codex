import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-fff586ba396e.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-staining-specimen-contrast-v1-ebef17b2e79a.json`,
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
            unstained: t.formatMessage({
              id: `learningBlock.microscopyStainingSpecimenContrast.unstained`,
              defaultMessage: `Unstained`,
            }),
            stained: t.formatMessage({
              id: `learningBlock.microscopyStainingSpecimenContrast.stained`,
              defaultMessage: `Stained`,
            }),
            nucleus: t.formatMessage({
              id: `learningBlock.microscopyStainingSpecimenContrast.nucleus`,
              defaultMessage: `Nucleus`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyStainingSpecimenContrast.ariaLabel`,
            defaultMessage: `How can staining reveal a cell nucleus without changing specimen size or magnification?`,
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
//# sourceMappingURL=visualization-e8f6914ed6bd.js.map
