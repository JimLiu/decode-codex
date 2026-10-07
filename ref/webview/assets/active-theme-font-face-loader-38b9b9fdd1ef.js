import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  dYt as t,
  eln as n,
  sfn as r,
  uYt as i,
} from "./app-shared-122c56612a72.js";
import { l as a, t as o } from "./theme-font-family-483011cfdef9.js";
import { r as s, t as c } from "./theme-font-face-loader-3c3ae53e2c00.js";
function l(e) {
  let t = (0, d.c)(10),
    { fonts: n } = e,
    r;
  t[0] !== n.code ||
  t[1] !== n.codeFace ||
  t[2] !== n.content ||
  t[3] !== n.contentFace ||
  t[4] !== n.ui ||
  t[5] !== n.uiFace
    ? ((r =
        (n.codeFace != null && o(n.code, n.codeFace)) ||
        (n.contentFace != null && o(n.content ?? null, n.contentFace)) ||
        (n.uiFace != null && o(n.ui, n.uiFace))),
      (t[0] = n.code),
      (t[1] = n.codeFace),
      (t[2] = n.content),
      (t[3] = n.contentFace),
      (t[4] = n.ui),
      (t[5] = n.uiFace),
      (t[6] = r))
    : (r = t[6]);
  let i = r,
    a;
  return (
    t[7] !== n || t[8] !== i
      ? ((a = i ? (0, f.jsx)(u, { fonts: n }) : null),
        (t[7] = n),
        (t[8] = i),
        (t[9] = a))
      : (a = t[9]),
    a
  );
}
function u(e) {
  let n = (0, d.c)(2),
    { fonts: r } = e,
    i;
  return (
    n[0] === r
      ? (i = n[1])
      : ((i = {
          queryFn: () => s([r]),
          queryKey: [`active-theme-font-faces`, r],
          retry: !1,
          staleTime: 1 / 0,
        }),
        (n[0] = r),
        (n[1] = i)),
    t(i),
    null
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = r()), i(), c(), a(), (f = n()));
  }))();
}
p();
export { l as ActiveThemeFontFaceLoader };
//# sourceMappingURL=active-theme-font-face-loader-38b9b9fdd1ef.js.map
