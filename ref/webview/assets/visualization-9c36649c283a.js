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
import { n as u, t as d } from "./type-22c63a9cd888.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`bacterial-binary-fission-v1-72d00fb5718b.json`, import.meta.url)
        .href;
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
        copy: t({
          id: `learningBlock.bacterialBinaryFission.label.copy`,
          defaultMessage: `Copy DNA`,
        }),
        separate: t({
          id: `learningBlock.bacterialBinaryFission.label.separate`,
          defaultMessage: `Separate`,
        }),
        divide: t({
          id: `learningBlock.bacterialBinaryFission.label.divide`,
          defaultMessage: `Divide`,
        }),
        aria: t({
          id: `learningBlock.bacterialBinaryFission.aria`,
          defaultMessage: `One stable bacterial host first contains a single blue chromosome, then two copies separate before a central vector septum and two intact daughter hosts appear.`,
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
            copy: t.formatMessage(h.copy),
            separate: t.formatMessage(h.separate),
            divide: t.formatMessage(h.divide),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialBinaryFissionVisualization };
//# sourceMappingURL=visualization-9c36649c283a.js.map
