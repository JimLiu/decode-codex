import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-45f2294a8894.js";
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
            `cilia-versus-microvilli-v1-026678e19bbc.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.ciliaVersusMicrovilli.ariaLabel`,
            defaultMessage: `Distinguish motile microtubule-based cilia that move material from shorter actin-supported microvilli that increase absorptive surface area.`,
          }),
          mode: `static`,
          textReplacements: {
            cilia: t.formatMessage({
              id: `learningBlock.ciliaVersusMicrovilli.cilia`,
              defaultMessage: `Cilia`,
            }),
            microvilli: t.formatMessage({
              id: `learningBlock.ciliaVersusMicrovilli.microvilli`,
              defaultMessage: `Microvilli`,
            }),
            movement: t.formatMessage({
              id: `learningBlock.ciliaVersusMicrovilli.movement`,
              defaultMessage: `Movement`,
            }),
            absorption: t.formatMessage({
              id: `learningBlock.ciliaVersusMicrovilli.absorption`,
              defaultMessage: `Absorption`,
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
//# sourceMappingURL=visualization-bdff366aa171.js.map
