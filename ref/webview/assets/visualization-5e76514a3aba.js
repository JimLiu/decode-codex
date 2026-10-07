import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-fafc0d2c2667.js";
import { n as c, t as l } from "./type-d6e90727b239.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-eusocial-colony-division-of-labor-v1-530fa9a9b979.json`,
        import.meta.url,
      ).href;
  }))();
}
var f, p;
function m() {
  return (m = e(() => {
    (s(),
      t(),
      i(),
      l(),
      d(),
      (f = r()),
      (p = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = {
            queen: t.formatMessage({
              id: `learningBlock.animalEusocialColonyDivisionOfLabor.label.queen`,
              defaultMessage: `Queen`,
            }),
            workers: t.formatMessage({
              id: `learningBlock.animalEusocialColonyDivisionOfLabor.label.workers`,
              defaultMessage: `Workers`,
            }),
            brood: t.formatMessage({
              id: `learningBlock.animalEusocialColonyDivisionOfLabor.label.brood`,
              defaultMessage: `Brood`,
            }),
            guard: t.formatMessage({
              id: `learningBlock.animalEusocialColonyDivisionOfLabor.label.guard`,
              defaultMessage: `Guard`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.animalEusocialColonyDivisionOfLabor.ariaLabel`,
            defaultMessage: `Eusocial colony division of labor: Identify complementary reproductive, brood-care, foraging, and defense roles within a socially organized honeybee colony.`,
          });
        return (0, f.jsx)(a, {
          animationUrl: u,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-5e76514a3aba.js.map
