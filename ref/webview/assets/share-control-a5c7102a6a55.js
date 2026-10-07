import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  Oin as n,
  QT as r,
  Rin as i,
  XT as a,
  eln as o,
  ox as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import {
  Am as l,
  Im as u,
  Lm as d,
  Mm as f,
  Nm as p,
  Tm as m,
  jm as h,
  wm as g,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as _,
  t as v,
} from "./PopcornManualEditHeaderControls-1f0616bc3159.js";
import { n as y, t as b } from "./annotation-mode-icon-775f8ddb5895.js";
import { n as x, t as S } from "./presentation-icons-40db1343f0de.js";
import { n as C, t as w } from "./insertion-button-180d8ae8dba8.js";
import { n as T, t as E } from "./insertion-button-8670270bb750.js";
import { n as D, r as O } from "./share-button-6ee7eb92b65a.js";
function k(e) {
  let t = (0, A.c)(35),
    n,
    r,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (a = t[3]), (o = t[4]))
    : (({ kind: a, canWrite: n, controls: r, ...o } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a),
      (t[4] = o));
  let s = i(),
    c;
  t[5] === a
    ? (c = t[6])
    : ((c =
        a === `spreadsheet`
          ? (0, j.jsxs)(j.Fragment, {
              children: [
                (0, j.jsx)(E, { kind: `chart`, disabled: !0 }),
                (0, j.jsx)(E, { kind: `image`, disabled: !0 }),
                (0, j.jsx)(E, { kind: `tools`, disabled: !0 }),
              ],
            })
          : (0, j.jsxs)(j.Fragment, {
              children: [
                (0, j.jsx)(w, { action: `slide`, disabled: !0 }),
                (0, j.jsx)(w, { action: `text`, disabled: !0 }),
                (0, j.jsx)(w, { action: `image`, disabled: !0 }),
                (0, j.jsx)(w, { action: `tools`, disabled: !0 }),
              ],
            })),
      (t[5] = a),
      (t[6] = c));
  let d = c,
    p;
  t[7] !== o.downloadControl || t[8] !== o.onDownload
    ? ((p =
        o.downloadControl ??
        (o.onDownload == null ? (0, j.jsx)(f, { disabled: !0 }) : void 0)),
      (t[7] = o.downloadControl),
      (t[8] = o.onDownload),
      (t[9] = p))
    : (p = t[9]);
  let m;
  t[10] === a
    ? (m = t[11])
    : ((m = a === `presentation` ? (0, j.jsx)(u, { disabled: !0 }) : void 0),
      (t[10] = a),
      (t[11] = m));
  let _ = r.editingControls ?? (n ? d : null),
    y;
  t[12] !== n || t[13] !== r.formatControl || t[14] !== s
    ? ((y =
        r.formatControl ??
        (n
          ? (0, j.jsx)(v, {
              disabled: !0,
              size: `default`,
              "aria-label": s.formatMessage({
                id: `pages.native.format`,
                defaultMessage: `Format`,
                description: `Button to open formatting controls in a native Sheet or Slide editor`,
              }),
              children: x.format,
            })
          : null)),
      (t[12] = n),
      (t[13] = r.formatControl),
      (t[14] = s),
      (t[15] = y))
    : (y = t[15]);
  let S;
  t[16] !== r.annotationControl || t[17] !== s
    ? ((S =
        r.annotationControl ??
        (0, j.jsx)(v, {
          disabled: !0,
          size: `default`,
          variant: `annotation`,
          label: s.formatMessage({
            id: `artifactViewer.requestEdits`,
            defaultMessage: `Request edits`,
            description: `Button label for requesting edits to an artifact`,
          }),
          children: (0, j.jsx)(b, { active: !1 }),
        })),
      (t[16] = r.annotationControl),
      (t[17] = s),
      (t[18] = S))
    : (S = t[18]);
  let C;
  t[19] === r.commentsControl
    ? (C = t[20])
    : ((C = r.commentsControl ?? (0, j.jsx)(h, { disabled: !0, open: !1 })),
      (t[19] = r.commentsControl),
      (t[20] = C));
  let T;
  t[21] === r.zoomControl
    ? (T = t[22])
    : ((T = r.zoomControl ?? g().zoomControl),
      (t[21] = r.zoomControl),
      (t[22] = T));
  let D;
  t[23] !== r ||
  t[24] !== _ ||
  t[25] !== y ||
  t[26] !== S ||
  t[27] !== C ||
  t[28] !== T
    ? ((D = {
        ...r,
        editingControls: _,
        formatControl: y,
        annotationControl: S,
        commentsControl: C,
        zoomControl: T,
      }),
      (t[23] = r),
      (t[24] = _),
      (t[25] = y),
      (t[26] = S),
      (t[27] = C),
      (t[28] = T),
      (t[29] = D))
    : (D = t[29]);
  let O;
  return (
    t[30] !== o || t[31] !== p || t[32] !== m || t[33] !== D
      ? ((O = (0, j.jsx)(l, {
          ...o,
          downloadControl: p,
          presentationControl: m,
          controls: D,
        })),
        (t[30] = o),
        (t[31] = p),
        (t[32] = m),
        (t[33] = D),
        (t[34] = O))
      : (O = t[34]),
    O
  );
}
var A, j;
function M() {
  return (M = e(() => {
    ((A = c()), _(), n(), C(), T(), p(), m(), d(), S(), y(), (j = o()));
  }))();
}
function N(e) {
  let t = (0, P.c)(14),
    { ref: n, disabled: r, onClick: o, people: c } = e,
    l = i(),
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = l.formatMessage({
        id: `artifactViewer.share`,
        defaultMessage: `Share`,
        description: `Button for sharing an artifact from its viewer`,
      })),
      (t[0] = l),
      (t[1] = u));
  let d = u,
    f;
  t[2] !== r || t[3] !== d || t[4] !== o || t[5] !== n
    ? ((f = (0, F.jsx)(D, {
        ref: n,
        "aria-label": d,
        disabled: r,
        onClick: o,
      })),
      (t[2] = r),
      (t[3] = d),
      (t[4] = o),
      (t[5] = n),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] !== d || t[8] !== f
    ? ((p = (0, F.jsx)(a, { side: `bottom`, tooltipContent: d, children: f })),
      (t[7] = d),
      (t[8] = f),
      (t[9] = p))
    : (p = t[9]);
  let m;
  return (
    t[10] !== d || t[11] !== c || t[12] !== p
      ? ((m = (0, F.jsxs)(s, { label: d, children: [c, p] })),
        (t[10] = d),
        (t[11] = c),
        (t[12] = p),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
var P, F;
function I() {
  return (I = e(() => {
    ((P = c()), n(), r(), t(), O(), (F = o()));
  }))();
}
export { M as i, I as n, k as r, N as t };
//# sourceMappingURL=share-control-a5c7102a6a55.js.map
