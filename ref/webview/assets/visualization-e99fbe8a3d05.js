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
import { n as u, t as d } from "./type-baed8a5b88f8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-skeletal-muscle-organization-v1-e5dc58264295.json`,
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
        muscle: {
          id: `learningBlock.musculoskeletalSkeletalMuscleOrganization.muscle`,
          defaultMessage: `Muscle`,
        },
        fascicle: {
          id: `learningBlock.musculoskeletalSkeletalMuscleOrganization.fascicle`,
          defaultMessage: `Fascicle`,
        },
        fiber: {
          id: `learningBlock.musculoskeletalSkeletalMuscleOrganization.fiber`,
          defaultMessage: `Fiber`,
        },
        sarcomere: {
          id: `learningBlock.musculoskeletalSkeletalMuscleOrganization.sarcomere`,
          defaultMessage: `Sarcomere`,
        },
        aria: {
          id: `learningBlock.musculoskeletalSkeletalMuscleOrganization.aria`,
          defaultMessage: `A skeletal muscle contains bundles called fascicles. Each fascicle contains muscle fibers, which are specialized multinucleate muscle cells. Muscle fibers contain myofibrils composed of repeating sarcomeres that generate contraction.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            muscle: t.formatMessage(h.muscle),
            fascicle: t.formatMessage(h.fascicle),
            fiber: t.formatMessage(h.fiber),
            sarcomere: t.formatMessage(h.sarcomere),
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
export { g as MusculoskeletalSkeletalMuscleOrganizationVisualization };
//# sourceMappingURL=visualization-e99fbe8a3d05.js.map
