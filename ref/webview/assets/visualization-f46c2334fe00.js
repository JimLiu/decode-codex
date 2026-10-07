import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-c7ea28e4ea8e.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(`membrane-pump-v1@3x-885153abc2a2.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var u;
function d() {
  return (d = e(() => {
    (l(), (u = { "membrane-pump-v1@3x.webp": c }));
  }))();
}
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`membrane-pump-v1@3x-885153abc2a2.webp`, import.meta.url).href;
  }))();
}
var m;
function h() {
  return (h = e(() => {
    m =
      `` +
      new URL(
        `atp-driven-active-transport-v1-e40e33a8f5d3.json`,
        import.meta.url,
      ).href;
  }))();
}
var g, _;
function v() {
  return (v = e(() => {
    (d(),
      t(),
      p(),
      i(),
      s(),
      h(),
      (g = r()),
      (_ = ({ presentationMode: e }) => {
        let t = n(),
          r = f.slice(0, f.lastIndexOf(`/`) + 1),
          i = {
            low: t.formatMessage({
              id: `learningBlock.atpDrivenActiveTransport.low`,
              defaultMessage: `Low`,
            }),
            high: t.formatMessage({
              id: `learningBlock.atpDrivenActiveTransport.high`,
              defaultMessage: `High`,
            }),
            atp: t.formatMessage({
              id: `learningBlock.atpDrivenActiveTransport.atp`,
              defaultMessage: `ATP`,
            }),
            adp: t.formatMessage({
              id: `learningBlock.atpDrivenActiveTransport.adp`,
              defaultMessage: `ADP`,
            }),
          };
        return (0, g.jsx)(a, {
          animationUrl: m,
          assetsPath: r,
          imageAssetUrls: u,
          ariaLabel: t.formatMessage({
            id: `learningBlock.atpDrivenActiveTransport.ariaLabel`,
            defaultMessage: `ATP-driven active transport animation: ATP-derived phosphate activates a membrane pump, then one identifiable ion moves through its pore from lower concentration to higher concentration.`,
          }),
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as AtpDrivenActiveTransportVisualization };
//# sourceMappingURL=visualization-f46c2334fe00.js.map
