import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-909470642d06.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacteriophage-lysogeny-and-prophage-inheritance-v1-d24bfe16c9bc.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        integrate: t({
          id: `learningBlock.bacteriophageLysogenyAndProphageInheritance.label.integrate`,
          defaultMessage: `Integrate`,
        }),
        divide: t({
          id: `learningBlock.bacteriophageLysogenyAndProphageInheritance.label.divide`,
          defaultMessage: `Divide`,
        }),
        prophage: t({
          id: `learningBlock.bacteriophageLysogenyAndProphageInheritance.label.prophage`,
          defaultMessage: `Prophage`,
        }),
        aria: t({
          id: `learningBlock.bacteriophageLysogenyAndProphageInheritance.aria`,
          defaultMessage: `Coral viral DNA joins one blue bacterial chromosome, then the host divides into two intact daughter bacteria that each retain the same coral integrated chromosome segment.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            integrate: t.formatMessage(h.integrate),
            divide: t.formatMessage(h.divide),
            prophage: t.formatMessage(h.prophage),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacteriophageLysogenyAndProphageInheritanceVisualization };
//# sourceMappingURL=visualization-a8423e16a548.js.map
