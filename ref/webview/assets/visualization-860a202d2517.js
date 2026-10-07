import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-878dfade23e3.js";
import { n as l, t as u } from "./type-28ad22688ec0.js";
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
            `ecosystem-trophic-level-hierarchy-v1-3f58b64af260.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.ecosystemTrophicLevelHierarchy.ariaLabel`,
            defaultMessage: `Four trophic levels rise from a photosynthetic plant producer to a grasshopper primary consumer, frog secondary consumer, and hawk tertiary consumer; each feeding arrow points from the organism eaten to its eater.`,
          }),
          i = {
            tertiary: t.formatMessage({
              id: `learningBlock.ecosystemTrophicLevelHierarchy.tertiary`,
              defaultMessage: `3° consumer`,
            }),
            secondary: t.formatMessage({
              id: `learningBlock.ecosystemTrophicLevelHierarchy.secondary`,
              defaultMessage: `2° consumer`,
            }),
            primary: t.formatMessage({
              id: `learningBlock.ecosystemTrophicLevelHierarchy.primary`,
              defaultMessage: `1° consumer`,
            }),
            producer: t.formatMessage({
              id: `learningBlock.ecosystemTrophicLevelHierarchy.producer`,
              defaultMessage: `Producer`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-860a202d2517.js.map
