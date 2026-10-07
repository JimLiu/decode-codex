import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-f72842582d7b.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-direct-versus-indirect-development-v1-43841737becb.json`,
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
            id: `learningBlock.animalDirectVersusIndirectDevelopment.ariaLabel`,
            defaultMessage: `Direct versus indirect development: In direct development a young animal resembles a smaller version of the adult body plan; in indirect development an anatomically distinct larva transforms through metamorphosis before reaching its adult form.`,
          }),
          mode: `static`,
          textReplacements: {
            direct: t.formatMessage({
              id: `learningBlock.animalDirectVersusIndirectDevelopment.direct`,
              defaultMessage: `Direct`,
            }),
            indirect: t.formatMessage({
              id: `learningBlock.animalDirectVersusIndirectDevelopment.indirect`,
              defaultMessage: `Indirect`,
            }),
            young: t.formatMessage({
              id: `learningBlock.animalDirectVersusIndirectDevelopment.young`,
              defaultMessage: `Young`,
            }),
            adult: t.formatMessage({
              id: `learningBlock.animalDirectVersusIndirectDevelopment.adult`,
              defaultMessage: `Adult`,
            }),
            larva: t.formatMessage({
              id: `learningBlock.animalDirectVersusIndirectDevelopment.larva`,
              defaultMessage: `Larva`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalDirectVersusIndirectDevelopmentVisualization };
//# sourceMappingURL=visualization-ff8b08bf3512.js.map
