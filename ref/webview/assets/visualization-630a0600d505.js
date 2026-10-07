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
import { n as s, r as c, t as l } from "./asset-urls-a7dfdc097335.js";
import { n as u, t as d } from "./type-8a0ed2c5e436.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `checkpoint-failure-uncontrolled-proliferation-v1-f8ab8df32c4a.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      damage: t.formatMessage(g.damage),
      bypass: t.formatMessage(g.bypass),
      division: t.formatMessage(g.division),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.checkpointFailureUncontrolledProliferation.aria`,
          defaultMessage: `Checkpoint failure and proliferation: one cell with damaged DNA bypasses a broken protective checkpoint, produces two daughters carrying the same DNA lesion, and continues dividing into four damaged descendants; such failures can contribute to uncontrolled cancer-cell growth.`,
        },
        damage: {
          id: `learningBlock.checkpointFailureUncontrolledProliferation.damage`,
          defaultMessage: `DNA damage`,
        },
        bypass: {
          id: `learningBlock.checkpointFailureUncontrolledProliferation.bypass`,
          defaultMessage: `Checkpoint fails`,
        },
        division: {
          id: `learningBlock.checkpointFailureUncontrolledProliferation.division`,
          defaultMessage: `Repeated division`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-630a0600d505.js.map
