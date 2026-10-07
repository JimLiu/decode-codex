import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  QMt as r,
  R7t as i,
  cfn as a,
  cft as o,
  eNt as s,
  eln as c,
  f7t as l,
  fz as u,
  oft as d,
  rNt as f,
  rz as p,
  sfn as m,
  tNt as h,
  y7t as g,
} from "./app-shared-122c56612a72.js";
import {
  GFt as _,
  LFt as v,
  RFt as y,
  gen as b,
  men as x,
  vg as S,
  xg as C,
  zFt as w,
} from "./app-initial-69cd8dbddec5.js";
import { Rr as T, zr as E } from "./app-primary-1a9a7a89414a.js";
function D(e, t) {
  e.set(_, t);
}
function O(e) {
  let t = (0, k.c)(7),
    { children: n, onMount: r } = e,
    i;
  (t[0] === r ? (i = t[1]) : ((i = [r]), (t[0] = r), (t[1] = i)),
    (0, A.useLayoutEffect)(r, i));
  let a = g(N),
    o = g(M),
    s = g(y),
    c = s ?? `chatgpt`,
    l = s != null && a,
    u = s != null && o,
    d;
  return (
    t[2] !== n || t[3] !== c || t[4] !== l || t[5] !== u
      ? ((d = (0, j.jsx)(T, {
          activationAction: `click`,
          allowDesktop: !0,
          enabled: l,
          minimumVisibleRatio: 0.5,
          onReadinessChange: D,
          previewEnabled: u,
          product: c,
          side: `end`,
          target: v,
          children: n,
        })),
        (t[2] = n),
        (t[3] = c),
        (t[4] = l),
        (t[5] = u),
        (t[6] = d))
      : (d = t[6]),
    d
  );
}
var k, A, j, M, N;
function P() {
  return (P = e(() => {
    ((k = m()),
      l(),
      (A = a()),
      S(),
      E(),
      w(),
      o(),
      p(),
      x(),
      n(),
      r(),
      (j = c()),
      (M = i(t, ({ get: e }) => {
        if (
          ((e(s, `2200939124`) && e(s, `3085093835`)) ||
            (!e(f) && e(h) != null)) &&
          e(u) !== `loading`
        )
          return e(b);
      })),
      (N = i(t, ({ get: e }) => {
        let t = e(M);
        if (t !== !0) return t;
        let n = e(C);
        return n == null ? !e(d).isError && void 0 : !n;
      })));
  }))();
}
P();
export { O as SpaceHomeTooltipTarget };
//# sourceMappingURL=space-home-tooltip-target-f2f0d1fd035e.js.map
