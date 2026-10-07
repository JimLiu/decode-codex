import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-73bc95687614.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-objective-eyepiece-total-magnification-v1-33ceac2a62e4.json`,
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
            eyepiece: t.formatMessage({
              id: `learningBlock.microscopyObjectiveEyepieceTotalMagnification.eyepiece`,
              defaultMessage: `10× eyepiece`,
            }),
            objective: t.formatMessage({
              id: `learningBlock.microscopyObjectiveEyepieceTotalMagnification.objective`,
              defaultMessage: `40× objective`,
            }),
            total: t.formatMessage({
              id: `learningBlock.microscopyObjectiveEyepieceTotalMagnification.total`,
              defaultMessage: `400× total`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyObjectiveEyepieceTotalMagnification.ariaLabel`,
            defaultMessage: `A recognizable compound microscope uses its 10× eyepiece and 40× objective to view the same cell specimen at 400× total magnification.`,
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
//# sourceMappingURL=visualization-76d256106b2d.js.map
