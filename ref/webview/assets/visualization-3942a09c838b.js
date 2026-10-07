import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-66f677011260.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-pollination-pollen-transfer-v1-c4036f278d0c.json`,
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
              id: `learningBlock.plantPollinationPollenTransfer.anther`,
              defaultMessage: `Anther`,
            }),
            pollen: t.formatMessage({
              id: `learningBlock.plantPollinationPollenTransfer.pollen`,
              defaultMessage: `Pollen`,
            }),
            stigma: t.formatMessage({
              id: `learningBlock.plantPollinationPollenTransfer.stigma`,
              defaultMessage: `Stigma`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantPollinationPollenTransfer.ariaLabel`,
            defaultMessage: `A bee carrying one continuous pollen grain from the anther of one flower to the receptive stigma of another flower`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-3942a09c838b.js.map
