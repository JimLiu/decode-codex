import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-fafc0d2c2667.js";
import { n as c, t as l } from "./type-af499b718fd6.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-pheromone-trail-recruitment-v1-78a2efa02113.json`,
        import.meta.url,
      ).href;
  }))();
}
var f, p;
function m() {
  return (m = e(() => {
    (s(),
      t(),
      i(),
      l(),
      d(),
      (f = r()),
      (p = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = {
            nest: t.formatMessage({
              id: `learningBlock.animalPheromoneTrailRecruitment.label.nest`,
              defaultMessage: `Nest`,
            }),
            trail: t.formatMessage({
              id: `learningBlock.animalPheromoneTrailRecruitment.label.trail`,
              defaultMessage: `Trail`,
            }),
            food: t.formatMessage({
              id: `learningBlock.animalPheromoneTrailRecruitment.label.food`,
              defaultMessage: `Food`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.animalPheromoneTrailRecruitment.ariaLabel`,
            defaultMessage: `Ant pheromone trail and food recruitment: Explain how an ant deposits a chemical pheromone trail that guides other ants from the nest toward an identified food source.`,
          });
        return (0, f.jsx)(a, {
          animationUrl: u,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-5608f44b9d4f.js.map
