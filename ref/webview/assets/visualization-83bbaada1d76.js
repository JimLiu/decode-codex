import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-b04740436bb8.js";
import { n as c, t as l } from "./type-dc5c5dc65787.js";
function u({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.osmoregulatorVersusOsmoconformer.aria`,
      defaultMessage: `How does maintaining a distinct internal concentration differ from matching the surrounding environment?`,
    }),
    i = {
      conformer: t.formatMessage({
        id: `learningBlock.osmoregulatorVersusOsmoconformer.conformer`,
        defaultMessage: `Conformer`,
      }),
      regulator: t.formatMessage({
        id: `learningBlock.osmoregulatorVersusOsmoconformer.regulator`,
        defaultMessage: `Regulator`,
      }),
      matched: t.formatMessage({
        id: `learningBlock.osmoregulatorVersusOsmoconformer.matched`,
        defaultMessage: `Body ≈ sea`,
      }),
      different: t.formatMessage({
        id: `learningBlock.osmoregulatorVersusOsmoconformer.different`,
        defaultMessage: `Body ≠ sea`,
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
            `osmoregulator-versus-osmoconformer-v1-44d4cfc5e39d.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = new URL(
        `` +
          new URL(`moon-jellyfish-v1@3x-bd0889db0934.webp`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (m = p.slice(0, p.lastIndexOf(`/`) + 1)));
  }))();
}
h();
export { u as OsmoregulatorVersusOsmoconformerVisualization };
//# sourceMappingURL=visualization-83bbaada1d76.js.map
