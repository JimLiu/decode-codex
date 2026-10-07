import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-ef6869971804.js";
import { n as u, t as d } from "./type-762e2335d307.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-hinge-versus-ball-and-socket-v1-44e2407db2d1.json`,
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
      (h = t({
        shoulder: {
          id: `learningBlock.musculoskeletalHingeVersusBallAndSocket.shoulder`,
          defaultMessage: `Shoulder`,
        },
        knee: {
          id: `learningBlock.musculoskeletalHingeVersusBallAndSocket.knee`,
          defaultMessage: `Knee`,
        },
        directions: {
          id: `learningBlock.musculoskeletalHingeVersusBallAndSocket.directions`,
          defaultMessage: `More directions`,
        },
        aria: {
          id: `learningBlock.musculoskeletalHingeVersusBallAndSocket.aria`,
          defaultMessage: `A simplified hinge joint primarily permits flexion and extension within one plane, whereas a ball-and-socket joint permits motion in multiple planes and rotation. The knee is a modified hinge with limited additional motion, not a perfectly single-axis mechanical hinge.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            shoulder: t.formatMessage(h.shoulder),
            knee: t.formatMessage(h.knee),
            directions: t.formatMessage(h.directions),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as MusculoskeletalHingeVersusBallAndSocketVisualization };
//# sourceMappingURL=visualization-3ab87cdbcfda.js.map
