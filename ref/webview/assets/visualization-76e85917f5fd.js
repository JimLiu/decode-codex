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
import { r as s, t as c } from "./asset-urls-51f9c62405d9.js";
import { n as l, t as u } from "./type-70f88dbb98e8.js";
import { t as d } from "./asset-urls-c4d632059b62.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `fossil-age-bracketing-with-volcanic-ash-v1-d34c2de3e50b.json`,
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
    thumbnailAssetKey: l.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      youngerAsh: t.formatMessage(g.youngerAsh),
      fossil: t.formatMessage(g.fossil),
      olderAsh: t.formatMessage(g.olderAsh),
      range: t.formatMessage(g.range),
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      u(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.evolutionaryTime.fossilAgeBracketingWithVolcanicAsh.aria`,
          defaultMessage: `How do two dated ash layers constrain the age of a fossil between them?`,
        },
        youngerAsh: {
          id: `learningBlock.evolutionaryTime.fossilAgeBracketingWithVolcanicAsh.youngerAsh`,
          defaultMessage: `110 Ma ash`,
        },
        fossil: {
          id: `learningBlock.evolutionaryTime.fossilAgeBracketingWithVolcanicAsh.fossil`,
          defaultMessage: `Fossil`,
        },
        olderAsh: {
          id: `learningBlock.evolutionaryTime.fossilAgeBracketingWithVolcanicAsh.olderAsh`,
          defaultMessage: `120 Ma ash`,
        },
        range: {
          id: `learningBlock.evolutionaryTime.fossilAgeBracketingWithVolcanicAsh.range`,
          defaultMessage: `110–120 Ma`,
        },
      })));
  }))();
}
_();
export { m as FossilAgeBracketingWithVolcanicAshVisualization };
//# sourceMappingURL=visualization-76e85917f5fd.js.map
