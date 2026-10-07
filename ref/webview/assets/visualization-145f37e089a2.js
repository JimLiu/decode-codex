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
import { n as u, t as d } from "./type-c0c1b64d21f0.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`cell-cycle-and-regulation-v1-b5694b06f285.json`, import.meta.url)
        .href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: { g1: `G1`, s: `S`, g2: `G2`, m: `M`, g0: `G0` },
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
          id: `learningBlock.cellCycleAndRegulation.aria`,
          defaultMessage: `Eukaryotic cell-cycle overview: G1 growth, S-phase DNA replication, G2 preparation, and M-phase division repeat in order; G0 branches from G1, and checkpoints protect entry into S phase, mitosis, and chromosome separation.`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-145f37e089a2.js.map
