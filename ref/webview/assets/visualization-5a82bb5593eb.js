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
import { n as s, r as c, t as l } from "./asset-urls-8d78b68a1514.js";
import { n as u, t as d } from "./type-3d6c55d30edf.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      l(),
      a(),
      d(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `photosynthesis-light-reaction-electron-transport-v1-e714ee66d1bf.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.photosynthesisLightReactionElectronTransport.ariaLabel`,
          defaultMessage: `Inside a chloroplast, water and NADP plus establish the starting reactants; one water-derived electron travels through photosystem two, the electron-transport chain, and photosystem one while a proton enters the thylakoid lumen, and NADP plus becomes stromal NADPH.`,
        },
      })),
      (h = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            photosystemTwo: `PSII`,
            electronTransport: `ETC`,
            photosystemOne: `PSI`,
            water: `H₂O`,
            nadp: `NADP⁺`,
            nadph: `NADPH`,
          },
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-5a82bb5593eb.js.map
