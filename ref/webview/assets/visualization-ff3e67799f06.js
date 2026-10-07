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
import { n as s, r as c, t as l } from "./asset-urls-ef6869971804.js";
import { n as u, t as d } from "./type-5f5e13b6ab5b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-long-bone-compact-spongy-marrow-v1-7f9aef949a00.json`,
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
      (h = t({
        compact: {
          id: `learningBlock.musculoskeletalLongBoneCompactSpongyMarrow.compact`,
          defaultMessage: `Compact`,
        },
        spongy: {
          id: `learningBlock.musculoskeletalLongBoneCompactSpongyMarrow.spongy`,
          defaultMessage: `Spongy`,
        },
        marrow: {
          id: `learningBlock.musculoskeletalLongBoneCompactSpongyMarrow.marrow`,
          defaultMessage: `Marrow`,
        },
        aria: {
          id: `learningBlock.musculoskeletalLongBoneCompactSpongyMarrow.aria`,
          defaultMessage: `A long bone has an outer compact-bone cortex that resists loading, spongy trabecular bone concentrated within its enlarged ends, and a medullary cavity within the shaft that contains marrow. Marrow type and function vary with age and location.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            compact: t.formatMessage(h.compact),
            spongy: t.formatMessage(h.spongy),
            marrow: t.formatMessage(h.marrow),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: n,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as MusculoskeletalLongBoneCompactSpongyMarrowVisualization };
//# sourceMappingURL=visualization-ff3e67799f06.js.map
