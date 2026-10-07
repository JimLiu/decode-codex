const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-939989c73e2c.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./hooks-settings-model-f200bbc1bcb6.js",
      "./hooks-settings-route-8191acda142e.js",
      "./hooks-settings-copy-8f7f0c0e45ad.js",
      "./hooks-settings-source-label-9a3af527e780.js",
      "./shield-check-bbabe850bc96.js",
      "./hooks-settings-navigation-7012593671fd.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Dqt as r,
  Eg as i,
  IA as a,
  LE as o,
  LTt as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  QT as f,
  Qun as p,
  RE as m,
  RTt as h,
  Rin as g,
  TE as _,
  Tg as v,
  UTt as y,
  VTt as b,
  XT as x,
  ZA as S,
  _7t as C,
  cfn as w,
  eln as T,
  f7t as E,
  kAt as D,
  kqt as O,
  sfn as k,
  wE as A,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import { cjn as M, sjn as N } from "./app-initial-69cd8dbddec5.js";
import { m as P, p as F } from "./hooks-settings-model-f200bbc1bcb6.js";
function I(e) {
  let t = (0, B.c)(9),
    { conversationId: n, hostId: r, cwdOverride: i } = e,
    o = C(a, n),
    c = j(s),
    l = j(h),
    u = i === void 0 ? (o ?? c) : i;
  if ((i !== void 0 && i == null) || (i === void 0 && o == null && l))
    return null;
  if (u == null) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e =
            r === `local`
              ? (0, U.jsx)(U.Fragment, { children: (0, U.jsx)(L, {}) })
              : null),
          (t[0] = r),
          (t[1] = e)),
      e
    );
  }
  let d;
  t[2] !== u || t[3] !== r
    ? ((d = JSON.stringify([r, u])), (t[2] = u), (t[3] = r), (t[4] = d))
    : (d = t[4]);
  let f;
  return (
    t[5] !== u || t[6] !== r || t[7] !== d
      ? ((f = (0, U.jsx)(R, { cwd: u, hostId: r }, d)),
        (t[5] = u),
        (t[6] = r),
        (t[7] = d),
        (t[8] = f))
      : (f = t[8]),
    f
  );
}
function L() {
  let e = (0, B.c)(2),
    { data: t } = j(b),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = t == null ? null : (0, U.jsx)(R, { cwd: t, hostId: r }, t)),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
function R(e) {
  let t = (0, B.c)(28),
    { cwd: n, hostId: r } = e,
    i = g(),
    a;
  t[0] === n ? (a = t[1]) : ((a = [n]), (t[0] = n), (t[1] = a));
  let s;
  t[2] !== r || t[3] !== a
    ? ((s = { hostId: r, cwds: a }), (t[2] = r), (t[3] = a), (t[4] = s))
    : (s = t[4]);
  let { data: u } = C(N, s),
    [d, f] = (0, H.useState)(null),
    p;
  t[5] !== n || t[6] !== u?.data
    ? ((p = (0, V.default)(
        u?.data.flatMap((e) =>
          e.hooks.filter(
            (t) => t.enabled && !t.isManaged && P(t) && e.cwd === n,
          ),
        ) ?? [],
        z,
      )),
      (t[5] = n),
      (t[6] = u?.data),
      (t[7] = p))
    : (p = t[7]);
  let m = p;
  if (m.length === 0 && d == null) return null;
  let h;
  t[8] === m.length
    ? (h = t[9])
    : ((h = (0, U.jsx)(l, {
        id: `composer.hooks.review.tooltip`,
        defaultMessage: `Review hooks · {count, plural, one {# needs approval} other {# need approval}}`,
        description: `Tooltip for the composer action to review hooks that cannot run until approved`,
        values: { count: m.length },
      })),
      (t[8] = m.length),
      (t[9] = h));
  let _;
  t[10] === i
    ? (_ = t[11])
    : ((_ = i.formatMessage({
        id: `composer.hooks.review.label`,
        defaultMessage: `Review hooks`,
        description: `Composer action to review new or changed hooks`,
      })),
      (t[10] = i),
      (t[11] = _));
  let y;
  t[12] === m
    ? (y = t[13])
    : ((y = () => {
        f(m);
      }),
      (t[12] = m),
      (t[13] = y));
  let b, S;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, U.jsx)(o, { asset: v })),
      (S = (0, U.jsx)(`span`, {
        "aria-hidden": !0,
        className: `absolute top-1 right-1 size-1.5 rounded-full bg-yellow`,
      })),
      (t[14] = b),
      (t[15] = S))
    : ((b = t[14]), (S = t[15]));
  let w;
  t[16] !== _ || t[17] !== y
    ? ((w = (0, U.jsxs)(c, {
        "aria-label": _,
        className: `relative`,
        color: `ghost`,
        size: `composer`,
        uniform: !0,
        onClick: y,
        children: [b, S],
      })),
      (t[16] = _),
      (t[17] = y),
      (t[18] = w))
    : (w = t[18]);
  let T;
  t[19] !== h || t[20] !== w
    ? ((T = (0, U.jsx)(x, { tooltipContent: h, children: w })),
      (t[19] = h),
      (t[20] = w),
      (t[21] = T))
    : (T = t[21]);
  let E;
  t[22] !== r || t[23] !== d
    ? ((E =
        d == null
          ? null
          : (0, U.jsx)(W, { hooks: d, hostId: r, onClose: () => f(null) })),
      (t[22] = r),
      (t[23] = d),
      (t[24] = E))
    : (E = t[24]);
  let D;
  return (
    t[25] !== T || t[26] !== E
      ? ((D = (0, U.jsxs)(U.Fragment, { children: [T, E] })),
        (t[25] = T),
        (t[26] = E),
        (t[27] = D))
      : (D = t[27]),
    D
  );
}
function z(e) {
  return e.key;
}
var B, V, H, U, W;
function G() {
  return (G = e(() => {
    ((B = k()),
      i(),
      (V = t(D(), 1)),
      E(),
      (H = w()),
      u(),
      S(),
      d(),
      m(),
      A(),
      f(),
      y(),
      F(),
      M(),
      O(),
      (U = T()),
      n(),
      (W = _(
        async () =>
          (
            await p(
              async () => {
                let { HookReviewDialog: e } = await import(
                  `./dialog-939989c73e2c.js`
                );
                return { HookReviewDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
              import.meta.url,
            )
          ).HookReviewDialog,
      )));
  }))();
}
G();
export { I as ComposerHookReview };
//# sourceMappingURL=button-6b6cfbec5244.js.map
