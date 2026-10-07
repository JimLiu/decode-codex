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
import { n as s, t as c } from "./type-7439b956bf95.js";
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
            `photosynthesis-light-carbon-dioxide-limitation-v1-a03a6be2f7b1.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        light: {
          id: `learningBlock.photosynthesisLightCarbonDioxideLimitation.label.light`,
          defaultMessage: `Light`,
        },
        rate: {
          id: `learningBlock.photosynthesisLightCarbonDioxideLimitation.label.rate`,
          defaultMessage: `Rate`,
        },
        lowCarbon: {
          id: `learningBlock.photosynthesisLightCarbonDioxideLimitation.label.lowCarbon`,
          defaultMessage: `Low CO₂`,
        },
        highCarbon: {
          id: `learningBlock.photosynthesisLightCarbonDioxideLimitation.label.highCarbon`,
          defaultMessage: `High CO₂`,
        },
        ariaLabel: {
          id: `learningBlock.photosynthesisLightCarbonDioxideLimitation.ariaLabel`,
          defaultMessage: `On shared light-intensity and photosynthesis-rate axes, both curves rise at low light, but limited carbon dioxide produces a lower saturation plateau than abundant carbon dioxide, showing that more light cannot overcome carbon limitation.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            light: t.formatMessage(d.light),
            rate: t.formatMessage(d.rate),
            lowCarbon: t.formatMessage(d.lowCarbon),
            highCarbon: t.formatMessage(d.highCarbon),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-255a35125f2c.js.map
