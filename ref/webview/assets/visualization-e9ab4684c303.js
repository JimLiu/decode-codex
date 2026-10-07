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
import { n as u, t as d } from "./type-3eac81719681.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-virus-latency-and-reactivation-v1-a19a48fa5c94.json`,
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
        latent: t({
          id: `learningBlock.animalVirusLatencyAndReactivation.label.latent`,
          defaultMessage: `Latent DNA`,
        }),
        reactivation: t({
          id: `learningBlock.animalVirusLatencyAndReactivation.label.reactivation`,
          defaultMessage: `Reactivation`,
        }),
        progeny: t({
          id: `learningBlock.animalVirusLatencyAndReactivation.label.progeny`,
          defaultMessage: `New viruses`,
        }),
        aria: t({
          id: `learningBlock.animalVirusLatencyAndReactivation.aria`,
          defaultMessage: `An inactive animal-virus DNA genome persists separately from the chromosome inside a nucleated host cell; after reactivation, the same cell produces new viral particles.`,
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
            latent: t.formatMessage(h.latent),
            reactivation: t.formatMessage(h.reactivation),
            progeny: t.formatMessage(h.progeny),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalVirusLatencyAndReactivationVisualization, g as default };
//# sourceMappingURL=visualization-e9ab4684c303.js.map
