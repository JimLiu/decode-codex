import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  cfn as r,
  eln as i,
  f7t as a,
  m7t as o,
  rdn as s,
  sfn as c,
  tdn as l,
} from "./app-shared-122c56612a72.js";
import {
  Spn as u,
  ixt as d,
  rin as f,
  rxt as p,
  tin as m,
  ypn as h,
} from "./app-initial-69cd8dbddec5.js";
import { r as g, t as _ } from "./create-project-dialog-ae7f8c6b2975.js";
function v(e) {
  let n = (0, b.c)(13),
    r;
  n[0] === e
    ? (r = n[1])
    : ((r = e === void 0 ? {} : e), (n[0] = e), (n[1] = r));
  let { initialRequest: i } = r,
    a = o(t),
    c = d(),
    l = f(),
    [p, m] = (0, x.useState)(i),
    [h, g] = (0, x.useState)(0),
    v;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (e) => {
        (m(e), g(y));
      }),
      (n[2] = v))
    : (v = n[2]);
  let C = v,
    w;
  (n[3] !== c || n[4] !== l || n[5] !== a
    ? ((w = (e) => {
        l && !c && (u({ scope: a, projectType: `remote` }), C(e));
      }),
      (n[3] = c),
      (n[4] = l),
      (n[5] = a),
      (n[6] = w))
    : (w = n[6]),
    s(`open-create-remote-project-modal`, w));
  let T;
  (n[7] !== l || n[8] !== a
    ? ((T = (e) => {
        l &&
          (e.mode !== `pick` && u({ scope: a, projectType: `remote` }), C(e));
      }),
      (n[7] = l),
      (n[8] = a),
      (n[9] = T))
    : (T = n[9]),
    s(`remote-workspace-root-requested`, T));
  let E;
  return (
    n[10] !== h || n[11] !== p
      ? ((E =
          p == null
            ? null
            : (0, S.jsx)(
                _,
                { initialRequest: p, onClose: () => m(void 0) },
                h,
              )),
        (n[10] = h),
        (n[11] = p),
        (n[12] = E))
      : (E = n[12]),
    E
  );
}
function y(e) {
  return e + 1;
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = c()), a(), (x = r()), p(), l(), m(), n(), g(), h(), (S = i()));
  }))();
}
C();
export { v as CreateRemoteProjectModal };
//# sourceMappingURL=remote-workspace-root-dialog-28f4a10a8e7e.js.map
