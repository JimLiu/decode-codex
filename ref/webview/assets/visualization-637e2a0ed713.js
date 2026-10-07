import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-4e19347528d4.js";
import { n as c, t as l } from "./type-5cc25cdcb23a.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `desmosome-cell-anchoring-v1-1b2290a8e132.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.desmosomeCellAnchoring.ariaLabel`,
            defaultMessage: `A desmosome links two animal cells through cadherins and intermediate filaments; outward tension pulls both cells while their mechanical attachment remains intact.`,
          }),
          mode: `animated`,
          textReplacements: {
            desmosome: t.formatMessage({
              id: `learningBlock.desmosomeCellAnchoring.label.desmosome`,
              defaultMessage: `Desmosome`,
            }),
            filaments: t.formatMessage({
              id: `learningBlock.desmosomeCellAnchoring.label.filaments`,
              defaultMessage: `Filaments`,
            }),
            hold: t.formatMessage({
              id: `learningBlock.desmosomeCellAnchoring.label.hold`,
              defaultMessage: `Hold`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-637e2a0ed713.js.map
