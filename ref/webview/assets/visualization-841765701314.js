import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-417542ada9fc.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `mendelian-gamete-formation-v1-81c51cad0f8f.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n().formatMessage({
          id: `learningBlock.mendelianGameteFormation.ariaLabel`,
          defaultMessage: `Gamete formation comparison: PP produces only P gametes, Pp produces one-half P and one-half p gametes, and pp produces only p gametes.`,
        });
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t,
          mode: `static`,
          textReplacements: {
            parentPP: `PP`,
            parentPp: `Pp`,
            parentpp: `pp`,
            gametePP: `P`,
            gametePpUpper: `P`,
            gametePpLower: `p`,
            gametepp: `p`,
            chancePP: `100%`,
            chancePpUpper: `1/2`,
            chancePpLower: `1/2`,
            chancepp: `100%`,
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-841765701314.js.map
