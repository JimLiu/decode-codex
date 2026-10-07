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
import { n as s, r as c, t as l } from "./asset-urls-1698edce641a.js";
import { n as u, t as d } from "./type-167d63e1a2f5.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `histone-acetylation-chromatin-opening-v1-520e87859735.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      acetyl: t.formatMessage(g.acetyl),
      closed: t.formatMessage(g.closed),
      open: t.formatMessage(g.open),
      mrna: t.formatMessage(g.mrna),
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
          id: `learningBlock.histoneAcetylationChromatinOpening.aria`,
          defaultMessage: `Histone acetylation is associated with more open chromatin, increased promoter accessibility, RNA-polymerase recruitment, and visible mRNA production.`,
        },
        acetyl: {
          id: `learningBlock.histoneAcetylationChromatinOpening.acetyl`,
          defaultMessage: `Acetylation`,
        },
        closed: {
          id: `learningBlock.histoneAcetylationChromatinOpening.closed`,
          defaultMessage: `Closed`,
        },
        open: {
          id: `learningBlock.histoneAcetylationChromatinOpening.open`,
          defaultMessage: `Open`,
        },
        mrna: {
          id: `learningBlock.histoneAcetylationChromatinOpening.mrna`,
          defaultMessage: `mRNA`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9bf192660c31.js.map
