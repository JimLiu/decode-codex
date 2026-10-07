import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  cfn as r,
  eln as i,
  sfn as a,
} from "./app-shared-122c56612a72.js";
import { $ht as o, egt as s } from "./app-initial-69cd8dbddec5.js";
import { a as c, i as l } from "./register-pierre-themes-c8b5f9a9419a.js";
import { i as u, n as d, r as f, t as p } from "./file-diff-e453bdb9267b.js";
function m(e) {
  let t = (0, v.c)(2),
    { fileDiff: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, b.jsx)(f, { children: (0, b.jsx)(g, { fileDiff: n }) })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function h(e) {
  let n = (0, v.c)(27),
    { diff: r, displayPath: i, linesAdded: a, linesRemoved: s, onOpen: c } = e,
    [l, u] = (0, y.useState)(!1),
    d;
  n[0] === c
    ? (d = n[1])
    : ((d = (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), c?.(e));
      }),
      (n[0] = c),
      (n[1] = d));
  let f = d,
    m;
  n[2] === i
    ? (m = n[3])
    : ((m = (0, b.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate text-default`,
        children: i,
      })),
      (n[2] = i),
      (n[3] = m));
  let h;
  n[4] !== a || n[5] !== s
    ? ((h = (0, b.jsx)(o, { linesAdded: a, linesRemoved: s })),
      (n[4] = a),
      (n[5] = s),
      (n[6] = h))
    : (h = n[6]);
  let g;
  n[7] !== m || n[8] !== h
    ? ((g = (0, b.jsxs)(`div`, {
        className: `flex h-9 w-full shrink-0 items-center gap-2 border-b border-default bg-surface-elevated-secondary px-4 py-[var(--turn-diff-row-padding-y)] text-start text-size-chat extension:bg-primary-soft`,
        children: [m, h],
      })),
      (n[7] = m),
      (n[8] = h),
      (n[9] = g))
    : (g = n[9]);
  let _;
  n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = () => {
        u(!0);
      }),
      (n[10] = _))
    : (_ = n[10]);
  let x;
  n[11] === r.metadata
    ? (x = n[12])
    : ((x = (0, b.jsx)(`div`, {
        className: `max-h-96 min-h-0 flex-1 overflow-y-auto [contain:layout_paint]`,
        "data-testid": `diff-preview-scroll`,
        children: (0, b.jsx)(p, {
          className: `composer-diff-simple-line relative overflow-clip [contain:content]`,
          diffStyle: `unified`,
          fileDiff: r.metadata,
          hunkSeparators: `simple`,
          onPostRender: _,
        }),
      })),
      (n[11] = r.metadata),
      (n[12] = x));
  let S;
  n[13] !== g || n[14] !== x
    ? ((S = (0, b.jsxs)(b.Fragment, { children: [g, x] })),
      (n[13] = g),
      (n[14] = x),
      (n[15] = S))
    : (S = n[15]);
  let C = S,
    w = !l && `invisible`,
    T = c != null && `cursor-interaction`,
    E;
  n[16] !== w || n[17] !== T
    ? ((E = t(
        `pointer-events-auto flex max-h-full w-full flex-col self-end overflow-hidden rounded-lg border border-default bg-surface-elevated-secondary shadow-xl group-data-[side=bottom]/diff-preview:self-start focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
        w,
        T,
      )),
      (n[16] = w),
      (n[17] = T),
      (n[18] = E))
    : (E = n[18]);
  let D = E;
  if (c == null) {
    let e;
    return (
      n[19] !== D || n[20] !== C
        ? ((e = (0, b.jsx)(`div`, { className: D, children: C })),
          (n[19] = D),
          (n[20] = C),
          (n[21] = e))
        : (e = n[21]),
      e
    );
  }
  let O;
  return (
    n[22] !== D || n[23] !== C || n[24] !== f || n[25] !== c
      ? ((O = (0, b.jsx)(`div`, {
          className: D,
          onClick: c,
          onKeyDown: f,
          role: `button`,
          tabIndex: 0,
          children: C,
        })),
        (n[22] = D),
        (n[23] = C),
        (n[24] = f),
        (n[25] = c),
        (n[26] = O))
      : (O = n[26]),
    O
  );
}
function g(e) {
  let t = (0, v.c)(4),
    { fileDiff: n } = e,
    r = c(),
    i,
    a;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = () => {
          n.cacheKey != null && r?.primeDiffHighlightCache(n).catch(_);
        }),
        (a = [n, r]),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a))
      : ((i = t[2]), (a = t[3])),
    (0, y.useEffect)(i, a),
    null
  );
}
function _() {}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = a()), l(), n(), (y = r()), s(), d(), u(), (b = i()));
  }))();
}
x();
export { m as DiffHighlightPreloader, h as DiffPreviewContent };
//# sourceMappingURL=diff-preview-content-a583b60d5cd8.js.map
