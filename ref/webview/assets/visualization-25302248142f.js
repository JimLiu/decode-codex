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
import { i as s, n as c, r as l, t as u } from "./asset-urls-a8a6829a1934.js";
import { n as d, t as f } from "./type-e363e27a2e77.js";
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    (u(),
      n(),
      a(),
      f(),
      s(),
      (p = i()),
      (m = t({
        aria: {
          id: `learningBlock.populationAdaptationAcrossGenerations.aria`,
          defaultMessage: `Three distinct four-finch generations show the inherited large-beak phenotype increasing from one individual to two and then three; no finch changes its own beak.`,
        },
        generationZero: {
          id: `learningBlock.populationAdaptationAcrossGenerations.generationZero`,
          defaultMessage: `Gen 0`,
        },
        generationOne: {
          id: `learningBlock.populationAdaptationAcrossGenerations.generationOne`,
          defaultMessage: `Gen 1`,
        },
        generationTwo: {
          id: `learningBlock.populationAdaptationAcrossGenerations.generationTwo`,
          defaultMessage: `Gen 2`,
        },
      })),
      (h = new URL(
        `` +
          new URL(
            `population-adaptation-across-generations-v1-2e8f227f6f96.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (g = new URL(`.`, new URL(l, import.meta.url)).href),
      (_ = ({ presentationMode: e }) => {
        let t = r();
        return (0, p.jsx)(o, {
          animationUrl: h,
          assetsPath: g,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(m.aria),
          mode: `animated`,
          textReplacements: {
            generationZero: t.formatMessage(m.generationZero),
            generationOne: t.formatMessage(m.generationOne),
            generationTwo: t.formatMessage(m.generationTwo),
          },
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as PopulationAdaptationAcrossGenerationsVisualization };
//# sourceMappingURL=visualization-25302248142f.js.map
