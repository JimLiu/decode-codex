import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
var a, o;
function s() {
  return (s = e(() => {
    ((a = `_ImageTransparencyBackdrop_edhnb_1`),
      (o = { ImageTransparencyBackdrop: a }));
  }))();
}
function c({ alt: e, className: n, ...r }) {
  return (0, l.jsx)(`img`, {
    ...r,
    alt: e,
    className: t(o.ImageTransparencyBackdrop, n),
  });
}
var l;
function u() {
  return (u = e(() => {
    (n(), s(), (l = r()));
  }))();
}
function d() {
  return (d = e(() => {
    u();
  }))();
}
function f(e) {
  let n = (0, p.c)(8),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ className: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] === r
    ? (a = n[4])
    : ((a = t(
        `shrink-0 cursor-interaction overflow-hidden rounded-[16px] bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-ring`,
        r,
      )),
      (n[3] = r),
      (n[4] = a));
  let o;
  return (
    n[5] !== i || n[6] !== a
      ? ((o = (0, m.jsx)(`button`, { type: `button`, className: a, ...i })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = o))
      : (o = n[7]),
    o
  );
}
var p, m;
function h() {
  return (h = e(() => {
    ((p = i()), n(), (m = r()));
  }))();
}
export { u as a, c as i, h as n, d as r, f as t };
//# sourceMappingURL=generated-image-tile-841756bc5c21.js.map
