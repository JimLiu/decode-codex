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
import { n as s, r as c, t as l } from "./asset-urls-8d78b68a1514.js";
import { n as u, t as d } from "./type-b4093a0b5b43.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      l(),
      a(),
      d(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `photosynthesis-light-calvin-stage-coupling-v1-6e096ddb5233.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        lightReactions: {
          id: `learningBlock.photosynthesisLightCalvinStageCoupling.label.lightReactions`,
          defaultMessage: `Light reactions`,
        },
        calvinCycle: {
          id: `learningBlock.photosynthesisLightCalvinStageCoupling.label.calvinCycle`,
          defaultMessage: `Calvin cycle`,
        },
        returnCarriers: {
          id: `learningBlock.photosynthesisLightCalvinStageCoupling.label.returnCarriers`,
          defaultMessage: `ADP + Pi + NADP⁺`,
        },
        ariaLabel: {
          id: `learningBlock.photosynthesisLightCalvinStageCoupling.ariaLabel`,
          defaultMessage: `Inside one chloroplast, thylakoid light reactions send ATP and NADPH to the stromal Calvin cycle, and a distinct return route recycles ADP, phosphate, and NADP plus back to the light reactions.`,
        },
      })),
      (h = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            lightReactions: t.formatMessage(m.lightReactions),
            calvinCycle: t.formatMessage(m.calvinCycle),
            chargedCarriers: `ATP + NADPH`,
            returnCarriers: t.formatMessage(m.returnCarriers),
          },
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-91ad85931389.js.map
