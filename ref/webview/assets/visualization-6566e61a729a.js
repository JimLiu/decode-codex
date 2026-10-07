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
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-36f42c0631b0.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-protostome-versus-deuterostome-development-v1-75189cc07f01.json`,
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
          id: `learningBlock.animalProtostomeVersusDeuterostomeDevelopment.aria`,
          defaultMessage: `What does the original blastopore become in each bilaterian lineage: trace the original embryonic blastopore to a mouth in a protostome and to an anus in a deuterostome.`,
        },
        blastopore: {
          id: `learningBlock.animalProtostomeVersusDeuterostomeDevelopment.blastopore`,
          defaultMessage: `Blastopore`,
        },
        mouth: {
          id: `learningBlock.animalProtostomeVersusDeuterostomeDevelopment.mouth`,
          defaultMessage: `Mouth`,
        },
        anus: {
          id: `learningBlock.animalProtostomeVersusDeuterostomeDevelopment.anus`,
          defaultMessage: `Anus`,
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
            blastopore: t.formatMessage(h.blastopore),
            mouth: t.formatMessage(h.mouth),
            anus: t.formatMessage(h.anus),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalProtostomeVersusDeuterostomeDevelopmentVisualization };
//# sourceMappingURL=visualization-6566e61a729a.js.map
