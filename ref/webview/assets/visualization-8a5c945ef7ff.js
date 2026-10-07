import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-70e9046b2d2f.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-flower-reproductive-anatomy-v1-61899e29611b.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            anther: t.formatMessage({
              id: `learningBlock.plantFlowerReproductiveAnatomy.anther`,
              defaultMessage: `Anther`,
            }),
            stigma: t.formatMessage({
              id: `learningBlock.plantFlowerReproductiveAnatomy.stigma`,
              defaultMessage: `Stigma`,
            }),
            style: t.formatMessage({
              id: `learningBlock.plantFlowerReproductiveAnatomy.style`,
              defaultMessage: `Style`,
            }),
            ovary: t.formatMessage({
              id: `learningBlock.plantFlowerReproductiveAnatomy.ovary`,
              defaultMessage: `Ovary`,
            }),
            ovule: t.formatMessage({
              id: `learningBlock.plantFlowerReproductiveAnatomy.ovule`,
              defaultMessage: `Ovule`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantFlowerReproductiveAnatomy.ariaLabel`,
            defaultMessage: `Flower anatomy showing pollen-producing anthers, receptive stigma, connecting style, ovary, and ovules inside the ovary`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-8a5c945ef7ff.js.map
