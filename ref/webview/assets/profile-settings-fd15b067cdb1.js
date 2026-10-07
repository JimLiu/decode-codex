import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GMt as t,
  HMt as n,
  Hcn as r,
  KT as i,
  Ucn as a,
  WMt as o,
  cfn as s,
  eln as c,
  qT as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import {
  GD as d,
  WD as f,
  aO as p,
  c9 as m,
  cO as h,
  l9 as g,
  lO as _,
  mFn as v,
  pFn as y,
  sO as b,
  u9 as x,
} from "./app-initial-69cd8dbddec5.js";
import { n as S, t as C } from "./profile-aa129b4a5f90.js";
function w(e) {
  let n = (0, E.c)(4),
    { today: r } = e,
    i = (0, D.useContext)(h)?.slateLayout === !0,
    a = o(`998088620`),
    s = o(`2998660035`),
    c = t(`998088620`),
    l = t(`2998660035`);
  if (c || l) return null;
  let u = a && s,
    d;
  return (
    n[0] !== i || n[1] !== u || n[2] !== r
      ? ((d = (0, O.jsx)(C, {
          today: r,
          isProfileV2Enabled: u,
          useSlateSettingsControls: i,
          redirectToUsername: !1,
          Layout: T,
        })),
        (n[0] = i),
        (n[1] = u),
        (n[2] = r),
        (n[3] = d))
      : (d = n[3]),
    d
  );
}
function T(e) {
  let t = (0, E.c)(41),
    {
      children: n,
      header: i,
      isEditPaneOpen: a,
      isProfileV2Enabled: o,
      isError: s,
      ref: c,
      scrollRef: u,
    } = e,
    [d, _] = (0, D.useState)(!1),
    v = (0, D.useContext)(h);
  l(y);
  let b = o && v?.slateLayout === !0,
    x = b && !1,
    S;
  t[0] !== i || t[1] !== s || t[2] !== d || t[3] !== x
    ? ((S = x
        ? (0, O.jsxs)(`div`, {
            className: r(
              `sticky top-0 z-30 mx-auto flex w-full max-w-3xl flex-wrap items-center gap-x-4 border-b bg-surface px-panel pt-0.5`,
              d ? `border-subtle dark:border-default` : `border-transparent`,
            ),
            children: [
              (0, O.jsx)(`h1`, {
                className: `flex min-h-12 min-w-max grow-[999] items-center ps-8 text-lg font-medium text-default select-none`,
                children: (0, O.jsx)(f, { slug: `profile` }),
              }),
              !s && i,
            ],
          })
        : null),
      (t[0] = i),
      (t[1] = s),
      (t[2] = d),
      (t[3] = x),
      (t[4] = S))
    : (S = t[4]);
  let C = S;
  if (s) {
    let e = x ? null : i,
      r;
    return (
      t[5] !== n || t[6] !== C || t[7] !== e
        ? ((r = (0, O.jsxs)(p, {
            contentClassName: `h-full justify-center`,
            fullWidth: !0,
            backSlot: e,
            children: [C, n],
          })),
          (t[5] = n),
          (t[6] = C),
          (t[7] = e),
          (t[8] = r))
        : (r = t[8]),
      r
    );
  }
  let w = a && `@max-2xl:hidden`,
    T;
  t[9] === w
    ? (T = t[10])
    : ((T = r(
        `relative flex h-full min-h-0 min-w-0 flex-1 flex-col electron:overflow-hidden electron:bg-surface windows:rounded-tl-lg`,
        w,
      )),
      (t[9] = w),
      (t[10] = T));
  let k;
  t[11] !== i || t[12] !== b || t[13] !== x
    ? ((k =
        !b &&
        !x &&
        (0, O.jsx)(`div`, {
          className: `flex items-center px-panel draggable electron:h-toolbar extension:h-toolbar-sm`,
          children: i,
        })),
      (t[11] = i),
      (t[12] = b),
      (t[13] = x),
      (t[14] = k))
    : (k = t[14]);
  let A;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = !1), (t[15] = A))
    : (A = t[15]);
  let j = b && `pb-panel`,
    M = !b && `p-panel`,
    N;
  t[16] !== j || t[17] !== M
    ? ((N = r(`flex-1 scrollbar-stable overflow-y-auto`, j, M)),
      (t[16] = j),
      (t[17] = M),
      (t[18] = N))
    : (N = t[18]);
  let P;
  t[19] === x
    ? (P = t[20])
    : ((P = x ? (e) => _(e.currentTarget.scrollTop > 0) : void 0),
      (t[19] = x),
      (t[20] = P));
  let F;
  t[21] !== i || t[22] !== b || t[23] !== x
    ? ((F =
        b &&
        !x &&
        (0, O.jsx)(m, {
          className: `max-w-3xl`,
          showDivider: !1,
          sticky: !1,
          title: (0, O.jsx)(`h1`, {
            className: `heading-xl text-default select-none`,
            children: (0, O.jsx)(f, { slug: `profile` }),
          }),
          actions: (0, O.jsx)(g, { search: null, actions: i }),
        })),
      (t[21] = i),
      (t[22] = b),
      (t[23] = x),
      (t[24] = F))
    : (F = t[24]);
  let I = b && !x ? `pt-panel` : void 0,
    L = b ? `max-w-3xl px-panel pt-panel` : `max-w-[732px] pt-12`,
    R;
  t[25] !== n || t[26] !== I || t[27] !== L
    ? ((R = (0, O.jsx)(p, {
        embedded: !0,
        fullWidth: !0,
        className: I,
        contentClassName: L,
        children: n,
      })),
      (t[25] = n),
      (t[26] = I),
      (t[27] = L),
      (t[28] = R))
    : (R = t[28]);
  let z;
  t[29] !== C ||
  t[30] !== u ||
  t[31] !== F ||
  t[32] !== R ||
  t[33] !== N ||
  t[34] !== P
    ? ((z = (0, O.jsxs)(`div`, {
        ref: u,
        className: N,
        onScroll: P,
        children: [C, F, R],
      })),
      (t[29] = C),
      (t[30] = u),
      (t[31] = F),
      (t[32] = R),
      (t[33] = N),
      (t[34] = P),
      (t[35] = z))
    : (z = t[35]);
  let B;
  return (
    t[36] !== c || t[37] !== z || t[38] !== T || t[39] !== k
      ? ((B = (0, O.jsxs)(`div`, {
          ref: c,
          className: T,
          children: [k, A, z],
        })),
        (t[36] = c),
        (t[37] = z),
        (t[38] = T),
        (t[39] = k),
        (t[40] = B))
      : (B = t[40]),
    B
  );
}
var E, D, O;
function k() {
  return (k = e(() => {
    ((E = u()),
      a(),
      (D = s()),
      v(),
      x(),
      i(),
      b(),
      _(),
      d(),
      n(),
      S(),
      (O = c()));
  }))();
}
k();
export { w as ProfileSettings };
//# sourceMappingURL=profile-settings-fd15b067cdb1.js.map
