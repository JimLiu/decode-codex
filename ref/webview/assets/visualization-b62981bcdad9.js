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
import { n as s, r as c } from "./asset-urls-46300507968d.js";
import { n as l, t as u } from "./type-d5b67a9d1e52.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `animated`,
    textReplacements: {
      flood: t.formatMessage(m.flood),
      storage: t.formatMessage(m.storage),
      release: t.formatMessage(m.release),
    },
    thumbnailAssetKey: l.thumbnailAssetKey,
    presentationMode: e,
  });
}
var f, p, m;
function h() {
  return (h = e(() => {
    (s(),
      n(),
      a(),
      u(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `ecosystem-service-wetland-flood-buffering-v1-b4f65cc6f859.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.ecosystemServiceWetlandFloodBuffering.ariaLabel`,
          defaultMessage: `How can a wetland reduce and delay a downstream flood pulse?`,
        },
        flood: {
          id: `learningBlock.ecosystemServiceWetlandFloodBuffering.flood`,
          defaultMessage: `Floodwater`,
        },
        storage: {
          id: `learningBlock.ecosystemServiceWetlandFloodBuffering.storage`,
          defaultMessage: `Storage`,
        },
        release: {
          id: `learningBlock.ecosystemServiceWetlandFloodBuffering.release`,
          defaultMessage: `Slower release`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-b62981bcdad9.js.map
