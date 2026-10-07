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
import { n as s, t as c } from "./type-74ea7c8761d9.js";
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
            `endocytosis-vesicle-uptake-v1-1dfeb42334d5.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        outside: {
          id: `learningBlock.endocytosisVesicleUptake.label.outside`,
          defaultMessage: `Outside`,
        },
        endocytosis: {
          id: `learningBlock.endocytosisVesicleUptake.label.endocytosis`,
          defaultMessage: `Endocytosis`,
        },
        inside: {
          id: `learningBlock.endocytosisVesicleUptake.label.inside`,
          defaultMessage: `Inside`,
        },
        ariaLabel: {
          id: `learningBlock.endocytosisVesicleUptake.ariaLabel`,
          defaultMessage: `Extracellular cargo remains identifiable as the plasma membrane bends inward around it and pinches off a closed membrane-bound vesicle. The enclosed cargo ends inside the cytoplasm, demonstrating endocytosis rather than diffusion.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            outside: t.formatMessage(d.outside),
            endocytosis: t.formatMessage(d.endocytosis),
            inside: t.formatMessage(d.inside),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-352f50154001.js.map
