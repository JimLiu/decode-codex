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
import { n as s, r as c, t as l } from "./asset-urls-29c805596712.js";
import { n as u, t as d } from "./type-371d3382c4cc.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `eutrophication-nutrient-runoff-algal-bloom-v1-149ba6bba53c.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.eutrophicationNutrientRunoffAlgalBloom.aria`,
          defaultMessage: `Fertilizer-associated nitrogen or phosphorus moves from a recognizable farm into the same water body, expands a surface algal bloom, and blocks light reaching a rooted aquatic plant.`,
        },
        nutrients: {
          id: `learningBlock.eutrophicationNutrientRunoffAlgalBloom.nutrients`,
          defaultMessage: `Nutrients`,
        },
        bloom: {
          id: `learningBlock.eutrophicationNutrientRunoffAlgalBloom.bloom`,
          defaultMessage: `Algal bloom`,
        },
        light: {
          id: `learningBlock.eutrophicationNutrientRunoffAlgalBloom.light`,
          defaultMessage: `Less light`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            nutrients: t.formatMessage(h.nutrients),
            bloom: t.formatMessage(h.bloom),
            light: t.formatMessage(h.light),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EutrophicationNutrientRunoffAlgalBloomVisualization };
//# sourceMappingURL=visualization-9ddec8646467.js.map
