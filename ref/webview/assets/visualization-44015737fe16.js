import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-aa25796c05cc.js";
import { n as l, t as u } from "./type-99041db0e99c.js";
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
            `basal-body-cilium-anchoring-v1-942e066ccfdf.json`,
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
            id: `learningBlock.basalBodyCiliumAnchoring.ariaLabel`,
            defaultMessage: `Explain how a basal body anchors a motile cilium at the plasma membrane and how its nine microtubule triplets continue into the cilium's nine outer doublets.`,
          }),
          mode: `static`,
          textReplacements: {
            cilium: t.formatMessage({
              id: `learningBlock.basalBodyCiliumAnchoring.cilium`,
              defaultMessage: `Cilium`,
            }),
            membrane: t.formatMessage({
              id: `learningBlock.basalBodyCiliumAnchoring.membrane`,
              defaultMessage: `Membrane`,
            }),
            basalBody: t.formatMessage({
              id: `learningBlock.basalBodyCiliumAnchoring.basalBody`,
              defaultMessage: `Basal body`,
            }),
            axoneme: t.formatMessage({
              id: `learningBlock.basalBodyCiliumAnchoring.axoneme`,
              defaultMessage: `9 + 2`,
            }),
            triplets: t.formatMessage({
              id: `learningBlock.basalBodyCiliumAnchoring.triplets`,
              defaultMessage: `9 triplets`,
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
//# sourceMappingURL=visualization-44015737fe16.js.map
