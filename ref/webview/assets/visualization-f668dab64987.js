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
import { n as s, t as c } from "./type-772703df0b68.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `lipid-tail-saturation-packing-v1-c7f1df4f8d5c.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        saturated: {
          id: `learningBlock.lipidTailSaturationPacking.label.saturated`,
          defaultMessage: `Saturated`,
        },
        unsaturated: {
          id: `learningBlock.lipidTailSaturationPacking.label.unsaturated`,
          defaultMessage: `Cis-unsaturated`,
        },
        solid: {
          id: `learningBlock.lipidTailSaturationPacking.label.solid`,
          defaultMessage: `Usually solid`,
        },
        liquid: {
          id: `learningBlock.lipidTailSaturationPacking.label.liquid`,
          defaultMessage: `Usually liquid`,
        },
        tightPacking: {
          id: `learningBlock.lipidTailSaturationPacking.label.tightPacking`,
          defaultMessage: `Tight packing`,
        },
        loosePacking: {
          id: `learningBlock.lipidTailSaturationPacking.label.loosePacking`,
          defaultMessage: `Loose chains`,
        },
        ariaLabel: {
          id: `learningBlock.lipidTailSaturationPacking.ariaLabel`,
          defaultMessage: `Straight saturated fatty-acid chains pack tightly and fats rich in them are usually solid at room temperature; cis double bonds kink unsaturated chains, create looser packing, and make fats rich in them usually liquid at room temperature.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r(),
          n = {
            saturated: t.formatMessage(d.saturated),
            unsaturated: t.formatMessage(d.unsaturated),
            solid: t.formatMessage(d.solid),
            liquid: t.formatMessage(d.liquid),
            tightPacking: t.formatMessage(d.tightPacking),
            loosePacking: t.formatMessage(d.loosePacking),
          };
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
p();
export { f as LipidTailSaturationPackingVisualization };
//# sourceMappingURL=visualization-f668dab64987.js.map
