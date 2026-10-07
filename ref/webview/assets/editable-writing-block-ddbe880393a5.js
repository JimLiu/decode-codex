import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as t,
  AE as n,
  Am as r,
  B7t as i,
  BS as a,
  Con as o,
  Ev as s,
  FX as c,
  Fnt as l,
  GJt as u,
  Hcn as d,
  Ict as f,
  KJt as p,
  LE as m,
  Lct as h,
  ME as g,
  MX as _,
  Mst as v,
  Nin as y,
  Nst as b,
  OX as x,
  Oin as S,
  PE as C,
  Pnt as w,
  QT as T,
  Qcn as E,
  Qpt as D,
  RE as O,
  Rin as k,
  Son as A,
  Ucn as j,
  VS as M,
  XT as N,
  ZRt as P,
  bon as F,
  cC as ee,
  cE as I,
  cfn as L,
  cnt as R,
  dE as z,
  eln as B,
  ex as V,
  f7t as H,
  g7t as U,
  gon as te,
  i6 as ne,
  iet as re,
  jm as W,
  lE as ie,
  lY as ae,
  lnt as oe,
  m7t as se,
  nC as ce,
  nMt as le,
  nzt as ue,
  oC as de,
  pC as fe,
  pE as pe,
  qv as me,
  rC as he,
  sfn as G,
  uY as ge,
  von as _e,
  vtt as ve,
  xon as ye,
  y7t as be,
  yon as xe,
} from "./app-shared-122c56612a72.js";
import {
  $En as K,
  BAt as Se,
  CKt as q,
  D0 as Ce,
  DKt as we,
  E0 as Te,
  EKt as Ee,
  J1t as J,
  QEn as De,
  WAt as Oe,
  a2 as ke,
  aDn as Ae,
  ah as je,
  c0 as Me,
  e2 as Ne,
  eDn as Pe,
  f2 as Fe,
  ih as Ie,
  l0 as Le,
  nDn as Re,
  ns as ze,
  oDn as Be,
  p2 as Ve,
  q1t as He,
  rDn as Y,
  rs as Ue,
  s0 as We,
  sDn as Ge,
  tDn as Ke,
  u2 as qe,
} from "./app-initial-69cd8dbddec5.js";
import { n as Je, t as Ye } from "./menu-items-e6f6a863c5c9.js";
import {
  a as Xe,
  i as Ze,
  n as Qe,
  r as $e,
  t as et,
} from "./writing-block-markdown-editor-1e3393b3a69b.js";
import { n as tt, t as nt } from "./writing-block-theme-61c0ed2a12ed.js";
import {
  C as rt,
  S as it,
  b as at,
  i as ot,
  n as st,
  r as ct,
  t as lt,
  w as ut,
  x as dt,
  y as ft,
} from "./writing-block-floating-slash-menu-62d5191c628f.js";
import {
  n as pt,
  t as mt,
} from "./writing-block-editor-styles-90146127a9c9.js";
import {
  _ as ht,
  a as gt,
  d as _t,
  f as vt,
  i as yt,
  l as bt,
  m as xt,
  n as St,
  o as Ct,
  p as wt,
  r as Tt,
  s as Et,
  t as Dt,
  u as Ot,
  v as kt,
} from "./writing-block-editor-a08cac3aae02.js";
import { i as At, n as jt } from "./writing-block-surface-e355e6d61607.js";
import { n as Mt, t as Nt } from "./writing-block-copy-button-323335c9d4b7.js";
import { n as Pt, t as Ft } from "./inline-59c1f9cca95c.js";
function It(e) {
  let t = (0, Rt.c)(37),
    {
      isSubjectEditable: n,
      recipientFields: r,
      subject: i,
      subjectLabel: a,
      dividerClassName: o,
      recipientClassName: s,
      recipientStyle: c,
      subjectClassName: l,
      subjectPlaceholder: u,
      subjectStyle: f,
      onBlur: p,
      onSubjectChange: m,
    } = e,
    h;
  t[0] === m
    ? (h = t[1])
    : ((h = (e) => {
        m?.(e.target.value);
      }),
      (t[0] = m),
      (t[1] = h));
  let g = h,
    _ = r != null,
    v;
  t[2] !== _ || t[3] !== s || t[4] !== r || t[5] !== c
    ? ((v = _
        ? (0, zt.jsx)(`div`, {
            className: d(`[&>:where(:not(:first-child))]:mt-0`, s),
            style: { ...tt, ...c },
            children: r,
          })
        : null),
      (t[2] = _),
      (t[3] = s),
      (t[4] = r),
      (t[5] = c),
      (t[6] = v))
    : (v = t[6]);
  let y = _ && `mt-1`,
    b;
  t[7] !== l || t[8] !== y
    ? ((b = d(`pt-0 pb-3 leading-normal`, y, l)),
      (t[7] = l),
      (t[8] = y),
      (t[9] = b))
    : (b = t[9]);
  let x;
  t[10] === f ? (x = t[11]) : ((x = { ...tt, ...f }), (t[10] = f), (t[11] = x));
  let S = !n,
    C;
  t[12] !== g ||
  t[13] !== p ||
  t[14] !== i ||
  t[15] !== a ||
  t[16] !== u ||
  t[17] !== S
    ? ((C = (0, zt.jsx)(`textarea`, {
        "aria-label": a,
        className: `col-start-1 col-end-2 row-start-1 row-end-2 w-full min-w-0 resize-none overflow-hidden border-none bg-transparent p-0 break-words whitespace-pre-wrap placeholder:[color:var(--oai-wb-text-tertiary)] focus:border-transparent focus:ring-0 focus:outline-hidden`,
        disabled: S,
        maxLength: 240,
        name: `subject`,
        onBlur: p,
        onChange: g,
        onCopy: Lt,
        placeholder: u,
        rows: 1,
        value: i,
      })),
      (t[12] = g),
      (t[13] = p),
      (t[14] = i),
      (t[15] = a),
      (t[16] = u),
      (t[17] = S),
      (t[18] = C))
    : (C = t[18]);
  let w = `${i} `,
    T;
  t[19] === w
    ? (T = t[20])
    : ((T = (0, zt.jsx)(`span`, {
        className: `invisible col-start-1 col-end-2 row-start-1 row-end-2 min-w-0 p-0 break-words whitespace-pre-wrap`,
        children: w,
      })),
      (t[19] = w),
      (t[20] = T));
  let E;
  t[21] !== C || t[22] !== T
    ? ((E = (0, zt.jsxs)(`div`, { className: `grid`, children: [C, T] })),
      (t[21] = C),
      (t[22] = T),
      (t[23] = E))
    : (E = t[23]);
  let D;
  t[24] !== E || t[25] !== b || t[26] !== x
    ? ((D = (0, zt.jsx)(`div`, { className: b, style: x, children: E })),
      (t[24] = E),
      (t[25] = b),
      (t[26] = x),
      (t[27] = D))
    : (D = t[27]);
  let O;
  t[28] === o
    ? (O = t[29])
    : ((O = d(
        `mx-4 my-0! border-t! [border-color:var(--oai-wb-divider)]! md:mx-5`,
        o,
      )),
      (t[28] = o),
      (t[29] = O));
  let k;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = { ...tt }), (t[30] = k))
    : (k = t[30]);
  let A;
  t[31] === O
    ? (A = t[32])
    : ((A = (0, zt.jsx)(`hr`, { className: O, style: k })),
      (t[31] = O),
      (t[32] = A));
  let j;
  return (
    t[33] !== D || t[34] !== A || t[35] !== v
      ? ((j = (0, zt.jsxs)(zt.Fragment, { children: [v, D, A] })),
        (t[33] = D),
        (t[34] = A),
        (t[35] = v),
        (t[36] = j))
      : (j = t[36]),
    j
  );
}
function Lt(e) {
  return e.stopPropagation();
}
var Rt, zt;
function Bt() {
  return (Bt = e(() => {
    ((Rt = G()), j(), nt(), (zt = B()));
  }))();
}
function Vt(e) {
  let t = (0, Yt.c)(48),
    {
      contacts: n,
      displayMode: r,
      isEditingDisabled: i,
      labels: a,
      renderRecipientRow: o,
      values: s,
      className: c,
      layout: l,
      renderSender: u,
    } = e,
    f = l === void 0 ? `standalone` : l,
    [p, m] = (0, Xt.useState)(!1),
    [h, g] = (0, Xt.useState)(!1),
    [_, v] = (0, Xt.useState)(!1),
    [y, b] = (0, Xt.useState)(!1),
    x = (0, Xt.useRef)(null),
    S = (0, Xt.useRef)(!1),
    C;
  t[0] !== r || t[1] !== p || t[2] !== s.cc
    ? ((C = r === `plain_text` ? qt(s.cc) : p || qt(s.cc)),
      (t[0] = r),
      (t[1] = p),
      (t[2] = s.cc),
      (t[3] = C))
    : (C = t[3]);
  let w = C,
    T;
  t[4] !== r || t[5] !== h || t[6] !== s.bcc
    ? ((T = r === `plain_text` ? qt(s.bcc) : h || qt(s.bcc)),
      (t[4] = r),
      (t[5] = h),
      (t[6] = s.bcc),
      (t[7] = T))
    : (T = t[7]);
  let E = T,
    D = w || E,
    O = r === `tokenized` && !_ && !y,
    k,
    A;
  (t[8] === _
    ? ((k = t[9]), (A = t[10]))
    : ((k = () => {
        if (!_ || !S.current) return;
        let e = x.current?.ownerDocument.defaultView;
        if (e != null)
          return Jt(e, () => {
            ((S.current = !1),
              x.current
                ?.querySelector(
                  `[data-writing-block-email-recipient-input], .react-select__input input, input`,
                )
                ?.focus());
          });
      }),
      (A = [_]),
      (t[8] = _),
      (t[9] = k),
      (t[10] = A)),
    (0, Xt.useEffect)(k, A));
  let j;
  t[11] === i
    ? (j = t[12])
    : ((j = () => {
        i || ((S.current = !0), v(!0));
      }),
      (t[11] = i),
      (t[12] = j));
  let M = j,
    N;
  t[13] !== r || t[14] !== y
    ? ((N = (e) => {
        let t = e.relatedTarget,
          n = e.currentTarget.ownerDocument,
          i = n.defaultView;
        (i != null &&
          t instanceof i.Node &&
          (e.currentTarget.contains(t) ||
            (t instanceof i.Element &&
              t.closest(`[data-writing-block-email-recipient-popover]`) !=
                null))) ||
          S.current ||
          Jt(i, () => {
            let e = n.activeElement;
            x.current?.contains(e) ||
              (i != null &&
                e instanceof i.Element &&
                e.closest(`[data-writing-block-email-recipient-popover]`) !=
                  null) ||
              (r === `tokenized` && !y && (m(!1), g(!1)), v(!1));
          });
      }),
      (t[13] = r),
      (t[14] = y),
      (t[15] = N))
    : (N = t[15]);
  let P = N,
    F;
  t[16] !== n || t[17] !== r || t[18] !== i || t[19] !== o || t[20] !== s
    ? ((F = (e, t, a) =>
        o({
          contacts: n[e] ?? [],
          displayMode: r,
          field: e,
          isEditingDisabled: i,
          label: t,
          trailingContent: a,
          value: s[e],
        })),
      (t[16] = n),
      (t[17] = r),
      (t[18] = i),
      (t[19] = o),
      (t[20] = s),
      (t[21] = F))
    : (F = t[21]);
  let ee = F,
    I =
      f === `standalone` &&
      `mb-[calc(var(--oai-wb-spacing)*3)] border-b [border-color:var(--oai-wb-divider)]`,
    L;
  t[22] !== c || t[23] !== I
    ? ((L = d(
        `flex flex-col divide-y-[0.5px] divide-[color:var(--oai-wb-divider)] [&>:not(:last-child)]:py-[calc(var(--oai-wb-spacing)*0.5)]`,
        I,
        c,
      )),
      (t[22] = c),
      (t[23] = I),
      (t[24] = L))
    : (L = t[24]);
  let R, z;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => v(!0)), (z = { ...tt }), (t[25] = R), (t[26] = z))
    : ((R = t[25]), (z = t[26]));
  let B;
  t[27] !== r || t[28] !== O || t[29] !== u
    ? ((B = u?.({ displayMode: r, isCollapsed: O, onOpenChange: b })),
      (t[27] = r),
      (t[28] = O),
      (t[29] = u),
      (t[30] = B))
    : (B = t[30]);
  let V;
  t[31] !== E ||
  t[32] !== w ||
  t[33] !== n ||
  t[34] !== r ||
  t[35] !== M ||
  t[36] !== O ||
  t[37] !== i ||
  t[38] !== a ||
  t[39] !== D ||
  t[40] !== ee ||
  t[41] !== s
    ? ((V = (0, X.jsx)(`div`, {
        className: `flex flex-col divide-y-[0.5px] divide-[color:var(--oai-wb-divider)] [&>*]:py-[calc(var(--oai-wb-spacing)*0.5)]`,
        children: O
          ? (0, X.jsx)(Gt, {
              isEditingDisabled: i,
              onActivate: M,
              placeholder: a.recipientsPlaceholder,
              segments: Ne({ ...s, contacts: n }),
            })
          : (0, X.jsxs)(X.Fragment, {
              children: [
                ee(
                  `recipient`,
                  a.recipient,
                  r === `plain_text`
                    ? null
                    : (0, X.jsx)(Ht, {
                        className: `flex items-end gap-[calc(var(--oai-wb-spacing)*2)]`,
                        disabled: D || i,
                        hidden: D,
                        labels: a,
                        onBccClick: () => g(!0),
                        onCcClick: () => m(!0),
                        showBcc: !0,
                        showCc: !0,
                      }),
                ),
                w
                  ? ee(
                      `cc`,
                      a.cc,
                      r === `plain_text`
                        ? null
                        : (0, X.jsx)(Ht, {
                            disabled: E || i,
                            hidden: E,
                            labels: a,
                            onBccClick: () => g(!0),
                            onCcClick: () => m(!0),
                            showBcc: !0,
                            showCc: !1,
                          }),
                    )
                  : null,
                E
                  ? ee(
                      `bcc`,
                      a.bcc,
                      r === `plain_text`
                        ? null
                        : (0, X.jsx)(Ht, {
                            disabled: w || i,
                            hidden: w,
                            labels: a,
                            onBccClick: () => g(!0),
                            onCcClick: () => m(!0),
                            showBcc: !1,
                            showCc: !0,
                          }),
                    )
                  : null,
              ],
            }),
      })),
      (t[31] = E),
      (t[32] = w),
      (t[33] = n),
      (t[34] = r),
      (t[35] = M),
      (t[36] = O),
      (t[37] = i),
      (t[38] = a),
      (t[39] = D),
      (t[40] = ee),
      (t[41] = s),
      (t[42] = V))
    : (V = t[42]);
  let H;
  return (
    t[43] !== P || t[44] !== L || t[45] !== B || t[46] !== V
      ? ((H = (0, X.jsxs)(`div`, {
          ref: x,
          className: L,
          onBlurCapture: P,
          onFocusCapture: R,
          style: z,
          children: [B, V],
        })),
        (t[43] = P),
        (t[44] = L),
        (t[45] = B),
        (t[46] = V),
        (t[47] = H))
      : (H = t[47]),
    H
  );
}
function Ht(e) {
  let t = (0, Yt.c)(18),
    {
      disabled: n,
      hidden: r,
      labels: i,
      onBccClick: a,
      onCcClick: o,
      showBcc: s,
      showCc: c,
      className: l,
    } = e,
    u = r ? !0 : void 0,
    f = r && `pointer-events-none invisible`,
    p;
  t[0] !== l || t[1] !== f
    ? ((p = d(l, f)), (t[0] = l), (t[1] = f), (t[2] = p))
    : (p = t[2]);
  let m;
  t[3] !== n || t[4] !== i || t[5] !== o || t[6] !== c
    ? ((m = c
        ? (0, X.jsx)(`button`, {
            className: `disabled:cursor-default [color:var(--oai-wb-text-secondary)] hover:[color:var(--oai-wb-text-primary)] disabled:hover:[color:var(--oai-wb-text-secondary)]`,
            disabled: n,
            onClick: o,
            onPointerDown: Wt,
            onTouchEnd: (e) => {
              (e.stopPropagation(), o());
            },
            type: `button`,
            children: i.ccToggle,
          })
        : null),
      (t[3] = n),
      (t[4] = i),
      (t[5] = o),
      (t[6] = c),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] !== n || t[9] !== i || t[10] !== a || t[11] !== s
    ? ((h = s
        ? (0, X.jsx)(`button`, {
            className: `disabled:cursor-default [color:var(--oai-wb-text-secondary)] hover:[color:var(--oai-wb-text-primary)] disabled:hover:[color:var(--oai-wb-text-secondary)]`,
            disabled: n,
            onClick: a,
            onPointerDown: Ut,
            onTouchEnd: (e) => {
              (e.stopPropagation(), a());
            },
            type: `button`,
            children: i.bccToggle,
          })
        : null),
      (t[8] = n),
      (t[9] = i),
      (t[10] = a),
      (t[11] = s),
      (t[12] = h))
    : (h = t[12]);
  let g;
  return (
    t[13] !== u || t[14] !== p || t[15] !== m || t[16] !== h
      ? ((g = (0, X.jsxs)(`div`, {
          "aria-hidden": u,
          className: p,
          children: [m, h],
        })),
        (t[13] = u),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h),
        (t[17] = g))
      : (g = t[17]),
    g
  );
}
function Ut(e) {
  return e.preventDefault();
}
function Wt(e) {
  return e.preventDefault();
}
function Gt(e) {
  let t = (0, Yt.c)(12),
    { isEditingDisabled: n, onActivate: r, placeholder: i, segments: a } = e,
    o;
  t[0] !== i || t[1] !== a
    ? ((o =
        a.length === 0
          ? (0, X.jsx)(`span`, {
              className: `[color:var(--oai-wb-text-tertiary)]`,
              children: i,
            })
          : a.map(Kt)),
      (t[0] = i),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s = o;
  if (n) {
    let e;
    return (
      t[3] === s
        ? (e = t[4])
        : ((e = (0, X.jsx)(`div`, {
            className: `min-h-[calc(var(--oai-wb-spacing)*8)] w-full min-w-0 border-0 bg-transparent p-0 text-start text-base leading-[calc(var(--oai-wb-spacing)*8)] break-words [color:var(--oai-wb-text-primary)]`,
            children: s,
          })),
          (t[3] = s),
          (t[4] = e)),
      e
    );
  }
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = d(
        `min-h-[calc(var(--oai-wb-spacing)*8)] w-full min-w-0 border-0 bg-transparent p-0 text-start text-base leading-[calc(var(--oai-wb-spacing)*8)] break-words [color:var(--oai-wb-text-primary)]`,
        `cursor-text`,
      )),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === r
    ? (l = t[7])
    : ((l = (e) => {
        (e.preventDefault(), r());
      }),
      (t[6] = r),
      (t[7] = l));
  let u;
  return (
    t[8] !== s || t[9] !== r || t[10] !== l
      ? ((u = (0, X.jsx)(`button`, {
          className: c,
          onClick: r,
          onFocus: r,
          onMouseDown: l,
          type: `button`,
          children: s,
        })),
        (t[8] = s),
        (t[9] = r),
        (t[10] = l),
        (t[11] = u))
      : (u = t[11]),
    u
  );
}
function Kt(e, t) {
  return (0, X.jsxs)(
    `span`,
    {
      children: [
        t > 0 ? `, ` : null,
        e.prefix,
        (0, X.jsx)(`span`, {
          className: d(
            e.isInvalid &&
              `[text-decoration-color:var(--oai-wb-danger,var(--text-status-error))] [text-decoration-line:underline] [text-decoration-skip-ink:none] [text-decoration-style:wavy] [text-decoration-thickness:1px]`,
          ),
          children: e.value,
        }),
      ],
    },
    `${e.prefix ?? ``}${e.value}-${t}`,
  );
}
function qt(e) {
  return e.trim().length > 0;
}
function Jt(e, t) {
  if (e == null) return () => void 0;
  if (typeof e.requestAnimationFrame == `function`) {
    let n = e.requestAnimationFrame(t);
    return () => e.cancelAnimationFrame(n);
  }
  let n = e.setTimeout(t, 0);
  return () => e.clearTimeout(n);
}
var Yt, Xt, X;
function Zt() {
  return (Zt = e(() => {
    ((Yt = G()), j(), (Xt = L()), qe(), nt(), (X = B()));
  }))();
}
function Qt(e) {
  let t = (0, cn.c)(20),
    n,
    r,
    i,
    a;
  if (t[0] !== e) {
    a = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let { displayMode: o, field: s, label: c, ...l } = e;
      if (((n = s), (i = c), (r = l), o === `plain_text`)) {
        let e;
        t[5] === i
          ? (e = t[6])
          : ((e = (0, Q.jsx)(`div`, {
              className: `pt-0.5 leading-8 font-medium`,
              children: i,
            })),
            (t[5] = i),
            (t[6] = e));
        let n = r.value.trim().length > 0 ? r.value : null,
          o;
        t[7] === n
          ? (o = t[8])
          : ((o = (0, Q.jsx)(`div`, {
              className: `min-w-0 flex-1 pt-0.5 leading-8 break-words [color:var(--oai-wb-text-primary)]`,
              children: n,
            })),
            (t[7] = n),
            (t[8] = o));
        let s;
        (t[9] !== e || t[10] !== o
          ? ((s = (0, Q.jsxs)(`div`, {
              className: `flex min-h-9 items-start gap-2`,
              children: [e, o],
            })),
            (t[9] = e),
            (t[10] = o),
            (t[11] = s))
          : (s = t[11]),
          (a = s));
        break bb0;
      }
    }
    ((t[0] = e), (t[1] = n), (t[2] = r), (t[3] = i), (t[4] = a));
  } else ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]));
  if (a !== Symbol.for(`react.early_return_sentinel`)) return a;
  let o;
  t[12] === i
    ? (o = t[13])
    : ((o = (0, Q.jsx)(`div`, {
        className: `pt-0.5 leading-8 font-medium`,
        children: i,
      })),
      (t[12] = i),
      (t[13] = o));
  let s;
  t[14] !== n || t[15] !== r
    ? ((s = (0, Q.jsx)($t, { ...r, inputName: n })),
      (t[14] = n),
      (t[15] = r),
      (t[16] = s))
    : (s = t[16]);
  let c;
  return (
    t[17] !== o || t[18] !== s
      ? ((c = (0, Q.jsxs)(`div`, {
          className: `flex min-h-9 items-start gap-2`,
          children: [o, s],
        })),
        (t[17] = o),
        (t[18] = s),
        (t[19] = c))
      : (c = t[19]),
    c
  );
}
function $t({
  avatarFallbackColors: e,
  contacts: t,
  copiedIcon: n,
  copyIcon: r,
  getContactsForQuery: i,
  getContactQueryStatus: a,
  inputName: s = `writing-block-email-recipient`,
  isEditingDisabled: c,
  ariaLabels: l,
  loadingContacts: u,
  onCopyEmail: f,
  onMetadataChange: p,
  onContactSelected: m,
  onSearch: h,
  onValueChange: g,
  portalContainer: _,
  removeIcon: v,
  trailingContent: y,
  value: b,
}) {
  let x = (0, Z.useId)(),
    [S, C] = (0, Z.useState)(() => on(b, t)),
    [w, T] = (0, Z.useState)(!1),
    [E, D] = (0, Z.useState)(!1),
    [O, k] = (0, Z.useState)(0),
    [A, j] = (0, Z.useState)(null),
    M = (0, Z.useRef)(null),
    N = (0, Z.useRef)(!1),
    P = (0, Z.useRef)(null),
    F = (0, Z.useRef)(p),
    ee = (0, Z.useRef)(g),
    { refs: I, floatingStyles: L } = ut({
      middleware: [
        dt({ alignmentAxis: -14, mainAxis: fn }),
        ft({ padding: fn }),
        it({ padding: fn }),
        rt({
          apply({ availableHeight: e, elements: t }) {
            t.floating.style.maxHeight = `${Math.max(0, e)}px`;
          },
          padding: fn,
        }),
      ],
      placement: `bottom-start`,
      strategy: `fixed`,
      whileElementsMounted: o,
    }),
    R = I.reference;
  ((F.current = p), (ee.current = g));
  let z = () => {
    P.current != null && (clearTimeout(P.current), (P.current = null));
  };
  ((0, Z.useEffect)(() => {
    N.current || C(on(b, t));
  }, [t, b]),
    (0, Z.useEffect)(() => z, []));
  let B = (e, t, n) => {
      let r = Ve(e, t),
        i = ke(
          r,
          e.map((e) => e.contact ?? { email: e.email }),
        );
      (z(),
        n
          ? ee.current(r)
          : (P.current = setTimeout(() => {
              ((P.current = null), ee.current(r));
            }, un)),
        F.current(r, i, n));
    },
    V = (e, t, n) => {
      let r = sn(e);
      (C({ tokens: r, inputValue: t }), B(r, t, n));
    },
    H = () => {
      let e = on(S.inputValue);
      (V([...S.tokens, ...e.tokens], e.inputValue, !0), T(!0));
    },
    U = i(S.inputValue)
      .filter(
        (e) =>
          !S.tokens.some(
            (t) =>
              t.email.trim().toLowerCase() === e.email.trim().toLowerCase(),
          ),
      )
      .slice(0, dn),
    te = a?.(S.inputValue) ?? `idle`,
    ne = on(S.inputValue),
    re = te === `pending`,
    W = !c && E && (U.length > 0 || re),
    ie = W ? `${x}-option-${O}` : void 0;
  (0, Z.useEffect)(() => {
    I.floating.current
      ?.querySelector(`[aria-selected="true"]`)
      ?.scrollIntoView?.({ block: `nearest` });
  }, [O, W, U.length]);
  let ae = () => {
      ((N.current = !0), T(!1), D(!0), k(0), h(S.inputValue));
    },
    oe = (e) => {
      let t = { id: e.id ?? e.email, email: e.email, contact: e };
      (V([...S.tokens, t], ``, !0),
        m?.(),
        h(``),
        D(!1),
        an(M.current, () => R.current?.focus()));
    },
    se = (e) => {
      if (!e.nativeEvent.isComposing) {
        if (e.key === `ArrowDown` && U.length > 0) {
          (e.preventDefault(), D(!0), k((e) => Math.min(e + 1, U.length - 1)));
          return;
        }
        if (e.key === `ArrowUp` && U.length > 0) {
          (e.preventDefault(), k((e) => Math.max(e - 1, 0)));
          return;
        }
        if (e.key === `Enter` && E && U[O] != null) {
          (e.preventDefault(), oe(U[O]));
          return;
        }
        if ((e.key === `,` || e.key === `Enter`) && ne.tokens.length > 0) {
          (e.preventDefault(), H(), h(``), D(!1));
          return;
        }
        if (
          e.key === `Backspace` &&
          S.inputValue.length === 0 &&
          S.tokens.length > 0
        ) {
          V(S.tokens.slice(0, -1), ``, !0);
          return;
        }
        e.key === `Escape` && (D(!1), j(null));
      }
    },
    ce = (e) => {
      let t = e.relatedTarget,
        n = e.currentTarget.ownerDocument.defaultView;
      (n != null &&
        t instanceof n.Node &&
        (e.currentTarget.contains(t) ||
          (t instanceof n.Element &&
            t.closest(`[data-writing-block-email-recipient-popover]`) !=
              null)) &&
        !(
          t instanceof n.Element &&
          t.closest(`[data-recipient-row-trailing="true"]`) != null
        )) ||
        an(M.current, () => {
          let e = M.current?.ownerDocument.activeElement;
          M.current?.contains(e ?? null) ||
            (n != null &&
              e instanceof n.Element &&
              e.closest(`[data-writing-block-email-recipient-popover]`) !=
                null) ||
            ((N.current = !1), D(!1), j(null), H());
        });
    },
    le = R.current?.ownerDocument,
    ue =
      (_ === le?.body ? null : _) ??
      R.current?.closest(`dialog, [role="dialog"]`) ??
      le?.body;
  return (0, Q.jsxs)(`div`, {
    ref: M,
    className: `relative min-h-9 min-w-0 flex-1 [color:var(--oai-wb-text-primary)]`,
    onBlurCapture: ce,
    onFocusCapture: () => {
      N.current = !0;
    },
    onPointerDown: (e) => {
      let t = e.currentTarget.ownerDocument.defaultView;
      t != null &&
        e.target instanceof t.Element &&
        e.target.closest(
          `[data-recipient-row-trailing="true"], button, [role="button"], [role="option"], input`,
        ) == null &&
        (e.preventDefault(), R.current?.focus());
    },
    children: [
      (0, Q.jsxs)(`div`, {
        className: `flex min-h-9 cursor-text flex-wrap items-start gap-y-1 overflow-y-auto`,
        children: [
          S.tokens.map((t, i) =>
            (0, Q.jsx)(
              tn,
              {
                avatarFallbackColors: e,
                copiedIcon: n,
                copyIcon: r,
                isEditingDisabled: c,
                isOpen: !c && A === t.id,
                ariaLabels: l,
                onCopyEmail: f,
                onOpenChange: (e) => j(e ? t.id : null),
                onRemove: () => {
                  (V(
                    S.tokens.filter((e, t) => t !== i),
                    S.inputValue,
                    !0,
                  ),
                    an(M.current, () => R.current?.focus()));
                },
                removeIcon: v,
                token: t,
              },
              t.id,
            ),
          ),
          (0, Q.jsx)(`input`, {
            ref: I.setReference,
            "aria-activedescendant": ie,
            "aria-autocomplete": `list`,
            "aria-controls": x,
            "aria-expanded": W,
            "aria-label": l.input,
            role: `combobox`,
            autoComplete: `off`,
            className: d(
              `m-0 mt-0.5 min-w-[2px] flex-1 border-none bg-transparent p-0 text-base leading-8 shadow-none ring-0 outline-hidden focus:border-transparent focus:shadow-none focus:ring-0 focus:outline-hidden focus-visible:ring-0 focus-visible:outline-hidden`,
              S.tokens.length > 0 && `ms-2`,
              w &&
                ne.inputValue.length > 0 &&
                `[text-decoration-line:underline] [text-decoration-style:wavy] [text-decoration-thickness:1px] [text-decoration-color:var(--oai-wb-danger,var(--text-status-error))] [text-decoration-skip-ink:none]`,
            ),
            disabled: c,
            name: s,
            onChange: (e) => {
              let t = e.target.value;
              ((N.current = !0), V(S.tokens, t, !1), h(t), D(!0), k(0));
            },
            onFocus: ae,
            onKeyDown: se,
            value: S.inputValue,
          }),
          y == null
            ? null
            : (0, Q.jsx)(`div`, {
                className: `flex min-h-9 items-start gap-2 pt-0.5`,
                "data-recipient-row-trailing": `true`,
                children: y,
              }),
        ],
      }),
      W && ue != null
        ? (0, Q.jsx)(en, {
            className: `z-[var(--wb-menu-z-index,70)] w-80 max-w-full rounded-2xl [background:var(--oai-wb-surface-primary)] shadow-[0_0_0_1px_hsla(0,0%,0%,0.1),0_4px_11px_hsla(0,0%,0%,0.1)]`,
            container: ue,
            floatingRef: I.setFloating,
            style: { ...tt, ...L },
            children: (0, Q.jsx)(`div`, {
              className: `max-h-[inherit] overflow-y-auto p-1`,
              "data-writing-block-email-recipient-popover": ``,
              id: x,
              role: `listbox`,
              children:
                re && U.length === 0
                  ? (0, Q.jsxs)(`div`, {
                      "aria-live": `polite`,
                      className: `flex min-h-16 items-center gap-3 px-3 py-3 [color:var(--oai-wb-text-secondary)]`,
                      role: `status`,
                      children: [
                        (0, Q.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `size-5 animate-spin rounded-full border-2 border-current border-e-transparent`,
                        }),
                        (0, Q.jsx)(`span`, { children: u }),
                      ],
                    })
                  : U.map((t, n) =>
                      (0, Q.jsxs)(
                        `button`,
                        {
                          "aria-selected": n === O,
                          className: d(
                            `flex h-12 w-full cursor-pointer items-center gap-2 rounded-xl border-0 bg-transparent px-2 text-start`,
                            n === O &&
                              `[background:var(--oai-wb-interactive-secondary-hover)]`,
                          ),
                          id: `${x}-option-${n}`,
                          onClick: () => oe(t),
                          onMouseEnter: () => k(n),
                          onPointerDown: (e) => e.preventDefault(),
                          role: `option`,
                          type: `button`,
                          children: [
                            (0, Q.jsx)(nn, {
                              colors: e,
                              contact: t,
                              label: l.recipientAvatar,
                              size: `suggestion`,
                            }),
                            (0, Q.jsxs)(`span`, {
                              className: `flex min-w-0 flex-col justify-center leading-tight`,
                              children: [
                                (0, Q.jsx)(`span`, {
                                  className: `truncate text-sm`,
                                  children: t.email,
                                }),
                                t.name?.trim()
                                  ? (0, Q.jsx)(`span`, {
                                      className: `truncate text-xs [color:var(--oai-wb-text-secondary)]`,
                                      children: t.name,
                                    })
                                  : null,
                              ],
                            }),
                          ],
                        },
                        t.id ?? t.email,
                      ),
                    ),
            }),
          })
        : null,
    ],
  });
}
function en(e) {
  let t = (0, cn.c)(10),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ container: n, floatingRef: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a;
  t[4] !== r || t[5] !== i
    ? ((a = (0, Q.jsx)(`div`, { ...i, ref: r })),
      (t[4] = r),
      (t[5] = i),
      (t[6] = a))
    : (a = t[6]);
  let o;
  return (
    t[7] !== n || t[8] !== a
      ? ((o = (0, ln.createPortal)(a, n)), (t[7] = n), (t[8] = a), (t[9] = o))
      : (o = t[9]),
    o
  );
}
function tn({
  avatarFallbackColors: e,
  copiedIcon: t,
  copyIcon: n,
  isEditingDisabled: r,
  isOpen: i,
  ariaLabels: a,
  onCopyEmail: s,
  onOpenChange: c,
  onRemove: l,
  removeIcon: u,
  token: f,
}) {
  let [p, m] = (0, Z.useState)(!1),
    h = (0, Z.useRef)(null),
    g = (0, Z.useRef)(null),
    _ = (0, Z.useRef)(null),
    v = (0, Z.useRef)(c);
  v.current = c;
  let y = f.contact ?? { email: f.email },
    b = typeof y.id == `string` && typeof y.name == `string`,
    x = (y.name?.trim() ? y.name : null) ?? f.email,
    { refs: S, floatingStyles: C } = ut({
      middleware: [dt(4), ft(), it({ padding: 8 })],
      placement: `bottom-start`,
      whileElementsMounted: o,
    }),
    w = S.setReference,
    T = S.setFloating;
  ((0, Z.useEffect)(
    () => () => {
      _.current != null && clearTimeout(_.current);
    },
    [],
  ),
    (0, Z.useEffect)(() => {
      if (!i) return;
      let e = h.current,
        t = g.current,
        n = e?.ownerDocument,
        r = n?.defaultView;
      if (e == null || t == null || n == null || r == null) return;
      let a = () => {
          v.current(!1);
        },
        o = (t) => {
          t.key === `Escape` &&
            (t.preventDefault(), t.stopPropagation(), a(), e.focus());
        },
        s = (n) => {
          n.target instanceof r.Node &&
            !e.contains(n.target) &&
            !t.contains(n.target) &&
            a();
        };
      return (
        n.addEventListener(`keydown`, o),
        n.addEventListener(`pointerdown`, s, !0),
        () => {
          (n.removeEventListener(`keydown`, o),
            n.removeEventListener(`pointerdown`, s, !0));
        }
      );
    }, [i]));
  let E = (0, Q.jsxs)(`div`, {
      className: `group/email flex min-w-0 items-center gap-1 [color:var(--oai-wb-text-secondary)]`,
      children: [
        (0, Q.jsx)(`div`, {
          className: d(`min-w-0 truncate`, b ? `text-lg` : `text-base`),
          children: f.email,
        }),
        s == null
          ? null
          : (0, Q.jsx)(`button`, {
              "aria-label": p ? a.copiedEmail : a.copyEmail,
              className: `shrink-0 rounded-md border-0 bg-transparent p-1 opacity-0 transition-opacity group-hover/email:opacity-100 focus-visible:opacity-100 hover:[background:var(--oai-wb-surface-secondary)] hover:[color:var(--oai-wb-text-primary)] focus-visible:[background:var(--oai-wb-surface-secondary)] focus-visible:[color:var(--oai-wb-text-primary)]`,
              onClick: (e) => {
                s != null &&
                  (e.stopPropagation(),
                  Promise.resolve(s(f.email, e)).then(
                    () => {
                      (_.current != null && clearTimeout(_.current),
                        m(!0),
                        (_.current = setTimeout(() => {
                          ((_.current = null), m(!1));
                        }, 2e3)));
                    },
                    () => void 0,
                  ));
              },
              type: `button`,
              children: p ? t : n,
            }),
      ],
    }),
    D = h.current?.ownerDocument;
  return (0, Q.jsxs)(`div`, {
    className: d(
      `mx-0.5 mt-0.5 mb-0 inline-flex h-8 items-center gap-1 rounded-[24px] border bg-transparent pe-2 py-0 text-base [border-color:var(--oai-wb-divider)] data-[state=open]:[background:var(--oai-wb-divider)]`,
      b ? `ps-1` : `ps-[9px]`,
      r
        ? `cursor-default`
        : `cursor-pointer hover:[background:var(--oai-wb-interactive-secondary-hover)]`,
    ),
    "data-state": i ? `open` : void 0,
    children: [
      (0, Q.jsxs)(`div`, {
        ref: (e) => {
          ((h.current = e), w(e));
        },
        "aria-disabled": r || void 0,
        "aria-expanded": i,
        "aria-haspopup": `dialog`,
        "aria-label": x,
        className: d(
          `flex min-w-0 items-center`,
          b ? `gap-1.5` : `gap-1`,
          r ? `cursor-default` : `cursor-pointer`,
        ),
        onClick: () => {
          r || c(!i);
        },
        onKeyDown: (e) => {
          !r &&
            (e.key === `Enter` || e.key === ` `) &&
            (e.preventDefault(), c(!i));
        },
        role: `button`,
        tabIndex: r ? -1 : 0,
        children: [
          b
            ? (0, Q.jsx)(nn, {
                colors: e,
                contact: y,
                label: a.recipientAvatar,
                size: `chip`,
              })
            : null,
          (0, Q.jsx)(`span`, {
            className: `min-w-0 truncate leading-5`,
            children: x,
          }),
        ],
      }),
      (0, Q.jsx)(`button`, {
        "aria-label": a.removeRecipient(x),
        className: `inline-flex cursor-pointer items-center border-0 bg-transparent p-0 disabled:cursor-default`,
        disabled: r,
        onClick: (e) => {
          (e.stopPropagation(), r || l());
        },
        onPointerDown: (e) => e.stopPropagation(),
        type: `button`,
        children: u,
      }),
      i && D != null
        ? (0, ln.createPortal)(
            (0, Q.jsx)(`div`, {
              ref: (e) => {
                ((g.current = e), T(e));
              },
              "aria-label": x,
              className: `z-[calc(var(--wb-menu-z-index,70)+1)] [font-family:var(--oai-wb-font-sans)]`,
              "data-writing-block-email-recipient-popover": ``,
              role: `dialog`,
              style: { ...tt, ...C },
              children: b
                ? (0, Q.jsxs)(`div`, {
                    className: `flex w-[320px] items-center gap-4 rounded-2xl border p-5 [background:var(--oai-wb-surface-primary)] [border-color:var(--oai-wb-divider)] [box-shadow:0_8px_24px_rgba(0,0,0,0.08)]`,
                    children: [
                      (0, Q.jsx)(nn, {
                        colors: e,
                        contact: y,
                        label: a.recipientAvatar,
                        size: `large`,
                      }),
                      (0, Q.jsxs)(`div`, {
                        className: `min-w-0`,
                        children: [
                          (0, Q.jsx)(`div`, {
                            className: `truncate text-lg font-medium`,
                            children: y.name,
                          }),
                          E,
                        ],
                      }),
                    ],
                  })
                : (0, Q.jsx)(`div`, {
                    className: `w-[260px] rounded-2xl border p-3 [background:var(--oai-wb-surface-primary)] [border-color:var(--oai-wb-divider)] [box-shadow:0_8px_24px_rgba(0,0,0,0.08)]`,
                    children: E,
                  }),
            }),
            D.body,
          )
        : null,
    ],
  });
}
function nn(e) {
  let t = (0, cn.c)(19),
    { colors: n, contact: r, label: i, size: a } = e,
    [o, s] = (0, Z.useState)(!1),
    c =
      a === `large`
        ? `h-12 w-12 text-lg`
        : a === `suggestion`
          ? `h-7 w-7 text-sm`
          : `h-6 w-6 text-sm`;
  if (r.avatar_url != null && !o) {
    let e;
    t[0] === c
      ? (e = t[1])
      : ((e = d(`block shrink-0 rounded-full object-cover`, c)),
        (t[0] = c),
        (t[1] = e));
    let n;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = () => s(!0)), (t[2] = n))
      : (n = t[2]);
    let i;
    return (
      t[3] !== r.avatar_url || t[4] !== e
        ? ((i = (0, Q.jsx)(`img`, {
            alt: ``,
            className: e,
            onError: n,
            referrerPolicy: `no-referrer`,
            src: r.avatar_url,
          })),
          (t[3] = r.avatar_url),
          (t[4] = e),
          (t[5] = i))
        : (i = t[5]),
      i
    );
  }
  let l;
  t[6] === n
    ? (l = t[7])
    : ((l = n?.length ? n : [`var(--oai-wb-accent)`]), (t[6] = n), (t[7] = l));
  let u = l,
    f = r.email,
    p = Array.from(f).reduce(rn, 0),
    m;
  t[8] === c
    ? (m = t[9])
    : ((m = d(
        `flex shrink-0 items-center justify-center rounded-full font-medium text-white`,
        c,
      )),
      (t[8] = c),
      (t[9] = m));
  let h = u[p % u.length],
    g;
  t[10] === h
    ? (g = t[11])
    : ((g = { backgroundColor: h }), (t[10] = h), (t[11] = g));
  let _;
  t[12] === f
    ? (_ = t[13])
    : ((_ = f.trim().charAt(0).toUpperCase() || `?`), (t[12] = f), (t[13] = _));
  let v;
  return (
    t[14] !== i || t[15] !== m || t[16] !== g || t[17] !== _
      ? ((v = (0, Q.jsx)(`span`, {
          "aria-label": i,
          className: m,
          role: `img`,
          style: g,
          children: _,
        })),
        (t[14] = i),
        (t[15] = m),
        (t[16] = g),
        (t[17] = _),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
function rn(e, t) {
  return e + t.charCodeAt(0);
}
function an(e, t) {
  let n = e?.ownerDocument.defaultView;
  if (n?.requestAnimationFrame == null) {
    setTimeout(t, 0);
    return;
  }
  n.requestAnimationFrame(t);
}
function on(e, t = []) {
  let { recipients: n, unfinishedValue: r } = Fe(e, t);
  return {
    inputValue: r,
    tokens: sn(n.map((e) => ({ id: e.email, email: e.email, contact: e }))),
  };
}
function sn(e) {
  return e.map((e, t) => ({ ...e, id: `${e.email}::${t}` }));
}
var cn, ln, Z, Q, un, dn, fn;
function pn() {
  return (pn = e(() => {
    ((cn = G()),
      at(),
      j(),
      (ln = E()),
      (Z = L()),
      qe(),
      nt(),
      (Q = B()),
      (un = 300),
      (dn = 7),
      (fn = 8));
  }))();
}
function mn(e) {
  let t = (0, hn.c)(30),
    {
      ariaLabels: n,
      avatarFallbackColors: r,
      contacts: i,
      displayMode: a,
      getContactsForQuery: o,
      getContactQueryStatus: s,
      icons: c,
      isEditingDisabled: l,
      labels: u,
      onContactSelected: d,
      onCopyEmail: f,
      onMetadataChange: p,
      onSearch: m,
      onValueChange: h,
      portalContainer: g,
      renderSender: _,
      values: v,
    } = e,
    y;
  t[0] !== n.bccInput ||
  t[1] !== n.ccInput ||
  t[2] !== n.copiedEmail ||
  t[3] !== n.copyEmail ||
  t[4] !== n.recipientAvatar ||
  t[5] !== n.recipientInput ||
  t[6] !== n.removeRecipient ||
  t[7] !== r ||
  t[8] !== s ||
  t[9] !== o ||
  t[10] !== c.copied ||
  t[11] !== c.copy ||
  t[12] !== c.remove ||
  t[13] !== l ||
  t[14] !== u.loadingContacts ||
  t[15] !== d ||
  t[16] !== f ||
  t[17] !== p ||
  t[18] !== m ||
  t[19] !== h ||
  t[20] !== g
    ? ((y = (e) => {
        let {
          contacts: t,
          displayMode: i,
          field: a,
          label: _,
          trailingContent: v,
          value: y,
        } = e;
        return (0, gn.jsx)(Qt, {
          ariaLabels: {
            copiedEmail: n.copiedEmail,
            copyEmail: n.copyEmail,
            input:
              a === `recipient`
                ? n.recipientInput
                : a === `cc`
                  ? n.ccInput
                  : n.bccInput,
            recipientAvatar: n.recipientAvatar,
            removeRecipient: n.removeRecipient,
          },
          avatarFallbackColors: r,
          contacts: t,
          copiedIcon: c.copied,
          copyIcon: c.copy,
          displayMode: i,
          field: a,
          getContactsForQuery: o,
          getContactQueryStatus: s,
          isEditingDisabled: l,
          label: _,
          loadingContacts: u.loadingContacts,
          onContactSelected: () => d?.(a),
          onCopyEmail: f,
          onMetadataChange: (e, t, n) => p(a, e, t, n),
          onSearch: m,
          onValueChange: (e) => h(a, e),
          portalContainer: g,
          removeIcon: c.remove,
          trailingContent: v,
          value: y,
        });
      }),
      (t[0] = n.bccInput),
      (t[1] = n.ccInput),
      (t[2] = n.copiedEmail),
      (t[3] = n.copyEmail),
      (t[4] = n.recipientAvatar),
      (t[5] = n.recipientInput),
      (t[6] = n.removeRecipient),
      (t[7] = r),
      (t[8] = s),
      (t[9] = o),
      (t[10] = c.copied),
      (t[11] = c.copy),
      (t[12] = c.remove),
      (t[13] = l),
      (t[14] = u.loadingContacts),
      (t[15] = d),
      (t[16] = f),
      (t[17] = p),
      (t[18] = m),
      (t[19] = h),
      (t[20] = g),
      (t[21] = y))
    : (y = t[21]);
  let b;
  return (
    t[22] !== i ||
    t[23] !== a ||
    t[24] !== l ||
    t[25] !== u ||
    t[26] !== _ ||
    t[27] !== y ||
    t[28] !== v
      ? ((b = (0, gn.jsx)(Vt, {
          contacts: i,
          displayMode: a,
          isEditingDisabled: l,
          labels: u,
          renderRecipientRow: y,
          renderSender: _,
          values: v,
        })),
        (t[22] = i),
        (t[23] = a),
        (t[24] = l),
        (t[25] = u),
        (t[26] = _),
        (t[27] = y),
        (t[28] = v),
        (t[29] = b))
      : (b = t[29]),
    b
  );
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    ((hn = G()), Zt(), pn(), (gn = B()));
  }))();
}
function vn(e) {
  let t = (0, bn.c)(17),
    { controls: n, labels: r, renderButton: i } = e;
  if (!n.hasSessionEdits || n.hasActivePreview === !0) return null;
  let a = yn,
    o = n.isInteractionDisabled === !0 || !n.canUndo,
    s;
  t[0] !== n.onUndo ||
  t[1] !== r.undoButton ||
  t[2] !== r.undoTooltip ||
  t[3] !== i ||
  t[4] !== o
    ? ((s = i({
        action: `undo`,
        disabled: o,
        label: r.undoButton,
        onClick: n.onUndo,
        onMouseDown: a,
        tooltip: r.undoTooltip,
      })),
      (t[0] = n.onUndo),
      (t[1] = r.undoButton),
      (t[2] = r.undoTooltip),
      (t[3] = i),
      (t[4] = o),
      (t[5] = s))
    : (s = t[5]);
  let c;
  t[6] !== n.canRedo ||
  t[7] !== n.isInteractionDisabled ||
  t[8] !== n.onRedo ||
  t[9] !== n.showRedoButton ||
  t[10] !== r.redoButton ||
  t[11] !== r.redoTooltip ||
  t[12] !== i
    ? ((c = n.showRedoButton
        ? i({
            action: `redo`,
            disabled: n.isInteractionDisabled === !0 || !n.canRedo,
            label: r.redoButton,
            onClick: n.onRedo,
            onMouseDown: a,
            tooltip: r.redoTooltip,
          })
        : null),
      (t[6] = n.canRedo),
      (t[7] = n.isInteractionDisabled),
      (t[8] = n.onRedo),
      (t[9] = n.showRedoButton),
      (t[10] = r.redoButton),
      (t[11] = r.redoTooltip),
      (t[12] = i),
      (t[13] = c))
    : (c = t[13]);
  let l;
  return (
    t[14] !== s || t[15] !== c
      ? ((l = (0, xn.jsxs)(xn.Fragment, { children: [s, c] })),
        (t[14] = s),
        (t[15] = c),
        (t[16] = l))
      : (l = t[16]),
    l
  );
}
function yn(e) {
  e.preventDefault();
}
var bn, xn;
function Sn() {
  return (Sn = e(() => {
    ((bn = G()), (xn = B()));
  }))();
}
function Cn({
  activeOptionId: e,
  ariaLabel: t,
  options: n,
  className: r,
  chevronIcon: i,
  disabled: a = !1,
  onOptionChange: o,
  placement: s = `body`,
  renderMenu: c,
}) {
  let l = (0, En.useRef)(null),
    u = (0, En.useId)(),
    f = (0, En.useRef)(null),
    p = (0, En.useRef)(!1),
    [m, h] = (0, En.useState)(!1),
    [g, _] = (0, En.useState)(!1),
    v = c != null,
    y = JSON.stringify(n.map((e) => e.id)),
    b = v && (m || g);
  if (
    ((0, En.useLayoutEffect)(() => {
      let e = l.current;
      if (!v || e == null) return;
      let t,
        n = () => {
          let n = e.scrollWidth > e.clientWidth;
          n !== t &&
            ((t = n),
            (p.current =
              e.contains(document.activeElement) ||
              f.current === document.activeElement),
            h(n));
        };
      if ((n(), typeof ResizeObserver > `u`)) return;
      let r = new ResizeObserver(n);
      r.observe(e);
      for (let t of e.children) r.observe(t);
      return () => r.disconnect();
    }, [v, y]),
    (0, En.useLayoutEffect)(() => {
      if (!p.current) return;
      p.current = !1;
      let e = document.activeElement,
        t = requestAnimationFrame(() => {
          (document.activeElement === e ||
            document.activeElement === document.body) &&
            (b
              ? f.current?.focus()
              : l.current?.querySelector(`[aria-selected="true"]`)?.focus());
        });
      return () => cancelAnimationFrame(t);
    }, [b]),
    n.length === 0)
  )
    return null;
  let x = Math.max(
      0,
      n.findIndex((t) => t.id === e),
    ),
    S = n[x];
  return (0, Dn.jsxs)(`div`, {
    className: d(
      `relative min-w-0`,
      s === `body`
        ? `px-[calc(var(--oai-wb-spacing)*4)] pt-[calc(var(--oai-wb-spacing)*2)] pb-0 [border-bottom:1px_solid_var(--oai-wb-divider)]`
        : `flex-[1_1_auto]`,
      r,
    ),
    style: { ...tt },
    children: [
      (0, Dn.jsx)(`div`, {
        "aria-label": t,
        "aria-hidden": b || void 0,
        className: d(
          `mx-[calc(var(--oai-wb-spacing)*-1)] flex min-w-0 gap-[var(--oai-wb-spacing)] overflow-x-auto overflow-y-hidden px-[var(--oai-wb-spacing)]`,
          b && `invisible`,
          s === `body`
            ? `mt-[calc(var(--oai-wb-spacing)*-1)] pt-[var(--oai-wb-spacing)] pb-[calc(var(--oai-wb-spacing)*2)]`
            : `my-[calc(var(--oai-wb-spacing)*-1)] py-[var(--oai-wb-spacing)]`,
        ),
        inert: b || void 0,
        ref: l,
        role: `tablist`,
        children: n.map((t, n) => {
          let r = t.id === e,
            i = a || t.disabled === !0,
            c = t.isGenerating === !0;
          return (0, Dn.jsx)(
            `button`,
            {
              "aria-selected": r,
              className: d(
                `flex-[0_1_auto] rounded-full border-0 px-[calc(var(--oai-wb-spacing)*3)] whitespace-nowrap [font-family:inherit] [font-stretch:inherit] [font-style:inherit] [font-variant:inherit] font-medium first:ms-auto focus-visible:[outline:2px_solid_var(--oai-wb-focus)] focus-visible:[outline-offset:1px]`,
                s === `body`
                  ? `block h-[calc(var(--oai-wb-spacing)*7)] py-[calc(var(--oai-wb-spacing)*1.5)] text-[0.75rem] [align-items:normal]`
                  : `flex h-[calc(var(--oai-wb-spacing)*9)] items-center py-0 [font-size:var(--oai-wb-font-size)]`,
                s === `header` && n === 0 && `ms-auto`,
                i && c
                  ? `cursor-not-allowed [background:var(--oai-wb-surface-primary)] [color:var(--oai-wb-text-tertiary)]`
                  : d(
                      i ? `cursor-not-allowed opacity-50` : `cursor-pointer`,
                      r
                        ? `[background:var(--oai-wb-surface-secondary)] [color:var(--oai-wb-text-primary)]`
                        : d(
                            `[background:transparent] [color:var(--oai-wb-text-tertiary)]`,
                            !i &&
                              `hover:[background:var(--oai-wb-surface-secondary)] hover:[color:var(--oai-wb-text-primary)]`,
                          ),
                    ),
                t.className,
              ),
              "data-active": r ? `true` : void 0,
              "data-generating": t.isGenerating ? `true` : void 0,
              "data-loading": t.isLoading ? `true` : void 0,
              disabled: i,
              onClick: () => o(t.id),
              role: `tab`,
              type: `button`,
              children: (0, Dn.jsxs)(`span`, {
                className: d(
                  `inline-flex items-center gap-[var(--oai-wb-spacing)]`,
                  c && `cursor-not-allowed`,
                  t.labelClassName,
                ),
                "data-testid": `writing-block-option-tab-label`,
                children: [
                  (0, Dn.jsx)(`span`, {
                    className: `inline-flex items-center text-[1.2em] leading-none`,
                    children: Tn(n),
                  }),
                  ` `,
                  typeof t.label == `string` ? wn(t.label) : t.label,
                ],
              }),
            },
            t.id,
          );
        }),
      }),
      b &&
        c != null &&
        (0, Dn.jsx)(`div`, {
          className: d(
            `absolute flex min-w-0 justify-end`,
            s === `body`
              ? `inset-x-[calc(var(--oai-wb-spacing)*4)] top-[calc(var(--oai-wb-spacing)*2)]`
              : `inset-x-0 top-0`,
          ),
          children: c({
            activeOptionId: e,
            disabled: a,
            options: n.map((e, t) => ({
              ...e,
              textValue:
                e.textValue ?? (typeof e.label == `string` ? e.label : void 0),
              label: (0, Dn.jsxs)(`span`, {
                className: `inline-flex max-w-full min-w-0 items-center gap-[var(--oai-wb-spacing)]`,
                style: tt,
                children: [
                  (0, Dn.jsx)(`span`, {
                    className: `inline-flex shrink-0 items-center text-[1.2em] leading-none`,
                    children: Tn(t),
                  }),
                  ` `,
                  (0, Dn.jsx)(`span`, {
                    className: `min-w-0 wrap-anywhere`,
                    children: e.label,
                  }),
                ],
              }),
            })),
            onOptionChange: o,
            onOpenChange: (e) => {
              if (!e && !m) {
                let e = document.activeElement;
                p.current =
                  e === f.current || e?.closest(`[role="menu"]`) != null;
              }
              _(e);
            },
            trigger: (0, Dn.jsxs)(`button`, {
              "aria-label": t,
              "aria-describedby": u,
              "aria-busy": S?.isLoading,
              className: d(
                `flex max-w-full items-center gap-[var(--oai-wb-spacing)] rounded-full border-0 px-[calc(var(--oai-wb-spacing)*3)] [background:var(--oai-wb-surface-secondary)] [color:var(--oai-wb-text-primary)] [font-family:inherit] font-medium focus-visible:[outline:2px_solid_var(--oai-wb-focus)] focus-visible:[outline-offset:1px]`,
                s === `body`
                  ? `h-[calc(var(--oai-wb-spacing)*7)] text-[0.75rem]`
                  : `h-[calc(var(--oai-wb-spacing)*9)] [font-size:var(--oai-wb-font-size)]`,
                a ? `cursor-not-allowed opacity-50` : `cursor-pointer`,
              ),
              disabled: a,
              "data-loading": S?.isLoading || void 0,
              ref: f,
              type: `button`,
              children: [
                (0, Dn.jsxs)(`span`, {
                  className: d(
                    `inline-flex min-w-0 items-center gap-[var(--oai-wb-spacing)]`,
                    S?.labelClassName,
                  ),
                  id: u,
                  children: [
                    (0, Dn.jsx)(`span`, {
                      className: `inline-flex shrink-0 items-center text-[1.2em] leading-none`,
                      children: Tn(x),
                    }),
                    ` `,
                    (0, Dn.jsx)(`span`, {
                      className: `truncate`,
                      children: S?.label,
                    }),
                  ],
                }),
                i,
              ],
            }),
          }),
        }),
    ],
  });
}
function wn(e) {
  let t = Array.from(e);
  return t.length <= On ? e : `${t.slice(0, 23).join(``).trimEnd()}…`;
}
function Tn(e) {
  let t = e + 1;
  return t > kn ? `${t}.` : String.fromCodePoint(9312 + e);
}
var En, Dn, On, kn;
function An() {
  return (An = e(() => {
    (j(), (En = L()), nt(), (Dn = B()), (On = 24), (kn = 20));
  }))();
}
function jn(e) {
  let t = (0, Fn.c)(53),
    {
      actionOption: n,
      ariaLabel: r,
      className: i,
      chevronIcon: a,
      disabled: o,
      isLoadingOptions: s,
      loadingLabelClassName: c,
      loadingOptionLabel: l,
      onOptionClick: u,
      onSelectionChange: d,
      options: f,
      originalLabel: p,
      placement: m,
      primaryOptionLabel: h,
      selection: g,
      renderMenu: _,
    } = e,
    v = o !== void 0 && o,
    y = s !== void 0 && s,
    b = m === void 0 ? `body` : m,
    x = h ?? f[0]?.label,
    S;
  t[0] !== l || t[1] !== f || t[2] !== x
    ? ((S = l != null && (x === l || f.some((e) => e.label === l))),
      (t[0] = l),
      (t[1] = f),
      (t[2] = x),
      (t[3] = S))
    : (S = t[3]);
  let C = y && l != null && !S;
  if (!(f.length > 0 || C || n != null || x != null)) return null;
  let w;
  t[4] !== y || t[5] !== l || t[6] !== x
    ? ((w = Pn(x, l, y)), (t[4] = y), (t[5] = l), (t[6] = x), (t[7] = w))
    : (w = t[7]);
  let T = w,
    E = x ?? p,
    D = T ? c : void 0,
    O;
  t[8] !== T || t[9] !== E || t[10] !== D
    ? ((O = { id: Ln, isLoading: T, label: E, labelClassName: D }),
      (t[8] = T),
      (t[9] = E),
      (t[10] = D),
      (t[11] = O))
    : (O = t[11]);
  let k;
  if (
    t[12] !== n ||
    t[13] !== y ||
    t[14] !== c ||
    t[15] !== l ||
    t[16] !== f ||
    t[17] !== C ||
    t[18] !== O
  ) {
    let e;
    if (
      (t[20] !== y || t[21] !== c || t[22] !== l
        ? ((e = (e, t) => {
            let n = t + 1,
              r = Pn(e.label, l, y);
            return {
              id: Mn(e.id, n),
              isLoading: r,
              label: e.label,
              labelClassName: r ? c : void 0,
            };
          }),
          (t[20] = y),
          (t[21] = c),
          (t[22] = l),
          (t[23] = e))
        : (e = t[23]),
      (k = [O, ...f.slice(1).map(e)]),
      C)
    ) {
      let e;
      (t[24] !== c || t[25] !== l
        ? ((e = {
            disabled: !0,
            id: Rn,
            isGenerating: !0,
            isLoading: !0,
            label: l,
            labelClassName: c,
          }),
          (t[24] = c),
          (t[25] = l),
          (t[26] = e))
        : (e = t[26]),
        k.push(e));
    }
    if (n != null) {
      let e = n.isLoading,
        r;
      t[27] === n.id
        ? (r = t[28])
        : ((r = Nn(n.id)), (t[27] = n.id), (t[28] = r));
      let i = n.isLoading ? c : void 0,
        a;
      (t[29] !== n.isLoading || t[30] !== n.label || t[31] !== r || t[32] !== i
        ? ((a = {
            disabled: e,
            id: r,
            isGenerating: n.isLoading,
            isLoading: n.isLoading,
            label: n.label,
            labelClassName: i,
          }),
          (t[29] = n.isLoading),
          (t[30] = n.label),
          (t[31] = r),
          (t[32] = i),
          (t[33] = a))
        : (a = t[33]),
        k.push(a));
    }
    ((t[12] = n),
      (t[13] = y),
      (t[14] = c),
      (t[15] = l),
      (t[16] = f),
      (t[17] = C),
      (t[18] = O),
      (t[19] = k));
  } else k = t[19];
  let A;
  t[34] !== n || t[35] !== g
    ? ((A =
        n?.isActive === !0 ? Nn(n.id) : g.isOriginal ? Ln : Mn(g.id, g.index)),
      (t[34] = n),
      (t[35] = g),
      (t[36] = A))
    : (A = t[36]);
  let j = A,
    M;
  t[37] !== n || t[38] !== u || t[39] !== d || t[40] !== f || t[41] !== x
    ? ((M = (e) => {
        if (n != null && e === Nn(n.id)) {
          n.onAction();
          return;
        }
        if (e === Ln) {
          let e = { isOriginal: !0 };
          (x != null && u?.({ index: 0, label: x, selection: e }), d(e));
          return;
        }
        let t = f.findIndex((t, n) => Mn(t.id, n) === e),
          r = f[t];
        if (r == null || t < 1) return;
        let i = { id: r.id, index: t, isOriginal: !1 };
        (u?.({ index: t, label: r.label, selection: i }), d(i));
      }),
      (t[37] = n),
      (t[38] = u),
      (t[39] = d),
      (t[40] = f),
      (t[41] = x),
      (t[42] = M))
    : (M = t[42]);
  let N;
  return (
    t[43] !== j ||
    t[44] !== r ||
    t[45] !== a ||
    t[46] !== i ||
    t[47] !== v ||
    t[48] !== b ||
    t[49] !== _ ||
    t[50] !== M ||
    t[51] !== k
      ? ((N = (0, In.jsx)(Cn, {
          activeOptionId: j,
          ariaLabel: r,
          className: i,
          chevronIcon: a,
          disabled: v,
          onOptionChange: M,
          options: k,
          placement: b,
          renderMenu: _,
        })),
        (t[43] = j),
        (t[44] = r),
        (t[45] = a),
        (t[46] = i),
        (t[47] = v),
        (t[48] = b),
        (t[49] = _),
        (t[50] = M),
        (t[51] = k),
        (t[52] = N))
      : (N = t[52]),
    N
  );
}
function Mn(e, t) {
  return `${e}:${t}`;
}
function Nn(e) {
  return `${zn}:${e}`;
}
function Pn(e, t, n) {
  return n && e != null && t != null && t === e;
}
var Fn, In, Ln, Rn, zn;
function Bn() {
  return (Bn = e(() => {
    ((Fn = G()),
      An(),
      (In = B()),
      (Ln = `__writing-block-original__`),
      (Rn = `__writing-block-generating__`),
      (zn = `__writing-block-action__`));
  }))();
}
function Vn(e) {
  let t = (0, Hn.c)(18),
    {
      activeToneSectionId: n,
      content: r,
      externalContentUpdate: i,
      onToneSectionSelect: a,
      proseMirrorStore: o,
      toneSections: s,
    } = e,
    [c] = (0, Un.useState)($e),
    l = o ?? c,
    u = Xe(l),
    [d, f] = (0, Un.useState)(s?.[0]?.id ?? null),
    p = n ?? d,
    m;
  t[0] !== p || t[1] !== s
    ? ((m = s?.find((e) => e.id === p) ?? s?.[0]),
      (t[0] = p),
      (t[1] = s),
      (t[2] = m))
    : (m = t[2]);
  let h = m,
    g = h?.id,
    _ = h?.content ?? r,
    v = o != null,
    y;
  t[3] !== h?.id || t[4] !== n || t[5] !== a || t[6] !== l
    ? ((y = (e) => {
        e !== h?.id && (l.setView(null), n ?? f(e), a?.(e));
      }),
      (t[3] = h?.id),
      (t[4] = n),
      (t[5] = a),
      (t[6] = l),
      (t[7] = y))
    : (y = t[7]);
  let b;
  return (
    t[8] !== h ||
    t[9] !== i ||
    t[10] !== u ||
    t[11] !== l ||
    t[12] !== g ||
    t[13] !== _ ||
    t[14] !== v ||
    t[15] !== y ||
    t[16] !== s
      ? ((b = {
          ...u,
          activeToneSection: h,
          activeToneSectionId: g,
          displayedContent: _,
          externalContentUpdate: i,
          isProseMirrorStoreShared: v,
          proseMirrorStore: l,
          selectToneSection: y,
          toneSections: s,
        }),
        (t[8] = h),
        (t[9] = i),
        (t[10] = u),
        (t[11] = l),
        (t[12] = g),
        (t[13] = _),
        (t[14] = v),
        (t[15] = y),
        (t[16] = s),
        (t[17] = b))
      : (b = t[17]),
    b
  );
}
var Hn, Un;
function Wn() {
  return (Wn = e(() => {
    ((Hn = G()), Ze(), (Un = L()));
  }))();
}
function Gn(e) {
  let t = (0, Kn.c)(37),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({
        createEditor: n,
        onBeforeExternalContentUpdate: r,
        state: a,
        ...i
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o;
  if (t[5] !== a.displayedContent || t[6] !== a.externalContentUpdate) {
    let e = Te();
    ((o =
      a.externalContentUpdate == null
        ? a.displayedContent
        : e.serialize(e.parse(a.displayedContent))),
      (t[5] = a.displayedContent),
      (t[6] = a.externalContentUpdate),
      (t[7] = o));
  } else o = t[7];
  let s = o,
    c = a.editorView,
    l;
  t[8] !== s || t[9] !== a
    ? ((l = wt(a, a.externalContentUpdate, s)),
      (t[8] = s),
      (t[9] = a),
      (t[10] = l))
    : (l = t[10]);
  let u = l,
    d;
  t[11] === a.externalContentUpdate
    ? (d = t[12])
    : ((d = () => a.externalContentUpdate),
      (t[11] = a.externalContentUpdate),
      (t[12] = d));
  let f = ie(d),
    p;
  t[13] === r
    ? (p = t[14])
    : ((p = (e) => {
        r?.(e);
      }),
      (t[13] = r),
      (t[14] = p));
  let m = ie(p),
    h = (0, qn.useRef)(null),
    g;
  t[15] !== n ||
  t[16] !== f ||
  t[17] !== m ||
  t[18] !== a.isProseMirrorStoreShared ||
  t[19] !== a.proseMirrorStore
    ? ((g = (e) => {
        let t = n({
          ...e,
          getExternalContentUpdate: f,
          onBeforeExternalContentUpdate: m,
          proseMirrorStore: a.isProseMirrorStoreShared
            ? a.proseMirrorStore
            : void 0,
        });
        return (
          (h.current = t),
          {
            ...t,
            destroy() {
              (h.current === t && (h.current = null), t.destroy());
            },
          }
        );
      }),
      (t[15] = n),
      (t[16] = f),
      (t[17] = m),
      (t[18] = a.isProseMirrorStoreShared),
      (t[19] = a.proseMirrorStore),
      (t[20] = g))
    : (g = t[20]);
  let _ = ie(g),
    v;
  t[21] !== c || t[22] !== s || t[23] !== a
    ? ((v = () => {
        let e = h.current;
        e?.view === c &&
          wt(a, a.externalContentUpdate, s) === `unchanged` &&
          e.setMarkdown(s);
      }),
      (t[21] = c),
      (t[22] = s),
      (t[23] = a),
      (t[24] = v))
    : (v = t[24]);
  let y = (0, qn.useEffectEvent)(v),
    b;
  t[25] === y
    ? (b = t[26])
    : ((b = () => {
        y();
      }),
      (t[25] = y),
      (t[26] = b));
  let x = a.externalContentUpdate?.key,
    S;
  (t[27] !== c || t[28] !== s || t[29] !== x
    ? ((S = [s, c, x]), (t[27] = c), (t[28] = s), (t[29] = x), (t[30] = S))
    : (S = t[30]),
    (0, qn.useEffect)(b, S));
  let C = i.editable !== !1 && u !== `changed`,
    w;
  return (
    t[31] !== _ ||
    t[32] !== s ||
    t[33] !== i ||
    t[34] !== a.proseMirrorStore ||
    t[35] !== C
      ? ((w = (0, Jn.jsx)(et, {
          ...i,
          createEditor: _,
          editable: C,
          markdown: s,
          proseMirrorStore: a.proseMirrorStore,
        })),
        (t[31] = _),
        (t[32] = s),
        (t[33] = i),
        (t[34] = a.proseMirrorStore),
        (t[35] = C),
        (t[36] = w))
      : (w = t[36]),
    w
  );
}
var Kn, qn, Jn;
function Yn() {
  return (Yn = e(() => {
    ((Kn = G()), Ce(), Qe(), (qn = L()), I(), xt(), (Jn = B()));
  }))();
}
function Xn(e, t) {
  let n = e.get(Zn, t),
    r = e.get(n.state$);
  r != null && !r.persistsUntilEdit && n.dismiss(`copy`);
}
var Zn;
function Qn() {
  return (Qn = e(() => {
    (Ce(),
      H(),
      ze(),
      p(),
      _t(),
      (Zn = i(u, (e, { signal: t, scope: n }) => {
        let r = t(null),
          i = null,
          a = null;
        return {
          state$: r,
          update(e, t) {
            let o = n.get(r);
            if (o?.dismissed == null) {
              if (o != null && !o.isStreaming) {
                if (a !== e.receivedMarkdown && o.changes != null)
                  try {
                    (e.receivedMarkdown.length > 2e4 ||
                      vt(Te().parse(e.receivedMarkdown)).text !==
                        o.changes.text) &&
                      n.set(r, { ...o, dismissed: `error` });
                  } catch {
                    n.set(r, { ...o, dismissed: `error` });
                  }
                a = e.receivedMarkdown;
                return;
              }
              if (
                ((a = e.receivedMarkdown),
                (!e.isStreaming && !e.isComplete) ||
                  e.previousMarkdown.length + e.receivedMarkdown.length > 2e4)
              ) {
                n.set(r, {
                  changes: null,
                  isStreaming: !1,
                  expiresAt: null,
                  persistsUntilEdit: t === `until-first-edit`,
                  dismissed: `error`,
                });
                return;
              }
              try {
                let a = Te();
                i?.markdown !== e.previousMarkdown &&
                  (i = {
                    markdown: e.previousMarkdown,
                    doc: a.parse(e.previousMarkdown),
                  });
                let o = bt({
                    previousDoc: i.doc,
                    receivedDoc: a.parse(
                      e.isStreaming
                        ? Ue(e.receivedMarkdown).markdown
                        : e.receivedMarkdown,
                    ),
                    isStreaming: e.isStreaming,
                    endsAtWordBoundary: /\s$/u.test(e.receivedMarkdown),
                  }),
                  s = e.isStreaming || o == null ? null : Ot(o.text, t);
                n.set(r, {
                  changes: o,
                  isStreaming: e.isStreaming,
                  expiresAt: s == null ? null : Date.now() + s,
                  persistsUntilEdit: t === `until-first-edit`,
                  dismissed: null,
                });
              } catch {
                n.set(r, {
                  changes: null,
                  isStreaming: !1,
                  expiresAt: null,
                  persistsUntilEdit: t === `until-first-edit`,
                  dismissed: `error`,
                });
              }
            }
          },
          dismiss(e) {
            let t = n.get(r);
            t != null &&
              t.dismissed == null &&
              n.set(r, { ...t, dismissed: e });
          },
        };
      })));
  }))();
}
function $n(e) {
  let t = (0, er.c)(24),
    { editorView: n, revision: r } = e,
    i = se(u),
    a = U(Zn, r.id),
    o = be(a.state$),
    s = be(Se),
    c;
  t[0] !== a || t[1] !== r || t[2] !== s
    ? ((c = () => {
        a.update(r, s);
      }),
      (t[0] = a),
      (t[1] = r),
      (t[2] = s),
      (t[3] = c))
    : (c = t[3]);
  let l = (0, tr.useEffectEvent)(c),
    d;
  t[4] === l
    ? (d = t[5])
    : ((d = () => {
        l();
      }),
      (t[4] = l),
      (t[5] = d));
  let f;
  (t[6] !== a ||
  t[7] !== r.id ||
  t[8] !== r.isComplete ||
  t[9] !== r.isStreaming ||
  t[10] !== r.previousMarkdown ||
  t[11] !== r.receivedMarkdown ||
  t[12] !== s
    ? ((f = [
        a,
        r.id,
        r.previousMarkdown,
        r.receivedMarkdown,
        r.isStreaming,
        r.isComplete,
        s,
      ]),
      (t[6] = a),
      (t[7] = r.id),
      (t[8] = r.isComplete),
      (t[9] = r.isStreaming),
      (t[10] = r.previousMarkdown),
      (t[11] = r.receivedMarkdown),
      (t[12] = s),
      (t[13] = f))
    : (f = t[13]),
    (0, tr.useEffect)(d, f));
  let p, m;
  (t[14] !== n || t[15] !== r.id || t[16] !== o
    ? ((p = () => {
        n == null || n.isDestroyed || o == null || Et(n, r.id, o);
      }),
      (m = [n, r.id, o]),
      (t[14] = n),
      (t[15] = r.id),
      (t[16] = o),
      (t[17] = p),
      (t[18] = m))
    : ((p = t[17]), (m = t[18])),
    (0, tr.useEffect)(p, m));
  let h, g;
  return (
    t[19] !== n || t[20] !== r.id || t[21] !== i
      ? ((h = () => {
          if (n == null || n.isDestroyed) return;
          let e = () => {
            n.state.selection.empty || Xn(i, r.id);
          };
          return (
            n.dom.addEventListener(`copy`, e),
            () => {
              (n.dom.removeEventListener(`copy`, e), gt(n));
            }
          );
        }),
        (g = [n, r.id, i]),
        (t[19] = n),
        (t[20] = r.id),
        (t[21] = i),
        (t[22] = h),
        (t[23] = g))
      : ((h = t[22]), (g = t[23])),
    (0, tr.useEffect)(h, g),
    null
  );
}
var er, tr;
function nr() {
  return (nr = e(() => {
    ((er = G()), H(), (tr = L()), p(), Ct(), Oe(), Qn());
  }))();
}
function rr(e) {
  let t = (0, ar.c)(89),
    {
      contacts: n,
      getContactsForQuery: r,
      isRecipientEditable: i,
      isSubjectEditable: a,
      metadata: o,
      onBlur: s,
      onRecipientChange: c,
      onRecipientMetadataChange: u,
      onSearch: d,
      onSubjectChange: f,
      renderSender: p,
      subjectKey: h,
    } = e,
    g = n === void 0 ? lr : n,
    _ = r === void 0 ? fr : r,
    y = d === void 0 ? dr : d,
    b = k(),
    x = o?.bcc ?? ``,
    S = o?.cc ?? ``,
    C = o?.recipient ?? ``,
    w;
  t[0] !== x || t[1] !== S || t[2] !== C
    ? ((w = { bcc: x, cc: S, recipient: C }),
      (t[0] = x),
      (t[1] = S),
      (t[2] = C),
      (t[3] = w))
    : (w = t[3]);
  let T = w,
    E;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = {}), (t[4] = E))
    : (E = t[4]);
  let [D, O] = (0, or.useState)(E),
    A = D.bcc?.source === T.bcc ? D.bcc.value : T.bcc,
    j = D.cc?.source === T.cc ? D.cc.value : T.cc,
    M = D.recipient?.source === T.recipient ? D.recipient.value : T.recipient,
    N;
  t[5] !== j || t[6] !== M || t[7] !== A
    ? ((N = { bcc: A, cc: j, recipient: M }),
      (t[5] = j),
      (t[6] = M),
      (t[7] = A),
      (t[8] = N))
    : (N = t[8]);
  let P = N,
    F;
  t[9] === T
    ? (F = t[10])
    : ((F = (e, t) => {
        O((n) => ({ ...n, [e]: { source: T[e], value: t } }));
      }),
      (t[9] = T),
      (t[10] = F));
  let ee = F,
    I = o?.subject ?? ``,
    [L, R] = (0, or.useState)(null),
    z = L?.key === h && L?.source === I ? L.value : I,
    B;
  t[11] !== f || t[12] !== I || t[13] !== h
    ? ((B = (e) => {
        (R({ key: h, source: I, value: e }), f?.(e));
      }),
      (t[11] = f),
      (t[12] = I),
      (t[13] = h),
      (t[14] = B))
    : (B = t[14]);
  let V = B,
    H;
  t[15] === b
    ? (H = t[16])
    : ((H = b.formatMessage({
        id: `codex.writingBlock.email.recipient.field.bcc.label`,
        defaultMessage: `Bcc`,
        description: `Short field label for the blind-carbon-copy recipient line in a shared Codex Apps email writing block used by local Codex threads and Quick Chat. It appears to the left of the recipient input without punctuation; use the locale's standard abbreviation.`,
      })),
      (t[15] = b),
      (t[16] = H));
  let U;
  t[17] === b
    ? (U = t[18])
    : ((U = b.formatMessage({
        id: `codex.writingBlock.email.recipient.toggle.bcc.label`,
        defaultMessage: `Bcc`,
        description: `Short button label that reveals the blind-carbon-copy recipient line in a shared Codex Apps email writing block used by local Codex threads and Quick Chat. Use the locale's standard abbreviation.`,
      })),
      (t[17] = b),
      (t[18] = U));
  let te;
  t[19] === b
    ? (te = t[20])
    : ((te = b.formatMessage({
        id: `codex.writingBlock.email.recipient.field.cc.label`,
        defaultMessage: `Cc`,
        description: `Short field label for the carbon-copy recipient line in a shared Codex Apps email writing block used by local Codex threads and Quick Chat. It appears to the left of the recipient input without punctuation; use the locale's standard abbreviation.`,
      })),
      (t[19] = b),
      (t[20] = te));
  let ne;
  t[21] === b
    ? (ne = t[22])
    : ((ne = b.formatMessage({
        id: `codex.writingBlock.email.recipient.toggle.cc.label`,
        defaultMessage: `Cc`,
        description: `Short button label that reveals the carbon-copy recipient line in a shared Codex Apps email writing block used by local Codex threads and Quick Chat. Use the locale's standard abbreviation.`,
      })),
      (t[21] = b),
      (t[22] = ne));
  let re;
  t[23] === b
    ? (re = t[24])
    : ((re = b.formatMessage({
        id: `codex.writingBlock.email.recipient.field.to.label`,
        defaultMessage: `To`,
        description: `Short field label for the primary recipient line in a shared Codex Apps email writing block used by local Codex threads and Quick Chat. It appears to the left of the recipient input without punctuation; use the locale's standard email-client label.`,
      })),
      (t[23] = b),
      (t[24] = re));
  let W;
  t[25] === b
    ? (W = t[26])
    : ((W = b.formatMessage({
        id: `codex.writingBlock.email.recipient.empty.placeholder`,
        defaultMessage: `Recipients`,
        description: `Placeholder in the collapsed recipient row of a shared Codex Apps email writing block used by local Codex threads and Quick Chat. It appears when the To, Cc, and Bcc fields are all empty.`,
      })),
      (t[25] = b),
      (t[26] = W));
  let ie;
  t[27] !== H ||
  t[28] !== U ||
  t[29] !== te ||
  t[30] !== ne ||
  t[31] !== re ||
  t[32] !== W
    ? ((ie = {
        bcc: H,
        bccToggle: U,
        cc: te,
        ccToggle: ne,
        recipient: re,
        recipientsPlaceholder: W,
      }),
      (t[27] = H),
      (t[28] = U),
      (t[29] = te),
      (t[30] = ne),
      (t[31] = re),
      (t[32] = W),
      (t[33] = ie))
    : (ie = t[33]);
  let ae = ie,
    oe;
  t[34] === b
    ? (oe = t[35])
    : ((oe = b.formatMessage({
        id: `codex.writingBlock.email.subject.field.label`,
        defaultMessage: `Subject`,
        description: `Short field label for the subject line in a shared Codex Apps email writing block used by local Codex threads and Quick Chat. The label may also prefix copied subject text.`,
      })),
      (t[34] = b),
      (t[35] = oe));
  let se = oe,
    le;
  t[36] === b
    ? (le = t[37])
    : ((le = b.formatMessage({
        id: `codex.writingBlock.email.recipient.input.ariaLabel.to`,
        defaultMessage: `To recipients`,
        description: `Accessible label for the To recipient input in a Codex Apps email writing block. Users type or select the primary email recipients here; this label is announced by assistive technology and is not visible.`,
      })),
      (t[36] = b),
      (t[37] = le));
  let ue;
  t[38] === b
    ? (ue = t[39])
    : ((ue = b.formatMessage({
        id: `codex.writingBlock.email.recipient.input.ariaLabel.cc`,
        defaultMessage: `Cc recipients`,
        description: `Accessible label for the Cc recipient input in a Codex Apps email writing block. Users type or select carbon-copy recipients here; this label is announced by assistive technology and is not visible.`,
      })),
      (t[38] = b),
      (t[39] = ue));
  let de;
  t[40] === b
    ? (de = t[41])
    : ((de = b.formatMessage({
        id: `codex.writingBlock.email.recipient.input.ariaLabel.bcc`,
        defaultMessage: `Bcc recipients`,
        description: `Accessible label for the Bcc recipient input in a Codex Apps email writing block. Users type or select blind-carbon-copy recipients here; this label is announced by assistive technology and is not visible.`,
      })),
      (t[40] = b),
      (t[41] = de));
  let fe;
  t[42] === b
    ? (fe = t[43])
    : ((fe = b.formatMessage({
        id: `codex.writingBlock.email.recipient.contact.copy.ariaLabel.copied`,
        defaultMessage: `Copied email address`,
        description: `Accessible confirmation label on a recipient contact card after the user copies its email address in a Codex Apps email writing block. It is not visible text.`,
      })),
      (t[42] = b),
      (t[43] = fe));
  let pe;
  t[44] === b
    ? (pe = t[45])
    : ((pe = b.formatMessage({
        id: `codex.writingBlock.email.recipient.contact.copy.ariaLabel.action`,
        defaultMessage: `Copy email address`,
        description: `Accessible label for the button that copies a recipient's email address from a contact card in a Codex Apps email writing block. It is not visible text.`,
      })),
      (t[44] = b),
      (t[45] = pe));
  let me;
  t[46] === b
    ? (me = t[47])
    : ((me = b.formatMessage({
        id: `codex.writingBlock.email.recipient.contact.avatar.ariaLabel`,
        defaultMessage: `Profile avatar`,
        description: `Accessible label for a recipient's profile avatar in a Codex Apps email writing block contact chip or suggestion. It is not visible text.`,
      })),
      (t[46] = b),
      (t[47] = me));
  let he;
  t[48] !== le ||
  t[49] !== ue ||
  t[50] !== de ||
  t[51] !== fe ||
  t[52] !== pe ||
  t[53] !== me
    ? ((he = {
        recipient: le,
        cc: ue,
        bcc: de,
        copiedEmail: fe,
        copyEmail: pe,
        recipientAvatar: me,
      }),
      (t[48] = le),
      (t[49] = ue),
      (t[50] = de),
      (t[51] = fe),
      (t[52] = pe),
      (t[53] = me),
      (t[54] = he))
    : (he = t[54]);
  let G = he,
    ge;
  t[55] === b
    ? (ge = t[56])
    : ((ge = (e) =>
        b.formatMessage(
          {
            id: `codex.writingBlock.email.recipient.contact.remove.ariaLabel`,
            defaultMessage: `Remove {recipient}`,
            description: `Accessible label for the button that removes a recipient chip from a Codex Apps email writing block. Placeholder {recipient} is the displayed contact name or email address; this label is not visible text.`,
          },
          { recipient: e },
        )),
      (t[55] = b),
      (t[56] = ge));
  let _e;
  t[57] !== G.bcc ||
  t[58] !== G.cc ||
  t[59] !== G.copiedEmail ||
  t[60] !== G.copyEmail ||
  t[61] !== G.recipient ||
  t[62] !== G.recipientAvatar ||
  t[63] !== ge
    ? ((_e = {
        bccInput: G.bcc,
        ccInput: G.cc,
        copiedEmail: G.copiedEmail,
        copyEmail: G.copyEmail,
        recipientAvatar: G.recipientAvatar,
        recipientInput: G.recipient,
        removeRecipient: ge,
      }),
      (t[57] = G.bcc),
      (t[58] = G.cc),
      (t[59] = G.copiedEmail),
      (t[60] = G.copyEmail),
      (t[61] = G.recipient),
      (t[62] = G.recipientAvatar),
      (t[63] = ge),
      (t[64] = _e))
    : (_e = t[64]);
  let ve = i ? `tokenized` : `plain_text`,
    ye;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = {
        copied: (0, sr.jsx)(m, { "aria-hidden": !1, asset: v }),
        copy: (0, sr.jsx)(m, { "aria-hidden": !1, asset: l }),
        remove: (0, sr.jsx)(ce, { className: `icon-sm` }),
      }),
      (t[65] = ye))
    : (ye = t[65]);
  let be = !i,
    xe;
  t[66] !== s || t[67] !== c || t[68] !== u
    ? ((xe = (e, t, n, r) => {
        (r && c?.(e, t), u?.(e, t, n, r), r && s?.());
      }),
      (t[66] = s),
      (t[67] = c),
      (t[68] = u),
      (t[69] = xe))
    : (xe = t[69]);
  let K;
  t[70] !== g ||
  t[71] !== _ ||
  t[72] !== ee ||
  t[73] !== y ||
  t[74] !== ae ||
  t[75] !== P ||
  t[76] !== p ||
  t[77] !== _e ||
  t[78] !== ve ||
  t[79] !== be ||
  t[80] !== xe
    ? ((K = (0, sr.jsx)(mn, {
        ariaLabels: _e,
        avatarFallbackColors: ur,
        contacts: g,
        displayMode: ve,
        getContactsForQuery: _,
        icons: ye,
        isEditingDisabled: be,
        labels: ae,
        onCopyEmail: ir,
        onMetadataChange: xe,
        onSearch: y,
        onValueChange: ee,
        renderSender: p,
        values: P,
      })),
      (t[70] = g),
      (t[71] = _),
      (t[72] = ee),
      (t[73] = y),
      (t[74] = ae),
      (t[75] = P),
      (t[76] = p),
      (t[77] = _e),
      (t[78] = ve),
      (t[79] = be),
      (t[80] = xe),
      (t[81] = K))
    : (K = t[81]);
  let Se;
  return (
    t[82] !== V ||
    t[83] !== a ||
    t[84] !== s ||
    t[85] !== z ||
    t[86] !== se ||
    t[87] !== K
      ? ((Se = (0, sr.jsx)(It, {
          isSubjectEditable: a,
          onBlur: s,
          onSubjectChange: V,
          recipientClassName: `ps-4 pe-4 sm:ps-5 md:pe-5`,
          recipientFields: K,
          subject: z,
          subjectClassName: `ps-4 pe-3 sm:ps-5 sm:pe-2 md:pe-10`,
          subjectLabel: se,
          subjectPlaceholder: se,
        })),
        (t[82] = V),
        (t[83] = a),
        (t[84] = s),
        (t[85] = z),
        (t[86] = se),
        (t[87] = K),
        (t[88] = Se))
      : (Se = t[88]),
    Se
  );
}
function ir(e, t) {
  return a(e, t);
}
var ar, or, sr, cr, lr, ur, dr, fr;
function pr() {
  return (pr = e(() => {
    ((ar = G()),
      b(),
      w(),
      Bt(),
      _n(),
      (or = L()),
      S(),
      O(),
      he(),
      M(),
      (sr = B()),
      (cr = []),
      (lr = {}),
      (ur = [
        `var(--color-chart-blue)`,
        `var(--color-chart-green)`,
        `var(--color-chart-yellow)`,
        `var(--color-chart-orange)`,
        `var(--color-chart-purple)`,
        `var(--color-chart-red)`,
      ]),
      (dr = () => void 0),
      (fr = () => cr));
  }))();
}
function mr(e) {
  let t = (0, hr.c)(43),
    { editorView: n, suggestion: r } = e,
    i = pe(),
    a = (0, gr.useRef)(null),
    s,
    c;
  (t[0] === r.mode
    ? ((s = t[1]), (c = t[2]))
    : ((s = () => {
        r.mode === `picker` && a.current?.focus();
      }),
      (c = [r.mode]),
      (t[0] = r.mode),
      (t[1] = s),
      (t[2] = c)),
    (0, gr.useEffect)(s, c));
  let l;
  t[3] !== n || t[4] !== r.from
    ? ((l = {
        contextElement: n.dom,
        getBoundingClientRect() {
          if (!n.isDestroyed)
            try {
              let { left: e, bottom: t } = n.coordsAtPos(r.from);
              return DOMRect.fromRect({ x: e, y: t });
            } catch {}
          return n.dom.getBoundingClientRect();
        },
      }),
      (t[3] = n),
      (t[4] = r.from),
      (t[5] = l))
    : (l = t[5]);
  let u = l,
    d;
  t[6] === u ? (d = t[7]) : ((d = { reference: u }), (t[6] = u), (t[7] = d));
  let f, p, m;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = xe(8)),
      (p = te({ padding: 8 })),
      (m = F({ padding: 8 })),
      (t[8] = f),
      (t[9] = p),
      (t[10] = m))
    : ((f = t[8]), (p = t[9]), (m = t[10]));
  let h;
  t[11] === i
    ? (h = t[12])
    : ((h = ye({
        padding: 8,
        apply(e) {
          let { availableHeight: t, availableWidth: n, elements: r } = e;
          ((r.floating.style.maxWidth = `${n}px`),
            r.floating.style.setProperty(
              `--autocomplete-overlay-available-height`,
              `${t / i}px`,
            ));
        },
      })),
      (t[11] = i),
      (t[12] = h));
  let g;
  t[13] === h ? (g = t[14]) : ((g = [f, p, m, h]), (t[13] = h), (t[14] = g));
  let _ = !n.isDestroyed,
    v;
  t[15] !== _ || t[16] !== d || t[17] !== g
    ? ((v = {
        elements: d,
        middleware: g,
        open: _,
        placement: `bottom-start`,
        whileElementsMounted: o,
      }),
      (t[15] = _),
      (t[16] = d),
      (t[17] = g),
      (t[18] = v))
    : (v = t[18]);
  let { floatingStyles: y, refs: b } = A(v),
    { setFloating: x } = b;
  if (n.isDestroyed) return null;
  let S = i === 1 ? void 0 : i,
    C;
  t[19] === S ? (C = t[20]) : ((C = { zoom: S }), (t[19] = S), (t[20] = C));
  let w;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = { emoji: {} }), (t[21] = w))
    : (w = t[21]);
  let T;
  t[22] === n ? (T = t[23]) : ((T = () => We(n)), (t[22] = n), (t[23] = T));
  let E;
  t[24] !== n || t[25] !== r
    ? ((E = (e) => {
        e.kind === `emoji` && !n.isDestroyed && (n.focus(), Le(n, e.value, r));
      }),
      (t[24] = n),
      (t[25] = r),
      (t[26] = E))
    : (E = t[26]);
  let D;
  t[27] !== n.dom ||
  t[28] !== r.mode ||
  t[29] !== r.query ||
  t[30] !== T ||
  t[31] !== E
    ? ((D = (0, vr.jsx)(
        Ft,
        {
          capabilities: w,
          keyboardTarget: n.dom,
          inputRef: a,
          query: r.query,
          onDismiss: T,
          onSelect: E,
        },
        r.mode,
      )),
      (t[27] = n.dom),
      (t[28] = r.mode),
      (t[29] = r.query),
      (t[30] = T),
      (t[31] = E),
      (t[32] = D))
    : (D = t[32]);
  let O;
  t[33] !== C || t[34] !== D
    ? ((O = (0, vr.jsx)(`div`, { style: C, children: D })),
      (t[33] = C),
      (t[34] = D),
      (t[35] = O))
    : (O = t[35]);
  let k;
  t[36] !== y || t[37] !== x || t[38] !== O
    ? ((k = (0, vr.jsx)(`div`, {
        ref: x,
        className: `z-50`,
        "data-writing-block-emoji-picker": !0,
        style: y,
        children: O,
      })),
      (t[36] = y),
      (t[37] = x),
      (t[38] = O),
      (t[39] = k))
    : (k = t[39]);
  let j;
  return (
    t[40] !== n.dom.ownerDocument.body || t[41] !== k
      ? ((j = (0, _r.createPortal)(k, n.dom.ownerDocument.body)),
        (t[40] = n.dom.ownerDocument.body),
        (t[41] = k),
        (t[42] = j))
      : (j = t[42]),
    j
  );
}
var hr, gr, _r, vr;
function yr() {
  return (yr = e(() => {
    ((hr = G()), _e(), Me(), (gr = L()), (_r = E()), z(), Pt(), (vr = B()));
  }))();
}
function br(e) {
  let t = (0, Sr.c)(41),
    {
      editorView: n,
      historySummary: r,
      isEditable: i,
      isInteractionDisabled: a,
      presentation: o,
    } = e,
    s = o === void 0 ? `inline` : o,
    l = k(),
    [u, d] = (0, Cr.useState)(null),
    f;
  t[0] === l
    ? (f = t[1])
    : ((f = l.formatMessage({
        id: `codex.writingBlock.history.undo.button.tooltip`,
        defaultMessage: `Undo`,
        description: `Short tooltip for the Undo button in the header of a shared editable Codex Apps writing block used by local Codex threads and Quick Chat.`,
      })),
      (t[0] = l),
      (t[1] = f));
  let p = f,
    m;
  t[2] === l
    ? (m = t[3])
    : ((m = l.formatMessage({
        id: `codex.writingBlock.history.undo.button.ariaLabel`,
        defaultMessage: `Undo last edit`,
        description: `Short accessible label for the Undo button in the header of a shared editable Codex Apps writing block used by local Codex threads and Quick Chat. Activating it restores the previous direct edit.`,
      })),
      (t[2] = l),
      (t[3] = m));
  let h = m,
    g;
  t[4] === l
    ? (g = t[5])
    : ((g = l.formatMessage({
        id: `codex.writingBlock.history.redo.button.tooltip`,
        defaultMessage: `Redo`,
        description: `Short tooltip for the Redo button in the header of a shared editable Codex Apps writing block used by local Codex threads and Quick Chat.`,
      })),
      (t[4] = l),
      (t[5] = g));
  let v = g,
    y;
  t[6] === l
    ? (y = t[7])
    : ((y = l.formatMessage({
        id: `codex.writingBlock.history.redo.button.ariaLabel`,
        defaultMessage: `Redo last edit`,
        description: `Short accessible label for the Redo button in the header of a shared editable Codex Apps writing block used by local Codex threads and Quick Chat. Activating it restores the direct edit that was most recently undone.`,
      })),
      (t[6] = l),
      (t[7] = y));
  let b = y,
    x;
  t[8] !== n || t[9] !== i || t[10] !== a
    ? ((x = () => {
        !i ||
          a ||
          n == null ||
          n.isDestroyed ||
          (c(n.state, n.dispatch, n) && d(n));
      }),
      (t[8] = n),
      (t[9] = i),
      (t[10] = a),
      (t[11] = x))
    : (x = t[11]);
  let S = x,
    C;
  t[12] !== n || t[13] !== i || t[14] !== a
    ? ((C = () => {
        !i || a || n == null || n.isDestroyed || _(n.state, n.dispatch, n);
      }),
      (t[12] = n),
      (t[13] = i),
      (t[14] = a),
      (t[15] = C))
    : (C = t[15]);
  let w = C;
  if (s === `viewer`) {
    let e = !i || a,
      n;
    return (
      t[16] !== w ||
      t[17] !== S ||
      t[18] !== r.canRedo ||
      t[19] !== r.canUndo ||
      t[20] !== e
        ? ((n = (0, wr.jsx)(me, {
            canRedo: r.canRedo,
            canUndo: r.canUndo,
            disabled: e,
            onRedo: w,
            onUndo: S,
          })),
          (t[16] = w),
          (t[17] = S),
          (t[18] = r.canRedo),
          (t[19] = r.canUndo),
          (t[20] = e),
          (t[21] = n))
        : (n = t[21]),
      n
    );
  }
  if (!r.canUndo && !r.canRedo) return null;
  let T = r.canUndo || r.canRedo,
    E = !i || a,
    D = r.canRedo || (u != null && u === n),
    O;
  t[22] !== w ||
  t[23] !== S ||
  t[24] !== r.canRedo ||
  t[25] !== r.canUndo ||
  t[26] !== D ||
  t[27] !== T ||
  t[28] !== E
    ? ((O = {
        canRedo: r.canRedo,
        canUndo: r.canUndo,
        hasSessionEdits: T,
        isInteractionDisabled: E,
        onRedo: w,
        onUndo: S,
        showRedoButton: D,
      }),
      (t[22] = w),
      (t[23] = S),
      (t[24] = r.canRedo),
      (t[25] = r.canUndo),
      (t[26] = D),
      (t[27] = T),
      (t[28] = E),
      (t[29] = O))
    : (O = t[29]);
  let A;
  t[30] !== b || t[31] !== v || t[32] !== h || t[33] !== p
    ? ((A = { redoButton: b, redoTooltip: v, undoButton: h, undoTooltip: p }),
      (t[30] = b),
      (t[31] = v),
      (t[32] = h),
      (t[33] = p),
      (t[34] = A))
    : (A = t[34]);
  let j;
  t[35] !== O || t[36] !== A
    ? ((j = (0, wr.jsx)(vn, { controls: O, labels: A, renderButton: xr })),
      (t[35] = O),
      (t[36] = A),
      (t[37] = j))
    : (j = t[37]);
  let M;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, wr.jsx)(`div`, {
        "aria-hidden": `true`,
        className: `mx-1.5 h-3.5 w-px shrink-0 bg-border`,
      })),
      (t[38] = M))
    : (M = t[38]);
  let N;
  return (
    t[39] === j
      ? (N = t[40])
      : ((N = (0, wr.jsxs)(`div`, {
          className: `flex items-center`,
          children: [j, M],
        })),
        (t[39] = j),
        (t[40] = N)),
    N
  );
}
function xr(e) {
  let {
    action: t,
    disabled: n,
    label: r,
    onClick: i,
    onMouseDown: a,
    tooltip: o,
  } = e;
  return (0, wr.jsx)(N, {
    sideOffset: 0,
    tooltipContent: o,
    children: (0, wr.jsx)(g, {
      "aria-label": r,
      color: `ghostActive`,
      disabled: n,
      onClick: i,
      onMouseDown: a,
      size: `imageToolbar`,
      uniform: !0,
      children: (0, wr.jsx)(m, {
        className: d(t === `redo` && `-scale-x-100`),
        "aria-hidden": !1,
        asset: f,
      }),
    }),
  });
}
var Sr, Cr, wr;
function Tr() {
  return (Tr = e(() => {
    ((Sr = G()),
      h(),
      x(),
      Sn(),
      j(),
      (Cr = L()),
      S(),
      C(),
      O(),
      T(),
      s(),
      (wr = B()));
  }))();
}
var Er;
function Dr() {
  return (Dr = e(() => {
    Er = {
      $type: `protobuf_analytics_events.v1.ChatgptWritingBlockOptionSelected`,
    };
  }))();
}
function Or(e) {
  let t = (0, kr.c)(69),
    {
      activeSectionId: r,
      isWriteLikeMeSubmitting: i,
      libraryFileId: a,
      metadata: o,
      onSelect: s,
      onWriteLikeMeAction: c,
      sections: l,
    } = e,
    f = i !== void 0 && i,
    p = se(u),
    m = k(),
    h,
    g;
  t[0] === o
    ? ((h = t[1]), (g = t[2]))
    : ((h = Pe(o)), (g = h.findIndex(Ge)), (t[0] = o), (t[1] = h), (t[2] = g));
  let _ = g,
    v = h[_],
    y = o?.[De] === !0,
    b;
  t[3] === m
    ? (b = t[4])
    : ((b = m.formatMessage({
        id: `codex.writingBlock.toneVariants.writeLikeMe`,
        defaultMessage: `Write Like Me`,
        description: `Short action label in the writing-style tabs above a Codex Apps writing-block editor. Selecting it rewrites the current draft using the signed-in user's saved personal writing style.`,
      })),
      (t[3] = m),
      (t[4] = b));
  let x = b,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    A,
    j,
    M,
    N,
    P;
  if (
    t[5] !== r ||
    t[6] !== m ||
    t[7] !== y ||
    t[8] !== f ||
    t[9] !== a ||
    t[10] !== o ||
    t[11] !== s ||
    t[12] !== c ||
    t[13] !== p ||
    t[14] !== l ||
    t[15] !== x ||
    t[16] !== v ||
    t[17] !== _
  ) {
    C = l?.filter((e) => y || !Ge({ id: e.id, label: e.tone }));
    let e = C?.findIndex((e) => e.id === r) ?? -1;
    w = e > 0 ? { id: r, index: e, isOriginal: !1 } : { isOriginal: !0 };
    let n;
    t[30] === o ? (n = t[31]) : ((n = Ke(o)), (t[30] = o), (t[31] = n));
    let i = n,
      u,
      d;
    t[32] !== i || t[33] !== o
      ? ((u = Re(o)),
        (d = i && Be(u)),
        (t[32] = i),
        (t[33] = o),
        (t[34] = u),
        (t[35] = d))
      : ((u = t[34]), (d = t[35]));
    let h = d,
      g;
    t[36] !== h ||
    t[37] !== y ||
    t[38] !== f ||
    t[39] !== c ||
    t[40] !== x ||
    t[41] !== v ||
    t[42] !== _
      ? ((g =
          c != null && !y && (v != null || h)
            ? {
                id: K,
                isActive: f,
                isLoading: f || h,
                label: x,
                onAction: () => {
                  v != null && !f && !h && c({ id: v.id, index: _ });
                },
              }
            : void 0),
        (t[36] = h),
        (t[37] = y),
        (t[38] = f),
        (t[39] = c),
        (t[40] = x),
        (t[41] = v),
        (t[42] = _),
        (t[43] = g))
      : (g = t[43]);
    let b = g;
    ((S = jn),
      (O = b),
      t[44] === m
        ? (A = t[45])
        : ((A = m.formatMessage({
            id: `codex.writingBlock.toneVariants.tabs.ariaLabel`,
            defaultMessage: `Writing style variants`,
            description: `Accessible label for the tone-variant tabs in a shared Codex Apps writing block used by local Codex threads and Quick Chat. Selecting a tab switches the editor to a generated writing style variant.`,
          })),
          (t[44] = m),
          (t[45] = A)),
      t[46] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, Ar.jsx)(ne, {})), (t[46] = j))
        : (j = t[46]),
      (M = f),
      (N = i),
      (P = h ? void 0 : u),
      t[47] !== a || t[48] !== p
        ? ((T = (e) => {
            let { index: t, label: n } = e,
              r = p.get(ue);
            r.isChatgptBrowserReplacement &&
              (r.logProductEvent(Er, { optionIndex: le(t), optionLabel: n }),
              r.logEventWithStatsig?.(`chatgpt_writing_block_option_clicked`, {
                option_index: t,
                option_label: n,
                ...(a == null ? {} : { library_file_id: a }),
              }));
          }),
          (t[47] = a),
          (t[48] = p),
          (t[49] = T))
        : (T = t[49]),
      (E = (e) => {
        let t = e.isOriginal
          ? C?.[0]
          : C?.[e.index]?.id === e.id
            ? C[e.index]
            : void 0;
        t != null && s(t.id);
      }),
      (D =
        C?.map((e) => ({
          id: e.id,
          label: Ge({ id: e.id, label: e.tone }) ? x : e.tone,
        })) ?? []),
      (t[5] = r),
      (t[6] = m),
      (t[7] = y),
      (t[8] = f),
      (t[9] = a),
      (t[10] = o),
      (t[11] = s),
      (t[12] = c),
      (t[13] = p),
      (t[14] = l),
      (t[15] = x),
      (t[16] = v),
      (t[17] = _),
      (t[18] = S),
      (t[19] = C),
      (t[20] = w),
      (t[21] = T),
      (t[22] = E),
      (t[23] = D),
      (t[24] = O),
      (t[25] = A),
      (t[26] = j),
      (t[27] = M),
      (t[28] = N),
      (t[29] = P));
  } else
    ((S = t[18]),
      (C = t[19]),
      (w = t[20]),
      (T = t[21]),
      (E = t[22]),
      (D = t[23]),
      (O = t[24]),
      (A = t[25]),
      (j = t[26]),
      (M = t[27]),
      (N = t[28]),
      (P = t[29]));
  let F = C?.[0]?.tone ?? ``,
    I;
  t[50] === o ? (I = t[51]) : ((I = Y(o)), (t[50] = o), (t[51] = I));
  let L;
  t[52] === m.locale
    ? (L = t[53])
    : ((L = (e) => {
        let {
          activeOptionId: t,
          disabled: r,
          onOpenChange: i,
          onOptionChange: a,
          options: o,
          trigger: s,
        } = e;
        return (0, Ar.jsx)(de, {
          align: `end`,
          contentWidth: `menuBounded`,
          dir: n(m.locale),
          disabled: r,
          onOpenChange: i,
          triggerButton: s,
          children: (0, Ar.jsx)(ee.RadioGroup, {
            value: t,
            children: o.map((e) =>
              (0, Ar.jsx)(
                ee.RadioItem,
                {
                  "aria-busy": e.isLoading,
                  "data-generating": e.isGenerating || void 0,
                  "data-loading": e.isLoading || void 0,
                  disabled: r || e.disabled,
                  onSelect: () => a(e.id),
                  textValue: e.textValue,
                  value: e.id,
                  children: (0, Ar.jsx)(`span`, {
                    className: d(
                      e.labelClassName,
                      e.isLoading && `loading-shimmer-pure-text`,
                    ),
                    children: e.label,
                  }),
                },
                e.id,
              ),
            ),
          }),
        });
      }),
      (t[52] = m.locale),
      (t[53] = L));
  let R;
  return (
    t[54] !== S ||
    t[55] !== w ||
    t[56] !== T ||
    t[57] !== E ||
    t[58] !== D ||
    t[59] !== F ||
    t[60] !== I ||
    t[61] !== L ||
    t[62] !== O ||
    t[63] !== A ||
    t[64] !== j ||
    t[65] !== M ||
    t[66] !== N ||
    t[67] !== P
      ? ((R = (0, Ar.jsx)(S, {
          actionOption: O,
          ariaLabel: A,
          chevronIcon: j,
          disabled: M,
          isLoadingOptions: N,
          loadingOptionLabel: P,
          onOptionClick: T,
          onSelectionChange: E,
          options: D,
          originalLabel: F,
          placement: `header`,
          primaryOptionLabel: I,
          renderMenu: L,
          selection: w,
        })),
        (t[54] = S),
        (t[55] = w),
        (t[56] = T),
        (t[57] = E),
        (t[58] = D),
        (t[59] = F),
        (t[60] = I),
        (t[61] = L),
        (t[62] = O),
        (t[63] = A),
        (t[64] = j),
        (t[65] = M),
        (t[66] = N),
        (t[67] = P),
        (t[68] = R))
      : (R = t[68]),
    R
  );
}
var kr, Ar;
function jr() {
  return (jr = e(() => {
    ((kr = G()),
      D(),
      Dr(),
      Ae(),
      Bn(),
      j(),
      H(),
      S(),
      fe(),
      ve(),
      P(),
      p(),
      (Ar = B()));
  }))();
}
var Mr, Nr;
function Pr() {
  return (Pr = e(() => {
    ((Mr = `_content_1fnpo_1`), (Nr = { content: Mr }));
  }))();
}
function Fr(e) {
  let n = (0, zr.c)(154),
    {
      placeholder: i,
      state: o,
      actionsBeforeHistory: s,
      actionsAfterHistory: c,
      actionsAfterCopy: l,
      actionsPresentation: u,
      viewerDownloadControl: f,
      viewerVersionHistoryMenuItem: p,
      assistantRevision: h,
      copyInteractionDisabled: g,
      createEditor: _,
      editorKey: v,
      editorOverlays: b,
      editorRootRef: x,
      emailMetadata: S,
      emailRowsCapabilities: C,
      editorInteractionDisabled: w,
      fillAvailableHeight: T,
      hideFormatToolbar: E,
      hideSlashMenu: D,
      historyInteractionDisabled: O,
      headerLeadingContent: A,
      isEditable: j,
      isEditSelectionLoading: M,
      isHeaderComposerOpen: P,
      isMagicEditSubmitting: F,
      isWriteLikeMeSubmitting: I,
      libraryFileId: L,
      metadataInteractionDisabled: R,
      onBlur: z,
      onAskForChanges: B,
      onBeforeExternalContentUpdate: V,
      onCancelEditSelection: H,
      onContentChange: U,
      onCopy: te,
      onCopySuccess: ne,
      onCopyContentPrepared: W,
      onEditSelection: ie,
      onEditSelectionOpenChange: se,
      onEditorEscape: ce,
      onEditorKeyDownCapture: le,
      onEditorPointerDownCapture: ue,
      onRecipientChange: fe,
      onSlashMenuExecute: pe,
      onSubjectChange: me,
      onToneSectionSelect: he,
      onWriteLikeMeAction: G,
      renderFrame: _e,
      renderViewerMenu: ve,
      testId: ye,
      title: xe,
      variant: K,
      writingBlockMetadata: Se,
    } = e,
    q = u === void 0 ? `inline` : u,
    Ce = g !== void 0 && g,
    Te = _ === void 0 ? St : _,
    J = w !== void 0 && w,
    De = T !== void 0 && T,
    Oe = E !== void 0 && E,
    ke = D !== void 0 && D,
    Ae = O !== void 0 && O,
    je = M !== void 0 && M,
    Me = P !== void 0 && P,
    Ne = F !== void 0 && F,
    Pe = R !== void 0 && R,
    Fe = k(),
    Le = be(ge() ? we : Ee) && !ae(),
    Re;
  n[0] !== Fe || n[1] !== i
    ? ((Re =
        i ??
        Fe.formatMessage({
          id: `codex.writingBlock.editor.placeholder`,
          defaultMessage: `Start writing`,
          description: `Placeholder in an editable writing block shared by local Codex threads and Quick Chat. It prompts the user to begin entering the writing block's content.`,
        })),
      (n[0] = Fe),
      (n[1] = i),
      (n[2] = Re))
    : (Re = n[2]);
  let ze = Re,
    Be = o.displayedContent,
    Ve = `${v ?? ``}\n${o.activeToneSectionId ?? ``}`,
    { editorView: Y, proseMirrorStore: Ue } = o,
    We;
  n[3] === Ue
    ? (We = n[4])
    : ((We = () => {
        let e = Ue.getSnapshot().editorView;
        return e == null || e.isDestroyed ? null : e.state.selection;
      }),
      (n[3] = Ue),
      (n[4] = We));
  let Ge = We,
    qe = (0, Br.useSyncExternalStore)(Ue.subscribe, Ge, Lr),
    Je,
    Xe;
  (n[5] !== J || n[6] !== Y || n[7] !== j || n[8] !== Le
    ? ((Je = () => {
        if (!(Y == null || Y.isDestroyed))
          return (
            Y.dom.classList.toggle(Vr, !ae() && (Le || !j || J)),
            () => Y.dom.classList.remove(Vr)
          );
      }),
      (Xe = [J, Y, j, Le]),
      (n[5] = J),
      (n[6] = Y),
      (n[7] = j),
      (n[8] = Le),
      (n[9] = Je),
      (n[10] = Xe))
    : ((Je = n[9]), (Xe = n[10])),
    (0, Br.useEffect)(Je, Xe));
  let Ze;
  n[11] !== Y || n[12] !== Be || n[13] !== te || n[14] !== W || n[15] !== ne
    ? ((Ze = (e) => {
        e.stopPropagation();
        let t = Y == null ? null : He(Y.dom)?.htmlText,
          n = Rr(Be);
        (te?.(n),
          W?.(),
          a(t == null ? n : { "text/plain": n, "text/html": t }, e).then(
            (e) => {
              e && ne?.();
            },
          ));
      }),
      (n[11] = Y),
      (n[12] = Be),
      (n[13] = te),
      (n[14] = W),
      (n[15] = ne),
      (n[16] = Ze))
    : (Ze = n[16]);
  let Qe = Ze,
    $e;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = (0, $.jsx)(re, {})), (n[17] = $e))
    : ($e = n[17]);
  let et;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (0, $.jsx)(y, {
        id: `copyButton.copy`,
        defaultMessage: `Copy`,
        description: `Text displayed when the content can be copied`,
      })),
      (n[18] = et))
    : (et = n[18]);
  let tt;
  n[19] !== Ce || n[20] !== Qe
    ? ((tt = (0, $.jsx)(ee.Item, {
        disabled: Ce,
        leftIcon: $e,
        onClick: Qe,
        children: et,
      })),
      (n[19] = Ce),
      (n[20] = Qe),
      (n[21] = tt))
    : (tt = n[21]);
  let nt = tt,
    rt;
  n[22] !== l || n[23] !== nt
    ? ((rt = (0, $.jsxs)($.Fragment, { children: [nt, l] })),
      (n[22] = l),
      (n[23] = nt),
      (n[24] = rt))
    : (rt = n[24]);
  let it = rt,
    at;
  n[25] === Fe
    ? (at = n[26])
    : ((at = Fe.formatMessage({
        id: `codex.writingBlock.actions.moreActions`,
        defaultMessage: `More actions`,
        description: `Tooltip and accessible label for the overflow menu in an expanded Codex Apps writing block editor. The menu contains Copy and Download actions.`,
      })),
      (n[25] = Fe),
      (n[26] = at));
  let ot = at,
    st = q === `viewer` && `gap-2`,
    ut;
  n[27] === st
    ? (ut = n[28])
    : ((ut = d(`flex items-center`, st)), (n[27] = st), (n[28] = ut));
  let dt;
  n[29] !== q || n[30] !== Ce || n[31] !== Qe || n[32] !== L
    ? ((dt =
        q === `viewer` &&
        L == null &&
        (0, $.jsx)(Nt, { isDisabled: Ce, onCopy: Qe, renderButton: Ir })),
      (n[29] = q),
      (n[30] = Ce),
      (n[31] = Qe),
      (n[32] = L),
      (n[33] = dt))
    : (dt = n[33]);
  let ft = q === `viewer` ? `viewer` : `inline`,
    mt;
  n[34] !== Y ||
  n[35] !== Ae ||
  n[36] !== j ||
  n[37] !== o.historySummary ||
  n[38] !== ft
    ? ((mt = (0, $.jsx)(br, {
        presentation: ft,
        editorView: Y,
        historySummary: o.historySummary,
        isEditable: j,
        isInteractionDisabled: Ae,
      })),
      (n[34] = Y),
      (n[35] = Ae),
      (n[36] = j),
      (n[37] = o.historySummary),
      (n[38] = ft),
      (n[39] = mt))
    : (mt = n[39]);
  let gt;
  n[40] !== l ||
  n[41] !== q ||
  n[42] !== Ce ||
  n[43] !== it ||
  n[44] !== Qe ||
  n[45] !== ot
    ? ((gt =
        q !== `viewer` &&
        (0, $.jsx)(`div`, {
          className: `flex items-center gap-1`,
          children:
            q === `menu`
              ? (0, $.jsx)(de, {
                  align: `end`,
                  contentWidth: `menuBounded`,
                  triggerButton: (0, $.jsx)(N, {
                    cloneCustomTrigger: !0,
                    sideOffset: 0,
                    tooltipContent: ot,
                    children: (0, $.jsx)(r, { label: ot }),
                  }),
                  children: it,
                })
              : (0, $.jsxs)($.Fragment, {
                  children: [(0, $.jsx)(Nt, { isDisabled: Ce, onCopy: Qe }), l],
                }),
        })),
      (n[40] = l),
      (n[41] = q),
      (n[42] = Ce),
      (n[43] = it),
      (n[44] = Qe),
      (n[45] = ot),
      (n[46] = gt))
    : (gt = n[46]);
  let _t;
  n[47] !== c ||
  n[48] !== s ||
  n[49] !== ut ||
  n[50] !== dt ||
  n[51] !== mt ||
  n[52] !== gt
    ? ((_t = (0, $.jsxs)(`div`, {
        className: ut,
        children: [dt, s, mt, c, gt],
      })),
      (n[47] = c),
      (n[48] = s),
      (n[49] = ut),
      (n[50] = dt),
      (n[51] = mt),
      (n[52] = gt),
      (n[53] = _t))
    : (_t = n[53]);
  let vt = A == null ? void 0 : `!ps-0 !pe-2 !py-2`,
    yt;
  n[54] !== I ||
  n[55] !== L ||
  n[56] !== he ||
  n[57] !== G ||
  n[58] !== o.activeToneSectionId ||
  n[59] !== o.selectToneSection ||
  n[60] !== o.toneSections ||
  n[61] !== Se
    ? ((yt =
        (o.toneSections != null && o.toneSections.length > 0) || Ke(Se)
          ? (0, $.jsx)(Or, {
              activeSectionId:
                o.activeToneSectionId ?? o.toneSections?.[0]?.id ?? ``,
              isWriteLikeMeSubmitting: I,
              libraryFileId: L,
              metadata: Se,
              onSelect: he ?? o.selectToneSection,
              onWriteLikeMeAction: G,
              sections: o.toneSections,
            })
          : null),
      (n[54] = I),
      (n[55] = L),
      (n[56] = he),
      (n[57] = G),
      (n[58] = o.activeToneSectionId),
      (n[59] = o.selectToneSection),
      (n[60] = o.toneSections),
      (n[61] = Se),
      (n[62] = yt))
    : (yt = n[62]);
  let bt;
  n[63] !== l ||
  n[64] !== q ||
  n[65] !== nt ||
  n[66] !== A ||
  n[67] !== Fe ||
  n[68] !== L ||
  n[69] !== ve ||
  n[70] !== xe ||
  n[71] !== p
    ? ((bt =
        q === `viewer`
          ? (ve?.(nt) ??
            (0, $.jsx)(t, {
              icon: (0, $.jsx)(m, { asset: oe }),
              libraryBreadcrumb:
                L == null ? null : (0, $.jsx)(Ie, { libraryFileId: L }),
              tooltipBreadcrumb:
                L == null
                  ? null
                  : (0, $.jsx)(Ie, { libraryFileId: L, variant: `text` }),
              title:
                typeof xe == `string`
                  ? xe
                  : Fe.formatMessage({
                      id: `codex.writingBlock.header.title.fallback`,
                      defaultMessage: `Writing`,
                      description: `Short fallback title in the header of a writing block shared by local Codex threads and Quick Chat when the block does not provide a custom title.`,
                    }),
              children: (0, $.jsxs)(Ye, {
                libraryFileId: L,
                versionHistoryAction: p,
                children: [l, nt],
              }),
            }))
          : A),
      (n[63] = l),
      (n[64] = q),
      (n[65] = nt),
      (n[66] = A),
      (n[67] = Fe),
      (n[68] = L),
      (n[69] = ve),
      (n[70] = xe),
      (n[71] = p),
      (n[72] = bt))
    : (bt = n[72]);
  let xt = q === `viewer` ? l : void 0,
    Ct = q === `viewer` ? p : void 0,
    wt = q === `viewer` ? nt : void 0,
    Et;
  n[73] !== xe || n[74] !== K
    ? ((Et =
        xe ??
        (K === `email`
          ? (0, $.jsx)(y, {
              id: `codex.writingBlock.email.header.title.fallback`,
              defaultMessage: `Email`,
              description: `Short fallback title in the header of an email writing block shared by local Codex threads and Quick Chat when the block does not provide a custom title.`,
            })
          : (0, $.jsx)(y, {
              id: `codex.writingBlock.header.title.fallback`,
              defaultMessage: `Writing`,
              description: `Short fallback title in the header of a writing block shared by local Codex threads and Quick Chat when the block does not provide a custom title.`,
            }))),
      (n[73] = xe),
      (n[74] = K),
      (n[75] = Et))
    : (Et = n[75]);
  let Ot;
  n[76] !== Ve ||
  n[77] !== S ||
  n[78] !== C ||
  n[79] !== j ||
  n[80] !== Pe ||
  n[81] !== z ||
  n[82] !== fe ||
  n[83] !== me ||
  n[84] !== K
    ? ((Ot =
        K === `email`
          ? (0, $.jsx)(rr, {
              ...C,
              isRecipientEditable: j && !Pe && fe != null,
              isSubjectEditable: j && !Pe && me != null,
              metadata: S,
              onBlur: z,
              onRecipientChange: fe,
              onSubjectChange: me,
              subjectKey: Ve,
            })
          : null),
      (n[76] = Ve),
      (n[77] = S),
      (n[78] = C),
      (n[79] = j),
      (n[80] = Pe),
      (n[81] = z),
      (n[82] = fe),
      (n[83] = me),
      (n[84] = K),
      (n[85] = Ot))
    : (Ot = n[85]);
  let kt;
  n[86] !== h ||
  n[87] !== Te ||
  n[88] !== Ve ||
  n[89] !== J ||
  n[90] !== v ||
  n[91] !== b ||
  n[92] !== x ||
  n[93] !== Y ||
  n[94] !== De ||
  n[95] !== j ||
  n[96] !== Me ||
  n[97] !== Ne ||
  n[98] !== V ||
  n[99] !== z ||
  n[100] !== U ||
  n[101] !== ce ||
  n[102] !== le ||
  n[103] !== ue ||
  n[104] !== ze ||
  n[105] !== o
    ? ((kt =
        v == null
          ? (0, $.jsx)(`div`, {
              className: d(
                pt.root,
                `text-size-chat whitespace-pre-wrap text-default [unicode-bidi:plaintext]`,
              ),
              "data-markdown-copy-content": !0,
              dir: `auto`,
              children: o.displayedContent,
            })
          : (0, $.jsxs)(`div`, {
              ref: x,
              className: d(`relative`, De && `flex grow flex-col`),
              onKeyDownCapture: (e) => {
                (le?.(e),
                  e.key === `Escape` &&
                    !e.defaultPrevented &&
                    ce != null &&
                    Y != null &&
                    Dt(Y) &&
                    (e.preventDefault(), e.stopPropagation(), ce()));
              },
              onPointerDownCapture: ue,
              children: [
                (0, $.jsx)(`div`, {
                  className: d(Nr.content, De && `flex grow flex-col`),
                  "data-markdown-copy-content": !0,
                  dir: `auto`,
                  children: (0, $.jsx)(Gn, {
                    ariaLabel: ze,
                    className: d(
                      `magic-edit-minimal`,
                      De && pt.page,
                      Me && `header-magic-edit-composer-open`,
                      Ne && `magic-edit-submitting`,
                    ),
                    createEditor: Te,
                    editable: j && !J,
                    editorClassName: `leading-relaxed`,
                    editorKey: Ve,
                    onBlur: z,
                    onBeforeExternalContentUpdate: V,
                    onChange: (e) => {
                      U?.(e, o.activeToneSectionId);
                    },
                    placeholder: ze,
                    state: o,
                  }),
                }),
                h == null
                  ? null
                  : (0, $.jsx)($n, { editorView: Y, revision: h }),
                b,
              ],
            })),
      (n[86] = h),
      (n[87] = Te),
      (n[88] = Ve),
      (n[89] = J),
      (n[90] = v),
      (n[91] = b),
      (n[92] = x),
      (n[93] = Y),
      (n[94] = De),
      (n[95] = j),
      (n[96] = Me),
      (n[97] = Ne),
      (n[98] = V),
      (n[99] = z),
      (n[100] = U),
      (n[101] = ce),
      (n[102] = le),
      (n[103] = ue),
      (n[104] = ze),
      (n[105] = o),
      (n[106] = kt))
    : (kt = n[106]);
  let At;
  n[107] !== J ||
  n[108] !== Y ||
  n[109] !== j ||
  n[110] !== o.emojiSuggestionState
    ? ((At =
        j && !J && Y != null && o.emojiSuggestionState != null
          ? (0, $.jsx)(mr, {
              editorView: Y,
              suggestion: o.emojiSuggestionState,
            })
          : null),
      (n[107] = J),
      (n[108] = Y),
      (n[109] = j),
      (n[110] = o.emojiSuggestionState),
      (n[111] = At))
    : (At = n[111]);
  let Mt;
  n[112] !== J ||
  n[113] !== Y ||
  n[114] !== ke ||
  n[115] !== j ||
  n[116] !== pe ||
  n[117] !== o.slashMenuState
    ? ((Mt =
        j && !J && Y != null && !ke
          ? (0, $.jsx)(lt, {
              editorView: Y,
              onExecute: (e, t) => {
                let n = { commandId: e, query: t, view: Y };
                if (pe == null) {
                  Tt(n);
                  return;
                }
                pe(n);
              },
              state: o.slashMenuState,
            })
          : null),
      (n[112] = J),
      (n[113] = Y),
      (n[114] = ke),
      (n[115] = j),
      (n[116] = pe),
      (n[117] = o.slashMenuState),
      (n[118] = Mt))
    : (Mt = n[118]);
  let Pt;
  n[119] !== Y ||
  n[120] !== Oe ||
  n[121] !== je ||
  n[122] !== j ||
  n[123] !== Le ||
  n[124] !== B ||
  n[125] !== H ||
  n[126] !== ie ||
  n[127] !== se ||
  n[128] !== qe ||
  n[129] !== o.emojiSuggestionState ||
  n[130] !== o.proseMirrorStore ||
  n[131] !== o.selectionSummary
    ? ((Pt =
        j &&
        !Oe &&
        Y != null &&
        o.emojiSuggestionState == null &&
        (!o.selectionSummary.isCollapsed || ht(qe) != null)
          ? (0, $.jsx)(ct, {
              editorView: Y,
              isEditSelectionLoading: je,
              isOpenLinkModifierPressed: Le,
              onAskForChanges: B,
              onCancelEditSelection: H,
              onEditSelection: ie,
              onEditSelectionOpenChange: se,
              proseMirrorStore: o.proseMirrorStore,
            })
          : null),
      (n[119] = Y),
      (n[120] = Oe),
      (n[121] = je),
      (n[122] = j),
      (n[123] = Le),
      (n[124] = B),
      (n[125] = H),
      (n[126] = ie),
      (n[127] = se),
      (n[128] = qe),
      (n[129] = o.emojiSuggestionState),
      (n[130] = o.proseMirrorStore),
      (n[131] = o.selectionSummary),
      (n[132] = Pt))
    : (Pt = n[132]);
  let Ft;
  n[133] !== Be ||
  n[134] !== _t ||
  n[135] !== vt ||
  n[136] !== yt ||
  n[137] !== bt ||
  n[138] !== xt ||
  n[139] !== Ct ||
  n[140] !== wt ||
  n[141] !== Et ||
  n[142] !== Ot ||
  n[143] !== kt ||
  n[144] !== At ||
  n[145] !== Mt ||
  n[146] !== Pt ||
  n[147] !== ye ||
  n[148] !== K ||
  n[149] !== f
    ? ((Ft = (0, $.jsxs)(jt, {
        viewerDownloadControl: f,
        actions: _t,
        "data-markdown-copy": `rich-block`,
        "data-markdown-copy-text": Be,
        "data-testid": ye,
        "data-writing-block-variant": K,
        headerClassName: vt,
        inlineContent: yt,
        leadingContent: bt,
        viewerMenuItems: xt,
        viewerVersionHistoryMenuItem: Ct,
        viewerCopyMenuItem: wt,
        title: Et,
        children: [Ot, kt, At, Mt, Pt],
      })),
      (n[133] = Be),
      (n[134] = _t),
      (n[135] = vt),
      (n[136] = yt),
      (n[137] = bt),
      (n[138] = xt),
      (n[139] = Ct),
      (n[140] = wt),
      (n[141] = Et),
      (n[142] = Ot),
      (n[143] = kt),
      (n[144] = At),
      (n[145] = Mt),
      (n[146] = Pt),
      (n[147] = ye),
      (n[148] = K),
      (n[149] = f),
      (n[150] = Ft))
    : (Ft = n[150]);
  let It = Ft,
    Lt;
  return (
    n[151] !== It || n[152] !== _e
      ? ((Lt = _e == null ? It : _e(It.props)),
        (n[151] = It),
        (n[152] = _e),
        (n[153] = Lt))
      : (Lt = n[153]),
    Lt
  );
}
function Ir(e) {
  return (0, $.jsx)(V, { ...e, uniform: !0 });
}
function Lr() {
  return null;
}
function Rr(e) {
  let t = ``,
    n = 0;
  return (
    Te()
      .parse(e)
      .descendants((r) => {
        if (r.type.name !== `hard_break`) return;
        let { start: i, end: a } = r.attrs;
        if (typeof i != `number` || typeof a != `number`) return;
        let o = e.slice(i, a);
        (o ===
          `\\
` ||
          o ===
            `\\\r
`) &&
          ((t += e.slice(n, i)), (n = i + 1));
      }),
    t + e.slice(n)
  );
}
var zr, Br, $, Vr;
function Hr() {
  return (Hr = e(() => {
    ((zr = G()),
      R(),
      Ae(),
      Ce(),
      kt(),
      mt(),
      j(),
      H(),
      (Br = L()),
      S(),
      Je(),
      fe(),
      O(),
      ve(),
      W(),
      T(),
      q(),
      je(),
      J(),
      M(),
      s(),
      Yn(),
      nr(),
      Mt(),
      yt(),
      pr(),
      yr(),
      ot(),
      st(),
      Tr(),
      At(),
      jr(),
      Pr(),
      ($ = B()),
      (Vr = `writing-block-open-link-mode`));
  }))();
}
function Ur(e) {
  let t = (0, Wr.c)(23),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]))
    : (({
        activeToneSectionId: n,
        content: r,
        externalContentUpdate: i,
        onToneSectionSelect: a,
        proseMirrorStore: o,
        render: s,
        toneSections: c,
        ...l
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l));
  let u;
  t[9] !== n ||
  t[10] !== r ||
  t[11] !== i ||
  t[12] !== a ||
  t[13] !== o ||
  t[14] !== c
    ? ((u = {
        activeToneSectionId: n,
        content: r,
        externalContentUpdate: i,
        onToneSectionSelect: a,
        proseMirrorStore: o,
        toneSections: c,
      }),
      (t[9] = n),
      (t[10] = r),
      (t[11] = i),
      (t[12] = a),
      (t[13] = o),
      (t[14] = c),
      (t[15] = u))
    : (u = t[15]);
  let d = Vn(u),
    f;
  t[16] !== d || t[17] !== l
    ? ((f = (e) => (0, Gr.jsx)(Fr, { ...l, ...e, state: d })),
      (t[16] = d),
      (t[17] = l),
      (t[18] = f))
    : (f = t[18]);
  let p = f,
    m;
  return (
    t[19] !== s || t[20] !== p || t[21] !== d
      ? ((m = s?.({ renderView: p, state: d }) ?? p()),
        (t[19] = s),
        (t[20] = p),
        (t[21] = d),
        (t[22] = m))
      : (m = t[22]),
    m
  );
}
var Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    ((Wr = G()), Wn(), Hr(), (Gr = B()));
  }))();
}
export { Zn as a, Qn as i, Kr as n, Xn as r, Ur as t };
//# sourceMappingURL=editable-writing-block-ddbe880393a5.js.map
