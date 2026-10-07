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
import { n as s, r as c, t as l } from "./asset-urls-2fd5e3c1e6bc.js";
import { n as u, t as d } from "./type-7f09749cfe46.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `seasonal-migration-environmental-cues-v1-f6a45bcdda41.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.seasonalMigrationEnvironmentalCues.aria`,
          defaultMessage: `Increasing day length and improved seasonal resources cue one migratory bird to travel continuously from its winter habitat to its breeding habitat.`,
        },
        shortDays: {
          id: `learningBlock.seasonalMigrationEnvironmentalCues.shortDays`,
          defaultMessage: `Short days`,
        },
        longerDays: {
          id: `learningBlock.seasonalMigrationEnvironmentalCues.longerDays`,
          defaultMessage: `Longer days`,
        },
        breeding: {
          id: `learningBlock.seasonalMigrationEnvironmentalCues.breeding`,
          defaultMessage: `Breeding`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            shortDays: t.formatMessage(h.shortDays),
            longerDays: t.formatMessage(h.longerDays),
            breeding: t.formatMessage(h.breeding),
          },
        });
      }));
  }))();
}
_();
export { g as SeasonalMigrationEnvironmentalCuesVisualization };
//# sourceMappingURL=visualization-32215cf2af84.js.map
