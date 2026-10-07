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
import { n as u, t as d } from "./type-c97aefcc55e3.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `eutrophication-decomposition-oxygen-depletion-v1-facdb50e125c.json`,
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
          id: `learningBlock.eutrophicationDecompositionOxygenDepletion.aria`,
          defaultMessage: `Fertilizer runoff fuels an algal bloom; dead algae sink, aquatic bacteria consume dissolved oxygen during decomposition, and low oxygen then stresses the fish.`,
        },
        decomposition: {
          id: `learningBlock.eutrophicationDecompositionOxygenDepletion.decomposition`,
          defaultMessage: `Decay`,
        },
        oxygen: {
          id: `learningBlock.eutrophicationDecompositionOxygenDepletion.oxygen`,
          defaultMessage: `Oxygen`,
        },
        nutrients: {
          id: `learningBlock.eutrophicationDecompositionOxygenDepletion.nutrients`,
          defaultMessage: `Nutrients`,
        },
        hypoxia: {
          id: `learningBlock.eutrophicationDecompositionOxygenDepletion.hypoxia`,
          defaultMessage: `Hypoxia`,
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
            decomposition: t.formatMessage(h.decomposition),
            nutrients: t.formatMessage(h.nutrients),
            oxygen: t.formatMessage(h.oxygen),
            hypoxia: t.formatMessage(h.hypoxia),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EutrophicationDecompositionOxygenDepletionVisualization };
//# sourceMappingURL=visualization-35343946cfe0.js.map
