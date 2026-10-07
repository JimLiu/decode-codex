import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  Ckn as a,
  JOn as o,
  XOn as s,
  ckn as c,
} from "./app-initial-69cd8dbddec5.js";
import { ns as l, ts as u } from "./app-primary-1a9a7a89414a.js";
function d(e) {
  let t = c(e);
  return t == null ? null : (o(t) ?? null);
}
function f() {
  return (f = e(() => {
    (a(), s());
  }))();
}
function p(e) {
  let n = (0, m.c)(8),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ className: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] === r
    ? (a = n[4])
    : ((a = t(`cursor-interaction`, r)), (n[3] = r), (n[4] = a));
  let o;
  return (
    n[5] !== i || n[6] !== a
      ? ((o = (0, h.jsx)(u, {
          ...i,
          className: a,
          initiator: `markdown_link_click`,
        })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = o))
      : (o = n[7]),
    o
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = i()), n(), l(), (h = r()));
  }))();
}
export { f as i, g as n, d as r, p as t };
//# sourceMappingURL=inline-link-8e4462d9874b.js.map
