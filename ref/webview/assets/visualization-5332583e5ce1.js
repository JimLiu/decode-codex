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
import { n as s, t as c } from "./type-c73b720d8ff4.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `peroxisome-detoxification-v1-a80ea71d189b.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        aria: {
          id: `learningBlock.peroxisomeDetoxification.aria`,
          defaultMessage: `Peroxisome detoxification: hydrogen peroxide enters a membrane-bounded peroxisome, catalase breaks it down inside, and water plus oxygen leave as products while the cytosol remains outside.`,
        },
        cytosol: {
          id: `learningBlock.peroxisomeDetoxification.cytosol`,
          defaultMessage: `Cytosol`,
        },
        peroxisome: {
          id: `learningBlock.peroxisomeDetoxification.peroxisome`,
          defaultMessage: `Peroxisome`,
        },
        catalase: {
          id: `learningBlock.peroxisomeDetoxification.catalase`,
          defaultMessage: `Catalase`,
        },
      })),
      (f = ({ presentationMode: e }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            cytosol: t.formatMessage(d.cytosol),
            peroxisome: t.formatMessage(d.peroxisome),
            catalase: t.formatMessage(d.catalase),
            peroxide: `H₂O₂`,
            products: `H₂O + O₂`,
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-5332583e5ce1.js.map
