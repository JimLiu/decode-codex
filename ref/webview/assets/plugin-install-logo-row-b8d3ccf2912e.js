import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  H2 as t,
  U2 as n,
  eln as r,
  lS as i,
  sfn as a,
  uS as o,
} from "./app-shared-122c56612a72.js";
import {
  Arn as s,
  OLt as c,
  jrn as l,
  kLt as u,
} from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let n = (0, f.c)(9),
    { plugin: r } = e,
    a;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, p.jsx)(`span`, {
        className: `flex size-14 shrink-0 items-center justify-center rounded-xl bg-black text-white shadow-sm`,
        children: (0, p.jsx)(t, { className: `size-12` }),
      })),
      (n[0] = a))
    : (a = n[0]);
  let o;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, p.jsxs)(`span`, {
        className: `flex items-center gap-1`,
        children: [
          (0, p.jsx)(`span`, { className: `size-1.5 rounded-full bg-border` }),
          (0, p.jsx)(`span`, { className: `size-1.5 rounded-full bg-border` }),
          (0, p.jsx)(`span`, { className: `size-1.5 rounded-full bg-border` }),
        ],
      })),
      (n[1] = o))
    : (o = n[1]);
  let l;
  n[2] === r ? (l = n[3]) : ((l = s(r)), (n[2] = r), (n[3] = l));
  let u;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, p.jsx)(i, { className: `icon-md text-secondary` })), (n[4] = u))
    : (u = n[4]);
  let d;
  return (
    n[5] !== r.logoDarkPath || n[6] !== r.logoPath || n[7] !== l
      ? ((d = (0, p.jsxs)(`div`, {
          className: `flex items-center gap-3`,
          children: [
            a,
            o,
            (0, p.jsx)(`span`, {
              className: `flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-default shadow-sm`,
              children: (0, p.jsx)(c, {
                alt: l,
                className: `size-full object-contain`,
                logoDarkUrl: r.logoDarkPath,
                logoUrl: r.logoPath,
                fallback: u,
              }),
            }),
          ],
        })),
        (n[5] = r.logoDarkPath),
        (n[6] = r.logoPath),
        (n[7] = l),
        (n[8] = d))
      : (d = n[8]),
    d
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = a()), l(), u(), o(), n(), (p = r()));
  }))();
}
export { m as n, d as t };
//# sourceMappingURL=plugin-install-logo-row-b8d3ccf2912e.js.map
