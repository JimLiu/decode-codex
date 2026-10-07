import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-10a9f2c0fc13.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacteriophage-attachment-and-genome-injection-v1-fd295ad31f59.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        attach: t({
          id: `learningBlock.bacteriophageAttachmentAndGenomeInjection.label.attach`,
          defaultMessage: `Attach`,
        }),
        inject: t({
          id: `learningBlock.bacteriophageAttachmentAndGenomeInjection.label.inject`,
          defaultMessage: `Inject DNA`,
        }),
        host: t({
          id: `learningBlock.bacteriophageAttachmentAndGenomeInjection.label.host`,
          defaultMessage: `Bacterium`,
        }),
        aria: t({
          id: `learningBlock.bacteriophageAttachmentAndGenomeInjection.aria`,
          defaultMessage: `A phage moves toward a stationary bacterial host, docks at a vector receptor, and one continuous coral viral genome moves from the external capsid into the cytoplasm.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            attach: t.formatMessage(h.attach),
            inject: t.formatMessage(h.inject),
            host: t.formatMessage(h.host),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacteriophageAttachmentAndGenomeInjectionVisualization };
//# sourceMappingURL=visualization-7b3a7a3f93ed.js.map
