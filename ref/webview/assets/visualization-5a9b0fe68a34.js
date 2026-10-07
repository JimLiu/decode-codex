import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-851682e94321.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-lymphatic-fluid-return-and-immunity-v1-f5576a772ea5.json`,
        import.meta.url,
      ).href;
  }))();
}
function f({ presentationMode: e }) {
  let t = n();
  return (0, p.jsx)(a, {
    animationUrl: u,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalLymphaticFluidReturnAndImmunity.aria`,
      defaultMessage: `Lymphatic fluid-return animation: fluid leaves a blood capillary for body tissue, enters a blind-ended one-way lymph vessel, passes a white blood cell inside a lymph node, and returns through a lymphatic duct into systemic venous blood.`,
    }),
    mode: `animated`,
    textReplacements: {
      tissue: t.formatMessage({
        id: `learningBlock.animalLymphaticFluidReturnAndImmunity.label.tissue`,
        defaultMessage: `Tissue`,
      }),
      lymphNode: t.formatMessage({
        id: `learningBlock.animalLymphaticFluidReturnAndImmunity.label.lymphNode`,
        defaultMessage: `Lymph node`,
      }),
      vein: t.formatMessage({
        id: `learningBlock.animalLymphaticFluidReturnAndImmunity.label.vein`,
        defaultMessage: `Vein`,
      }),
    },
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var p;
function m() {
  return (m = e(() => {
    (s(), t(), i(), l(), d(), (p = r()));
  }))();
}
m();
export { f as AnimalLymphaticFluidReturnAndImmunityVisualization };
//# sourceMappingURL=visualization-5a9b0fe68a34.js.map
