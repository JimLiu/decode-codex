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
import { n as s, t as c } from "./type-51ad246c8d12.js";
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
            `facilitated-diffusion-carrier-v1-a0896c0c59ab.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        glucose: {
          id: `learningBlock.facilitatedDiffusionCarrier.label.glucose`,
          defaultMessage: `Glucose`,
        },
        carrier: {
          id: `learningBlock.facilitatedDiffusionCarrier.label.carrier`,
          defaultMessage: `Carrier`,
        },
        downhill: {
          id: `learningBlock.facilitatedDiffusionCarrier.label.downhill`,
          defaultMessage: `Down gradient`,
        },
        ariaLabel: {
          id: `learningBlock.facilitatedDiffusionCarrier.ariaLabel`,
          defaultMessage: `A glucose-like polar solute binds an outside-facing membrane carrier. The carrier changes conformation and releases the same solute on the lower-concentration inside, demonstrating facilitated diffusion without ATP.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            glucose: t.formatMessage(d.glucose),
            carrier: t.formatMessage(d.carrier),
            downhill: t.formatMessage(d.downhill),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-7518ef59cca4.js.map
