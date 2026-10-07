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
import { n as u, t as d } from "./type-3ea07158b348.js";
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
            `photosynthesis-matter-energy-inputs-outputs-v1-9d9249298549.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        light: {
          id: `learningBlock.photosynthesisMatterEnergyInputsOutputs.label.light`,
          defaultMessage: `Light`,
        },
        ariaLabel: {
          id: `learningBlock.photosynthesisMatterEnergyInputsOutputs.ariaLabel`,
          defaultMessage: `A leaf receives light as energy and carbon dioxide plus water as matter; oxygen exits from water splitting, and a G3P carbohydrate product contains carbon fixed from carbon dioxide.`,
        },
      })),
      (h = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            light: t.formatMessage(m.light),
            carbonDioxide: `CO₂`,
            water: `H₂O`,
            oxygen: `O₂`,
            sugar: `G3P`,
          },
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-32644263f15f.js.map
