import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-51b65abd2af6.js";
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
            `cytoskeletal-filament-comparison-v1-56fd0a9e1ae0.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cytoskeletalFilamentComparison.ariaLabel`,
            defaultMessage: `Distinguish actin filaments, intermediate filaments, and microtubules by their approximate diameters, construction, and characteristic cellular roles.`,
          }),
          mode: `static`,
          textReplacements: {
            actin: t.formatMessage({
              id: `learningBlock.cytoskeletalFilamentComparison.actin`,
              defaultMessage: `Actin · 7 nm`,
            }),
            intermediate: t.formatMessage({
              id: `learningBlock.cytoskeletalFilamentComparison.intermediate`,
              defaultMessage: `Intermediate · 10 nm`,
            }),
            microtubules: t.formatMessage({
              id: `learningBlock.cytoskeletalFilamentComparison.microtubules`,
              defaultMessage: `Microtubule · 25 nm`,
            }),
            movement: t.formatMessage({
              id: `learningBlock.cytoskeletalFilamentComparison.movement`,
              defaultMessage: `Movement`,
            }),
            tension: t.formatMessage({
              id: `learningBlock.cytoskeletalFilamentComparison.tension`,
              defaultMessage: `Tension`,
            }),
            transport: t.formatMessage({
              id: `learningBlock.cytoskeletalFilamentComparison.transport`,
              defaultMessage: `Transport`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-a8b7113eb086.js.map
