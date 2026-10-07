import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-4539f7173e98.js";
import { n as l, t as u } from "./type-525177d04c19.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `organism-seed-reserves-to-first-leaves-v1-e194c3c192dd.json`,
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
            storedFood: t.formatMessage({
              id: `learningBlock.organismSeedReservesToFirstLeaves.label.storedFood`,
              defaultMessage: `Stored food`,
            }),
            rootAndShoot: t.formatMessage({
              id: `learningBlock.organismSeedReservesToFirstLeaves.label.rootAndShoot`,
              defaultMessage: `Root & shoot`,
            }),
            firstLeaves: t.formatMessage({
              id: `learningBlock.organismSeedReservesToFirstLeaves.label.firstLeaves`,
              defaultMessage: `First leaves`,
            }),
            reservesUsed: t.formatMessage({
              id: `learningBlock.organismSeedReservesToFirstLeaves.label.reservesUsed`,
              defaultMessage: `Reserves used`,
            }),
            makesFood: t.formatMessage({
              id: `learningBlock.organismSeedReservesToFirstLeaves.label.makesFood`,
              defaultMessage: `Makes food`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismSeedReservesToFirstLeaves.aria`,
            defaultMessage: `Seed food reserves: stored food is visibly depleted while the first root and upward shoot grow, then the first true leaves use sunlight to begin making new food.`,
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
export { m as OrganismSeedReservesToFirstLeavesVisualization };
//# sourceMappingURL=visualization-3ff30a6f8dbc.js.map
