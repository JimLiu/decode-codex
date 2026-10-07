import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b74085468ad7.js";
import { n as l, t as u } from "./type-9286f48637e3.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `pcr-primer-directed-extension-v1-4b9c3e5e94ea.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            template: t.formatMessage({
              id: `learningBlock.pcrPrimerDirectedExtension.label.template`,
              defaultMessage: `Template DNA`,
            }),
            primers: t.formatMessage({
              id: `learningBlock.pcrPrimerDirectedExtension.label.primers`,
              defaultMessage: `Primers`,
            }),
            direction: `5′→3′`,
            target: t.formatMessage({
              id: `learningBlock.pcrPrimerDirectedExtension.label.target`,
              defaultMessage: `Target`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pcrPrimerDirectedExtension.aria`,
            defaultMessage: `Two separated DNA template strands receive inward-facing primers; two recognizable DNA polymerases extend opposite complementary product strands 5′ to 3′ across the same bounded target.`,
          }),
          mode: `animated`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-b8952eb3d84c.js.map
