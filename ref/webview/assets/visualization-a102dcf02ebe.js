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
import { n as s, r as c, t as l } from "./asset-urls-5fa07803599d.js";
import { n as u, t as d } from "./type-edb0bb920300.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `vertebrate-lobe-fin-to-tetrapod-limb-homology-v1-bdf611f9b4b0.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: {
      lobeFin: t.formatMessage(g.lobeFin),
      tetrapodLimb: t.formatMessage(g.tetrapodLimb),
      oneToTwo: t.formatMessage(g.oneToTwo),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.vertebrateDiversity.vertebrateLobeFinToTetrapodLimbHomology.aria`,
          defaultMessage: `How does the one-bone then two-bone pattern link lobe fins with tetrapod limbs?`,
        },
        lobeFin: {
          id: `learningBlock.vertebrateDiversity.vertebrateLobeFinToTetrapodLimbHomology.lobeFin`,
          defaultMessage: `Lobe fin`,
        },
        tetrapodLimb: {
          id: `learningBlock.vertebrateDiversity.vertebrateLobeFinToTetrapodLimbHomology.tetrapodLimb`,
          defaultMessage: `Tetrapod limb`,
        },
        oneToTwo: {
          id: `learningBlock.vertebrateDiversity.vertebrateLobeFinToTetrapodLimbHomology.oneToTwo`,
          defaultMessage: `1 bone → 2 bones`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-a102dcf02ebe.js.map
