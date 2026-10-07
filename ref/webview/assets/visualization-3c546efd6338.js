import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, t as c } from "./type-eaa20eefe63b.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `plant-phototropism-directional-growth-v1-8bafc0f524d3.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learningBlock.plantPhototropismDirectionalGrowth.aria`,
          defaultMessage: `A plant remains rooted while its growing shoot progressively curves toward a stable directional light source.`,
        },
        light: {
          id: `learningBlock.plantPhototropismDirectionalGrowth.light`,
          defaultMessage: `Light`,
        },
        growth: {
          id: `learningBlock.plantPhototropismDirectionalGrowth.growth`,
          defaultMessage: `Growth`,
        },
        towardLight: {
          id: `learningBlock.plantPhototropismDirectionalGrowth.towardLight`,
          defaultMessage: `Toward light`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            light: t.formatMessage(f.light),
            growth: t.formatMessage(f.growth),
            towardLight: t.formatMessage(f.towardLight),
          },
        });
      }));
  }))();
}
m();
export { p as PlantPhototropismDirectionalGrowthVisualization };
//# sourceMappingURL=visualization-3c546efd6338.js.map
