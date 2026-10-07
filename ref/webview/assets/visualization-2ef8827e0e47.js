import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-15d314d9a413.js";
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
            `nucleic-acid-polymerization-v1-38de941d2083.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            growth: t.formatMessage({
              id: `learningBlock.nucleicAcidPolymerization.growth`,
              defaultMessage: `5′ → 3′ growth`,
            }),
            fivePrime: t.formatMessage({
              id: `learningBlock.nucleicAcidPolymerization.fivePrime`,
              defaultMessage: `5′`,
            }),
            initialThreePrime: t.formatMessage({
              id: `learningBlock.nucleicAcidPolymerization.initialThreePrime`,
              defaultMessage: `3′ end`,
            }),
            finalThreePrime: t.formatMessage({
              id: `learningBlock.nucleicAcidPolymerization.finalThreePrime`,
              defaultMessage: `3′ end`,
            }),
            incoming: t.formatMessage({
              id: `learningBlock.nucleicAcidPolymerization.incoming`,
              defaultMessage: `New nucleotide`,
            }),
            existingA: t.formatMessage({
              id: `learningBlock.nucleicAcidPolymerization.existingA`,
              defaultMessage: `A`,
            }),
            existingG: t.formatMessage({
              id: `learningBlock.nucleicAcidPolymerization.existingG`,
              defaultMessage: `G`,
            }),
            incomingC: t.formatMessage({
              id: `learningBlock.nucleicAcidPolymerization.incomingC`,
              defaultMessage: `C`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.nucleicAcidPolymerization.aria`,
            defaultMessage: `A new nucleotide joins the free 3-prime end of an existing strand, extending the strand in the 5-prime-to-3-prime direction and creating a new 3-prime end.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-2ef8827e0e47.js.map
