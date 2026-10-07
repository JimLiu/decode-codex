import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-8d32179b3852.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `amino-acid-side-chain-properties-v1-691364ace2c0.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.aminoAcidSideChainProperties.ariaLabel`,
            defaultMessage: `Amino-acid side chains fall into three AP Biology categories: nonpolar, polar, and charged; the charged category includes acidic negative and basic positive examples with the same shared backbone.`,
          }),
          i = {
            nonpolar: t.formatMessage({
              id: `learningBlock.aminoAcidSideChainProperties.label.nonpolar`,
              defaultMessage: `Nonpolar`,
            }),
            polar: t.formatMessage({
              id: `learningBlock.aminoAcidSideChainProperties.label.polar`,
              defaultMessage: `Polar`,
            }),
            charged: t.formatMessage({
              id: `learningBlock.aminoAcidSideChainProperties.label.charged`,
              defaultMessage: `Charged`,
            }),
            acidic: t.formatMessage({
              id: `learningBlock.aminoAcidSideChainProperties.label.acidic`,
              defaultMessage: `Acidic −`,
            }),
            basic: t.formatMessage({
              id: `learningBlock.aminoAcidSideChainProperties.label.basic`,
              defaultMessage: `Basic +`,
            }),
            sameBackbone: t.formatMessage({
              id: `learningBlock.aminoAcidSideChainProperties.label.sameBackbone`,
              defaultMessage: `Same amino-acid backbone`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as AminoAcidSideChainPropertiesVisualization };
//# sourceMappingURL=visualization-39754d4785cf.js.map
