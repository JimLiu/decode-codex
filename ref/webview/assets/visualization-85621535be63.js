import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-1cf35a26845a.js";
function c({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.nephronAnatomyCortexMedulla.aria`,
      defaultMessage: `Where are the major nephron segments located within the kidney?`,
    }),
    i = {
      cortex: t.formatMessage({
        id: `learningBlock.nephronAnatomyCortexMedulla.cortex`,
        defaultMessage: `Cortex`,
      }),
      medulla: t.formatMessage({
        id: `learningBlock.nephronAnatomyCortexMedulla.medulla`,
        defaultMessage: `Medulla`,
      }),
      glomerulus: t.formatMessage({
        id: `learningBlock.nephronAnatomyCortexMedulla.glomerulus`,
        defaultMessage: `Glomerulus`,
      }),
      proximal: t.formatMessage({
        id: `learningBlock.nephronAnatomyCortexMedulla.proximal`,
        defaultMessage: `PCT`,
      }),
      distal: t.formatMessage({
        id: `learningBlock.nephronAnatomyCortexMedulla.distal`,
        defaultMessage: `DCT`,
      }),
      loop: t.formatMessage({
        id: `learningBlock.nephronAnatomyCortexMedulla.loop`,
        defaultMessage: `Loop`,
      }),
      collecting: t.formatMessage({
        id: `learningBlock.nephronAnatomyCortexMedulla.collecting`,
        defaultMessage: `Duct`,
      }),
    };
  return (0, l.jsx)(a, {
    animationUrl: u,
    ariaLabel: r,
    mode: `static`,
    textReplacements: i,
    thumbnailAssetKey: o.thumbnailAssetKey,
    presentationMode: e,
  });
}
var l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (l = r()),
      (u = new URL(
        `` +
          new URL(
            `nephron-anatomy-cortex-medulla-v1-564ae0ef86b8.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href));
  }))();
}
d();
export { c as NephronAnatomyCortexMedullaVisualization };
//# sourceMappingURL=visualization-85621535be63.js.map
