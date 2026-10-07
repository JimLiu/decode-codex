import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-1c20da86be71.js";
import { n as c, r as l, t as u } from "./asset-urls-14d0ff5b2e0a.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-compound-microscope-anatomy-v1-cee0b9be601d.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      i(),
      s(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            eyepiece: t.formatMessage({
              id: `learningBlock.microscopyCompoundMicroscopeAnatomy.eyepiece`,
              defaultMessage: `Eyepiece`,
            }),
            objective: t.formatMessage({
              id: `learningBlock.microscopyCompoundMicroscopeAnatomy.objective`,
              defaultMessage: `Objective`,
            }),
            slide: t.formatMessage({
              id: `learningBlock.microscopyCompoundMicroscopeAnatomy.slide`,
              defaultMessage: `Slide`,
            }),
            light: t.formatMessage({
              id: `learningBlock.microscopyCompoundMicroscopeAnatomy.light`,
              defaultMessage: `Light`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyCompoundMicroscopeAnatomy.ariaLabel`,
            defaultMessage: `Where are a compound microscope's eyepiece, objective, slide, and illuminator?`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: i,
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-7ba530efdda0.js.map
