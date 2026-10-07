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
import { n as s, t as c } from "./type-153a2f5851e4.js";
function l({ presentationMode: e }) {
  let t = r();
  return (0, u.jsx)(o, {
    animationUrl: d,
    ariaLabel: t.formatMessage(f.ariaLabel),
    mode: `static`,
    textReplacements: {
      rain: t.formatMessage(f.rain),
      temperature: t.formatMessage(f.temperature),
      dry: t.formatMessage(f.dry),
      wet: t.formatMessage(f.wet),
      january: t.formatMessage(f.january),
      june: t.formatMessage(f.june),
      december: t.formatMessage(f.december),
    },
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
  });
}
var u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (u = i()),
      (d = new URL(
        `` +
          new URL(
            `biome-monthly-temperature-precipitation-climograph-v1-bd71d23b41ea.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = t({
        ariaLabel: {
          id: `learningBlock.biomeMonthlyTemperaturePrecipitationClimograph.ariaLabel`,
          defaultMessage: `How can a monthly climograph reveal a biome's wet, dry, and warm seasons?`,
        },
        rain: {
          id: `learningBlock.biomeMonthlyTemperaturePrecipitationClimograph.rain`,
          defaultMessage: `Rain`,
        },
        temperature: {
          id: `learningBlock.biomeMonthlyTemperaturePrecipitationClimograph.temperature`,
          defaultMessage: `Temp`,
        },
        dry: {
          id: `learningBlock.biomeMonthlyTemperaturePrecipitationClimograph.dry`,
          defaultMessage: `Dry`,
        },
        wet: {
          id: `learningBlock.biomeMonthlyTemperaturePrecipitationClimograph.wet`,
          defaultMessage: `Wet season`,
        },
        january: {
          id: `learningBlock.biomeMonthlyTemperaturePrecipitationClimograph.january`,
          defaultMessage: `Jan`,
        },
        june: {
          id: `learningBlock.biomeMonthlyTemperaturePrecipitationClimograph.june`,
          defaultMessage: `Jun`,
        },
        december: {
          id: `learningBlock.biomeMonthlyTemperaturePrecipitationClimograph.december`,
          defaultMessage: `Dec`,
        },
      })));
  }))();
}
p();
export { l as Visualization };
//# sourceMappingURL=visualization-99be0614aa18.js.map
