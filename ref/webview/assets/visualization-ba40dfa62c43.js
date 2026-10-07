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
import { i as s, r as c, t as l } from "./asset-urls-f817e54fe1cb.js";
import { n as u, t as d } from "./type-e2cd7c8e14b2.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      c(),
      a(),
      d(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `compartment-microenvironments-v1-81333dfd3933.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        aria: {
          id: `learningBlock.compartmentMicroenvironments.aria`,
          defaultMessage: `Acidic lysosome at pH 5 contains digestive enzymes and remains separated from near-neutral cytosol at pH 7`,
        },
        lysosome: {
          id: `learningBlock.compartmentMicroenvironments.lysosome`,
          defaultMessage: `Lysosome`,
        },
        cytosol: {
          id: `learningBlock.compartmentMicroenvironments.cytosol`,
          defaultMessage: `Cytosol`,
        },
        acidicPh: {
          id: `learningBlock.compartmentMicroenvironments.acidicPh`,
          defaultMessage: `pH 5`,
        },
        neutralPh: {
          id: `learningBlock.compartmentMicroenvironments.neutralPh`,
          defaultMessage: `pH 7`,
        },
        digestion: {
          id: `learningBlock.compartmentMicroenvironments.digestion`,
          defaultMessage: `Digestion`,
        },
      })),
      (h = ({ presentationMode: e }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: l,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.aria),
          mode: `static`,
          textReplacements: {
            lysosome: t.formatMessage(m.lysosome),
            cytosol: t.formatMessage(m.cytosol),
            acidicPh: t.formatMessage(m.acidicPh),
            neutralPh: t.formatMessage(m.neutralPh),
            digestion: t.formatMessage(m.digestion),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-ba40dfa62c43.js.map
