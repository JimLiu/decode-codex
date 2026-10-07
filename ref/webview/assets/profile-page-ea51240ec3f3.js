import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  IT as n,
  Stn as r,
  Ucn as i,
  Y5t as a,
  cfn as o,
  dtn as s,
  eln as c,
  ftn as l,
  i7t as u,
  jT as d,
  n7t as f,
  s7t as p,
  sfn as m,
  xtn as h,
} from "./app-shared-122c56612a72.js";
import { bHt as g, xHt as _ } from "./app-initial-69cd8dbddec5.js";
import { n as v, t as y } from "./profile-aa129b4a5f90.js";
import { nt as b, t as x } from "./src-fedac4a6fc4d.js";
import { l as S, u as C } from "./username-validation-ce0f39e9eb31.js";
function w(e) {
  let t = (0, E.c)(14),
    { today: n } = e,
    r = u(),
    { username: i } = p(),
    a = f(),
    o;
  t[0] !== a || t[1] !== i
    ? ((o = S(a, i)), (t[0] = a), (t[1] = i), (t[2] = o))
    : (o = t[2]);
  let s = o,
    c = s.profileVisitKey,
    l;
  t[3] === a.search
    ? (l = t[4])
    : ((l = new URLSearchParams(a.search).get(`preview`)),
      (t[3] = a.search),
      (t[4] = l));
  let d = l === `true`,
    m;
  t[5] !== r || t[6] !== s
    ? ((m = (e) => {
        r(e == null ? `/profile` : `/u/${encodeURIComponent(e)}`, {
          replace: !0,
          state: s,
        });
      }),
      (t[5] = r),
      (t[6] = s),
      (t[7] = m))
    : (m = t[7]);
  let h;
  return (
    t[8] !== d || t[9] !== m || t[10] !== n || t[11] !== i || t[12] !== s
      ? ((h = (0, O.jsx)(
          y,
          {
            visit: s,
            today: n,
            username: i,
            preview: d,
            onUsernameChanged: m,
            isProfileV2Enabled: !0,
            rightAlignHeaderControls: !0,
            redirectToUsername: !0,
            Layout: T,
          },
          c,
        )),
        (t[8] = d),
        (t[9] = m),
        (t[10] = n),
        (t[11] = i),
        (t[12] = s),
        (t[13] = h))
      : (h = t[13]),
    h
  );
}
function T(e) {
  let n = (0, E.c)(28),
    { children: i, header: a, isEditPaneOpen: o, ref: s, scrollRef: c } = e,
    [u, f] = (0, D.useState)(!1),
    p = l(),
    m;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, O.jsx)(g.MainContentLayout, { layout: `full-bleed` })),
      (n[0] = m))
    : (m = n[0]);
  let h = u
      ? `border-subtle bg-surface/80 backdrop-blur-xl dark:border-default`
      : `border-transparent`,
    _;
  n[1] === h
    ? (_ = n[2])
    : ((_ = t(
        `relative z-30 shrink-0 border-b browser:max-md:[&_[data-app-shell-header-toolbar]]:h-auto browser:max-md:[&_[data-app-shell-header-toolbar]]:min-h-toolbar`,
        h,
      )),
      (n[1] = h),
      (n[2] = _));
  let v = +!!p,
    y;
  n[3] === v ? (y = n[4]) : ((y = { opacity: v }), (n[3] = v), (n[4] = y));
  let x = +!o,
    S;
  n[5] === x ? (S = n[6]) : ((S = { opacity: x }), (n[5] = x), (n[6] = S));
  let C = p ? 0 : 150 / 1e3,
    w;
  n[7] === C
    ? (w = n[8])
    : ((w = { duration: C, ease: d }), (n[7] = C), (n[8] = w));
  let T;
  n[9] !== a || n[10] !== o || n[11] !== y || n[12] !== S || n[13] !== w
    ? ((T = (0, O.jsx)(g.HeaderToolbar, {
        children: (0, O.jsx)(r.div, {
          className: `flex w-full min-w-0 browser:max-md:ps-[calc(var(--app-shell-titlebar-left-inset)-var(--spacing)*2)]`,
          "aria-hidden": o,
          inert: o,
          initial: y,
          animate: S,
          transition: w,
          children: a,
        }),
      })),
      (n[9] = a),
      (n[10] = o),
      (n[11] = y),
      (n[12] = S),
      (n[13] = w),
      (n[14] = T))
    : (T = n[14]);
  let k;
  n[15] !== T || n[16] !== _
    ? ((k = (0, O.jsx)(g.Header, { className: _, inline: !0, children: T })),
      (n[15] = T),
      (n[16] = _),
      (n[17] = k))
    : (k = n[17]);
  let A;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (e) => f(e.currentTarget.scrollTop > 0)), (n[18] = A))
    : (A = n[18]);
  let j;
  n[19] === i
    ? (j = n[20])
    : ((j = (0, O.jsx)(`div`, {
        className: `-mt-[var(--height-toolbar)]`,
        children: (0, O.jsx)(b, { children: i }),
      })),
      (n[19] = i),
      (n[20] = j));
  let M;
  n[21] !== c || n[22] !== j
    ? ((M = (0, O.jsx)(`div`, {
        ref: c,
        className: `min-h-0 flex-1 scrollbar-stable overflow-y-auto`,
        onScroll: A,
        children: j,
      })),
      (n[21] = c),
      (n[22] = j),
      (n[23] = M))
    : (M = n[23]);
  let N;
  return (
    n[24] !== s || n[25] !== k || n[26] !== M
      ? ((N = (0, O.jsxs)(O.Fragment, {
          children: [
            m,
            (0, O.jsxs)(`div`, {
              ref: s,
              className: `relative flex h-full min-h-0 min-w-0 flex-1 flex-col bg-surface`,
              children: [k, M],
            }),
          ],
        })),
        (n[24] = s),
        (n[25] = k),
        (n[26] = M),
        (n[27] = N))
      : (N = n[27]),
    N
  );
}
var E, D, O;
function k() {
  return (k = e(() => {
    ((E = m()),
      x(),
      i(),
      h(),
      s(),
      (D = o()),
      a(),
      _(),
      C(),
      v(),
      n(),
      (O = c()));
  }))();
}
k();
export { w as ProfilePage };
//# sourceMappingURL=profile-page-ea51240ec3f3.js.map
