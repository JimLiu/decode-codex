import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-6e741851241a.js";
import { n as u, t as d } from "./type-184c3b039621.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `enveloped-virus-membrane-fusion-and-uncoating-v1-94e05b634de2.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        attach: t({
          id: `learningBlock.envelopedVirusMembraneFusionAndUncoating.label.attach`,
          defaultMessage: `Attach`,
        }),
        fusion: t({
          id: `learningBlock.envelopedVirusMembraneFusionAndUncoating.label.fusion`,
          defaultMessage: `Fusion`,
        }),
        genome: t({
          id: `learningBlock.envelopedVirusMembraneFusionAndUncoating.label.genome`,
          defaultMessage: `Genome released`,
        }),
        aria: t({
          id: `learningBlock.envelopedVirusMembraneFusionAndUncoating.aria`,
          defaultMessage: `An intact enveloped virion moves continuously to a compatible receptor at the animal-cell boundary, its envelope fuses with the host membrane, and one trackable viral genome becomes exposed inside.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            attach: t.formatMessage(h.attach),
            fusion: t.formatMessage(h.fusion),
            genome: t.formatMessage(h.genome),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export {
  g as EnvelopedVirusMembraneFusionAndUncoatingVisualization,
  g as default,
};
//# sourceMappingURL=visualization-7f55d07e6204.js.map
