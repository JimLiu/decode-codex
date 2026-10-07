import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DG as t,
  Mdt as n,
  OG as r,
  eln as i,
  sfn as a,
  wdt as o,
} from "./app-shared-122c56612a72.js";
import { Z as s, q as c, t as l } from "./src-fedac4a6fc4d.js";
function u(e) {
  let t = (0, d.c)(9),
    i,
    a;
  t[0] === e
    ? ((i = t[1]), (a = t[2]))
    : (({ screenshotUrl: a, ...i } = e), (t[0] = e), (t[1] = i), (t[2] = a));
  let { data: o } = n(a),
    { platform: l } = r(),
    u = l === `windows` ? `windows` : `mac`,
    p;
  t[3] === u
    ? (p = t[4])
    : ((p = (0, f.jsx)(c, { "aria-hidden": !0, platform: u })),
      (t[3] = u),
      (t[4] = p));
  let m;
  return (
    t[5] !== i || t[6] !== o || t[7] !== p
      ? ((m = (0, f.jsx)(s, { ...i, screenshotSrc: o, thumbnail: p })),
        (t[5] = i),
        (t[6] = o),
        (t[7] = p),
        (t[8] = m))
      : (m = t[8]),
    m
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = a()), l(), o(), t(), (f = i()));
  }))();
}
export { p as n, u as t };
//# sourceMappingURL=site-preview-d32d91decbe9.js.map
