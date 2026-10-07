import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-2403f89fd437.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-inverted-image-stage-movement-v1-da77546678c4.json`,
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
            slide: t.formatMessage({
              id: `learningBlock.microscopyInvertedImageStageMovement.slide`,
              defaultMessage: `Slide →`,
            }),
            image: t.formatMessage({
              id: `learningBlock.microscopyInvertedImageStageMovement.image`,
              defaultMessage: `Image ←`,
            }),
            inverted: t.formatMessage({
              id: `learningBlock.microscopyInvertedImageStageMovement.inverted`,
              defaultMessage: `Inverted image`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyInvertedImageStageMovement.ariaLabel`,
            defaultMessage: `Why does moving a microscope slide to the right make its inverted image move left?`,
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
//# sourceMappingURL=visualization-f052c039f948.js.map
