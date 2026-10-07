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
import { n as u, t as d } from "./type-d16e0a53fad2.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-body-axes-and-cephalization-v1-86ef4670daed.json`,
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
          id: `learningBlock.animalBodyAxesAndCephalization.aria`,
          defaultMessage: `How do body axes and a sensory head orient a bilateral animal: identify anterior, posterior, dorsal, and ventral axes together with the concentration of sensory structures at the anterior end.`,
        },
        anterior: {
          id: `learningBlock.animalBodyAxesAndCephalization.anterior`,
          defaultMessage: `Anterior`,
        },
        posterior: {
          id: `learningBlock.animalBodyAxesAndCephalization.posterior`,
          defaultMessage: `Posterior`,
        },
        dorsal: {
          id: `learningBlock.animalBodyAxesAndCephalization.dorsal`,
          defaultMessage: `Dorsal`,
        },
        ventral: {
          id: `learningBlock.animalBodyAxesAndCephalization.ventral`,
          defaultMessage: `Ventral`,
        },
        sensoryHead: {
          id: `learningBlock.animalBodyAxesAndCephalization.sensoryHead`,
          defaultMessage: `Sensory head`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            anterior: t.formatMessage(h.anterior),
            posterior: t.formatMessage(h.posterior),
            dorsal: t.formatMessage(h.dorsal),
            ventral: t.formatMessage(h.ventral),
            sensoryHead: t.formatMessage(h.sensoryHead),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalBodyAxesAndCephalizationVisualization };
//# sourceMappingURL=visualization-8c062e586037.js.map
