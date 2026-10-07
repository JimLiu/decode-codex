import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  US as c,
  WS as l,
  YS as u,
  ZS as d,
  eC as f,
  eln as p,
  sfn as m,
  tC as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let o = (0, _.c)(20),
    { pendingNavigation: s, onClearPendingNavigation: u } = e,
    p = s != null,
    m;
  o[0] === u
    ? (m = o[1])
    : ((m = (e) => {
        e || u();
      }),
      (o[0] = u),
      (o[1] = m));
  let h;
  o[2] !== u || o[3] !== s
    ? ((h = (e) => {
        e.preventDefault();
        let t = s;
        (u(), t?.());
      }),
      (o[2] = u),
      (o[3] = s),
      (o[4] = h))
    : (h = o[4]);
  let g;
  o[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, v.jsx)(f, {
        children: (0, v.jsx)(a, {
          id: `settings.unsavedChanges.discardTitle`,
          defaultMessage: `Discard changes?`,
          description: `Title for the confirmation dialog shown before leaving Settings with unsaved changes`,
        }),
      })),
      (o[5] = g))
    : (g = o[5]);
  let y;
  o[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, v.jsx)(r, {
        children: (0, v.jsx)(n, {
          title: g,
          subtitle: (0, v.jsx)(t, {
            children: (0, v.jsx)(a, {
              id: `settings.unsavedChanges.discardDescription`,
              defaultMessage: `You have unsaved changes. If you leave now, your changes will be lost.`,
              description: `Description for the confirmation dialog shown before leaving Settings with unsaved changes`,
            }),
          }),
        }),
      })),
      (o[6] = y))
    : (y = o[6]);
  let b;
  o[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, v.jsx)(a, {
        id: `settings.unsavedChanges.keepEditing`,
        defaultMessage: `Keep editing`,
        description: `Button label for returning to Settings instead of discarding unsaved changes`,
      })),
      (o[7] = b))
    : (b = o[7]);
  let x;
  o[8] === u
    ? (x = o[9])
    : ((x = (0, v.jsx)(i, {
        color: `secondary`,
        type: `button`,
        onClick: u,
        children: b,
      })),
      (o[8] = u),
      (o[9] = x));
  let S;
  o[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, v.jsx)(i, {
        color: `danger`,
        type: `submit`,
        children: (0, v.jsx)(a, {
          id: `settings.unsavedChanges.discard`,
          defaultMessage: `Discard changes`,
          description: `Button label for discarding unsaved Settings changes`,
        }),
      })),
      (o[10] = S))
    : (S = o[10]);
  let C;
  o[11] === x
    ? (C = o[12])
    : ((C = (0, v.jsx)(r, { children: (0, v.jsxs)(l, { children: [x, S] }) })),
      (o[11] = x),
      (o[12] = C));
  let w;
  o[13] !== h || o[14] !== C
    ? ((w = (0, v.jsxs)(c, { as: `form`, onSubmit: h, children: [y, C] })),
      (o[13] = h),
      (o[14] = C),
      (o[15] = w))
    : (w = o[15]);
  let T;
  return (
    o[16] !== p || o[17] !== w || o[18] !== m
      ? ((T = (0, v.jsx)(d, {
          open: p,
          showDialogClose: !1,
          size: `compact`,
          onOpenChange: m,
          children: w,
        })),
        (o[16] = p),
        (o[17] = w),
        (o[18] = m),
        (o[19] = T))
      : (T = o[19]),
    T
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = m()), o(), s(), h(), u(), (v = p()));
  }))();
}
export { y as n, g as t };
//# sourceMappingURL=settings-unsaved-changes-dialog-6a03698cf1a3.js.map
