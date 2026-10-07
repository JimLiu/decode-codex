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
import { n as s, t as c } from "./type-bf0deb61b361.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `fermentation-nad-regeneration-v1-da3157504a98.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learningBlock.fermentationNadRegeneration.aria`,
          defaultMessage: `Fermentation after glycolysis: glycolysis produces net two ATP and NADH; pyruvate can form lactate or ethanol plus carbon dioxide, and both routes oxidize NADH back to NAD plus so glycolysis can continue without fermentation adding ATP.`,
        },
        glycolysis: {
          id: `learningBlock.fermentationNadRegeneration.glycolysis`,
          defaultMessage: `Glycolysis`,
        },
        pyruvate: {
          id: `learningBlock.fermentationNadRegeneration.pyruvate`,
          defaultMessage: `Pyruvate`,
        },
        lactate: {
          id: `learningBlock.fermentationNadRegeneration.lactate`,
          defaultMessage: `Lactate`,
        },
        ethanol: {
          id: `learningBlock.fermentationNadRegeneration.ethanol`,
          defaultMessage: `Ethanol`,
        },
        alternative: {
          id: `learningBlock.fermentationNadRegeneration.alternative`,
          defaultMessage: `or`,
        },
        netAtp: {
          id: `learningBlock.fermentationNadRegeneration.netAtp`,
          defaultMessage: `net 2 ATP`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            glycolysis: t.formatMessage(f.glycolysis),
            pyruvate: t.formatMessage(f.pyruvate),
            lactate: t.formatMessage(f.lactate),
            ethanol: t.formatMessage(f.ethanol),
            alternative: t.formatMessage(f.alternative),
            carbonDioxide: `+ CO₂`,
            nadh: `NADH`,
            nadPlus: `NAD⁺`,
            netAtp: t.formatMessage(f.netAtp),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
m();
export { p as FermentationNadRegenerationVisualization };
//# sourceMappingURL=visualization-21c89b4abf29.js.map
