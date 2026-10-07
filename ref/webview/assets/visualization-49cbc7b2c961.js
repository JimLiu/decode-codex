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
import { n as s, r as c, t as l } from "./asset-urls-29c805596712.js";
import { n as u, t as d } from "./type-e80de06881ec.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `invasive-species-competitive-displacement-v1-fa99cb85081a.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.invasiveSpeciesCompetitiveDisplacement.aria`,
          defaultMessage: `How can an invasive competitor reduce a native population?`,
        },
        native: {
          id: `learningBlock.invasiveSpeciesCompetitiveDisplacement.native`,
          defaultMessage: `Native`,
        },
        invasive: {
          id: `learningBlock.invasiveSpeciesCompetitiveDisplacement.invasive`,
          defaultMessage: `Invasive`,
        },
        resources: {
          id: `learningBlock.invasiveSpeciesCompetitiveDisplacement.resources`,
          defaultMessage: `Resources`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            native: t.formatMessage(h.native),
            invasive: t.formatMessage(h.invasive),
            resources: t.formatMessage(h.resources),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as InvasiveSpeciesCompetitiveDisplacementVisualization };
//# sourceMappingURL=visualization-49cbc7b2c961.js.map
