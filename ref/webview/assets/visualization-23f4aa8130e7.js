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
import { n as l, t as u } from "./type-50b2f833c6f4.js";
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: p,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(m.ariaLabel),
    mode: `animated`,
    textReplacements: {
      pollinator: t.formatMessage(m.pollinator),
      pollen: t.formatMessage(m.pollen),
      seeds: t.formatMessage(m.seeds),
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
            `ecosystem-service-animal-pollination-v1-a85fa51e15b3.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        ariaLabel: {
          id: `learningBlock.ecosystemServiceAnimalPollination.ariaLabel`,
          defaultMessage: `How can an animal pollinator help flowering crops produce seeds?`,
        },
        pollinator: {
          id: `learningBlock.ecosystemServiceAnimalPollination.pollinator`,
          defaultMessage: `Pollinator`,
        },
        pollen: {
          id: `learningBlock.ecosystemServiceAnimalPollination.pollen`,
          defaultMessage: `Pollen`,
        },
        seeds: {
          id: `learningBlock.ecosystemServiceAnimalPollination.seeds`,
          defaultMessage: `Seeds`,
        },
      })));
  }))();
}
h();
export { d as Visualization };
//# sourceMappingURL=visualization-23f4aa8130e7.js.map
