import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as t,
  HXt as n,
  Hcn as r,
  Oin as i,
  Rin as a,
  Stn as o,
  UXt as s,
  Ucn as c,
  eln as l,
  jEt as u,
  sfn as d,
  xtn as f,
} from "./app-shared-122c56612a72.js";
import { KFn as p, qFn as m } from "./app-initial-69cd8dbddec5.js";
import { n as h, t as g } from "./editor.module-7f2d4f30504f.js";
function _(e) {
  let t = (0, y.c)(27),
    i,
    a,
    s,
    c,
    l,
    d;
  t[0] === e
    ? ((i = t[1]), (a = t[2]), (s = t[3]), (c = t[4]), (l = t[5]), (d = t[6]))
    : (({
        heading: a,
        messages: c,
        compact: d,
        headingRef: s,
        children: i,
        ...l
      } = e),
      (t[0] = e),
      (t[1] = i),
      (t[2] = a),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l),
      (t[6] = d));
  let f = d !== void 0 && d,
    p;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = n()), (t[7] = p))
    : (p = t[7]);
  let m = u(p.fullWidth),
    h = f ? `py-4` : `pt-10 pb-panel`,
    _;
  t[8] === h ? (_ = t[9]) : ((_ = r(g.PageContent, h)), (t[8] = h), (t[9] = _));
  let v = f || void 0,
    x = m || void 0,
    S;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, b.jsx)(`span`, {
        className: g.PageReadingWidthMeasure,
        "aria-hidden": !0,
        "data-page-comment-content-width": !0,
        children: (0, b.jsx)(`span`, { "data-page-default-reading-width": !0 }),
      })),
      (t[10] = S))
    : (S = t[10]);
  let C = f && `mb-4`,
    w;
  t[11] === C
    ? (w = t[12])
    : ((w = r(`flex flex-col gap-2 empty:hidden`, C)),
      (t[11] = C),
      (t[12] = w));
  let T;
  t[13] !== c || t[14] !== w
    ? ((T = (0, b.jsx)(`div`, { className: w, children: c })),
      (t[13] = c),
      (t[14] = w),
      (t[15] = T))
    : (T = t[15]);
  let E;
  t[16] !== a || t[17] !== s || t[18] !== T
    ? ((E = (0, b.jsxs)(`div`, {
        ref: s,
        className: `${g.PageReadingColumn} flex flex-col gap-6`,
        "data-page-reading-column": !0,
        children: [S, T, a],
      })),
      (t[16] = a),
      (t[17] = s),
      (t[18] = T),
      (t[19] = E))
    : (E = t[19]);
  let D;
  return (
    t[20] !== i ||
    t[21] !== l ||
    t[22] !== E ||
    t[23] !== _ ||
    t[24] !== v ||
    t[25] !== x
      ? ((D = (0, b.jsxs)(o.div, {
          ...l,
          className: _,
          "data-compact": v,
          "data-page-full-width": x,
          children: [E, i],
        })),
        (t[20] = i),
        (t[21] = l),
        (t[22] = E),
        (t[23] = _),
        (t[24] = v),
        (t[25] = x),
        (t[26] = D))
      : (D = t[26]),
    D
  );
}
function v(e) {
  let t = (0, y.c)(7),
    { pageId: n } = e,
    r = a(),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r.formatMessage({
        id: `codex.space.page.contentLoading`,
        defaultMessage: `Loading page content`,
        description: `Accessible status announced while a Page's collaborative document loads beneath its already visible title in the Space`,
      })),
      (t[0] = r),
      (t[1] = i));
  let o;
  t[2] === n
    ? (o = t[3])
    : ((o = (0, b.jsx)(p, { seed: n, size: `md` })), (t[2] = n), (t[3] = o));
  let s;
  return (
    t[4] !== i || t[5] !== o
      ? ((s = (0, b.jsx)(`div`, {
          className: g.PageReadingColumn,
          "aria-label": i,
          role: `status`,
          children: o,
        })),
        (t[4] = i),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = d()), c(), f(), s(), i(), m(), t(), h(), (b = l()));
  }))();
}
export { v as n, x as r, _ as t };
//# sourceMappingURL=presentation-9e74850b0c36.js.map
