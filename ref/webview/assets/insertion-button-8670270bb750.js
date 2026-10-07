import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D7 as t,
  E7 as n,
  Oin as r,
  QT as i,
  Rin as a,
  XT as o,
  _E as s,
  cm as c,
  d3 as l,
  eln as u,
  hE as d,
  ix as f,
  lm as p,
  om as m,
  sfn as h,
  sm as g,
  u3 as _,
  ux as v,
  vtt as y,
} from "./app-shared-122c56612a72.js";
function b(e) {
  let r = (0, x.c)(20),
    i,
    s;
  r[0] === e
    ? ((i = r[1]), (s = r[2]))
    : (({ kind: i, ...s } = e), (r[0] = e), (r[1] = i), (r[2] = s));
  let c = a(),
    u,
    m;
  bb0: switch (i) {
    case `chart`: {
      let e;
      (r[3] === c
        ? (e = r[4])
        : ((e = c.formatMessage({
            id: `spreadsheetEditor.insertChart`,
            defaultMessage: `Insert chart`,
            description: `Open chart insertion options in the spreadsheet editor`,
          })),
          (r[3] = c),
          (r[4] = e)),
        (u = e));
      let t;
      (r[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, S.jsx)(d, { icon: { 16: _, 20: l } })), (r[5] = t))
        : (t = r[5]),
        (m = t));
      break bb0;
    }
    case `image`: {
      let e;
      (r[6] === c
        ? (e = r[7])
        : ((e = c.formatMessage({
            id: `spreadsheetEditor.insertImage`,
            defaultMessage: `Insert image`,
            description: `Open image insertion options in the spreadsheet editor`,
          })),
          (r[6] = c),
          (r[7] = e)),
        (u = e));
      let i;
      (r[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((i = (0, S.jsx)(d, { icon: { 16: n, 20: t } })), (r[8] = i))
        : (i = r[8]),
        (m = i));
      break bb0;
    }
    case `tools`: {
      let e;
      (r[9] === c
        ? (e = r[10])
        : ((e = c.formatMessage({
            id: `spreadsheetEditor.insertTools`,
            defaultMessage: `Insert components`,
            description: `Open spreadsheet checkbox, data validation, and shape insertion options`,
          })),
          (r[9] = c),
          (r[10] = e)),
        (u = e));
      let t;
      (r[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, S.jsx)(d, { icon: { assets: { 16: p, 20: g } } })),
          (r[11] = t))
        : (t = r[11]),
        (m = t));
    }
  }
  let h = s[`aria-expanded`] === !0 || s[`aria-expanded`] === `true`,
    v;
  r[12] !== m || r[13] !== u || r[14] !== s
    ? ((v = (0, S.jsx)(f, { uniform: !0, "aria-label": u, ...s, children: m })),
      (r[12] = m),
      (r[13] = u),
      (r[14] = s),
      (r[15] = v))
    : (v = r[15]);
  let y;
  return (
    r[16] !== u || r[17] !== h || r[18] !== v
      ? ((y = (0, S.jsx)(o, {
          cloneCustomTrigger: !0,
          tooltipContent: u,
          triggerPopupOpen: h,
          children: v,
        })),
        (r[16] = u),
        (r[17] = h),
        (r[18] = v),
        (r[19] = y))
      : (y = r[19]),
    y
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = h()), c(), m(), r(), y(), s(), i(), v(), (S = u()));
  }))();
}
export { C as n, b as t };
//# sourceMappingURL=insertion-button-8670270bb750.js.map
