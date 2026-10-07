import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Nin as n,
  Oin as r,
  P$ as i,
  UPt as a,
  YPt as o,
  cfn as s,
  eln as c,
  f7t as l,
  m7t as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import {
  Bln as f,
  Mln as p,
  bk as m,
  vk as h,
} from "./app-initial-69cd8dbddec5.js";
import { i as g, r as _ } from "./writing-block-surface-e355e6d61607.js";
import { n as v, t as y } from "./end-resource-row-a9549db19d32.js";
import { n as b, t as x } from "./editor-40da2737fe7f.js";
import { n as S, t as C } from "./shared-page-navigation-f48afb07848f.js";
function w(e) {
  let t = (0, E.c)(8),
    { pageId: n, blockId: r, canvas: i, viewOnly: a } = e;
  if (i == null) {
    let e;
    return (
      t[0] !== r || t[1] !== n
        ? ((e = (0, O.jsx)(p, {
            className: `my-4`,
            children: (0, O.jsx)(y, {
              resource: {
                type: `page-reference`,
                reference: { kind: `page`, id: n, blockId: r },
              },
            }),
          })),
          (t[0] = r),
          (t[1] = n),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let o;
  return (
    t[3] !== r || t[4] !== i || t[5] !== n || t[6] !== a
      ? ((o = (0, O.jsx)(T, { pageId: n, blockId: r, canvas: i, viewOnly: a })),
        (t[3] = r),
        (t[4] = i),
        (t[5] = n),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function T(e) {
  let r = (0, E.c)(18),
    { pageId: i, blockId: a, canvas: s, viewOnly: c } = e,
    l = u(t),
    d;
  r[0] === l ? (d = r[1]) : ((d = () => C(l)), (r[0] = l), (r[1] = d));
  let [f] = (0, D.useState)(d),
    p;
  r[2] === f.cancel
    ? (p = r[3])
    : ((p = () => f.cancel), (r[2] = f.cancel), (r[3] = p));
  let h;
  (r[4] !== i || r[5] !== f
    ? ((h = [f, i]), (r[4] = i), (r[5] = f), (r[6] = h))
    : (h = r[6]),
    (0, D.useLayoutEffect)(p, h));
  let g;
  r[7] !== l || r[8] !== f || r[9] !== c
    ? ((g = (e, t) => {
        if (c) {
          f.open(e, t?.navigationTarget?.blockId ?? t?.blockId);
          return;
        }
        m(l, e, t) ||
          l.get(o).danger(
            (0, O.jsx)(n, {
              id: `codex.page.inline.openError`,
              defaultMessage: `Couldn't open page`,
              description: `Error when expanding an inline Page into a tab`,
            }),
            { errorAnalytics: { toastId: `codex.page.inline.openError` } },
          );
      }),
      (r[7] = l),
      (r[8] = f),
      (r[9] = c),
      (r[10] = g))
    : (g = r[10]);
  let v;
  return (
    r[11] !== a ||
    r[12] !== s.onSelect ||
    r[13] !== s.pageType ||
    r[14] !== i ||
    r[15] !== g ||
    r[16] !== c
      ? ((v = (0, O.jsx)(_, {
          className: `grid h-full grid-rows-1`,
          children: (0, O.jsx)(`div`, {
            className: `flex h-full min-h-0 flex-col overflow-hidden`,
            children: (0, O.jsx)(x, {
              pageId: i,
              blockId: a,
              surface: `inline`,
              isActive: !0,
              viewOnly: c,
              canvasPageType: s.pageType,
              onSelectInlineTitle: s.onSelect,
              onOpenPage: g,
            }),
          }),
        })),
        (r[11] = a),
        (r[12] = s.onSelect),
        (r[13] = s.pageType),
        (r[14] = i),
        (r[15] = g),
        (r[16] = c),
        (r[17] = v))
      : (v = r[17]),
    v
  );
}
var E, D, O;
function k() {
  return (k = e(() => {
    ((E = d()),
      l(),
      (D = s()),
      r(),
      f(),
      a(),
      i(),
      g(),
      S(),
      b(),
      v(),
      h(),
      (O = c()));
  }))();
}
k();
export { w as InlinePage };
//# sourceMappingURL=viewer-ba99e99c2a2f.js.map
