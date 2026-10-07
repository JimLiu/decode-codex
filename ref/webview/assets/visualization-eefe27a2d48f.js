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
import { n as u, t as d } from "./type-bcf4f215a71f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `mitosis-phase-sequence-overview-v1-c89dc148ad0f.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      prophase: t.formatMessage(g.prophase),
      metaphase: t.formatMessage(g.metaphase),
      anaphase: t.formatMessage(g.anaphase),
      telophase: t.formatMessage(g.telophase),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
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
          id: `learningBlock.mitosisPhaseSequenceOverview.aria`,
          defaultMessage: `Mitosis stage comparison: prophase condenses duplicated chromosomes, metaphase aligns them at the cell equator, anaphase separates sister chromatids toward opposite spindle poles, and telophase reforms two nuclei.`,
        },
        prophase: {
          id: `learningBlock.mitosisPhaseSequenceOverview.prophase`,
          defaultMessage: `Prophase`,
        },
        metaphase: {
          id: `learningBlock.mitosisPhaseSequenceOverview.metaphase`,
          defaultMessage: `Metaphase`,
        },
        anaphase: {
          id: `learningBlock.mitosisPhaseSequenceOverview.anaphase`,
          defaultMessage: `Anaphase`,
        },
        telophase: {
          id: `learningBlock.mitosisPhaseSequenceOverview.telophase`,
          defaultMessage: `Telophase`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-eefe27a2d48f.js.map
