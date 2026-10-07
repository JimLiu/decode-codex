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
import {
  i as s,
  n as c,
  r as l,
  t as u,
} from "./hair-follicle-v1@3x-9335c0f8868a.js";
import { n as d, t as f } from "./type-3b01ed20948d.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `integument-sweat-versus-sebaceous-gland-secretion-v1-9877cf39ae94.json`,
        import.meta.url,
      ).href;
  }))();
}
var h, g, _, v;
function y() {
  return (y = e(() => {
    (l(),
      n(),
      a(),
      f(),
      c(),
      m(),
      (h = i()),
      (g = `${u}?lottieAsset=`),
      (_ = t({
        ariaLabel: {
          id: `learningBlock.integumentSweatVersusSebaceousGlandSecretion.ariaLabel`,
          defaultMessage: `A coiled dermal sweat gland sends watery sweat through its own surface duct, while an attached sebaceous gland releases oily sebum into a hair follicle.`,
        },
        sebum: {
          id: `learningBlock.integumentSweatVersusSebaceousGlandSecretion.label.sebum`,
          defaultMessage: `Sebum`,
        },
        sweat: {
          id: `learningBlock.integumentSweatVersusSebaceousGlandSecretion.label.sweat`,
          defaultMessage: `Sweat`,
        },
        sebaceous: {
          id: `learningBlock.integumentSweatVersusSebaceousGlandSecretion.label.sebaceous`,
          defaultMessage: `Oil gland`,
        },
        sweatGland: {
          id: `learningBlock.integumentSweatVersusSebaceousGlandSecretion.label.sweatGland`,
          defaultMessage: `Sweat gland`,
        },
      })),
      (v = ({ presentationMode: e }) => {
        let t = r();
        return (0, h.jsx)(o, {
          animationUrl: p,
          assetsPath: g,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(_.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            sebum: t.formatMessage(_.sebum),
            sweat: t.formatMessage(_.sweat),
            sebaceous: t.formatMessage(_.sebaceous),
            sweatGland: t.formatMessage(_.sweatGland),
          },
        });
      }));
  }))();
}
y();
export { v as IntegumentSweatVersusSebaceousGlandSecretionVisualization };
//# sourceMappingURL=visualization-53af79ff7e5c.js.map
