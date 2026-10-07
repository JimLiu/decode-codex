import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, r as o, t as s } from "./asset-urls-618233c75fdc.js";
import {
  n as c,
  t as l,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as u, t as d } from "./type-56d6af94495e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `gibberellin-stem-internode-elongation-v1-880fb455c63d.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(l, {
    animationUrl: f,
    assetsPath: o,
    imageAssetUrls: a,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `static`,
    textReplacements: {
      baseline: t.formatMessage(g.baseline),
      ga: t.formatMessage(g.ga),
      internodes: t.formatMessage(g.internodes),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      c(),
      d(),
      p(),
      (h = i()),
      (g = t({
        ariaLabel: {
          id: `learningBlock.plantHormones.gibberellinStemInternodeElongation.ariaLabel`,
          defaultMessage: `Why does a gibberellin-treated plant have a taller stem without more leaves?`,
        },
        baseline: {
          id: `learningBlock.plantHormones.gibberellinStemInternodeElongation.baseline`,
          defaultMessage: `Baseline`,
        },
        ga: {
          id: `learningBlock.plantHormones.gibberellinStemInternodeElongation.ga`,
          defaultMessage: `GA`,
        },
        internodes: {
          id: `learningBlock.plantHormones.gibberellinStemInternodeElongation.internodes`,
          defaultMessage: `Internodes`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-a45c8b63de76.js.map
