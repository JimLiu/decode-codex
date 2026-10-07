import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  LE as n,
  RE as r,
  Sr as i,
  Ucn as a,
  br as o,
  eln as s,
  sfn as c,
  xr as l,
  yr as u,
} from "./app-shared-122c56612a72.js";
function d(e) {
  let r = (0, f.c)(9),
    { size: i } = e,
    a = i === `response` && `size-5`,
    o = i === `sm` && `size-6`,
    s = i === `picker` && `size-12`,
    c;
  r[0] !== a || r[1] !== o || r[2] !== s
    ? ((c = t(
        `flex shrink-0 items-center justify-center rounded-full bg-purple text-avatar-foreground`,
        a,
        o,
        s,
      )),
      (r[0] = a),
      (r[1] = o),
      (r[2] = s),
      (r[3] = c))
    : (c = r[3]);
  let d = i === `picker` ? u : l,
    m;
  r[4] === d
    ? (m = r[5])
    : ((m = (0, p.jsx)(n, { asset: d })), (r[4] = d), (r[5] = m));
  let h;
  return (
    r[6] !== c || r[7] !== m
      ? ((h = (0, p.jsx)(`span`, { className: c, children: m })),
        (r[6] = c),
        (r[7] = m),
        (r[8] = h))
      : (h = r[8]),
    h
  );
}
var f, p;
function m() {
  return (m = e(() => {
    ((f = c()), i(), o(), a(), r(), (p = s()));
  }))();
}
export { m as n, d as t };
//# sourceMappingURL=workspace-avatar-fallback-b5b3b6fe1c18.js.map
