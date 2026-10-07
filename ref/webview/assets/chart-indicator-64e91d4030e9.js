import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  Gvt as n,
  Hcn as r,
  Hdn as i,
  LE as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Q3 as u,
  RE as d,
  Rdn as f,
  Rin as p,
  Ucn as m,
  _7t as h,
  aJt as g,
  cfn as _,
  dYt as v,
  eln as y,
  f7t as b,
  i6 as x,
  ms as S,
  ps as C,
  sfn as w,
  uYt as T,
  udn as E,
  vtt as D,
} from "./app-shared-122c56612a72.js";
import {
  Kkn as O,
  Wxn as k,
  nZt as A,
  tZt as j,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as M,
  t as N,
} from "./thread-scroll-controller-context-value-de2c61d97741.js";
import { r as P, t as F } from "./contracts-d83307d0e4fe.js";
function I(e) {
  let n = (0, q.c)(21),
    { conversationId: r } = e,
    i = h(O, r),
    a;
  if (n[0] !== i) {
    let e = Object.values(i ?? {}).find(z);
    ((a = X.safeParse(e?.message?.metadata)), (n[0] = i), (n[1] = a));
  } else a = n[1];
  let o = a,
    s = (0, J.useSyncExternalStore)(K, G, R),
    c;
  n[2] !== r || n[3] !== i || n[4] !== s
    ? ((c =
        (r == null ? s : null) ??
        (Object.values(i ?? {}).some(L)
          ? (window.__oaiEpicNativeLaunch?.get() ?? null)
          : null)),
      (n[2] = r),
      (n[3] = i),
      (n[4] = s),
      (n[5] = c))
    : (c = n[5]);
  let l = c,
    u;
  n[6] === l
    ? (u = n[7])
    : ((u = l == null ? null : window.__oaiEpicNativeLaunch?.destination()),
      (n[6] = l),
      (n[7] = u));
  let d;
  n[8] === u
    ? (d = n[9])
    : ((d = [`epic-launch-preview`, u]), (n[8] = u), (n[9] = d));
  let f = l != null && !o.success,
    p;
  n[10] === l
    ? (p = n[11])
    : ((p = () =>
        t.safePost(`/epic/native-launch/resolve`, {
          requestBody: { snapshot: l ?? `` },
        })),
      (n[10] = l),
      (n[11] = p));
  let m;
  n[12] !== d || n[13] !== f || n[14] !== p
    ? ((m = {
        queryKey: d,
        enabled: f,
        queryFn: p,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
      }),
      (n[12] = d),
      (n[13] = f),
      (n[14] = p),
      (n[15] = m))
    : (m = n[15]);
  let { data: g, isError: _ } = v(m),
    y = o.success ? o.data.epic_patient_label : g?.patient_label,
    b = o.success ? o.data.epic_encounter_label : g?.encounter_label;
  if ((!o.success && l == null) || (y == null && (!_ || o.success)))
    return null;
  let x = _ && !o.success,
    S;
  return (
    n[16] !== r || n[17] !== b || n[18] !== y || n[19] !== x
      ? ((S = (0, Y.jsx)(B, { patient: y, encounter: b, unavailable: x }, r)),
        (n[16] = r),
        (n[17] = b),
        (n[18] = y),
        (n[19] = x),
        (n[20] = S))
      : (S = n[20]),
    S
  );
}
function L(e) {
  return (
    e.message?.id != null &&
    window.__oaiEpicNativeLaunch?.ownsMessage(e.message.id)
  );
}
function R() {
  return null;
}
function z(e) {
  return X.safeParse(e.message?.metadata).success;
}
function B(e) {
  let t = (0, q.c)(11),
    n = (0, J.useContext)(N),
    [i] = (0, J.useState)(U),
    a;
  t[0] !== n || t[1] !== i
    ? ((a = (e) =>
        n == null
          ? H
          : n.addScrollListener(() => {
              let t = n.getScrollElement();
              t != null && (i.update(g(t)), e());
            })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o = (0, J.useSyncExternalStore)(a, i.getSnapshot, V),
    s =
      o &&
      `sticky top-[calc(-1*var(--thread-content-top-inset,0px))] pt-(--thread-sticky-header-top,0px) pb-3`,
    c;
  t[3] === s
    ? (c = t[4])
    : ((c = r(`z-10 bg-surface`, s)), (t[3] = s), (t[4] = c));
  let l;
  t[5] !== e || t[6] !== o
    ? ((l = (0, Y.jsx)(W, { ...e, scrolled: o })),
      (t[5] = e),
      (t[6] = o),
      (t[7] = l))
    : (l = t[7]);
  let u;
  return (
    t[8] !== c || t[9] !== l
      ? ((u = (0, Y.jsx)(`div`, { className: c, children: l })),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
function V() {
  return !1;
}
function H() {}
function U() {
  let e = !1;
  return {
    getSnapshot: () => e,
    update: (t) => {
      t <= 1 ? (e = !1) : t > 128 && (e = !0);
    },
  };
}
function W(e) {
  let t = (0, q.c)(29),
    { patient: n, encounter: i, unavailable: c, scrolled: l } = e,
    d = c !== void 0 && c,
    f = l !== void 0 && l,
    m = p(),
    [h, g] = (0, J.useState)(!1),
    [_, v] = (0, J.useState)(f);
  _ !== f && (v(f), g(!1));
  let y = f && !h;
  if (n == null && !d) return null;
  if (d) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(j, {
            density: `compact`,
            content: (0, Y.jsx)(s, {
              id: `epic.chart.unavailable`,
              defaultMessage: `Reopen ChatGPT from the patient’s chart in Epic to continue`,
              description: `Recovery guidance above a new chart conversation when its Epic launch has expired or cannot be loaded`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let b;
  t[1] !== y || t[2] !== h || t[3] !== m || t[4] !== f
    ? ((b = f
        ? (0, Y.jsx)(o, {
            "aria-expanded": !y,
            "aria-label": y
              ? m.formatMessage({
                  id: `epic.chart.button.expand`,
                  defaultMessage: `Expand patient context`,
                  description: `Accessible label for the arrow in the compact patient context banner of an Epic-launched chat. Expands the banner to show its attachment confirmation. Patient and encounter details remain visible in either state. Keep concise.`,
                })
              : m.formatMessage({
                  id: `epic.chart.button.collapse`,
                  defaultMessage: `Collapse patient context`,
                  description: `Accessible label for the arrow in the expanded patient context banner of an Epic-launched chat. Returns it to a compact row while keeping patient and encounter details visible. Keep concise.`,
                }),
            color: `ghost`,
            size: `icon`,
            onClick: () => g(!h),
            children: (0, Y.jsx)(x, { className: y ? void 0 : `rotate-180` }),
          })
        : void 0),
      (t[1] = y),
      (t[2] = h),
      (t[3] = m),
      (t[4] = f),
      (t[5] = b))
    : (b = t[5]);
  let C = y && `hidden`,
    w;
  t[6] === C
    ? (w = t[7])
    : ((w = r(`flex items-center gap-1 text-xs text-secondary select-none`, C)),
      (t[6] = C),
      (t[7] = w));
  let T, E;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Y.jsx)(u, {})),
      (E = (0, Y.jsx)(s, {
        id: `epic.chart.context.attached`,
        defaultMessage: `Patient context attached`,
        description: `Small status above patient details in an Epic-launched conversation. The selected patient context has been validated and attached for this conversation; this does not mean the full chart has been fetched. Keep the label concise.`,
      })),
      (t[8] = T),
      (t[9] = E))
    : ((T = t[8]), (E = t[9]));
  let D;
  t[10] === w
    ? (D = t[11])
    : ((D = (0, Y.jsxs)(`div`, { className: w, children: [T, E] })),
      (t[10] = w),
      (t[11] = D));
  let O;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Y.jsx)(a, { asset: S, className: `shrink-0 text-secondary` })),
      (t[12] = O))
    : (O = t[12]);
  let k = y ? `flex-row flex-wrap items-center gap-x-4` : `flex-col`,
    A;
  t[13] === k
    ? (A = t[14])
    : ((A = r(`flex min-w-0 gap-1`, k)), (t[13] = k), (t[14] = A));
  let M;
  t[15] === n
    ? (M = t[16])
    : ((M = (0, Y.jsx)(`span`, {
        className: `font-medium wrap-break-word`,
        children: n,
      })),
      (t[15] = n),
      (t[16] = M));
  let N;
  t[17] === i
    ? (N = t[18])
    : ((N =
        i == null
          ? null
          : (0, Y.jsx)(`span`, {
              className: `wrap-break-word text-secondary`,
              children: i,
            })),
      (t[17] = i),
      (t[18] = N));
  let P;
  t[19] !== A || t[20] !== M || t[21] !== N
    ? ((P = (0, Y.jsxs)(`div`, {
        className: `flex min-w-0 items-start gap-3`,
        children: [O, (0, Y.jsxs)(`div`, { className: A, children: [M, N] })],
      })),
      (t[19] = A),
      (t[20] = M),
      (t[21] = N),
      (t[22] = P))
    : (P = t[22]);
  let F;
  t[23] !== P || t[24] !== D
    ? ((F = (0, Y.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-2`,
        children: [D, P],
      })),
      (t[23] = P),
      (t[24] = D),
      (t[25] = F))
    : (F = t[25]);
  let I;
  return (
    t[26] !== F || t[27] !== b
      ? ((I = (0, Y.jsx)(j, {
          density: `compact`,
          trailingAction: b,
          content: F,
        })),
        (t[26] = F),
        (t[27] = b),
        (t[28] = I))
      : (I = t[28]),
    I
  );
}
function G() {
  return window.__oaiEpicNativeLaunch?.pending() ?? null;
}
function K(e) {
  return (
    window.addEventListener(F, e),
    () => window.removeEventListener(F, e)
  );
}
var q, J, Y, X;
function Z() {
  return (Z = e(() => {
    ((q = w()),
      C(),
      T(),
      m(),
      b(),
      (J = _()),
      c(),
      E(),
      n(),
      k(),
      A(),
      l(),
      d(),
      D(),
      M(),
      P(),
      (Y = y()),
      (X = f({
        epic_patient_label: i(),
        epic_encounter_label: i().nullable().optional(),
      })));
  }))();
}
Z();
export { I as EpicChartIndicator };
//# sourceMappingURL=chart-indicator-64e91d4030e9.js.map
