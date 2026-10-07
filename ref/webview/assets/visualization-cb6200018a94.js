import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-b04740436bb8.js";
import { n as c, t as l } from "./type-9183bd73705b.js";
function u({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.mammalianUrinarySystemAnatomy.aria`,
      defaultMessage: `Where does urine travel after the kidneys form it?`,
    }),
    i = {
      kidneys: t.formatMessage({
        id: `learningBlock.mammalianUrinarySystemAnatomy.kidneys`,
        defaultMessage: `Kidneys`,
      }),
      ureters: t.formatMessage({
        id: `learningBlock.mammalianUrinarySystemAnatomy.ureters`,
        defaultMessage: `Ureters`,
      }),
      bladder: t.formatMessage({
        id: `learningBlock.mammalianUrinarySystemAnatomy.bladder`,
        defaultMessage: `Bladder`,
      }),
      urethra: t.formatMessage({
        id: `learningBlock.mammalianUrinarySystemAnatomy.urethra`,
        defaultMessage: `Urethra`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: f,
    assetsPath: m,
    imageAssetUrls: o,
    ariaLabel: r,
    mode: `static`,
    textReplacements: i,
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var d, f, p, m;
function h() {
  return (h = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `mammalian-urinary-system-anatomy-v1-c05afcce1d10.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = new URL(
        `` +
          new URL(`mammalian-kidney-v1@3x-cc10f0a1062d.webp`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (m = p.slice(0, p.lastIndexOf(`/`) + 1)));
  }))();
}
h();
export { u as MammalianUrinarySystemAnatomyVisualization };
//# sourceMappingURL=visualization-cb6200018a94.js.map
