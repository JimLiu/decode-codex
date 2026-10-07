import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(8),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ className: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] === r
    ? (a = n[4])
    : ((a = t(
        `flex h-full min-w-0 items-center gap-1 px-2 text-codex-description`,
        r,
      )),
      (n[3] = r),
      (n[4] = a));
  let c;
  return (
    n[5] !== i || n[6] !== a
      ? ((c = (0, s.jsx)(`div`, { className: a, ...i })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = c))
      : (c = n[7]),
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
//# sourceMappingURL=toolbar-row-3ff377c7256f.js.map
