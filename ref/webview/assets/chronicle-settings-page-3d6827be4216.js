import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  AOt as n,
  BT as r,
  Bb as i,
  Bk as a,
  CEt as o,
  Din as s,
  EEt as c,
  Ein as l,
  Ey as u,
  Fy as d,
  GJt as f,
  GS as p,
  Hcn as m,
  Hst as h,
  Ix as g,
  KJt as _,
  KS as v,
  LE as y,
  Lx as b,
  ME as x,
  MEt as S,
  Nin as C,
  Ny as w,
  Oin as T,
  PE as E,
  QT as D,
  RE as O,
  Rin as k,
  Rk as A,
  Ty as ee,
  UPt as j,
  US as M,
  Ucn as N,
  Uk as P,
  Ust as F,
  Vk as I,
  WS as L,
  X3t as R,
  XT as te,
  YPt as z,
  YS as B,
  ZS as V,
  _7t as ne,
  aw as re,
  cC as ie,
  cfn as H,
  dTt as ae,
  eA as oe,
  eC as U,
  eln as W,
  f5t as G,
  f7t as K,
  gC as q,
  i5t as J,
  iw as se,
  jEt as ce,
  jTt as le,
  kOt as ue,
  m7t as de,
  mC as fe,
  nE as pe,
  oC as me,
  pC as he,
  rE as ge,
  sfn as _e,
  tC as ve,
  tZt as ye,
  vYt as be,
  y7t as xe,
  yTt as Se,
  zT as Ce,
  zb as we,
  zk as Te,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as Ee,
  D3 as De,
  Dht as Oe,
  GD as ke,
  HD as Ae,
  Ia as je,
  La as Me,
  Mg as Ne,
  Ng as Pe,
  T3 as Fe,
  Tht as Ie,
  Vzt as Le,
  WD as Re,
  XS as ze,
  ZS as Be,
  aO as Ve,
  rIt as He,
  sO as Ue,
  zzt as We,
} from "./app-initial-69cd8dbddec5.js";
import { Jm as Ge, qm as Ke } from "./app-primary-1a9a7a89414a.js";
import { n as qe, t as Je } from "./color-icon-df7618180f72.js";
import {
  n as Ye,
  r as Xe,
  t as Ze,
} from "./computer-history-suggestion-prompt-7e7eee07d699.js";
import { a as Qe, n as $e } from "./computer-history-query-75d4796db2a4.js";
import {
  C as et,
  S as tt,
  a as nt,
  c as rt,
  d as it,
  i as at,
  m as ot,
  n as st,
  o as ct,
  p as lt,
  r as ut,
  u as dt,
} from "./chronicle-service-queries-75db50764a56.js";
import {
  S as ft,
  _ as pt,
  a as mt,
  b as ht,
  c as gt,
  d as _t,
  f as vt,
  g as yt,
  h as bt,
  i as xt,
  l as St,
  m as Ct,
  n as wt,
  o as Tt,
  p as Et,
  r as Dt,
  s as Ot,
  t as kt,
  u as At,
  v as jt,
  x as Mt,
  y as Nt,
} from "./chronicle-permissions-dialog-fbb4fe8aa14d.js";
function Pt(e) {
  let t = (0, Ft.c)(25),
    { open: n, onOpenChange: r, onAllowAllApps: i, onCustomizeApps: a } = e,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = (e) => {
        (e.preventDefault(), a());
      }),
      (t[0] = a),
      (t[1] = o));
  let s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Y.jsx)(v, {
        children: (0, Y.jsx)(p, {
          title: (0, Y.jsx)(U, {
            asChild: !0,
            children: (0, Y.jsx)(`h2`, {
              children: (0, Y.jsx)(C, {
                id: `settings.chronicle.consent.title`,
                defaultMessage: `You're in control.`,
                description: `Title of the Computer history privacy confirmation dialog`,
              }),
            }),
          }),
        }),
      })),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Y.jsxs)(`li`, {
        className: `flex items-start gap-3`,
        children: [
          (0, Y.jsx)(Je, { className: `size-6 shrink-0`, name: `book-open` }),
          (0, Y.jsx)(`span`, {
            children: (0, Y.jsx)(C, {
              id: `settings.chronicle.consent.controls`,
              defaultMessage: `You can pause or clear your history and manage which apps are included at any time.`,
              description: `Computer history privacy confirmation explaining that users can pause or clear their history and manage which applications are included`,
            }),
          }),
        ],
      })),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Y.jsxs)(`li`, {
        className: `flex items-start gap-3`,
        children: [
          (0, Y.jsx)(Je, {
            className: `size-6 shrink-0`,
            name: `heart-text-clipboard`,
          }),
          (0, Y.jsx)(`span`, {
            children: (0, Y.jsx)(C, {
              id: `settings.chronicle.consent.sensitiveApps`,
              defaultMessage: `Consider pausing or excluding sensitive apps, such as health or finance, from your history.`,
              description: `Computer history privacy confirmation advising users to pause recording or exclude sensitive health and finance applications`,
            }),
          }),
        ],
      })),
      (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Y.jsx)(v, {
        children: (0, Y.jsxs)(`ul`, {
          className: `flex flex-col gap-3 text-secondary`,
          children: [
            c,
            l,
            (0, Y.jsxs)(`li`, {
              className: `flex items-start gap-3`,
              children: [
                (0, Y.jsx)(Je, {
                  className: `size-6 shrink-0`,
                  name: `person-square-video`,
                }),
                (0, Y.jsx)(`span`, {
                  children: (0, Y.jsx)(C, {
                    id: `settings.chronicle.consent.otherPeople`,
                    defaultMessage: `You also agree that you'll pause Computer History during communications with others, such as in video conference or text messaging apps, unless you have their prior express consent.`,
                    description: `Computer history privacy confirmation requiring users to pause recording during communications with other people unless they have prior express consent`,
                  }),
                }),
              ],
            }),
          ],
        }),
      })),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] === r ? (d = t[7]) : ((d = () => r(!1)), (t[6] = r), (t[7] = d));
  let f;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Y.jsx)(C, {
        id: `settings.chronicle.consent.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel turning on Computer history from the privacy confirmation dialog`,
      })),
      (t[8] = f))
    : (f = t[8]);
  let m;
  t[9] === d
    ? (m = t[10])
    : ((m = (0, Y.jsx)(x, {
        color: `ghost`,
        type: `button`,
        onClick: d,
        children: f,
      })),
      (t[9] = d),
      (t[10] = m));
  let h;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Y.jsx)(C, {
        id: `settings.chronicle.consent.allowAllApps`,
        defaultMessage: `Allow all apps`,
        description: `Accept the Computer history privacy confirmation and turn on recording without customizing application permissions`,
      })),
      (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] === i
    ? (g = t[13])
    : ((g = (0, Y.jsx)(x, {
        color: `ghost`,
        type: `button`,
        onClick: i,
        children: h,
      })),
      (t[12] = i),
      (t[13] = g));
  let _;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Y.jsx)(x, {
        color: `primary`,
        type: `submit`,
        children: (0, Y.jsx)(C, {
          id: `settings.chronicle.consent.customizeApps`,
          defaultMessage: `Customize apps`,
          description: `Accept the Computer history privacy confirmation and customize which applications can be recorded`,
        }),
      })),
      (t[14] = _))
    : (_ = t[14]);
  let y;
  t[15] !== g || t[16] !== m
    ? ((y = (0, Y.jsx)(v, {
        children: (0, Y.jsxs)(L, { children: [m, g, _] }),
      })),
      (t[15] = g),
      (t[16] = m),
      (t[17] = y))
    : (y = t[17]);
  let b;
  t[18] !== o || t[19] !== y
    ? ((b = (0, Y.jsxs)(M, {
        as: `form`,
        className: `gap-1`,
        onSubmit: o,
        children: [s, u, y],
      })),
      (t[18] = o),
      (t[19] = y),
      (t[20] = b))
    : (b = t[20]);
  let S;
  return (
    t[21] !== r || t[22] !== n || t[23] !== b
      ? ((S = (0, Y.jsx)(V, {
          open: n,
          onOpenChange: r,
          showDialogClose: !1,
          children: b,
        })),
        (t[21] = r),
        (t[22] = n),
        (t[23] = b),
        (t[24] = S))
      : (S = t[24]),
    S
  );
}
var Ft, Y;
function It() {
  return (It = e(() => {
    ((Ft = _e()), T(), qe(), E(), ve(), B(), (Y = W()));
  }))();
}
var Lt, Rt, zt;
function Bt() {
  return (Bt = e(() => {
    ((Lt = `_exampleUser_e04pk_1`),
      (Rt = `_exampleWord_e04pk_8`),
      (zt = {
        exampleUser: Lt,
        "example-user-send": `_example-user-send_e04pk_46`,
        exampleWord: Rt,
        "example-word-appear": `_example-word-appear_e04pk_46`,
      }));
  }))();
}
function Vt(e) {
  let t = (0, Wt.c)(110),
    { disabled: n, disabledReason: i, onTurnOn: a } = e,
    o = k(),
    s = r(),
    [c, l] = (0, Gt.useState)(0),
    u;
  t[0] === s
    ? (u = t[1])
    : ((u = () => {
        if (s) return;
        let e = window.setTimeout(() => {
          l(Ht);
        }, 14e3);
        return () => window.clearTimeout(e);
      }),
      (t[0] = s),
      (t[1] = u));
  let d;
  (t[2] !== c || t[3] !== s
    ? ((d = [c, s]), (t[2] = c), (t[3] = s), (t[4] = d))
    : (d = t[4]),
    (0, Gt.useEffect)(u, d));
  let f = Kt[c] ?? Kt[0],
    p = `link` in f ? f.link : null,
    h;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (e) => {
        l((t) => (t + e + Kt.length) % Kt.length);
      }),
      (t[5] = h))
    : (h = t[5]);
  let g = h,
    _,
    v,
    y,
    b,
    S,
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
    t[6] !== n ||
    t[7] !== i ||
    t[8] !== f.assistant ||
    t[9] !== f.key ||
    t[10] !== f.user ||
    t[11] !== c ||
    t[12] !== p ||
    t[13] !== o ||
    t[14] !== a
  ) {
    let e = o.formatMessage(f.assistant),
      r = Ut(e, o.locale);
    ((D = `flex flex-col`),
      (_ = ee),
      (T = `grid min-h-[340px] grid-cols-2 max-md:grid-cols-1`));
    let s;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, X.jsx)(`div`, {
          className: `text-base leading-6 font-medium text-default`,
          children: (0, X.jsx)(gt, {}),
        })),
        (t[30] = s))
      : (s = t[30]);
    let l;
    t[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, X.jsxs)(`div`, {
          className: `mt-[5px] flex max-w-[300px] flex-col gap-3 text-[13px] leading-[18px] text-secondary`,
          children: [
            (0, X.jsx)(`p`, { children: (0, X.jsx)(Tt, {}) }),
            (0, X.jsx)(`p`, { children: (0, X.jsx)(mt, {}) }),
          ],
        })),
        (t[31] = l))
      : (l = t[31]);
    let u = i == null,
      d;
    t[32] === i
      ? (d = t[33])
      : ((d = i == null ? null : (0, X.jsx)(C, { ...qt[i] })),
        (t[32] = i),
        (t[33] = d));
    let h =
        i != null &&
        `cursor-not-allowed rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
      g;
    t[34] === h
      ? (g = t[35])
      : ((g = m(`inline-flex`, h)), (t[34] = h), (t[35] = g));
    let k = i == null ? void 0 : 0,
      F;
    t[36] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((F = (0, X.jsx)(C, {
          id: `settings.chronicle.turnOn`,
          defaultMessage: `Turn on`,
          description: `Button to enable Computer history`,
        })),
        (t[36] = F))
      : (F = t[36]);
    let I;
    t[37] !== n || t[38] !== a
      ? ((I = (0, X.jsx)(x, {
          className: `mt-4 !h-[30px] !border-transparent !px-3 !py-0 !text-sm !leading-[18px] !font-medium`,
          color: `primary`,
          size: `medium`,
          disabled: n,
          onClick: a,
          children: F,
        })),
        (t[37] = n),
        (t[38] = a),
        (t[39] = I))
      : (I = t[39]);
    let L;
    (t[40] !== g || t[41] !== k || t[42] !== I
      ? ((L = (0, X.jsx)(`span`, { className: g, tabIndex: k, children: I })),
        (t[40] = g),
        (t[41] = k),
        (t[42] = I),
        (t[43] = L))
      : (L = t[43]),
      t[44] !== u || t[45] !== d || t[46] !== L
        ? ((E = (0, X.jsxs)(`div`, {
            className: `flex min-w-0 flex-col items-start justify-center px-9 py-[30px] text-start`,
            children: [
              s,
              l,
              (0, X.jsx)(te, { disabled: u, tooltipContent: d, children: L }),
            ],
          })),
          (t[44] = u),
          (t[45] = d),
          (t[46] = L),
          (t[47] = E))
        : (E = t[47]),
      (S = `relative min-h-[340px] overflow-hidden`),
      t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, X.jsx)(`img`, {
            "aria-hidden": `true`,
            className: `absolute inset-0 size-full object-cover object-[center_44%]`,
            src: Ne,
            alt: ``,
          })),
          (t[48] = w))
        : (w = t[48]),
      (b = `group/example absolute inset-5 flex min-h-0 [scrollbar-width:none] flex-col overflow-y-auto rounded-xl border border-default bg-surface/95 p-5 pb-12 text-sm leading-5 text-default [&::-webkit-scrollbar]:hidden`),
      (P = c),
      (v = `flex flex-1 flex-col`));
    let R;
    (t[49] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((R = m(
          zt.exampleUser,
          `ms-auto bg-text/5 max-w-[77%] min-w-0 overflow-hidden break-words rounded-2xl px-3 py-2`,
        )),
        (t[49] = R))
      : (R = t[49]),
      t[50] === f.user
        ? (y = t[51])
        : ((y = (0, X.jsx)(`p`, {
            className: R,
            children: (0, X.jsx)(C, { ...f.user }),
          })),
          (t[50] = f.user),
          (t[51] = y)),
      (M = `mt-4`));
    let z;
    (t[52] === p
      ? (z = t[53])
      : ((z =
          p == null
            ? null
            : (0, X.jsxs)(X.Fragment, {
                children: [` `, (0, X.jsx)(C, { ...p })],
              })),
        (t[52] = p),
        (t[53] = z)),
      (N = (0, X.jsxs)(`span`, { className: `sr-only`, children: [e, z] })),
      (O = `true`));
    let B;
    (t[54] === f.key
      ? (B = t[55])
      : ((B = (e, t) =>
          (0, X.jsx)(
            `span`,
            {
              className: zt.exampleWord,
              style: {
                animationDelay: `calc(var(--transition-duration-relaxed) + var(--transition-duration-basic) + ${e.wordIndex} * var(--transition-duration-basic) / 2)`,
              },
              children: e.text,
            },
            `${f.key}-${t}`,
          )),
        (t[54] = f.key),
        (t[55] = B)),
      (A = r.map(B)),
      (j =
        p == null
          ? null
          : (0, X.jsxs)(X.Fragment, {
              children: [
                ` `,
                (0, X.jsx)(`span`, {
                  className: m(zt.exampleWord, `text-info`),
                  style: {
                    animationDelay: `calc(var(--transition-duration-relaxed) + var(--transition-duration-basic) + ${(r.at(-1)?.wordIndex ?? 0) + 1} * var(--transition-duration-basic) / 2)`,
                  },
                  children: (0, X.jsx)(C, { ...p }),
                }),
              ],
            })),
      (t[6] = n),
      (t[7] = i),
      (t[8] = f.assistant),
      (t[9] = f.key),
      (t[10] = f.user),
      (t[11] = c),
      (t[12] = p),
      (t[13] = o),
      (t[14] = a),
      (t[15] = _),
      (t[16] = v),
      (t[17] = y),
      (t[18] = b),
      (t[19] = S),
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
    ((_ = t[15]),
      (v = t[16]),
      (y = t[17]),
      (b = t[18]),
      (S = t[19]),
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
  let F;
  t[56] !== O || t[57] !== A || t[58] !== j
    ? ((F = (0, X.jsxs)(`span`, { "aria-hidden": O, children: [A, j] })),
      (t[56] = O),
      (t[57] = A),
      (t[58] = j),
      (t[59] = F))
    : (F = t[59]);
  let I;
  t[60] !== F || t[61] !== M || t[62] !== N
    ? ((I = (0, X.jsxs)(`p`, { className: M, children: [N, F] })),
      (t[60] = F),
      (t[61] = M),
      (t[62] = N),
      (t[63] = I))
    : (I = t[63]);
  let L;
  t[64] !== v || t[65] !== y || t[66] !== I || t[67] !== P
    ? ((L = (0, X.jsxs)(`div`, { className: v, children: [y, I] }, P)),
      (t[64] = v),
      (t[65] = y),
      (t[66] = I),
      (t[67] = P),
      (t[68] = L))
    : (L = t[68]);
  let R;
  t[69] === o
    ? (R = t[70])
    : ((R = o.formatMessage({
        id: `settings.chronicle.off.example.previous`,
        defaultMessage: `Previous example`,
        description: `Previous Computer history example button`,
      })),
      (t[69] = o),
      (t[70] = R));
  let z, B;
  t[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = () => g(-1)),
      (B = (0, X.jsx)(je, { className: `!size-[15px]` })),
      (t[71] = z),
      (t[72] = B))
    : ((z = t[71]), (B = t[72]));
  let V;
  t[73] === R
    ? (V = t[74])
    : ((V = (0, X.jsx)(x, {
        "aria-label": R,
        color: `secondary`,
        size: `medium`,
        uniform: !0,
        className: `!size-[26px] !p-0`,
        onClick: z,
        children: B,
      })),
      (t[73] = R),
      (t[74] = V));
  let ne;
  t[75] === o
    ? (ne = t[76])
    : ((ne = o.formatMessage({
        id: `settings.chronicle.off.example.next`,
        defaultMessage: `Next example`,
        description: `Next Computer history example button`,
      })),
      (t[75] = o),
      (t[76] = ne));
  let re, ie;
  t[77] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = () => g(1)),
      (ie = (0, X.jsx)(je, {
        className: `!size-[15px] -scale-x-100 transform`,
      })),
      (t[77] = re),
      (t[78] = ie))
    : ((re = t[77]), (ie = t[78]));
  let H;
  t[79] === ne
    ? (H = t[80])
    : ((H = (0, X.jsx)(x, {
        "aria-label": ne,
        color: `secondary`,
        size: `medium`,
        uniform: !0,
        className: `!size-[26px] !p-0`,
        onClick: re,
        children: ie,
      })),
      (t[79] = ne),
      (t[80] = H));
  let ae;
  t[81] !== V || t[82] !== H
    ? ((ae = (0, X.jsxs)(`div`, {
        className: `absolute right-3 bottom-3 flex gap-1 opacity-0 transition-opacity duration-basic group-focus-within/example:opacity-100 group-hover/example:opacity-100 motion-reduce:transition-none`,
        children: [V, H],
      })),
      (t[81] = V),
      (t[82] = H),
      (t[83] = ae))
    : (ae = t[83]);
  let oe;
  t[84] !== b || t[85] !== L || t[86] !== ae
    ? ((oe = (0, X.jsxs)(`div`, { className: b, children: [L, ae] })),
      (t[84] = b),
      (t[85] = L),
      (t[86] = ae),
      (t[87] = oe))
    : (oe = t[87]);
  let U;
  t[88] !== c || t[89] !== o
    ? ((U = o.formatMessage(
        {
          id: `settings.chronicle.off.example.position`,
          defaultMessage: `Example {current} of {total}`,
          description: `Computer history example carousel position`,
        },
        { current: c + 1, total: Kt.length },
      )),
      (t[88] = c),
      (t[89] = o),
      (t[90] = U))
    : (U = t[90]);
  let W;
  t[91] === c
    ? (W = t[92])
    : ((W = Kt.map((e, t) =>
        (0, X.jsx)(
          `span`,
          {
            className: m(
              `size-1 rounded-full bg-surface`,
              t !== c && `opacity-50`,
            ),
          },
          e.key,
        ),
      )),
      (t[91] = c),
      (t[92] = W));
  let G;
  t[93] !== U || t[94] !== W
    ? ((G = (0, X.jsx)(`div`, {
        className: `absolute bottom-[9px] left-1/2 flex -translate-x-1/2 items-center gap-[5px]`,
        children: (0, X.jsx)(`div`, {
          className: `contents`,
          "aria-label": U,
          role: `status`,
          children: W,
        }),
      })),
      (t[93] = U),
      (t[94] = W),
      (t[95] = G))
    : (G = t[95]);
  let K;
  t[96] !== S || t[97] !== w || t[98] !== oe || t[99] !== G
    ? ((K = (0, X.jsxs)(`div`, { className: S, children: [w, oe, G] })),
      (t[96] = S),
      (t[97] = w),
      (t[98] = oe),
      (t[99] = G),
      (t[100] = K))
    : (K = t[100]);
  let q;
  t[101] !== _ || t[102] !== T || t[103] !== E || t[104] !== K
    ? ((q = (0, X.jsxs)(_, { className: T, children: [E, K] })),
      (t[101] = _),
      (t[102] = T),
      (t[103] = E),
      (t[104] = K),
      (t[105] = q))
    : (q = t[105]);
  let J;
  t[106] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, X.jsx)(`p`, {
        className: `mt-[18px] text-[13px] leading-5 text-secondary`,
        children: (0, X.jsx)(Ot, {}),
      })),
      (t[106] = J))
    : (J = t[106]);
  let se;
  return (
    t[107] !== D || t[108] !== q
      ? ((se = (0, X.jsxs)(`div`, { className: D, children: [q, J] })),
        (t[107] = D),
        (t[108] = q),
        (t[109] = se))
      : (se = t[109]),
    se
  );
}
function Ht(e) {
  return (e + 1) % Kt.length;
}
function Ut(e, t) {
  let n = -1;
  return Array.from(
    new Intl.Segmenter(t, { granularity: `word` }).segment(e),
    ({ isWordLike: e, segment: t }) => (
      e && (n += 1),
      { text: t, wordIndex: Math.max(n, 0) }
    ),
  );
}
var Wt, Gt, X, Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Wt = _e()),
      N(),
      (Gt = H()),
      T(),
      Pe(),
      E(),
      D(),
      Ce(),
      Me(),
      u(),
      vt(),
      Bt(),
      (X = W()),
      (Kt = [
        {
          key: `follow-up`,
          user: l({
            id: `settings.chronicle.off.example.followUp.user`,
            defaultMessage: `What did I promise to send Sarah after yesterday’s meeting?`,
            description: `Example Computer history question about a follow-up`,
          }),
          assistant: l({
            id: `settings.chronicle.off.example.followUp.assistant`,
            defaultMessage: `You told Sarah in Slack you’d send the Q3 budget by Friday. The latest version is in Google Sheets, and your meeting notes in Google Docs list two numbers to confirm: hiring and travel.`,
            description: `Example Computer history answer about a follow-up`,
          }),
        },
        {
          key: `before-lunch`,
          user: l({
            id: `settings.chronicle.off.example.beforeLunch.user`,
            defaultMessage: `What was I working on before lunch?`,
            description: `Example Computer history question about resuming earlier work`,
          }),
          assistant: l({
            id: `settings.chronicle.off.example.beforeLunch.assistant`,
            defaultMessage: `You were revising the launch presentation in Google Slides, checking campaign numbers in Google Sheets, and reviewing feedback from Maya in Slack. You left off updating the rollout timeline.`,
            description: `Example Computer history answer about resuming earlier work`,
          }),
        },
        {
          key: `planning-document`,
          user: l({
            id: `settings.chronicle.off.example.planningDocument.user`,
            defaultMessage: `What was that planning document I was looking at today?`,
            description: `Example Computer history question about finding a planning document`,
          }),
          assistant: l({
            id: `settings.chronicle.off.example.planningDocument.assistant`,
            defaultMessage: `You were reviewing the Q4 launch plan in Google Docs this morning. Here’s the document:`,
            description: `Example Computer history answer about finding a planning document`,
          }),
          link: l({
            id: `settings.chronicle.off.example.planningDocument.link`,
            defaultMessage: `Q4 Launch Planning`,
            description: `Example planning document title shown in a Computer history answer`,
          }),
        },
        {
          key: `remodel`,
          user: l({
            id: `settings.chronicle.off.example.remodel.user`,
            defaultMessage: `Where was I on the home remodel?`,
            description: `Example Computer history question about a home project`,
          }),
          assistant: l({
            id: `settings.chronicle.off.example.remodel.assistant`,
            defaultMessage: `You narrowed the backsplash to two options in Chrome, compared quotes in Google Sheets, and saved the contractor’s revised estimate in Google Drive. The next decision is white subway tile or blue zellige.`,
            description: `Example Computer history answer about a home project`,
          }),
        },
      ]),
      (qt = s({
        "service-unavailable": {
          id: `settings.chronicle.off.serviceUnavailableTooltip`,
          defaultMessage: `Computer history isn’t available. Restart ChatGPT and try again.`,
          description: `Tooltip explaining that Computer history cannot be enabled because the Chronicle service is unavailable`,
        },
        "configuration-loading": {
          id: `settings.chronicle.off.configurationLoadingTooltip`,
          defaultMessage: `Loading your settings…`,
          description: `Tooltip explaining that Computer history cannot be enabled while user settings are loading`,
        },
        "configuration-unavailable": {
          id: `settings.chronicle.off.configurationUnavailableTooltip`,
          defaultMessage: `Your settings couldn’t be loaded. Restart ChatGPT and try again.`,
          description: `Tooltip explaining that Computer history cannot be enabled because user settings could not be loaded`,
        },
        "memory-feature-loading": {
          id: `settings.chronicle.off.memoryFeatureLoadingTooltip`,
          defaultMessage: `Checking Memories feature availability…`,
          description: `Tooltip explaining that Computer history cannot be enabled while Memories feature availability is being checked`,
        },
        "memory-feature-unavailable": {
          id: `settings.chronicle.off.memoryFeatureUnavailableTooltip`,
          defaultMessage: `Computer history requires Memories, which isn’t available right now`,
          description: `Tooltip explaining that Computer history cannot be enabled because the Memories feature is unavailable`,
        },
      })));
  }))();
}
var Yt, Xt, Zt, Qt, $t, en, tn, nn, rn;
function an() {
  return (an = e(() => {
    ((Yt = `_timelineItem_122di_1`),
      (Xt = `_timelineTime_122di_5`),
      (Zt = `_timelineRail_122di_10`),
      (Qt = `_timelineRailGapBefore_122di_29`),
      ($t = `_timelineRailGapAfter_122di_30`),
      (en = `_timelineDot_122di_43`),
      (tn = `_timelineContent_122di_47`),
      (nn = `_timelineDelete_122di_55`),
      (rn = {
        timelineItem: Yt,
        timelineTime: Xt,
        timelineRail: Zt,
        timelineRailGapBefore: Qt,
        timelineRailGapAfter: $t,
        timelineDot: en,
        timelineContent: tn,
        timelineDelete: nn,
      }));
  }))();
}
function on(e) {
  let t = (0, yn.c)(49),
    {
      currentTimeMs: n,
      isServiceUnavailable: r,
      onClearRequest: i,
      settings: a,
    } = e,
    o = de(f),
    s = k(),
    { data: c, isError: l, isLoading: u, refetch: d } = xe($e),
    p = xe(it),
    m = xe(at),
    [h, g] = (0, bn.useState)(null),
    [_, v] = (0, bn.useState)(null),
    [b] = (0, bn.useState)(Date.now),
    S = (0, bn.useRef)(null),
    w,
    T;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = () => {
        let e = (e) => {
            (e.target instanceof Element &&
              e.target.closest(`[data-chronicle-delete-confirming="true"]`) !=
                null) ||
              v(null);
          },
          t = (e) => {
            e.key === `Escape` && v(null);
          };
        return (
          document.addEventListener(`pointerdown`, e),
          document.addEventListener(`keydown`, t),
          () => {
            (S.current != null && clearTimeout(S.current),
              document.removeEventListener(`pointerdown`, e),
              document.removeEventListener(`keydown`, t));
          }
        );
      }),
      (T = []),
      (t[0] = w),
      (t[1] = T))
    : ((w = t[0]), (T = t[1])),
    (0, bn.useEffect)(w, T));
  let E;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (e) => {
        if (
          (S.current != null && (clearTimeout(S.current), (S.current = null)),
          e != null)
        ) {
          g(e);
          return;
        }
        S.current = setTimeout(() => {
          (g(null), (S.current = null));
        }, 120);
      }),
      (t[2] = E))
    : (E = t[2]);
  let D = E,
    O,
    A,
    j,
    M,
    N,
    P;
  if (
    t[3] !== _ ||
    t[4] !== n ||
    t[5] !== m ||
    t[6] !== h ||
    t[7] !== c ||
    t[8] !== s ||
    t[9] !== l ||
    t[10] !== u ||
    t[11] !== r ||
    t[12] !== b ||
    t[13] !== i ||
    t[14] !== d ||
    t[15] !== o ||
    t[16] !== a ||
    t[17] !== p
  ) {
    let e = _n(c ?? [], new Date(n ?? b));
    ((j = ze), (N = `history`));
    let f;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, Z.jsx)(_t, {})), (t[24] = f))
      : (f = t[24]);
    let g;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((g = (0, Z.jsx)(C, {
          id: `settings.chronicle.history.description`,
          defaultMessage: `ChatGPT records text summaries of your computer activity. You can control what ChatGPT can reference by deleting individual records or clearing recent history.`,
          description: `Explanation of the Computer history timeline and its deletion controls`,
        })),
        (t[25] = g))
      : (g = t[25]);
    let S;
    t[26] === s
      ? (S = t[27])
      : ((S = s.formatMessage({
          id: `settings.chronicle.history.descriptionAriaLabel`,
          defaultMessage: `About computer history`,
          description: `Accessible label for the Computer history information button`,
        })),
        (t[26] = s),
        (t[27] = S));
    let w;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((w = (0, Z.jsx)(y, { asset: we })), (t[28] = w))
      : (w = t[28]);
    let T;
    t[29] === S
      ? (T = t[30])
      : ((T = (0, Z.jsxs)(`div`, {
          className: `flex items-center gap-2`,
          children: [
            f,
            (0, Z.jsx)(te, {
              cloneCustomTrigger: !0,
              delayDuration: 0,
              tooltipContent: g,
              children: (0, Z.jsx)(x, {
                "aria-label": S,
                color: `ghostTertiary`,
                size: `inline`,
                children: w,
              }),
            }),
          ],
        })),
        (t[29] = S),
        (t[30] = T));
    let E;
    (t[31] !== c?.length || t[32] !== r || t[33] !== i
      ? ((E =
          (c?.length ?? 0) > 0
            ? (0, Z.jsxs)(Z.Fragment, {
                children: [
                  (0, Z.jsx)(pn, { disabled: r, onRequest: i }),
                  (0, Z.jsx)(un, { disabled: r }),
                ],
              })
            : null),
        (t[31] = c?.length),
        (t[32] = r),
        (t[33] = i),
        (t[34] = E))
      : (E = t[34]),
      t[35] !== T || t[36] !== E
        ? ((P = (0, Z.jsx)(ze.Header, { title: T, actions: E })),
          (t[35] = T),
          (t[36] = E),
          (t[37] = P))
        : (P = t[37]),
      (A = ze.Content),
      (O = ee),
      (M = u
        ? (0, Z.jsx)(`div`, {
            className: `px-5 py-10 text-center text-sm text-secondary`,
            children: (0, Z.jsx)(C, {
              id: `settings.chronicle.history.loading`,
              defaultMessage: `Loading history…`,
              description: `Computer history loading state`,
            }),
          })
        : l
          ? (0, Z.jsxs)(`div`, {
              className: `flex flex-col items-center gap-3 px-5 py-10 text-center text-sm text-secondary`,
              children: [
                (0, Z.jsx)(C, {
                  id: `settings.chronicle.history.error`,
                  defaultMessage: `Computer history could not be loaded`,
                  description: `Computer history error state`,
                }),
                (0, Z.jsx)(x, {
                  color: `outline`,
                  onClick: () => void d(),
                  children: (0, Z.jsx)(C, {
                    id: `settings.chronicle.history.retry`,
                    defaultMessage: `Try again`,
                    description: `Retry loading Computer history`,
                  }),
                }),
              ],
            })
          : e.length === 0
            ? (0, Z.jsx)(`div`, {
                className: `px-5 py-10 text-center text-sm text-secondary`,
                children: (0, Z.jsx)(C, {
                  id: `settings.chronicle.history.empty`,
                  defaultMessage: `No computer history yet`,
                  description: `Computer history empty state`,
                }),
              })
            : (0, Z.jsx)(`div`, {
                className: `divide-y divide-border`,
                children: e.map((e) =>
                  (0, Z.jsx)(
                    sn,
                    {
                      group: e,
                      settings: a,
                      highlightedApplication: h,
                      confirmingDeleteId: _,
                      isUpdatingApplication: p.isPending,
                      isDeletingItem: m.isPending,
                      onHighlightApplication: D,
                      onApplicationObservedChange: (e, t) =>
                        p.mutate(
                          { application: e, observed: t },
                          {
                            onError: () => {
                              o.get(z).danger(
                                (0, Z.jsx)(C, {
                                  id: `settings.chronicle.history.applicationErrorToast`,
                                  defaultMessage: `The app's Computer history permission could not be updated`,
                                  description: `Toast shown when updating a Computer history application policy fails`,
                                }),
                                {
                                  errorAnalytics: {
                                    toastId: `settings.chronicle.history.applicationErrorToast`,
                                  },
                                },
                              );
                            },
                          },
                        ),
                      onConfirmingDeleteChange: v,
                      onDelete: (e) =>
                        m.mutate(
                          { scope: `interval`, interval: e.interval },
                          {
                            onError: () => {
                              o.get(z).danger(
                                (0, Z.jsx)(C, {
                                  id: `settings.chronicle.history.clearErrorToast`,
                                  defaultMessage: `Computer history could not be cleared`,
                                  description: `Toast shown when clearing Computer history fails`,
                                }),
                                {
                                  errorAnalytics: {
                                    toastId: `settings.chronicle.history.clearErrorToast`,
                                  },
                                },
                              );
                            },
                          },
                        ),
                    },
                    e.key,
                  ),
                ),
              })),
      (t[3] = _),
      (t[4] = n),
      (t[5] = m),
      (t[6] = h),
      (t[7] = c),
      (t[8] = s),
      (t[9] = l),
      (t[10] = u),
      (t[11] = r),
      (t[12] = b),
      (t[13] = i),
      (t[14] = d),
      (t[15] = o),
      (t[16] = a),
      (t[17] = p),
      (t[18] = O),
      (t[19] = A),
      (t[20] = j),
      (t[21] = M),
      (t[22] = N),
      (t[23] = P));
  } else
    ((O = t[18]),
      (A = t[19]),
      (j = t[20]),
      (M = t[21]),
      (N = t[22]),
      (P = t[23]));
  let F;
  t[38] !== O || t[39] !== M
    ? ((F = (0, Z.jsx)(O, { children: M })),
      (t[38] = O),
      (t[39] = M),
      (t[40] = F))
    : (F = t[40]);
  let I;
  t[41] !== A || t[42] !== F
    ? ((I = (0, Z.jsx)(A, { children: F })),
      (t[41] = A),
      (t[42] = F),
      (t[43] = I))
    : (I = t[43]);
  let L;
  return (
    t[44] !== j || t[45] !== N || t[46] !== P || t[47] !== I
      ? ((L = (0, Z.jsxs)(j, { id: N, children: [P, I] })),
        (t[44] = j),
        (t[45] = N),
        (t[46] = P),
        (t[47] = I),
        (t[48] = L))
      : (L = t[48]),
    L
  );
}
function sn(e) {
  let t = (0, yn.c)(34),
    {
      group: n,
      highlightedApplication: r,
      confirmingDeleteId: i,
      isDeletingItem: a,
      isUpdatingApplication: o,
      onApplicationObservedChange: s,
      onDelete: c,
      onConfirmingDeleteChange: l,
      onHighlightApplication: u,
      settings: d,
    } = e,
    [f, p] = (0, bn.useState)(!0),
    h;
  t[0] !== n.items || t[1] !== r
    ? ((h =
        r != null &&
        !n.items.some((e) =>
          e.applications.some((e) => e.bundleIdentifier === r),
        )),
      (t[0] = n.items),
      (t[1] = r),
      (t[2] = h))
    : (h = t[2]);
  let _ = h && `opacity-40`,
    v;
  t[3] === _
    ? (v = t[4])
    : ((v = m(`transition-opacity`, _)), (t[3] = _), (t[4] = v));
  let b;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = () => p(cn)), (t[5] = b))
    : (b = t[5]);
  let S;
  t[6] === n.label
    ? (S = t[7])
    : ((S = (0, Z.jsx)(gn, { label: n.label })), (t[6] = n.label), (t[7] = S));
  let C = f && `rotate-90`,
    w;
  t[8] === C
    ? (w = t[9])
    : ((w = m(`text-tertiary transition-transform`, C)),
      (t[8] = C),
      (t[9] = w));
  let T;
  t[10] === w
    ? (T = t[11])
    : ((T = (0, Z.jsx)(y, { className: w, "aria-hidden": !1, asset: g })),
      (t[10] = w),
      (t[11] = T));
  let E;
  t[12] !== f || t[13] !== S || t[14] !== T
    ? ((E = (0, Z.jsxs)(x, {
        className: `gap-2 text-sm leading-5 font-medium text-default`,
        "aria-expanded": f,
        color: `ghostMuted`,
        size: `inline`,
        type: `button`,
        onClick: b,
        children: [S, T],
      })),
      (t[12] = f),
      (t[13] = S),
      (t[14] = T),
      (t[15] = E))
    : (E = t[15]);
  let D;
  t[16] !== v || t[17] !== E
    ? ((D = (0, Z.jsx)(`h2`, { className: v, children: E })),
      (t[16] = v),
      (t[17] = E),
      (t[18] = D))
    : (D = t[18]);
  let O;
  t[19] !== i ||
  t[20] !== f ||
  t[21] !== n.items ||
  t[22] !== r ||
  t[23] !== a ||
  t[24] !== o ||
  t[25] !== s ||
  t[26] !== l ||
  t[27] !== c ||
  t[28] !== u ||
  t[29] !== d
    ? ((O = f
        ? (0, Z.jsx)(`div`, {
            className: `mt-2.5 flex flex-col`,
            children: n.items.map((e, t) =>
              (0, Z.jsx)(
                ln,
                {
                  item: e,
                  settings: d,
                  highlightedApplication: r,
                  isConfirmingDelete: i === e.id,
                  isDeletingItem: a,
                  isUpdatingApplication: o,
                  hasGapAfter:
                    t < n.items.length - 1 &&
                    e.interval.startMs >
                      (n.items[t + 1]?.interval.endMs ?? e.interval.startMs),
                  hasGapBefore:
                    t > 0 &&
                    (n.items[t - 1]?.interval.startMs ?? e.interval.endMs) >
                      e.interval.endMs,
                  onApplicationObservedChange: s,
                  onDelete: () => c(e),
                  onConfirmingDeleteChange: (t) => l(t ? e.id : null),
                  onHighlightApplication: u,
                },
                e.id,
              ),
            ),
          })
        : null),
      (t[19] = i),
      (t[20] = f),
      (t[21] = n.items),
      (t[22] = r),
      (t[23] = a),
      (t[24] = o),
      (t[25] = s),
      (t[26] = l),
      (t[27] = c),
      (t[28] = u),
      (t[29] = d),
      (t[30] = O))
    : (O = t[30]);
  let k;
  return (
    t[31] !== D || t[32] !== O
      ? ((k = (0, Z.jsxs)(`section`, {
          className: `px-5 py-4`,
          children: [D, O],
        })),
        (t[31] = D),
        (t[32] = O),
        (t[33] = k))
      : (k = t[33]),
    k
  );
}
function cn(e) {
  return !e;
}
function ln(e) {
  let t = (0, yn.c)(96),
    {
      hasGapAfter: n,
      hasGapBefore: r,
      highlightedApplication: i,
      isConfirmingDelete: a,
      isDeletingItem: o,
      isUpdatingApplication: s,
      item: c,
      onApplicationObservedChange: l,
      onDelete: u,
      onConfirmingDeleteChange: d,
      onHighlightApplication: f,
      settings: p,
    } = e,
    h = k(),
    g;
  t[0] !== i || t[1] !== c.applications
    ? ((g = i != null && !c.applications.some((e) => e.bundleIdentifier === i)),
      (t[0] = i),
      (t[1] = c.applications),
      (t[2] = g))
    : (g = t[2]);
  let _ = g && `opacity-40`,
    v;
  t[3] === _
    ? (v = t[4])
    : ((v = m(
        rn.timelineItem,
        `group/timeline grid items-stretch gap-x-4 transition-opacity`,
        _,
      )),
      (t[3] = _),
      (t[4] = v));
  let y = c.summaryLevel !== `six_hour`,
    b;
  t[5] !== h || t[6] !== c
    ? ((b = hn(c, h)), (t[5] = h), (t[6] = c), (t[7] = b))
    : (b = t[7]);
  let S;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = m(
        rn.timelineTime,
        `text-end leading-4 font-medium text-secondary`,
      )),
      (t[8] = S))
    : (S = t[8]);
  let w;
  t[9] === c.interval.startMs
    ? (w = t[10])
    : ((w = new Date(c.interval.startMs).toISOString()),
      (t[9] = c.interval.startMs),
      (t[10] = w));
  let T;
  t[11] === c
    ? (T = t[12])
    : ((T = (0, Z.jsx)(mn, { item: c })), (t[11] = c), (t[12] = T));
  let E;
  t[13] !== w || t[14] !== T
    ? ((E = (0, Z.jsx)(`time`, { className: S, dateTime: w, children: T })),
      (t[13] = w),
      (t[14] = T),
      (t[15] = E))
    : (E = t[15]);
  let D;
  t[16] !== y || t[17] !== b || t[18] !== E
    ? ((D = (0, Z.jsx)(te, {
        disabled: y,
        tabIndex: 0,
        tooltipContent: b,
        children: E,
      })),
      (t[16] = y),
      (t[17] = b),
      (t[18] = E),
      (t[19] = D))
    : (D = t[19]);
  let O = r && rn.timelineRailGapBefore,
    A = n && rn.timelineRailGapAfter,
    ee;
  t[20] !== O || t[21] !== A
    ? ((ee = m(rn.timelineRail, `relative min-h-full`, O, A)),
      (t[20] = O),
      (t[21] = A),
      (t[22] = ee))
    : (ee = t[22]);
  let j;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Z.jsx)(`span`, {
        className: m(
          rn.timelineDot,
          `absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-text-tertiary`,
        ),
      })),
      (t[23] = j))
    : (j = t[23]);
  let M;
  t[24] === ee
    ? (M = t[25])
    : ((M = (0, Z.jsx)(`span`, {
        className: ee,
        "aria-hidden": `true`,
        children: j,
      })),
      (t[24] = ee),
      (t[25] = M));
  let N;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = m(rn.timelineContent, `min-w-0`)), (t[26] = N))
    : (N = t[26]);
  let P;
  t[27] === c.title
    ? (P = t[28])
    : ((P = (0, Z.jsx)(`h3`, {
        className: `min-w-0 truncate text-sm leading-5 font-medium text-default`,
        children: c.title,
      })),
      (t[27] = c.title),
      (t[28] = P));
  let F = a && `opacity-100`,
    I;
  t[29] === F
    ? (I = t[30])
    : ((I = m(
        `flex items-center gap-1 opacity-0 transition-opacity duration-basic group-focus-within/timeline:opacity-100 group-hover/timeline:opacity-100`,
        F,
      )),
      (t[29] = F),
      (t[30] = I));
  let L;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Z.jsx)(C, {
        id: `settings.chronicle.history.revealMemoryFile`,
        defaultMessage: `Reveal in Finder`,
        description: `Tooltip for revealing a Computer history memory file in Finder`,
      })),
      (t[31] = L))
    : (L = t[31]);
  let R;
  t[32] !== h || t[33] !== c.title
    ? ((R = h.formatMessage(
        {
          id: `settings.chronicle.history.revealMemoryFileAriaLabel`,
          defaultMessage: `Reveal {title} in Finder`,
          description: `Accessible label for revealing a Computer history memory file in Finder`,
        },
        { title: c.title },
      )),
      (t[32] = h),
      (t[33] = c.title),
      (t[34] = R))
    : (R = t[34]);
  let z;
  t[35] === c.memoryFilePath
    ? (z = t[36])
    : ((z = (e) => {
        (e.currentTarget.blur(),
          Le({ cwd: null, path: c.memoryFilePath, target: `fileManager` }));
      }),
      (t[35] = c.memoryFilePath),
      (t[36] = z));
  let B;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, Z.jsx)(se, {
        "aria-hidden": !0,
        className: `icon-2xs shrink-0`,
      })),
      (t[37] = B))
    : (B = t[37]);
  let V;
  t[38] !== o || t[39] !== R || t[40] !== z
    ? ((V = (0, Z.jsx)(te, {
        tooltipContent: L,
        children: (0, Z.jsx)(x, {
          color: `ghost`,
          size: `default`,
          radius: `large`,
          className: `size-5.5 shrink-0 justify-center`,
          disabled: o,
          "aria-label": R,
          onClick: z,
          children: B,
        }),
      })),
      (t[38] = o),
      (t[39] = R),
      (t[40] = z),
      (t[41] = V))
    : (V = t[41]);
  let ne = !a && void 0,
    re;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, Z.jsx)(C, {
        id: `settings.chronicle.history.deleteItemTooltip`,
        defaultMessage: `Delete`,
        description: `Tooltip for deleting a Computer history item`,
      })),
      (t[42] = re))
    : (re = t[42]);
  let ie = a ? `danger` : `ghost`,
    H = a ? `w-14` : `w-5.5`,
    ae;
  t[43] === H
    ? (ae = t[44])
    : ((ae = m(rn.timelineDelete, `h-5.5 shrink-0 justify-center`, H)),
      (t[43] = H),
      (t[44] = ae));
  let oe = a ? `true` : void 0,
    U;
  t[45] !== h || t[46] !== a || t[47] !== c.title
    ? ((U = a
        ? h.formatMessage(
            {
              id: `settings.chronicle.history.confirmDeleteItem`,
              defaultMessage: `Confirm delete {title}`,
              description: `Accessible label for confirming deletion of a Computer history item`,
            },
            { title: c.title },
          )
        : h.formatMessage(
            {
              id: `settings.chronicle.history.deleteItem`,
              defaultMessage: `Delete {title}`,
              description: `Accessible label for deleting a Computer history item`,
            },
            { title: c.title },
          )),
      (t[45] = h),
      (t[46] = a),
      (t[47] = c.title),
      (t[48] = U))
    : (U = t[48]);
  let W;
  t[49] !== a || t[50] !== d || t[51] !== u
    ? ((W = () => {
        if (!a) {
          (pe(), d(!0));
          return;
        }
        (d(!1), u());
      }),
      (t[49] = a),
      (t[50] = d),
      (t[51] = u),
      (t[52] = W))
    : (W = t[52]);
  let G;
  t[53] === a
    ? (G = t[54])
    : ((G = a
        ? (0, Z.jsx)(C, {
            id: `settings.chronicle.history.confirmDelete`,
            defaultMessage: `Delete`,
            description: `Inline confirmation for deleting a Computer history item`,
          })
        : (0, Z.jsx)(Ke, {
            "aria-hidden": !0,
            className: `icon-2xs shrink-0`,
          })),
      (t[53] = a),
      (t[54] = G));
  let K;
  t[55] !== o ||
  t[56] !== ie ||
  t[57] !== ae ||
  t[58] !== oe ||
  t[59] !== U ||
  t[60] !== W ||
  t[61] !== G
    ? ((K = (0, Z.jsx)(x, {
        color: ie,
        size: `default`,
        radius: `large`,
        className: ae,
        "data-chronicle-delete-confirming": oe,
        disabled: o,
        "aria-label": U,
        onClick: W,
        children: G,
      })),
      (t[55] = o),
      (t[56] = ie),
      (t[57] = ae),
      (t[58] = oe),
      (t[59] = U),
      (t[60] = W),
      (t[61] = G),
      (t[62] = K))
    : (K = t[62]);
  let q;
  t[63] !== a || t[64] !== ne || t[65] !== K
    ? ((q = (0, Z.jsx)(te, {
        disableHoverOpen: a,
        open: ne,
        tooltipContent: re,
        children: K,
      })),
      (t[63] = a),
      (t[64] = ne),
      (t[65] = K),
      (t[66] = q))
    : (q = t[66]);
  let J;
  t[67] !== I || t[68] !== V || t[69] !== q
    ? ((J = (0, Z.jsxs)(`div`, { className: I, children: [V, q] })),
      (t[67] = I),
      (t[68] = V),
      (t[69] = q),
      (t[70] = J))
    : (J = t[70]);
  let ce;
  t[71] !== P || t[72] !== J
    ? ((ce = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-2`,
        children: [P, J],
      })),
      (t[71] = P),
      (t[72] = J),
      (t[73] = ce))
    : (ce = t[73]);
  let le;
  t[74] === c.description
    ? (le = t[75])
    : ((le = (0, Z.jsx)(`p`, {
        className: `mt-[3px] text-[13px] leading-5 text-secondary`,
        children: c.description,
      })),
      (t[74] = c.description),
      (t[75] = le));
  let ue;
  t[76] !== i ||
  t[77] !== s ||
  t[78] !== c.applications ||
  t[79] !== l ||
  t[80] !== f ||
  t[81] !== p
    ? ((ue =
        c.applications.length > 0
          ? (0, Z.jsx)(`div`, {
              className: `mt-2 flex flex-wrap items-center gap-[9px]`,
              children: c.applications.map((e) =>
                (0, Z.jsx)(
                  fn,
                  {
                    application: e,
                    highlightedApplication: i,
                    isUpdatingApplication: s,
                    settings: p,
                    onApplicationObservedChange: l,
                    onHighlightApplication: f,
                  },
                  e.bundleIdentifier,
                ),
              ),
            })
          : null),
      (t[76] = i),
      (t[77] = s),
      (t[78] = c.applications),
      (t[79] = l),
      (t[80] = f),
      (t[81] = p),
      (t[82] = ue))
    : (ue = t[82]);
  let de;
  t[83] !== c.memoryFilePath || t[84] !== c.suggestion
    ? ((de =
        c.suggestion == null
          ? null
          : (0, Z.jsx)(dn, {
              suggestion: c.suggestion,
              memoryFilePath: c.memoryFilePath,
            })),
      (t[83] = c.memoryFilePath),
      (t[84] = c.suggestion),
      (t[85] = de))
    : (de = t[85]);
  let fe;
  t[86] !== ce || t[87] !== le || t[88] !== ue || t[89] !== de
    ? ((fe = (0, Z.jsxs)(`div`, { className: N, children: [ce, le, ue, de] })),
      (t[86] = ce),
      (t[87] = le),
      (t[88] = ue),
      (t[89] = de),
      (t[90] = fe))
    : (fe = t[90]);
  let me;
  return (
    t[91] !== D || t[92] !== M || t[93] !== v || t[94] !== fe
      ? ((me = (0, Z.jsxs)(`article`, { className: v, children: [D, M, fe] })),
        (t[91] = D),
        (t[92] = M),
        (t[93] = v),
        (t[94] = fe),
        (t[95] = me))
      : (me = t[95]),
    me
  );
}
function un(e) {
  let t = (0, yn.c)(8),
    { disabled: n } = e,
    r = k(),
    i = He(),
    a;
  t[0] !== r || t[1] !== i
    ? ((a = () => {
        let e = [
            Q.todayTasksPrompt,
            Q.standupPrompt,
            Q.findDocumentPrompt,
            Q.followUpsPrompt,
            Q.roastBehaviorPrompt,
            Q.distractionsPrompt,
            Q.dailyFeedbackPrompt,
            Q.writingStylePrompt,
            Q.writingStyleSkillPrompt,
            Q.keyboardShortcutsPrompt,
            Q.aiOpportunitiesPrompt,
            Q.commonPhrasePrompt,
            Q.focusPatternsPrompt,
            Q.resumeWorkPrompt,
          ],
          t = e[Math.floor(Math.random() * e.length)];
        t != null &&
          i({
            prefillPrompt: Ie({
              defaultPrompt: r.formatMessage(t),
              pluginDisplayName: r.formatMessage(Ze),
              pluginId: `${J}@${G}`,
            }),
          });
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a))
    : (a = t[2]);
  let o, s;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Z.jsx)(y, { asset: h })),
      (s = (0, Z.jsx)(C, {
        id: `settings.chronicle.history.askAboutHistory`,
        defaultMessage: `Ask about your history`,
        description: `Button for starting a conversation about Computer history`,
      })),
      (t[3] = o),
      (t[4] = s))
    : ((o = t[3]), (s = t[4]));
  let c;
  return (
    t[5] !== n || t[6] !== a
      ? ((c = (0, Z.jsxs)(x, {
          color: `outline`,
          size: `toolbar`,
          radius: `large`,
          disabled: n,
          onClick: a,
          children: [o, s],
        })),
        (t[5] = n),
        (t[6] = a),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function dn(e) {
  let t = (0, yn.c)(19),
    { memoryFilePath: n, suggestion: r } = e,
    i = k(),
    a = He(),
    o;
  t[0] === r.type
    ? (o = t[1])
    : ((o = (0, Z.jsx)(`div`, {
        className: `text-sm leading-5 font-medium text-default`,
        children:
          r.type === `skill`
            ? (0, Z.jsx)(C, {
                id: `settings.chronicle.history.suggestedSkill`,
                defaultMessage: `Suggested skill`,
                description: `Heading for a reusable skill suggested from Computer history`,
              })
            : (0, Z.jsx)(C, {
                id: `settings.chronicle.history.suggestedAutomation`,
                defaultMessage: `Suggested automation`,
                description: `Heading for an automation suggested from Computer history`,
              }),
      })),
      (t[0] = r.type),
      (t[1] = o));
  let s;
  t[2] === r.description
    ? (s = t[3])
    : ((s = (0, Z.jsx)(`p`, {
        className: `mt-1 text-sm leading-5 text-secondary`,
        children: r.description,
      })),
      (t[2] = r.description),
      (t[3] = s));
  let c;
  t[4] !== i || t[5] !== n || t[6] !== a || t[7] !== r
    ? ((c = () =>
        a({
          prefillPrompt: Ye({ intl: i, memoryFilePath: n, suggestion: r }),
        })),
      (t[4] = i),
      (t[5] = n),
      (t[6] = a),
      (t[7] = r),
      (t[8] = c))
    : (c = t[8]);
  let l;
  t[9] !== r.name || t[10] !== r.type
    ? ((l =
        r.type === `skill`
          ? (0, Z.jsx)(C, {
              id: `settings.chronicle.history.createSuggestedSkill`,
              defaultMessage: `Create {name} skill`,
              description: `Action to create the named reusable skill suggested from Computer history`,
              values: { name: r.name },
            })
          : (0, Z.jsx)(C, {
              id: `settings.chronicle.history.createSuggestedAutomation`,
              defaultMessage: `Create {name} automation`,
              description: `Action to create the named automation suggested from Computer history`,
              values: { name: r.name },
            })),
      (t[9] = r.name),
      (t[10] = r.type),
      (t[11] = l))
    : (l = t[11]);
  let u;
  t[12] !== c || t[13] !== l
    ? ((u = (0, Z.jsx)(`button`, {
        className: `mt-1 cursor-interaction text-sm leading-5 font-medium text-info underline-offset-2 hover:underline hover:brightness-95`,
        type: `button`,
        onClick: c,
        children: l,
      })),
      (t[12] = c),
      (t[13] = l),
      (t[14] = u))
    : (u = t[14]);
  let d;
  return (
    t[15] !== o || t[16] !== s || t[17] !== u
      ? ((d = (0, Z.jsxs)(`div`, {
          className: `mt-3 rounded-lg bg-text/5 px-3 py-2`,
          children: [o, s, u],
        })),
        (t[15] = o),
        (t[16] = s),
        (t[17] = u),
        (t[18] = d))
      : (d = t[18]),
    d
  );
}
function fn(e) {
  let t = (0, yn.c)(46),
    {
      application: n,
      highlightedApplication: r,
      isUpdatingApplication: i,
      onApplicationObservedChange: a,
      onHighlightApplication: o,
      settings: s,
    } = e,
    c = k(),
    [l, u] = (0, bn.useState)(!1),
    d;
  t[0] !== n.bundleIdentifier || t[1] !== s
    ? ((d = s == null || lt(s, n.bundleIdentifier)),
      (t[0] = n.bundleIdentifier),
      (t[1] = s),
      (t[2] = d))
    : (d = t[2]);
  let f = d,
    p = s == null || i,
    h;
  t[3] !== n.bundleIdentifier || t[4] !== p || t[5] !== o
    ? ((h = (e) => {
        if (p) {
          (u(!1), o(null));
          return;
        }
        (u(e), o(e ? n.bundleIdentifier : null));
      }),
      (t[3] = n.bundleIdentifier),
      (t[4] = p),
      (t[5] = o),
      (t[6] = h))
    : (h = t[6]);
  let g;
  t[7] !== n.displayName || t[8] !== c
    ? ((g = c.formatMessage(
        {
          id: `settings.chronicle.history.openApplicationMenu`,
          defaultMessage: `Open {app} menu`,
          description: `Accessible label for opening a timeline application menu`,
        },
        { app: n.displayName },
      )),
      (t[7] = n.displayName),
      (t[8] = c),
      (t[9] = g))
    : (g = t[9]);
  let _ = !f && `grayscale`,
    v = r != null && r !== n.bundleIdentifier && `opacity-40`,
    y;
  t[10] !== _ || t[11] !== v
    ? ((y = m(
        `size-5 overflow-hidden rounded-[5px] transition-opacity duration-[120ms] ease-in-out aria-disabled:!opacity-100`,
        _,
        v,
      )),
      (t[10] = _),
      (t[11] = v),
      (t[12] = y))
    : (y = t[12]);
  let b;
  t[13] !== n.bundleIdentifier || t[14] !== p || t[15] !== o
    ? ((b = () => {
        p || o(n.bundleIdentifier);
      }),
      (t[13] = n.bundleIdentifier),
      (t[14] = p),
      (t[15] = o),
      (t[16] = b))
    : (b = t[16]);
  let x;
  t[17] !== o || t[18] !== l
    ? ((x = () => {
        l || o(null);
      }),
      (t[17] = o),
      (t[18] = l),
      (t[19] = x))
    : (x = t[19]);
  let S;
  t[20] !== n.displayName || t[21] !== n.iconDataURL
    ? ((S =
        n.iconDataURL == null
          ? (0, Z.jsx)(`span`, {
              className: `flex size-full items-center justify-center bg-text/5 text-[10px] font-medium text-secondary`,
              children: n.displayName.slice(0, 1),
            })
          : (0, Z.jsx)(`img`, {
              className: `size-full object-contain`,
              src: n.iconDataURL,
              alt: ``,
            })),
      (t[20] = n.displayName),
      (t[21] = n.iconDataURL),
      (t[22] = S))
    : (S = t[22]);
  let w;
  t[23] !== g || t[24] !== y || t[25] !== b || t[26] !== x || t[27] !== S
    ? ((w = (0, Z.jsx)(`button`, {
        "aria-label": g,
        className: y,
        type: `button`,
        onMouseEnter: b,
        onMouseLeave: x,
        children: S,
      })),
      (t[23] = g),
      (t[24] = y),
      (t[25] = b),
      (t[26] = x),
      (t[27] = S),
      (t[28] = w))
    : (w = t[28]);
  let T;
  t[29] !== n || t[30] !== f || t[31] !== a
    ? ((T = () => a(n, !f)), (t[29] = n), (t[30] = f), (t[31] = a), (t[32] = T))
    : (T = t[32]);
  let E;
  t[33] !== n.displayName || t[34] !== f
    ? ((E = f
        ? (0, Z.jsx)(C, {
            id: `settings.chronicle.history.excludeApplication`,
            defaultMessage: `Exclude {app} from future history`,
            description: `Timeline app action that excludes the app from future Computer history`,
            values: { app: n.displayName },
          })
        : (0, Z.jsx)(C, {
            id: `settings.chronicle.history.includeApplication`,
            defaultMessage: `Include {app} in future history`,
            description: `Timeline app action that includes the app in future Computer history`,
            values: { app: n.displayName },
          })),
      (t[33] = n.displayName),
      (t[34] = f),
      (t[35] = E))
    : (E = t[35]);
  let D;
  t[36] !== i || t[37] !== T || t[38] !== E
    ? ((D = (0, Z.jsx)(ie.Item, { disabled: i, onSelect: T, children: E })),
      (t[36] = i),
      (t[37] = T),
      (t[38] = E),
      (t[39] = D))
    : (D = t[39]);
  let O;
  return (
    t[40] !== p || t[41] !== l || t[42] !== w || t[43] !== D || t[44] !== h
      ? ((O = (0, Z.jsx)(me, {
          align: `start`,
          contentClassName: `!w-max !min-w-[180px]`,
          disabled: p,
          open: l,
          sideOffset: 6,
          onOpenChange: h,
          triggerButton: w,
          children: D,
        })),
        (t[40] = p),
        (t[41] = l),
        (t[42] = w),
        (t[43] = D),
        (t[44] = h),
        (t[45] = O))
      : (O = t[45]),
    O
  );
}
function pn(e) {
  let t = (0, yn.c)(10),
    { disabled: n, onRequest: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = [
        [
          (0, Z.jsx)(
            C,
            {
              id: `settings.chronicle.history.clearTenMinutes`,
              defaultMessage: `Clear last 10 minutes`,
              description: `Clear Computer history range option`,
            },
            `last_ten_minutes`,
          ),
          `last_ten_minutes`,
        ],
        [
          (0, Z.jsx)(
            C,
            {
              id: `settings.chronicle.history.clearHour`,
              defaultMessage: `Clear last hour`,
              description: `Clear Computer history range option`,
            },
            `last_hour`,
          ),
          `last_hour`,
        ],
        [
          (0, Z.jsx)(
            C,
            {
              id: `settings.chronicle.history.clearDay`,
              defaultMessage: `Clear last day`,
              description: `Clear Computer history range option`,
            },
            `last_day`,
          ),
          `last_day`,
        ],
        [
          (0, Z.jsx)(
            C,
            {
              id: `settings.chronicle.history.clearAll`,
              defaultMessage: `Clear all`,
              description: `Clear all Computer history range option`,
            },
            `all`,
          ),
          `all`,
        ],
      ]),
      (t[0] = i))
    : (i = t[0]);
  let a = i,
    o;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Z.jsx)(C, {
        id: `settings.chronicle.history.clear`,
        defaultMessage: `Clear history`,
        description: `Clear Computer history menu button`,
      })),
      (t[1] = o))
    : (o = t[1]);
  let s;
  t[2] === n
    ? (s = t[3])
    : ((s = (0, Z.jsx)(Ae, { disabled: n, children: o })),
      (t[2] = n),
      (t[3] = s));
  let c;
  t[4] === r
    ? (c = t[5])
    : ((c = a.map((e) => {
        let [t, n] = e;
        return (0, Z.jsx)(
          ie.Item,
          {
            className: n === `all` ? `!text-chart-red` : void 0,
            onSelect: () => r({ scope: n, interval: null }),
            children: t,
          },
          n,
        );
      })),
      (t[4] = r),
      (t[5] = c));
  let l;
  return (
    t[6] !== n || t[7] !== s || t[8] !== c
      ? ((l = (0, Z.jsx)(me, {
          align: `end`,
          contentWidth: `menu`,
          disabled: n,
          triggerButton: s,
          children: c,
        })),
        (t[6] = n),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function mn(e) {
  let t = (0, yn.c)(4),
    { item: n } = e,
    r = k(),
    i = new Date(n.interval.startMs);
  if (n.summaryLevel === `ten_minute`)
    return (0, Z.jsx)(Z.Fragment, {
      children: r.formatTime(i, { hour: `numeric`, minute: `2-digit` }),
    });
  let a = i.getHours();
  if (a >= 4 && a < 10) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(C, {
            id: `settings.chronicle.history.morning`,
            defaultMessage: `Morning`,
            description: `Morning label for a six-hour Computer history summary`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (a >= 10 && a < 16) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(C, {
            id: `settings.chronicle.history.afternoon`,
            defaultMessage: `Afternoon`,
            description: `Afternoon label for a six-hour Computer history summary`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (a >= 16 && a < 22) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(C, {
            id: `settings.chronicle.history.evening`,
            defaultMessage: `Evening`,
            description: `Evening label for a six-hour Computer history summary`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let o;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((o = (0, Z.jsx)(C, {
          id: `settings.chronicle.history.overnight`,
          defaultMessage: `Overnight`,
          description: `Overnight label for a six-hour Computer history summary`,
        })),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function hn(e, t) {
  let n = { hour: `numeric`, minute: `2-digit` },
    r = t.formatTime(new Date(e.interval.startMs), n),
    i = t.formatTime(new Date(e.interval.endMs), n);
  return t.formatMessage(
    {
      id: `settings.chronicle.history.timeRange`,
      defaultMessage: `{start} – {end}`,
      description: `Local time range for a Computer history item`,
    },
    { start: r, end: i },
  );
}
function gn(e) {
  let t = (0, yn.c)(7),
    { label: n } = e,
    r = k();
  if (n.kind === `today`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(C, {
            id: `settings.chronicle.history.today`,
            defaultMessage: `Today`,
            description: `Computer history group label for today`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n.kind === `yesterday`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(C, {
            id: `settings.chronicle.history.yesterday`,
            defaultMessage: `Yesterday`,
            description: `Computer history group label for yesterday`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let i;
  t[2] !== r || t[3] !== n.date
    ? ((i = r.formatDate(n.date, {
        weekday: `long`,
        month: `long`,
        day: `numeric`,
      })),
      (t[2] = r),
      (t[3] = n.date),
      (t[4] = i))
    : (i = t[4]);
  let a;
  return (
    t[5] === i
      ? (a = t[6])
      : ((a = (0, Z.jsx)(Z.Fragment, { children: i })), (t[5] = i), (t[6] = a)),
    a
  );
}
function _n(e, t) {
  let n = new Map();
  for (let t of e) {
    let e = new Date(t.interval.startMs),
      r = `${e.getFullYear()}-${e.getMonth()}-${e.getDate()}`,
      i = n.get(r) ?? [];
    (i.push(t), n.set(r, i));
  }
  let r = new Date(t);
  return (
    r.setDate(t.getDate() - 1),
    [...n.entries()].flatMap(([e, n]) => {
      let i = n[0];
      if (i == null) return [];
      let a = new Date(i.interval.startMs),
        o;
      return (
        (o = vn(a, t)
          ? { kind: `today` }
          : vn(a, r)
            ? { kind: `yesterday` }
            : { kind: `date`, date: a }),
        [{ key: e, label: o, items: n }]
      );
    })
  );
}
function vn(e, t) {
  return (
    e.getFullYear() === t.getFullYear() &&
    e.getMonth() === t.getMonth() &&
    e.getDate() === t.getDate()
  );
}
var yn, bn, Z, Q;
function xn() {
  return (xn = e(() => {
    ((yn = _e()),
      F(),
      b(),
      i(),
      N(),
      K(),
      be(),
      (bn = H()),
      T(),
      Qe(),
      Xe(),
      E(),
      he(),
      O(),
      j(),
      D(),
      ge(),
      We(),
      Ee(),
      re(),
      Ge(),
      Oe(),
      _(),
      Be(),
      ke(),
      u(),
      vt(),
      nt(),
      an(),
      (Z = W()),
      (Q = s({
        todayTasksPrompt: {
          id: `settings.chronicle.history.todayTasksPrompt`,
          defaultMessage: `Give me a list of tasks I’ve worked on today and their status`,
          description: `Suggested conversation prompt asking about today's tasks and their status`,
        },
        standupPrompt: {
          id: `settings.chronicle.history.standupPrompt`,
          defaultMessage: `Prepare a summary of what I did yesterday for standup`,
          description: `Suggested conversation prompt requesting a standup summary from yesterday's Computer history`,
        },
        findDocumentPrompt: {
          id: `settings.chronicle.history.findDocumentPrompt`,
          defaultMessage: `Where can I find the proposal document I was looking for earlier today?`,
          description: `Suggested conversation prompt asking to locate a recently edited document`,
        },
        followUpsPrompt: {
          id: `settings.chronicle.history.followUpsPrompt`,
          defaultMessage: `Who contacted me today that I need to follow up with?`,
          description: `Suggested conversation prompt asking who contacted the user today and needs a follow-up`,
        },
        roastBehaviorPrompt: {
          id: `settings.chronicle.history.roastBehaviorPrompt`,
          defaultMessage: `Roast my computer behavior`,
          description: `Suggested conversation prompt requesting a humorous critique of the user's computer activity`,
        },
        distractionsPrompt: {
          id: `settings.chronicle.history.distractionsPrompt`,
          defaultMessage: `How often do I get distracted, and what usually pulls me off task?`,
          description: `Suggested conversation prompt asking how frequently the user gets distracted and what causes those distractions`,
        },
        dailyFeedbackPrompt: {
          id: `settings.chronicle.history.dailyFeedbackPrompt`,
          defaultMessage: `Give me feedback on how I operate day to day`,
          description: `Suggested conversation prompt requesting feedback on the user's everyday work habits`,
        },
        writingStylePrompt: {
          id: `settings.chronicle.history.writingStylePrompt`,
          defaultMessage: `Analyse the writing samples you have from me and describe my writing style with examples and guidelines`,
          description: `Suggested conversation prompt asking to analyze the user's writing style from Computer history`,
        },
        writingStyleSkillPrompt: {
          id: `settings.chronicle.history.writingStyleSkillPrompt`,
          defaultMessage: `Create a reusable skill that writes like me`,
          description: `Suggested conversation prompt asking to create a reusable skill that matches the user's writing style`,
        },
        keyboardShortcutsPrompt: {
          id: `settings.chronicle.history.keyboardShortcutsPrompt`,
          defaultMessage: `What keyboard shortcuts do I use most? And which should I be using more?`,
          description: `Suggested conversation prompt asking about frequently used keyboard shortcuts and shortcuts the user should use more often`,
        },
        aiOpportunitiesPrompt: {
          id: `settings.chronicle.history.aiOpportunitiesPrompt`,
          defaultMessage: `Where am I being ineffective, and what should I be using AI for instead?`,
          description: `Suggested conversation prompt asking how the user could improve their productivity by using artificial intelligence`,
        },
        commonPhrasePrompt: {
          id: `settings.chronicle.history.commonPhrasePrompt`,
          defaultMessage: `What is my most commonly used phrase?`,
          description: `Suggested conversation prompt asking which phrase the user repeats most frequently in their computer activity`,
        },
        focusPatternsPrompt: {
          id: `settings.chronicle.history.focusPatternsPrompt`,
          defaultMessage: `How do I split my time between focused work, switching tabs, and returning to unfinished tasks?`,
          description: `Suggested conversation prompt asking about focused work and task-switching patterns`,
        },
        resumeWorkPrompt: {
          id: `settings.chronicle.history.resumeWorkPrompt`,
          defaultMessage: `What was I working on before my last break?`,
          description: `Suggested conversation prompt asking to resume previous work`,
        },
      })));
  }))();
}
function Sn() {
  let e = (0, Cn.c)(5),
    t = de(f),
    n = ce(ye.chronicleMenuBarIndicatorEnabled),
    r = S(),
    i;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, wn.jsx)(C, {
        id: `settings.chronicle.showIndicatorInMenuBar`,
        defaultMessage: `Show indicator in menu bar`,
        description: `Label for showing the Computer history recording dot beside the app's macOS menu bar icon`,
      })),
      (e[0] = i))
    : (i = e[0]);
  let a;
  return (
    e[1] !== n || e[2] !== r || e[3] !== t
      ? ((a = (0, wn.jsx)(w, {
          className: `select-none`,
          label: i,
          control: (e) =>
            (0, wn.jsx)(fe, {
              ...e,
              checked: n,
              disabled: r,
              onChange: (e) => {
                c(t, ye.chronicleMenuBarIndicatorEnabled, e).catch(() => {
                  t.get(z).danger(
                    (0, wn.jsx)(C, {
                      id: `settings.chronicle.showIndicatorInMenuBarError`,
                      defaultMessage: `Computer history indicator visibility could not be updated`,
                      description: `Toast shown when saving the Computer history menu bar indicator visibility preference fails`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `settings.chronicle.showIndicatorInMenuBarError`,
                      },
                    },
                  );
                });
              },
            }),
        })),
        (e[1] = n),
        (e[2] = r),
        (e[3] = t),
        (e[4] = a))
      : (a = e[4]),
    a
  );
}
var Cn, wn;
function Tn() {
  return (Tn = e(() => {
    ((Cn = _e()), K(), be(), T(), j(), q(), _(), o(), d(), (wn = W()));
  }))();
}
function En() {
  let e = (0, jn.c)(68),
    r = de(f),
    { selectedHostId: i } = De(),
    { data: o, isLoading: s } = ne(le, i),
    [c, l] = (0, Mn.useState)(!1),
    [u, d] = (0, Mn.useState)(!1),
    [p, m] = (0, Mn.useState)(!1),
    [h, g] = (0, Mn.useState)(!1),
    [_, v] = (0, Mn.useState)(!1),
    [y, b] = (0, Mn.useState)(null),
    x = t.chronicle,
    S = o?.config,
    w;
  e[0] === S ? (w = e[1]) : ((w = R(S, `chronicle`)), (e[0] = S), (e[1] = w));
  let T = w === !0,
    E;
  e[2] === T ? (E = e[3]) : ((E = { enabled: T }), (e[2] = T), (e[3] = E));
  let { data: D, dataUpdatedAt: O, errorUpdatedAt: k, isError: ee } = xe(ut, E),
    j = xe(dt),
    M = ne(Ct, i),
    N = ne(bt, i),
    { isLoading: P } = ne(A, i),
    F = ne(Et, i),
    L;
  e[4] === i ? (L = e[5]) : ((L = { hostId: i }), (e[4] = i), (e[5] = L));
  let te = a(L),
    B = et(i),
    V = xe(rt),
    re = j.isPending && j.variables?.enabled === !0,
    ie = D ?? V.data ?? j.data,
    H = re || V.isPending || ie?.activationState === `starting`,
    oe = re || (ie?.enabled ?? T),
    U = M && N,
    W = oe && (F || !U),
    G = ee || k > O,
    K = x == null || s || j.isPending || V.isPending,
    q = K || !U,
    J;
  x == null
    ? (J = `service-unavailable`)
    : s
      ? (J = `configuration-loading`)
      : M
        ? P
          ? (J = `memory-feature-loading`)
          : N || (J = `memory-feature-unavailable`)
        : (J = `configuration-unavailable`);
  let se;
  e[6] !== T || e[7] !== r || e[8] !== D?.enabled
    ? ((se = () => {
        D?.enabled === !1 &&
          T &&
          (n(r.queryClient, ae), n(r.queryClient, [`user-saved-config`]));
      }),
      (e[6] = T),
      (e[7] = r),
      (e[8] = D?.enabled),
      (e[9] = se))
    : (se = e[9]);
  let ce = D?.enabled,
    ue;
  (e[10] !== T || e[11] !== r || e[12] !== ce
    ? ((ue = [T, r, ce]), (e[10] = T), (e[11] = r), (e[12] = ce), (e[13] = ue))
    : (ue = e[13]),
    (0, Mn.useEffect)(se, ue));
  let fe;
  e[14] !== r || e[15] !== i || e[16] !== j
    ? ((fe = (e) => {
        j.mutate(
          { enabled: e, hostId: i },
          {
            onSuccess: (t) => {
              e &&
                !t.enabled &&
                r.get(z).danger(
                  (0, $.jsx)(C, {
                    id: `settings.chronicle.permissionsDeniedToast`,
                    defaultMessage: `Computer history wasn’t turned on because required permissions weren’t granted`,
                    description: `Toast shown when Computer history setup is closed before required permissions are granted`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `settings.chronicle.permissionsDeniedToast`,
                    },
                  },
                );
            },
            onError: () => {
              r.get(z)[e ? `warning` : `danger`](
                e
                  ? (0, $.jsx)(C, {
                      id: `settings.chronicle.enableErrorToast`,
                      defaultMessage: `Computer history could not be turned on. Restart ChatGPT, and try again`,
                      description: `Toast shown when Computer history enablement fails, suggesting the user restart ChatGPT`,
                    })
                  : (0, $.jsx)(C, {
                      id: `settings.chronicle.disableErrorToast`,
                      defaultMessage: `Computer history could not be turned off`,
                      description: `Toast shown when Computer history disablement fails`,
                    }),
                {
                  errorAnalytics: {
                    toastId: `settings.chronicle.disableErrorToast`,
                  },
                },
              );
            },
          },
        );
      }),
      (e[14] = r),
      (e[15] = i),
      (e[16] = j),
      (e[17] = fe))
    : (fe = e[17]);
  let pe = fe,
    me;
  e[18] !== V || e[19] !== r
    ? ((me = () => {
        V.mutate(void 0, {
          onError: () => {
            r.get(z).danger(
              (0, $.jsx)(C, {
                id: `settings.chronicle.retryActivationErrorToast`,
                defaultMessage: `Computer history could not be resumed`,
                description: `Toast shown when retrying Computer history activation fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `settings.chronicle.retryActivationErrorToast`,
                },
              },
            );
          },
        });
      }),
      (e[18] = V),
      (e[19] = r),
      (e[20] = me))
    : (me = e[20]);
  let he = me,
    ge;
  e[21] !== F || e[22] !== pe
    ? ((ge = () => {
        F ? pe(!0) : d(!0);
      }),
      (e[21] = F),
      (e[22] = pe),
      (e[23] = ge))
    : (ge = e[23]);
  let _e = ge,
    ve;
  e[24] !== he ||
  e[25] !== r ||
  e[26] !== i ||
  e[27] !== pe ||
  e[28] !== te ||
  e[29] !== B
    ? ((ve = async () => {
        x != null &&
          (m(!0),
          await (async () => {
            try {
              let e = await jt({
                enableMemories: () =>
                  yt(r, {
                    hostId: i,
                    setMemoryFeatureEnabled: () =>
                      te.mutateAsync({ featureName: I, enabled: !0 }),
                    writeMemoryConfig: (e) => B.mutateAsync({ edits: e }),
                  }),
                getChronicleState: () => x.getState(),
              });
              d(!1);
              bb156: switch (e) {
                case `already_active`:
                  break bb156;
                case `enable_required`:
                  pe(!0);
                  break bb156;
                case `retry_required`:
                  he();
              }
            } catch {
              r.get(z).danger(
                (0, $.jsx)(C, {
                  id: `settings.chronicle.enableMemoriesErrorToast`,
                  defaultMessage: `Memories could not be turned on`,
                  description: `Toast shown when enabling Memories for Computer history fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `settings.chronicle.enableMemoriesErrorToast`,
                  },
                },
              );
            }
          })().finally(() => {
            m(!1);
          }));
      }),
      (e[24] = he),
      (e[25] = r),
      (e[26] = i),
      (e[27] = pe),
      (e[28] = te),
      (e[29] = B),
      (e[30] = ve))
    : (ve = e[30]);
  let ye = ve,
    be;
  e[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, $.jsx)(Re, { slug: `chronicle` })), (e[31] = be))
    : (be = e[31]);
  let Se;
  e[32] !== H ||
  e[33] !== K ||
  e[34] !== ie ||
  e[35] !== G ||
  e[36] !== q ||
  e[37] !== J ||
  e[38] !== he ||
  e[39] !== r ||
  e[40] !== pe ||
  e[41] !== W
    ? ((Se = W
        ? (0, $.jsx)(Dn, {
            activationInProgress: H,
            currentState: ie,
            isServiceUnavailable: G,
            onClearRequest: b,
            onOpenPermissions: () => {
              (r.query.invalidate(st), g(!0));
            },
            onRetryActivation: he,
            onToggle: pe,
            toggleDisabled: K,
          })
        : (0, $.jsx)(Vt, {
            disabled: q,
            disabledReason: J,
            onTurnOn: () => l(!0),
          })),
      (e[32] = H),
      (e[33] = K),
      (e[34] = ie),
      (e[35] = G),
      (e[36] = q),
      (e[37] = J),
      (e[38] = he),
      (e[39] = r),
      (e[40] = pe),
      (e[41] = W),
      (e[42] = Se))
    : (Se = e[42]);
  let Ce;
  e[43] === _e
    ? (Ce = e[44])
    : ((Ce = () => {
        (l(!1), _e());
      }),
      (e[43] = _e),
      (e[44] = Ce));
  let we;
  e[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = () => {
        (l(!1), v(!0), g(!0));
      }),
      (e[45] = we))
    : (we = e[45]);
  let Te;
  e[46] !== c || e[47] !== Ce
    ? ((Te = (0, $.jsx)(Pt, {
        open: c,
        onOpenChange: l,
        onAllowAllApps: Ce,
        onCustomizeApps: we,
      })),
      (e[46] = c),
      (e[47] = Ce),
      (e[48] = Te))
    : (Te = e[48]);
  let Ee;
  e[49] === ye
    ? (Ee = e[50])
    : ((Ee = () => {
        ye();
      }),
      (e[49] = ye),
      (e[50] = Ee));
  let Oe;
  e[51] !== u || e[52] !== p || e[53] !== Ee
    ? ((Oe = (0, $.jsx)(Nt, {
        open: u,
        isPending: p,
        onOpenChange: d,
        onTurnOn: Ee,
      })),
      (e[51] = u),
      (e[52] = p),
      (e[53] = Ee),
      (e[54] = Oe))
    : (Oe = e[54]);
  let ke;
  e[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = (e) => {
        (g(e), e || v(!1));
      }),
      (e[55] = ke))
    : (ke = e[55]);
  let Ae = _ ? _e : void 0,
    je;
  e[56] !== h || e[57] !== Ae
    ? ((je = (0, $.jsx)(kt, { open: h, onOpenChange: ke, onSaved: Ae })),
      (e[56] = h),
      (e[57] = Ae),
      (e[58] = je))
    : (je = e[58]);
  let Me;
  e[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (e) => {
        e || b(null);
      }),
      (e[59] = Me))
    : (Me = e[59]);
  let Ne;
  e[60] === y
    ? (Ne = e[61])
    : ((Ne = (0, $.jsx)(kn, { request: y, onOpenChange: Me })),
      (e[60] = y),
      (e[61] = Ne));
  let Pe;
  return (
    e[62] !== Se || e[63] !== Te || e[64] !== Oe || e[65] !== je || e[66] !== Ne
      ? ((Pe = (0, $.jsxs)(Ve, { title: be, children: [Se, Te, Oe, je, Ne] })),
        (e[62] = Se),
        (e[63] = Te),
        (e[64] = Oe),
        (e[65] = je),
        (e[66] = Ne),
        (e[67] = Pe))
      : (Pe = e[67]),
    Pe
  );
}
function Dn(e) {
  let t = (0, jn.c)(46),
    {
      activationInProgress: n,
      currentState: r,
      isServiceUnavailable: i,
      onClearRequest: a,
      onOpenPermissions: o,
      onRetryActivation: s,
      onToggle: c,
      toggleDisabled: l,
    } = e,
    u = de(f),
    d = k(),
    { data: p } = xe(st),
    m;
  t[0] === p
    ? (m = t[1])
    : ((m = p == null ? null : ot(p)), (t[0] = p), (t[1] = m));
  let h = m,
    g =
      (h?.applicationBundleIdentifiers.length ?? 0) +
      (h?.urlDomains.length ?? 0),
    _ = xe(ct),
    v =
      r?.activationState === `waiting_for_permissions` ||
      (r?.recorderState === `stopped` && r.activationState === `idle`),
    y = i || r?.activationState === `failed`,
    b = n || v || y,
    S = l || _.isPending,
    T;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, $.jsx)(xt, {})), (t[2] = T))
    : (T = t[2]);
  let E;
  t[3] === y
    ? (E = t[4])
    : ((E = y
        ? (0, $.jsx)(C, {
            id: `settings.chronicle.unavailableWithLearnMore`,
            defaultMessage: `Computer history is temporarily unavailable. <learnMore>Learn more</learnMore>`,
            description: `Status shown when Codex cannot connect to Computer history, followed by a learn-more link`,
            values: { learnMore: On },
          })
        : (0, $.jsx)(Dt, {})),
      (t[3] = y),
      (t[4] = E));
  let D;
  t[5] !== n ||
  t[6] !== v ||
  t[7] !== S ||
  t[8] !== r?.recorderState ||
  t[9] !== s ||
  t[10] !== _ ||
  t[11] !== u ||
  t[12] !== b ||
  t[13] !== l
    ? ((D = b
        ? (0, $.jsx)(x, {
            color: `secondary`,
            radius: `large`,
            disabled: S,
            loading: n,
            onClick: s,
            children: n
              ? (0, $.jsx)(C, {
                  id: `settings.chronicle.activationInProgress`,
                  defaultMessage: `Resume`,
                  description: `Computer history action shown while activation is already in progress`,
                })
              : v
                ? (0, $.jsx)(C, {
                    id: `settings.chronicle.finishSetup`,
                    defaultMessage: `Finish setup`,
                    description: `Retry Computer history startup while waiting for permissions`,
                  })
                : (0, $.jsx)(C, {
                    id: `settings.chronicle.tryAgain`,
                    defaultMessage: `Try again`,
                    description: `Retry Computer history startup after a failure`,
                  }),
          })
        : r?.recorderState === `running` || r?.recorderState === `paused`
          ? (0, $.jsx)(x, {
              color: `secondary`,
              radius: `large`,
              disabled: l,
              loading: _.isPending,
              onClick: () =>
                _.mutate(r?.recorderState, {
                  onError: () => {
                    u.get(z).danger(
                      (0, $.jsx)(C, {
                        id: `settings.chronicle.pauseResumeErrorToast`,
                        defaultMessage: `Computer history could not be paused or resumed`,
                        description: `Toast shown when pausing or resuming Computer history fails`,
                      }),
                      {
                        errorAnalytics: {
                          toastId: `settings.chronicle.pauseResumeErrorToast`,
                        },
                      },
                    );
                  },
                }),
              children:
                r?.recorderState === `paused`
                  ? (0, $.jsx)(C, {
                      id: `settings.chronicle.resume`,
                      defaultMessage: `Resume`,
                      description: `Resume Computer history button`,
                    })
                  : (0, $.jsx)(C, {
                      id: `settings.chronicle.pause`,
                      defaultMessage: `Pause`,
                      description: `Pause Computer history button`,
                    }),
            })
          : null),
      (t[5] = n),
      (t[6] = v),
      (t[7] = S),
      (t[8] = r?.recorderState),
      (t[9] = s),
      (t[10] = _),
      (t[11] = u),
      (t[12] = b),
      (t[13] = l),
      (t[14] = D))
    : (D = t[14]);
  let O;
  t[15] === d
    ? (O = t[16])
    : ((O = d.formatMessage({
        id: `settings.chronicle.turnOffAriaLabel`,
        defaultMessage: `Turn off Computer history`,
        description: `Accessible label for the Computer history toggle`,
      })),
      (t[15] = d),
      (t[16] = O));
  let A;
  t[17] !== S || t[18] !== c || t[19] !== O
    ? ((A = (0, $.jsx)(fe, {
        checked: !0,
        disabled: S,
        ariaLabel: O,
        onChange: c,
      })),
      (t[17] = S),
      (t[18] = c),
      (t[19] = O),
      (t[20] = A))
    : (A = t[20]);
  let j;
  t[21] !== D || t[22] !== A
    ? ((j = (0, $.jsxs)(`div`, {
        className: `flex items-center gap-3`,
        children: [D, A],
      })),
      (t[21] = D),
      (t[22] = A),
      (t[23] = j))
    : (j = t[23]);
  let M;
  t[24] !== E || t[25] !== j
    ? ((M = (0, $.jsx)(w, { label: T, description: E, control: j })),
      (t[24] = E),
      (t[25] = j),
      (t[26] = M))
    : (M = t[26]);
  let N;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(Sn, {})), (t[27] = N))
    : (N = t[27]);
  let P, F;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, $.jsx)(At, {})),
      (F = (0, $.jsx)(St, {})),
      (t[28] = P),
      (t[29] = F))
    : ((P = t[28]), (F = t[29]));
  let I;
  t[30] === g
    ? (I = t[31])
    : ((I =
        g === 0
          ? (0, $.jsx)(C, {
              id: `settings.chronicle.permissions.choose`,
              defaultMessage: `Choose`,
              description: `Choose Computer history permissions button`,
            })
          : (0, $.jsx)(C, {
              id: `settings.chronicle.permissions.selectedCount`,
              defaultMessage: `{count} selected`,
              description: `Number of selected Computer history permission entries`,
              values: { count: g },
            })),
      (t[30] = g),
      (t[31] = I));
  let L;
  t[32] !== i || t[33] !== o || t[34] !== I
    ? ((L = (0, $.jsx)(w, {
        label: P,
        description: F,
        control: (0, $.jsx)(x, {
          color: `secondary`,
          size: `toolbar`,
          radius: `large`,
          disabled: i,
          onClick: o,
          children: I,
        }),
      })),
      (t[32] = i),
      (t[33] = o),
      (t[34] = I),
      (t[35] = L))
    : (L = t[35]);
  let R;
  t[36] !== L || t[37] !== M
    ? ((R = (0, $.jsx)(ze, {
        children: (0, $.jsx)(ze.Content, {
          children: (0, $.jsxs)(ee, { children: [M, N, L] }),
        }),
      })),
      (t[36] = L),
      (t[37] = M),
      (t[38] = R))
    : (R = t[38]);
  let te;
  t[39] !== i || t[40] !== a || t[41] !== p
    ? ((te = (0, $.jsx)(on, {
        isServiceUnavailable: i,
        onClearRequest: a,
        settings: p,
      })),
      (t[39] = i),
      (t[40] = a),
      (t[41] = p),
      (t[42] = te))
    : (te = t[42]);
  let B;
  return (
    t[43] !== R || t[44] !== te
      ? ((B = (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-8`,
          children: [R, te],
        })),
        (t[43] = R),
        (t[44] = te),
        (t[45] = B))
      : (B = t[45]),
    B
  );
}
function On(e) {
  return (0, $.jsx)(
    Mt,
    { children: Mn.Children.toArray(e) },
    `computer-history-unavailable-learn-more`,
  );
}
function kn(e) {
  let t = (0, jn.c)(32),
    { onOpenChange: n, request: r } = e,
    i = de(f),
    a = xe(at),
    o = r != null,
    s;
  t[0] !== a || t[1] !== n || t[2] !== r || t[3] !== i
    ? ((s = (e) => {
        (e.preventDefault(),
          r != null &&
            !a.isPending &&
            a.mutate(r, {
              onSuccess: () => n(!1),
              onError: () => {
                i.get(z).danger(
                  (0, $.jsx)(C, {
                    id: `settings.chronicle.history.clearErrorToast`,
                    defaultMessage: `Computer history could not be cleared`,
                    description: `Toast shown when clearing Computer history fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `settings.chronicle.history.clearErrorToast`,
                    },
                  },
                );
              },
            }));
      }),
      (t[0] = a),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(U, {
        asChild: !0,
        children: (0, $.jsx)(`h2`, {
          className: `sr-only`,
          children: (0, $.jsx)(C, {
            id: `settings.chronicle.history.clearDialogAccessibleTitle`,
            defaultMessage: `Clear computer history`,
            description: `Accessible title for clear Computer history dialog`,
          }),
        }),
      })),
      (t[5] = c))
    : (c = t[5]);
  let l = r?.scope,
    u;
  t[6] === l
    ? (u = t[7])
    : ((u = (0, $.jsx)(An, { scope: l })), (t[6] = l), (t[7] = u));
  let d;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, $.jsx)(C, {
        id: `settings.chronicle.history.clearDialogDescription`,
        defaultMessage: `Your actions and any memories created from them will be deleted. This cannot be undone.`,
        description: `Clear Computer history confirmation description`,
      })),
      (t[8] = d))
    : (d = t[8]);
  let m;
  t[9] === u
    ? (m = t[10])
    : ((m = (0, $.jsxs)(v, {
        children: [c, (0, $.jsx)(p, { title: u, subtitle: d })],
      })),
      (t[9] = u),
      (t[10] = m));
  let h;
  t[11] === n ? (h = t[12]) : ((h = () => n(!1)), (t[11] = n), (t[12] = h));
  let g;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, $.jsx)(C, {
        id: `settings.chronicle.history.clearCancel`,
        defaultMessage: `Cancel`,
        description: `Cancel clearing Computer history`,
      })),
      (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] === h
    ? (_ = t[15])
    : ((_ = (0, $.jsx)(x, {
        color: `ghost`,
        type: `button`,
        onClick: h,
        children: g,
      })),
      (t[14] = h),
      (t[15] = _));
  let y;
  t[16] === r?.scope
    ? (y = t[17])
    : ((y =
        r?.scope === `interval`
          ? (0, $.jsx)(C, {
              id: `settings.chronicle.history.deleteConfirm`,
              defaultMessage: `Delete`,
              description: `Confirm deleting a Computer history item`,
            })
          : (0, $.jsx)(C, {
              id: `settings.chronicle.history.clearConfirm`,
              defaultMessage: `Clear`,
              description: `Confirm clearing Computer history`,
            })),
      (t[16] = r?.scope),
      (t[17] = y));
  let b;
  t[18] !== a.isPending || t[19] !== y
    ? ((b = (0, $.jsx)(x, {
        color: `danger`,
        loading: a.isPending,
        type: `submit`,
        children: y,
      })),
      (t[18] = a.isPending),
      (t[19] = y),
      (t[20] = b))
    : (b = t[20]);
  let S;
  t[21] !== _ || t[22] !== b
    ? ((S = (0, $.jsx)(v, { children: (0, $.jsxs)(L, { children: [_, b] }) })),
      (t[21] = _),
      (t[22] = b),
      (t[23] = S))
    : (S = t[23]);
  let w;
  t[24] !== S || t[25] !== s || t[26] !== m
    ? ((w = (0, $.jsxs)(M, { as: `form`, onSubmit: s, children: [m, S] })),
      (t[24] = S),
      (t[25] = s),
      (t[26] = m),
      (t[27] = w))
    : (w = t[27]);
  let T;
  return (
    t[28] !== n || t[29] !== o || t[30] !== w
      ? ((T = (0, $.jsx)(V, {
          open: o,
          onOpenChange: n,
          showDialogClose: !0,
          children: w,
        })),
        (t[28] = n),
        (t[29] = o),
        (t[30] = w),
        (t[31] = T))
      : (T = t[31]),
    T
  );
}
function An(e) {
  let t = (0, jn.c)(6),
    { scope: n } = e;
  switch (n) {
    case `application_session`:
    case `interval`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(C, {
              id: `settings.chronicle.history.deleteItemTitle`,
              defaultMessage: `Delete this history item?`,
              description: `Delete Computer history item confirmation title`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `last_ten_minutes`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(C, {
              id: `settings.chronicle.history.clearTenMinutesTitle`,
              defaultMessage: `Clear the last 10 minutes?`,
              description: `Clear recent Computer history confirmation title`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `last_hour`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(C, {
              id: `settings.chronicle.history.clearHourTitle`,
              defaultMessage: `Clear the last hour?`,
              description: `Clear recent Computer history confirmation title`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `last_day`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(C, {
              id: `settings.chronicle.history.clearDayTitle`,
              defaultMessage: `Clear the last day?`,
              description: `Clear recent Computer history confirmation title`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case `all`: {
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(C, {
              id: `settings.chronicle.history.clearAllTitle`,
              defaultMessage: `Clear all history?`,
              description: `Clear all Computer history confirmation title`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case void 0: {
      let e;
      return (
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)($.Fragment, {})), (t[5] = e))
          : (e = t[5]),
        e
      );
    }
  }
}
var jn, Mn, $;
function Nn() {
  return (Nn = e(() => {
    ((jn = _e()),
      K(),
      be(),
      (Mn = H()),
      T(),
      E(),
      ve(),
      B(),
      j(),
      q(),
      tt(),
      P(),
      Se(),
      Te(),
      ue(),
      oe(),
      _(),
      Ue(),
      Be(),
      Fe(),
      d(),
      ke(),
      u(),
      It(),
      Jt(),
      ht(),
      xn(),
      Tn(),
      ft(),
      pt(),
      wt(),
      vt(),
      nt(),
      ($ = W()));
  }))();
}
Nn();
export { En as ComputerHistorySettingsPage };
//# sourceMappingURL=chronicle-settings-page-3d6827be4216.js.map
