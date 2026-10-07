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
import { n as s, r as c, t as l } from "./asset-urls-1d42b581ac8f.js";
import { n as u, t as d } from "./type-22451dfcee89.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `pyruvate-oxidation-carbon-transfer-v1-39637cb61c2e.json`,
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
          id: `learningBlock.pyruvateOxidationCarbonTransfer.aria`,
          defaultMessage: `Pyruvate oxidation in the mitochondrial matrix: two three-carbon pyruvate each release one carbon dioxide and become a two-carbon acetyl-CoA; together they produce two acetyl-CoA, two carbon dioxide, and two NADH, with no direct ATP.`,
        },
        pyruvate: {
          id: `learningBlock.pyruvateOxidationCarbonTransfer.pyruvate`,
          defaultMessage: `2 pyruvate (3C)`,
        },
        acetyl: {
          id: `learningBlock.pyruvateOxidationCarbonTransfer.acetyl`,
          defaultMessage: `2 acetyl-CoA (2C)`,
        },
        matrix: {
          id: `learningBlock.pyruvateOxidationCarbonTransfer.matrix`,
          defaultMessage: `Matrix`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            pyruvate: t.formatMessage(h.pyruvate),
            acetyl: t.formatMessage(h.acetyl),
            matrix: t.formatMessage(h.matrix),
            carbonDioxide: `2 CO₂`,
            nadh: `2 NADH`,
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
_();
export { g as PyruvateOxidationCarbonTransferVisualization };
//# sourceMappingURL=visualization-9ae81d28a4e8.js.map
