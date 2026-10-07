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
import { n as s, t as c } from "./type-3707ba102b13.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `musculoskeletal-calcium-troponin-tropomyosin-v1-9a891fc64ece.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        calcium: {
          id: `learningBlock.musculoskeletalCalciumTroponinTropomyosin.calcium`,
          defaultMessage: `Calcium`,
        },
        troponin: {
          id: `learningBlock.musculoskeletalCalciumTroponinTropomyosin.troponin`,
          defaultMessage: `Troponin`,
        },
        tropomyosin: {
          id: `learningBlock.musculoskeletalCalciumTroponinTropomyosin.tropomyosin`,
          defaultMessage: `Tropomyosin`,
        },
        coveredSite: {
          id: `learningBlock.musculoskeletalCalciumTroponinTropomyosin.coveredSite`,
          defaultMessage: `Covered site`,
        },
        exposedSite: {
          id: `learningBlock.musculoskeletalCalciumTroponinTropomyosin.exposedSite`,
          defaultMessage: `Exposed site`,
        },
        aria: {
          id: `learningBlock.musculoskeletalCalciumTroponinTropomyosin.aria`,
          defaultMessage: `In relaxed skeletal muscle, tropomyosin covers myosin-binding sites on actin. Calcium binds troponin, changing the position of the troponin-tropomyosin complex so those sites become accessible and myosin can form a cross-bridge.`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            calcium: t.formatMessage(f.calcium),
            troponin: t.formatMessage(f.troponin),
            tropomyosin: t.formatMessage(f.tropomyosin),
            coveredSite: t.formatMessage(f.coveredSite),
            exposedSite: t.formatMessage(f.exposedSite),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as MusculoskeletalCalciumTroponinTropomyosinVisualization };
//# sourceMappingURL=visualization-75c445682fcc.js.map
