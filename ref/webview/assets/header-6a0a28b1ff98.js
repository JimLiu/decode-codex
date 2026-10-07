import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  eln as t,
  f7t as n,
  sfn as r,
  y7t as i,
} from "./app-shared-122c56612a72.js";
import { Am as a, Nm as o } from "./app-initial-69cd8dbddec5.js";
import { n as s, r as c } from "./scope-57fe71b1fe81.js";
function l(e) {
  let t = (0, d.c)(7),
    n,
    r;
  if (
    (t[0] === e
      ? ((n = t[1]), (r = t[2]))
      : (({ enabled: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r)),
    !n)
  ) {
    let e;
    return (
      t[3] === r
        ? (e = t[4])
        : ((e = (0, f.jsx)(a, { ...r })), (t[3] = r), (t[4] = e)),
      e
    );
  }
  let i;
  return (
    t[5] === r
      ? (i = t[6])
      : ((i = (0, f.jsx)(u, { ...r })), (t[5] = r), (t[6] = i)),
    i
  );
}
function u(e) {
  let t = (0, d.c)(3),
    n = i(c),
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = (0, f.jsx)(a, { ...e, versionHistory: n })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
var d, f;
function p() {
  return (p = e(() => {
    ((d = r()), n(), o(), s(), (f = t()));
  }))();
}
export { p as n, l as t };
//# sourceMappingURL=header-6a0a28b1ff98.js.map
