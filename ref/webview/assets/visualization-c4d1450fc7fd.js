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
import { n as s, t as c } from "./asset-urls-b706ca73507e.js";
import { n as l, t as u } from "./type-34882bf4bb7d.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `flowering-plant-scaffold-v1@3x-9b3cad62e3d4.webp`,
        import.meta.url,
      ).href;
  }))();
}
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `plant-root-shoot-system-interdependence-v1-d5ff39ca8c6e.json`,
        import.meta.url,
      ).href;
  }))();
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    (c(),
      n(),
      a(),
      u(),
      f(),
      m(),
      (h = i()),
      (g = t({
        resources: {
          id: `learningBlock.plantRootShootSystemInterdependence.resources`,
          defaultMessage: `Water + sugar`,
        },
        shoot: {
          id: `learningBlock.plantRootShootSystemInterdependence.shoot`,
          defaultMessage: `Shoot`,
        },
        roots: {
          id: `learningBlock.plantRootShootSystemInterdependence.roots`,
          defaultMessage: `Roots`,
        },
        ariaLabel: {
          id: `learningBlock.plantRootShootSystemInterdependence.ariaLabel`,
          defaultMessage: `A flowering plant's roots absorb water that moves upward to leaves through xylem; leaf-produced sugar moves through phloem to the illustrated root sink, connecting interdependent root and shoot systems.`,
        },
      })),
      (_ = d.slice(0, d.lastIndexOf(`/`) + 1)),
      (v = ({ presentationMode: e }) => {
        let t = r();
        return (0, h.jsx)(o, {
          animationUrl: p,
          assetsPath: _,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(g.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            resources: t.formatMessage(g.resources),
            shoot: t.formatMessage(g.shoot),
            roots: t.formatMessage(g.roots),
          },
        });
      }));
  }))();
}
y();
export { v as Visualization };
//# sourceMappingURL=visualization-c4d1450fc7fd.js.map
