import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-2d1673cb9409.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `phosphorylation-coupled-cellular-work-v1-5e2137ee67f1.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            atp: t.formatMessage({
              id: `learningBlock.phosphorylationCoupledCellularWork.atp`,
              defaultMessage: `ATP`,
            }),
            adp: t.formatMessage({
              id: `learningBlock.phosphorylationCoupledCellularWork.adp`,
              defaultMessage: `ADP`,
            }),
            substrate: t.formatMessage({
              id: `learningBlock.phosphorylationCoupledCellularWork.substrate`,
              defaultMessage: `Substrate`,
            }),
            activated: t.formatMessage({
              id: `learningBlock.phosphorylationCoupledCellularWork.activated`,
              defaultMessage: `Activated`,
            }),
            product: t.formatMessage({
              id: `learningBlock.phosphorylationCoupledCellularWork.product`,
              defaultMessage: `Product`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.phosphorylationCoupledCellularWork.ariaLabel`,
            defaultMessage: `ATP-coupled chemical work animation: the same terminal ATP phosphate transfers to a substrate, creating an activated intermediate that enables a new product bond.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as PhosphorylationCoupledCellularWorkVisualization };
//# sourceMappingURL=visualization-755fda97573b.js.map
