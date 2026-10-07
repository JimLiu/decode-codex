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
import { n as d, t as f } from "./type-372842ff9913.js";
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
          id: `learningBlock.environmentalSelectionPressure.aria`,
          defaultMessage: `Drought leaves predominantly large hard seeds; a pre-existing large-beaked finch can access the remaining food more effectively than a pre-existing small-beaked finch.`,
        },
        drought: {
          id: `learningBlock.environmentalSelectionPressure.drought`,
          defaultMessage: `Drought`,
        },
        largeSeeds: {
          id: `learningBlock.environmentalSelectionPressure.largeSeeds`,
          defaultMessage: `Large seeds`,
        },
        smallBeak: {
          id: `learningBlock.environmentalSelectionPressure.smallBeak`,
          defaultMessage: `Small beak`,
        },
        largeBeak: {
          id: `learningBlock.environmentalSelectionPressure.largeBeak`,
          defaultMessage: `Large beak`,
        },
      })),
      (h = new URL(
        `` +
          new URL(
            `environmental-selection-pressure-v1-729642e7c4f5.json`,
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
          mode: `static`,
          textReplacements: {
            drought: t.formatMessage(m.drought),
            largeSeeds: t.formatMessage(m.largeSeeds),
            smallBeak: t.formatMessage(m.smallBeak),
            largeBeak: t.formatMessage(m.largeBeak),
          },
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as EnvironmentalSelectionPressureVisualization };
//# sourceMappingURL=visualization-4ca1787c335a.js.map
