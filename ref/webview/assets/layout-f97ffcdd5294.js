import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Hst as n,
  LE as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  QT as c,
  RE as l,
  Rin as u,
  Ucn as d,
  Ust as f,
  XT as p,
  eln as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let n = (0, w.c)(10),
    r,
    i,
    a;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]))
    : (({ className: r, viewMode: a, ...i } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a));
  let o =
      a === `list`
        ? `col-span-full grid-cols-subgrid p-3`
        : `grid-rows-[auto_auto] border border-subtle bg-primary-soft-alpha`,
    s;
  n[4] !== r || n[5] !== o
    ? ((s = t(
        `relative grid min-w-0 items-center overflow-hidden rounded-xl hover:bg-background-primary-ghost-hover/50`,
        o,
        r,
      )),
      (n[4] = r),
      (n[5] = o),
      (n[6] = s))
    : (s = n[6]);
  let c;
  return (
    n[7] !== i || n[8] !== s
      ? ((c = (0, T.jsx)(`div`, { className: s, ...i })),
        (n[7] = i),
        (n[8] = s),
        (n[9] = c))
      : (c = n[9]),
    c
  );
}
function _(e) {
  let n = (0, w.c)(14),
    r,
    i,
    a,
    o,
    s;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]), (o = n[4]), (s = n[5]))
    : (({ children: r, className: i, aspectRatio: o, viewMode: s, ...a } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = o),
      (n[5] = s));
  let c = o === void 0 ? `square` : o,
    l = s === `list` ? `h-[50px] w-20` : `w-full`,
    u =
      s === `grid` && (c === `landscape` ? `aspect-230/150` : `aspect-square`),
    d;
  n[6] !== i || n[7] !== l || n[8] !== u
    ? ((d = t(`relative shrink-0 overflow-hidden`, l, u, i)),
      (n[6] = i),
      (n[7] = l),
      (n[8] = u),
      (n[9] = d))
    : (d = n[9]);
  let f;
  return (
    n[10] !== r || n[11] !== a || n[12] !== d
      ? ((f = (0, T.jsx)(`div`, { className: d, ...a, children: r })),
        (n[10] = r),
        (n[11] = a),
        (n[12] = d),
        (n[13] = f))
      : (f = n[13]),
    f
  );
}
function v(e) {
  let n = (0, w.c)(10),
    r,
    i,
    a;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]))
    : (({ className: r, viewMode: a, ...i } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a));
  let o = a === `list` ? `text-sm leading-5` : `text-xs leading-[18px]`,
    s;
  n[4] !== r || n[5] !== o
    ? ((s = t(`truncate font-medium text-default`, o, r)),
      (n[4] = r),
      (n[5] = o),
      (n[6] = s))
    : (s = n[6]);
  let c;
  return (
    n[7] !== i || n[8] !== s
      ? ((c = (0, T.jsx)(`div`, { className: s, ...i })),
        (n[7] = i),
        (n[8] = s),
        (n[9] = c))
      : (c = n[9]),
    c
  );
}
function y(e) {
  let n = (0, w.c)(8),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ className: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] === r
    ? (a = n[4])
    : ((a = t(`text-xs leading-[18px] text-secondary`, r)),
      (n[3] = r),
      (n[4] = a));
  let o;
  return (
    n[5] !== i || n[6] !== a
      ? ((o = (0, T.jsx)(`div`, { className: a, ...i })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = o))
      : (o = n[7]),
    o
  );
}
function b(e) {
  let t = (0, w.c)(5),
    { actions: n, children: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, T.jsx)(`div`, {
        className: `pointer-events-auto relative z-10 flex items-center gap-1 pe-2`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  return (
    t[2] !== r || t[3] !== i
      ? ((a = (0, T.jsxs)(`div`, {
          className: `pointer-events-none relative z-10 grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center border-t border-subtle`,
          children: [r, i],
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function x(e) {
  let t = (0, w.c)(11),
    { disabled: o, itemName: s, onContinue: c, viewMode: l } = e,
    d = o !== void 0 && o,
    f = u(),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, T.jsx)(a, {
        id: `appgenPage.libraryItem.continueChat.tooltip`,
        defaultMessage: `Continue chat`,
        description: `Tooltip for continuing work on a Library item in chat`,
      })),
      (t[0] = m))
    : (m = t[0]);
  let h;
  t[1] !== f || t[2] !== s
    ? ((h = f.formatMessage(
        {
          id: `appgenPage.libraryItem.continueChat`,
          defaultMessage: `Continue chat for {itemName}`,
          description: `Accessible label for continuing work on a Library item in chat`,
        },
        { itemName: s },
      )),
      (t[1] = f),
      (t[2] = s),
      (t[3] = h))
    : (h = t[3]);
  let g = l === `grid` ? `ghost` : `ghostTertiary`,
    _ = l === `grid` ? `toolbar` : `composer`,
    v;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, T.jsx)(r, { asset: n })), (t[4] = v))
    : (v = t[4]);
  let y;
  return (
    t[5] !== d || t[6] !== c || t[7] !== h || t[8] !== g || t[9] !== _
      ? ((y = (0, T.jsx)(p, {
          tooltipContent: m,
          children: (0, T.jsx)(i, {
            "aria-label": h,
            color: g,
            disabled: d,
            size: _,
            uniform: !0,
            onClick: c,
            children: v,
          }),
        })),
        (t[5] = d),
        (t[6] = c),
        (t[7] = h),
        (t[8] = g),
        (t[9] = _),
        (t[10] = y))
      : (y = t[10]),
    y
  );
}
function S(e) {
  let n = (0, w.c)(10),
    r,
    i,
    a;
  n[0] === e
    ? ((r = n[1]), (i = n[2]), (a = n[3]))
    : (({ className: r, hideWhenCompact: a, ...i } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a));
  let o = a !== void 0 && a && `[@container_(max-width:620px)]:hidden`,
    s;
  n[4] !== r || n[5] !== o
    ? ((s = t(`ps-4 text-xs leading-[18px] text-secondary`, o, r)),
      (n[4] = r),
      (n[5] = o),
      (n[6] = s))
    : (s = n[6]);
  let c;
  return (
    n[7] !== i || n[8] !== s
      ? ((c = (0, T.jsx)(`div`, { className: s, ...i })),
        (n[7] = i),
        (n[8] = s),
        (n[9] = c))
      : (c = n[9]),
    c
  );
}
function C(e) {
  let n = (0, w.c)(8),
    r,
    i;
  n[0] === e
    ? ((r = n[1]), (i = n[2]))
    : (({ className: r, ...i } = e), (n[0] = e), (n[1] = r), (n[2] = i));
  let a;
  n[3] === r
    ? (a = n[4])
    : ((a = t(
        `pointer-events-auto relative z-10 flex items-center gap-2 ps-4 [@container_(max-width:420px)]:gap-1 [@container_(max-width:420px)]:ps-2`,
        r,
      )),
      (n[3] = r),
      (n[4] = a));
  let o;
  return (
    n[5] !== i || n[6] !== a
      ? ((o = (0, T.jsx)(`div`, { className: a, ...i })),
        (n[5] = i),
        (n[6] = a),
        (n[7] = o))
      : (o = n[7]),
    o
  );
}
var w, T;
function E() {
  return (E = e(() => {
    ((w = h()), f(), d(), o(), s(), l(), c(), (T = m()));
  }))();
}
export {
  g as a,
  S as c,
  _ as i,
  E as l,
  b as n,
  v as o,
  y as r,
  C as s,
  x as t,
};
//# sourceMappingURL=layout-f97ffcdd5294.js.map
