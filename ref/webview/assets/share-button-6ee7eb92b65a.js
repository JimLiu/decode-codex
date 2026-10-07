import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  K4 as t,
  ME as n,
  Nin as r,
  Oin as i,
  PE as a,
  _E as o,
  dx as s,
  eln as c,
  ex as l,
  fx as u,
  hE as d,
  q4 as f,
  sfn as p,
  ux as m,
  vtt as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let t = (0, y.c)(8),
    r,
    i;
  t[0] === e
    ? ((r = t[1]), (i = t[2]))
    : (({ children: r, ...i } = e), (t[0] = e), (t[1] = r), (t[2] = i));
  let a;
  t[3] === r
    ? (a = t[4])
    : ((a = (0, b.jsx)(v, { children: r })), (t[3] = r), (t[4] = a));
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, b.jsx)(n, {
          ...i,
          color: `ghostActive`,
          radius: `full`,
          size: `toolbar`,
          children: a,
        })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function _(e) {
  let t = (0, y.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ children: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n
    ? (i = t[4])
    : ((i = (0, b.jsx)(v, { children: n })), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, b.jsx)(l, { ...r, children: i })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function v(e) {
  let n = (0, y.c)(4),
    { children: i } = e,
    a;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, b.jsx)(d, { className: s.shareIcon, icon: { 16: t, 20: f } })),
      (n[0] = a))
    : (a = n[0]);
  let o;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, b.jsx)(`span`, {
        "data-page-share-label": !0,
        "data-viewer-header-collapsible": !0,
        className: `overflow-hidden whitespace-nowrap`,
        children: (0, b.jsx)(r, {
          id: `artifactViewer.share`,
          defaultMessage: `Share`,
          description: `Button for sharing an artifact from its viewer`,
        }),
      })),
      (n[1] = o))
    : (o = n[1]);
  let c;
  return (
    n[2] === i
      ? (c = n[3])
      : ((c = (0, b.jsxs)(b.Fragment, { children: [a, o, i] })),
        (n[2] = i),
        (n[3] = c)),
    c
  );
}
var y, b;
function x() {
  return (x = e(() => {
    ((y = p()), i(), a(), h(), o(), m(), u(), (b = c()));
  }))();
}
export { _ as n, x as r, g as t };
//# sourceMappingURL=share-button-6ee7eb92b65a.js.map
