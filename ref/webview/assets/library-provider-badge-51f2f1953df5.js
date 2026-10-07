import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  G5 as t,
  J2 as n,
  LE as r,
  Ow as i,
  RE as a,
  Tw as o,
  U5 as s,
  Y2 as c,
  eln as l,
  kw as u,
  sfn as d,
  vtt as f,
  ww as p,
} from "./app-shared-122c56612a72.js";
import {
  Ast as m,
  Dst as h,
  Est as g,
  MV as _,
  Ost as v,
  Tst as y,
  jV as b,
  kst as x,
} from "./app-initial-69cd8dbddec5.js";
function S(e) {
  let i = (0, C.c)(18),
    { provider: a, standalone: c, thumbnail: l } = e,
    d = c !== void 0 && c,
    f = l !== void 0 && l,
    p = `size-3`;
  (d === `row` && (p = `size-5`), d === `card` && (p = `size-12`));
  let m;
  bb0: switch (a) {
    case `google_drive`: {
      let e;
      (i[0] === p
        ? (e = i[1])
        : ((e = (0, w.jsx)(n, { className: p })), (i[0] = p), (i[1] = e)),
        (m = e));
      break bb0;
    }
    case `box`: {
      let e;
      (i[2] === p
        ? (e = i[3])
        : ((e = (0, w.jsx)(h, { className: p })), (i[2] = p), (i[3] = e)),
        (m = e));
      break bb0;
    }
    case `dropbox`: {
      let e;
      (i[4] === p
        ? (e = i[5])
        : ((e = (0, w.jsx)(y, { className: p })), (i[4] = p), (i[5] = e)),
        (m = e));
      break bb0;
    }
    case `sharepoint`:
      if (d === `card`) {
        let e;
        (i[6] === p
          ? (e = i[7])
          : ((e = (0, w.jsx)(b, {
              className: p,
              "aria-hidden": `true`,
              fill: `none`,
            })),
            (i[6] = p),
            (i[7] = e)),
          (m = e));
      } else if (d === `row`) {
        let e;
        (i[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, w.jsx)(t, {})), (i[8] = e))
          : (e = i[8]),
          (m = e));
      } else {
        let e;
        (i[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, w.jsx)(s, {})), (i[9] = e))
          : (e = i[9]),
          (m = e));
      }
      break bb0;
    case `onedrive`:
      if (d === `card`) {
        let e;
        (i[10] === p
          ? (e = i[11])
          : ((e = (0, w.jsx)(x, { className: p, "aria-hidden": `true` })),
            (i[10] = p),
            (i[11] = e)),
          (m = e));
      } else {
        let e = d === `row` ? o : u,
          t;
        (i[12] === e
          ? (t = i[13])
          : ((t = (0, w.jsx)(r, { asset: e })), (i[12] = e), (i[13] = t)),
          (m = t));
      }
      break bb0;
    case `native`:
    case `native_shared`:
    case `unknown`:
    case null:
    case void 0:
      return null;
  }
  let g;
  return (
    i[14] !== m || i[15] !== d || i[16] !== f
      ? ((g = d
          ? (0, w.jsx)(w.Fragment, { children: m })
          : (0, w.jsx)(`span`, {
              "aria-hidden": `true`,
              className: f
                ? `pointer-events-none absolute end-4.5 bottom-4.5 flex size-5 items-center justify-center rounded-full border border-default bg-surface`
                : `absolute -end-1 -bottom-1`,
              children: m,
            })),
        (i[14] = m),
        (i[15] = d),
        (i[16] = f),
        (i[17] = g))
      : (g = i[17]),
    g
  );
}
var C, w;
function T() {
  return (T = e(() => {
    ((C = d()), i(), p(), m(), _(), a(), f(), v(), g(), c(), (w = l()));
  }))();
}
export { T as n, S as t };
//# sourceMappingURL=library-provider-badge-51f2f1953df5.js.map
