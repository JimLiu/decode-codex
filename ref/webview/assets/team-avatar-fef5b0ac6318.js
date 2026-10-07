import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C7 as t,
  Hcn as n,
  S7 as r,
  Ucn as i,
  cfn as a,
  eln as o,
  sfn as s,
  vtt as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  let i = (0, u.c)(11),
    { avatar: a, size: o } = e,
    [s, c] = (0, d.useState)(null),
    l = a?.url,
    p = o === `large` ? t : r,
    m = `icon-sm`;
  o === `large` ? (m = `size-12`) : o === `sidebar` && (m = `icon-leading`);
  let h;
  i[0] === m
    ? (h = i[1])
    : ((h = n(`flex shrink-0 items-center justify-center`, m)),
      (i[0] = m),
      (i[1] = h));
  let g;
  i[2] !== p || i[3] !== s || i[4] !== o || i[5] !== m || i[6] !== l
    ? ((g =
        l == null || l === s
          ? (0, f.jsx)(p, {
              className: n(`text-secondary`, o === `sidebar` && `icon-leading`),
            })
          : (0, f.jsx)(`img`, {
              className: n(`object-contain`, m),
              alt: ``,
              draggable: !1,
              onError: () => c(l),
              src: l,
            })),
      (i[2] = p),
      (i[3] = s),
      (i[4] = o),
      (i[5] = m),
      (i[6] = l),
      (i[7] = g))
    : (g = i[7]);
  let _;
  return (
    i[8] !== h || i[9] !== g
      ? ((_ = (0, f.jsx)(`span`, { className: h, children: g })),
        (i[8] = h),
        (i[9] = g),
        (i[10] = _))
      : (_ = i[10]),
    _
  );
}
var u, d, f;
function p() {
  return (p = e(() => {
    ((u = s()), i(), (d = a()), c(), (f = o()));
  }))();
}
export { p as n, l as t };
//# sourceMappingURL=team-avatar-fef5b0ac6318.js.map
