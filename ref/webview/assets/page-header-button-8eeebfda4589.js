import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  eln as t,
  gsn as n,
  qin as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let t = (0, o.c)(12),
    r,
    i,
    a,
    c;
  if (t[0] !== e) {
    let { icon: n, children: o, squareOnMobile: s, className: l, ...u } = e;
    ((a = n),
      (r = o),
      (i = l),
      (c = u),
      (t[0] = e),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = c));
  } else ((r = t[1]), (i = t[2]), (a = t[3]), (c = t[4]));
  let l = a?.[16];
  a?.[20];
  let u;
  t[5] === l
    ? (u = t[6])
    : ((u = l == null ? null : (0, s.jsx)(l, {})), (t[5] = l), (t[6] = u));
  let d;
  return (
    t[7] !== r || t[8] !== i || t[9] !== c || t[10] !== u
      ? ((d = (0, s.jsxs)(s.Fragment, {
          children: [
            null,
            (0, s.jsx)(s.Fragment, {
              children: (0, s.jsxs)(n, {
                ...c,
                className: i,
                size: `lg`,
                iconSize: `sm`,
                children: [u, r],
              }),
            }),
          ],
        })),
        (t[7] = r),
        (t[8] = i),
        (t[9] = c),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = i()), r(), (s = t()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=page-header-button-8eeebfda4589.js.map
