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
import { n as l, t as u } from "./type-1d171e6c132f.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `animated`,
    textReplacements: {
      runoff: t.formatMessage(m.runoff),
      wetland: t.formatMessage(m.wetland),
      cleaner: t.formatMessage(m.cleaner),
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
            `ecosystem-service-wetland-water-filtration-v1-8df1d824b90a.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.ecosystemServiceWetlandWaterFiltration.ariaLabel`,
          defaultMessage: `How can a wetland reduce sediment or nutrient loads in flowing water?`,
        },
        runoff: {
          id: `learningBlock.ecosystemServiceWetlandWaterFiltration.runoff`,
          defaultMessage: `Runoff`,
        },
        wetland: {
          id: `learningBlock.ecosystemServiceWetlandWaterFiltration.wetland`,
          defaultMessage: `Wetland`,
        },
        cleaner: {
          id: `learningBlock.ecosystemServiceWetlandWaterFiltration.cleaner`,
          defaultMessage: `Cleaner`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-159ce97621e6.js.map
