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
import { n as s, r as c, t as l } from "./asset-urls-bde5f648156d.js";
import { n as u, t as d } from "./type-957f4059bcf0.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `life-photosynthetic-versus-consuming-organisms-v1-cee745e0d329.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.lifePhotosyntheticVersusConsumingOrganisms.aria`,
          defaultMessage: `Distinguish a photosynthetic producer from an ingesting animal and an absorptive fungal decomposer by tracing their different sources of matter and energy.`,
        },
        producer: {
          id: `learningBlock.lifePhotosyntheticVersusConsumingOrganisms.producer`,
          defaultMessage: `Producer`,
        },
        consumer: {
          id: `learningBlock.lifePhotosyntheticVersusConsumingOrganisms.consumer`,
          defaultMessage: `Consumer`,
        },
        decomposer: {
          id: `learningBlock.lifePhotosyntheticVersusConsumingOrganisms.decomposer`,
          defaultMessage: `Decomposer`,
        },
        sunlight: {
          id: `learningBlock.lifePhotosyntheticVersusConsumingOrganisms.sunlight`,
          defaultMessage: `Sunlight`,
        },
        matter: {
          id: `learningBlock.lifePhotosyntheticVersusConsumingOrganisms.matter`,
          defaultMessage: `Organic matter`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            producer: t.formatMessage(h.producer),
            consumer: t.formatMessage(h.consumer),
            decomposer: t.formatMessage(h.decomposer),
            sunlight: t.formatMessage(h.sunlight),
            matter: t.formatMessage(h.matter),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-982a9d35baa5.js.map
