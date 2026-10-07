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
import { n as u, t as d } from "./type-ac9239514bc7.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `spindle-assembly-checkpoint-attachment-v1-ceda0f6d35d1.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      missing: t.formatMessage(g.missing),
      attach: t.formatMessage(g.attach),
      separate: t.formatMessage(g.separate),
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
          id: `learningBlock.spindleAssemblyCheckpointAttachment.aria`,
          defaultMessage: `Spindle-assembly checkpoint: one duplicated chromosome initially lacks attachment to the opposite spindle pole and cannot separate; after both poles attach, the checkpoint opens and matching sister chromatids move apart.`,
        },
        missing: {
          id: `learningBlock.spindleAssemblyCheckpointAttachment.missing`,
          defaultMessage: `Missing attachment`,
        },
        attach: {
          id: `learningBlock.spindleAssemblyCheckpointAttachment.attach`,
          defaultMessage: `Attach both poles`,
        },
        separate: {
          id: `learningBlock.spindleAssemblyCheckpointAttachment.separate`,
          defaultMessage: `Separate safely`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-24eba0ccde5f.js.map
