import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Qcn as n,
  Ucn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./image-edit-toolbar-2aedf6299baf.js";
function c(e) {
  let n = (0, l.c)(15),
    { children: r, container: i, ref: a, zoom: o } = e,
    c =
      i == null &&
      `absolute start-button-toolbar-inline top-1/2 z-30 -translate-y-1/2`,
    f;
  n[0] === c
    ? (f = n[1])
    : ((f = t(`pointer-events-none`, c)), (n[0] = c), (n[1] = f));
  let p;
  n[2] !== i || n[3] !== o
    ? ((p = i == null ? { zoom: o } : void 0),
      (n[2] = i),
      (n[3] = o),
      (n[4] = p))
    : (p = n[4]);
  let m;
  n[5] === r
    ? (m = n[6])
    : ((m = (0, d.jsx)(s, { className: `pointer-events-auto`, children: r })),
      (n[5] = r),
      (n[6] = m));
  let h;
  n[7] !== a || n[8] !== f || n[9] !== p || n[10] !== m
    ? ((h = (0, d.jsx)(`div`, {
        ref: a,
        className: f,
        style: p,
        "data-annotation-control": ``,
        children: m,
      })),
      (n[7] = a),
      (n[8] = f),
      (n[9] = p),
      (n[10] = m),
      (n[11] = h))
    : (h = n[11]);
  let g = h,
    _;
  return (
    n[12] !== i || n[13] !== g
      ? ((_ = i == null ? g : (0, u.createPortal)(g, i)),
        (n[12] = i),
        (n[13] = g),
        (n[14] = _))
      : (_ = n[14]),
    _
  );
}
var l, u, d;
function f() {
  return (f = e(() => {
    ((l = a()), r(), (u = n()), o(), (d = i()));
  }))();
}
export { f as n, c as t };
//# sourceMappingURL=image-edit-size-control-b54bdd4011cc.js.map
