import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-14d0ff5b2e0a.js";
import { n as l, t as u } from "./type-44ea58ea7d6f.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `microscopy-tem-versus-sem-imaging-v1-f91318ea45c5.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      i(),
      u(),
      c(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            tem: t.formatMessage({
              id: `learningBlock.microscopyTemVersusSemImaging.tem`,
              defaultMessage: `TEM`,
            }),
            sem: t.formatMessage({
              id: `learningBlock.microscopyTemVersusSemImaging.sem`,
              defaultMessage: `SEM`,
            }),
            interior: t.formatMessage({
              id: `learningBlock.microscopyTemVersusSemImaging.interior`,
              defaultMessage: `Interior`,
            }),
            surface: t.formatMessage({
              id: `learningBlock.microscopyTemVersusSemImaging.surface`,
              defaultMessage: `Surface`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.microscopyTemVersusSemImaging.ariaLabel`,
            defaultMessage: `Why does transmission electron microscopy reveal internal structures while scanning electron microscopy reveals the surface?`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-2b600bd5d566.js.map
