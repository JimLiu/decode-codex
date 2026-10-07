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
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-4d983c1481e8.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      c(),
      a(),
      d(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `endomembrane-trafficking-v1-f02e67456311.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        aria: {
          id: `learningBlock.endomembraneTrafficking.aria`,
          defaultMessage: `One secretory protein moves enclosed from rough endoplasmic reticulum through the Golgi and a vesicle before release outside the cell`,
        },
        roughEr: {
          id: `learningBlock.endomembraneTrafficking.roughEr`,
          defaultMessage: `Rough ER`,
        },
        golgi: {
          id: `learningBlock.endomembraneTrafficking.golgi`,
          defaultMessage: `Golgi`,
        },
        outside: {
          id: `learningBlock.endomembraneTrafficking.outside`,
          defaultMessage: `Outside`,
        },
        vesicle: {
          id: `learningBlock.endomembraneTrafficking.vesicle`,
          defaultMessage: `Vesicle`,
        },
      })),
      (h = ({ presentationMode: e }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: l,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.aria),
          mode: `animated`,
          textReplacements: {
            roughEr: t.formatMessage(m.roughEr),
            golgi: t.formatMessage(m.golgi),
            outside: t.formatMessage(m.outside),
            vesicleToGolgi: t.formatMessage(m.vesicle),
            vesicleToMembrane: t.formatMessage(m.vesicle),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-8c5b9f0afc59.js.map
