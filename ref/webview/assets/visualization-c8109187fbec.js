import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-d76cf63ba314.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-objective-power-field-of-view-v1-b78f20f5ea02.json`,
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
            lowObjective: t.formatMessage({
              id: `learningBlock.microscopyObjectivePowerFieldOfView.lowObjective`,
              defaultMessage: `4× objective`,
            }),
            highObjective: t.formatMessage({
              id: `learningBlock.microscopyObjectivePowerFieldOfView.highObjective`,
              defaultMessage: `40× objective`,
            }),
            wideField: t.formatMessage({
              id: `learningBlock.microscopyObjectivePowerFieldOfView.wideField`,
              defaultMessage: `1000 μm field`,
            }),
            narrowField: t.formatMessage({
              id: `learningBlock.microscopyObjectivePowerFieldOfView.narrowField`,
              defaultMessage: `100 μm field`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyObjectivePowerFieldOfView.ariaLabel`,
            defaultMessage: `The same recognizable cell stays centered as a microscope changes from a 4× objective and 1000 μm field to a 40× objective and 100 μm field.`,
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
//# sourceMappingURL=visualization-c8109187fbec.js.map
