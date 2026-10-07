import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-c128a7643419.js";
function c({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.corticalVersusJuxtamedullaryNephron.aria`,
      defaultMessage: `Why do long-loop nephrons conserve more water than short-loop nephrons?`,
    }),
    i = {
      cortex: t.formatMessage({
        id: `learningBlock.corticalVersusJuxtamedullaryNephron.cortex`,
        defaultMessage: `Cortex`,
      }),
      medulla: t.formatMessage({
        id: `learningBlock.corticalVersusJuxtamedullaryNephron.medulla`,
        defaultMessage: `Medulla`,
      }),
      shortLoop: t.formatMessage({
        id: `learningBlock.corticalVersusJuxtamedullaryNephron.shortLoop`,
        defaultMessage: `Short loop`,
      }),
      longLoop: t.formatMessage({
        id: `learningBlock.corticalVersusJuxtamedullaryNephron.longLoop`,
        defaultMessage: `Long loop`,
      }),
      lessSaved: t.formatMessage({
        id: `learningBlock.corticalVersusJuxtamedullaryNephron.lessSaved`,
        defaultMessage: `Less saved`,
      }),
      moreSaved: t.formatMessage({
        id: `learningBlock.corticalVersusJuxtamedullaryNephron.moreSaved`,
        defaultMessage: `More saved`,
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
            `cortical-versus-juxtamedullary-nephron-v1-99c4d5b00d58.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href));
  }))();
}
d();
export { c as CorticalVersusJuxtamedullaryNephronVisualization };
//# sourceMappingURL=visualization-8391105f3cd9.js.map
