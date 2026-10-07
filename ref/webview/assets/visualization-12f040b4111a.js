import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-c7ac3f150e46.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-internal-versus-external-fertilization-v1-4914cb09729d.json`,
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
            id: `learningBlock.animalInternalVersusExternalFertilization.ariaLabel`,
            defaultMessage: `Internal versus external fertilization: In internal fertilization gametes join inside the reproductive tract; in external fertilization parents release gametes into an external environment, commonly water, where fertilization occurs.`,
          }),
          mode: `static`,
          textReplacements: {
            internal: t.formatMessage({
              id: `learningBlock.animalInternalVersusExternalFertilization.internal`,
              defaultMessage: `Internal`,
            }),
            external: t.formatMessage({
              id: `learningBlock.animalInternalVersusExternalFertilization.external`,
              defaultMessage: `External`,
            }),
            inBody: t.formatMessage({
              id: `learningBlock.animalInternalVersusExternalFertilization.inBody`,
              defaultMessage: `In the body`,
            }),
            inWater: t.formatMessage({
              id: `learningBlock.animalInternalVersusExternalFertilization.inWater`,
              defaultMessage: `In water`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalInternalVersusExternalFertilizationVisualization };
//# sourceMappingURL=visualization-12f040b4111a.js.map
