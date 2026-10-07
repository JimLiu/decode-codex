import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D7 as t,
  Din as n,
  E7 as r,
  Ev as i,
  Fp as a,
  Ip as o,
  Lp as s,
  Oin as c,
  QT as l,
  Ret as u,
  Rin as d,
  Rp as f,
  XT as p,
  _E as m,
  cm as h,
  eln as g,
  hE as _,
  ix as v,
  lm as y,
  om as b,
  sfn as x,
  sm as S,
  vtt as C,
  zet as w,
} from "./app-shared-122c56612a72.js";
import {
  a as T,
  t as E,
} from "./PopcornManualEditHeaderControls-1f0616bc3159.js";
function D(e) {
  let n = (0, O.c)(18),
    i,
    a,
    s,
    c;
  n[0] === e
    ? ((i = n[1]), (a = n[2]), (s = n[3]), (c = n[4]))
    : (({ action: i, expanded: a, pressed: s, ...c } = e),
      (n[0] = e),
      (n[1] = i),
      (n[2] = a),
      (n[3] = s),
      (n[4] = c));
  let l = d(),
    m;
  n[5] !== i || n[6] !== l
    ? ((m = l.formatMessage(A[i])), (n[5] = i), (n[6] = l), (n[7] = m))
    : (m = n[7]);
  let h = m,
    g;
  n[8] !== i || n[9] !== a || n[10] !== h || n[11] !== s || n[12] !== c
    ? ((g =
        i === `slide` || i === `text`
          ? (0, k.jsx)(E, {
              "aria-label": h,
              "aria-haspopup": i === `slide` ? `dialog` : void 0,
              expanded: a,
              pressed: s,
              size: `default`,
              ...c,
              children:
                i === `slide`
                  ? (0, k.jsx)(_, { icon: { assets: { 16: f, 20: o } } })
                  : (0, k.jsx)(_, { icon: { 16: u, 20: w } }),
            })
          : (0, k.jsx)(v, {
              uniform: !0,
              "aria-label": h,
              ...c,
              children:
                i === `image`
                  ? (0, k.jsx)(_, { icon: { 16: r, 20: t } })
                  : (0, k.jsx)(_, { icon: { assets: { 16: y, 20: S } } }),
            })),
      (n[8] = i),
      (n[9] = a),
      (n[10] = h),
      (n[11] = s),
      (n[12] = c),
      (n[13] = g))
    : (g = n[13]);
  let b;
  return (
    n[14] !== a || n[15] !== h || n[16] !== g
      ? ((b = (0, k.jsx)(p, {
          cloneCustomTrigger: !0,
          tooltipContent: h,
          triggerPopupOpen: a,
          children: g,
        })),
        (n[14] = a),
        (n[15] = h),
        (n[16] = g),
        (n[17] = b))
      : (b = n[17]),
    b
  );
}
var O, k, A;
function j() {
  return (j = e(() => {
    ((O = x()),
      s(),
      a(),
      h(),
      b(),
      T(),
      c(),
      C(),
      m(),
      l(),
      i(),
      (k = g()),
      (A = n({
        slide: {
          id: `presentationEditor.insert.slide`,
          defaultMessage: `New slide`,
          description: `Open the slide layout menu to add a presentation slide`,
        },
        text: {
          id: `presentationEditor.insert.text`,
          defaultMessage: `Insert text`,
          description: `Activate text box placement on the presentation slide`,
        },
        image: {
          id: `presentationEditor.insert.image`,
          defaultMessage: `Insert image`,
          description: `Open the presentation image insertion menu`,
        },
        tools: {
          id: `presentationEditor.insert.tools`,
          defaultMessage: `Insert objects`,
          description: `Open the menu for inserting charts, tables and shapes`,
        },
      })));
  }))();
}
export { j as n, D as t };
//# sourceMappingURL=insertion-button-180d8ae8dba8.js.map
