const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./file-options-dialog-e041bacbf888.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./open-preview-153d8253ddac.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $k as r,
  $u as i,
  $un as a,
  B2 as o,
  D$ as s,
  Dtt as c,
  EJt as l,
  Ett as u,
  G6 as d,
  GJt as f,
  Hcn as p,
  Hdn as m,
  Hln as h,
  KJt as g,
  LE as _,
  Ldn as v,
  ME as y,
  MKt as b,
  NC as x,
  Ndn as S,
  Nin as C,
  Oin as w,
  P$ as T,
  P7t as E,
  PC as D,
  PE as O,
  QOt as k,
  Qu as A,
  Qun as j,
  RE as M,
  Rdn as N,
  Rin as P,
  Sdn as F,
  T8 as ee,
  TE as I,
  Tdn as te,
  UJt as L,
  UPt as R,
  US as z,
  UT as B,
  Ucn as V,
  V2 as H,
  WJt as ne,
  WS as re,
  WT as ie,
  Xu as ae,
  YPt as oe,
  YS as se,
  Yu as ce,
  ZOt as le,
  ZRt as ue,
  ZS as de,
  Zu as U,
  _7t as fe,
  _Rt as pe,
  _ut as me,
  _x as he,
  aun as ge,
  aut as _e,
  bE as ve,
  but as ye,
  cfn as W,
  cut as be,
  dU as xe,
  eA as Se,
  eC as Ce,
  ed as we,
  eet as Te,
  eln as G,
  f7t as Ee,
  fut as De,
  gHt as Oe,
  gut as ke,
  hut as Ae,
  iut as je,
  kAt as Me,
  kqt as Ne,
  lEt as Pe,
  lut as Fe,
  m7t as Ie,
  mf as Le,
  nut as Re,
  pf as ze,
  put as Be,
  q4 as Ve,
  rut as He,
  sfn as K,
  sut as Ue,
  tC as We,
  uU as Ge,
  udn as Ke,
  uut as qe,
  vNt as Je,
  vYt as Ye,
  vtt as Xe,
  vx as Ze,
  wE as Qe,
  wJt as $e,
  xE as et,
  xJt as tt,
  y7t as nt,
  yut as rt,
} from "./app-shared-122c56612a72.js";
import {
  $b as it,
  ALt as at,
  Aln as ot,
  Cd as st,
  Cln as ct,
  KCn as lt,
  NMn as ut,
  QC as dt,
  Qb as ft,
  Sln as pt,
  WCn as mt,
  Wit as ht,
  XC as gt,
  XOn as _t,
  Xb as vt,
  YC as yt,
  Yit as bt,
  Yln as xt,
  ZC as St,
  ZOn as Ct,
  Zb as wt,
  _a as Tt,
  _d as Et,
  cd as Dt,
  ct as Ot,
  dd as kt,
  et as At,
  gd as jt,
  iUt as Mt,
  jLt as Nt,
  jln as Pt,
  ld as Ft,
  ma as It,
  nUt as Lt,
  nt as Rt,
  ot as zt,
  pd as Bt,
  qit as Vt,
  qln as Ht,
  rt as Ut,
  sd as Wt,
  st as Gt,
  tt as Kt,
  ud as qt,
  vd as Jt,
  wd as Yt,
} from "./app-initial-69cd8dbddec5.js";
import { r as Xt, t as Zt } from "./boundary-e24a7f3211de.js";
import {
  i as Qt,
  n as $t,
  r as en,
  t as tn,
} from "./option-card-8c0c81192b78.js";
import { n as nn, t as rn } from "./option-carousel-d7d3114e1bf5.js";
function an(e) {
  let t = (0, on.c)(33),
    {
      conversationId: n,
      hostId: r,
      requestId: i,
      serverName: a,
      onReply: o,
      onStandaloneResponseChange: s,
      isSubmitting: c,
    } = e,
    l = c !== void 0 && c,
    u = Ie(f),
    d = Yt(),
    [p, m] = (0, sn.useState)(!1),
    h = (0, sn.useRef)(!1),
    g;
  t[0] !== n ||
  t[1] !== r ||
  t[2] !== l ||
  t[3] !== o ||
  t[4] !== s ||
  t[5] !== i ||
  t[6] !== u
    ? ((g = (e) => {
        if (l || h.current) return;
        let t = () =>
          o == null
            ? L(u, r).replyWithMcpServerElicitationResponse(n, i, pe(e))
            : o(e);
        if (s == null) {
          t();
          return;
        }
        ((h.current = !0),
          m(!0),
          s(`submitting`),
          Promise.resolve()
            .then(t)
            .then(
              () => s(e === `decline` ? `declined` : `canceled`),
              () => s(`failed`),
            )
            .finally(() => {
              ((h.current = !1), m(!1));
            }));
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = l),
      (t[3] = o),
      (t[4] = s),
      (t[5] = i),
      (t[6] = u),
      (t[7] = g))
    : (g = t[7]);
  let _ = g,
    v;
  t[8] === _
    ? (v = t[9])
    : ((v = (e) => {
        e.key === `Escape` && (e.preventDefault(), _(`cancel`));
      }),
      (t[8] = _),
      (t[9] = v));
  let b;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, q.jsxs)(`div`, {
        className: `text-sm font-medium`,
        children: [
          null,
          (0, q.jsx)(q.Fragment, {
            children: (0, q.jsx)(C, {
              id: `composer.openAIForm.unsupported.title`,
              defaultMessage: `This form isn’t supported in this version`,
              description: `Title for an OpenAI form that uses fields this client cannot display`,
            }),
          }),
        ],
      })),
      (t[10] = b))
    : (b = t[10]);
  let x;
  t[11] === a
    ? (x = t[12])
    : ((x = (0, q.jsxs)(`div`, {
        className: `flex flex-col gap-1 p-4`,
        children: [
          b,
          (0, q.jsxs)(`div`, {
            className: `text-size-chat-sm text-codex-description`,
            children: [
              null,
              (0, q.jsx)(q.Fragment, {
                children: (0, q.jsx)(C, {
                  id: `composer.openAIForm.unsupported.description`,
                  defaultMessage: `{serverName} requested this form. You can skip it and keep going, or dismiss the request`,
                  description: `Explanation of the available actions for an unsupported OpenAI form`,
                  values: { serverName: a },
                }),
              }),
            ],
          }),
        ],
      })),
      (t[11] = a),
      (t[12] = x));
  let S = l || p,
    w;
  t[13] === _
    ? (w = t[14])
    : ((w = () => _(`cancel`)), (t[13] = _), (t[14] = w));
  let T;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, q.jsx)(C, {
        id: `composer.openAIForm.unsupported.dismiss`,
        defaultMessage: `Dismiss`,
        description: `Action for dismissing an unsupported OpenAI form request`,
      })),
      (t[15] = T))
    : (T = t[15]);
  let E;
  t[16] !== S || t[17] !== w
    ? ((E = (0, q.jsx)(y, {
        color: `danger`,
        size: `composer`,
        disabled: S,
        onClick: w,
        children: T,
      })),
      (t[16] = S),
      (t[17] = w),
      (t[18] = E))
    : (E = t[18]);
  let D = l || p,
    O;
  t[19] === _
    ? (O = t[20])
    : ((O = () => _(`decline`)), (t[19] = _), (t[20] = O));
  let k;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, q.jsx)(C, {
        id: `composer.openAIForm.unsupported.skip`,
        defaultMessage: `Skip`,
        description: `Action for declining an unsupported OpenAI form and continuing`,
      })),
      (t[21] = k))
    : (k = t[21]);
  let A;
  t[22] !== d || t[23] !== D || t[24] !== O
    ? ((A = (0, q.jsx)(y, {
        autoFocus: d,
        color: `primary`,
        size: `composer`,
        disabled: D,
        onClick: O,
        children: k,
      })),
      (t[22] = d),
      (t[23] = D),
      (t[24] = O),
      (t[25] = A))
    : (A = t[25]);
  let j;
  t[26] !== A || t[27] !== E
    ? ((j = (0, q.jsxs)(`div`, {
        className: `flex justify-end gap-2 border-t border-border/50 px-4 py-3`,
        children: [null, (0, q.jsxs)(q.Fragment, { children: [E, A] })],
      })),
      (t[26] = A),
      (t[27] = E),
      (t[28] = j))
    : (j = t[28]);
  let M;
  return (
    t[29] !== j || t[30] !== v || t[31] !== x
      ? ((M = (0, q.jsx)(jt, {
          children: (0, q.jsxs)(`div`, {
            className: `flex flex-col`,
            role: `presentation`,
            onKeyDown: v,
            children: [x, j],
          }),
        })),
        (t[29] = j),
        (t[30] = v),
        (t[31] = x),
        (t[32] = M))
      : (M = t[32]),
    M
  );
}
var on, sn, q;
function cn() {
  return (cn = e(() => {
    ((on = K()),
      Ee(),
      Je(),
      (sn = W()),
      w(),
      ne(),
      Et(),
      st(),
      O(),
      g(),
      (q = G()));
  }))();
}
function ln(e) {
  let t = (0, un.c)(16),
    {
      disabled: n,
      isSubmitting: r,
      hotkeysEnabled: i,
      isStandardForm: a,
      onDecline: o,
    } = e,
    s = a ? `mt-1 px-2 py-2` : `px-4 py-3`,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = p(
        `flex shrink-0 items-center justify-end gap-2 border-t border-border/50`,
        s,
      )),
      (t[0] = s),
      (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, dn.jsx)(C, {
        id: `composer.mcpConfirmation.button.decline`,
        defaultMessage: `Decline`,
        description: `Short secondary button in an app's confirmation request. Rejects the described action without submitting form values. The other button is Accept.`,
      })),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] !== r || t[4] !== o
    ? ((u = (0, dn.jsx)(y, {
        color: `ghost`,
        disabled: r,
        type: `button`,
        onClick: o,
        children: l,
      })),
      (t[3] = r),
      (t[4] = o),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, dn.jsx)(C, {
        id: `composer.mcpConfirmation.button.accept`,
        defaultMessage: `Accept`,
        description: `Short primary button in an app's confirmation request. Explicitly confirms the action described in the request. The other button is Decline.`,
      })),
      (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] === i
    ? (f = t[8])
    : ((f =
        i &&
        (0, dn.jsx)(Jt, {
          variant: `primary`,
          children: x(`CmdOrCtrl+Enter`),
        })),
      (t[7] = i),
      (t[8] = f));
  let m;
  t[9] !== n || t[10] !== f
    ? ((m = (0, dn.jsxs)(y, {
        color: `primary`,
        size: `composer`,
        type: `submit`,
        disabled: n,
        children: [d, f],
      })),
      (t[9] = n),
      (t[10] = f),
      (t[11] = m))
    : (m = t[11]);
  let h;
  return (
    t[12] !== c || t[13] !== u || t[14] !== m
      ? ((h = (0, dn.jsxs)(`div`, { className: c, children: [u, m] })),
        (t[12] = c),
        (t[13] = u),
        (t[14] = m),
        (t[15] = h))
      : (h = t[15]),
    h
  );
}
var un, dn;
function fn() {
  return (fn = e(() => {
    ((un = K()), V(), w(), Et(), O(), D(), (dn = G()));
  }))();
}
var pn, mn;
function hn() {
  return (hn = e(() => {
    (W(),
      (pn = G()),
      (mn = (e) =>
        (0, pn.jsxs)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 32,
          height: 32,
          fill: `none`,
          viewBox: `0 0 24 24`,
          ...e,
          children: [
            (0, pn.jsx)(`path`, {
              fill: `#4D6FE6`,
              d: `M12 2.75c.248 0 .492.059.712.172l6 3.077A1.6 1.6 0 0 1 19.6 7.42v4.067c0 4.328-2.861 8.043-6.9 9.287a2.362 2.362 0 0 1-1.4 0c-4.039-1.244-6.9-4.959-6.9-9.287V7.42c0-.6.338-1.148.888-1.42l6-3.077A1.55 1.55 0 0 1 12 2.75Z`,
            }),
            (0, pn.jsx)(`path`, {
              fill: `#86A0F2`,
              d: `M12 5.154 7.4 7.512v3.975c0 3.084 1.862 5.812 4.6 7.05V5.154Z`,
            }),
          ],
        })));
  }))();
}
var gn, _n;
function vn() {
  return (vn = e(() => {
    (W(),
      (gn = G()),
      (_n = (e) =>
        (0, gn.jsxs)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 24,
          height: 24,
          fill: `none`,
          viewBox: `0 0 24 24`,
          ...e,
          children: [
            (0, gn.jsx)(`path`, {
              fill: `#4D6FE6`,
              d: `M12 2.75c.248 0 .492.059.712.172l6 3.077A1.6 1.6 0 0 1 19.6 7.42v4.067c0 4.328-2.861 8.043-6.9 9.287a2.362 2.362 0 0 1-1.4 0c-4.039-1.244-6.9-4.959-6.9-9.287V7.42c0-.6.338-1.148.888-1.42l6-3.077A1.55 1.55 0 0 1 12 2.75Z`,
            }),
            (0, gn.jsx)(`path`, {
              fill: `#86A0F2`,
              d: `M12 5.154 7.4 7.512v3.975c0 3.084 1.862 5.812 4.6 7.05V5.154Z`,
            }),
          ],
        })));
  }))();
}
function yn(e) {
  let t = (0, Sn.c)(57),
    {
      presentation: n,
      message: r,
      disabled: i,
      isSubmitting: a,
      standalone: o,
      onOpen: s,
      onConfirm: c,
    } = e,
    l = o !== void 0 && o,
    [u, d] = (0, Cn.useState)(l),
    f;
  t[0] === l
    ? (f = t[1])
    : ((f = p(`flex flex-wrap items-center gap-2`, { "justify-center": l })),
      (t[0] = l),
      (t[1] = f));
  let m = n.icon === `shield` ? `actionChipWithIcon` : `actionChip`,
    h;
  t[2] === s
    ? (h = t[3])
    : ((h = () => {
        (s?.(), d(!0));
      }),
      (t[2] = s),
      (t[3] = h));
  let g;
  t[4] === n.icon
    ? (g = t[5])
    : ((g =
        n.icon === `shield` &&
        (0, J.jsx)(`span`, {
          className: `flex shrink-0 items-center justify-center rounded-full bg-white p-0.5`,
          children: (0, J.jsx)(_n, { "aria-hidden": `true` }),
        })),
      (t[4] = n.icon),
      (t[5] = g));
  let _;
  t[6] === n.triggerLabel
    ? (_ = t[7])
    : ((_ = (0, J.jsx)(`span`, {
        className: `min-w-0 break-words whitespace-normal`,
        children: n.triggerLabel,
      })),
      (t[6] = n.triggerLabel),
      (t[7] = _));
  let v;
  t[8] !== i ||
  t[9] !== a ||
  t[10] !== m ||
  t[11] !== h ||
  t[12] !== g ||
  t[13] !== _
    ? ((v = (0, J.jsxs)(y, {
        color: `conversationAccentSubtle`,
        size: m,
        radius: `messageBubble`,
        type: `button`,
        className: `max-w-full`,
        disabled: i,
        loading: a,
        "aria-haspopup": `dialog`,
        onClick: h,
        children: [g, _],
      })),
      (t[8] = i),
      (t[9] = a),
      (t[10] = m),
      (t[11] = h),
      (t[12] = g),
      (t[13] = _),
      (t[14] = v))
    : (v = t[14]);
  let b;
  t[15] !== f || t[16] !== v
    ? ((b = (0, J.jsx)(`div`, {
        "data-mcp-confirmation-chip": !0,
        className: f,
        children: v,
      })),
      (t[15] = f),
      (t[16] = v),
      (t[17] = b))
    : (b = t[17]);
  let x;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { "aria-describedby": void 0 }), (t[18] = x))
    : (x = t[18]);
  let S;
  t[19] !== i || t[20] !== c
    ? ((S = (e) => {
        (e.preventDefault(), i || (c(), d(!1)));
      }),
      (t[19] = i),
      (t[20] = c),
      (t[21] = S))
    : (S = t[21]);
  let w;
  t[22] === n.icon
    ? (w = t[23])
    : ((w =
        n.icon === `shield` &&
        (0, J.jsx)(`span`, {
          className: `flex shrink-0 items-center justify-center rounded-xl border border-default bg-white p-3`,
          children: (0, J.jsx)(mn, { "aria-hidden": `true` }),
        })),
      (t[22] = n.icon),
      (t[23] = w));
  let T;
  t[24] === n.title
    ? (T = t[25])
    : ((T = (0, J.jsx)(Ce, {
        variant: `confirmation`,
        className: `text-center`,
        children: n.title,
      })),
      (t[24] = n.title),
      (t[25] = T));
  let E;
  t[26] !== w || t[27] !== T
    ? ((E = (0, J.jsxs)(`div`, {
        className: `flex flex-col items-center gap-3`,
        children: [w, T],
      })),
      (t[26] = w),
      (t[27] = T),
      (t[28] = E))
    : (E = t[28]);
  let D;
  t[29] === n.sections
    ? (D = t[30])
    : ((D =
        n.sections &&
        (0, J.jsx)(`div`, {
          className: `flex flex-col gap-5 select-text`,
          children: n.sections.map(xn),
        })),
      (t[29] = n.sections),
      (t[30] = D));
  let O;
  t[31] !== r || t[32] !== n.fields || t[33] !== n.sections
    ? ((O =
        !n.sections &&
        (n.fields
          ? (0, J.jsx)(`dl`, {
              className: `flex flex-col gap-4 rounded-2xl border border-default p-5 text-document leading-5 font-normal break-words text-default select-text`,
              children: n.fields.map(bn),
            })
          : (0, J.jsx)(`div`, {
              className: `text-sm break-words whitespace-pre-wrap text-default select-text`,
              children: r,
            }))),
      (t[31] = r),
      (t[32] = n.fields),
      (t[33] = n.sections),
      (t[34] = O))
    : (O = t[34]);
  let k = n.destructive ? `dangerSolid` : `primary`,
    A;
  t[35] === n.confirmLabel
    ? (A = t[36])
    : ((A = (0, J.jsx)(`span`, {
        className: `min-w-0 break-words whitespace-normal`,
        children: n.confirmLabel,
      })),
      (t[35] = n.confirmLabel),
      (t[36] = A));
  let j;
  t[37] !== i || t[38] !== a || t[39] !== k || t[40] !== A
    ? ((j = (0, J.jsx)(re, {
        children: (0, J.jsx)(y, {
          color: k,
          size: `modalPrimary`,
          radius: `full`,
          type: `submit`,
          disabled: i,
          loading: a,
          children: A,
        }),
      })),
      (t[37] = i),
      (t[38] = a),
      (t[39] = k),
      (t[40] = A),
      (t[41] = j))
    : (j = t[41]);
  let M;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, J.jsx)(re, {
        children: (0, J.jsx)(y, {
          color: `secondary`,
          size: `modalPrimary`,
          radius: `full`,
          type: `button`,
          onClick: () => d(!1),
          children: (0, J.jsx)(C, {
            id: `mcpConfirmation.cancel`,
            defaultMessage: `Cancel`,
            description: `Close a proposed-change confirmation modal without submitting a response or changing anything`,
          }),
        }),
      })),
      (t[42] = M))
    : (M = t[42]);
  let N;
  t[43] === j
    ? (N = t[44])
    : ((N = (0, J.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [j, M],
      })),
      (t[43] = j),
      (t[44] = N));
  let P;
  t[45] !== S || t[46] !== E || t[47] !== D || t[48] !== O || t[49] !== N
    ? ((P = (0, J.jsxs)(z, {
        as: `form`,
        size: `viewport`,
        variant: `confirmation`,
        onSubmit: S,
        children: [E, D, O, N],
      })),
      (t[45] = S),
      (t[46] = E),
      (t[47] = D),
      (t[48] = O),
      (t[49] = N),
      (t[50] = P))
    : (P = t[50]);
  let F;
  t[51] !== u || t[52] !== P
    ? ((F = (0, J.jsx)(de, {
        open: u,
        onOpenChange: d,
        widthHint: 480,
        variant: `confirmation`,
        closeButtonSize: `large`,
        contentProps: x,
        children: P,
      })),
      (t[51] = u),
      (t[52] = P),
      (t[53] = F))
    : (F = t[53]);
  let ee;
  return (
    t[54] !== F || t[55] !== b
      ? ((ee = (0, J.jsxs)(J.Fragment, { children: [b, F] })),
        (t[54] = F),
        (t[55] = b),
        (t[56] = ee))
      : (ee = t[56]),
    ee
  );
}
function bn(e, t) {
  let { label: n, value: r } = e;
  return (0, J.jsxs)(
    `div`,
    {
      className: `flex flex-col gap-1`,
      children: [
        (0, J.jsx)(`dt`, { className: `text-secondary`, children: n }),
        (0, J.jsx)(`dd`, { className: `whitespace-pre-wrap`, children: r }),
      ],
    },
    t,
  );
}
function xn(e, t) {
  let { title: n, body: r, caption: i } = e;
  return (0, J.jsxs)(
    `section`,
    {
      className: `flex flex-col gap-2`,
      children: [
        n &&
          (0, J.jsx)(`h3`, {
            className: `text-base font-medium text-secondary`,
            children: n,
          }),
        (0, J.jsxs)(`dl`, {
          className: `flex flex-col gap-4 rounded-2xl border border-default p-5 break-words`,
          children: [
            (0, J.jsxs)(`div`, {
              className: `flex flex-col gap-1`,
              children: [
                (0, J.jsx)(`dt`, {
                  className: `text-sm text-secondary`,
                  children: r.label,
                }),
                (0, J.jsx)(`dd`, {
                  className: `text-document whitespace-pre-wrap text-default`,
                  children: r.value,
                }),
              ],
            }),
            (0, J.jsxs)(`div`, {
              className: `flex flex-col gap-1`,
              children: [
                (0, J.jsx)(`dt`, {
                  className: `text-sm text-secondary`,
                  children: i.label,
                }),
                (0, J.jsx)(`dd`, {
                  className: `text-document whitespace-pre-wrap text-default`,
                  children: i.value,
                }),
              ],
            }),
          ],
        }),
      ],
    },
    t,
  );
}
var Sn, Cn, J;
function wn() {
  return (wn = e(() => {
    ((Sn = K()), V(), (Cn = W()), w(), O(), We(), se(), hn(), vn(), (J = G()));
  }))();
}
function Tn(e) {
  let t = En.safeParse(e.confirmation);
  if (!t.success || !e.message.trim()) return null;
  let { field: n } = t.data;
  return Object.keys(e.schema.properties).length === 1 &&
    e.schema.properties[n]?.type === `boolean` &&
    e.schema.required?.length === 1 &&
    e.schema.required[0] === n
    ? t.data
    : null;
}
var En;
function Dn() {
  return (Dn = e(() => {
    (Ke(),
      (En = N({
        version: S(1),
        field: m().min(1),
        presentation: N({
          title: m().trim().min(1).max(120),
          triggerLabel: m().trim().min(1).max(80),
          confirmLabel: m().trim().min(1).max(80),
          icon: S(`shield`)
            .optional()
            .catch(void 0),
          destructive: te()
            .optional()
            .catch(void 0),
          fields: F(
            N({
              label: m().trim().min(1).max(120),
              value: m()
                .min(1)
                .max(1e4)
                .refine((e) => e.trim().length > 0),
            }),
          )
            .min(1)
            .max(20)
            .optional()
            .catch(void 0),
          sections: F(
            N({
              title: m().trim().min(1).max(120).optional(),
              bodyField: v().int().min(0).max(19),
              captionField: v().int().min(0).max(19),
            }),
          )
            .min(1)
            .max(10)
            .optional()
            .catch(void 0),
        })
          .transform(({ sections: e, ...t }) => {
            let { fields: n } = t,
              r = e?.flatMap(({ bodyField: e, captionField: t }) => [e, t]),
              i =
                n != null &&
                r?.length === n.length &&
                new Set(r).size === n.length &&
                r.every((e) => e < n.length);
            return {
              ...t,
              sections: i
                ? e?.map(({ title: e, bodyField: t, captionField: r }) => ({
                    title: e,
                    body: n[t],
                    caption: n[r],
                  }))
                : void 0,
            };
          })
          .optional()
          .catch(void 0),
      })));
  }))();
}
function On(e) {
  let t = ke(e.schema);
  return {
    kind: e.kind,
    fieldIndex: 0,
    customDrafts: {},
    values: Ae(
      t.flatMap(({ schema: e, ...t }) =>
        qe(e) || je(e) ? [] : [{ ...t, schema: e }],
      ),
    ),
    fileOptions: Object.fromEntries(
      t.flatMap(({ name: e, schema: t }) => (qe(t) ? [[e, Ue(t)]] : [])),
    ),
  };
}
function kn(e, t, n) {
  let r = { ...t.values };
  for (let [e, n] of Object.entries(t.customDrafts)) {
    let t = r[e];
    n.selected &&
      n.text.length > 0 &&
      Array.isArray(t) &&
      (r[e] = [...t, n.text]);
  }
  switch (e.kind) {
    case `formElicitation`:
      return De(e.schema, r);
    case `openaiForm`:
      return be(e.schema, r, t.fileOptions, n);
    case `legacyOpenAIForm`:
      return Re(e.schema, r);
  }
}
function An() {
  return (An = e(() => {
    (Fe(), He(), Be());
  }))();
}
function jn(e) {
  let t = (0, Mn.c)(41),
    {
      autoResolution: n,
      disabled: r,
      isSubmitting: i,
      submitDisabled: a,
      fieldCount: o,
      hotkeysEnabled: s,
      isLastField: c,
      isStandardForm: l,
      isSingleChoice: u,
      showSubmit: d,
      showHeader: f,
      onCancel: m,
      onDismissLegacyImagePicker: h,
      onSkip: g,
      onViewAll: _,
    } = e,
    v = i !== void 0 && i,
    b = null;
  if (h != null) {
    let e = n?.deadlineMs ?? `no-deadline`,
      r = n?.deadlineMs,
      i = n?.nowMs,
      a;
    (t[0] !== v || t[1] !== h || t[2] !== e || t[3] !== r || t[4] !== i
      ? ((a = (0, Y.jsx)(
          Wt,
          {
            disabled: v,
            deadlineMs: r,
            nowMs: i,
            variant: `button`,
            onDismiss: h,
          },
          e,
        )),
        (t[0] = v),
        (t[1] = h),
        (t[2] = e),
        (t[3] = r),
        (t[4] = i),
        (t[5] = a))
      : (a = t[5]),
      (b = a));
  } else if (u) {
    let e;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(C, {
          id: `composer.mcpFormElicitation.skipChoice`,
          defaultMessage: `Skip`,
          description: `Skip the current single-choice question, or decline the form if it is the last question`,
        })),
        (t[6] = e))
      : (e = t[6]);
    let n;
    (t[7] !== r || t[8] !== g
      ? ((n = (0, Y.jsx)(y, {
          color: `outlineSurface`,
          radius: `full`,
          size: `composer`,
          disabled: r,
          onClick: g,
          children: e,
        })),
        (t[7] = r),
        (t[8] = g),
        (t[9] = n))
      : (n = t[9]),
      (b = n));
  } else if (!c) {
    let e = l && `text-sm text-codex-description`,
      n;
    t[10] === e ? (n = t[11]) : ((n = p(e)), (t[10] = e), (t[11] = n));
    let i;
    t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Y.jsx)(C, {
          id: `composer.mcpFormElicitation.skipQuestion`,
          defaultMessage: `Skip for now`,
          description: `Defer the current form question without clearing its answer. Required questions must still be answered before submitting.`,
        })),
        (t[12] = i))
      : (i = t[12]);
    let a;
    t[13] === n
      ? (a = t[14])
      : ((a = (0, Y.jsx)(`span`, { className: n, children: i })),
        (t[13] = n),
        (t[14] = a));
    let o;
    (t[15] !== r || t[16] !== g || t[17] !== a
      ? ((o = (0, Y.jsx)(y, {
          color: `ghost`,
          disabled: r,
          onClick: g,
          children: a,
        })),
        (t[15] = r),
        (t[16] = g),
        (t[17] = a),
        (t[18] = o))
      : (o = t[18]),
      (b = o));
  } else if (!f && o <= 1) {
    let e;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(C, {
          id: `composer.mcpFormElicitation.cancel`,
          defaultMessage: `Cancel`,
          description: `Cancel an MCP form when it has no header dismiss button`,
        })),
        (t[19] = e))
      : (e = t[19]);
    let n;
    (t[20] !== v || t[21] !== m
      ? ((n = (0, Y.jsx)(y, {
          color: `ghost`,
          disabled: v,
          onClick: m,
          children: e,
        })),
        (t[20] = v),
        (t[21] = m),
        (t[22] = n))
      : (n = t[22]),
      (b = n));
  }
  let S = l && !u ? `mt-1 px-2 py-2` : `px-4 py-3`,
    w;
  t[23] === S
    ? (w = t[24])
    : ((w = p(
        `flex shrink-0 items-center justify-end gap-2 border-t border-border/50`,
        S,
      )),
      (t[23] = S),
      (t[24] = w));
  let T;
  t[25] !== r || t[26] !== _
    ? ((T =
        _ == null
          ? null
          : (0, Y.jsx)(`div`, {
              className: `me-auto`,
              children: (0, Y.jsxs)(y, {
                color: `outlineSurface`,
                radius: `full`,
                size: `composer`,
                disabled: r,
                onClick: _,
                children: [
                  (0, Y.jsx)(Te, {}),
                  (0, Y.jsx)(C, {
                    id: `composer.openAIForm.viewAll`,
                    defaultMessage: `View all`,
                    description: `Open a searchable grid of all files for the current form field`,
                  }),
                ],
              }),
            })),
      (t[25] = r),
      (t[26] = _),
      (t[27] = T))
    : (T = t[27]);
  let E;
  t[28] !== o ||
  t[29] !== s ||
  t[30] !== c ||
  t[31] !== l ||
  t[32] !== v ||
  t[33] !== d ||
  t[34] !== a
    ? ((E =
        d &&
        (0, Y.jsxs)(y, {
          autoFocus: s && o === 0,
          color: `primary`,
          size: `composer`,
          type: `submit`,
          disabled: a,
          loading: v,
          children: [
            (0, Y.jsx)(`span`, {
              className: p(l && `text-sm font-medium`),
              children: c
                ? (0, Y.jsx)(C, {
                    id: `composer.mcpFormElicitation.continue`,
                    defaultMessage: `Continue`,
                    description: `Primary action for submitting an MCP form elicitation`,
                  })
                : (0, Y.jsx)(C, {
                    id: `composer.mcpFormElicitation.next`,
                    defaultMessage: `Next`,
                    description: `Action to validate the current field and advance to the next field of an MCP form`,
                  }),
            }),
            s &&
              (0, Y.jsx)(Jt, {
                variant: `primary`,
                children: x(`CmdOrCtrl+Enter`),
              }),
          ],
        })),
      (t[28] = o),
      (t[29] = s),
      (t[30] = c),
      (t[31] = l),
      (t[32] = v),
      (t[33] = d),
      (t[34] = a),
      (t[35] = E))
    : (E = t[35]);
  let D;
  return (
    t[36] !== b || t[37] !== w || t[38] !== T || t[39] !== E
      ? ((D = (0, Y.jsxs)(`div`, { className: w, children: [T, b, E] })),
        (t[36] = b),
        (t[37] = w),
        (t[38] = T),
        (t[39] = E),
        (t[40] = D))
      : (D = t[40]),
    D
  );
}
var Mn, Y;
function Nn() {
  return (Nn = e(() => {
    ((Mn = K()), V(), w(), Et(), Dt(), O(), Xe(), D(), (Y = G()));
  }))();
}
var Pn;
function Fn() {
  return (Fn = e(() => {
    Pn = `` + new URL(`icon-a370999f24cd.png`, import.meta.url).href;
  }))();
}
var In;
function Ln() {
  return (Ln = e(() => {
    In = `` + new URL(`icon-b03edc1caacb.png`, import.meta.url).href;
  }))();
}
var Rn;
function zn() {
  return (zn = e(() => {
    Rn = `` + new URL(`icon-483deef47e49.png`, import.meta.url).href;
  }))();
}
function Bn(e) {
  let t = (0, Vn.c)(22),
    { layout: n, src: r, mimeType: i } = e,
    a = n === void 0 ? `thumbnail` : n,
    [s, c] = (0, Hn.useState)(),
    l =
      r != null && URL.canParse(r) && new URL(r).protocol === `https:`
        ? r
        : void 0,
    { safeUrl: u } = Tt(l, l != null),
    f;
  t[0] !== u || t[1] !== r
    ? ((f = r != null && Ct(r) ? r : u), (t[0] = u), (t[1] = r), (t[2] = f))
    : (f = t[2]);
  let m = f,
    h = i?.split(`;`)[0]?.trim().toLowerCase(),
    g = Wn[h ?? ``],
    _ = a === `icon` ? `size-5` : `size-10`,
    v;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Un.jsx)(d, {})), (t[3] = v))
    : (v = t[3]);
  let y = v;
  if (g != null) {
    let e;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Un.jsx)(d, {})), (t[4] = e))
      : (e = t[4]);
    let n;
    (t[5] !== _ || t[6] !== g
      ? ((n = (0, Un.jsx)(at, { className: _, alt: ``, fallback: e, src: g })),
        (t[5] = _),
        (t[6] = g),
        (t[7] = n))
      : (n = t[7]),
      (y = n));
  } else if (h === `text/html` || h === `application/xhtml+xml`) {
    let e;
    (t[8] === _
      ? (e = t[9])
      : ((e = (0, Un.jsx)(o, { className: _ })), (t[8] = _), (t[9] = e)),
      (y = e));
  }
  let b = a === `card` || a === `card-icon`,
    x = a === `icon`,
    S = a === `thumbnail`,
    C;
  t[10] !== b || t[11] !== x || t[12] !== S
    ? ((C = p(`flex items-center justify-center overflow-hidden`, {
        "h-full w-full": b,
        "size-5 shrink-0 rounded-xs": x,
        "size-10 shrink-0 rounded-md bg-surface": S,
      })),
      (t[10] = b),
      (t[11] = x),
      (t[12] = S),
      (t[13] = C))
    : (C = t[13]);
  let w;
  t[14] !== s || t[15] !== y || t[16] !== m || t[17] !== a
    ? ((w =
        m == null || s === m
          ? y
          : (0, Un.jsx)(`img`, {
              alt: ``,
              className: p(
                a === `card-icon` ? `size-10` : `h-full w-full`,
                a === `icon` || a === `card-icon`
                  ? `object-contain`
                  : `object-scale-down`,
                a === `card` && `block`,
              ),
              decoding: `async`,
              draggable: !1,
              loading: `lazy`,
              referrerPolicy: `no-referrer`,
              src: m,
              onError: () => c(m),
            })),
      (t[14] = s),
      (t[15] = y),
      (t[16] = m),
      (t[17] = a),
      (t[18] = w))
    : (w = t[18]);
  let T;
  return (
    t[19] !== C || t[20] !== w
      ? ((T = (0, Un.jsx)(`span`, { className: C, children: w })),
        (t[19] = C),
        (t[20] = w),
        (t[21] = T))
      : (T = t[21]),
    T
  );
}
var Vn, Hn, Un, Wn;
function Gn() {
  return (Gn = e(() => {
    ((Vn = K()),
      V(),
      (Hn = W()),
      Xe(),
      Nt(),
      H(),
      It(),
      _t(),
      Fn(),
      Ln(),
      zn(),
      (Un = G()),
      (Wn = {
        "application/msword": Pn,
        "application/vnd.google-apps.document": Pn,
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
          Pn,
        "text/markdown": Pn,
        "text/plain": Pn,
        "application/vnd.google-apps.presentation": In,
        "application/vnd.ms-powerpoint": In,
        "application/vnd.openxmlformats-officedocument.presentationml.presentation":
          In,
        "application/vnd.google-apps.spreadsheet": Rn,
        "application/vnd.ms-excel": Rn,
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": Rn,
        "text/csv": Rn,
        "text/tab-separated-values": Rn,
      }));
  }))();
}
function Kn(e) {
  let t = (0, Jn.c)(66),
    {
      autoFocus: n,
      advanceOnSelect: r,
      hasNextField: a,
      customOption: o,
      invalid: s,
      multiple: c,
      options: l,
      value: u,
      onChange: d,
    } = e,
    f = r === void 0 || r,
    p = a !== void 0 && a,
    m = (0, Yn.useId)(),
    h = l.length + (o == null ? 0 : 1) > 1,
    g = c ? Ft : qt,
    v = typeof u == `string` ? u : void 0,
    y;
  t[0] === u
    ? (y = t[1])
    : ((y = Array.isArray(u) ? u : []), (t[0] = u), (t[1] = y));
  let b = y,
    x;
  t[2] === l ? (x = t[3]) : ((x = l.some(qn)), (t[2] = l), (t[3] = x));
  let S = x,
    C;
  t[4] !== c || t[5] !== l || t[6] !== v
    ? ((C = c
        ? 0
        : Math.max(
            0,
            l.findIndex((e) => e.const === v),
          )),
      (t[4] = c),
      (t[5] = l),
      (t[6] = v),
      (t[7] = C))
    : (C = t[7]);
  let w = C,
    T;
  t[8] !== f || t[9] !== o || t[10] !== c || t[11] !== d || t[12] !== l
    ? ((T = (e) => {
        let t = e.target;
        if (
          !(t instanceof HTMLInputElement || t instanceof HTMLButtonElement) ||
          !t.matches(`input[type="radio"], button[role="checkbox"]`) ||
          en(e, () => {
            c || !f || (t instanceof HTMLInputElement && !t.checked)
              ? t.click()
              : t.form?.requestSubmit();
          }) ||
          e.defaultPrevented ||
          e.nativeEvent.isComposing ||
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          e.shiftKey ||
          (e.key !== `ArrowDown` && e.key !== `ArrowUp`)
        )
          return;
        let n = Array.from(
            e.currentTarget.querySelectorAll(
              `input[type="radio"], button[role="checkbox"]`,
            ),
          ),
          r =
            (n.indexOf(t) + (e.key === `ArrowDown` ? 1 : -1) + n.length) %
            n.length,
          i = n[r];
        if (i != null && (e.preventDefault(), i.focus(), !c)) {
          let e = l[r];
          e == null ? o?.onSelect(!0) : d(e.const);
        }
      }),
      (t[8] = f),
      (t[9] = o),
      (t[10] = c),
      (t[11] = d),
      (t[12] = l),
      (t[13] = T))
    : (T = t[13]);
  let E = T,
    D;
  if (
    t[14] !== g ||
    t[15] !== f ||
    t[16] !== n ||
    t[17] !== o?.selected ||
    t[18] !== w ||
    t[19] !== p ||
    t[20] !== S ||
    t[21] !== m ||
    t[22] !== s ||
    t[23] !== c ||
    t[24] !== d ||
    t[25] !== l ||
    t[26] !== v ||
    t[27] !== b ||
    t[28] !== h
  ) {
    let e;
    (t[30] !== g ||
    t[31] !== f ||
    t[32] !== n ||
    t[33] !== o?.selected ||
    t[34] !== w ||
    t[35] !== p ||
    t[36] !== S ||
    t[37] !== m ||
    t[38] !== s ||
    t[39] !== c ||
    t[40] !== d ||
    t[41] !== v ||
    t[42] !== b ||
    t[43] !== h
      ? ((e = (e, t) => {
          let r = b.indexOf(e.const),
            a = c ? r !== -1 : !o?.selected && v === e.const;
          return (0, Xn.jsxs)(
            g,
            {
              autoFocus: n && !o?.selected && t === w,
              checked: a,
              invalid: s,
              name: m,
              type: c ? `checkbox` : `radio`,
              value: e.const,
              onActivate: !c && f ? () => d(e.const, !0) : void 0,
              onChange: () => {
                if (!c) {
                  f || d(e.const);
                  return;
                }
                d(a ? b.filter((e, t) => t !== r) : [...b, e.const]);
              },
              children: [
                !c &&
                  (0, Xn.jsx)(kt, {
                    selected: a,
                    showNumber: h,
                    variant: `number`,
                    index: t + 1,
                  }),
                S
                  ? (0, Xn.jsx)(Bn, { src: e[`x-openai-thumbnail`]?.src })
                  : null,
                (0, Xn.jsxs)(`span`, {
                  className: `flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 gap-y-0.5 @max-5xl/request-card:flex-col @max-5xl/request-card:items-stretch`,
                  children: [
                    (0, Xn.jsx)(`span`, {
                      className: `min-w-0 text-sm font-medium wrap-anywhere`,
                      children: e.title,
                    }),
                    e.description == null
                      ? null
                      : (0, Xn.jsx)(`span`, {
                          className: `min-w-0 text-sm wrap-anywhere text-codex-description`,
                          children: e.description,
                        }),
                  ],
                }),
                !c && f && p
                  ? (0, Xn.jsx)(_, {
                      asset: i,
                      className: `ms-auto shrink-0 self-center text-tertiary opacity-0 group-hover:opacity-100`,
                    })
                  : null,
              ],
            },
            e.const,
          );
        }),
        (t[30] = g),
        (t[31] = f),
        (t[32] = n),
        (t[33] = o?.selected),
        (t[34] = w),
        (t[35] = p),
        (t[36] = S),
        (t[37] = m),
        (t[38] = s),
        (t[39] = c),
        (t[40] = d),
        (t[41] = v),
        (t[42] = b),
        (t[43] = h),
        (t[44] = e))
      : (e = t[44]),
      (D = l.map(e)),
      (t[14] = g),
      (t[15] = f),
      (t[16] = n),
      (t[17] = o?.selected),
      (t[18] = w),
      (t[19] = p),
      (t[20] = S),
      (t[21] = m),
      (t[22] = s),
      (t[23] = c),
      (t[24] = d),
      (t[25] = l),
      (t[26] = v),
      (t[27] = b),
      (t[28] = h),
      (t[29] = D));
  } else D = t[29];
  let O;
  t[45] !== o ||
  t[46] !== s ||
  t[47] !== c ||
  t[48] !== d ||
  t[49] !== l ||
  t[50] !== b
    ? ((O =
        o != null && c
          ? b.map((e, t) =>
              l.some((t) => t.const === e) && b.indexOf(e) === t
                ? null
                : (0, Xn.jsx)(
                    Ft,
                    {
                      autoFocus: !1,
                      checked: !0,
                      invalid: s,
                      onChange: () => d(b.filter((e, n) => n !== t)),
                      children: (0, Xn.jsx)(`span`, {
                        className: `min-w-0 text-sm font-medium wrap-anywhere`,
                        children: l.find((t) => t.const === e)?.title ?? e,
                      }),
                    },
                    t,
                  ),
            )
          : null),
      (t[45] = o),
      (t[46] = s),
      (t[47] = c),
      (t[48] = d),
      (t[49] = l),
      (t[50] = b),
      (t[51] = O))
    : (O = t[51]);
  let k;
  t[52] !== g ||
  t[53] !== n ||
  t[54] !== o ||
  t[55] !== m ||
  t[56] !== s ||
  t[57] !== c ||
  t[58] !== l.length ||
  t[59] !== h
    ? ((k =
        o == null
          ? null
          : (0, Xn.jsx)(g, {
              accessibilityLabel: o.label,
              autoFocus: n && (l.length === 0 || o.selected),
              checked: o.selected,
              invalid: s,
              name: m,
              type: c ? `checkbox` : `radio`,
              onChange: () => o.onSelect(!c || !o.selected),
              editor: o.editor,
              children:
                !c &&
                (0, Xn.jsx)(kt, {
                  selected: o.selected,
                  showNumber: h,
                  variant: `number`,
                  index: l.length + 1,
                }),
            })),
      (t[52] = g),
      (t[53] = n),
      (t[54] = o),
      (t[55] = m),
      (t[56] = s),
      (t[57] = c),
      (t[58] = l.length),
      (t[59] = h),
      (t[60] = k))
    : (k = t[60]);
  let A;
  return (
    t[61] !== E || t[62] !== D || t[63] !== O || t[64] !== k
      ? ((A = (0, Xn.jsxs)(`div`, {
          className: `flex flex-col gap-1`,
          "data-mcp-form-choices": !0,
          role: `group`,
          onKeyDownCapture: E,
          children: [D, O, k],
        })),
        (t[61] = E),
        (t[62] = D),
        (t[63] = O),
        (t[64] = k),
        (t[65] = A))
      : (A = t[65]),
    A
  );
}
function qn(e) {
  return e[`x-openai-thumbnail`] != null;
}
var Jn, Yn, Xn;
function Zn() {
  return (Zn = e(() => {
    ((Jn = K()), we(), (Yn = W()), Bt(), M(), Qt(), Gn(), (Xn = G()));
  }))();
}
function Qn(e) {
  let t = (0, $n.c)(27),
    { schema: n } = e,
    r = n.type === `string` && !(`x-openai-input` in n) ? n : null,
    i = n.type === `number` || n.type === `integer` ? n : null,
    a = i?.minimum,
    o = i?.maximum;
  n.type === `array`
    ? ((a =
        n.minItems == null || Number(n.minItems) === 0
          ? void 0
          : Number(n.minItems)),
      (o = n.maxItems == null ? void 0 : Number(n.maxItems)))
    : r != null &&
      (`minLength` in r && (a = r.minLength || void 0),
      `maxLength` in r && (o = r.maxLength));
  let s = `none`;
  a != null && o != null
    ? (s = a === o ? `exact` : `both`)
    : a == null
      ? o != null && (s = `maximum`)
      : (s = `minimum`);
  let c = r != null && `format` in r ? r.format : void 0,
    l;
  t[0] !== s || t[1] !== o || t[2] !== a || t[3] !== n.type
    ? ((l =
        n.type === `array` && s !== `none`
          ? (0, er.jsx)(C, {
              id: `composer.mcpFormElicitation.selectionCount`,
              defaultMessage: `{bounds, select, exact {Choose exactly {minimum, plural, one {# item} other {# items}}} both {Choose {minimum}–{maximum} items} minimum {Choose at least {minimum, plural, one {# item} other {# items}}} other {Choose up to {maximum, plural, one {# item} other {# items}}}}`,
              description: `Number of choices or files allowed in an MCP form; bounds specifies an exact count, a range, a minimum, or a maximum`,
              values: { bounds: s, minimum: a, maximum: o },
            })
          : null),
      (t[0] = s),
      (t[1] = o),
      (t[2] = a),
      (t[3] = n.type),
      (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] !== s || t[6] !== o || t[7] !== a || t[8] !== r
    ? ((u =
        r != null && s !== `none`
          ? (0, er.jsx)(`div`, {
              children: (0, er.jsx)(C, {
                id: `composer.mcpFormElicitation.textLength`,
                defaultMessage: `{bounds, select, exact {Use exactly {minimum, plural, one {# character} other {# characters}}} both {Use {minimum}–{maximum} characters} minimum {Use at least {minimum, plural, one {# character} other {# characters}}} other {Use up to {maximum, plural, one {# character} other {# characters}}}}`,
                description: `Text length allowed in an MCP form; bounds specifies an exact length, a range, a minimum, or a maximum`,
                values: { bounds: s, minimum: a, maximum: o },
              }),
            })
          : null),
      (t[5] = s),
      (t[6] = o),
      (t[7] = a),
      (t[8] = r),
      (t[9] = u))
    : (u = t[9]);
  let d;
  t[10] !== s || t[11] !== o || t[12] !== a || t[13] !== i
    ? ((d =
        i == null
          ? null
          : (0, er.jsx)(C, {
              id: `composer.mcpFormElicitation.numberRange`,
              defaultMessage: `{kind, select, integer {Enter a whole number} other {Enter a number}}{bounds, select, exact { equal to {minimum}} both { from {minimum} to {maximum}} minimum { of at least {minimum}} maximum { of at most {maximum}} other {}}`,
              description: `Numeric value allowed in an MCP form; kind distinguishes whole numbers from decimals, and bounds specifies an exact value, a range, a minimum, a maximum, or no limit`,
              values: { kind: i.type, bounds: s, minimum: a, maximum: o },
            })),
      (t[10] = s),
      (t[11] = o),
      (t[12] = a),
      (t[13] = i),
      (t[14] = d))
    : (d = t[14]);
  let f;
  t[15] === c
    ? (f = t[16])
    : ((f =
        c == null
          ? null
          : (0, er.jsx)(`div`, {
              children: (0, er.jsx)(C, {
                id: `composer.mcpFormElicitation.requiredFormat`,
                defaultMessage: `Use a valid {format, select, email {email address} uri {URL} date {date} datetime {date and time, such as 2026-01-30T14:30:00Z} other {value}}`,
                description: `Expected format for an MCP form answer; format is email, uri, date, or datetime. The datetime example shows the accepted ISO timestamp syntax`,
                values: { format: c === `date-time` ? `datetime` : c },
              }),
            })),
      (t[15] = c),
      (t[16] = f));
  let p;
  t[17] !== s || t[18] !== c || t[19] !== i
    ? ((p =
        s === `none` && i == null && c == null
          ? (0, er.jsx)(C, {
              id: `composer.mcpFormElicitation.invalidField`,
              defaultMessage: `Check this answer and try again`,
              description: `Validation message shown when an MCP form answer is missing or does not meet its requirements`,
            })
          : null),
      (t[17] = s),
      (t[18] = c),
      (t[19] = i),
      (t[20] = p))
    : (p = t[20]);
  let m;
  return (
    t[21] !== l || t[22] !== u || t[23] !== d || t[24] !== f || t[25] !== p
      ? ((m = (0, er.jsxs)(`div`, {
          role: `alert`,
          children: [l, u, d, f, p],
        })),
        (t[21] = l),
        (t[22] = u),
        (t[23] = d),
        (t[24] = f),
        (t[25] = p),
        (t[26] = m))
      : (m = t[26]),
    m
  );
}
var $n, er;
function tr() {
  return (tr = e(() => {
    (($n = K()), w(), (er = G()));
  }))();
}
function nr(e) {
  let t = (0, ar.c)(15),
    {
      id: n,
      autoFocus: r,
      disabled: i,
      invalid: a,
      label: o,
      placeholder: s,
      variant: c,
      format: l,
      maxLength: u,
      value: d,
      onChange: f,
      onKeyDown: m,
      onFocus: h,
    } = e,
    g = i !== void 0 && i,
    _ = c === void 0 ? `default` : c,
    v = (u ?? 0) >= sr,
    y =
      _ === `choice`
        ? `block w-full resize-none bg-transparent text-default outline-none placeholder:text-tertiary`
        : cr,
    b;
  return (
    t[0] !== r ||
    t[1] !== g ||
    t[2] !== y ||
    t[3] !== l ||
    t[4] !== n ||
    t[5] !== a ||
    t[6] !== v ||
    t[7] !== o ||
    t[8] !== f ||
    t[9] !== h ||
    t[10] !== m ||
    t[11] !== s ||
    t[12] !== d ||
    t[13] !== _
      ? ((b =
          l == null
            ? (0, or.jsx)(`textarea`, {
                id: n,
                ref: r ? rr : void 0,
                autoFocus: r,
                disabled: g,
                "aria-invalid": a || void 0,
                "aria-label": o,
                placeholder: s,
                className: p(
                  y,
                  `[field-sizing:content] max-h-48 resize-none overflow-y-auto`,
                  _ === "default" && `py-2`,
                  v ? `min-h-20` : _ === "default" && `min-h-8`,
                ),
                rows: v ? 3 : 1,
                value: d,
                onChange: (e) => f(e.currentTarget.value),
                onKeyDown: m,
                onFocus: h,
              })
            : (0, or.jsx)(`input`, {
                id: n,
                autoFocus: r,
                disabled: g,
                "aria-invalid": a || void 0,
                "aria-label": o,
                placeholder: s,
                className: p(y, _ === "default" && `h-8`),
                type: ir(l),
                value: d,
                onChange: (e) => f(e.currentTarget.value),
                onKeyDown: m,
                onFocus: h,
              })),
        (t[0] = r),
        (t[1] = g),
        (t[2] = y),
        (t[3] = l),
        (t[4] = n),
        (t[5] = a),
        (t[6] = v),
        (t[7] = o),
        (t[8] = f),
        (t[9] = h),
        (t[10] = m),
        (t[11] = s),
        (t[12] = d),
        (t[13] = _),
        (t[14] = b))
      : (b = t[14]),
    b
  );
}
function rr(e) {
  e?.setSelectionRange(e.value.length, e.value.length);
}
function ir(e) {
  switch (e) {
    case `date`:
      return `date`;
    case `date-time`:
    case void 0:
      return `text`;
    case `email`:
      return `email`;
    case `uri`:
      return `url`;
  }
}
var ar, or, sr, cr;
function lr() {
  return (lr = e(() => {
    ((ar = K()),
      V(),
      (or = G()),
      (sr = 160),
      (cr = `w-full rounded-xl border border-default px-3 outline-none focus:border-text/30 aria-invalid:border-text-danger`));
  }))();
}
function ur(e) {
  let t = (0, dr.c)(59),
    {
      autoFocus: n,
      disabled: r,
      label: i,
      format: a,
      maxLength: o,
      invalid: s,
      multiple: c,
      options: l,
      value: u,
      draft: d,
      onDraftChange: f,
      onChange: p,
    } = e,
    m = P(),
    h = !c && typeof u == `string` && !l.some((e) => e.const === u) ? u : ``,
    g;
  t[0] !== d || t[1] !== h
    ? ((g = d ?? { text: h, selected: h !== `` }),
      (t[0] = d),
      (t[1] = h),
      (t[2] = g))
    : (g = t[2]);
  let _ = g,
    v;
  t[3] === m
    ? (v = t[4])
    : ((v = m.formatMessage({
        id: `composer.mcpFormElicitation.customChoice`,
        defaultMessage: `Something else`,
        description: `The final choice in a form field, where the user can type their own answer`,
      })),
      (t[3] = m),
      (t[4] = v));
  let y = v,
    b;
  t[5] !== _ || t[6] !== c || t[7] !== p || t[8] !== f
    ? ((b = (e) => {
        e !== _.selected && (f({ ..._, selected: e }), c || p(e ? _.text : ``));
      }),
      (t[5] = _),
      (t[6] = c),
      (t[7] = p),
      (t[8] = f),
      (t[9] = b))
    : (b = t[9]);
  let x = b,
    S;
  t[10] !== _.selected ||
  t[11] !== _.text ||
  t[12] !== p ||
  t[13] !== f ||
  t[14] !== u
    ? ((S = () => {
        _.selected &&
          _.text !== `` &&
          (p([...(Array.isArray(u) ? u : []), _.text]),
          f({ text: ``, selected: !1 }));
      }),
      (t[10] = _.selected),
      (t[11] = _.text),
      (t[12] = p),
      (t[13] = f),
      (t[14] = u),
      (t[15] = S))
    : (S = t[15]);
  let C = S,
    w;
  t[16] !== _ || t[17] !== c || t[18] !== p || t[19] !== f
    ? ((w = (e) => {
        (c || f({ ..._, selected: !1 }), p(e));
      }),
      (t[16] = _),
      (t[17] = c),
      (t[18] = p),
      (t[19] = f),
      (t[20] = w))
    : (w = t[20]);
  let T;
  t[21] === x ? (T = t[22]) : ((T = () => x(!0)), (t[21] = x), (t[22] = T));
  let E;
  t[23] !== c || t[24] !== p || t[25] !== f
    ? ((E = (e) => {
        (f({ text: e, selected: !0 }), c || p(e));
      }),
      (t[23] = c),
      (t[24] = p),
      (t[25] = f),
      (t[26] = E))
    : (E = t[26]);
  let D;
  t[27] !== C || t[28] !== _.selected || t[29] !== _.text || t[30] !== c
    ? ((D = (e) => {
        c && _.selected && _.text !== `` && en(e, C) && e.stopPropagation();
      }),
      (t[27] = C),
      (t[28] = _.selected),
      (t[29] = _.text),
      (t[30] = c),
      (t[31] = D))
    : (D = t[31]);
  let O;
  t[32] !== _.text ||
  t[33] !== y ||
  t[34] !== r ||
  t[35] !== a ||
  t[36] !== s ||
  t[37] !== i ||
  t[38] !== o ||
  t[39] !== T ||
  t[40] !== E ||
  t[41] !== D
    ? ((O = (0, fr.jsx)(nr, {
        autoFocus: !1,
        disabled: r,
        label: i,
        placeholder: y,
        variant: `choice`,
        invalid: s,
        format: a,
        maxLength: o,
        value: _.text,
        onFocus: T,
        onChange: E,
        onKeyDown: D,
      })),
      (t[32] = _.text),
      (t[33] = y),
      (t[34] = r),
      (t[35] = a),
      (t[36] = s),
      (t[37] = i),
      (t[38] = o),
      (t[39] = T),
      (t[40] = E),
      (t[41] = D),
      (t[42] = O))
    : (O = t[42]);
  let k;
  t[43] !== _.selected || t[44] !== y || t[45] !== x || t[46] !== O
    ? ((k = { label: y, selected: _.selected, onSelect: x, editor: O }),
      (t[43] = _.selected),
      (t[44] = y),
      (t[45] = x),
      (t[46] = O),
      (t[47] = k))
    : (k = t[47]);
  let A;
  t[48] !== n ||
  t[49] !== s ||
  t[50] !== c ||
  t[51] !== l ||
  t[52] !== k ||
  t[53] !== w ||
  t[54] !== u
    ? ((A = (0, fr.jsx)(Kn, {
        autoFocus: n,
        advanceOnSelect: !1,
        invalid: s,
        multiple: c,
        options: l,
        value: u,
        onChange: w,
        customOption: k,
      })),
      (t[48] = n),
      (t[49] = s),
      (t[50] = c),
      (t[51] = l),
      (t[52] = k),
      (t[53] = w),
      (t[54] = u),
      (t[55] = A))
    : (A = t[55]);
  let j;
  return (
    t[56] !== r || t[57] !== A
      ? ((j = (0, fr.jsx)(`fieldset`, {
          disabled: r,
          className: `min-w-0`,
          children: A,
        })),
        (t[56] = r),
        (t[57] = A),
        (t[58] = j))
      : (j = t[58]),
    j
  );
}
var dr, fr;
function pr() {
  return (pr = e(() => {
    ((dr = K()), w(), Zn(), Qt(), lr(), (fr = G()));
  }))();
}
function mr(e) {
  let t = (0, _r.c)(117),
    {
      autoFocus: n,
      disabled: r,
      field: i,
      hasNextField: a,
      hideLabel: o,
      hideDescription: s,
      invalid: c,
      value: l,
      customDraft: u,
      onCustomDraftChange: d,
      onChange: f,
    } = e,
    p = r !== void 0 && r,
    m = a !== void 0 && a,
    h = s !== void 0 && s,
    g = (0, yr.useId)(),
    _;
  t[0] !== i.name || t[1] !== i.schema.title
    ? ((_ = i.schema.title ?? (0, vr.default)(i.name)),
      (t[0] = i.name),
      (t[1] = i.schema.title),
      (t[2] = _))
    : (_ = t[2]);
  let v = _,
    y = !o && i.schema.title != null,
    b = h ? null : (i.schema.description ?? null),
    x;
  t[3] !== i.schema || t[4] !== c
    ? ((x = c
        ? (0, X.jsx)(`div`, {
            className: `px-2 pt-1 text-size-chat-sm text-danger`,
            children: (0, X.jsx)(Qn, { schema: i.schema }),
          })
        : null),
      (t[3] = i.schema),
      (t[4] = c),
      (t[5] = x))
    : (x = t[5]);
  let S = x;
  if (
    ye(i.schema) &&
    (i.schema.type === `array` ||
      (`x-openai-suggestions` in i.schema &&
        i.schema[`x-openai-suggestions`] != null))
  ) {
    let e = i.schema.type === `array` ? i.schema.items : i.schema,
      r;
    t[6] !== v || t[7] !== y
      ? ((r =
          y &&
          (0, X.jsx)(`legend`, {
            className: `px-2 text-size-chat-sm font-medium text-default`,
            children: v,
          })),
        (t[6] = v),
        (t[7] = y),
        (t[8] = r))
      : (r = t[8]);
    let a;
    t[9] === b
      ? (a = t[10])
      : ((a = (0, X.jsx)(gr, { description: b })), (t[9] = b), (t[10] = a));
    let o = `format` in e ? e.format : void 0,
      s = `maxLength` in e ? e.maxLength : void 0,
      m = i.schema.type === `array`,
      h;
    t[11] === i.schema
      ? (h = t[12])
      : ((h = me(i.schema)), (t[11] = i.schema), (t[12] = h));
    let g;
    t[13] !== n ||
    t[14] !== u ||
    t[15] !== p ||
    t[16] !== c ||
    t[17] !== v ||
    t[18] !== f ||
    t[19] !== d ||
    t[20] !== m ||
    t[21] !== h ||
    t[22] !== o ||
    t[23] !== s ||
    t[24] !== l
      ? ((g = (0, X.jsx)(ur, {
          autoFocus: n,
          disabled: p,
          label: v,
          format: o,
          maxLength: s,
          invalid: c,
          multiple: m,
          options: h,
          value: l,
          draft: u,
          onDraftChange: d,
          onChange: f,
        })),
        (t[13] = n),
        (t[14] = u),
        (t[15] = p),
        (t[16] = c),
        (t[17] = v),
        (t[18] = f),
        (t[19] = d),
        (t[20] = m),
        (t[21] = h),
        (t[22] = o),
        (t[23] = s),
        (t[24] = l),
        (t[25] = g))
      : (g = t[25]);
    let _;
    return (
      t[26] !== S || t[27] !== v || t[28] !== g || t[29] !== r || t[30] !== a
        ? ((_ = (0, X.jsxs)(`fieldset`, {
            "aria-label": v,
            className: `flex flex-col gap-1`,
            children: [r, a, g, S],
          })),
          (t[26] = S),
          (t[27] = v),
          (t[28] = g),
          (t[29] = r),
          (t[30] = a),
          (t[31] = _))
        : (_ = t[31]),
      _
    );
  }
  if (i.schema.type === `array` || rt(i.schema)) {
    let e;
    t[32] !== v || t[33] !== y
      ? ((e =
          y &&
          (0, X.jsx)(`legend`, {
            className: `px-2 text-size-chat-sm font-medium text-default`,
            children: v,
          })),
        (t[32] = v),
        (t[33] = y),
        (t[34] = e))
      : (e = t[34]);
    let r;
    t[35] === b
      ? (r = t[36])
      : ((r = (0, X.jsx)(gr, { description: b })), (t[35] = b), (t[36] = r));
    let a = i.schema.type === `array`,
      o;
    t[37] === i.schema
      ? (o = t[38])
      : ((o = me(i.schema)), (t[37] = i.schema), (t[38] = o));
    let s;
    t[39] !== n ||
    t[40] !== m ||
    t[41] !== c ||
    t[42] !== f ||
    t[43] !== a ||
    t[44] !== o ||
    t[45] !== l
      ? ((s = (0, X.jsx)(Kn, {
          autoFocus: n,
          hasNextField: m,
          invalid: c,
          multiple: a,
          options: o,
          value: l,
          onChange: f,
        })),
        (t[39] = n),
        (t[40] = m),
        (t[41] = c),
        (t[42] = f),
        (t[43] = a),
        (t[44] = o),
        (t[45] = l),
        (t[46] = s))
      : (s = t[46]);
    let u;
    return (
      t[47] !== S || t[48] !== v || t[49] !== s || t[50] !== e || t[51] !== r
        ? ((u = (0, X.jsxs)(`fieldset`, {
            "aria-label": v,
            className: `flex flex-col gap-1`,
            children: [e, r, s, S],
          })),
          (t[47] = S),
          (t[48] = v),
          (t[49] = s),
          (t[50] = e),
          (t[51] = r),
          (t[52] = u))
        : (u = t[52]),
      u
    );
  }
  switch (i.schema.type) {
    case `string`: {
      let e;
      t[53] !== g || t[54] !== v || t[55] !== y
        ? ((e =
            y &&
            (0, X.jsx)(`label`, {
              htmlFor: g,
              className: `text-size-chat-sm font-medium text-default`,
              children: v,
            })),
          (t[53] = g),
          (t[54] = v),
          (t[55] = y),
          (t[56] = e))
        : (e = t[56]);
      let r;
      t[57] === b
        ? (r = t[58])
        : ((r = (0, X.jsx)(gr, { description: b, inset: !1 })),
          (t[57] = b),
          (t[58] = r));
      let a = `format` in i.schema ? i.schema.format : void 0,
        o = `maxLength` in i.schema ? i.schema.maxLength : void 0,
        s = typeof l == `string` ? l : ``,
        u;
      t[59] !== n ||
      t[60] !== p ||
      t[61] !== g ||
      t[62] !== c ||
      t[63] !== v ||
      t[64] !== f ||
      t[65] !== s ||
      t[66] !== a ||
      t[67] !== o
        ? ((u = (0, X.jsx)(nr, {
            id: g,
            disabled: p,
            autoFocus: n,
            invalid: c,
            label: v,
            format: a,
            maxLength: o,
            value: s,
            onChange: f,
          })),
          (t[59] = n),
          (t[60] = p),
          (t[61] = g),
          (t[62] = c),
          (t[63] = v),
          (t[64] = f),
          (t[65] = s),
          (t[66] = a),
          (t[67] = o),
          (t[68] = u))
        : (u = t[68]);
      let d;
      return (
        t[69] !== S || t[70] !== u || t[71] !== e || t[72] !== r
          ? ((d = (0, X.jsxs)(`div`, {
              className: `flex flex-col gap-1 px-2 text-sm`,
              children: [e, r, u, S],
            })),
            (t[69] = S),
            (t[70] = u),
            (t[71] = e),
            (t[72] = r),
            (t[73] = d))
          : (d = t[73]),
        d
      );
    }
    case `boolean`: {
      let e;
      t[74] === b
        ? (e = t[75])
        : ((e = (0, X.jsx)(gr, { description: b })), (t[74] = b), (t[75] = e));
      let r = l === !0,
        a;
      t[76] !== f || t[77] !== l
        ? ((a = () => f(l !== !0)), (t[76] = f), (t[77] = l), (t[78] = a))
        : (a = t[78]);
      let o = l === !0,
        s;
      t[79] === o
        ? (s = t[80])
        : ((s = (0, X.jsx)(`span`, {
            className: `flex h-5 items-center`,
            children: (0, X.jsx)(kt, { selected: o, variant: `checkbox` }),
          })),
          (t[79] = o),
          (t[80] = s));
      let u;
      t[81] === i.schema.title
        ? (u = t[82])
        : ((u =
            i.schema.title != null &&
            (0, X.jsx)(`span`, {
              className: `min-w-0 text-sm font-medium wrap-anywhere`,
              children: i.schema.title,
            })),
          (t[81] = i.schema.title),
          (t[82] = u));
      let d;
      t[83] !== n ||
      t[84] !== g ||
      t[85] !== c ||
      t[86] !== v ||
      t[87] !== s ||
      t[88] !== u ||
      t[89] !== r ||
      t[90] !== a
        ? ((d = (0, X.jsxs)(qt, {
            accessibilityLabel: v,
            autoFocus: n,
            checked: r,
            invalid: c,
            name: g,
            type: `checkbox`,
            onChange: a,
            onKeyDown: hr,
            children: [s, u],
          })),
          (t[83] = n),
          (t[84] = g),
          (t[85] = c),
          (t[86] = v),
          (t[87] = s),
          (t[88] = u),
          (t[89] = r),
          (t[90] = a),
          (t[91] = d))
        : (d = t[91]);
      let p;
      return (
        t[92] !== S || t[93] !== d || t[94] !== e
          ? ((p = (0, X.jsxs)(`div`, {
              className: `flex flex-col gap-1`,
              children: [e, d, S],
            })),
            (t[92] = S),
            (t[93] = d),
            (t[94] = e),
            (t[95] = p))
          : (p = t[95]),
        p
      );
    }
    case `integer`:
    case `number`: {
      let e;
      t[96] !== v || t[97] !== y
        ? ((e =
            y &&
            (0, X.jsx)(`div`, {
              className: `text-size-chat-sm font-medium text-default`,
              children: v,
            })),
          (t[96] = v),
          (t[97] = y),
          (t[98] = e))
        : (e = t[98]);
      let r;
      t[99] === b
        ? (r = t[100])
        : ((r = (0, X.jsx)(gr, { description: b, inset: !1 })),
          (t[99] = b),
          (t[100] = r));
      let a = c || void 0,
        o =
          i.schema.type === `integer` && i.schema.minimum != null
            ? Math.ceil(i.schema.minimum)
            : i.schema.minimum,
        s = i.schema.type === `integer` ? 1 : `any`,
        u = typeof l == `number` || typeof l == `string` ? l : ``,
        d;
      t[101] === f
        ? (d = t[102])
        : ((d = (e) => f(e.currentTarget.value)), (t[101] = f), (t[102] = d));
      let p;
      t[103] !== n ||
      t[104] !== i.schema.maximum ||
      t[105] !== v ||
      t[106] !== s ||
      t[107] !== u ||
      t[108] !== d ||
      t[109] !== a ||
      t[110] !== o
        ? ((p = (0, X.jsx)(Ht, {
            autoFocus: n,
            "aria-label": v,
            "aria-invalid": a,
            focusRing: !1,
            max: i.schema.maximum,
            min: o,
            step: s,
            type: `number`,
            value: u,
            onChange: d,
          })),
          (t[103] = n),
          (t[104] = i.schema.maximum),
          (t[105] = v),
          (t[106] = s),
          (t[107] = u),
          (t[108] = d),
          (t[109] = a),
          (t[110] = o),
          (t[111] = p))
        : (p = t[111]);
      let m;
      return (
        t[112] !== S || t[113] !== p || t[114] !== e || t[115] !== r
          ? ((m = (0, X.jsxs)(`label`, {
              className: `flex flex-col gap-1 px-2 text-sm`,
              children: [e, r, p, S],
            })),
            (t[112] = S),
            (t[113] = p),
            (t[114] = e),
            (t[115] = r),
            (t[116] = m))
          : (m = t[116]),
        m
      );
    }
  }
}
function hr(e) {
  en(e, () => e.currentTarget.click());
}
function gr(e) {
  let t = (0, _r.c)(5),
    { description: n, inset: r } = e,
    i = r === void 0 || r;
  if (n == null) return null;
  let a = i && `px-2`,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = p(`text-size-chat-sm text-codex-description`, a)),
      (t[0] = a),
      (t[1] = o));
  let s;
  return (
    t[2] !== n || t[3] !== o
      ? ((s = (0, X.jsx)(`div`, { className: o, children: n })),
        (t[2] = n),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
var _r, vr, yr, X;
function br() {
  return (br = e(() => {
    ((_r = K()),
      V(),
      (vr = t(ut(), 1)),
      (yr = W()),
      Bt(),
      xt(),
      Zn(),
      tr(),
      Qt(),
      lr(),
      pr(),
      (X = G()));
  }))();
}
function xr(e) {
  let t = (0, Sr.c)(60),
    {
      option: n,
      hostId: r,
      layout: i,
      name: a,
      multiple: o,
      implicit: s,
      disabled: c,
      invalid: l,
      separatorBefore: u,
      onChange: d,
      onRemove: f,
      onPreview: p,
    } = e,
    m = P(),
    g = et(),
    _;
  t[0] === n ? (_ = t[1]) : ((_ = Ge(n)), (t[0] = n), (t[1] = _));
  let v = _,
    b = n.title ?? n.name,
    x;
  t[2] === n._meta
    ? (x = t[3])
    : ((x = h.safeParse(
        n._meta?.[`openai/thumbnail`] ?? n._meta?.[`openai/preview`],
      )),
      (t[2] = n._meta),
      (t[3] = x));
  let { data: S } = x,
    w;
  t[4] === n._meta
    ? (w = t[5])
    : ((w = wr.safeParse(n._meta?.[`openai/preview`])),
      (t[4] = n._meta),
      (t[5] = w));
  let { data: T } = w,
    E;
  t[6] !== n._meta || t[7] !== T?.target
    ? ((E =
        T?.target ??
        le.safeParse(n._meta?.[`openai/preview`]).data ??
        le.safeParse(n._meta?.[`openai/target`]).data),
      (t[6] = n._meta),
      (t[7] = T?.target),
      (t[8] = E))
    : (E = t[8]);
  let D = E,
    O;
  t[9] !== p || t[10] !== D || t[11] !== b
    ? ((O = D == null || p == null ? void 0 : () => p(D, b)),
      (t[9] = p),
      (t[10] = D),
      (t[11] = b),
      (t[12] = O))
    : (O = t[12]);
  let k = O,
    A;
  t[13] === k
    ? (A = t[14])
    : ((A = k == null ? { type: `static` } : { type: `preview`, onClick: k }),
      (t[13] = k),
      (t[14] = A));
  let j = A,
    M;
  t[15] !== c || t[16] !== s || t[17] !== k
    ? ((M =
        !s && k != null
          ? (0, Cr.jsx)(y, {
              color: `outlineSurface`,
              radius: `full`,
              size: `composer`,
              disabled: c,
              onClick: k,
              children: (0, Cr.jsx)(C, {
                id: `composer.mcpFormElicitation.preview`,
                defaultMessage: `Preview`,
                description: `Open expanded details for a form option`,
              }),
            })
          : null),
      (t[15] = c),
      (t[16] = s),
      (t[17] = k),
      (t[18] = M))
    : (M = t[18]);
  let N = g ? v?.logoDarkUrl : v?.logoUrl,
    F;
  t[19] !== n.mimeType || t[20] !== N
    ? ((F = (0, Cr.jsx)(Bn, { layout: `icon`, mimeType: n.mimeType, src: N })),
      (t[19] = n.mimeType),
      (t[20] = N),
      (t[21] = F))
    : (F = t[21]);
  let ee = n.mimeType ?? b,
    I;
  t[22] === ee
    ? (I = t[23])
    : ((I = (0, Cr.jsx)(`span`, { className: `truncate`, children: ee })),
      (t[22] = ee),
      (t[23] = I));
  let te;
  t[24] !== I || t[25] !== F
    ? ((te = (0, Cr.jsxs)(Cr.Fragment, { children: [F, I] })),
      (t[24] = I),
      (t[25] = F),
      (t[26] = te))
    : (te = t[26]);
  let L;
  t[27] !== c || t[28] !== m || t[29] !== f || t[30] !== b
    ? ((L =
        c || f == null
          ? void 0
          : (0, Cr.jsx)(ot, {
              className: `top-2 right-2`,
              size: `composer`,
              ariaLabel: m.formatMessage(
                {
                  id: `composer.openAIForm.removeFile`,
                  defaultMessage: `Remove {filename}`,
                  description: `Accessible label for removing a resource from an elicitation form`,
                },
                { filename: b },
              ),
              onRemove: f,
            })),
      (t[27] = c),
      (t[28] = m),
      (t[29] = f),
      (t[30] = b),
      (t[31] = L))
    : (L = t[31]);
  let R = !s && n.selected,
    z;
  t[32] !== s ||
  t[33] !== o ||
  t[34] !== a ||
  t[35] !== d ||
  t[36] !== n.uri ||
  t[37] !== j
    ? ((z = s
        ? j
        : {
            type: o ? `checkbox` : `radio`,
            name: a,
            value: n.uri,
            onChange: d,
          }),
      (t[32] = s),
      (t[33] = o),
      (t[34] = a),
      (t[35] = d),
      (t[36] = n.uri),
      (t[37] = j),
      (t[38] = z))
    : (z = t[38]);
  let B;
  t[39] !== r ||
  t[40] !== v?.logoDarkUrl ||
  t[41] !== v?.logoUrl ||
  t[42] !== g ||
  t[43] !== n.localPath ||
  t[44] !== n.mimeType ||
  t[45] !== n.name ||
  t[46] !== S?.src
    ? ((B =
        n.localPath == null
          ? (0, Cr.jsx)(Bn, {
              layout: S?.src == null ? `card-icon` : `card`,
              mimeType: n.mimeType,
              src: S?.src ?? (g ? v?.logoDarkUrl : v?.logoUrl),
            })
          : (0, Cr.jsx)(pt, {
              hostId: r,
              imageFit: `scale-down`,
              path: n.localPath,
              importKind: mt(n.name),
              fallback: (0, Cr.jsx)(Bn, {
                layout: `card`,
                mimeType: n.mimeType,
                src: void 0,
              }),
            })),
      (t[39] = r),
      (t[40] = v?.logoDarkUrl),
      (t[41] = v?.logoUrl),
      (t[42] = g),
      (t[43] = n.localPath),
      (t[44] = n.mimeType),
      (t[45] = n.name),
      (t[46] = S?.src),
      (t[47] = B))
    : (B = t[47]);
  let V;
  return (
    t[48] !== c ||
    t[49] !== l ||
    t[50] !== i ||
    t[51] !== u ||
    t[52] !== te ||
    t[53] !== L ||
    t[54] !== R ||
    t[55] !== z ||
    t[56] !== B ||
    t[57] !== M ||
    t[58] !== b
      ? ((V = (0, Cr.jsx)(tn, {
          layout: i,
          previewAction: M,
          metadata: te,
          action: L,
          autoFocus: !1,
          disabled: c,
          invalid: l,
          selected: R,
          separatorBefore: u,
          title: b,
          ...z,
          children: B,
        })),
        (t[48] = c),
        (t[49] = l),
        (t[50] = i),
        (t[51] = u),
        (t[52] = te),
        (t[53] = L),
        (t[54] = R),
        (t[55] = z),
        (t[56] = B),
        (t[57] = M),
        (t[58] = b),
        (t[59] = V))
      : (V = t[59]),
    V
  );
}
var Sr, Cr, wr;
function Tr() {
  return (Tr = e(() => {
    ((Sr = K()),
      ge(),
      k(),
      w(),
      Ke(),
      lt(),
      Pt(),
      ct(),
      O(),
      xe(),
      ve(),
      $t(),
      Gn(),
      (Cr = G()),
      (wr = N({ target: le })));
  }))();
}
function Er(e) {
  let t = (0, jr.c)(52),
    {
      field: n,
      disabled: i,
      expanded: a,
      hideDescription: o,
      hostId: s,
      invalid: c,
      name: l,
      options: u,
      required: d,
      onChange: p,
      onPickingChange: m,
      onPickFiles: h,
      onCloseExpanded: g,
      onPreview: _,
    } = e,
    v = i !== void 0 && i,
    y = a !== void 0 && a,
    b = o !== void 0 && o;
  Ie(f);
  let x = P(),
    S = Kt(),
    w = nt(ie),
    T = (0, Pr.useRef)(null),
    E = (0, Pr.useRef)(null),
    D,
    O;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => () => E.current?.abort()), (O = []), (t[0] = D), (t[1] = O))
    : ((D = t[0]), (O = t[1])),
    (0, Pr.useEffect)(D, O));
  let [k, A] = (0, Pr.useState)(!1),
    [j, M] = (0, Pr.useState)(!1),
    [N, F] = (0, Pr.useState)(!1),
    [I, te] = (0, Pr.useState)(null),
    L = n[`x-openai-input`],
    R = L.userOptions?.kind ?? `file`,
    z = zt(R === `file` ? L.userOptions?.accept : void 0),
    B;
  t[2] !== n.title || t[3] !== l
    ? ((B = n.title ?? (0, Mr.default)(l)),
      (t[2] = n.title),
      (t[3] = l),
      (t[4] = B))
    : (B = t[4]);
  let V = B,
    H = n.type === `array`,
    ne = H && L.selection === `implicit`,
    re =
      h == null &&
      !v &&
      !j &&
      L.userOptions != null &&
      s === `local` &&
      window.electronBridge?.getPathForFile != null,
    ae;
  t[5] !== n.minItems || t[6] !== n.type || t[7] !== d
    ? ((ae = 0),
      d && (ae = n.type === `array` ? (n.minItems ?? 0) : 1),
      (t[5] = n.minItems),
      (t[6] = n.type),
      (t[7] = d),
      (t[8] = ae))
    : (ae = t[8]);
  let oe;
  t[9] === L.options
    ? (oe = t[10])
    : ((oe = new Set(L.options.map(Ar))), (t[9] = L.options), (t[10] = oe));
  let se = oe,
    ce;
  t[11] === se
    ? (ce = t[12])
    : ((ce = (e) => !se.has(e.uri)), (t[11] = se), (t[12] = ce));
  let le = u.filter(ce),
    ue;
  t[13] === se
    ? (ue = t[14])
    : ((ue = (e) => se.has(e.uri)), (t[13] = se), (t[14] = ue));
  let de = [...le, ...u.filter(ue)],
    U = (e) => {
      Array.from(T.current?.querySelectorAll(`input`) ?? [])
        .find((t) => t.value === e)
        ?.parentElement?.scrollIntoView({
          block: `nearest`,
          inline: `nearest`,
          behavior: w ? `instant` : `smooth`,
        });
    },
    fe = () => {
      document.activeElement === document.body &&
        T.current?.closest(`form`)?.focus();
    },
    pe;
  t[15] !== H || t[16] !== p || t[17] !== u
    ? ((pe = (e, t) => {
        if (t.aborted || e.length === 0) return;
        let n = new Set(e.map(kr));
        p(
          (0, Nr.default)([...u, ...e.map(Or)], `uri`).map((t) => ({
            ...t,
            selected: H ? t.selected || n.has(t.uri) : t.uri === e[0].uri,
          })),
        );
      }),
      (t[15] = H),
      (t[16] = p),
      (t[17] = u),
      (t[18] = pe))
    : (pe = t[18]);
  let me = pe,
    he = (e) => {
      let t = !1,
        n = () => {
          t ||
            ((t = !0),
            e.signal.removeEventListener(`abort`, n),
            m?.(!1),
            e.signal.aborted || (M(!1), fe()));
        };
      return (
        e.signal.addEventListener(`abort`, n, { once: !0 }),
        M(!0),
        te(null),
        m?.(!0),
        n
      );
    },
    ge = async (e, t) => {
      if (v || j || L.userOptions == null || e.length === 0) return;
      let n = he(t),
        i = Error(`File type is not accepted`);
      await Promise.all(
        e.map(async (e) => {
          let { appServerPath: t, fsPath: n, label: a } = e,
            o = await r.workspaceFiles.getMetadata?.({ hostId: s, path: n });
          if (o?.kind !== R)
            throw Error(`Selection does not match the requested kind`);
          if (o.kind === `file` && !Ot(n, z)) throw i;
          return {
            uri: tt(t ?? n),
            localPath: n,
            name: $e(n),
            title: a,
            selected: !0,
          };
        }),
      )
        .then((e) => me(e, t.signal))
        .catch((e) => {
          t.signal.aborted || te(e === i ? `type` : `selection`);
        })
        .finally(n);
    },
    _e;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, Z.jsx)(C, {
        id: `composer.openAIForm.uploadTile`,
        defaultMessage: `Upload`,
        description: `Label below the upload tile in a file picker carousel`,
      })),
      (t[19] = _e))
    : (_e = t[19]);
  let ve = _e;
  if (R === `directory`) {
    let e;
    (t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `composer.openAIForm.addFolder`,
          defaultMessage: `Choose folder`,
          description: `Button to add a user-selected directory to an elicitation form`,
        })),
        (t[20] = e))
      : (e = t[20]),
      (ve = e));
  } else if (u.length === 0) {
    let e;
    (t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(C, {
          id: `composer.openAIForm.addFiles`,
          defaultMessage: `Upload files`,
          description: `Button to add user-selected files to an elicitation form`,
        })),
        (t[21] = e))
      : (e = t[21]),
      (ve = e));
  }
  let ye =
      L.userOptions == null
        ? null
        : (0, Z.jsx)(tn, {
            autoFocus: !1,
            highlighted: k,
            layout: u.length === 0 ? `standalone` : `carousel`,
            disabled: v || j,
            invalid: !1,
            selected: !1,
            title: ve,
            type: `button`,
            onClick: () => {
              E.current?.abort();
              let e = new AbortController();
              if (((E.current = e), h != null)) {
                let t = he(e);
                h(e.signal)
                  .then((t) => me(t, e.signal))
                  .catch(() => {
                    e.signal.aborted || te(`selection`);
                  })
                  .finally(t);
                return;
              }
              if (s !== `local`) {
                F(!0);
                return;
              }
              S({
                accept: R === `file` ? L.userOptions?.accept : void 0,
                kind: R,
                allowMultiple: H,
              })
                .then((t) => {
                  if (!e.signal.aborted) return ge(t, e);
                })
                .catch(() => {
                  e.signal.aborted || te(`selection`);
                })
                .finally(() => {
                  e.signal.aborted || fe();
                });
            },
            children:
              R === `directory`
                ? (0, Z.jsx)(ee, { className: `text-tertiary` })
                : (0, Z.jsx)(Ve, { className: `text-tertiary` }),
          }),
    W = (e, t, n) =>
      (0, Z.jsx)(
        xr,
        {
          option: e,
          hostId: s,
          layout: n,
          name: n === `grid` ? `${l}-expanded` : l,
          multiple: H,
          implicit: ne,
          disabled: v || j,
          invalid: c || I != null,
          separatorBefore: n === `carousel` && t === 0 && ye != null,
          onChange: () => {
            (p(
              u.map((t) => ({
                ...t,
                selected: t.uri === e.uri ? !H || !t.selected : H && t.selected,
              })),
            ),
              n === `carousel` && U(e.uri));
          },
          onRemove:
            !ne ||
            (L.userOptions == null && u.length <= 1) ||
            (se.has(e.uri) && u.length <= ae)
              ? void 0
              : () => p(u.filter((t) => t.uri !== e.uri)),
          onPreview:
            _ == null
              ? void 0
              : (e, t) => {
                  (g?.(), _(e, t));
                },
        },
        e.uri,
      ),
    be;
  t[22] === re
    ? (be = t[23])
    : ((be = (e) => {
        ht(e.dataTransfer) &&
          (e.preventDefault(),
          e.stopPropagation(),
          e.type === `dragenter`
            ? A(re)
            : (e.dataTransfer.dropEffect = re ? `copy` : `none`));
      }),
      (t[22] = re),
      (t[23] = be));
  let xe = be,
    Se;
  t[24] !== n.description || t[25] !== b
    ? ((Se =
        b || n.description == null
          ? null
          : (0, Z.jsx)(`div`, {
              className: `text-size-chat-sm text-codex-description`,
              children: n.description,
            })),
      (t[24] = n.description),
      (t[25] = b),
      (t[26] = Se))
    : (Se = t[26]);
  let Ce = Se,
    we;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = (e) => {
        (e.stopPropagation(),
          (!(e.relatedTarget instanceof Node) ||
            !e.currentTarget.contains(e.relatedTarget)) &&
            A(!1));
      }),
      (t[27] = we))
    : (we = t[27]);
  let Te = (e) => {
      if (
        !ht(e.dataTransfer) ||
        (e.preventDefault(), e.stopPropagation(), A(!1), !re)
      )
        return;
      let t = Vt(
        Array.from(e.dataTransfer.files),
        window.electronBridge?.getPathForFile,
        e.dataTransfer,
      );
      if (t.length === 0 || (!H && t.length > 1)) {
        te(`selection`);
        return;
      }
      E.current?.abort();
      let n = new AbortController();
      ((E.current = n), ge(t, n));
    },
    G =
      u.length === 0 && ye != null
        ? (0, Z.jsxs)(`div`, {
            className: `flex flex-col gap-2 px-4`,
            role: `group`,
            "aria-label": V,
            children: [Ce, ye],
          })
        : (0, Z.jsxs)(rn, {
            ariaInvalid: c || I != null,
            ariaLabel: V,
            backLabel: x.formatMessage({
              id: `composer.openAIForm.previousFiles`,
              defaultMessage: `Show previous files`,
              description: `Accessible label for scrolling a form file picker backward`,
            }),
            forwardLabel: x.formatMessage({
              id: `composer.openAIForm.moreFiles`,
              defaultMessage: `Show more files`,
              description: `Accessible label for scrolling a form file picker forward`,
            }),
            header: Ce,
            role: H ? `group` : `radiogroup`,
            shouldUseReducedMotion: w,
            children: [ye, de.map((e, t) => W(e, t, `carousel`))],
          }),
    Ee =
      y && g != null
        ? (0, Z.jsx)(Fr, {
            title: n.title,
            accessibilityLabel: V,
            multiple: H,
            options: de,
            renderOption: (e, t) => W(e, t, `grid`),
            onClose: g,
            onOptionActivate: U,
            onRestoreFocus: () => {
              (
                T.current?.querySelector(
                  `input:not(:disabled), button:not(:disabled)`,
                ) ??
                T.current
                  ?.closest(`form`)
                  ?.querySelector(`button[type="submit"]`)
              )?.focus();
            },
          })
        : null,
    De;
  t[28] !== z ||
  t[29] !== ge ||
  t[30] !== s ||
  t[31] !== R ||
  t[32] !== H ||
  t[33] !== N ||
  t[34] !== fe ||
  t[35] !== F
    ? ((De = N
        ? (0, Z.jsx)(Rt, {
            acceptedFileExtensions: z,
            hostId: s,
            kind: R,
            multiple: H,
            onClose: () => F(!1),
            onRestoreFocus: fe,
            onSelect: (e) => {
              let t = E.current;
              t != null && !t.signal.aborted && ge(e.map(Dr), t);
            },
          })
        : null),
      (t[28] = z),
      (t[29] = ge),
      (t[30] = s),
      (t[31] = R),
      (t[32] = H),
      (t[33] = N),
      (t[34] = fe),
      (t[35] = F),
      (t[36] = De))
    : (De = t[36]);
  let Oe;
  t[37] === I
    ? (Oe = t[38])
    : ((Oe = I
        ? (0, Z.jsx)(`div`, {
            className: `px-4 text-size-chat-sm text-danger`,
            role: `alert`,
            children:
              I === `selection`
                ? (0, Z.jsx)(C, {
                    id: `composer.openAIForm.fileSelectionFailed`,
                    defaultMessage: `These files or folders could not be added`,
                    description: `Error when selected files or folders cannot be accessed or do not match the form's requested kind or number of items`,
                  })
                : (0, Z.jsx)(C, {
                    id: `composer.openAIForm.fileTypeRejected`,
                    defaultMessage: `Choose a file of an allowed type`,
                    description: `Error for a file whose type does not match the file types accepted by the picker`,
                  }),
          })
        : null),
      (t[37] = I),
      (t[38] = Oe));
  let ke;
  t[39] !== n || t[40] !== c
    ? ((ke = c
        ? (0, Z.jsx)(`div`, {
            className: `px-4 text-size-chat-sm text-danger`,
            children: (0, Z.jsx)(Qn, { schema: n }),
          })
        : null),
      (t[39] = n),
      (t[40] = c),
      (t[41] = ke))
    : (ke = t[41]);
  let Ae;
  return (
    t[42] !== T ||
    t[43] !== xe ||
    t[44] !== we ||
    t[45] !== Te ||
    t[46] !== G ||
    t[47] !== Ee ||
    t[48] !== De ||
    t[49] !== Oe ||
    t[50] !== ke
      ? ((Ae = (0, Z.jsxs)(`div`, {
          ref: T,
          className: `flex w-full min-w-0 flex-col gap-2`,
          "data-mcp-form-file-drop": !0,
          onDragEnter: xe,
          onDragOver: xe,
          onDragLeave: we,
          onDrop: Te,
          children: [G, Ee, De, Oe, ke],
        })),
        (t[42] = T),
        (t[43] = xe),
        (t[44] = we),
        (t[45] = Te),
        (t[46] = G),
        (t[47] = Ee),
        (t[48] = De),
        (t[49] = Oe),
        (t[50] = ke),
        (t[51] = Ae))
      : (Ae = t[51]),
    Ae
  );
}
function Dr(e) {
  return { path: e, fsPath: e, label: $e(e) };
}
function Or(e) {
  return { ...e, selected: !0 };
}
function kr(e) {
  return e.uri;
}
function Ar(e) {
  return e.uri;
}
var jr, Mr, Nr, Pr, Z, Fr;
function Ir() {
  return (Ir = e(() => {
    ((jr = K()),
      (Mr = t(ut(), 1)),
      (Nr = t(Me(), 1)),
      Ee(),
      Ye(),
      (Pr = W()),
      w(),
      bt(),
      Ut(),
      At(),
      Xe(),
      Qe(),
      Se(),
      g(),
      B(),
      Pe(),
      Ne(),
      Gt(),
      l(),
      tr(),
      $t(),
      nn(),
      Tr(),
      (Z = G()),
      a(),
      (Fr = I(
        async () =>
          (
            await j(
              async () => {
                let { FileOptionsDialog: e } = await import(
                  `./file-options-dialog-e041bacbf888.js`
                );
                return { FileOptionsDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5]),
              import.meta.url,
            )
          ).FileOptionsDialog,
      )));
  }))();
}
function Lr(e) {
  let t = (0, Rr.c)(55),
    {
      autoFocus: n,
      field: r,
      hideLabel: i,
      hostId: a,
      invalid: o,
      name: s,
      value: c,
      onChange: l,
      onPickFile: u,
    } = e,
    d = i !== void 0 && i,
    f = P(),
    m = Kt(),
    h = nt(ie),
    [g, v] = (0, Br.useState)(!1),
    [y, b] = (0, Br.useState)(!1),
    x = y ? `aspect-[4/5]` : `aspect-video`,
    S;
  t[0] !== r.title || t[1] !== s
    ? ((S = r.title ?? (0, zr.default)(s)),
      (t[0] = r.title),
      (t[1] = s),
      (t[2] = S))
    : (S = t[2]);
  let w = S,
    T =
      r.file != null && _e(r, c) && !r.items.some((e) => e.id === c) ? c : null,
    E;
  t[3] === f
    ? (E = t[4])
    : ((E = f.formatMessage({
        id: `composer.imagePicker.previous`,
        defaultMessage: `Show previous templates`,
        description: `Accessible label for scrolling an image picker backward`,
      })),
      (t[3] = f),
      (t[4] = E));
  let D;
  t[5] === f
    ? (D = t[6])
    : ((D = f.formatMessage({
        id: `composer.imagePicker.next`,
        defaultMessage: `Show more templates`,
        description: `Accessible label for scrolling an image picker forward`,
      })),
      (t[5] = f),
      (t[6] = D));
  let O;
  t[7] !== r.title || t[8] !== d
    ? ((O =
        d || r.title == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `text-sm font-medium`,
              children: r.title,
            })),
      (t[7] = r.title),
      (t[8] = d),
      (t[9] = O))
    : (O = t[9]);
  let k;
  t[10] !== r.file ||
  t[11] !== r.title ||
  t[12] !== a ||
  t[13] !== o ||
  t[14] !== l ||
  t[15] !== u ||
  t[16] !== m ||
  t[17] !== x ||
  t[18] !== T
    ? ((k =
        r.file == null
          ? null
          : (0, Q.jsx)(Q.Fragment, {
              children: (0, Q.jsxs)(`button`, {
                className: `group -m-1 flex w-fit shrink-0 cursor-interaction snap-start flex-col gap-1.5 rounded-2xl p-1 text-start select-none`,
                type: `button`,
                onClick: () => {
                  if (u != null) {
                    u().then((e) => {
                      e != null && l(e);
                    });
                    return;
                  }
                  if (a !== `local`) {
                    v(!0);
                    return;
                  }
                  m({
                    accept: r.file?.accept,
                    allowMultiple: !1,
                    pickerTitle: r.file?.title ?? r.title,
                  }).then((e) => {
                    let [t] = e;
                    t != null && l(tt(t.fsPath));
                  });
                },
                children: [
                  (0, Q.jsx)(`div`, {
                    className: p(
                      `flex h-34 items-center justify-center overflow-hidden rounded-xl border bg-surface shadow-sm ring-4 group-focus-within:ring-border-strong`,
                      x,
                      T == null
                        ? `border-default ring-transparent group-hover:ring-border-subtle`
                        : `border-strong ring-border-strong`,
                      o &&
                        T == null &&
                        `border-text-danger ring-text-danger/20`,
                    ),
                    children:
                      T == null
                        ? (0, Q.jsx)(_, {
                            className: `text-secondary`,
                            asset: ae,
                            "aria-hidden": !0,
                          })
                        : (0, Q.jsxs)(`div`, {
                            className: `flex max-w-full flex-col items-center gap-2 px-4 text-secondary`,
                            children: [
                              (0, Q.jsx)(_, { asset: U, "aria-hidden": !0 }),
                              (0, Q.jsx)(`span`, {
                                className: `max-w-full truncate text-sm`,
                                children: $e(
                                  decodeURIComponent(new URL(T).pathname),
                                ),
                              }),
                            ],
                          }),
                  }),
                  (0, Q.jsx)(`div`, {
                    className: `w-0 min-w-full truncate ps-0.5 pe-2 pb-1 text-sm leading-5 font-normal tracking-normal text-secondary`,
                    children:
                      r.file.title ??
                      (0, Q.jsx)(C, {
                        id: `composer.imagePicker.chooseFile`,
                        defaultMessage: `Choose a file`,
                        description: `Label for choosing a local file instead of a predefined image-picker option`,
                      }),
                  }),
                ],
              }),
            })),
      (t[10] = r.file),
      (t[11] = r.title),
      (t[12] = a),
      (t[13] = o),
      (t[14] = l),
      (t[15] = u),
      (t[16] = m),
      (t[17] = x),
      (t[18] = T),
      (t[19] = k))
    : (k = t[19]);
  let A;
  if (
    t[20] !== n ||
    t[21] !== r.items ||
    t[22] !== o ||
    t[23] !== y ||
    t[24] !== s ||
    t[25] !== l ||
    t[26] !== c
  ) {
    let e;
    (t[28] !== n ||
    t[29] !== o ||
    t[30] !== y ||
    t[31] !== s ||
    t[32] !== l ||
    t[33] !== c
      ? ((e = (e, t) =>
          (0, Q.jsx)(
            tn,
            {
              autoFocus: n && t === 0,
              invalid: o,
              isPortrait: y,
              name: s,
              selected: c === e.id,
              title: e.title,
              type: `radio`,
              value: e.id,
              onChange: () => l(e.id),
              children: (0, Q.jsx)(`img`, {
                alt: ``,
                className: `block h-full w-full object-scale-down`,
                decoding: `async`,
                draggable: !1,
                loading: `lazy`,
                onLoad:
                  t === 0
                    ? (e) => {
                        b(
                          e.currentTarget.naturalHeight >
                            e.currentTarget.naturalWidth,
                        );
                      }
                    : void 0,
                src: e.image,
              }),
            },
            e.id,
          )),
        (t[28] = n),
        (t[29] = o),
        (t[30] = y),
        (t[31] = s),
        (t[32] = l),
        (t[33] = c),
        (t[34] = e))
      : (e = t[34]),
      (A = r.items.map(e)),
      (t[20] = n),
      (t[21] = r.items),
      (t[22] = o),
      (t[23] = y),
      (t[24] = s),
      (t[25] = l),
      (t[26] = c),
      (t[27] = A));
  } else A = t[27];
  let j;
  t[35] !== o ||
  t[36] !== h ||
  t[37] !== E ||
  t[38] !== D ||
  t[39] !== O ||
  t[40] !== k ||
  t[41] !== A ||
  t[42] !== w
    ? ((j = (0, Q.jsxs)(rn, {
        ariaInvalid: o,
        ariaLabel: w,
        backLabel: E,
        forwardLabel: D,
        header: O,
        role: `radiogroup`,
        shouldUseReducedMotion: h,
        children: [k, A],
      })),
      (t[35] = o),
      (t[36] = h),
      (t[37] = E),
      (t[38] = D),
      (t[39] = O),
      (t[40] = k),
      (t[41] = A),
      (t[42] = w),
      (t[43] = j))
    : (j = t[43]);
  let M;
  t[44] !== a || t[45] !== g || t[46] !== l
    ? ((M = g
        ? (0, Q.jsx)(Rt, {
            hostId: a,
            multiple: !1,
            onClose: () => v(!1),
            onSelect: (e) => {
              let t = e[0];
              t != null && l(tt(t));
            },
          })
        : null),
      (t[44] = a),
      (t[45] = g),
      (t[46] = l),
      (t[47] = M))
    : (M = t[47]);
  let N;
  t[48] !== r || t[49] !== o
    ? ((N = o
        ? (0, Q.jsx)(`div`, {
            className: `px-4 text-size-chat-sm text-danger`,
            children: (0, Q.jsx)(Qn, { schema: r }),
          })
        : null),
      (t[48] = r),
      (t[49] = o),
      (t[50] = N))
    : (N = t[50]);
  let F;
  return (
    t[51] !== N || t[52] !== j || t[53] !== M
      ? ((F = (0, Q.jsxs)(`div`, {
          className: `flex w-full min-w-0 flex-col gap-2`,
          children: [j, M, N],
        })),
        (t[51] = N),
        (t[52] = j),
        (t[53] = M),
        (t[54] = F))
      : (F = t[54]),
    F
  );
}
var Rr, zr, Br, Q;
function Vr() {
  return (Vr = e(() => {
    ((Rr = K()),
      A(),
      ce(),
      V(),
      (zr = t(ut(), 1)),
      Ee(),
      (Br = W()),
      w(),
      Ut(),
      At(),
      M(),
      B(),
      Ne(),
      l(),
      tr(),
      $t(),
      nn(),
      He(),
      (Q = G()));
  }))();
}
function Hr(e) {
  let t = (0, Wr.c)(87),
    {
      autoFocus: n,
      disabled: r,
      interactionDisabled: i,
      field: a,
      fieldCount: o,
      draft: s,
      expanded: c,
      hostId: l,
      invalid: u,
      showHeader: d,
      onCloseExpanded: f,
      onDraftChange: m,
      onValueChange: h,
      onPickLegacyFile: g,
      onPickingChange: _,
      onPickFiles: v,
      onPreview: y,
    } = e,
    b,
    x,
    S,
    C;
  if (
    t[0] !== n ||
    t[1] !== r ||
    t[2] !== s ||
    t[3] !== c ||
    t[4] !== a ||
    t[5] !== o ||
    t[6] !== l ||
    t[7] !== i ||
    t[8] !== u ||
    t[9] !== f ||
    t[10] !== m ||
    t[11] !== v ||
    t[12] !== g ||
    t[13] !== _ ||
    t[14] !== y ||
    t[15] !== h ||
    t[16] !== d
  ) {
    let e = a != null && (qe(a.schema) || je(a.schema)),
      w;
    t[21] === a
      ? (w = t[22])
      : ((w = a != null && rt(a.schema)), (t[21] = a), (t[22] = w));
    let T = w,
      E =
        T || a?.schema.type === `boolean` || (a?.schema.type === `array` && !e);
    if (((b = null), a != null)) {
      let { name: e, schema: p, required: x } = a;
      if (qe(p)) {
        let n = s.fileOptions[e],
          i;
        t[23] !== e || t[24] !== m
          ? ((i = (t) =>
              m(
                (n) => ({ ...n, fileOptions: { ...n.fileOptions, [e]: t } }),
                e,
              )),
            (t[23] = e),
            (t[24] = m),
            (t[25] = i))
          : (i = t[25]);
        let a;
        t[26] !== e || t[27] !== v
          ? ((a = v == null ? void 0 : (t) => v(e, t)),
            (t[26] = e),
            (t[27] = v),
            (t[28] = a))
          : (a = t[28]);
        let o;
        (t[29] !== r ||
        t[30] !== c ||
        t[31] !== e ||
        t[32] !== l ||
        t[33] !== u ||
        t[34] !== f ||
        t[35] !== _ ||
        t[36] !== y ||
        t[37] !== x ||
        t[38] !== p ||
        t[39] !== d ||
        t[40] !== n ||
        t[41] !== i ||
        t[42] !== a
          ? ((o = (0, Gr.jsx)(Er, {
              field: p,
              disabled: r,
              expanded: c,
              hideDescription: d,
              onCloseExpanded: f,
              hostId: l,
              invalid: u,
              name: e,
              options: n,
              required: x,
              onPreview: y,
              onChange: i,
              onPickingChange: _,
              onPickFiles: a,
            })),
            (t[29] = r),
            (t[30] = c),
            (t[31] = e),
            (t[32] = l),
            (t[33] = u),
            (t[34] = f),
            (t[35] = _),
            (t[36] = y),
            (t[37] = x),
            (t[38] = p),
            (t[39] = d),
            (t[40] = n),
            (t[41] = i),
            (t[42] = a),
            (t[43] = o))
          : (o = t[43]),
          (b = o));
      } else if (je(p)) {
        let r = s.values[e],
          i;
        t[44] !== e || t[45] !== h
          ? ((i = (t) => h(e, t)), (t[44] = e), (t[45] = h), (t[46] = i))
          : (i = t[46]);
        let a;
        t[47] !== e || t[48] !== g
          ? ((a = g == null ? void 0 : () => g(e)),
            (t[47] = e),
            (t[48] = g),
            (t[49] = a))
          : (a = t[49]);
        let o;
        (t[50] !== n ||
        t[51] !== e ||
        t[52] !== l ||
        t[53] !== u ||
        t[54] !== p ||
        t[55] !== d ||
        t[56] !== r ||
        t[57] !== i ||
        t[58] !== a
          ? ((o = (0, Gr.jsx)(Lr, {
              autoFocus: n,
              field: p,
              hideLabel: d,
              hostId: l,
              invalid: u,
              name: e,
              value: r,
              onChange: i,
              onPickFile: a,
            })),
            (t[50] = n),
            (t[51] = e),
            (t[52] = l),
            (t[53] = u),
            (t[54] = p),
            (t[55] = d),
            (t[56] = r),
            (t[57] = i),
            (t[58] = a),
            (t[59] = o))
          : (o = t[59]),
          (b = o));
      } else {
        let r = n && !T,
          a = s.fieldIndex < o - 1,
          c;
        t[60] !== e || t[61] !== x || t[62] !== p
          ? ((c = { name: e, required: x, schema: p }),
            (t[60] = e),
            (t[61] = x),
            (t[62] = p),
            (t[63] = c))
          : (c = t[63]);
        let l = s.customDrafts[e],
          f;
        t[64] !== e || t[65] !== m
          ? ((f = (t) =>
              m(
                (n) => ({ ...n, customDrafts: { ...n.customDrafts, [e]: t } }),
                e,
              )),
            (t[64] = e),
            (t[65] = m),
            (t[66] = f))
          : (f = t[66]);
        let g = s.values[e],
          _;
        t[67] !== e || t[68] !== h
          ? ((_ = (t, n) => h(e, t, n)), (t[67] = e), (t[68] = h), (t[69] = _))
          : (_ = t[69]);
        let v;
        (t[70] !== i ||
        t[71] !== u ||
        t[72] !== d ||
        t[73] !== g ||
        t[74] !== _ ||
        t[75] !== r ||
        t[76] !== a ||
        t[77] !== c ||
        t[78] !== l ||
        t[79] !== f
          ? ((v = (0, Gr.jsx)(mr, {
              disabled: i,
              autoFocus: r,
              hasNextField: a,
              field: c,
              customDraft: l,
              onCustomDraftChange: f,
              hideLabel: d,
              hideDescription: d,
              invalid: u,
              value: g,
              onChange: _,
            })),
            (t[70] = i),
            (t[71] = u),
            (t[72] = d),
            (t[73] = g),
            (t[74] = _),
            (t[75] = r),
            (t[76] = a),
            (t[77] = c),
            (t[78] = l),
            (t[79] = f),
            (t[80] = v))
          : (v = t[80]),
          (b = v));
      }
    }
    ((x = n && (e || T) ? Ur : void 0),
      (S = -1),
      (C = p(
        `flex max-h-96 min-h-0 min-w-0 flex-col gap-3 pb-4 overflow-y-auto overscroll-contain outline-none`,
        E ? `px-3` : [!e && `px-2`, d || o > 1 ? e && `pt-1` : `pt-3`],
      )),
      (t[0] = n),
      (t[1] = r),
      (t[2] = s),
      (t[3] = c),
      (t[4] = a),
      (t[5] = o),
      (t[6] = l),
      (t[7] = i),
      (t[8] = u),
      (t[9] = f),
      (t[10] = m),
      (t[11] = v),
      (t[12] = g),
      (t[13] = _),
      (t[14] = y),
      (t[15] = h),
      (t[16] = d),
      (t[17] = b),
      (t[18] = x),
      (t[19] = S),
      (t[20] = C));
  } else ((b = t[17]), (x = t[18]), (S = t[19]), (C = t[20]));
  let w;
  return (
    t[81] !== b || t[82] !== i || t[83] !== x || t[84] !== S || t[85] !== C
      ? ((w = (0, Gr.jsx)(`fieldset`, {
          ref: x,
          tabIndex: S,
          className: C,
          disabled: i,
          children: b,
        })),
        (t[81] = b),
        (t[82] = i),
        (t[83] = x),
        (t[84] = S),
        (t[85] = C),
        (t[86] = w))
      : (w = t[86]),
    w
  );
}
function Ur(e) {
  e != null && !e.contains(document.activeElement) && e.focus();
}
var Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    ((Wr = K()), V(), br(), Ir(), Fe(), He(), Vr(), (Gr = G()));
  }))();
}
function qr(e) {
  let t = (0, Jr.c)(35),
    {
      disabled: n,
      isSubmitting: r,
      elicitation: i,
      fieldTitle: a,
      fieldDescription: o,
      fieldIndex: s,
      fieldCount: l,
      showHeader: u,
      onChangeField: d,
      onCancel: f,
    } = e,
    m = r !== void 0 && r,
    h = P();
  if (!u && l <= 1) return null;
  let g = u && (a || o) ? `pb-3` : `pb-4`,
    v;
  t[0] === g
    ? (v = t[1])
    : ((v = p(`flex shrink-0 flex-col gap-1 ps-5 pe-4 pt-4`, g)),
      (t[0] = g),
      (t[1] = v));
  let b;
  t[2] !== i || t[3] !== u
    ? ((b =
        u &&
        (0, $.jsx)(`span`, {
          className: `min-w-0 text-base leading-5 font-medium break-words whitespace-pre-wrap text-default`,
          children: i.message,
        })),
      (t[2] = i),
      (t[3] = u),
      (t[4] = b))
    : (b = t[4]);
  let x;
  t[5] !== n || t[6] !== l || t[7] !== s || t[8] !== h || t[9] !== d
    ? ((x =
        l > 1
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(y, {
                  "aria-label": h.formatMessage({
                    id: `requestInputPanel.previousQuestion`,
                    defaultMessage: `Previous question`,
                    description: `Action to return to the previous field of an MCP form without losing entered answers`,
                  }),
                  color: `ghostSecondary`,
                  disabled: n || s === 0,
                  size: `compact`,
                  uniform: !0,
                  onClick: () => d(s - 1),
                  children: (0, $.jsx)(_, { asset: ze }),
                }),
                (0, $.jsx)(`span`, {
                  className: `@max-md/request-card:sr-only`,
                  role: `status`,
                  children: (0, $.jsx)(C, {
                    id: `composer.mcpFormElicitation.progress`,
                    defaultMessage: `{current} of {total}`,
                    description: `Progress through the fields of an MCP form, showing the current field number and total number of fields`,
                    values: { current: s + 1, total: l },
                  }),
                }),
                (0, $.jsx)(y, {
                  "aria-label": h.formatMessage({
                    id: `requestInputPanel.nextQuestion`,
                    defaultMessage: `Next question`,
                    description: `Action to browse to the next question without submitting an answer`,
                  }),
                  color: `ghostSecondary`,
                  disabled: n || s >= l - 1,
                  size: `compact`,
                  uniform: !0,
                  onClick: () => d(s + 1),
                  children: (0, $.jsx)(_, { asset: he }),
                }),
              ],
            })
          : null),
      (t[5] = n),
      (t[6] = l),
      (t[7] = s),
      (t[8] = h),
      (t[9] = d),
      (t[10] = x))
    : (x = t[10]);
  let S;
  t[11] === h
    ? (S = t[12])
    : ((S = h.formatMessage({
        id: `composer.mcpFormElicitation.cancel.ariaLabel`,
        defaultMessage: `Cancel`,
        description: `Accessible label for canceling an MCP form elicitation`,
      })),
      (t[11] = h),
      (t[12] = S));
  let w;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, $.jsx)(_, { "aria-hidden": !1, asset: c })), (t[13] = w))
    : (w = t[13]);
  let T;
  t[14] !== m || t[15] !== f || t[16] !== S
    ? ((T = (0, $.jsx)(y, {
        "aria-label": S,
        color: `ghostSecondary`,
        size: `compact`,
        uniform: !0,
        disabled: m,
        onClick: f,
        children: w,
      })),
      (t[14] = m),
      (t[15] = f),
      (t[16] = S),
      (t[17] = T))
    : (T = t[17]);
  let E;
  t[18] !== x || t[19] !== T
    ? ((E = (0, $.jsxs)(`div`, {
        className: `ms-auto flex h-5 shrink-0 items-center gap-1 text-xs leading-5 text-codex-description select-none`,
        children: [x, T],
      })),
      (t[18] = x),
      (t[19] = T),
      (t[20] = E))
    : (E = t[20]);
  let D;
  t[21] !== b || t[22] !== E
    ? ((D = (0, $.jsxs)(`div`, {
        className: `flex items-start justify-between gap-3`,
        children: [b, E],
      })),
      (t[21] = b),
      (t[22] = E),
      (t[23] = D))
    : (D = t[23]);
  let O;
  t[24] !== a || t[25] !== u
    ? ((O =
        u &&
        a &&
        (0, $.jsx)(`div`, {
          className: `text-base leading-5 font-medium break-words whitespace-pre-wrap text-secondary`,
          children: a,
        })),
      (t[24] = a),
      (t[25] = u),
      (t[26] = O))
    : (O = t[26]);
  let k;
  t[27] !== o || t[28] !== u
    ? ((k =
        u &&
        o &&
        (0, $.jsx)(`div`, {
          className: `text-xs leading-4 font-normal break-words whitespace-pre-wrap text-tertiary`,
          children: o,
        })),
      (t[27] = o),
      (t[28] = u),
      (t[29] = k))
    : (k = t[29]);
  let A;
  return (
    t[30] !== D || t[31] !== O || t[32] !== k || t[33] !== v
      ? ((A = (0, $.jsxs)(`div`, { className: v, children: [D, O, k] })),
        (t[30] = D),
        (t[31] = O),
        (t[32] = k),
        (t[33] = v),
        (t[34] = A))
      : (A = t[34]),
    A
  );
}
var Jr, $;
function Yr() {
  return (Yr = e(() => {
    ((Jr = K()), Le(), Ze(), u(), V(), w(), O(), M(), ($ = G()));
  }))();
}
function Xr(e) {
  let t = (0, ti.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = e.standalone
          ? (0, ri.jsx)(Zr, { ...e })
          : (0, ri.jsx)($r, { ...e })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Zr(e) {
  let t = (0, ti.c)(23),
    {
      autoResolution: r,
      confirmationPresentation: i,
      conversationId: a,
      elicitation: o,
      hostId: s,
      requestId: c,
      turnId: l,
      onUserInteraction: u,
      onStandaloneResponseChange: d,
      onReply: p,
      onPickLegacyFile: m,
      onPickFiles: h,
      validateContent: g,
      disabled: _,
      isSubmitting: v,
      onPreview: y,
    } = e,
    b = _ !== void 0 && _,
    x = v !== void 0 && v,
    S = Ie(f),
    C = Yt(),
    w = o.kind === `formElicitation`,
    T;
  t[0] === o ? (T = t[1]) : ((T = Tn(o)), (t[0] = o), (t[1] = T));
  let E = T,
    D = E?.field ?? null,
    O = ke(o.schema),
    k = O[0],
    A = O.length === 1 && k != null && je(k.schema) ? k.schema : null,
    j = A != null,
    M;
  t[2] !== o.message || t[3] !== j
    ? ((M = !j && o.message.trim().length > 0),
      (t[2] = o.message),
      (t[3] = j),
      (t[4] = M))
    : (M = t[4]);
  let N = M,
    P = yt(s, a, c),
    F = nt(St).get(P),
    ee;
  t[5] === o ? (ee = t[6]) : ((ee = () => On(o)), (t[5] = o), (t[6] = ee));
  let [I, te] = (0, ni.useState)(ee),
    R =
      F?.requestId === c && `kind` in F.draft && F.draft.kind === o.kind
        ? F.draft
        : On(o),
    z = p == null ? R : I,
    { values: B, fieldIndex: V } = z,
    H = O[V],
    ne = H?.schema.type === `string` && rt(H.schema) ? me(H.schema) : null,
    re = H == null ? void 0 : B[H.name],
    ie = V >= O.length - 1,
    [ae, oe] = (0, ni.useState)(null),
    [se, ce] = (0, ni.useState)(0),
    [le, ue] = (0, ni.useState)(!1),
    de = (0, ni.useRef)(!1),
    U = b || x || le || se > 0,
    he;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = []), (t[7] = he))
    : (he = t[7]);
  let [ge, ve] = (0, ni.useState)(he),
    ye = (0, ni.useRef)(null),
    W;
  (t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = () => () => {
        ye.current != null && (clearTimeout(ye.current), (ye.current = null));
      }),
      (t[8] = W))
    : (W = t[8]),
    (0, ni.useEffect)(W, [P, U]));
  let be = () => {
    ye.current != null && (clearTimeout(ye.current), (ye.current = null));
  };
  (0, ni.useEffect)(() => {
    A != null &&
      p == null &&
      ft(S, { hostId: s, requestId: c }, A.items.length, {
        threadId: a,
        turnId: l,
      });
  }, [a, s, p, c, S, A, l]);
  let xe = (e, t) => {
      if (p != null) te(e);
      else {
        let t = S.get(St).get(P),
          n =
            t != null && `kind` in t.draft && t.draft.kind === o.kind
              ? t.draft
              : On(o);
        dt(S, P, { conversationId: a, draft: e(n), requestId: c });
      }
      t != null && ve((e) => e.filter((e) => e !== t));
    },
    Se = (e, t, n) => {
      let r = n !== void 0 && n;
      U ||
        (be(),
        xe((n) => ({ ...n, values: { ...n.values, [e]: t } }), e),
        r &&
          !ie &&
          (ye.current = setTimeout(() => {
            ((ye.current = null),
              xe((t) =>
                t.fieldIndex === V && !kn(o, t, g).invalidFieldNames.includes(e)
                  ? { ...t, fieldIndex: V + 1 }
                  : t,
              ));
          }, 180)));
    },
    Ce = (e, t) => {
      if ((be(), x || de.current)) return Promise.resolve(!1);
      if (
        (w || n(S, Oe, { feature: `form_elicitation`, action: e }), p != null)
      )
        return p(e, t);
      let r = () =>
        L(S, s).replyWithMcpServerElicitationResponse(
          a,
          c,
          pe(e, null, t ?? {}),
        );
      return d == null
        ? r()
        : ((de.current = !0),
          ue(!0),
          d(`submitting`),
          Promise.resolve()
            .then(r)
            .then(
              () => (
                d(
                  {
                    accept: `accepted`,
                    decline: `declined`,
                    cancel: `canceled`,
                  }[e],
                ),
                !0
              ),
              () => (d(`failed`), !1),
            )
            .finally(() => {
              ((de.current = !1), ue(!1));
            }));
    },
    we = () => {
      if ((be(), U)) return;
      let e = kn(o, D == null ? z : { ...z, values: { [D]: !0 } }, g);
      if (!ie) {
        let t = e.invalidFieldNames.filter((e) => e === H?.name);
        (ve(t),
          t.length === 0 &&
            (oe(null), xe((e) => ({ ...e, fieldIndex: V + 1 }))));
        return;
      }
      if ((ve(e.invalidFieldNames), e.content == null)) {
        let t = O.findIndex((t) => e.invalidFieldNames.includes(t.name));
        t >= 0 && xe((e) => ({ ...e, fieldIndex: t }));
        return;
      }
      let t = Ce(`accept`, e.content);
      if (p != null || A == null || k == null) return;
      let n = e.content[k.name];
      if (typeof n != `string`) return;
      let r = A.items.findIndex((e) => e.id === n);
      r < 0 ||
        t.then((e) => {
          e !== !1 && it(S, { hostId: s, requestId: c }, n, r);
        });
    },
    Te = (e) => {
      (be(),
        !U &&
          (oe(null),
          xe((t) => ({
            ...t,
            fieldIndex: Math.max(0, Math.min(e, O.length - 1)),
          }))));
    },
    G = () => {
      (p ?? wt(S, { hostId: s, requestId: c }), Ce(`decline`));
    },
    Ee = (e) => {
      if (
        !e.defaultPrevented &&
        !e.nativeEvent.isComposing &&
        e.target instanceof HTMLElement &&
        e.currentTarget.contains(e.target)
      ) {
        if (e.key === `Escape`) {
          (e.preventDefault(), Ce(`cancel`));
          return;
        }
        if (!U) {
          if (Mt(e.nativeEvent, `CmdOrCtrl+Enter`)) {
            (e.preventDefault(), e.repeat || e.currentTarget.requestSubmit());
            return;
          }
          if (
            !(
              e.altKey ||
              e.ctrlKey ||
              e.metaKey ||
              e.shiftKey ||
              e.target.closest(
                `textarea, select, input:not([type="radio"]):not([type="checkbox"]), [contenteditable]:not([contenteditable="false"]), [data-mcp-form-file-drop], [role="radiogroup"]`,
              ) != null
            )
          ) {
            if (e.key === `ArrowLeft` || e.key === `ArrowRight`) {
              (e.preventDefault(),
                e.repeat || Te(V + (e.key === `ArrowRight` ? 1 : -1)));
              return;
            }
            if (/^[1-9]$/.test(e.key)) {
              let t = e.currentTarget.querySelectorAll(
                `[data-mcp-form-choices] :is(input[type="radio"], button[role="checkbox"]):not(:disabled)`,
              )[Number(e.key) - 1];
              t != null && (e.preventDefault(), e.repeat || t.click());
            }
          }
        }
      }
    },
    De = h == null && O.some(Qr),
    Ae = fe(p == null && De ? ai : null, s);
  if (E?.presentation != null) {
    let e;
    return (
      t[9] !== o || t[10] !== c
        ? ((e = JSON.stringify([c, o])), (t[9] = o), (t[10] = c), (t[11] = e))
        : (e = t[11]),
      (0, ri.jsx)(Zt, {
        className: `contents`,
        children: (0, ri.jsx)(
          yn,
          {
            presentation: E.presentation,
            message: o.message,
            disabled: U,
            isSubmitting: x,
            standalone: i === `standalone`,
            onOpen: u,
            onConfirm: we,
          },
          e,
        ),
      })
    );
  }
  if (De && !Ae) {
    let e;
    return (
      t[12] !== a ||
      t[13] !== o.serverName ||
      t[14] !== s ||
      t[15] !== x ||
      t[16] !== p ||
      t[17] !== d ||
      t[18] !== c
        ? ((e = (0, ri.jsx)(an, {
            conversationId: a,
            hostId: s,
            isSubmitting: x,
            requestId: c,
            serverName: o.serverName,
            onReply: p,
            onStandaloneResponseChange: d,
          })),
          (t[12] = a),
          (t[13] = o.serverName),
          (t[14] = s),
          (t[15] = x),
          (t[16] = p),
          (t[17] = d),
          (t[18] = c),
          (t[19] = e))
        : (e = t[19]),
      e
    );
  }
  let Me, Ne;
  return (
    t[20] === u
      ? ((Me = t[21]), (Ne = t[22]))
      : ((Ne = (e) => {
          (e.target instanceof Element &&
            e.target.closest(`[data-request-input-dismiss]`) != null) ||
            u?.();
        }),
        (Me = (e) => {
          ht(e.dataTransfer) && u?.();
        }),
        (t[20] = u),
        (t[21] = Me),
        (t[22] = Ne)),
    (0, ri.jsx)(Zt, {
      className: `contents`,
      children: (0, ri.jsx)(jt, {
        className: `@container/request-card`,
        children: (0, ri.jsxs)(`form`, {
          className: `flex max-h-[calc(100dvh/var(--codex-window-zoom)-var(--height-toolbar)-2rem)] min-h-0 flex-col outline-none`,
          noValidate: !0,
          tabIndex: -1,
          "data-codex-character-input-boundary": !0,
          "data-codex-escape-boundary": !0,
          "data-user-input-auto-resolution": u != null || void 0,
          onKeyDownCapture: (e) => {
            e.key === `Escape` ||
              (e.target instanceof Element &&
                e.target.closest(`[data-request-input-dismiss]`) != null) ||
              (u?.(), Mt(e.nativeEvent, `CmdOrCtrl+Enter`) && Ee(e));
          },
          onPointerDownCapture: Ne,
          onDropCapture: Me,
          onKeyDown: Ee,
          onSubmit: (e) => {
            (e.preventDefault(), we());
          },
          children: [
            (0, ri.jsx)(qr, {
              isSubmitting: x,
              disabled: U,
              elicitation: o,
              fieldTitle:
                H?.schema.type === `boolean` ? void 0 : H?.schema.title,
              fieldDescription: H?.schema.description,
              fieldIndex: V,
              fieldCount: O.length,
              showHeader: N,
              onChangeField: Te,
              onCancel: () => void Ce(`cancel`),
            }),
            D == null &&
              (0, ri.jsx)(
                Hr,
                {
                  autoFocus: C,
                  disabled: b,
                  interactionDisabled: U,
                  field: H,
                  fieldCount: O.length,
                  draft: z,
                  expanded: ae === H?.name,
                  hostId: s,
                  invalid: H != null && ge.includes(H.name),
                  showHeader: N,
                  onCloseExpanded: () => oe(null),
                  onDraftChange: xe,
                  onValueChange: Se,
                  onPickLegacyFile: m,
                  onPickingChange: (e) => ce((t) => t + (e ? 1 : -1)),
                  onPickFiles: h,
                  onPreview: p == null ? y : void 0,
                },
                H?.name,
              ),
            D == null
              ? (0, ri.jsx)(jn, {
                  isSubmitting: x,
                  autoResolution: r,
                  disabled: U,
                  submitDisabled:
                    U ||
                    (H != null &&
                      H.required &&
                      je(H.schema) &&
                      !_e(H.schema, B[H.name])),
                  fieldCount: O.length,
                  hotkeysEnabled: C,
                  isLastField: ie,
                  isStandardForm: w,
                  isSingleChoice: ne != null,
                  showSubmit:
                    ne == null ||
                    (typeof re == `string` &&
                      (re !== `` || ne.some((e) => e.const === re))),
                  showHeader: N,
                  onCancel: () => void Ce(`cancel`),
                  onDismissLegacyImagePicker: j ? G : void 0,
                  onSkip: () => (ie ? void Ce(`decline`) : Te(V + 1)),
                  onViewAll:
                    H != null &&
                    qe(H.schema) &&
                    z.fileOptions[H.name].length > 1
                      ? () => oe(H.name)
                      : void 0,
                })
              : (0, ri.jsx)(ln, {
                  disabled: U,
                  isSubmitting: x,
                  hotkeysEnabled: C,
                  isStandardForm: w,
                  onDecline: () => void Ce(`decline`),
                }),
          ],
        }),
      }),
    })
  );
}
function Qr(e) {
  let { schema: t } = e;
  return qe(t) && t[`x-openai-input`].userOptions != null;
}
function $r(e) {
  let t = (0, ti.c)(9),
    n = Ie(s),
    r = P(),
    i;
  t[0] !== r ||
  t[1] !== e.conversationId ||
  t[2] !== e.elicitation ||
  t[3] !== e.hostId ||
  t[4] !== n
    ? ((i = (t, i) => {
        ii()
          .then((r) => {
            let { openFormPreview: a } = r;
            return a(n, {
              hostId: e.hostId,
              threadId: e.conversationId,
              server: e.elicitation.serverName,
              target: t,
              title: i,
            });
          })
          .catch(ei)
          .then((e) => {
            e ||
              n.get(oe).danger(
                r.formatMessage({
                  id: `composer.mcpFormElicitation.previewUnavailable`,
                  defaultMessage: `Couldn't open preview`,
                  description: `Error when a form option's expanded details cannot be opened`,
                }),
                {
                  errorAnalytics: {
                    toastId: `composer.mcpFormElicitation.previewUnavailable`,
                  },
                },
              );
          });
      }),
      (t[0] = r),
      (t[1] = e.conversationId),
      (t[2] = e.elicitation),
      (t[3] = e.hostId),
      (t[4] = n),
      (t[5] = i))
    : (i = t[5]);
  let a = i,
    o;
  return (
    t[6] !== a || t[7] !== e
      ? ((o = (0, ri.jsx)(Zr, { ...e, onPreview: a })),
        (t[6] = a),
        (t[7] = e),
        (t[8] = o))
      : (o = t[8]),
    o
  );
}
function ei() {
  return !1;
}
var ti, ni, ri, ii, ai;
function oi() {
  return (oi = e(() => {
    ((ti = K()),
      Xt(),
      b(),
      Ee(),
      Ye(),
      Je(),
      (ni = W()),
      w(),
      vt(),
      ne(),
      Et(),
      Bt(),
      st(),
      bt(),
      gt(),
      R(),
      Lt(),
      fn(),
      wn(),
      Dn(),
      ue(),
      g(),
      T(),
      Pe(),
      An(),
      Fe(),
      He(),
      cn(),
      Nn(),
      Kr(),
      Yr(),
      (ri = G()),
      a(),
      (ii = () =>
        j(
          () => import(`./open-preview-153d8253ddac.js`),
          __vite__mapDeps([6, 1, 2, 3, 4, 5]),
          import.meta.url,
        )),
      (ai = E(f, (e, { get: t }) => !0)));
  }))();
}
export { an as a, Dn as i, oi as n, cn as o, Tn as r, Xr as t };
//# sourceMappingURL=request-panel-de0ffa965fae.js.map
