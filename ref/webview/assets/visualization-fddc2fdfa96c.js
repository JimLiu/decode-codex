import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-aa7e4e9c7882.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-image-size-actual-size-magnification-v1-c4af06d541bd.json`,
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
            actual: t.formatMessage({
              id: `learningBlock.microscopyImageSizeActualSizeMagnification.actual`,
              defaultMessage: `20 μm`,
            }),
            magnified: t.formatMessage({
              id: `learningBlock.microscopyImageSizeActualSizeMagnification.magnified`,
              defaultMessage: `400×`,
            }),
            image: t.formatMessage({
              id: `learningBlock.microscopyImageSizeActualSizeMagnification.image`,
              defaultMessage: `8 mm image`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyImageSizeActualSizeMagnification.ariaLabel`,
            defaultMessage: `How does an 8-millimeter image at 400 times magnification represent a 20-micrometer specimen?`,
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
//# sourceMappingURL=visualization-fddc2fdfa96c.js.map
