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
import { n as s, r as c, t as l } from "./asset-urls-a7dfdc097335.js";
import { n as u, t as d } from "./type-bff75777a396.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `oncogene-versus-tumor-suppressor-loss-v1-d780e5735675.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      oncogene: t.formatMessage(g.oncogene),
      suppressor: t.formatMessage(g.suppressor),
      growth: t.formatMessage(g.growth),
      brake: t.formatMessage(g.brake),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.oncogeneVersusTumorSuppressorLoss.aria`,
          defaultMessage: `An activated oncogene supplies an abnormal persistent growth signal, while loss of a tumor suppressor removes a protective checkpoint; these distinct regulatory defects can each favor inappropriate cell division.`,
        },
        oncogene: {
          id: `learningBlock.oncogeneVersusTumorSuppressorLoss.oncogene`,
          defaultMessage: `Oncogene on`,
        },
        suppressor: {
          id: `learningBlock.oncogeneVersusTumorSuppressorLoss.suppressor`,
          defaultMessage: `Suppressor off`,
        },
        growth: {
          id: `learningBlock.oncogeneVersusTumorSuppressorLoss.growth`,
          defaultMessage: `Always go`,
        },
        brake: {
          id: `learningBlock.oncogeneVersusTumorSuppressorLoss.brake`,
          defaultMessage: `Brake lost`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-8614115baf03.js.map
