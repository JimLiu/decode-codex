import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7cbabcc896b4.js";
import { n as l, t as u } from "./type-49d4dc985996.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `contractile-vacuole-osmoregulation-v1-1d7fb387c97d.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.contractileVacuoleOsmoregulation.ariaLabel`,
            defaultMessage: `Freshwater protist osmoregulation: water enters by osmosis, a contractile vacuole fills and expels the excess water, and cell volume returns toward a stable level.`,
          }),
          i = {
            freshwater: t.formatMessage({
              id: `learningBlock.contractileVacuoleOsmoregulation.freshwater`,
              defaultMessage: `Freshwater`,
            }),
            vacuole: t.formatMessage({
              id: `learningBlock.contractileVacuoleOsmoregulation.vacuole`,
              defaultMessage: `Vacuole`,
            }),
            waterOut: t.formatMessage({
              id: `learningBlock.contractileVacuoleOsmoregulation.waterOut`,
              defaultMessage: `Water expelled`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-1c7061f7e1c2.js.map
