import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dy as t,
  eln as n,
  ky as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
function a(e) {
  let n = (0, o.c)(7),
    { children: r, content: i, contentId: a, expanded: c } = e,
    l;
  n[0] !== i || n[1] !== a || n[2] !== c
    ? ((l = c ? (0, s.jsx)(`div`, { id: a, className: t, children: i }) : null),
      (n[0] = i),
      (n[1] = a),
      (n[2] = c),
      (n[3] = l))
    : (l = n[3]);
  let u;
  return (
    n[4] !== r || n[5] !== l
      ? ((u = (0, s.jsxs)(`div`, { className: t, children: [r, l] })),
        (n[4] = r),
        (n[5] = l),
        (n[6] = u))
      : (u = n[6]),
    u
  );
}
var o, s;
function c() {
  return (c = e(() => {
    ((o = i()), r(), (s = n()));
  }))();
}
export { c as n, a as t };
//# sourceMappingURL=settings-row-disclosure-e498c3db5b64.js.map
