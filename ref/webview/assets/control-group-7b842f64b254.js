import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(5),
    { children: r, className: i } = e,
    a;
  n[0] === i
    ? (a = n[1])
    : ((a = t(`flex items-center gap-2`, i)), (n[0] = i), (n[1] = a));
  let c;
  return (
    n[2] !== r || n[3] !== a
      ? ((c = (0, s.jsx)(`div`, { className: a, children: r })),
        (n[2] = r),
        (n[3] = a),
        (n[4] = c))
      : (c = n[4]),
    c
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = i()), n(), (s = r()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=control-group-7b842f64b254.js.map
