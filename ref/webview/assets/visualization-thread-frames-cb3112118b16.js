import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  Hj as n,
  KJt as r,
  O5t as i,
  Qcn as a,
  Vht as o,
  Y$t as s,
  ZA as c,
  _7t as l,
  cfn as u,
  eln as d,
  f7t as f,
  m7t as p,
  r1t as m,
  sfn as h,
  vYt as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  Ap as v,
  Dp as y,
  Ep as b,
  Fqt as x,
  Li as S,
  Nqt as C,
  Ri as w,
  Tp as T,
  Xa as E,
  Za as D,
  jp as O,
  kp as k,
} from "./app-initial-69cd8dbddec5.js";
function A(e) {
  let r = (0, I.c)(11),
    { activeThreadId: a } = e,
    o = p(t),
    s = _(v),
    c,
    l;
  (r[0] !== a || r[1] !== o
    ? ((c = () => {
        y(o, `main`, a);
      }),
      (l = [a, o]),
      (r[0] = a),
      (r[1] = o),
      (r[2] = c),
      (r[3] = l))
    : ((c = r[2]), (l = r[3])),
    (0, L.useLayoutEffect)(c, l));
  let u, d;
  (r[4] === o
    ? ((u = r[5]), (d = r[6]))
    : ((u = () =>
        o.watch((e) => {
          let { get: t } = e,
            r = new Set();
          for (let e of t(v)) {
            let a = t(k, e);
            if (a == null || a.anchor != null || t(O, e)) continue;
            let o = t(n, i(a.threadId));
            (o === `needs_resume` || o == null) && r.add(a.threadId);
          }
          for (let e of r) b(o, e);
        })),
      (d = [o]),
      (r[4] = o),
      (r[5] = u),
      (r[6] = d)),
    (0, L.useLayoutEffect)(u, d));
  let f;
  r[7] === s ? (f = r[8]) : ((f = s.map(j)), (r[7] = s), (r[8] = f));
  let m;
  return (
    r[9] === f
      ? (m = r[10])
      : ((m = (0, z.jsx)(z.Fragment, { children: f })),
        (r[9] = f),
        (r[10] = m)),
    m
  );
}
function j(e) {
  return (0, z.jsx)(M, { frameId: e }, e);
}
function M(e) {
  let t = (0, I.c)(2),
    { frameId: n } = e,
    r = l(k, n);
  if (r == null) return null;
  let i;
  return (
    t[0] === r
      ? (i = t[1])
      : ((i = (0, z.jsx)(N, { frame: r })), (t[0] = r), (t[1] = i)),
    i
  );
}
function N(e) {
  let t = (0, I.c)(20),
    { frame: n } = e,
    r = l(O, n.sandboxId),
    i;
  t[0] === n.sandboxId
    ? (i = t[1])
    : ((i = F.bind(null, n.sandboxId)), (t[0] = n.sandboxId), (t[1] = i));
  let [a] = (0, L.useState)(i),
    c,
    u;
  (t[2] !== n.anchor || t[3] !== a
    ? ((c = () => {
        let e = n.anchor;
        if (e == null) {
          a.remove();
          return;
        }
        return (
          a.parentElement !== e && e.appendChild(a),
          () => {
            a.parentElement === e && a.remove();
          }
        );
      }),
      (u = [n.anchor, a]),
      (t[2] = n.anchor),
      (t[3] = a),
      (t[4] = c),
      (t[5] = u))
    : ((c = t[4]), (u = t[5])),
    (0, L.useLayoutEffect)(c, u));
  let d;
  t[6] !== n.fragment || t[7] !== n.sandboxId || t[8] !== n.variant
    ? ((d =
        n.variant === `live` && n.fragment != null
          ? `${n.sandboxId}-${o(n.fragment)}`
          : `${n.sandboxId}-${n.fragment == null ? `unavailable` : `loaded`}`),
      (t[6] = n.fragment),
      (t[7] = n.sandboxId),
      (t[8] = n.variant),
      (t[9] = d))
    : (d = t[9]);
  let f = r && n.isActive && n.anchor != null,
    p;
  t[10] !== n || t[11] !== d || t[12] !== f
    ? ((p = (0, z.jsx)(S, { ...n, isActive: f, scheme: s }, d)),
      (t[10] = n),
      (t[11] = d),
      (t[12] = f),
      (t[13] = p))
    : (p = t[13]);
  let m;
  t[14] !== n.fragment || t[15] !== p
    ? ((m = (0, z.jsx)(C, {
        fallback: P,
        name: `VisualizationSandbox`,
        resetKey: n.fragment,
        children: p,
      })),
      (t[14] = n.fragment),
      (t[15] = p),
      (t[16] = m))
    : (m = t[16]);
  let h;
  return (
    t[17] !== a || t[18] !== m
      ? ((h = (0, R.createPortal)(m, a)), (t[17] = a), (t[18] = m), (t[19] = h))
      : (h = t[19]),
    h
  );
}
function P(e) {
  return (0, z.jsx)(E, { onRetry: () => e.resetError() });
}
function F(e) {
  let t = document.createElement(`div`);
  return (
    (t.className = `flow-root`),
    (t.dataset.visualizationThreadFrame = e),
    t
  );
}
var I, L, R, z;
function B() {
  return (B = e(() => {
    ((I = h()),
      f(),
      g(),
      m(),
      (L = u()),
      (R = a()),
      c(),
      x(),
      D(),
      r(),
      T(),
      w(),
      (z = d()));
  }))();
}
B();
export { A as VisualizationThreadFrames };
//# sourceMappingURL=visualization-thread-frames-cb3112118b16.js.map
