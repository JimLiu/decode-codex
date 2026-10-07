import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-52d53df3c9e7.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-male-reproductive-anatomy-sperm-route-v1-be1d12632134.json`,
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
            id: `learningBlock.animalMaleReproductiveAnatomySpermRoute.ariaLabel`,
            defaultMessage: `Male reproductive anatomy and sperm route: Sperm form in the testes, mature in the epididymis, travel through the vas deferens, join secretions from accessory glands near the prostate, and leave through the urethra; the urinary bladder is a nearby landmark, not the source of sperm.`,
          }),
          mode: `static`,
          textReplacements: {
            testis: t.formatMessage({
              id: `learningBlock.animalMaleReproductiveAnatomySpermRoute.testis`,
              defaultMessage: `Testis`,
            }),
            vas: t.formatMessage({
              id: `learningBlock.animalMaleReproductiveAnatomySpermRoute.vas`,
              defaultMessage: `Vas deferens`,
            }),
            prostate: t.formatMessage({
              id: `learningBlock.animalMaleReproductiveAnatomySpermRoute.prostate`,
              defaultMessage: `Prostate`,
            }),
            urethra: t.formatMessage({
              id: `learningBlock.animalMaleReproductiveAnatomySpermRoute.urethra`,
              defaultMessage: `Urethra`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalMaleReproductiveAnatomySpermRouteVisualization };
//# sourceMappingURL=visualization-7597a7a410e5.js.map
