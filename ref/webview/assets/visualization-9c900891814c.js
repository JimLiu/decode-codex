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
import { n as u, t as d } from "./type-f77a214b3acf.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-hydrostatic-exoskeleton-endoskeleton-v1-97c595c51982.json`,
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
          id: `learningBlock.animalHydrostaticExoskeletonEndoskeleton.aria`,
          defaultMessage: `How do internal fluid, an external cuticle, and internal bones support animals: compare pressure-supported annelid movement, an external arthropod cuticle, and an internal chordate skeleton.`,
        },
        fluid: {
          id: `learningBlock.animalHydrostaticExoskeletonEndoskeleton.fluid`,
          defaultMessage: `Fluid`,
        },
        external: {
          id: `learningBlock.animalHydrostaticExoskeletonEndoskeleton.external`,
          defaultMessage: `External`,
        },
        internal: {
          id: `learningBlock.animalHydrostaticExoskeletonEndoskeleton.internal`,
          defaultMessage: `Internal`,
        },
        pressure: {
          id: `learningBlock.animalHydrostaticExoskeletonEndoskeleton.pressure`,
          defaultMessage: `Pressure`,
        },
        cuticle: {
          id: `learningBlock.animalHydrostaticExoskeletonEndoskeleton.cuticle`,
          defaultMessage: `Cuticle`,
        },
        bones: {
          id: `learningBlock.animalHydrostaticExoskeletonEndoskeleton.bones`,
          defaultMessage: `Bones`,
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
            fluid: t.formatMessage(h.fluid),
            external: t.formatMessage(h.external),
            internal: t.formatMessage(h.internal),
            pressure: t.formatMessage(h.pressure),
            cuticle: t.formatMessage(h.cuticle),
            bones: t.formatMessage(h.bones),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalHydrostaticExoskeletonEndoskeletonVisualization };
//# sourceMappingURL=visualization-9c900891814c.js.map
