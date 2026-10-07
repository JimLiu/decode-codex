import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Nin as t, Oin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  $d as i,
  Cm as a,
  Sm as o,
  ef as s,
} from "./app-initial-69cd8dbddec5.js";
function c(e, n, r) {
  return e === `loading`
    ? (0, l.jsx)(o, { filePreviewKind: n })
    : e === `error`
      ? (0, l.jsxs)(i, {
          className: `h-full flex-col gap-3`,
          children: [
            (0, l.jsx)(t, {
              id: `artifactTab.previewError`,
              defaultMessage: `Couldn’t load this preview`,
              description: `Error state shown when an artifact preview fails to load`,
            }),
            r,
          ],
        })
      : null;
}
var l;
function u() {
  return (u = e(() => {
    (n(), s(), a(), (l = r()));
  }))();
}
export { c as n, u as t };
//# sourceMappingURL=artifact-preview-status-4eea62ee280d.js.map
