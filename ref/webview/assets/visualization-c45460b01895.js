import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-281c7b0fdce4.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-oviparous-versus-viviparous-development-v1-34699b442de4.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n();
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.animalOviparousVersusViviparousDevelopment.ariaLabel`,
            defaultMessage: `Oviparous versus viviparous development: Oviparous animals lay eggs that complete development outside the parent's body, while viviparous animals retain the developing offspring internally and later give birth to live young.`,
          }),
          mode: `static`,
          textReplacements: {
            oviparous: t.formatMessage({
              id: `learningBlock.animalOviparousVersusViviparousDevelopment.oviparous`,
              defaultMessage: `Egg-laying`,
            }),
            viviparous: t.formatMessage({
              id: `learningBlock.animalOviparousVersusViviparousDevelopment.viviparous`,
              defaultMessage: `Live-bearing`,
            }),
            egg: t.formatMessage({
              id: `learningBlock.animalOviparousVersusViviparousDevelopment.egg`,
              defaultMessage: `Outside egg`,
            }),
            young: t.formatMessage({
              id: `learningBlock.animalOviparousVersusViviparousDevelopment.young`,
              defaultMessage: `Live young`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalOviparousVersusViviparousDevelopmentVisualization };
//# sourceMappingURL=visualization-c45460b01895.js.map
