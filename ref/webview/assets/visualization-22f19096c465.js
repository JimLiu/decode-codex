import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-10560b6b1e94.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `thermometer-shell-v1@3x-84f0e95588c6.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var u;
function d() {
  return (d = e(() => {
    (l(), (u = { "thermometer-shell-v1@3x.webp": c }));
  }))();
}
var f, p, m, h;
function g() {
  return (g = e(() => {
    (d(),
      t(),
      l(),
      i(),
      s(),
      (f = r()),
      (p = new URL(
        `` +
          new URL(
            `water-evaporative-cooling-v1-77bea3965f42.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = c.slice(0, c.lastIndexOf(`/`) + 1)),
      (h = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.waterEvaporativeCooling.ariaLabel`,
            defaultMessage: `Water's high heat of vaporization requires an energetic intact molecule to absorb enough heat to overcome an intermolecular hydrogen bond before escaping; it carries energy away and cools the remaining liquid.`,
          });
        return (0, f.jsx)(a, {
          animationUrl: p,
          assetsPath: m,
          imageAssetUrls: u,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: {
            escaping: t.formatMessage({
              id: `learningBlock.waterEvaporativeCooling.label.escaping`,
              defaultMessage: `Fast molecule escapes`,
            }),
            heatAbsorbed: t.formatMessage({
              id: `learningBlock.waterEvaporativeCooling.label.heatAbsorbed`,
              defaultMessage: `High energy needed`,
            }),
            bondBreaks: t.formatMessage({
              id: `learningBlock.waterEvaporativeCooling.label.bondBreaks`,
              defaultMessage: `H bond breaks`,
            }),
            cooler: t.formatMessage({
              id: `learningBlock.waterEvaporativeCooling.label.cooler`,
              defaultMessage: `Remaining water cools`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-22f19096c465.js.map
