import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-aa25796c05cc.js";
import { n as l, t as u } from "./type-22e1b8e54a6d.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `primary-versus-motile-cilia-v1-1f6b18fb8466.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n();
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.primaryVersusMotileCilia.ariaLabel`,
            defaultMessage: `Distinguish a typical nonmotile 9+0 primary sensory cilium from 9+2 motile cilia by their axonemal structure, dynein arms, abundance, and cellular function.`,
          }),
          mode: `static`,
          textReplacements: {
            primary: t.formatMessage({
              id: `learningBlock.primaryVersusMotileCilia.primary`,
              defaultMessage: `Primary · 9 + 0`,
            }),
            motile: t.formatMessage({
              id: `learningBlock.primaryVersusMotileCilia.motile`,
              defaultMessage: `Motile · 9 + 2`,
            }),
            sensing: t.formatMessage({
              id: `learningBlock.primaryVersusMotileCilia.sensing`,
              defaultMessage: `Sensing`,
            }),
            transport: t.formatMessage({
              id: `learningBlock.primaryVersusMotileCilia.transport`,
              defaultMessage: `Fluid flow`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-4d92e4ea650b.js.map
