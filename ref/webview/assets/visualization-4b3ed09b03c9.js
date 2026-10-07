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
import { n as s, r as c, t as l } from "./asset-urls-2fd5e3c1e6bc.js";
import { n as u, t as d } from "./type-c3ff970cc858.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`taxis-versus-kinesis-v1-c372f9281593.json`, import.meta.url)
        .href;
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
      (h = t({
        aria: {
          id: `learningBlock.taxisVersusKinesis.aria`,
          defaultMessage: `Taxis shows one directed route toward moisture, while kinesis shows undirected turning routes and greater retention in the same moist environment.`,
        },
        taxis: {
          id: `learningBlock.taxisVersusKinesis.taxis`,
          defaultMessage: `Taxis`,
        },
        kinesis: {
          id: `learningBlock.taxisVersusKinesis.kinesis`,
          defaultMessage: `Kinesis`,
        },
        moist: {
          id: `learningBlock.taxisVersusKinesis.moist`,
          defaultMessage: `Moist`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            taxis: t.formatMessage(h.taxis),
            kinesis: t.formatMessage(h.kinesis),
            moist: t.formatMessage(h.moist),
          },
        });
      }));
  }))();
}
_();
export { g as TaxisVersusKinesisVisualization };
//# sourceMappingURL=visualization-4b3ed09b03c9.js.map
