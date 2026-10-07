import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Aan as r,
  Din as i,
  GJt as a,
  IPt as o,
  KJt as s,
  ME as c,
  NPt as l,
  Nin as u,
  OPt as d,
  Oin as f,
  PE as p,
  R5t as m,
  Rin as h,
  Y5t as g,
  YS as _,
  bE as v,
  cfn as y,
  eln as b,
  f7t as x,
  gsn as S,
  i7t as C,
  jjt as w,
  kjt as T,
  m7t as E,
  n7t as D,
  qS as O,
  qin as k,
  sfn as A,
  t7t as j,
  xE as M,
} from "./app-shared-122c56612a72.js";
import {
  A9 as ee,
  Bwt as N,
  Hwt as P,
  M9 as F,
  O9 as I,
  SWt as te,
  Wwt as L,
  aTt as ne,
  b9 as R,
  cTt as re,
  dTt as z,
  j9 as B,
  k9 as V,
  kTt as ie,
  mTt as ae,
  tTt as oe,
  xWt as se,
  y9 as H,
} from "./app-initial-69cd8dbddec5.js";
import { Sv as U, Tv as W } from "./app-primary-1a9a7a89414a.js";
import {
  _ as ce,
  d as le,
  f as ue,
  i as de,
} from "./business-checkout-a788e1236aa6.js";
import {
  c as fe,
  d as G,
  i as pe,
  l as me,
  n as he,
  o as ge,
  p as _e,
  r as K,
  s as ve,
  u as ye,
} from "./types-1360f01f5925.js";
import {
  A as be,
  B as xe,
  C as Se,
  D as Ce,
  E as we,
  F as Te,
  G as Ee,
  H as De,
  I as Oe,
  K as ke,
  L as Ae,
  M as je,
  N as Me,
  O as Ne,
  P as Pe,
  R as Fe,
  S as Ie,
  T as Le,
  U as Re,
  V as ze,
  W as Be,
  X as Ve,
  Z as He,
  a as Ue,
  at as We,
  b as Ge,
  ct as Ke,
  d as qe,
  dt as Je,
  et as Ye,
  ft as Xe,
  h as Ze,
  i as Qe,
  it as $e,
  j as et,
  k as tt,
  lt as nt,
  m as rt,
  n as it,
  nt as at,
  o as ot,
  ot as st,
  q as ct,
  r as lt,
  rt as ut,
  st as dt,
  t as ft,
  u as pt,
  ut as mt,
  w as ht,
  x as gt,
  z as _t,
} from "./tax-4921d55430da.js";
import {
  a as vt,
  o as yt,
  p as bt,
  t as xt,
  u as St,
} from "./policy-1fcace2828ea.js";
import {
  c as Ct,
  d as wt,
  g as Tt,
  h as Et,
  m as Dt,
  o as Ot,
  p as kt,
  s as At,
  t as jt,
} from "./amount-787342348265.js";
function Mt(e) {
  let t = (0, Nt.c)(35),
    { options: n, value: r, disabled: i, onChange: a, Link: o } = e,
    s = h(),
    c = (0, Ft.useId)(),
    l = (0, Ft.useId)(),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, It.jsx)(u, {
        id: `CheckoutPlanSelector.usageTier.heading`,
        defaultMessage: `Pro plan`,
        description: `Heading above the three monthly usage tiers on Pro subscription checkout. Pro is the subscription name; users choose their usage allowance below. Short heading.`,
      })),
      (t[0] = d))
    : (d = t[0]);
  let f;
  t[1] === c
    ? (f = t[2])
    : ((f = (0, It.jsx)(`h3`, {
        id: c,
        className: `text-lg font-semibold`,
        children: d,
      })),
      (t[1] = c),
      (t[2] = f));
  let p;
  t[3] === o
    ? (p = t[4])
    : ((p = (0, It.jsx)(u, {
        id: `CheckoutPlanSelector.usageTier.description`,
        defaultMessage: `Choose your usage level. <learnMore>Learn more</learnMore>`,
        description: `Instruction below the Pro plan heading on subscription checkout. Users choose one of three usage allowances. The learnMore tag links to help about Pro plans; keep the whole sentence and link together.`,
        values: {
          learnMore: (e) =>
            (0, It.jsx)(o, {
              className: `${V.usageHelpLink} underline-offset-4`,
              href: `https://help.openai.com/en/articles/9793128-what-is-chatgpt-pro`,
              children: e,
            }),
        },
      })),
      (t[3] = o),
      (t[4] = p));
  let m;
  t[5] !== l || t[6] !== p
    ? ((m = (0, It.jsx)(`p`, {
        id: l,
        className: `text-sm text-token-text-secondary`,
        children: p,
      })),
      (t[5] = l),
      (t[6] = p),
      (t[7] = m))
    : (m = t[7]);
  let g;
  t[8] !== f || t[9] !== m
    ? ((g = (0, It.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [f, m],
      })),
      (t[8] = f),
      (t[9] = m),
      (t[10] = g))
    : (g = t[10]);
  let _ = i || void 0,
    v;
  t[11] === i
    ? (v = t[12])
    : ((v = (e) => {
        e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          e.shiftKey ||
          (i &&
            [
              `ArrowUp`,
              `ArrowDown`,
              `ArrowLeft`,
              `ArrowRight`,
              `Home`,
              `End`,
            ].includes(e.key) &&
            e.preventDefault());
      }),
      (t[11] = i),
      (t[12] = v));
  let y;
  t[13] !== i || t[14] !== a || t[15] !== n
    ? ((y = (e) => {
        let t = n.find((t) => t.value === e);
        !i && t != null && !t.disabled && t.price != null && a(t.value);
      }),
      (t[13] = i),
      (t[14] = a),
      (t[15] = n),
      (t[16] = y))
    : (y = t[16]);
  let b;
  if (t[17] !== i || t[18] !== s || t[19] !== n) {
    let e;
    (t[21] !== i || t[22] !== s
      ? ((e = (e) =>
          (0, It.jsxs)(
            Pt.Item,
            {
              type: `button`,
              value: e.value,
              "aria-description": e.disabled
                ? s.formatMessage(Ye.tooltip)
                : void 0,
              title: e.disabled ? s.formatMessage(Ye.tooltip) : void 0,
              disabled: e.disabled || e.price == null,
              "aria-disabled": i || e.disabled || e.price == null || void 0,
              className: `interactive-button group flex min-w-0 flex-col items-center justify-center rounded-2xl border-2 border-transparent bg-token-bg-tertiary px-2 py-4 text-center text-token-text-secondary select-none focus-visible:outline-2 focus-visible:outline-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-60 data-[state=checked]:border-token-text-tertiary data-[state=checked]:bg-token-bg-primary data-[state=checked]:text-token-text-primary sm:py-6`,
              children: [
                (0, It.jsx)(`span`, {
                  className: `text-lg font-semibold`,
                  children: e.price ?? `—`,
                }),
                (0, It.jsx)(`span`, {
                  className: `text-sm text-token-text-tertiary group-data-[state=checked]:text-token-text-secondary`,
                  children: (0, It.jsx)(u, { ...e.title }),
                }),
              ],
            },
            e.value,
          )),
        (t[21] = i),
        (t[22] = s),
        (t[23] = e))
      : (e = t[23]),
      (b = n.map(e)),
      (t[17] = i),
      (t[18] = s),
      (t[19] = n),
      (t[20] = b));
  } else b = t[20];
  let x;
  t[24] !== l ||
  t[25] !== c ||
  t[26] !== _ ||
  t[27] !== v ||
  t[28] !== y ||
  t[29] !== b ||
  t[30] !== r
    ? ((x = (0, It.jsx)(Pt.Root, {
        className: `grid grid-cols-1 gap-2 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none`,
        "aria-labelledby": c,
        "aria-describedby": l,
        value: r,
        "aria-disabled": _,
        onKeyDownCapture: v,
        onValueChange: y,
        children: b,
      })),
      (t[24] = l),
      (t[25] = c),
      (t[26] = _),
      (t[27] = v),
      (t[28] = y),
      (t[29] = b),
      (t[30] = r),
      (t[31] = x))
    : (x = t[31]);
  let S;
  return (
    t[32] !== x || t[33] !== g
      ? ((S = (0, It.jsxs)(`div`, {
          className: `flex flex-col gap-4`,
          children: [g, x],
        })),
        (t[32] = x),
        (t[33] = g),
        (t[34] = S))
      : (S = t[34]),
    S
  );
}
var Nt, Pt, Ft, It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((Nt = A()),
      (Pt = t(r(), 1)),
      (Ft = y()),
      f(),
      Et(),
      Ve(),
      I(),
      (It = b()),
      (Lt = [
        {
          planName: `chatgptprolite`,
          checkoutPricingPlanType: `prolite`,
          title: Tt.standardUsage,
        },
        {
          planName: `chatgptpro`,
          checkoutPricingPlanType: `pro`,
          title: Tt.moreUsage,
        },
        {
          planName: `chatgptpromax`,
          checkoutPricingPlanType: `promax`,
          title: Tt.maxUsage,
        },
      ]));
  }))();
}
function zt(e) {
  let t = (0, Zt.c)(10),
    { Link: n, returnTo: r, showReturnAction: i, isDarkMode: a } = e,
    o = i === void 0 || i,
    s = a !== void 0 && a ? `dark` : `light`,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, q.jsx)(`span`, {
        className: `text-center text-sm`,
        role: `alert`,
        children: (0, q.jsx)(u, { ...wt.errorProcessingPayment }),
      })),
      (t[0] = c))
    : (c = t[0]);
  let l;
  t[1] !== n || t[2] !== r || t[3] !== o
    ? ((l = o
        ? (0, q.jsx)(n, {
            className: `${V.button} interactive-button-primary touch:min-h-10 pointer-events-auto relative inline-flex min-h-9 shrink-0 items-center justify-center rounded-full border border-transparent px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 pointer-coarse:min-h-10`,
            to: r,
            children: (0, q.jsx)(`span`, {
              className: `flex items-center justify-center`,
              children: (0, q.jsx)(u, { ...wt.returnButtonText }),
            }),
          })
        : null),
      (t[1] = n),
      (t[2] = r),
      (t[3] = o),
      (t[4] = l))
    : (l = t[4]);
  let d;
  t[5] === l
    ? (d = t[6])
    : ((d = (0, q.jsx)(`div`, {
        className: `flex flex-1 items-center justify-center`,
        children: (0, q.jsxs)(`div`, {
          className: `flex flex-col items-center gap-3`,
          children: [c, l],
        }),
      })),
      (t[5] = l),
      (t[6] = d));
  let f;
  return (
    t[7] !== s || t[8] !== d
      ? ((f = (0, q.jsx)(`div`, {
          className: `${V.root} flex h-screen flex-col p-4`,
          "data-checkout-theme": s,
          children: d,
        })),
        (t[7] = s),
        (t[8] = d),
        (t[9] = f))
      : (f = t[9]),
    f
  );
}
function Bt(e) {
  let t = (0, Zt.c)(5),
    { children: n, className: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = [
        `rounded-full px-2 py-1.5 text-xs font-medium uppercase bg-blue-400/[.09] text-blue-500 dark:bg-blue-100/20 dark:text-blue-100`,
        r,
      ].filter(Boolean)),
      (t[0] = r),
      (t[1] = i));
  let a = i.join(` `),
    o;
  return (
    t[2] !== n || t[3] !== a
      ? ((o = (0, q.jsx)(`div`, { className: a, children: n })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Vt(e) {
  let t = (0, Zt.c)(16),
    { options: n, value: r, disabled: i, onChange: a, variant: o } = e,
    s = o === void 0 ? `plan` : o,
    c = `grid w-full grid-cols-1 gap-3 ${n.length > 1 ? `md:grid-cols-2` : ``}`,
    l;
  t[0] !== a || t[1] !== n
    ? ((l = (e) => {
        let t = n.find((t) => t.value === e);
        t != null && a(t.value);
      }),
      (t[0] = a),
      (t[1] = n),
      (t[2] = l))
    : (l = t[2]);
  let u;
  if (t[3] !== n || t[4] !== r || t[5] !== s) {
    let e;
    (t[7] !== r || t[8] !== s
      ? ((e = (e) =>
          (0, q.jsxs)(
            Qt.Item,
            {
              value: e.value,
              disabled: e.disabled,
              title: e.description,
              "aria-description": e.description,
              className: [
                `group hover:border-token-border-heavy relative flex w-full cursor-pointer rounded-2xl border text-start transition-[border-color] focus-visible:outline-2 focus-visible:outline-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60`,
                s === `business`
                  ? `border-token-border-default bg-token-bg-primary h-[58px] items-center gap-2 p-4 data-[state=checked]:border-2 data-[state=checked]:border-[#8f8f8f] data-[state=checked]:shadow-[0_4px_8px_0_rgba(0,0,0,0.05)]`
                  : `flex-col border-[#f7f7f7] bg-[#f7f7f7] p-4 align-top duration-100 data-[state=checked]:elevated data-[state=checked]:bg-token-bg-primary data-[state=checked]:shadow-[0_4px_16px_0_rgba(0,0,0,0.05)] dark:border-[#303030] dark:bg-[#303030]`,
                s === `plan`
                  ? `data-[state=checked]:border-2 data-[state=checked]:border-token-interactive-border-focus`
                  : s === `cadence`
                    ? `data-[state=checked]:border-token-border-default dark:data-[state=checked]:border-token-border-heavy`
                    : ``,
              ].join(` `),
              children: [
                s === `business`
                  ? (0, q.jsx)(`span`, {
                      className: `flex size-5 shrink-0 items-center justify-center rounded-full border border-token-border-default group-data-[state=checked]:border-token-text-primary group-data-[state=checked]:bg-token-text-primary`,
                      children:
                        r === e.value
                          ? (0, q.jsx)(`span`, {
                              className: `size-2 rounded-full bg-token-bg-primary`,
                            })
                          : null,
                    })
                  : null,
                (0, q.jsxs)(`span`, {
                  className:
                    s === `business`
                      ? `shrink-0 text-[14px] font-semibold tracking-[-0.4px] whitespace-nowrap text-token-text-primary`
                      : `flex w-full items-start justify-between gap-2`,
                  children: [
                    (0, q.jsx)(`span`, {
                      className:
                        s === `business`
                          ? ``
                          : `min-w-0 flex-1 text-base font-medium ${s === `cadence` ? `leading-tight` : ``} ${r === e.value ? `` : `text-token-text-tertiary`}`,
                      children: e.title,
                    }),
                    s === `business` ? null : e.badge,
                  ],
                }),
                s === `business` ? e.badge : null,
                e.price == null
                  ? null
                  : (0, q.jsx)(`span`, {
                      className: `flex text-sm ${s === `cadence` ? `mt-3 gap-1.5` : `mt-2 gap-1`} ${r === e.value ? `text-token-text-secondary` : `text-token-text-tertiary`}`,
                      children: e.price,
                    }),
              ],
            },
            e.value,
          )),
        (t[7] = r),
        (t[8] = s),
        (t[9] = e))
      : (e = t[9]),
      (u = n.map(e)),
      (t[3] = n),
      (t[4] = r),
      (t[5] = s),
      (t[6] = u));
  } else u = t[6];
  let d;
  return (
    t[10] !== i || t[11] !== c || t[12] !== l || t[13] !== u || t[14] !== r
      ? ((d = (0, q.jsx)(Qt.Root, {
          className: c,
          value: r,
          disabled: i,
          onValueChange: l,
          children: u,
        })),
        (t[10] = i),
        (t[11] = c),
        (t[12] = l),
        (t[13] = u),
        (t[14] = r),
        (t[15] = d))
      : (d = t[15]),
    d
  );
}
function Ht(e) {
  let t = (0, Zt.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ options: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  t[3] === n ? (i = t[4]) : ((i = n.map(Ut)), (t[3] = n), (t[4] = i));
  let a;
  return (
    t[5] !== r || t[6] !== i
      ? ((a = (0, q.jsx)(Vt, { ...r, variant: `cadence`, options: i })),
        (t[5] = r),
        (t[6] = i),
        (t[7] = a))
      : (a = t[7]),
    a
  );
}
function Ut(e) {
  return {
    value: e.value,
    title: (0, q.jsx)(u, { ...e.title }),
    price: (0, q.jsxs)(q.Fragment, {
      children: [
        (0, q.jsx)(`span`, { children: e.priceText }),
        (0, q.jsx)(`span`, {
          children: (0, q.jsx)(u, { ...Dt.costStructure }),
        }),
      ],
    }),
    badge: e.badgeText
      ? (0, q.jsx)(Bt, {
          className: `shrink-0 whitespace-nowrap`,
          children: e.badgeText,
        })
      : null,
  };
}
function Wt(e) {
  let t = (0, Zt.c)(29),
    {
      options: n,
      value: r,
      disabled: i,
      locked: a,
      onChange: o,
      renderTooltip: s,
    } = e,
    c = h();
  if (a) {
    let e;
    if (t[0] !== n || t[1] !== r) {
      let i;
      (t[3] === r
        ? (i = t[4])
        : ((i = (e) => e.value === r), (t[3] = r), (t[4] = i)),
        (e = n.filter(i).map(Gt)),
        (t[0] = n),
        (t[1] = r),
        (t[2] = e));
    } else e = t[2];
    let i;
    return (
      t[5] === e
        ? (i = t[6])
        : ((i = (0, q.jsx)(`div`, {
            className: `col-span-3 grid w-full gap-3 md:col-span-2 md:grid-cols-1`,
            children: e,
          })),
          (t[5] = e),
          (t[6] = i)),
      i
    );
  }
  let l = i || void 0,
    d;
  t[7] === i
    ? (d = t[8])
    : ((d = (e) => {
        e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          e.shiftKey ||
          (i &&
            [
              `ArrowUp`,
              `ArrowDown`,
              `ArrowLeft`,
              `ArrowRight`,
              `Home`,
              `End`,
            ].includes(e.key) &&
            e.preventDefault());
      }),
      (t[7] = i),
      (t[8] = d));
  let f;
  t[9] !== i || t[10] !== o
    ? ((f = (e) => {
        i || o(e);
      }),
      (t[9] = i),
      (t[10] = o),
      (t[11] = f))
    : (f = t[11]);
  let p;
  if (t[12] !== i || t[13] !== c || t[14] !== n || t[15] !== s || t[16] !== r) {
    let e;
    (t[18] !== i || t[19] !== c || t[20] !== s || t[21] !== r
      ? ((e = (e) =>
          (0, q.jsx)(
            $t.Fragment,
            {
              children: s({
                disabled: !e.disabled,
                label: (0, q.jsx)(u, { ...Ye.tooltip }),
                children: (0, q.jsx)(`div`, {
                  className: `grid h-full`,
                  "aria-label": c.formatMessage(e.title),
                  tabIndex: e.disabled ? 0 : void 0,
                  children: (0, q.jsxs)(Qt.Item, {
                    "aria-description": e.disabled
                      ? c.formatMessage(Ye.tooltip)
                      : void 0,
                    disabled: e.disabled,
                    "aria-disabled": i || e.disabled || void 0,
                    value: e.value,
                    id: e.value,
                    className: `data-[state=checked]:elevated hover:border-token-border-heavy data-[state=checked]:border-token-interactive-border-focus data-[state=checked]:bg-token-bg-primary relative flex cursor-pointer flex-col rounded-2xl border-[#f7f7f7] bg-[#f7f7f7] p-4 text-start align-top transition-[border-color] duration-100 aria-disabled:cursor-not-allowed aria-disabled:opacity-60 data-[state=checked]:border-2 data-[state=checked]:shadow-[0_4px_16px_0_rgba(0,0,0,0.05)] data-[state=unchecked]:border dark:border-[#303030] dark:bg-[#303030]`,
                    children: [
                      (0, q.jsx)(`div`, {
                        className: `text-base font-medium ${r === e.value ? `` : `text-token-text-tertiary`}`,
                        children: (0, q.jsx)(u, { ...e.title }),
                      }),
                      e.price
                        ? (0, q.jsx)(`div`, {
                            className: `mt-2 flex gap-1 text-sm text-token-text-secondary ${r === e.value ? `` : `text-token-text-tertiary`}`,
                            children: e.price,
                          })
                        : null,
                    ],
                  }),
                }),
              }),
            },
            e.value,
          )),
        (t[18] = i),
        (t[19] = c),
        (t[20] = s),
        (t[21] = r),
        (t[22] = e))
      : (e = t[22]),
      (p = n.map(e)),
      (t[12] = i),
      (t[13] = c),
      (t[14] = n),
      (t[15] = s),
      (t[16] = r),
      (t[17] = p));
  } else p = t[17];
  let m;
  return (
    t[23] !== l || t[24] !== d || t[25] !== f || t[26] !== p || t[27] !== r
      ? ((m = (0, q.jsx)(Qt.Root, {
          className: `col-span-3 grid w-full gap-3 md:col-span-2 md:grid-cols-2`,
          value: r,
          "aria-disabled": l,
          onKeyDownCapture: d,
          onValueChange: f,
          children: p,
        })),
        (t[23] = l),
        (t[24] = d),
        (t[25] = f),
        (t[26] = p),
        (t[27] = r),
        (t[28] = m))
      : (m = t[28]),
    m
  );
}
function Gt(e) {
  return (0, q.jsxs)(
    `div`,
    {
      className: `relative flex flex-col rounded-2xl border-2 border-token-interactive-border-focus bg-token-bg-primary p-4 text-start align-top shadow-[0_4px_16px_0_rgba(0,0,0,0.05)]`,
      children: [
        (0, q.jsx)(`div`, {
          className: `text-base font-medium`,
          children: (0, q.jsx)(u, { ...e.title }),
        }),
        e.price
          ? (0, q.jsx)(`div`, {
              className: `mt-2 flex gap-1 text-sm text-token-text-secondary`,
              children: e.price,
            })
          : null,
      ],
    },
    e.value,
  );
}
function Kt(e) {
  let t = (0, Zt.c)(13),
    { message: n, scrollRequest: r, isPaymentSubmitted: i, children: a } = e,
    o = r === void 0 ? 0 : r,
    s = i !== void 0 && i,
    c = (0, $t.useRef)(null),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = () => {
        c.current?.scrollIntoView({ behavior: `smooth`, block: `center` });
      }),
      (t[0] = l))
    : (l = t[0]);
  let u;
  (t[1] !== n || t[2] !== o
    ? ((u = [n, o]), (t[1] = n), (t[2] = o), (t[3] = u))
    : (u = t[3]),
    (0, $t.useEffect)(l, u));
  let d = s ? `status` : `alert`,
    f = s
      ? `border-token-border-default bg-token-bg-secondary text-token-text-primary`
      : `${V.submitError} border-red-200 text-red-700`,
    p;
  t[4] === f
    ? (p = t[5])
    : ((p = [
        `mb-3 flex items-center rounded-2xl border px-3 py-2 text-[13px]`,
        f,
      ]),
      (t[4] = f),
      (t[5] = p));
  let m = p.join(` `),
    h;
  t[6] === n
    ? (h = t[7])
    : ((h = (0, q.jsx)(`span`, {
        className: `text-[16px] font-medium`,
        children: n,
      })),
      (t[6] = n),
      (t[7] = h));
  let g;
  return (
    t[8] !== a || t[9] !== d || t[10] !== m || t[11] !== h
      ? ((g = (0, q.jsxs)(`div`, {
          ref: c,
          role: d,
          className: m,
          children: [h, a],
        })),
        (t[8] = a),
        (t[9] = d),
        (t[10] = m),
        (t[11] = h),
        (t[12] = g))
      : (g = t[12]),
    g
  );
}
function qt(e) {
  let t = (0, Zt.c)(23),
    n,
    r,
    i,
    a,
    o,
    s,
    c;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]))
    : (({
        children: n,
        errors: a,
        endAnchor: i,
        spacing: c,
        className: r,
        pageVariant: o,
        ...s
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c));
  let l = c === void 0 ? `standard` : c,
    u = o && `w-full max-w-[calc(100vw-48px)] sm:max-w-[100%]`,
    d =
      o === `wallet` || o === `pro-usage`
        ? `sm:w-[527px]`
        : o === `standard`
          ? `sm:w-[486px]`
          : void 0,
    f;
  t[8] !== r || t[9] !== u || t[10] !== d
    ? ((f = [r, u, d].filter(Boolean)),
      (t[8] = r),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f))
    : (f = t[11]);
  let p = f.join(` `),
    m = `flex flex-col ${l === `credit` ? `gap-8` : l === `promo` ? `gap-4` : l === `compact` ? `gap-3` : `gap-6`}`,
    h;
  t[12] === i
    ? (h = t[13])
    : ((h = i == null ? null : (0, q.jsx)(`div`, { ...i })),
      (t[12] = i),
      (t[13] = h));
  let g;
  t[14] !== n || t[15] !== m || t[16] !== h
    ? ((g = (0, q.jsxs)(`div`, { className: m, children: [n, h] })),
      (t[14] = n),
      (t[15] = m),
      (t[16] = h),
      (t[17] = g))
    : (g = t[17]);
  let _;
  return (
    t[18] !== a || t[19] !== s || t[20] !== p || t[21] !== g
      ? ((_ = (0, q.jsxs)(`form`, { ...s, className: p, children: [a, g] })),
        (t[18] = a),
        (t[19] = s),
        (t[20] = p),
        (t[21] = g),
        (t[22] = _))
      : (_ = t[22]),
    _
  );
}
function Jt(e) {
  let t = (0, Zt.c)(26),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]))
    : (({
        optional: a,
        walletOnly: l,
        warnings: u,
        title: c,
        description: i,
        addPaymentMethod: n,
        skipPaymentMethod: s,
        children: r,
        ...o
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u));
  let d;
  t[10] !== n ||
  t[11] !== i ||
  t[12] !== a ||
  t[13] !== o ||
  t[14] !== c ||
  t[15] !== l ||
  t[16] !== u
    ? ((d = a
        ? (0, q.jsxs)(`section`, {
            className: `flex flex-col gap-3`,
            ...o,
            children: [
              u,
              (0, q.jsx)(`h3`, {
                className: `text-lg font-semibold`,
                children: c,
              }),
              (0, q.jsx)(`p`, {
                className: `text-sm text-token-text-secondary`,
                children: i,
              }),
              l ? (0, q.jsx)(`div`, { children: n }) : null,
            ],
          })
        : null),
      (t[10] = n),
      (t[11] = i),
      (t[12] = a),
      (t[13] = o),
      (t[14] = c),
      (t[15] = l),
      (t[16] = u),
      (t[17] = d))
    : (d = t[17]);
  let f;
  t[18] !== a || t[19] !== s || t[20] !== l
    ? ((f = a && !l ? (0, q.jsx)(`div`, { children: s }) : null),
      (t[18] = a),
      (t[19] = s),
      (t[20] = l),
      (t[21] = f))
    : (f = t[21]);
  let p;
  return (
    t[22] !== r || t[23] !== d || t[24] !== f
      ? ((p = (0, q.jsxs)(q.Fragment, { children: [d, r, f] })),
        (t[22] = r),
        (t[23] = d),
        (t[24] = f),
        (t[25] = p))
      : (p = t[25]),
    p
  );
}
function Yt(e) {
  let t = (0, Zt.c)(19),
    {
      announce: n,
      Icon: r,
      TermsArrow: i,
      offer: a,
      Link: o,
      onTermsClick: s,
    } = e,
    c = o === void 0 ? Xt : o,
    l = n ? `status` : void 0,
    d = n ? `polite` : void 0,
    f;
  t[0] === r
    ? (f = t[1])
    : ((f = (0, q.jsx)(r, {
        "aria-hidden": !0,
        className: `h-5 w-5 text-blue-500 dark:text-blue-100`,
      })),
      (t[0] = r),
      (t[1] = f));
  let p;
  t[2] === a
    ? (p = t[3])
    : ((p = (0, q.jsx)(`span`, { children: a })), (t[2] = a), (t[3] = p));
  let m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, q.jsx)(u, { ...At.viewTerms })), (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] === i
    ? (h = t[6])
    : ((h = (0, q.jsx)(i, {
        "aria-hidden": !0,
        className: `h-3 w-3 text-current`,
      })),
      (t[5] = i),
      (t[6] = h));
  let g;
  t[7] !== c || t[8] !== s || t[9] !== h
    ? ((g = (0, q.jsxs)(c, {
        href: `https://openai.com/terms/`,
        className: `inline-flex items-center gap-1 text-blue-500 underline dark:text-blue-100`,
        onClick: s,
        children: [m, h],
      })),
      (t[7] = c),
      (t[8] = s),
      (t[9] = h),
      (t[10] = g))
    : (g = t[10]);
  let _;
  t[11] !== f || t[12] !== p || t[13] !== g
    ? ((_ = (0, q.jsxs)(`div`, {
        className: `mx-auto inline-flex flex-wrap items-center justify-center gap-2`,
        children: [f, p, g],
      })),
      (t[11] = f),
      (t[12] = p),
      (t[13] = g),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  return (
    t[15] !== l || t[16] !== d || t[17] !== _
      ? ((v = (0, q.jsx)(`div`, {
          className: `flex w-full items-center bg-blue-400/[.09] px-4 py-3 text-center text-sm font-medium text-token-text-primary dark:bg-blue-100/20`,
          role: l,
          "aria-live": d,
          children: _,
        })),
        (t[15] = l),
        (t[16] = d),
        (t[17] = _),
        (t[18] = v))
      : (v = t[18]),
    v
  );
}
function Xt(e) {
  let t = (0, Zt.c)(6),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ children: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let i;
  return (
    t[3] !== n || t[4] !== r
      ? ((i = (0, q.jsx)(`a`, {
          ...r,
          target: `_blank`,
          rel: `noreferrer`,
          children: n,
        })),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i))
      : (i = t[5]),
    i
  );
}
var Zt, Qt, $t, q;
function en() {
  return (en = e(() => {
    ((Zt = A()),
      (Qt = t(r(), 1)),
      ($t = y()),
      f(),
      Et(),
      Ve(),
      I(),
      (q = b()),
      Rt());
  }))();
}
var tn, nn, rn, an;
function on() {
  return (on = e(() => {
    ((tn = A()),
      (nn = y()),
      f(),
      Ot(),
      (rn = b()),
      (an = (e) => {
        "use forget";
        let t = (0, tn.c)(21),
          { previousPrice: n, currentCreditPrice: r } = e,
          i = h(),
          a = (0, nn.useRef)(null),
          o;
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((o = () => {
              (a.current?.focus(),
                a.current?.scrollIntoView({
                  block: `start`,
                  behavior: `smooth`,
                }));
            }),
            (t[0] = o))
          : (o = t[0]);
        let s;
        (t[1] === n ? (s = t[2]) : ((s = [n]), (t[1] = n), (t[2] = s)),
          (0, nn.useEffect)(o, s));
        let c =
            r != null &&
            n != null &&
            (r.invoiceTotalMinorUnits !== n.invoiceTotalMinorUnits ||
              r.currency !== n.currency),
          l =
            r != null &&
            n != null &&
            (r.amountDueMinorUnits !== n.amountDueMinorUnits ||
              r.currency !== n.currency),
          d;
        t[3] !== r || t[4] !== i
          ? ((d =
              r == null
                ? null
                : jt({
                    amountMinorUnits: r.invoiceTotalMinorUnits,
                    currency: r.currency,
                    locale: i.locale,
                  })),
            (t[3] = r),
            (t[4] = i),
            (t[5] = d))
          : (d = t[5]);
        let f = d,
          p,
          m;
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((p = (0, rn.jsx)(`h2`, {
              id: `credit-price-review-title`,
              className: `text-heading-3`,
              children: (0, rn.jsx)(u, {
                id: `StandaloneCreditCheckout.priceReview.title`,
                defaultMessage: `Review your updated total`,
                description: `Heading on the standalone credit checkout price-change notice. It asks the customer to review the new total before explicitly confirming the purchase.`,
              }),
            })),
            (m = (0, rn.jsx)(`p`, {
              children: (0, rn.jsx)(u, {
                id: `StandaloneCreditCheckout.priceReview.description`,
                defaultMessage: `Review the updated amounts below before confirming your purchase.`,
                description: `Body of the standalone credit checkout price-change notice. The purchase needs a new explicit confirmation after the customer reviews the previous and updated total shown below.`,
              }),
            })),
            (t[6] = p),
            (t[7] = m))
          : ((p = t[6]), (m = t[7]));
        let g;
        t[8] !== f || t[9] !== c || t[10] !== i || t[11] !== n
          ? ((g =
              c &&
              (0, rn.jsxs)(rn.Fragment, {
                children: [
                  (0, rn.jsxs)(`div`, {
                    className: `flex justify-between gap-4`,
                    children: [
                      (0, rn.jsx)(`dt`, {
                        children: (0, rn.jsx)(u, {
                          id: `StandaloneCreditCheckout.priceReview.previousTotal`,
                          defaultMessage: `Previous purchase total`,
                          description: `Label for the purchase total the customer previously approved in the standalone credit checkout price-change notice. This amount includes tax and discounts, before Wallet balance is applied.`,
                        }),
                      }),
                      (0, rn.jsx)(`dd`, {
                        children: jt({
                          amountMinorUnits: n.invoiceTotalMinorUnits,
                          currency: n.currency,
                          locale: i.locale,
                        }),
                      }),
                    ],
                  }),
                  (0, rn.jsxs)(`div`, {
                    className: `flex justify-between gap-4 font-semibold`,
                    children: [
                      (0, rn.jsx)(`dt`, {
                        children: (0, rn.jsx)(u, {
                          id: `StandaloneCreditCheckout.priceReview.updatedTotal`,
                          defaultMessage: `New purchase total`,
                          description: `Label for the current purchase total in the standalone credit checkout price-change notice. This amount includes tax and discounts, before Wallet balance is applied, and matches the Confirm button.`,
                        }),
                      }),
                      (0, rn.jsx)(`dd`, { children: f }),
                    ],
                  }),
                ],
              })),
            (t[8] = f),
            (t[9] = c),
            (t[10] = i),
            (t[11] = n),
            (t[12] = g))
          : (g = t[12]);
        let _;
        t[13] !== r || t[14] !== l || t[15] !== i || t[16] !== n
          ? ((_ =
              l &&
              r != null &&
              (0, rn.jsxs)(rn.Fragment, {
                children: [
                  (0, rn.jsxs)(`div`, {
                    className: `flex justify-between gap-4`,
                    children: [
                      (0, rn.jsx)(`dt`, {
                        children: (0, rn.jsx)(u, {
                          id: `StandaloneCreditCheckout.priceReview.previousAmountDue`,
                          defaultMessage: `Previous amount due`,
                          description: `Label for the amount previously approved to be paid after Wallet balance was applied, in the standalone credit checkout price-change notice.`,
                        }),
                      }),
                      (0, rn.jsx)(`dd`, {
                        children: jt({
                          amountMinorUnits: n.amountDueMinorUnits,
                          currency: n.currency,
                          locale: i.locale,
                        }),
                      }),
                    ],
                  }),
                  (0, rn.jsxs)(`div`, {
                    className: `flex justify-between gap-4 font-semibold`,
                    children: [
                      (0, rn.jsx)(`dt`, {
                        children: (0, rn.jsx)(u, {
                          id: `StandaloneCreditCheckout.priceReview.updatedAmountDue`,
                          defaultMessage: `New amount due`,
                          description: `Label for the current amount to be paid after Wallet balance is applied, in the standalone credit checkout price-change notice. This matches the updated amount due today in the order summary.`,
                        }),
                      }),
                      (0, rn.jsx)(`dd`, {
                        children: jt({
                          amountMinorUnits: r.amountDueMinorUnits,
                          currency: r.currency,
                          locale: i.locale,
                        }),
                      }),
                    ],
                  }),
                ],
              })),
            (t[13] = r),
            (t[14] = l),
            (t[15] = i),
            (t[16] = n),
            (t[17] = _))
          : (_ = t[17]);
        let v;
        return (
          t[18] !== g || t[19] !== _
            ? ((v = (0, rn.jsxs)(`section`, {
                ref: a,
                tabIndex: -1,
                role: `status`,
                className: `bg-token-main-surface-secondary border-token-border-default mb-6 flex flex-col gap-3 rounded-2xl border p-5`,
                "aria-labelledby": `credit-price-review-title`,
                children: [
                  p,
                  m,
                  (0, rn.jsxs)(`dl`, {
                    className: `flex flex-col gap-2`,
                    children: [g, _],
                  }),
                ],
              })),
              (t[18] = g),
              (t[19] = _),
              (t[20] = v))
            : (v = t[20]),
          v
        );
      }));
  }))();
}
function sn(e, t, n, r) {
  return {
    previousCreditPrice: t != null && t.checkoutSessionId === e ? t : null,
    creditPriceRefreshRequired: n === e,
    expiredCreditCheckout:
      r != null && r.checkoutSessionId === e ? r.action : null,
  };
}
function cn(e, t) {
  return e.formatMessage(
    {
      id: `StandaloneCreditCheckout.priceReview.confirmButton`,
      defaultMessage: `Confirm {total} purchase`,
      description: `Purchase button in standalone credit checkout after a price change. Clicking explicitly approves the new purchase total. The {total} placeholder is the full localized amount with currency, before Wallet balance is applied.`,
    },
    {
      total: jt({
        amountMinorUnits: t.invoiceTotalMinorUnits,
        currency: t.currency,
        locale: e.locale,
      }),
    },
  );
}
function ln(e, t) {
  return e.type === `price_changed`
    ? {
        price: { ...e.previousPrice, checkoutSessionId: e.checkoutSessionId },
        expiry: null,
      }
    : e.type === `credit_checkout_expired`
      ? {
          price: null,
          expiry: {
            checkoutSessionId: t,
            action: e.requiresRestart ? `restart` : `status`,
          },
        }
      : null;
}
function un(e) {
  return (
    e.tag === `custom_checkout_session` &&
    e.status === `expired` &&
    e.payment_status === `unpaid`
  );
}
function dn(e, t) {
  return {
    billingDetails: e.billing_details,
    quantity: t.lineItems.find((e) => e.recurring == null)?.quantity,
  };
}
function fn() {
  return (fn = e(() => {
    Ot();
  }))();
}
var pn, mn;
function hn() {
  return (hn = e(() => {
    (y(),
      (pn = b()),
      (mn = (e) =>
        (0, pn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          "data-rtl-flip": ``,
          ...e,
          children: (0, pn.jsx)(`path`, {
            d: `M12.429 15.7792C12.6887 16.0389 12.6887 16.461 12.429 16.7207C12.1693 16.9804 11.7473 16.9804 11.4876 16.7207L5.53256 10.7646C5.1104 10.3422 5.1104 9.65767 5.53256 9.2353L11.4876 3.27925C11.7473 3.01955 12.1693 3.01955 12.429 3.27925C12.6887 3.53895 12.6887 3.96095 12.429 4.22065L6.64975 9.99995L12.429 15.7792Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var gn, _n;
function vn() {
  return (vn = e(() => {
    (y(),
      (gn = b()),
      (_n = (e) =>
        (0, gn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, gn.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M6.00781 2.66833C6.64138 2.66833 7.25906 2.86899 7.77148 3.24158L8.83594 4.01599C9.12109 4.22337 9.46479 4.33533 9.81738 4.33533H14.2256C15.0181 4.3354 15.6946 4.58587 16.2109 5.07654C16.7154 5.55596 17.0125 6.21252 17.1641 6.93396C17.2204 7.20202 17.3112 7.6119 17.3887 7.9574C17.4045 8.0279 17.4202 8.0955 17.4346 8.15857H17.5205C18.7406 8.15862 19.5291 9.44889 18.9727 10.5345L16.5693 15.2201C16.056 16.2205 15.0258 16.85 13.9014 16.85H4.18262C2.76278 16.8499 1.73874 15.698 1.71484 14.4271L0.893555 5.69763V5.66638C0.893731 4.01071 2.23593 2.66851 3.8916 2.66833H6.00781ZM6.60547 9.48865C6.00251 9.48883 5.44661 9.81446 5.15137 10.3402L3.19238 13.8285C2.76774 14.585 3.31512 15.5197 4.18262 15.5199H13.9014C14.5271 15.5199 15.1002 15.1694 15.3857 14.6127L17.7891 9.9281C17.892 9.72738 17.7461 9.4887 17.5205 9.48865H6.60547ZM3.8916 3.99841C2.97731 3.99859 2.23577 4.73419 2.22461 5.64587L2.80273 11.8051L3.99121 9.68982C4.52181 8.74454 5.52148 8.15875 6.60547 8.15857H16.0713C15.9984 7.83286 15.9157 7.46154 15.8623 7.2074C15.7469 6.65834 15.5446 6.27958 15.2939 6.04138C15.0552 5.81454 14.7215 5.66547 14.2256 5.66541H9.81738C9.18371 5.66541 8.56619 5.4639 8.05371 5.09119L6.98926 4.31775C6.70411 4.11037 6.3604 3.99841 6.00781 3.99841H3.8916Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var yn, bn;
function xn() {
  return (xn = e(() => {
    (y(),
      (yn = b()),
      (bn = (e) =>
        (0, yn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, yn.jsx)(`path`, {
            d: `M10.334 3.13906C10.1211 3.0459 9.87892 3.0459 9.66598 3.13906L4.66598 5.32656C4.36266 5.45927 4.16667 5.75895 4.16667 6.09003V10.8333C4.16667 12.2613 4.67976 13.5694 5.53163 14.5834C6.60114 13.3103 8.20539 12.5 9.99992 12.5C11.7945 12.5 13.3988 13.3103 14.4683 14.5835C15.3202 13.5695 15.8333 12.2613 15.8333 10.8333V6.09003C15.8333 5.75894 15.6373 5.45927 15.334 5.32656L10.334 3.13906ZM13.2251 15.6948C12.4604 14.7613 11.2991 14.1667 9.99992 14.1667C8.7008 14.1667 7.53951 14.7612 6.77482 15.6947C7.69864 16.3089 8.80753 16.6667 10 16.6667C11.1924 16.6667 12.3013 16.3089 13.2251 15.6948ZM8.99795 1.61213C9.63675 1.33266 10.3632 1.33266 11.002 1.61213L16.002 3.79963C16.912 4.19774 17.5 5.09678 17.5 6.09003V10.8333C17.5 14.9755 14.1421 18.3333 10 18.3333C5.85786 18.3333 2.5 14.9755 2.5 10.8333V6.09003C2.5 5.09678 3.08798 4.19774 3.99795 3.79963L8.99795 1.61213ZM10 7.08333C9.19458 7.08333 8.54167 7.73625 8.54167 8.54167C8.54167 9.34708 9.19458 10 10 10C10.8054 10 11.4583 9.34708 11.4583 8.54167C11.4583 7.73625 10.8054 7.08333 10 7.08333ZM6.875 8.54167C6.875 6.81578 8.27411 5.41667 10 5.41667C11.7259 5.41667 13.125 6.81578 13.125 8.54167C13.125 10.2676 11.7259 11.6667 10 11.6667C8.27411 11.6667 6.875 10.2676 6.875 8.54167Z`,
          }),
        })));
  }))();
}
var Sn, Cn;
function wn() {
  return (wn = e(() => {
    (y(),
      (Sn = b()),
      (Cn = (e) =>
        (0, Sn.jsxs)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          ...e,
          children: [
            (0, Sn.jsx)(`path`, {
              d: `M10.1497 9.84826C10.2458 10.5319 9.76947 11.164 9.08584 11.2601C8.4022 11.3561 7.77011 10.8798 7.67403 10.1962C7.57795 9.51256 8.05426 8.88047 8.7379 8.78439C9.42154 8.68831 10.0536 9.16462 10.1497 9.84826Z`,
              fill: `currentColor`,
            }),
            (0, Sn.jsx)(`path`, {
              d: `M11.8995 1.42282L14.78 1.7765C15.4459 1.85824 15.9954 1.9257 16.4385 2.01724C16.8988 2.11231 17.3161 2.24631 17.6925 2.50014C18.276 2.89377 18.72 3.46205 18.9608 4.12353C19.116 4.55008 19.1451 4.98746 19.126 5.45705C19.1076 5.90917 19.0401 6.45868 18.9584 7.12448L18.6047 10.005C18.5229 10.6708 18.4555 11.2203 18.3639 11.6635C18.2689 12.1237 18.1349 12.5411 17.881 12.9174C17.4874 13.501 16.9191 13.945 16.2576 14.1858C16.1898 14.2104 16.1212 14.2321 16.0517 14.251C15.6075 14.3715 15.1497 14.1092 15.0292 13.665C14.9086 13.2208 15.171 12.7631 15.6152 12.6425C15.6405 12.6356 15.6645 12.628 15.6876 12.6196C16.0183 12.4992 16.3025 12.2772 16.4993 11.9854C16.5811 11.8642 16.6576 11.6853 16.7317 11.3263C16.8078 10.9578 16.8676 10.4762 16.9546 9.76775L17.2999 6.95553C17.3869 6.24704 17.4454 5.76533 17.4607 5.38932C17.4756 5.02306 17.4447 4.83102 17.3946 4.69356C17.2743 4.36283 17.0523 4.07869 16.7605 3.88187C16.6392 3.80007 16.4603 3.7236 16.1014 3.64945C15.7328 3.57332 15.2513 3.51354 14.5428 3.42655L11.7306 3.08125C11.0221 2.99426 10.5404 2.93577 10.1643 2.92048C9.79809 2.90558 9.60605 2.93651 9.46859 2.98654C9.13785 3.10692 8.85371 3.32891 8.6569 3.62071C8.60118 3.70331 8.54784 3.81305 8.49635 3.98681C8.36558 4.42808 7.90185 4.67978 7.46059 4.54901C7.01932 4.41824 6.76761 3.95451 6.89838 3.51325C6.98573 3.21849 7.10272 2.94438 7.27517 2.68872C7.6688 2.10513 8.23708 1.66114 8.89856 1.42039C9.32511 1.26514 9.76249 1.23609 10.2321 1.25519C10.6842 1.27357 11.2337 1.34105 11.8995 1.42282ZM9.8002 7.33357C9.42419 7.34887 8.94248 7.40736 8.23398 7.49435L5.42177 7.83965C4.71328 7.92664 4.23173 7.98642 3.86318 8.06255C3.5042 8.1367 3.32535 8.21317 3.20408 8.29497C2.91229 8.49178 2.69029 8.77592 2.56991 9.10666C2.51988 9.24412 2.48895 9.43615 2.50385 9.80241C2.51914 10.1784 2.57764 10.6601 2.66463 11.3686L2.8959 13.2522C3.0699 13.0634 3.23086 12.8955 3.3828 12.75C3.70865 12.438 4.04134 12.1802 4.44599 12.0149C5.07542 11.7576 5.76847 11.6991 6.43215 11.847C6.85881 11.9421 7.23006 12.1404 7.60366 12.3932C7.96268 12.6362 8.37544 12.9665 8.87449 13.3657L11.9285 15.8089C12.0457 15.6652 12.1388 15.5021 12.203 15.3257C12.253 15.1882 12.2839 14.9962 12.269 14.6299C12.2537 14.2539 12.1953 13.7722 12.1083 13.0637L11.763 10.2515C11.676 9.543 11.6162 9.06145 11.5401 8.69291C11.4659 8.33392 11.3894 8.15507 11.3076 8.0338C11.1108 7.74201 10.8267 7.52002 10.496 7.39964C10.3585 7.34961 10.1665 7.31867 9.8002 7.33357ZM10.1193 16.496L7.85936 14.688C7.32772 14.2627 6.96678 13.9747 6.66944 13.7735C6.38047 13.5779 6.20839 13.5047 6.06957 13.4737C5.73773 13.3998 5.39121 13.4291 5.0765 13.5577C4.94485 13.6115 4.78749 13.7125 4.53545 13.9539C4.27612 14.2022 3.96864 14.5466 3.51594 15.0552L3.17737 15.4355C3.19527 15.5453 3.21352 15.646 3.23282 15.7394C3.30698 16.0984 3.38345 16.2773 3.46524 16.3985C3.66206 16.6903 3.9462 16.9123 4.27694 17.0327C4.41439 17.0827 4.60643 17.1137 4.97269 17.0988C5.34871 17.0835 5.83041 17.025 6.53891 16.938L9.35112 16.5927C9.64307 16.5568 9.89648 16.5256 10.1193 16.496ZM9.73247 5.66828C10.2021 5.64918 10.6394 5.67823 11.066 5.83348C11.7275 6.07424 12.2957 6.51823 12.6894 7.10181C12.9432 7.47813 13.0772 7.8955 13.1723 8.35576C13.2638 8.79891 13.3313 9.34843 13.413 10.0143L13.7667 12.8947C13.8485 13.5605 13.9159 14.1101 13.9343 14.5622C13.9534 15.0318 13.9244 15.4692 13.7691 15.8957C13.5284 16.5572 13.0844 17.1255 12.5008 17.5191C12.1245 17.7729 11.7071 17.9069 11.2469 18.002C10.8037 18.0935 10.2542 18.161 9.58836 18.2427L6.70785 18.5964C6.04205 18.6782 5.49255 18.7457 5.04042 18.7641C4.57084 18.7832 4.13345 18.7541 3.70691 18.5989C3.04543 18.3581 2.47715 17.9141 2.08351 17.3305C1.82968 16.9542 1.69568 16.5368 1.60061 16.0766C1.50908 15.6334 1.44162 15.0839 1.35988 14.4181L1.00619 11.5376C0.924429 10.8718 0.856949 10.3223 0.83856 9.87015C0.81946 9.40056 0.848509 8.96317 1.00376 8.53663C1.24452 7.87515 1.68851 7.30687 2.27209 6.91324C2.64841 6.65941 3.06578 6.52541 3.52603 6.43034C3.96917 6.3388 4.51868 6.27134 5.18448 6.1896L8.06502 5.83591C8.73083 5.75415 9.28034 5.68667 9.73247 5.66828Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var Tn, En;
function Dn() {
  return (Dn = e(() => {
    (y(),
      (Tn = b()),
      (En = (e) =>
        (0, Tn.jsx)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          ...e,
          children: (0, Tn.jsx)(`path`, {
            d: `M10.8555 3.87143L4.29126 11.6665H9.16672C9.42229 11.6665 9.66372 11.7838 9.82172 11.9847C9.97972 12.1855 10.0368 12.4478 9.97659 12.6962L9.14458 16.1282L15.7088 8.33317H10.8334C10.5778 8.33317 10.3364 8.2159 10.1784 8.01502C10.0204 7.81415 9.9633 7.55188 10.0235 7.3035L10.8555 3.87143ZM10.1512 2.12042C11.1432 0.942361 13.0468 1.90659 12.6839 3.40337L11.8929 6.6665H16.1566C17.3966 6.6665 18.0708 8.11575 17.2721 9.0642L9.84894 17.8793C8.85689 19.0573 6.95331 18.0931 7.31617 16.5963L8.10723 13.3332H3.84346C2.60351 13.3332 1.92926 11.8839 2.72796 10.9355L10.1512 2.12042Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var On, kn;
function An() {
  return (An = e(() => {
    (y(),
      (On = b()),
      (kn = (e) =>
        (0, On.jsx)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          ...e,
          children: (0, On.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M2.33965 7.05364C3.96684 5.42646 6.60502 5.42646 8.23221 7.05364L9.99997 8.82141L11.7677 7.05364C13.3949 5.42646 16.0331 5.42646 17.6603 7.05364C19.2875 8.68082 19.2875 11.319 17.6603 12.9462C16.0331 14.5734 13.3949 14.5734 11.7677 12.9462L9.99997 11.1784L8.23221 12.9462C6.60502 14.5734 3.96684 14.5734 2.33965 12.9462C0.712467 11.319 0.712467 8.68082 2.33965 7.05364ZM8.82146 9.99992L7.0537 8.23215C6.07739 7.25584 4.49447 7.25584 3.51816 8.23215C2.54185 9.20846 2.54185 10.7914 3.51816 11.7677C4.49447 12.744 6.07739 12.744 7.0537 11.7677L8.82146 9.99992ZM11.1785 9.99992L12.9463 11.7677C13.9226 12.744 15.5055 12.744 16.4818 11.7677C17.4581 10.7914 17.4581 9.20846 16.4818 8.23215C15.5055 7.25584 13.9226 7.25584 12.9463 8.23215L11.1785 9.99992Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var jn, Mn;
function Nn() {
  return (Nn = e(() => {
    (y(),
      (jn = b()),
      (Mn = (e) =>
        (0, jn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, jn.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M7.71493 1.66667H12.2838C12.9546 1.66666 13.5082 1.66665 13.9592 1.70349C14.4276 1.74177 14.8582 1.8239 15.2627 2.02998C15.8899 2.34956 16.3998 2.85949 16.7194 3.4867C16.9254 3.89114 17.0076 4.32173 17.0459 4.79015C17.0827 5.24114 17.0827 5.79476 17.0827 6.46556V17.5C17.0827 17.8203 16.8991 18.1123 16.6103 18.2511C16.3216 18.3899 15.9789 18.3508 15.7288 18.1507L14.166 16.9005L12.6033 18.1507C12.2989 18.3942 11.8665 18.3942 11.5621 18.1507L9.99935 16.9005L8.4366 18.1507C8.13225 18.3942 7.69979 18.3942 7.39544 18.1507L5.83268 16.9005L4.26993 18.1507C4.01979 18.3508 3.67708 18.3899 3.38836 18.2511C3.09964 18.1123 2.91602 17.8203 2.91602 17.5L2.91602 6.46558C2.91601 5.79478 2.916 5.24114 2.95284 4.79015C2.99112 4.32173 3.07325 3.89114 3.27933 3.4867C3.59891 2.85949 4.10884 2.34956 4.73605 2.02998C5.14049 1.8239 5.57108 1.74177 6.0395 1.70349C6.49049 1.66665 7.04413 1.66666 7.71493 1.66667ZM6.17521 3.36463C5.80987 3.39448 5.62303 3.44858 5.4927 3.51499C5.1791 3.67478 4.92413 3.92975 4.76434 4.24335C4.69793 4.37368 4.64383 4.56052 4.61398 4.92587C4.58333 5.30094 4.58268 5.78618 4.58268 6.5V15.7661L5.3121 15.1826C5.61645 14.9391 6.04891 14.9391 6.35326 15.1826L7.91602 16.4328L9.47877 15.1826C9.78312 14.9391 10.2156 14.9391 10.5199 15.1826L12.0827 16.4328L13.6454 15.1826C13.9498 14.9391 14.3822 14.9391 14.6866 15.1826L15.416 15.7661V6.5C15.416 5.78618 15.4154 5.30094 15.3847 4.92587C15.3549 4.56052 15.3008 4.37368 15.2344 4.24335C15.0746 3.92975 14.8196 3.67478 14.506 3.51499C14.3757 3.44858 14.1888 3.39448 13.8235 3.36463C13.4484 3.33398 12.9632 3.33333 12.2494 3.33333H7.74935C7.03553 3.33333 6.55029 3.33398 6.17521 3.36463ZM7.08268 7.5C7.08268 7.03976 7.45578 6.66667 7.91602 6.66667H12.0827C12.5429 6.66667 12.916 7.03976 12.916 7.5C12.916 7.96024 12.5429 8.33333 12.0827 8.33333H7.91602C7.45578 8.33333 7.08268 7.96024 7.08268 7.5ZM7.08268 10.8333C7.08268 10.3731 7.45578 10 7.91602 10H10.416C10.8763 10 11.2494 10.3731 11.2494 10.8333C11.2494 11.2936 10.8763 11.6667 10.416 11.6667H7.91602C7.45578 11.6667 7.08268 11.2936 7.08268 10.8333Z`,
          }),
        })));
  }))();
}
var Pn, Fn;
function In() {
  return (In = e(() => {
    (y(),
      (Pn = b()),
      (Fn = (e) =>
        (0, Pn.jsx)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          ...e,
          children: (0, Pn.jsx)(`path`, {
            d: `M7.49996 5.83341C7.49996 3.53223 9.36544 1.66675 11.6666 1.66675C13.9678 1.66675 15.8333 3.53223 15.8333 5.83341V12.5001C15.8333 15.7217 13.2216 18.3334 9.99996 18.3334C6.7783 18.3334 4.16663 15.7217 4.16663 12.5001V7.50008C4.16663 7.03984 4.53972 6.66675 4.99996 6.66675C5.4602 6.66675 5.83329 7.03984 5.83329 7.50008V12.5001C5.83329 14.8013 7.69877 16.6667 9.99996 16.6667C12.3011 16.6667 14.1666 14.8013 14.1666 12.5001V5.83341C14.1666 4.4527 13.0473 3.33341 11.6666 3.33341C10.2859 3.33341 9.16663 4.4527 9.16663 5.83341V12.5001C9.16663 12.9603 9.53972 13.3334 9.99996 13.3334C10.4602 13.3334 10.8333 12.9603 10.8333 12.5001V7.50008C10.8333 7.03984 11.2064 6.66675 11.6666 6.66675C12.1269 6.66675 12.5 7.03984 12.5 7.50008V12.5001C12.5 13.8808 11.3807 15.0001 9.99996 15.0001C8.61925 15.0001 7.49996 13.8808 7.49996 12.5001V5.83341Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var Ln, Rn;
function zn() {
  return (zn = e(() => {
    (y(),
      (Ln = b()),
      (Rn = (e) =>
        (0, Ln.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Ln.jsx)(`path`, {
            d: `M12.2517 12.3314H7.74878V13.3333C7.74878 14.3468 8.5703 15.1683 9.58374 15.1683H10.4167C11.4302 15.1683 12.2517 14.3468 12.2517 13.3333V12.3314ZM1.00171 10.8333C1.00171 8.52434 2.62085 6.59437 4.78589 6.11557C5.64857 4.0899 7.65738 2.66844 9.99976 2.6683C12.9202 2.6683 15.3235 4.87836 15.6306 7.71713C17.5392 8.01943 18.9986 9.67279 18.9988 11.6664C18.9988 13.147 18.193 14.4389 16.9998 15.1292C16.6819 15.3131 16.2755 15.2048 16.0916 14.8871C15.9077 14.5692 16.016 14.1628 16.3337 13.9789C17.133 13.5165 17.6687 12.6532 17.6687 11.6664C17.6685 10.1928 16.4733 8.99838 14.9998 8.99838C14.6326 8.99821 14.3347 8.7005 14.3347 8.33334C14.3347 5.93919 12.3939 3.99838 9.99976 3.99838C8.21993 3.99851 6.68949 5.07167 6.02222 6.60776L5.90015 6.92123C5.82846 7.12892 5.65965 7.28554 5.4519 7.34409L5.36011 7.36362C3.65031 7.59424 2.33179 9.06021 2.33179 10.8333C2.33179 11.9071 2.81442 12.8679 3.5769 13.5111L3.73315 13.6351L3.83179 13.7269C4.03671 13.9585 4.05795 14.3099 3.86499 14.5667C3.67195 14.8234 3.32898 14.9003 3.04956 14.7679L2.93433 14.6986L2.71948 14.5277C1.67008 13.6423 1.00171 12.3158 1.00171 10.8333ZM13.5818 13.3333C13.5818 14.9978 12.2968 16.3611 10.6648 16.4876V17.5003C10.6646 17.8675 10.3669 18.1654 9.99976 18.1654C9.63274 18.1652 9.33489 17.8673 9.33472 17.5003V16.4876C7.70302 16.3608 6.4187 14.9976 6.4187 13.3333V11.6664C6.41888 11.2992 6.71658 11.0013 7.08374 11.0013H7.6687V10.0003C7.6687 9.63307 7.96647 9.3353 8.33374 9.3353C8.70086 9.33547 8.99878 9.63317 8.99878 10.0003V11.0013H11.0017V10.0003C11.0017 9.63307 11.2995 9.3353 11.6667 9.3353C12.034 9.3353 12.3318 9.63307 12.3318 10.0003V11.0013H12.9167C13.2839 11.0013 13.5816 11.2992 13.5818 11.6664V13.3333Z`,
          }),
        })));
  }))();
}
var Bn, Vn;
function Hn() {
  return (Hn = e(() => {
    (y(),
      (Bn = b()),
      (Vn = (e) =>
        (0, Bn.jsx)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          ...e,
          children: (0, Bn.jsx)(`path`, {
            d: `M14.3775 9.87703C15.2834 9.1382 16.6198 9.19131 17.4642 10.0357C18.3087 10.8801 18.3618 12.2166 17.6229 13.1225L17.4642 13.2974L13.6556 17.106C13.2259 17.5358 12.688 17.8386 12.1013 17.9841L11.8474 18.037L10.1384 18.3219C9.87312 18.366 9.60271 18.2792 9.41248 18.0891C9.22231 17.8989 9.13568 17.6285 9.17973 17.3632L9.46293 15.655L9.51583 15.4003C9.66116 14.8127 9.96437 14.2739 10.3947 13.8435L14.2025 10.0357L14.3775 9.87703ZM16.2858 11.2141C16.0517 10.9799 15.681 10.9653 15.4297 11.1702L15.3809 11.2141L11.5731 15.0219C11.3581 15.2369 11.2064 15.5063 11.1337 15.7999L11.1076 15.9277L11.014 16.4859L11.5731 16.3931L11.7001 16.3671C11.9935 16.2943 12.2624 16.1425 12.4773 15.9277L16.2858 12.1191L16.3298 12.0702C16.5346 11.8189 16.52 11.4483 16.2858 11.2141ZM15 7.08325V3.99976C15 3.86181 14.8881 3.75001 14.7502 3.74992H9.16671V11.6666C9.16671 12.1268 8.79361 12.4999 8.33337 12.4999C7.87314 12.4999 7.50004 12.1268 7.50004 11.6666V3.74992H6.66671C5.74623 3.74992 5.00004 4.49611 5.00004 5.41659V14.5833C5.00004 15.5037 5.74623 16.2499 6.66671 16.2499C7.12694 16.2499 7.50004 16.623 7.50004 17.0833C7.50004 17.5435 7.12694 17.9166 6.66671 17.9166C4.82576 17.9166 3.33337 16.4242 3.33337 14.5833V5.41659C3.33337 3.57564 4.82576 2.08325 6.66671 2.08325H14.7502C15.8086 2.08334 16.6666 2.94134 16.6667 3.99976V7.08325C16.6667 7.54349 16.2936 7.91659 15.8334 7.91659C15.3731 7.91659 15 7.54349 15 7.08325Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var Un, Wn;
function Gn() {
  return (Gn = e(() => {
    (y(),
      (Un = b()),
      (Wn = (e) =>
        (0, Un.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Un.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M10.833 3.91846C12.581 3.91846 13.998 5.33551 13.998 7.0835V7.46143L16.4111 5.69482C17.3128 5.03558 18.5818 5.67928 18.582 6.79639V13.2026C18.582 14.3201 17.3129 14.964 16.4111 14.3042L13.998 12.5376V12.9165C13.998 14.6645 12.581 16.0815 10.833 16.0815H5C3.25202 16.0815 1.83496 14.6645 1.83496 12.9165V7.0835C1.83496 5.33551 3.25202 3.91846 5 3.91846H10.833ZM5 5.24854C3.98656 5.24854 3.16504 6.07005 3.16504 7.0835V12.9165C3.16504 13.9299 3.98656 14.7515 5 14.7515H10.833C11.8465 14.7515 12.668 13.9299 12.668 12.9165V7.0835C12.668 6.07005 11.8465 5.24854 10.833 5.24854H5ZM17.209 6.76123C17.209 6.76123 17.2027 6.76346 17.1963 6.76807L13.998 9.10986V10.8892L17.1963 13.231C17.2028 13.2357 17.209 13.2388 17.209 13.2388L17.2129 13.2397C17.2166 13.2398 17.2249 13.2382 17.2334 13.2339C17.2418 13.2295 17.2472 13.224 17.249 13.2212L17.251 13.2173C17.251 13.2173 17.252 13.2104 17.252 13.2026V6.79639C17.2519 6.7889 17.251 6.78271 17.251 6.78271L17.249 6.77783C17.2471 6.77491 17.2418 6.76954 17.2334 6.76514C17.2249 6.76081 17.2166 6.76012 17.2129 6.76025L17.209 6.76123Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function Kn() {
  let e = (0, qn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Jn.jsx)(mn, {
          className: `shrink`,
          height: 28,
          width: 28,
          "aria-hidden": `true`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var qn, Jn, Yn;
function Xn() {
  return (Xn = e(() => {
    ((qn = A()),
      Re(),
      ze(),
      _t(),
      hn(),
      Ae(),
      Te(),
      vn(),
      Me(),
      xn(),
      wn(),
      Dn(),
      An(),
      Nn(),
      In(),
      zn(),
      Hn(),
      et(),
      tt(),
      Ce(),
      Gn(),
      Le(),
      (Jn = b()),
      (Yn = {
        BriefcaseIcon: xe,
        CodexIcon: Oe,
        LightningThickIcon: En,
        PaperClipThickIcon: Fn,
        ImagesThickIcon: Cn,
        RememberChatOnThickIcon: Vn,
        SparklePlusIcon: be,
        PluginIcon: Rn,
        LoopCompactIcon: kn,
        VoiceIcon: ht,
        VideoIcon: Wn,
        TrendingIcon: we,
        SparkleIcon: Ne,
        FlaskProIcon: Pe,
        IdentityThickIcon: bn,
        FolderOpenIcon: _n,
        AddSourcesIcon: De,
        ChatsIcon: Fe,
        PaidIcon: Mn,
        GroupIcon: je,
      }));
  }))();
}
var Zn, Qn;
function $n() {
  return ($n = e(() => {
    ((Zn = b()),
      (Qn = (e) =>
        (0, Zn.jsxs)(`svg`, {
          width: `1em`,
          height: `1em`,
          viewBox: `0 0 24 24`,
          fill: `currentColor`,
          ...e,
          children: [
            (0, Zn.jsx)(`g`, {
              clipPath: `url(#clip0_8150_6577)`,
              children: (0, Zn.jsx)(`path`, {
                d: `M13.7958 23.893C13.003 23.893 12.2498 23.7423 11.5362 23.441C10.8226 23.1398 10.1883 22.7195 9.6333 22.1804C9.03072 22.3865 8.40436 22.4896 7.75421 22.4896C6.69177 22.4896 5.70862 22.228 4.80476 21.7047C3.90089 21.1814 3.17146 20.4678 2.61645 19.5639C2.0773 18.6601 1.80773 17.6531 1.80773 16.5431C1.80773 16.0833 1.87116 15.5838 1.99802 15.0446C1.36373 14.4579 0.872151 13.784 0.52329 13.0228C0.17443 12.2458 0 11.4371 0 10.5966C0 9.74035 0.182359 8.91578 0.547076 8.12291C0.911794 7.33005 1.41923 6.64818 2.06938 6.07732C2.73538 5.4906 3.50446 5.08624 4.37661 4.86424C4.55104 3.96038 4.91576 3.15165 5.47076 2.43808C6.04162 1.70864 6.73935 1.13778 7.56392 0.725489C8.3885 0.3132 9.26858 0.107056 10.2042 0.107056C10.997 0.107056 11.7502 0.2577 12.4638 0.558988C13.1774 0.860277 13.8117 1.28049 14.3667 1.81964C14.9693 1.6135 15.5956 1.51042 16.2458 1.51042C17.3082 1.51042 18.2914 1.77207 19.1952 2.29536C20.0991 2.81865 20.8206 3.53223 21.3598 4.43609C21.9148 5.33996 22.1923 6.3469 22.1923 7.45691C22.1923 7.91677 22.1288 8.41627 22.002 8.95542C22.6363 9.54214 23.1278 10.224 23.4767 11.001C23.8256 11.7622 24 12.563 24 13.4034C24 14.2597 23.8176 15.0843 23.4529 15.8771C23.0882 16.67 22.5728 17.3598 21.9068 17.9465C21.2567 18.5174 20.4955 18.9138 19.6234 19.1358C19.449 20.0397 19.0763 20.8484 18.5055 21.562C17.9504 22.2914 17.2607 22.8623 16.4361 23.2745C15.6115 23.6868 14.7314 23.893 13.7958 23.893ZM7.96829 20.6581C8.71358 20.6581 9.37166 20.4916 9.94252 20.1586L14.2478 17.6849C14.4222 17.5739 14.5094 17.4232 14.5094 17.2329V15.5679L9.20515 18.6125C8.71358 18.8979 8.222 18.8979 7.73043 18.6125L3.63925 16.2577C3.63925 16.2736 3.63925 16.2973 3.63925 16.3291C3.63925 16.3608 3.63925 16.4004 3.63925 16.448C3.63925 17.225 3.82161 17.9386 4.18632 18.5887C4.5669 19.223 5.09019 19.7225 5.75619 20.0872C6.4222 20.4678 7.15956 20.6581 7.96829 20.6581ZM8.18236 16.781C8.2775 16.8444 8.36472 16.8761 8.444 16.8761C8.52329 16.8603 8.61051 16.8286 8.70565 16.781L10.1566 15.9723L4.87612 12.8801C4.38454 12.6105 4.13875 12.1824 4.13875 11.5957V6.90983C3.44103 7.27455 2.88603 7.78991 2.47374 8.45591C2.0773 9.10606 1.87909 9.82757 1.87909 10.6204C1.87909 11.3657 2.06145 12.0793 2.42616 12.7612C2.80674 13.4272 3.29832 13.9346 3.90089 14.2835L8.18236 16.781ZM13.7721 22.0377C14.5808 22.0377 15.3102 21.8553 15.9604 21.4906C16.6105 21.1259 17.1179 20.6264 17.4827 19.9921C17.8632 19.3578 18.0535 18.6521 18.0535 17.8751V12.9277C18.0535 12.7215 17.9663 12.5709 17.7919 12.4757L16.3409 11.5957V17.7324C16.3409 18.3191 16.0951 18.7473 15.6036 19.0169L11.5362 21.3717C12.2339 21.8157 12.9792 22.0377 13.7721 22.0377ZM14.5094 13.4985V10.5015L12.0119 9.07435L9.49058 10.5015V13.4985L12.0119 14.9257L14.5094 13.4985ZM7.65907 6.26761C7.65907 5.68089 7.90486 5.25274 8.39643 4.98317L12.4638 2.62836C11.7661 2.18436 11.0208 1.96236 10.2279 1.96236C9.43508 1.96236 8.71358 2.14472 8.06343 2.50943C7.41328 2.87415 6.89792 3.37365 6.51734 4.00795C6.15263 4.64224 5.97027 5.34789 5.97027 6.12489V11.0486C5.97027 11.2389 6.05748 11.3974 6.23191 11.5243L7.65907 12.4044V6.26761ZM19.885 17.0902C20.5669 16.7413 21.106 16.2339 21.5025 15.5679C21.9148 14.9019 22.1209 14.1725 22.1209 13.3796C22.1209 12.6343 21.9306 11.9287 21.55 11.2627C21.1853 10.5808 20.7017 10.0654 20.0991 9.71657L15.8176 7.24283C15.7225 7.1794 15.6353 7.15562 15.556 7.17147C15.4767 7.17147 15.3895 7.19526 15.2943 7.24283L13.8434 8.02777L19.1477 11.1437C19.4014 11.2864 19.5837 11.4609 19.6947 11.667C19.8216 11.8573 19.885 12.1031 19.885 12.4044V17.0902ZM14.7948 5.33996C15.2864 5.03867 15.778 5.03867 16.2696 5.33996L20.3608 7.74234C20.3608 7.69476 20.3608 7.64719 20.3608 7.59962C20.3608 6.87019 20.1784 6.1804 19.8137 5.53025C19.4648 4.86424 18.9574 4.33302 18.2914 3.93659C17.6412 3.54016 16.888 3.34194 16.0317 3.34194C15.2864 3.34194 14.6283 3.50844 14.0575 3.84145L9.75223 6.31518C9.5778 6.42618 9.49058 6.57683 9.49058 6.76711V8.43213L14.7948 5.33996Z`,
                fill: `currentColor`,
              }),
            }),
            (0, Zn.jsx)(`defs`, {
              children: (0, Zn.jsx)(`clipPath`, {
                id: `clip0_8150_6577`,
                children: (0, Zn.jsx)(`rect`, {
                  width: 24,
                  height: 24,
                  fill: `white`,
                }),
              }),
            }),
          ],
        })));
  }))();
}
var er, tr;
function nr() {
  return (nr = e(() => {
    ((er = b()),
      (tr = (e) =>
        (0, er.jsx)(`svg`, {
          width: `1em`,
          height: `1em`,
          viewBox: `0 0 24 24`,
          fill: `currentColor`,
          ...e,
          children: (0, er.jsx)(`path`, {
            d: `M5.63603 5.63603C6.02656 5.24551 6.65972 5.24551 7.05025 5.63603L12 10.5858L16.9497 5.63603C17.3403 5.24551 17.9734 5.24551 18.364 5.63603C18.7545 6.02656 18.7545 6.65972 18.364 7.05025L13.4142 12L18.364 16.9497C18.7545 17.3403 18.7545 17.9734 18.364 18.364C17.9734 18.7545 17.3403 18.7545 16.9497 18.364L12 13.4142L7.05025 18.364C6.65972 18.7545 6.02656 18.7545 5.63603 18.364C5.24551 17.9734 5.24551 17.3403 5.63603 16.9497L10.5858 12L5.63603 7.05025C5.24551 6.65972 5.24551 6.02656 5.63603 5.63603Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function rr(...e) {
  return e.filter(Boolean).join(` `);
}
function ir(e) {
  let t = (0, ur.c)(13),
    { children: n, homeLink: r, onClose: i, busy: a } = e,
    o = a !== void 0 && a,
    s = h(),
    c;
  t[0] === r
    ? (c = t[1])
    : ((c =
        r == null
          ? null
          : (0, fr.jsx)(`div`, {
              className: `absolute start-6 top-6`,
              children: r,
            })),
      (t[0] = r),
      (t[1] = c));
  let l;
  t[2] !== o || t[3] !== s || t[4] !== i
    ? ((l =
        i == null
          ? null
          : (0, fr.jsx)(`button`, {
              type: `button`,
              className: `interactive-button absolute end-4 top-4 flex size-9 items-center justify-center rounded-full hover:bg-token-bg-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50`,
              disabled: o,
              onClick: i,
              "aria-label": s.formatMessage({
                id: `StandaloneCreditCheckout.closeButtonLabel`,
                defaultMessage: `Close`,
                description: `Accessible label for the close button on the standalone credit checkout page. Returns the customer to the surface that opened checkout without purchasing credits. Short action label.`,
              }),
              children: (0, fr.jsx)(tr, {
                width: 20,
                height: 20,
                "aria-hidden": !0,
              }),
            })),
      (t[2] = o),
      (t[3] = s),
      (t[4] = i),
      (t[5] = l))
    : (l = t[5]);
  let d;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, fr.jsx)(`h1`, {
        className: `text-[28px] leading-8.5 font-semibold text-token-text-primary`,
        children: (0, fr.jsx)(u, {
          id: `StandaloneCreditCheckout.heading`,
          defaultMessage: `Checkout`,
          description: `Page title for standalone credit checkout.`,
        }),
      })),
      (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] === n
    ? (f = t[8])
    : ((f = (0, fr.jsxs)(`main`, {
        className: `mx-auto flex w-full max-w-[527px] flex-col gap-8 px-6 pt-[80px] pb-[60px] sm:px-0`,
        children: [d, n],
      })),
      (t[7] = n),
      (t[8] = f));
  let p;
  return (
    t[9] !== c || t[10] !== l || t[11] !== f
      ? ((p = (0, fr.jsxs)(`div`, {
          className: `${V.creditPage} relative min-h-screen bg-token-bg-primary text-token-text-primary`,
          children: [c, l, f],
        })),
        (t[9] = c),
        (t[10] = l),
        (t[11] = f),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
function ar() {
  let e = (0, ur.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, fr.jsx)(Qn, { width: 32, height: 32 })), (e[0] = t))
      : (t = e[0]),
    t
  );
}
function or(e) {
  let t = (0, ur.c)(9),
    { onClick: n, disabled: r, children: i } = e,
    a = r !== void 0 && r,
    o = h(),
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = o.formatMessage({
        id: `checkout.backToPlans`,
        defaultMessage: `Back`,
        description: `Return from the full-page checkout to plan selection`,
      })),
      (t[0] = o),
      (t[1] = s));
  let c;
  t[2] === i
    ? (c = t[3])
    : ((c = i ?? (0, fr.jsx)(Kn, {})), (t[2] = i), (t[3] = c));
  let l;
  return (
    t[4] !== a || t[5] !== n || t[6] !== s || t[7] !== c
      ? ((l = (0, fr.jsx)(`button`, {
          type: `button`,
          "data-testid": `checkout-page-back-button`,
          className: `inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50`,
          disabled: a,
          onClick: n,
          "aria-label": s,
          children: c,
        })),
        (t[4] = a),
        (t[5] = n),
        (t[6] = s),
        (t[7] = c),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
function sr(e) {
  let t = (0, ur.c)(9),
    { children: n, homeLink: r, hasTopBanner: i, className: a } = e,
    o = i !== void 0 && i,
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = rr(`relative flow-root`, a)), (t[0] = a), (t[1] = s));
  let c;
  t[2] !== o || t[3] !== r
    ? ((c =
        r == null
          ? null
          : (0, fr.jsx)(`div`, {
              "data-testid": `checkout-header-controls`,
              className: rr(
                `absolute inset-x-6 top-full hidden items-start justify-between md:flex lg:inset-x-12`,
                o ? `mt-3` : `mt-9`,
              ),
              children: r,
            })),
      (t[2] = o),
      (t[3] = r),
      (t[4] = c))
    : (c = t[4]);
  let l;
  return (
    t[5] !== n || t[6] !== s || t[7] !== c
      ? ((l = (0, fr.jsxs)(`div`, {
          className: s,
          "data-testid": `checkout-top-banner-stack`,
          children: [n, c],
        })),
        (t[5] = n),
        (t[6] = s),
        (t[7] = c),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
function cr(e) {
  let t = (0, ur.c)(13),
    {
      children: n,
      title: r,
      backButton: i,
      className: a,
      hideHeading: o,
      studentOffer: s,
      hasTopBanner: c,
      wallet: l,
      proUsageTiers: u,
    } = e,
    d = o !== void 0 && o,
    f = s !== void 0 && s,
    p = c !== void 0 && c,
    m =
      (l !== void 0 && l) || (u !== void 0 && u)
        ? `w-fit max-w-[1044px] lg:pt-[49px]`
        : `w-fit max-w-[1060px]`,
    h = p ? `md:mt-15` : `md:mt-9`,
    g;
  t[0] !== a || t[1] !== m || t[2] !== h
    ? ((g = rr(
        `mx-auto flex h-fit flex-col px-6 pt-6 sm:pb-15 md:pt-10`,
        m,
        h,
        a,
      )),
      (t[0] = a),
      (t[1] = m),
      (t[2] = h),
      (t[3] = g))
    : (g = t[3]);
  let _;
  t[4] !== i || t[5] !== d || t[6] !== f || t[7] !== r
    ? ((_ = d
        ? (0, fr.jsx)(`h1`, { className: `sr-only`, children: r })
        : (0, fr.jsxs)(`div`, {
            className: rr(
              `relative mb-11 flex items-center`,
              f && `max-sm:mb-5`,
            ),
            children: [
              i,
              (0, fr.jsx)(`h1`, {
                className: `ps-3 text-[28px] leading-8.5 font-medium sm:ps-4`,
                children: r,
              }),
            ],
          })),
      (t[4] = i),
      (t[5] = d),
      (t[6] = f),
      (t[7] = r),
      (t[8] = _))
    : (_ = t[8]);
  let v;
  return (
    t[9] !== n || t[10] !== g || t[11] !== _
      ? ((v = (0, fr.jsxs)(`div`, {
          "data-testid": `checkout-page-content`,
          className: g,
          children: [_, n],
        })),
        (t[9] = n),
        (t[10] = g),
        (t[11] = _),
        (t[12] = v))
      : (v = t[12]),
    v
  );
}
function lr(e) {
  let t = (0, ur.c)(32),
    {
      form: n,
      summary: r,
      stickySummary: i,
      wallet: a,
      proUsageTiers: o,
      premiumBusiness: s,
      premiumBusinessScreenSize: c,
      standaloneCredit: l,
    } = e,
    u = i !== void 0 && i,
    d = a !== void 0 && a,
    f = o !== void 0 && o,
    p = s !== void 0 && s,
    m = l !== void 0 && l,
    h = (0, dr.useRef)(null),
    [g, _] = (0, dr.useState)(!1),
    v,
    y;
  if (
    (t[0] !== m || t[1] !== u
      ? ((v = () => {
          let e = h.current;
          if (!u || m || e == null) return;
          let t = e.parentElement;
          for (
            ;
            t != null &&
            !/(auto|scroll|hidden|overlay)/.test(getComputedStyle(t).overflowY);

          )
            t = t.parentElement;
          let n = () => {
            let n = parseFloat(getComputedStyle(e).top) || 0,
              r = t?.clientHeight ?? window.innerHeight;
            _(e.offsetHeight + n <= r);
          };
          n();
          let r = new ResizeObserver(n);
          return (
            r.observe(e, { box: `border-box` }),
            t != null && r.observe(t),
            window.addEventListener(`resize`, n),
            () => {
              (r.disconnect(), window.removeEventListener(`resize`, n));
            }
          );
        }),
        (y = [u, m]),
        (t[0] = m),
        (t[1] = u),
        (t[2] = v),
        (t[3] = y))
      : ((v = t[2]), (y = t[3])),
    (0, dr.useEffect)(v, y),
    m)
  ) {
    let e;
    t[4] === r
      ? (e = t[5])
      : ((e = (0, fr.jsx)(`div`, {
          className: `flex flex-col gap-6`,
          children: r,
        })),
        (t[4] = r),
        (t[5] = e));
    let i;
    return (
      t[6] !== n || t[7] !== e
        ? ((i = (0, fr.jsxs)(`div`, {
            className: `flex min-w-0 flex-col gap-8`,
            children: [n, e],
          })),
          (t[6] = n),
          (t[7] = e),
          (t[8] = i))
        : (i = t[8]),
      i
    );
  }
  let b;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = rr(
        `flex flex-col justify-between pb-12 sm:pb-0`,
        `p-x-20 gap-4 sm:gap-6 md:gap-12 lg:gap-18`,
        `sm:flex-row`,
      )),
      (t[9] = b))
    : (b = t[9]);
  let x = (p || d || f) && `lg:shrink-0`,
    S = f && `lg:w-[527px]`,
    C;
  t[10] !== S || t[11] !== x
    ? ((C = rr(
        `flex flex-col sm:max-w-[calc(100vw-380px)] md:max-w-[calc(100vw-480px)]`,
        x,
        S,
      )),
      (t[10] = S),
      (t[11] = x),
      (t[12] = C))
    : (C = t[12]);
  let w;
  t[13] === c
    ? (w = t[14])
    : ((w = c === `large` ? { width: `527px` } : void 0),
      (t[13] = c),
      (t[14] = w));
  let T;
  t[15] !== n || t[16] !== C || t[17] !== w
    ? ((T = (0, fr.jsx)(`div`, {
        "data-testid": `checkout-form-column`,
        className: C,
        style: w,
        children: n,
      })),
      (t[15] = n),
      (t[16] = C),
      (t[17] = w),
      (t[18] = T))
    : (T = t[18]);
  let E = u && `md:top-6 md:self-start`,
    D = u && g && `md:sticky`,
    O = p
      ? `lg:shrink-0`
      : d || f
        ? `md:w-[397px] md:max-w-[397px]`
        : `md:max-w-[432px]`,
    k;
  t[19] !== E || t[20] !== D || t[21] !== O
    ? ((k = rr(
        `flex max-w-[calc(100vw-48px)] flex-col gap-6 sm:max-w-[320px]`,
        E,
        D,
        O,
      )),
      (t[19] = E),
      (t[20] = D),
      (t[21] = O),
      (t[22] = k))
    : (k = t[22]);
  let A;
  t[23] === c
    ? (A = t[24])
    : ((A =
        c === `large`
          ? { maxWidth: `378px`, width: `378px` }
          : c === `medium`
            ? { maxWidth: `378px` }
            : void 0),
      (t[23] = c),
      (t[24] = A));
  let j;
  t[25] !== r || t[26] !== k || t[27] !== A
    ? ((j = (0, fr.jsx)(`div`, {
        ref: h,
        "data-testid": `checkout-summary-column`,
        className: k,
        style: A,
        children: r,
      })),
      (t[25] = r),
      (t[26] = k),
      (t[27] = A),
      (t[28] = j))
    : (j = t[28]);
  let M;
  return (
    t[29] !== T || t[30] !== j
      ? ((M = (0, fr.jsxs)(`div`, { className: b, children: [T, j] })),
        (t[29] = T),
        (t[30] = j),
        (t[31] = M))
      : (M = t[31]),
    M
  );
}
var ur, dr, fr;
function pr() {
  return (pr = e(() => {
    ((ur = A()), $n(), nr(), (dr = y()), f(), Xn(), I(), (fr = b()));
  }))();
}
function mr({ scheduledDiscountPreview: e, currency: t }) {
  if (!e) return null;
  let {
      discount_amount: n,
      discount_type: r,
      duration_in_months: i,
      start_in_months: a,
    } = e,
    o = Number(a),
    s = Number(i),
    c = Number(n);
  if (
    Number.isNaN(o) ||
    Number.isNaN(s) ||
    Number.isNaN(c) ||
    o <= 0 ||
    s <= 0 ||
    c <= 0
  )
    return null;
  if (r === `percentage`) {
    let e = c / 100;
    return !Number.isFinite(e) || e <= 0
      ? null
      : {
          descriptor:
            s === 1
              ? hr.scheduledPercentDiscountSingle
              : hr.scheduledPercentDiscountPlural,
          values: { startInMonths: o, durationInMonths: s, percentOff: e },
        };
  }
  let l = jt({ amountMinorUnits: Math.trunc(c), currency: t });
  return {
    descriptor:
      s === 1
        ? hr.scheduledFixedDiscountSingle
        : hr.scheduledFixedDiscountPlural,
    values: { startInMonths: o, durationInMonths: s, formattedAmount: l },
  };
}
var hr;
function gr() {
  return (gr = e(() => {
    (f(),
      Ot(),
      (hr = i({
        scheduledPercentDiscountSingle: {
          id: `InvoiceSummary.scheduledPercentDiscountSingle`,
          description: `Scheduled percent discount when duration is 1 month`,
          defaultMessage: `{startInMonths, selectordinal, one {After #st month} two {After #nd month} few {After #rd month} other {After #th month}}, next month is {percentOff, number, ::percent} off`,
        },
        scheduledPercentDiscountPlural: {
          id: `InvoiceSummary.scheduledPercentDiscountPlural`,
          description: `Scheduled percent discount when duration is multiple months`,
          defaultMessage: `{startInMonths, selectordinal, one {After #st month} two {After #nd month} few {After #rd month} other {After #th month}}, next {durationInMonths} months are {percentOff, number, ::percent} off`,
        },
        scheduledFixedDiscountSingle: {
          id: `InvoiceSummary.scheduledFixedDiscountSingle`,
          description: `Scheduled fixed-amount discount when duration is 1 month`,
          defaultMessage: `{startInMonths, selectordinal, one {After #st month} two {After #nd month} few {After #rd month} other {After #th month}}, next month is {formattedAmount} off`,
        },
        scheduledFixedDiscountPlural: {
          id: `InvoiceSummary.scheduledFixedDiscountPlural`,
          description: `Scheduled fixed-amount discount when duration is multiple months`,
          defaultMessage: `{startInMonths, selectordinal, one {After #st month} two {After #nd month} few {After #rd month} other {After #th month}}, next {durationInMonths} months are {formattedAmount} off`,
        },
      })));
  }))();
}
function _r(...e) {
  return e.filter(Boolean).join(` `);
}
function vr(e) {
  "use forget";
  let t = (0, Cr.c)(27),
    {
      localizeKoreanTaxLabels: n,
      taxAmounts: r,
      currency: i,
      taxExclusiveAmount: a,
      taxPercent: o,
      isLoading: s,
      showAmountPlaceholderWhenLoading: c,
      spacingVariant: l,
    } = e,
    u = l === void 0 ? `default` : l,
    d = h();
  if (r.length === 0 || (s && c)) {
    let e;
    t[0] === d
      ? (e = t[1])
      : ((e = d.formatMessage(J.estimatedTax)), (t[0] = d), (t[1] = e));
    let n =
        u === `standaloneCredit`
          ? `text-[var(--checkout-text-secondary,var(--text-secondary))]!`
          : void 0,
      r;
    return (
      t[2] !== i || t[3] !== s || t[4] !== c || t[5] !== e || t[6] !== n
        ? ((r = (0, wr.jsx)(br, {
            isLoading: s,
            showAmountPlaceholderWhenLoading: c,
            amountMinorUnits: 0,
            amountClassName: `text-[var(--checkout-text-secondary,var(--text-secondary))] font-normal`,
            currency: i,
            title: e,
            titleClassName: n,
          })),
          (t[2] = i),
          (t[3] = s),
          (t[4] = c),
          (t[5] = e),
          (t[6] = n),
          (t[7] = r))
        : (r = t[7]),
      r
    );
  }
  {
    let e;
    if (
      t[8] !== i ||
      t[9] !== d ||
      t[10] !== s ||
      t[11] !== n ||
      t[12] !== c ||
      t[13] !== u ||
      t[14] !== r ||
      t[15] !== a ||
      t[16] !== o
    ) {
      let l;
      (t[18] !== i ||
      t[19] !== d ||
      t[20] !== s ||
      t[21] !== n ||
      t[22] !== c ||
      t[23] !== u ||
      t[24] !== a ||
      t[25] !== o
        ? ((l = (e, t) => {
            let r = e.displayName ? e.displayName : d.formatMessage(J.tax),
              l = yr({
                minorUnitsAmount: e.minorUnitsAmount,
                taxExclusiveAmount: a,
                taxPercent: o,
              }),
              f = it({ name: r, rate: l, localizeKoreanTaxLabels: n, intl: d });
            return (0, wr.jsx)(
              br,
              {
                isLoading: s,
                showAmountPlaceholderWhenLoading: c,
                amountMinorUnits: e.minorUnitsAmount,
                amountClassName: `text-[var(--checkout-text-secondary,var(--text-secondary))] font-normal`,
                currency: i,
                title: f,
                titleClassName:
                  u === `standaloneCredit`
                    ? `text-[var(--checkout-text-secondary,var(--text-secondary))]!`
                    : void 0,
              },
              t,
            );
          }),
          (t[18] = i),
          (t[19] = d),
          (t[20] = s),
          (t[21] = n),
          (t[22] = c),
          (t[23] = u),
          (t[24] = a),
          (t[25] = o),
          (t[26] = l))
        : (l = t[26]),
        (e = r.map(l)),
        (t[8] = i),
        (t[9] = d),
        (t[10] = s),
        (t[11] = n),
        (t[12] = c),
        (t[13] = u),
        (t[14] = r),
        (t[15] = a),
        (t[16] = o),
        (t[17] = e));
    } else e = t[17];
    return e;
  }
}
function yr({ minorUnitsAmount: e, taxExclusiveAmount: t, taxPercent: n }) {
  return t ? (e / t) * 100 : (n ?? 0);
}
function br(e) {
  "use forget";
  let t = (0, Cr.c)(39),
    {
      amountClassName: n,
      amountIcon: r,
      amountMinorUnits: i,
      currency: a,
      subtitle: o,
      subtitleClassName: s,
      title: c,
      quantity: l,
      unitAmountMinorUnits: d,
      className: f,
      titleClassName: p,
      isLoading: m,
      showAmountPlaceholderWhenLoading: g,
    } = e,
    _ = h(),
    v;
  t[0] === f
    ? (v = t[1])
    : ((v = _r(`gap-1 text-[14px]`, f)), (t[0] = f), (t[1] = v));
  let y = m && `loading-shimmer`,
    b;
  t[2] === y
    ? (b = t[3])
    : ((b = _r(`flex w-full`, y)), (t[2] = y), (t[3] = b));
  let x;
  t[4] === p
    ? (x = t[5])
    : ((x = _r(
        `text-[var(--checkout-text-secondary,var(--text-secondary))] font-normal`,
        p,
      )),
      (t[4] = p),
      (t[5] = x));
  let S;
  t[6] !== x || t[7] !== c
    ? ((S = (0, wr.jsx)(`div`, { className: x, children: c })),
      (t[6] = x),
      (t[7] = c),
      (t[8] = S))
    : (S = t[8]);
  let C;
  t[9] !== n ||
  t[10] !== r ||
  t[11] !== i ||
  t[12] !== a ||
  t[13] !== _ ||
  t[14] !== m ||
  t[15] !== g
    ? ((C =
        m && g
          ? (0, wr.jsx)(`div`, {
              "aria-hidden": !0,
              className: `ms-auto h-[1em] w-16 rounded-sm bg-token-text-primary/10`,
            })
          : (0, wr.jsxs)(`div`, {
              className: _r(n, `text-end`, `grow`),
              children: [
                r,
                jt({ amountMinorUnits: i, currency: a, locale: _.locale }),
              ],
            })),
      (t[9] = n),
      (t[10] = r),
      (t[11] = i),
      (t[12] = a),
      (t[13] = _),
      (t[14] = m),
      (t[15] = g),
      (t[16] = C))
    : (C = t[16]);
  let w;
  t[17] !== b || t[18] !== S || t[19] !== C
    ? ((w = (0, wr.jsxs)(`div`, { className: b, children: [S, C] })),
      (t[17] = b),
      (t[18] = S),
      (t[19] = C),
      (t[20] = w))
    : (w = t[20]);
  let T;
  t[21] === l
    ? (T = t[22])
    : ((T =
        l &&
        l > 1 &&
        (0, wr.jsx)(`div`, {
          className: `me-1 rounded-sm bg-gray-100 px-1`,
          children: (0, wr.jsx)(u, {
            ...J.lineItemQuantity,
            values: { itemQuantity: l },
          }),
        })),
      (t[21] = l),
      (t[22] = T));
  let E;
  t[23] !== o || t[24] !== s
    ? ((E =
        o &&
        (0, wr.jsx)(`div`, {
          className:
            s ?? `text-[var(--checkout-text-secondary,var(--text-secondary))]`,
          children: o,
        })),
      (t[23] = o),
      (t[24] = s),
      (t[25] = E))
    : (E = t[25]);
  let D;
  t[26] !== a || t[27] !== _ || t[28] !== l || t[29] !== d
    ? ((D =
        l &&
        l > 1 &&
        d &&
        (0, wr.jsx)(`div`, {
          className: `grow text-end text-[var(--checkout-text-secondary,var(--text-secondary))]`,
          children: (0, wr.jsx)(u, {
            ...J.lineItemPricePerSeat,
            values: {
              formattedAmount: jt({
                amountMinorUnits: d,
                currency: a,
                locale: _.locale,
              }),
            },
          }),
        })),
      (t[26] = a),
      (t[27] = _),
      (t[28] = l),
      (t[29] = d),
      (t[30] = D))
    : (D = t[30]);
  let O;
  t[31] !== D || t[32] !== T || t[33] !== E
    ? ((O = (0, wr.jsxs)(`div`, {
        className: `flex w-full items-baseline text-[12px]`,
        children: [T, E, D],
      })),
      (t[31] = D),
      (t[32] = T),
      (t[33] = E),
      (t[34] = O))
    : (O = t[34]);
  let k;
  return (
    t[35] !== v || t[36] !== O || t[37] !== w
      ? ((k = (0, wr.jsxs)(`div`, { className: v, children: [w, O] })),
        (t[35] = v),
        (t[36] = O),
        (t[37] = w),
        (t[38] = k))
      : (k = t[38]),
    k
  );
}
function xr(e, t, n) {
  let r,
    i = (t.percentOff ?? 0) / 100,
    a =
      t.amount ??
      jt({
        amountMinorUnits: t.minorUnitsAmount,
        currency: n,
        locale: e.locale,
      }),
    o = t.recurring,
    s = o?.type === `repeating` ? o.durationInMonths : null;
  return (
    (r =
      t.recurring && t.recurring.type === `repeating`
        ? i
          ? J.discountPercentOffRecurring
          : J.fixedAmountOffRecurring
        : t.recurring
          ? i
            ? J.discountPercentOffIndefinite
            : J.fixedAmountOffIndefinite
          : i
            ? J.discountPercentOffOnce
            : J.fixedAmountOffOnce),
    e.formatMessage(r, {
      formattedAmount: a,
      percentOff: i,
      durationInMonths: s,
    })
  );
}
function Sr(e) {
  "use forget";
  let t = (0, Cr.c)(19),
    {
      amountClassName: n,
      amountIcon: r,
      discount: i,
      currency: a,
      isNested: o,
      titleOverride: s,
      subtitleOverride: c,
      isLoading: l,
      showAmountPlaceholderWhenLoading: u,
    } = e,
    d = h(),
    f = -1 * i.minorUnitsAmount,
    p;
  t[0] !== a || t[1] !== i || t[2] !== d || t[3] !== c
    ? ((p = c ?? xr(d, i, a)),
      (t[0] = a),
      (t[1] = i),
      (t[2] = d),
      (t[3] = c),
      (t[4] = p))
    : (p = t[4]);
  let m = p,
    g = n ?? `text-blue-500 dark:text-blue-100 font-normal`,
    _;
  t[5] !== d || t[6] !== s
    ? ((_ = s ?? d.formatMessage(J.discountLineItemTitle)),
      (t[5] = d),
      (t[6] = s),
      (t[7] = _))
    : (_ = t[7]);
  let v = o ? `ps-4` : void 0,
    y = o
      ? `text-[var(--checkout-text-secondary,var(--text-secondary))] ps-4`
      : void 0,
    b;
  return (
    t[8] !== r ||
    t[9] !== f ||
    t[10] !== a ||
    t[11] !== l ||
    t[12] !== u ||
    t[13] !== m ||
    t[14] !== g ||
    t[15] !== _ ||
    t[16] !== v ||
    t[17] !== y
      ? ((b = (0, wr.jsx)(br, {
          isLoading: l,
          showAmountPlaceholderWhenLoading: u,
          amountMinorUnits: f,
          amountClassName: g,
          amountIcon: r,
          currency: a,
          title: _,
          subtitle: m,
          titleClassName: v,
          subtitleClassName: y,
        })),
        (t[8] = r),
        (t[9] = f),
        (t[10] = a),
        (t[11] = l),
        (t[12] = u),
        (t[13] = m),
        (t[14] = g),
        (t[15] = _),
        (t[16] = v),
        (t[17] = y),
        (t[18] = b))
      : (b = t[18]),
    b
  );
}
var Cr, wr, J;
function Tr() {
  return (Tr = e(() => {
    ((Cr = A()),
      f(),
      lt(),
      Ot(),
      (wr = b()),
      (J = i({
        balanceAdjustment: {
          id: `InvoiceSummary.balanceAdjustment`,
          defaultMessage: `Adjustments`,
          description: `Short line-item label in a ChatGPT checkout invoice summary. It identifies existing non-gift-card customer credit that lowers the amount due for a purchase billed in a currency other than US dollars. This is a generic billing adjustment, not a gift-card Wallet balance. Keep the label concise.`,
        },
        balanceDue: {
          id: `InvoiceSummary.balanceDue`,
          defaultMessage: `Balance due`,
          description: `Short line-item label in a ChatGPT checkout invoice summary. It identifies a positive customer balance adjustment added to the amount due today.`,
        },
        walletBalance: {
          id: `InvoiceSummary.walletBalance`,
          defaultMessage: `Wallet balance`,
          description: `Short line-item label in a ChatGPT checkout invoice summary. It identifies the pooled wallet balance that has automatically changed the amount due today. The balance can include gift-card funds or other account adjustments.`,
        },
        walletBalanceAvailable: {
          id: `InvoiceSummary.walletBalanceAvailable`,
          defaultMessage: `{availableBalance} available`,
          description: `Short, single-line helper text beneath the Wallet balance label in a ChatGPT checkout invoice summary. It tells an end user how much Wallet credit is currently available on the account, which is distinct from the green amount applied to today's purchase. Placeholder {availableBalance} is the user's locale-formatted available Wallet credit, including its currency symbol; it is never empty or redacted. No links or markup are allowed.`,
        },
        subtotal: {
          id: `InvoiceSummary.subtotal`,
          description: `Text describing the subtotal of the invoice (price before any exclusive taxes, discounts, or prepayments)`,
          defaultMessage: `Subtotal`,
        },
        subtotalTitleSubscription: {
          id: `InvoiceSummary.subtotalTitleSubscription`,
          defaultMessage: `{subscriptionInterval} subscription`,
          description: `{subscriptionInterval} subscription, something like monthly subscription or yearly subscription. Line item that tells the user the total price of the subscription for the given interval.`,
        },
        subtotalTitleSubscriptionWithQuantity: {
          id: `InvoiceSummary.subtotalTitleSubscriptionWithQuantity`,
          defaultMessage: `{seatQuantity, number}x {subscriptionInterval} subscription`,
          description: `Subtotal label shown in checkout redesign when multiple seats are purchased. {seatQuantity} is the number of seats, {subscriptionInterval} is the localized billing cadence (for example, Monthly or Yearly).`,
        },
        standardBusinessSeats: {
          id: `InvoiceSummary.standardBusinessSeats`,
          defaultMessage: `{seatQuantity, plural, one {# standard seat} other {# standard seats}}`,
          description: `Line-item label for Standard seats in a Business checkout invoice summary. {seatQuantity} is the number of Standard seats.`,
        },
        premiumBusinessSeats: {
          id: `InvoiceSummary.premiumBusinessSeats`,
          defaultMessage: `{seatQuantity, plural, one {# premium seat} other {# premium seats}}`,
          description: `Line-item label for Premium seats in a Business checkout invoice summary. {seatQuantity} is the number of Premium seats.`,
        },
        subscriptionIntervalMonthly: {
          id: `InvoiceSummary.subscriptionIntervalMonthly`,
          defaultMessage: `Monthly`,
          description: `Label describing a monthly billing cadence for the redesigned checkout subtotal. Keep it short and capitalize the first letter.`,
        },
        subscriptionIntervalYearly: {
          id: `InvoiceSummary.subscriptionIntervalYearly`,
          defaultMessage: `Yearly`,
          description: `Label describing a yearly billing cadence for the redesigned checkout subtotal. Keep it short and capitalize the first letter.`,
        },
        dueToday: {
          id: `InvoiceSummary.dueToday`,
          description: `Text describing the total due today of the invoice`,
          defaultMessage: `Due today`,
        },
        dueOnDate: {
          id: `InvoiceSummary.dueOnDate`,
          defaultMessage: `Due {renewalDate}`,
          description: `Label for the future subscription charge line in a trial checkout invoice summary. {renewalDate} is a localized date when the first paid subscription invoice is due.`,
        },
        annualSubscription: {
          id: `InvoiceSummary.annualSubscription`,
          defaultMessage: `Annual subscription`,
          description: `Invoice summary line item for the annual subscription amount that will be charged after a free trial ends.`,
        },
        firstMonthLineItemTitle: {
          id: `InvoiceSummary.firstMonthLineItemTitle`,
          defaultMessage: `First month`,
          description: `Left-column line item title for the first billing period in the invoice summary during a first-month-free offer. Neutral noun phrase; do not add 'free,' currency symbols, or punctuation. Short label used as a row title.`,
        },
        firstMonthFreePromotionAppliedLineItemSubtitle: {
          id: `InvoiceSummary.firstMonthFreePromotionAppliedLineItemSubtitle`,
          defaultMessage: `Promotion applied`,
          description: `Standalone helper line below the first-month row in the checkout invoice summary for a first-month-free offer. It confirms that a promotion reduced the first month's price. Short neutral phrase; no punctuation.`,
        },
        afterTrialLineItemTitle: {
          id: `InvoiceSummary.afterTrialLineItemTitle`,
          defaultMessage: `After {trialDurationInDays, number} days`,
          description: `Line item label shown under the invoice total in the checkout summary, indicating when recurring billing begins after a free trial. Displayed on the trial checkout page. Placeholder {trialDurationInDays} is the number of days in the free trial; it is a number and should remain a numeric value.`,
        },
        tax: {
          id: `InvoiceSummary.tax`,
          description: `Text denote the line item is tax`,
          defaultMessage: `Tax`,
        },
        estimatedTax: {
          id: `InvoiceSummary.estimatedTax`,
          description: `Text describing the estimated tax of the invoice`,
          defaultMessage: `Estimated tax`,
        },
        discountLineItemTitle: {
          id: `InvoiceSummary.discountLineItemTitle`,
          description: `Label for the discount line item shown in the redesigned checkout invoice summary. Appears to the left of the discounted amount.`,
          defaultMessage: `Promotion`,
        },
        discountPercentOffIndefinite: {
          id: `InvoiceSummary.discountPercentOffIndefinite`,
          description: `Text describing a discount for a percentage off which applies to an indefinite period`,
          defaultMessage: `{percentOff, number, ::percent} off`,
        },
        lineItemQuantity: {
          id: `InvoiceSummary.lineItemQuantity`,
          description: `Abbreviated label for item quantity shown in a small badge (e.g., 'Qty 3') on an invoice line item. Use a short/abbreviated form suitable for your language. Shown only when quantity > 1; no colon.`,
          defaultMessage: `Qty {itemQuantity, number}`,
        },
        lineItemPricePerSeat: {
          id: `InvoiceSummary.lineItemPricePerSeat`,
          description: `Unit price for a single software license ('seat') displayed on an invoice line item, shown only when quantity > 1. formattedAmount is a preformatted currency string (e.g., '$12.00'); keep it as-is and do not reorder. Do not include billing interval; it is shown separately.`,
          defaultMessage: `{formattedAmount} per seat`,
        },
        discountPercentOffOnce: {
          id: `InvoiceSummary.discountPercentOffOnce`,
          description: `Text describing a discount for a percentage off which applies only to the initial purchase`,
          defaultMessage: `{percentOff, number, ::percent} off for a month`,
        },
        discountPercentOffRecurring: {
          id: `InvoiceSummary.discountPercentOffRecurring`,
          description: `Text describing a discount for a percentage off which applies to a set number of months`,
          defaultMessage: `{percentOff, number, ::percent} off for {durationInMonths, plural, one {a month} other {{durationInMonths, number} months}}`,
        },
        fixedAmountOffIndefinite: {
          id: `InvoiceSummary.fixedAmountOffIndefinite`,
          description: `Text describing a discount for a fixed amount off which applies to an indefinite period`,
          defaultMessage: `{formattedAmount} off`,
        },
        fixedAmountOffOnce: {
          id: `InvoiceSummary.fixedAmountOffOnce`,
          description: `Text describing a discount for a fixed amount off which applies only to the initial purchase`,
          defaultMessage: `{formattedAmount} off for a month`,
        },
        fixedAmountOffRecurring: {
          id: `InvoiceSummary.fixedAmountOffRecurring`,
          description: `Text describing a discount for a fixed amount off which applies to a set number of months`,
          defaultMessage: `{formattedAmount} off for {durationInMonths, plural, one {a month} other {{durationInMonths, number} months}}`,
        },
        scheduledOfferApplied: {
          id: `InvoiceSummary.scheduledOfferApplied`,
          description: `Banner copy shown inside the invoice summary when a scheduled discount is active. {offerName} is the localized scheduled discount description.`,
          defaultMessage: `Offer applied: {offerName}`,
        },
        businessSocialProofBanner: {
          id: `InvoiceSummary.businessSocialProofBannerCapped`,
          description: `Banner copy shown inside the invoice summary sharing the capped number of other businesses that created a workspace today. The number is rounded and capped which is why we show a plus sign.`,
          defaultMessage: `{numRecentPlanCompletions}+ businesses created a workspace today`,
        },
        plusPersonalSocialProofBanner: {
          id: `InvoiceSummary.plusPersonalSocialProofBanner`,
          description: `Banner copy shown inside the invoice summary sidebar on the redesigned ChatGPT checkout page when a user is buying the Plus personal plan. It gives end users evidence that millions of other people recently chose this plan. Keep the tone concise and encouraging because it appears in a small promotional banner.`,
          defaultMessage: `Join millions of people who chose Plus in the past month`,
        },
        goPersonalSocialProofBanner: {
          id: `InvoiceSummary.goPersonalSocialProofBanner`,
          description: `Banner copy shown inside the invoice summary sidebar on the redesigned ChatGPT checkout page when a user is buying the Go personal plan. It gives end users evidence that millions of other people recently chose this plan. Keep the tone concise and encouraging because it appears in a small promotional banner.`,
          defaultMessage: `Join millions of people who chose Go in the past month`,
        },
        noAutoRenewalAtDiscountEnd: {
          id: `InvoiceSummary.noAutoRenewalAtDiscountEnd`,
          description: `Text describing that the subscription will not auto-renew after the discount ends`,
          defaultMessage: `No auto-renew`,
        },
        noCommitmentTitle: {
          id: `InvoiceSummary.noCommitmentTitle`,
          defaultMessage: `No commitment`,
          description: `Short title for a reassurance row in the ChatGPT subscription checkout invoice summary. It tells individual and business checkout users that they are not locked into a long-term commitment. Keep it concise because it appears next to a small icon above explanatory body copy.`,
        },
        noCommitmentDescription: {
          id: `InvoiceSummary.noCommitmentDescription`,
          defaultMessage: `Cancel anytime in Settings. Your subscription will end immediately, and you will receive a refund for the unused portion of your current billing period. <learnMoreLink>Learn more</learnMoreLink>`,
          description: `Body copy for a reassurance row in the ChatGPT subscription checkout invoice summary, shown to individual and business users when the invoice has a recurring subscription. The tone should be reassuring and factual. Keep the <learnMoreLink> tag around only the translated 'Learn more' text.`,
        },
        refundPolicyTitle: {
          id: `InvoiceSummary.refundPolicyTitle`,
          defaultMessage: `Refund policy`,
          description: `Short title for a reassurance row in the ChatGPT subscription checkout invoice summary. It introduces refund-policy details for individual and business checkout users. Keep it concise because it appears next to a small icon above explanatory body copy.`,
        },
        refundPolicyDescription: {
          id: `InvoiceSummary.refundPolicyDescription`,
          defaultMessage: `Full refund available within 7 days of purchase if advanced features have not been used. All other payments are non-refundable, except as required by law. <learnMoreLink>Learn more</learnMoreLink>`,
          description: `Body copy for a refund-policy reassurance row in the ChatGPT subscription checkout invoice summary, shown to individual and business users when the invoice has a recurring subscription. The tone should be reassuring and factual. Keep the <learnMoreLink> tag around only the translated 'Learn more' text.`,
        },
        secureCheckoutTitle: {
          id: `InvoiceSummary.secureCheckoutTitle`,
          defaultMessage: `Secure checkout`,
          description: `Short title for a trust reassurance row in the ChatGPT subscription checkout invoice summary. It tells individual and business checkout users that payment processing is secure. Keep it concise because it appears next to a small lock icon above explanatory body copy.`,
        },
        secureCheckoutDescription: {
          id: `InvoiceSummary.secureCheckoutDescription`,
          defaultMessage: `Your payment details are encrypted and processed securely.`,
          description: `Body copy for a trust reassurance row in the ChatGPT subscription checkout invoice summary, shown to individual and business users when the gated checkout assurances are visible. The tone should be reassuring and factual. The text appears as a short multi-line paragraph next to a small lock icon.`,
        },
        showAllFeatures: {
          id: `CheckoutSummary.showAllFeatures`,
          defaultMessage: `Show all features`,
          description: `Button label in the checkout feature list. Expands the collapsed list to show all features included with the currently selected plan. Imperative tone.`,
        },
      })));
  }))();
}
function Er(...e) {
  return e.filter(Boolean).join(` `);
}
function Dr(e) {
  let t = (0, zr.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, Y.jsx)(Ir, {
          ...e,
          availableAmountMinorUnits: null,
          isWalletCredit: !0,
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Or(e) {
  let t = (0, zr.c)(158),
    {
      localizeKoreanTaxLabels: n,
      checkout: r,
      businessSeatLineItems: i,
      businessDiscountTargetSeatTypes: a,
      isPlanSelectionPending: o,
      isRunningServerUpdate: s,
      walletBalanceAllowed: c,
      WalletBalanceAdjustment: l,
      postTrialChargeData: u,
      onUnexpectedInterval: d,
      afterTotalCallout: f,
      immediateDiscountSettings: p,
      showTrialSummaryLayout: m,
      renewalPreview: g,
      isRenewalPreviewLoading: _,
      hideFirstMonthFreeSummaryTaxLine: v,
      hideTaxLineItems: y,
      hideNoAutoRenewalSubtitle: b,
      showFirstMonthFreeSummaryLayout: x,
      showPremiumSeats: S,
      subtotalTitle: C,
      totalTitleOverride: w,
      totalClassName: T,
      discountAmountClassName: E,
      discountAmountIcon: D,
      discountTitleOverride: O,
      discountSubtitleOverride: k,
      loadingSummaryCheckoutSnapshot: A,
      forceSummaryLoading: j,
      isTaxQuoteLoading: M,
      showBalanceAdjustment: ee,
      assurances: N,
      taxPercent: P,
      useCompactSpacing: F,
      spacingVariant: I,
    } = e,
    te = o !== void 0 && o,
    L = s !== void 0 && s,
    R = c === void 0 || c,
    re = l === void 0 ? Dr : l,
    z = A ?? r,
    B,
    V;
  t[0] !== i || t[1] !== r || t[2] !== z || t[3] !== S
    ? ((B = S
        ? ue({
            businessSeatLineItems: i ?? null,
            lineItems: z.lineItems,
            subtotalMinorUnits: z.total.subtotal.minorUnitsAmount,
          })
        : null),
      (V =
        B == null
          ? null
          : JSON.stringify([
              r.id,
              z.billingAddress,
              z.currency,
              z.discountAmounts,
              z.lineItems,
              z.taxAmounts,
              z.total,
              B,
            ])),
      (t[0] = i),
      (t[1] = r),
      (t[2] = z),
      (t[3] = S),
      (t[4] = B),
      (t[5] = V))
    : ((B = t[4]), (V = t[5]));
  let ie = V,
    [ae, oe] = (0, Br.useState)(null);
  B != null &&
    ie != null &&
    ae?.identity !== ie &&
    oe({ checkout: z, checkoutId: r.id, identity: ie, seatSummaries: B });
  let se = S && B == null && (L || te) && ae?.checkoutId === r.id ? ae : null,
    H = se?.checkout ?? z,
    U = h(),
    W = H.currency,
    ce;
  t[6] !== ee || t[7] !== H.total
    ? ((ce = ee ? ne(H.total) : null),
      (t[6] = ee),
      (t[7] = H.total),
      (t[8] = ce))
    : (ce = t[8]);
  let le = ce,
    fe =
      H.total.subtotal.minorUnitsAmount -
      H.total.discount.minorUnitsAmount -
      H.total.taxInclusive.minorUnitsAmount,
    G = j === !0,
    pe = m === !0 && g == null && _ === !0,
    me = m === !0 && g != null,
    he = m === !0 && (pe || G),
    ge = !b && p?.no_auto_renewal_at_discount_end === !0,
    _e,
    K,
    ve,
    ye,
    be,
    xe;
  if (
    t[9] !== U ||
    t[10] !== d ||
    t[11] !== g ||
    t[12] !== ge ||
    t[13] !== x ||
    t[14] !== m ||
    t[15] !== H
  ) {
    let e = H.lineItems.find(kr),
      n;
    if (t[22] !== U || t[23] !== ge) {
      let e = [];
      if (ge) {
        let n = e.length > 0 && `mt-1`,
          r;
        t[25] === n
          ? (r = t[26])
          : ((r = Er(`block`, n)), (t[25] = n), (t[26] = r));
        let i;
        t[27] === U
          ? (i = t[28])
          : ((i = U.formatMessage(J.noAutoRenewalAtDiscountEnd)),
            (t[27] = U),
            (t[28] = i));
        let a;
        (t[29] !== r || t[30] !== i
          ? ((a = (0, Y.jsx)(
              `span`,
              { className: r, children: i },
              `no-auto-renew`,
            )),
            (t[29] = r),
            (t[30] = i),
            (t[31] = a))
          : (a = t[31]),
          e.push(a));
      }
      ((n =
        e.length > 0
          ? (0, Y.jsx)(`div`, { className: `flex flex-col gap-1`, children: e })
          : void 0),
        (t[22] = U),
        (t[23] = ge),
        (t[24] = n));
    } else n = t[24];
    be = n;
    let r;
    (t[32] !== x || t[33] !== H
      ? ((r = x === !0 ? Nr({ checkout: H }) : null),
        (t[32] = x),
        (t[33] = H),
        (t[34] = r))
      : (r = t[34]),
      (K = r),
      (ye = K != null && !m));
    let i;
    (t[35] === g
      ? (i = t[36])
      : ((i = g == null ? null : jr(g)), (t[35] = g), (t[36] = i)),
      (_e = i));
    let a;
    (t[37] === g
      ? (a = t[38])
      : ((a = g == null ? 0 : Mr(g)), (t[37] = g), (t[38] = a)),
      (ve = a),
      (xe = Lr({
        intl: U,
        interval: e?.recurring?.interval,
        quantity: e?.quantity,
        onUnexpectedInterval: d,
      })),
      (t[9] = U),
      (t[10] = d),
      (t[11] = g),
      (t[12] = ge),
      (t[13] = x),
      (t[14] = m),
      (t[15] = H),
      (t[16] = _e),
      (t[17] = K),
      (t[18] = ve),
      (t[19] = ye),
      (t[20] = be),
      (t[21] = xe));
  } else
    ((_e = t[16]),
      (K = t[17]),
      (ve = t[18]),
      (ye = t[19]),
      (be = t[20]),
      (xe = t[21]));
  let Se = C ?? xe,
    Ce = se?.seatSummaries ?? B,
    we = Ce != null,
    Te;
  t[39] !== a ||
  t[40] !== Ce ||
  t[41] !== W ||
  t[42] !== U ||
  t[43] !== H.discountAmounts
    ? ((Te =
        Ce != null && a != null
          ? Ar({
              discountAmounts: H.discountAmounts ?? [],
              currency: W,
              locale: U.locale,
            })
          : null),
      (t[39] = a),
      (t[40] = Ce),
      (t[41] = W),
      (t[42] = U),
      (t[43] = H.discountAmounts),
      (t[44] = Te))
    : (Te = t[44]);
  let Ee = Te,
    De =
      Ee != null && a?.length === 1
        ? a[0] === de.STANDARD
          ? `standard`
          : a[0] === de.PREMIUM
            ? `premium`
            : null
        : null,
    Oe = De != null && Ce?.some((e) => e.type === De) ? De : null,
    ke;
  t[45] !== Oe || t[46] !== H.discountAmounts || t[47] !== Ee
    ? ((ke =
        Oe == null ? (Ee == null ? [...(H.discountAmounts ?? [])] : [Ee]) : []),
      (t[45] = Oe),
      (t[46] = H.discountAmounts),
      (t[47] = Ee),
      (t[48] = ke))
    : (ke = t[48]);
  let Ae = ke,
    je;
  t[49] !== W ||
  t[50] !== E ||
  t[51] !== D ||
  t[52] !== Ae ||
  t[53] !== k ||
  t[54] !== O ||
  t[55] !== L ||
  t[56] !== G
    ? ((je = Ae.map((e, t) =>
        (0, Y.jsx)(
          Sr,
          {
            isLoading: L || G,
            showAmountPlaceholderWhenLoading: G,
            amountClassName: E,
            amountIcon: D,
            discount: e,
            titleOverride: O,
            subtitleOverride: k,
            currency: W,
          },
          t,
        ),
      )),
      (t[49] = W),
      (t[50] = E),
      (t[51] = D),
      (t[52] = Ae),
      (t[53] = k),
      (t[54] = O),
      (t[55] = L),
      (t[56] = G),
      (t[57] = je))
    : (je = t[57]);
  let Me = je,
    Ne =
      I === `standaloneCredit`
        ? `text-body-small-regular gap-2`
        : I === `wallet` || we
          ? `gap-3`
          : F
            ? `gap-1`
            : `gap-1.5`,
    Pe;
  t[58] === Ne
    ? (Pe = t[59])
    : ((Pe = Er(`flex flex-col`, Ne)), (t[58] = Ne), (t[59] = Pe));
  let Fe;
  t[60] !== _e ||
  t[61] !== W ||
  t[62] !== U ||
  t[63] !== pe ||
  t[64] !== n ||
  t[65] !== g?.currency ||
  t[66] !== g?.taxAmounts ||
  t[67] !== ve ||
  t[68] !== he ||
  t[69] !== m ||
  t[70] !== P
    ? ((Fe =
        m &&
        (_e != null || pe || he) &&
        (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsx)(br, {
              isLoading: he,
              showAmountPlaceholderWhenLoading: he,
              amountClassName: `text-[var(--checkout-text-secondary,var(--text-secondary))] font-normal`,
              amountMinorUnits: _e ?? 0,
              currency: g?.currency ?? W,
              title: U.formatMessage(J.annualSubscription),
            }),
            (0, Y.jsx)(vr, {
              localizeKoreanTaxLabels: n,
              isLoading: he,
              showAmountPlaceholderWhenLoading: he,
              currency: g?.currency ?? W,
              taxAmounts: g?.taxAmounts ?? [],
              taxExclusiveAmount: ve,
              taxPercent: P,
            }),
          ],
        })),
      (t[60] = _e),
      (t[61] = W),
      (t[62] = U),
      (t[63] = pe),
      (t[64] = n),
      (t[65] = g?.currency),
      (t[66] = g?.taxAmounts),
      (t[67] = ve),
      (t[68] = he),
      (t[69] = m),
      (t[70] = P),
      (t[71] = Fe))
    : (Fe = t[71]);
  let Ie;
  t[72] !== W ||
  t[73] !== K ||
  t[74] !== v ||
  t[75] !== L ||
  t[76] !== n ||
  t[77] !== ye ||
  t[78] !== G ||
  t[79] !== H.taxAmounts ||
  t[80] !== fe ||
  t[81] !== P
    ? ((Ie =
        ye &&
        (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsx)(Pr, {
              isLoading: L || G,
              showAmountPlaceholderWhenLoading: G,
              amountMinorUnits: K.amountMinorUnits,
              originalAmountMinorUnits: K.renewalAmountMinorUnits,
              currency: W,
            }),
            (0, Y.jsx)(Fr, { isLoading: L || G }),
            !v &&
              (0, Y.jsx)(vr, {
                localizeKoreanTaxLabels: n,
                isLoading: L || G,
                showAmountPlaceholderWhenLoading: G,
                currency: W,
                taxAmounts: H.taxAmounts ?? [],
                taxExclusiveAmount: fe,
                taxPercent: P,
              }),
          ],
        })),
      (t[72] = W),
      (t[73] = K),
      (t[74] = v),
      (t[75] = L),
      (t[76] = n),
      (t[77] = ye),
      (t[78] = G),
      (t[79] = H.taxAmounts),
      (t[80] = fe),
      (t[81] = P),
      (t[82] = Ie))
    : (Ie = t[82]);
  let Le;
  t[83] !== Ce ||
  t[84] !== W ||
  t[85] !== E ||
  t[86] !== D ||
  t[87] !== Me ||
  t[88] !== k ||
  t[89] !== O ||
  t[90] !== y ||
  t[91] !== U ||
  t[92] !== L ||
  t[93] !== M ||
  t[94] !== n ||
  t[95] !== Oe ||
  t[96] !== Se ||
  t[97] !== ye ||
  t[98] !== G ||
  t[99] !== m ||
  t[100] !== I ||
  t[101] !== be ||
  t[102] !== H.taxAmounts ||
  t[103] !== H.total.discount.minorUnitsAmount ||
  t[104] !== H.total.subtotal.minorUnitsAmount ||
  t[105] !== Ee ||
  t[106] !== fe ||
  t[107] !== P ||
  t[108] !== we
    ? ((Le =
        !m &&
        !ye &&
        (0, Y.jsxs)(Y.Fragment, {
          children: [
            Ce == null
              ? (0, Y.jsx)(br, {
                  isLoading: L || G,
                  showAmountPlaceholderWhenLoading: G,
                  amountClassName: `font-normal text-[var(--checkout-text-secondary,var(--text-secondary))]`,
                  amountMinorUnits: H.total.subtotal.minorUnitsAmount,
                  currency: W,
                  title: Se,
                  titleClassName:
                    I === `standaloneCredit`
                      ? `text-[var(--checkout-text-secondary,var(--text-secondary))]!`
                      : void 0,
                  subtitle: be,
                })
              : Ce.map((e, t) =>
                  (0, Y.jsxs)(
                    Br.Fragment,
                    {
                      children: [
                        (0, Y.jsx)(br, {
                          isLoading: L || G,
                          showAmountPlaceholderWhenLoading: G,
                          amountClassName: `font-normal text-[var(--checkout-text-secondary,var(--text-secondary))]`,
                          amountMinorUnits: e.amountMinorUnits,
                          currency: W,
                          title: U.formatMessage(
                            e.type === `standard`
                              ? J.standardBusinessSeats
                              : J.premiumBusinessSeats,
                            { seatQuantity: e.quantity },
                          ),
                          subtitle: t === 0 ? be : void 0,
                        }),
                        Oe === e.type &&
                          Ee != null &&
                          (0, Y.jsx)(Sr, {
                            isNested: !0,
                            amountClassName: E,
                            amountIcon: D,
                            isLoading: L || G,
                            showAmountPlaceholderWhenLoading: G,
                            discount: Ee,
                            titleOverride: O,
                            subtitleOverride: k,
                            currency: W,
                          }),
                      ],
                    },
                    e.type,
                  ),
                ),
            Me,
            we &&
              (0, Y.jsx)(br, {
                isLoading: L || G,
                showAmountPlaceholderWhenLoading: G,
                amountClassName: `font-normal text-[var(--checkout-text-secondary,var(--text-secondary))]`,
                amountMinorUnits:
                  H.total.subtotal.minorUnitsAmount -
                  H.total.discount.minorUnitsAmount,
                currency: W,
                title: U.formatMessage(J.subtotal),
              }),
            !y &&
              (0, Y.jsx)(vr, {
                localizeKoreanTaxLabels: n,
                isLoading: L || G || M,
                showAmountPlaceholderWhenLoading: G || M,
                currency: W,
                taxAmounts: H.taxAmounts ?? [],
                taxExclusiveAmount: fe,
                taxPercent: P,
                spacingVariant: I,
              }),
          ],
        })),
      (t[83] = Ce),
      (t[84] = W),
      (t[85] = E),
      (t[86] = D),
      (t[87] = Me),
      (t[88] = k),
      (t[89] = O),
      (t[90] = y),
      (t[91] = U),
      (t[92] = L),
      (t[93] = M),
      (t[94] = n),
      (t[95] = Oe),
      (t[96] = Se),
      (t[97] = ye),
      (t[98] = G),
      (t[99] = m),
      (t[100] = I),
      (t[101] = be),
      (t[102] = H.taxAmounts),
      (t[103] = H.total.discount.minorUnitsAmount),
      (t[104] = H.total.subtotal.minorUnitsAmount),
      (t[105] = Ee),
      (t[106] = fe),
      (t[107] = P),
      (t[108] = we),
      (t[109] = Le))
    : (Le = t[109]);
  let Re;
  t[110] !== re ||
  t[111] !== le ||
  t[112] !== W ||
  t[113] !== L ||
  t[114] !== G ||
  t[115] !== R
    ? ((Re =
        le != null &&
        (le < 0 && R
          ? (0, Y.jsx)(re, {
              balanceAdjustmentMinorUnits: le,
              currency: W,
              isLoading: L || G,
              showAmountPlaceholderWhenLoading: G,
            })
          : (0, Y.jsx)(Ir, {
              availableAmountMinorUnits: null,
              balanceAdjustmentMinorUnits: le,
              currency: W,
              isLoading: L || G,
              showAmountPlaceholderWhenLoading: G,
            }))),
      (t[110] = re),
      (t[111] = le),
      (t[112] = W),
      (t[113] = L),
      (t[114] = G),
      (t[115] = R),
      (t[116] = Re))
    : (Re = t[116]);
  let ze;
  t[117] === we
    ? (ze = t[118])
    : ((ze =
        we &&
        (0, Y.jsx)(`div`, {
          "aria-hidden": !0,
          className: `border-t border-[var(--checkout-border-default,var(--border-default))]`,
        })),
      (t[117] = we),
      (t[118] = ze));
  let Be = m ? he : L || G,
    Ve = m ? he : G,
    He =
      T ??
      (I === `standaloneCredit`
        ? `text-base leading-7 font-semibold text-[#0d0d0d] dark:text-white`
        : we
          ? `text-lg leading-7 font-semibold`
          : `text-base font-semibold`),
    Ue;
  t[119] !== U || t[120] !== w
    ? ((Ue = w ?? U.formatMessage(J.dueToday)),
      (t[119] = U),
      (t[120] = w),
      (t[121] = Ue))
    : (Ue = t[121]);
  let We =
      I === `standaloneCredit` || I === `wallet` || we
        ? `mt-0`
        : F
          ? `mt-1`
          : `mt-1.5`,
    Ge =
      T ??
      (I === `standaloneCredit`
        ? `text-base leading-7 font-semibold! text-[#0d0d0d]! dark:text-white!`
        : we
          ? `text-lg leading-7 font-medium! text-[var(--checkout-text-primary,var(--text-primary))]!`
          : `text-base font-medium! text-[var(--checkout-text-primary,var(--text-primary))]!`),
    Ke;
  t[122] !== W ||
  t[123] !== H.total.total.minorUnitsAmount ||
  t[124] !== Be ||
  t[125] !== Ve ||
  t[126] !== He ||
  t[127] !== Ue ||
  t[128] !== We ||
  t[129] !== Ge
    ? ((Ke = (0, Y.jsx)(br, {
        isLoading: Be,
        showAmountPlaceholderWhenLoading: Ve,
        amountClassName: He,
        amountMinorUnits: H.total.total.minorUnitsAmount,
        currency: W,
        title: Ue,
        className: We,
        titleClassName: Ge,
      })),
      (t[122] = W),
      (t[123] = H.total.total.minorUnitsAmount),
      (t[124] = Be),
      (t[125] = Ve),
      (t[126] = He),
      (t[127] = Ue),
      (t[128] = We),
      (t[129] = Ge),
      (t[130] = Ke))
    : (Ke = t[130]);
  let qe;
  t[131] === f
    ? (qe = t[132])
    : ((qe = f ? (0, Y.jsx)(`div`, { className: `mt-3`, children: f }) : null),
      (t[131] = f),
      (t[132] = qe));
  let Je;
  t[133] !== U || t[134] !== g || t[135] !== me
    ? ((Je =
        me &&
        g.renewalAt > 0 &&
        (0, Y.jsx)(br, {
          isLoading: !1,
          amountClassName: `text-[var(--checkout-text-secondary,var(--text-secondary))] font-normal`,
          amountMinorUnits: g.total.total.minorUnitsAmount,
          currency: g.currency,
          title: U.formatMessage(J.dueOnDate, {
            renewalDate: U.formatDate(g.renewalAt * 1e3, {
              month: `long`,
              day: `numeric`,
              year: `numeric`,
            }),
          }),
          titleClassName: `text-[var(--checkout-text-secondary,var(--text-secondary))] font-normal`,
        })),
      (t[133] = U),
      (t[134] = g),
      (t[135] = me),
      (t[136] = Je))
    : (Je = t[136]);
  let Ye;
  t[137] !== W ||
  t[138] !== U ||
  t[139] !== L ||
  t[140] !== pe ||
  t[141] !== u ||
  t[142] !== g ||
  t[143] !== G ||
  t[144] !== m
    ? ((Ye =
        m &&
        g == null &&
        !pe &&
        u?.amountMinorUnits != null &&
        u.trialDurationInDays > 0 &&
        (0, Y.jsx)(br, {
          isLoading: L || G,
          showAmountPlaceholderWhenLoading: G,
          amountClassName: `text-[var(--checkout-text-secondary,var(--text-secondary))] font-normal`,
          amountMinorUnits: u.amountMinorUnits,
          currency: W,
          title: U.formatMessage(J.afterTrialLineItemTitle, {
            trialDurationInDays: u.trialDurationInDays,
          }),
          titleClassName: `text-[var(--checkout-text-secondary,var(--text-secondary))] font-normal`,
        })),
      (t[137] = W),
      (t[138] = U),
      (t[139] = L),
      (t[140] = pe),
      (t[141] = u),
      (t[142] = g),
      (t[143] = G),
      (t[144] = m),
      (t[145] = Ye))
    : (Ye = t[145]);
  let Xe;
  return (
    t[146] !== N ||
    t[147] !== Pe ||
    t[148] !== Fe ||
    t[149] !== Ie ||
    t[150] !== Le ||
    t[151] !== Re ||
    t[152] !== ze ||
    t[153] !== Ke ||
    t[154] !== qe ||
    t[155] !== Je ||
    t[156] !== Ye
      ? ((Xe = (0, Y.jsxs)(`div`, {
          className: Pe,
          children: [Fe, Ie, Le, Re, ze, Ke, qe, Je, Ye, N],
        })),
        (t[146] = N),
        (t[147] = Pe),
        (t[148] = Fe),
        (t[149] = Ie),
        (t[150] = Le),
        (t[151] = Re),
        (t[152] = ze),
        (t[153] = Ke),
        (t[154] = qe),
        (t[155] = Je),
        (t[156] = Ye),
        (t[157] = Xe))
      : (Xe = t[157]),
    Xe
  );
}
function kr(e) {
  return e.recurring != null;
}
function Ar({ discountAmounts: e, currency: t, locale: n }) {
  let r = e[0];
  if (r == null) return null;
  let i = e.reduce((e, t) => e + t.minorUnitsAmount, 0);
  return {
    ...r,
    amount: jt({ amountMinorUnits: i, currency: t, locale: n }),
    minorUnitsAmount: i,
  };
}
function jr(e) {
  return (
    (e.lineItems.find((e) => e.recurring != null) ?? e.lineItems[0])?.subtotal
      .minorUnitsAmount ??
    e.total.subtotal.minorUnitsAmount ??
    null
  );
}
function Mr(e) {
  let t = e.total.subtotal.minorUnitsAmount,
    n = e.total.discount.minorUnitsAmount,
    r = e.total.taxInclusive.minorUnitsAmount;
  return Math.max(0, t - n - r);
}
function Nr({ checkout: e }) {
  if (e.lineItems.some((e) => e.recurring?.interval === `year`)) return null;
  let t = e.lineItems.find((e) => e.recurring?.interval === `month`);
  return t == null
    ? null
    : {
        amountMinorUnits: Math.max(
          0,
          e.total.subtotal.minorUnitsAmount -
            e.total.discount.minorUnitsAmount -
            e.total.taxInclusive.minorUnitsAmount,
        ),
        renewalAmountMinorUnits: t.subtotal.minorUnitsAmount,
      };
}
function Pr(e) {
  "use forget";
  let t = (0, zr.c)(17),
    {
      amountMinorUnits: n,
      originalAmountMinorUnits: r,
      currency: i,
      isLoading: a,
      showAmountPlaceholderWhenLoading: o,
    } = e,
    s = h(),
    c = a && `loading-shimmer`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = Er(`flex w-full`, c)), (t[0] = c), (t[1] = l));
  let u;
  t[2] === s
    ? (u = t[3])
    : ((u = s.formatMessage(J.firstMonthLineItemTitle)),
      (t[2] = s),
      (t[3] = u));
  let d;
  t[4] === u
    ? (d = t[5])
    : ((d = (0, Y.jsx)(`div`, {
        className: `font-normal text-[var(--checkout-text-secondary,var(--text-secondary))]`,
        children: u,
      })),
      (t[4] = u),
      (t[5] = d));
  let f;
  t[6] !== n ||
  t[7] !== i ||
  t[8] !== s.locale ||
  t[9] !== a ||
  t[10] !== r ||
  t[11] !== o
    ? ((f =
        a && o
          ? (0, Y.jsx)(`div`, {
              "aria-hidden": !0,
              className: `ms-auto h-[1em] w-16 rounded-sm bg-[var(--checkout-text-primary,var(--text-primary))]/10`,
            })
          : (0, Y.jsxs)(`div`, {
              className: `grow text-end font-normal`,
              children: [
                (0, Y.jsx)(`span`, {
                  children: jt({
                    amountMinorUnits: n,
                    currency: i,
                    locale: s.locale,
                  }),
                }),
                r > n &&
                  (0, Y.jsx)(`span`, {
                    className: `ms-1.5 text-[var(--checkout-text-tertiary,var(--text-tertiary))] line-through`,
                    children: jt({
                      amountMinorUnits: r,
                      currency: i,
                      locale: s.locale,
                    }),
                  }),
              ],
            })),
      (t[6] = n),
      (t[7] = i),
      (t[8] = s.locale),
      (t[9] = a),
      (t[10] = r),
      (t[11] = o),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== l || t[14] !== d || t[15] !== f
      ? ((p = (0, Y.jsx)(`div`, {
          className: `gap-1 text-[14px]`,
          children: (0, Y.jsxs)(`div`, { className: l, children: [d, f] }),
        })),
        (t[13] = l),
        (t[14] = d),
        (t[15] = f),
        (t[16] = p))
      : (p = t[16]),
    p
  );
}
function Fr(e) {
  "use forget";
  let t = (0, zr.c)(8),
    { isLoading: n } = e,
    r = h(),
    i = n && `loading-shimmer`,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = Er(`flex w-full items-baseline text-[12px]`, i)),
      (t[0] = i),
      (t[1] = a));
  let o;
  t[2] !== r || t[3] !== n
    ? ((o = n
        ? (0, Y.jsx)(`div`, {
            "aria-hidden": !0,
            className: `h-[1em] w-36 rounded-sm bg-[var(--checkout-text-primary,var(--text-primary))]/10`,
          })
        : (0, Y.jsx)(`div`, {
            className: `font-normal text-[var(--checkout-text-secondary,var(--text-secondary))]`,
            children: r.formatMessage(
              J.firstMonthFreePromotionAppliedLineItemSubtitle,
            ),
          })),
      (t[2] = r),
      (t[3] = n),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== a || t[6] !== o
      ? ((s = (0, Y.jsx)(`div`, { className: a, children: o })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function Ir(e) {
  "use forget";
  let t = (0, zr.c)(16),
    {
      availableAmountMinorUnits: n,
      balanceAdjustmentMinorUnits: r,
      currency: i,
      isWalletCredit: a,
      isLoading: o,
      showAmountPlaceholderWhenLoading: s,
    } = e,
    c = a !== void 0 && a,
    l = h(),
    u = r >= 0 ? J.balanceDue : c ? J.walletBalance : J.balanceAdjustment,
    d = c
      ? `text-[14px] leading-5 font-[510] tracking-[-0.15px] text-[#16853f] dark:text-green-400`
      : `font-normal text-[var(--checkout-text-secondary,var(--text-secondary))]`,
    f = n == null ? void 0 : `flex flex-col leading-5`,
    p;
  t[0] !== n || t[1] !== i || t[2] !== l
    ? ((p =
        n == null
          ? void 0
          : l.formatMessage(J.walletBalanceAvailable, {
              availableBalance: jt({
                amountMinorUnits: n,
                currency: i,
                locale: l.locale,
              }),
            })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = l),
      (t[3] = p))
    : (p = t[3]);
  let m;
  t[4] !== u || t[5] !== l
    ? ((m = l.formatMessage(u)), (t[4] = u), (t[5] = l), (t[6] = m))
    : (m = t[6]);
  let g;
  return (
    t[7] !== r ||
    t[8] !== i ||
    t[9] !== o ||
    t[10] !== s ||
    t[11] !== d ||
    t[12] !== f ||
    t[13] !== p ||
    t[14] !== m
      ? ((g = (0, Y.jsx)(br, {
          amountClassName: d,
          amountMinorUnits: r,
          className: f,
          currency: i,
          isLoading: o,
          showAmountPlaceholderWhenLoading: s,
          subtitle: p,
          subtitleClassName: `text-[var(--checkout-text-tertiary,var(--text-tertiary))] text-xs leading-4 font-normal tracking-normal whitespace-nowrap`,
          title: m,
        })),
        (t[7] = r),
        (t[8] = i),
        (t[9] = o),
        (t[10] = s),
        (t[11] = d),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m),
        (t[15] = g))
      : (g = t[15]),
    g
  );
}
function Lr({ intl: e, interval: t, quantity: n, onUnexpectedInterval: r }) {
  let i = Rr({ intl: e, interval: t, onUnexpectedInterval: r });
  if (!i) return e.formatMessage(J.subtotal);
  let a = n ?? 1;
  return a > 1
    ? e.formatMessage(J.subtotalTitleSubscriptionWithQuantity, {
        seatQuantity: a,
        subscriptionInterval: i,
      })
    : e.formatMessage(J.subtotalTitleSubscription, { subscriptionInterval: i });
}
function Rr({ intl: e, interval: t, onUnexpectedInterval: n }) {
  if (!t) return null;
  switch (t) {
    case `month`:
      return e.formatMessage(J.subscriptionIntervalMonthly);
    case `year`:
      return e.formatMessage(J.subscriptionIntervalYearly);
    default:
      return (n?.(t), null);
  }
}
var zr, Br, Y;
function Vr() {
  return (Vr = e(() => {
    ((zr = A()), (Br = y()), f(), ce(), z(), Ot(), Tr(), (Y = b()));
  }))();
}
var Hr, Ur;
function Wr() {
  return (Wr = e(() => {
    (y(),
      (Hr = b()),
      (Ur = (e) =>
        (0, Hr.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Hr.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M5.27916 5.50684C5.70791 4.58738 6.94757 4.34064 7.6942 5.08691L14.9129 12.3057L15.0487 12.4609C15.6235 13.2137 15.3513 14.3204 14.493 14.7207L14.3006 14.7949L3.79967 18.0771C2.64613 18.4371 1.56223 17.3528 1.92272 16.1992L5.20397 5.69922L5.27916 5.50684ZM3.19225 16.5967C3.15211 16.726 3.27383 16.8477 3.40318 16.8076L9.08873 15.0293L4.96861 10.9092L3.19225 16.5967ZM6.75377 6.02734C6.6755 5.9494 6.54869 5.96802 6.49303 6.05469L6.4735 6.0957L5.41393 9.4834C5.43241 9.49826 5.4524 9.5122 5.46959 9.5293L10.4696 14.5293L10.5145 14.584L13.9032 13.5254L13.9452 13.5068C14.0195 13.459 14.0437 13.359 13.9999 13.2822L13.9725 13.2461L6.75377 6.02734Z`,
            }),
            (0, Hr.jsx)(`path`, {
              d: `M17.0829 8.75C17.7732 8.75 18.3329 9.30964 18.3329 10C18.3329 10.6904 17.7732 11.25 17.0829 11.25C16.3927 11.2498 15.8329 10.6902 15.8329 10C15.8329 9.30976 16.3927 8.75019 17.0829 8.75Z`,
            }),
            (0, Hr.jsx)(`path`, {
              d: `M17.4999 2.66797C17.8669 2.66814 18.1647 2.96599 18.1649 3.33301C18.1649 6.00146 16.0013 8.16504 13.3329 8.16504C12.9659 8.16485 12.668 7.867 12.6678 7.5C12.668 7.13299 12.9659 6.83515 13.3329 6.83496C15.2668 6.83496 16.8348 5.26692 16.8348 3.33301C16.835 2.966 17.1329 2.66816 17.4999 2.66797Z`,
            }),
            (0, Hr.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M11.6669 1.00195C12.9545 1.00213 13.9979 2.04635 13.9979 3.33398C13.9976 4.62133 12.9542 5.66486 11.6669 5.66504C10.3794 5.66498 9.33517 4.6214 9.33482 3.33398C9.33482 2.04628 10.3792 1.00201 11.6669 1.00195ZM11.6669 2.33203C11.1137 2.33209 10.6649 2.78082 10.6649 3.33398C10.6652 3.88686 11.1139 4.3349 11.6669 4.33496C12.2197 4.33478 12.6675 3.88679 12.6678 3.33398C12.6678 2.78089 12.2199 2.33221 11.6669 2.33203Z`,
            }),
          ],
        })));
  }))();
}
var Gr, Kr, qr, Jr, Yr;
function Xr() {
  return (Xr = e(() => {
    ((Gr = `_banner_if3si_2`),
      (Kr = `_enter_if3si_48`),
      (qr = `_shimmer_if3si_6`),
      (Jr = `_sweep_if3si_48`),
      (Yr = { banner: Gr, enter: Kr, shimmer: qr, sweep: Jr }));
  }))();
}
function Zr(...e) {
  return e.filter(Boolean).join(` `);
}
function Qr(e) {
  let t = (0, ui.c)(11),
    { errors: n, shouldShowErrors: r, className: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = n === void 0 ? [] : n), (t[0] = n), (t[1] = a));
  let o = a,
    s = r !== void 0 && r,
    c;
  t[2] === i
    ? (c = t[3])
    : ((c = Zr(`mt-1 text-[0.93rem] text-[#df1b41]`, i)),
      (t[2] = i),
      (t[3] = c));
  let l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { transition: `height 0.35s ease 0s` }), (t[4] = l))
    : (l = t[4]);
  let u;
  t[5] !== o || t[6] !== s
    ? ((u = s && o.map($r)), (t[5] = o), (t[6] = s), (t[7] = u))
    : (u = t[7]);
  let d;
  return (
    t[8] !== c || t[9] !== u
      ? ((d = (0, fi.jsx)(`div`, { className: c, style: l, children: u })),
        (t[8] = c),
        (t[9] = u),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
function $r(e) {
  return (0, fi.jsx)(`p`, { children: e }, e);
}
function ei(e) {
  let t = (0, ui.c)(6),
    { children: n, hidden: r, hideWhenEmpty: i } = e,
    a = i !== void 0 && i && `empty:hidden`,
    o;
  t[0] === a ? (o = t[1]) : ((o = Zr(a)), (t[0] = a), (t[1] = o));
  let s;
  return (
    t[2] !== n || t[3] !== r || t[4] !== o
      ? ((s = (0, fi.jsx)(`div`, { className: o, hidden: r, children: n })),
        (t[2] = n),
        (t[3] = r),
        (t[4] = o),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function ti({
  modalCredit: e,
  standaloneCredit: t,
  walletOptional: n,
  payPalPromo: r,
  premiumBusiness: i,
  proUsageTiers: a = !1,
}) {
  return Zr(
    `w-full`,
    e
      ? `h-10.5 rounded-full px-4 py-0 text-sm/5 font-medium tracking-normal`
      : `p-4 text-base`,
    n && `h-[61px] rounded-full text-sm`,
    r && `h-14 rounded-full`,
    (i || a || (t && !e)) && `h-[61px] rounded-full`,
    t && !e && `gap-2`,
  );
}
function ni(e) {
  let t = (0, ui.c)(11),
    {
      children: n,
      disclosure: r,
      premiumBusiness: i,
      wallet: a,
      proUsageTiers: o,
    } = e,
    s = i !== void 0 && i,
    c = s
      ? `py-8 [&_li>div]:gap-3 [&_li>div_span]:text-[14px]!`
      : (a !== void 0 && a) || (o !== void 0 && o)
        ? `px-[30px] py-8 [&_li>div]:gap-3 [&_li>div_span]:text-[14px]!`
        : `p-8`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = Zr(
        `border-[var(--checkout-border-default,var(--border-default))] bg-[var(--checkout-bg-primary,var(--bg-primary))] dark:bg-[var(--checkout-bg-secondary,var(--bg-secondary))] rounded-4xl border shadow-[0_4px_25px_-5px_rgba(232,235,255,0.57)] dark:shadow-[0_4px_25px_-5px_rgb(8_12_35_/_0.6)]`,
        c,
      )),
      (t[0] = c),
      (t[1] = l));
  let u;
  t[2] === s
    ? (u = t[3])
    : ((u = s ? { paddingInline: `29px` } : void 0), (t[2] = s), (t[3] = u));
  let d;
  t[4] === r
    ? (d = t[5])
    : ((d =
        r == null
          ? null
          : (0, fi.jsx)(`div`, { className: `mt-5`, children: r })),
      (t[4] = r),
      (t[5] = d));
  let f;
  return (
    t[6] !== n || t[7] !== l || t[8] !== u || t[9] !== d
      ? ((f = (0, fi.jsxs)(`div`, {
          className: l,
          style: u,
          children: [n, d],
        })),
        (t[6] = n),
        (t[7] = l),
        (t[8] = u),
        (t[9] = d),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
function ri(e) {
  let t = (0, ui.c)(8),
    { children: n, className: r, disableHorizontalPadding: i, variant: a } = e,
    o = i !== void 0 && i,
    s = a === void 0 ? `default` : a,
    c = !o && `px-2`,
    l =
      s === `bodyEmphasized`
        ? `text-body-emphasized`
        : s === `standaloneCredit`
          ? `text-[18px] leading-6.5 font-semibold text-token-text-primary`
          : `text-[18px] leading-6 font-medium`,
    u;
  t[0] !== r || t[1] !== c || t[2] !== l
    ? ((u = Zr(c, l, r)), (t[0] = r), (t[1] = c), (t[2] = l), (t[3] = u))
    : (u = t[3]);
  let d;
  return (
    t[4] !== n || t[5] !== u || t[6] !== s
      ? ((d = (0, fi.jsx)(`h3`, {
          "data-checkout-heading": s,
          className: u,
          children: n,
        })),
        (t[4] = n),
        (t[5] = u),
        (t[6] = s),
        (t[7] = d))
      : (d = t[7]),
    d
  );
}
function ii(e) {
  let t = (0, ui.c)(7),
    { children: n, expressCheckout: r, hideTitle: i, standaloneCredit: a } = e,
    o = r !== void 0 && r,
    s = i !== void 0 && i,
    c = a !== void 0 && a,
    l;
  t[0] !== o || t[1] !== s || t[2] !== c
    ? ((l =
        !s &&
        (0, fi.jsx)(ri, {
          variant: c ? `standaloneCredit` : `default`,
          disableHorizontalPadding: c,
          children: (0, fi.jsx)(u, {
            ...(c || o ? H.expressCheckoutTitle : H.paymentMethodTitle),
          }),
        })),
      (t[0] = o),
      (t[1] = s),
      (t[2] = c),
      (t[3] = l))
    : (l = t[3]);
  let d;
  return (
    t[4] !== n || t[5] !== l
      ? ((d = (0, fi.jsxs)(pi, { children: [l, n] })),
        (t[4] = n),
        (t[5] = l),
        (t[6] = d))
      : (d = t[6]),
    d
  );
}
function ai(e) {
  let t = (0, ui.c)(9),
    { children: n, followsPayment: r, paypalPromo: i, standaloneCredit: a } = e,
    o = r !== void 0 && r,
    s = i !== void 0 && i,
    c = a !== void 0 && a,
    l = c ? `gap-3` : void 0,
    d = c ? `standaloneCredit` : `default`,
    f = s ? `px-0! text-base leading-6.5 font-semibold` : o ? `pt-4` : void 0,
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, fi.jsx)(u, { ...H.billingAddressTitle })), (t[0] = p))
    : (p = t[0]);
  let m;
  t[1] !== c || t[2] !== d || t[3] !== f
    ? ((m = (0, fi.jsx)(ri, {
        variant: d,
        disableHorizontalPadding: c,
        className: f,
        children: p,
      })),
      (t[1] = c),
      (t[2] = d),
      (t[3] = f),
      (t[4] = m))
    : (m = t[4]);
  let h;
  return (
    t[5] !== n || t[6] !== l || t[7] !== m
      ? ((h = (0, fi.jsxs)(pi, { className: l, children: [m, n] })),
        (t[5] = n),
        (t[6] = l),
        (t[7] = m),
        (t[8] = h))
      : (h = t[8]),
    h
  );
}
function oi(e) {
  let t = (0, ui.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, fi.jsx)(`h2`, {
          className: `mb-3 text-[28px] leading-8.5 font-medium`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function si(e) {
  let t = (0, ui.c)(7),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { className: r } = n,
    i;
  t[2] === r
    ? (i = t[3])
    : ((i = Zr(`w-full py-3`, r)), (t[2] = r), (t[3] = i));
  let a;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, fi.jsx)(`div`, {
        className: `h-px w-full border-t border-[var(--checkout-border-default,var(--border-default))]`,
      })),
      (t[4] = a))
    : (a = t[4]);
  let o;
  return (
    t[5] === i
      ? (o = t[6])
      : ((o = (0, fi.jsx)(`div`, { className: i, children: a })),
        (t[5] = i),
        (t[6] = o)),
    o
  );
}
function ci(e) {
  let t = (0, ui.c)(10),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ children: n, className: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a;
  t[4] === r
    ? (a = t[5])
    : ((a = Zr(
        `pointer-events-auto relative inline-flex min-h-9 w-full shrink-0 items-center justify-center gap-1 rounded-full border border-transparent bg-clip-padding p-4 text-base font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50`,
        V.button,
        r,
      )),
      (t[4] = r),
      (t[5] = a));
  let o;
  return (
    t[6] !== n || t[7] !== i || t[8] !== a
      ? ((o = (0, fi.jsx)(`button`, { ...i, className: a, children: n })),
        (t[6] = n),
        (t[7] = i),
        (t[8] = a),
        (t[9] = o))
      : (o = t[9]),
    o
  );
}
function li(e) {
  let t = (0, ui.c)(12),
    { children: n, icon: r, premiumBusiness: i } = e,
    a = i !== void 0 && i,
    o = a ? `gap-2 tracking-[-0.4px]` : `gap-3`,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = Zr(
        Yr.banner,
        `relative mt-5 flex items-center overflow-hidden rounded-2xl p-4 text-sm`,
        o,
        `bg-blue-400/[.09] text-blue-500 dark:bg-blue-100/20 dark:text-blue-100`,
      )),
      (t[0] = o),
      (t[1] = s));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, fi.jsx)(`div`, {
        "aria-hidden": !0,
        className: Zr(Yr.shimmer, `pointer-events-none absolute inset-0`),
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] !== r || t[4] !== a
    ? ((l =
        r ??
        (0, fi.jsx)(Ur, {
          "aria-hidden": !0,
          className: a ? `size-6` : void 0,
        })),
      (t[3] = r),
      (t[4] = a),
      (t[5] = l))
    : (l = t[5]);
  let u;
  t[6] === l
    ? (u = t[7])
    : ((u = (0, fi.jsx)(`div`, { children: l })), (t[6] = l), (t[7] = u));
  let d;
  return (
    t[8] !== n || t[9] !== s || t[10] !== u
      ? ((d = (0, fi.jsxs)(`div`, { className: s, children: [c, u, n] })),
        (t[8] = n),
        (t[9] = s),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
var ui, di, fi, pi;
function mi() {
  return (mi = e(() => {
    ((ui = A()),
      (di = y()),
      f(),
      R(),
      Wr(),
      Xr(),
      I(),
      (fi = b()),
      (pi = (0, di.forwardRef)(function (e, t) {
        let n = (0, ui.c)(14),
          r,
          i,
          a,
          o;
        n[0] === e
          ? ((r = n[1]), (i = n[2]), (a = n[3]), (o = n[4]))
          : (({ children: r, className: i, hidden: a, ...o } = e),
            (n[0] = e),
            (n[1] = r),
            (n[2] = i),
            (n[3] = a),
            (n[4] = o));
        let s = a && `hidden!`,
          c;
        n[5] !== i || n[6] !== s
          ? ((c = Zr(`flex flex-col gap-4`, s, i)),
            (n[5] = i),
            (n[6] = s),
            (n[7] = c))
          : (c = n[7]);
        let l;
        return (
          n[8] !== r || n[9] !== a || n[10] !== o || n[11] !== t || n[12] !== c
            ? ((l = (0, fi.jsx)(`div`, {
                ...o,
                ref: t,
                className: c,
                hidden: a,
                children: r,
              })),
              (n[8] = r),
              (n[9] = a),
              (n[10] = o),
              (n[11] = t),
              (n[12] = c),
              (n[13] = l))
            : (l = n[13]),
          l
        );
      })));
  }))();
}
var X;
function hi() {
  return (hi = e(() => {
    (f(),
      (X = i({
        chatGptWordmark: {
          id: `chatgpt.checkout.paypal_promo.info.chatgpt_wordmark.accessible_label`,
          defaultMessage: `ChatGPT`,
          description: `Accessible label for the ChatGPT wordmark at the top of the PayPal Germany ChatGPT Plus cashback checkout. ChatGPT is the product name.`,
        },
        paypalWordmark: {
          id: `chatgpt.checkout.paypal_promo.info.paypal_wordmark.accessible_label`,
          defaultMessage: `PayPal`,
          description: `Accessible label for the PayPal wordmark at the top of the PayPal Germany ChatGPT Plus cashback checkout. PayPal is the partner name.`,
        },
        heading: {
          id: `chatgpt.checkout.paypal_promo.info.heading.v3`,
          defaultMessage: `Limited-time drop: 50% cashback on ChatGPT Plus for 6 months`,
          description: `Main heading on the PayPal Germany ChatGPT Plus cashback checkout when no first-month-free promotion is active. The limited-time offer gives customers 50% cashback from PayPal on their first six monthly payments.`,
        },
        availabilitySubtitle: {
          id: `chatgpt.checkout.paypal_promo.info.availability.subtitle`,
          defaultMessage: `Available to the first 50,000 subscribers.`,
          description: `Subtitle beneath the main heading on the PayPal Germany ChatGPT Plus cashback checkout when no first-month-free promotion is active. It explains that the limited-time offer is available only to the first 50,000 subscribers.`,
        },
        firstMonthFreeHeading: {
          id: `chatgpt.checkout.paypal_promo.info.heading.first_month_free`,
          defaultMessage: `Get 1 month free, then 2 months 50% cash back on ChatGPT Plus`,
          description: `Main heading on the PayPal Germany ChatGPT Plus cashback checkout when an OpenAI first-month-free promotion is active. The first month is free, then PayPal sends 50% cashback for the first two eligible monthly payments.`,
        },
        howItWorks: {
          id: `chatgpt.checkout.paypal_promo.info.steps.heading`,
          defaultMessage: `How this offer works`,
          description: `Heading above the steps explaining how to qualify for the PayPal Germany ChatGPT Plus cashback offer. Figma German reference: So funktioniert das Angebot.`,
        },
        activateTitle: {
          id: `chatgpt.checkout.paypal_promo.info.steps.activate.title.v2`,
          defaultMessage: `Use the offer in the PayPal app`,
          description: `Title for the first step on the PayPal Germany ChatGPT Plus cashback checkout. Customers must find and save the ChatGPT offer in the PayPal app before subscribing.`,
        },
        activateBody: {
          id: `chatgpt.checkout.paypal_promo.info.steps.activate.body.v2`,
          defaultMessage: `Open the PayPal app, select Offers, and save the offer for ChatGPT.`,
          description: `Body for the first step on the PayPal Germany ChatGPT Plus cashback checkout. It directs customers to open PayPal, select the Offers section, and save the ChatGPT offer before subscribing.`,
        },
        subscribeTitle: {
          id: `chatgpt.checkout.paypal_promo.info.steps.subscribe.title.v2`,
          defaultMessage: `Subscribe with PayPal`,
          description: `Title for the second step on the PayPal Germany ChatGPT Plus cashback checkout. It tells customers to use their PayPal account when starting a new Plus subscription.`,
        },
        subscribeBody: {
          id: `chatgpt.checkout.paypal_promo.info.steps.subscribe.body.v3`,
          defaultMessage: `Start a new ChatGPT Plus subscription and use your PayPal account at checkout.`,
          description: `Body for the second step on the PayPal Germany ChatGPT Plus cashback checkout. It tells customers to start a new Plus subscription and use their PayPal account at checkout; OpenAI promotions can still be applied.`,
        },
        sixMonthSubscribeBody: {
          id: `chatgpt.checkout.paypal_promo.info.steps.subscribe.body.v4`,
          defaultMessage: `Start a new ChatGPT Plus subscription and pay with PayPal at checkout.`,
          description: `Body for the first step on the PayPal Germany ChatGPT Plus six-month cashback checkout when no first-month-free promotion is active. It tells new subscribers to pay with PayPal during checkout.`,
        },
        freeTrialTitle: {
          id: `chatgpt.checkout.paypal_promo.info.steps.free_trial.title`,
          defaultMessage: `Enjoy 1 month of ChatGPT Plus free`,
          description: `Title for the third step on the PayPal Germany ChatGPT Plus cashback checkout when an OpenAI first-month-free promotion is active. It explains that the first month of Plus has no charge.`,
        },
        freeTrialBody: {
          id: `chatgpt.checkout.paypal_promo.info.steps.free_trial.body`,
          defaultMessage: `You won't be charged for your first month.`,
          description: `Body for the third step on the PayPal Germany ChatGPT Plus cashback checkout when an OpenAI first-month-free promotion is active. It reassures customers that no payment is due for their first month.`,
        },
        cashbackTitle: {
          id: `chatgpt.checkout.paypal_promo.info.steps.cashback.title`,
          defaultMessage: `Get cashback from PayPal`,
          description: `Title for the final step in the PayPal Germany ChatGPT Plus cashback checkout. The cashback is issued by PayPal, not OpenAI. Figma German reference: Cashback von PayPal erhalten.`,
        },
        sixMonthCashbackTitle: {
          id: `chatgpt.checkout.paypal_promo.info.steps.cashback.title.v2`,
          defaultMessage: `Get 50% cashback`,
          description: `Short title for the second and final step on the PayPal Germany ChatGPT Plus six-month cashback checkout when no first-month-free promotion is active. PayPal, not OpenAI, issues the 50% cashback.`,
        },
        cashbackBody: {
          id: `chatgpt.checkout.paypal_promo.info.steps.cashback.body.v4`,
          defaultMessage: `PayPal sends 50% cashback on your first six monthly payments.`,
          description: `Body for the second and final step on the PayPal Germany ChatGPT Plus cashback checkout when no first-month-free promotion is active. It explains that PayPal sends customers 50% cashback on their first six monthly payments.`,
        },
        firstMonthFreeCashbackBody: {
          id: `chatgpt.checkout.paypal_promo.info.steps.cashback.body.first_month_free`,
          defaultMessage: `When your free month ends, you'll be charged the full monthly price. PayPal will send 50% cashback for your first 2 months.`,
          description: `Body for the fourth and final step on the PayPal Germany ChatGPT Plus cashback checkout when an OpenAI first-month-free promotion is active. It explains that the customer pays the full monthly price after the free month and PayPal sends 50% cashback for the first two eligible paid months.`,
        },
        readTerms: {
          id: `chatgpt.checkout.paypal_promo.info.terms.link`,
          defaultMessage: `Read full terms`,
          description: `Secondary link on the PayPal Germany ChatGPT Plus cashback checkout. Opens PayPal's offers and cashback help page in a new tab. Figma German reference: Vollständige Bedingungen lesen.`,
        },
        plus: {
          id: `chatgpt.checkout.paypal_promo.card.plan.heading`,
          defaultMessage: `ChatGPT Plus`,
          description: `Short plan name in the checkout card on the PayPal Germany ChatGPT Plus cashback checkout.`,
        },
        topFeatures: {
          id: `chatgpt.checkout.paypal_promo.card.features.heading`,
          defaultMessage: `Top features`,
          description: `Heading above the fixed list of ChatGPT Plus features in the PayPal Germany cashback checkout card. Figma German reference: Top-Funktionen.`,
        },
        advancedIntelligence: {
          id: `chatgpt.checkout.paypal_promo.card.features.advanced_intelligence`,
          defaultMessage: `Advanced intelligence for complex work`,
          description: `First fixed ChatGPT Plus feature shown in the PayPal Germany cashback checkout card. Figma German reference: Fortschrittliche Intelligenz für komplexe Aufgaben.`,
        },
        imageCreation: {
          id: `chatgpt.checkout.paypal_promo.card.features.image_creation`,
          defaultMessage: `Higher quality image creation`,
          description: `Second fixed ChatGPT Plus feature shown in the PayPal Germany cashback checkout card. Figma German reference: Hochwertigere Bilderstellung.`,
        },
        expandedMemory: {
          id: `chatgpt.checkout.paypal_promo.card.features.expanded_memory`,
          defaultMessage: `Expanded memory and 20 GB of storage`,
          description: `Third fixed ChatGPT Plus feature shown in the PayPal Germany cashback checkout card. The storage amount is 20 gigabytes. Figma German reference: Erweiterter Speicher und 20 GB Speicherplatz.`,
        },
        codex: {
          id: `chatgpt.checkout.paypal_promo.card.features.codex`,
          defaultMessage: `Codex to automate coding`,
          description: `Fourth fixed ChatGPT Plus feature shown in the PayPal Germany cashback checkout card. Codex is the product name. Figma German reference: Codex zur Automatisierung von Programmieraufgaben.`,
        },
        subscribe: {
          id: `chatgpt.checkout.paypal_promo.card.subscribe.button`,
          defaultMessage: `Subscribe with PayPal`,
          description: `Primary button label in the PayPal Germany ChatGPT Plus cashback checkout. Submits the subscription using PayPal; no other payment method qualifies. Figma German reference: Mit PayPal abonnieren.`,
        },
        startFreeTrial: {
          id: `chatgpt.checkout.paypal_promo.card.subscribe.button.first_month_free`,
          defaultMessage: `Start free trial with PayPal`,
          description: `Primary button label on the PayPal Germany ChatGPT Plus cashback checkout when an OpenAI first-month-free promotion is active. Starts the free month and authorizes the subscription using PayPal.`,
        },
      })));
  }))();
}
var gi, _i;
function vi() {
  return (vi = e(() => {
    (y(),
      (gi = b()),
      (_i = (e) =>
        (0, gi.jsx)(`svg`, {
          width: 16,
          height: 16,
          viewBox: `0 0 16 16`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, gi.jsx)(`path`, {
            d: `M11.949 3.47949C12.0997 3.46465 12.2553 3.51279 12.3709 3.62793C12.4863 3.74328 12.5338 3.89898 12.5193 4.0498C12.5206 4.06633 12.5251 4.08275 12.5252 4.09961V10.667C12.525 10.9565 12.2902 11.191 12.0007 11.1914C11.7109 11.1914 11.4755 10.9568 11.4754 10.667V5.2666L4.37184 12.376C4.16684 12.5807 3.83365 12.5808 3.62867 12.376C3.42385 12.1711 3.42396 11.8388 3.62867 11.6338L10.7332 4.52539H5.33375C5.0438 4.52539 4.80836 4.28995 4.80836 4C4.80836 3.71005 5.0438 3.47461 5.33375 3.47461H11.9002C11.9167 3.47462 11.9328 3.47822 11.949 3.47949Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var yi, bi;
function xi() {
  return (xi = e(() => {
    (y(),
      (yi = b()),
      (bi = (e) =>
        (0, yi.jsxs)(`svg`, {
          width: 118,
          height: 28,
          viewBox: `0 0 118 28`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, yi.jsxs)(`g`, {
              clipPath: `url(#clip0_1116_479)`,
              fill: `currentColor`,
              children: [
                (0, yi.jsx)(`path`, {
                  d: `M25.9489 10.854C26.5806 8.48721 25.968 5.85728 24.1111 4.0005C22.2544 2.14371 19.6244 1.53106 17.2576 2.16271C15.5236 0.432283 12.9397 -0.352139 10.4032 0.32755C7.86677 1.00724 6.02142 2.97849 5.38482 5.34396C3.01935 5.9804 1.0481 7.82591 0.368566 10.3624C-0.311124 12.8988 0.473299 15.4826 2.20372 17.2166C1.57208 19.5834 2.18473 22.2134 4.04152 24.0701C5.89829 25.927 8.52823 26.5396 10.8951 25.9079C12.6291 27.6384 15.213 28.4228 17.7493 27.7431C20.2857 27.0634 22.1311 25.0921 22.7677 22.7267C25.1333 22.0903 27.1046 20.2447 27.7841 17.7083C28.4638 15.1718 27.6794 12.5881 25.9489 10.854ZM16.3108 4.19745C18.4392 2.96691 21.208 3.2621 23.029 5.08306C24.3143 6.36844 24.8391 8.12667 24.6041 9.79791L18.6092 6.33677C18.3724 6.20006 18.0806 6.20006 17.8438 6.33677L10.8241 10.3897V7.66464C10.8241 7.48081 10.9226 7.30904 11.0817 7.21712L16.3107 4.1976L16.3108 4.19745ZM14.0764 10.2797L17.3288 12.1575V15.9131L14.0764 17.7909L10.8239 15.9131V12.1575L14.0764 10.2797ZM6.67376 7.18129C6.67221 4.72282 8.31227 2.47243 10.7998 1.80602C12.5555 1.3355 14.3406 1.76015 15.6705 2.7993L9.67567 6.26046C9.43886 6.39717 9.29303 6.64989 9.29303 6.92332V15.0291L6.93297 13.6665C6.77386 13.5745 6.67422 13.4032 6.67422 13.2196L6.67376 7.18144V7.18129ZM1.84704 10.7583C2.31757 9.00254 3.57778 7.66881 5.14261 7.0367V13.9588C5.14261 14.2323 5.28843 14.485 5.52524 14.6217L12.545 18.6747L10.1849 20.0373C10.0259 20.1292 9.82765 20.1298 9.66856 20.0379L4.43913 17.0193C2.30923 15.7914 1.18049 13.2458 1.84689 10.7585L1.84704 10.7583ZM11.8419 23.8732C9.71352 25.1038 6.94471 24.8085 5.12376 22.9876C3.83838 21.7022 3.31362 19.944 3.54858 18.2727L9.54344 21.7339C9.7802 21.8706 10.0721 21.8706 10.3089 21.7339L17.3286 17.6809V20.406C17.3286 20.5899 17.2301 20.7617 17.071 20.8535L11.842 23.8731L11.8419 23.8732ZM21.479 20.8894C21.4805 23.3479 19.8404 25.5983 17.3529 26.2646C15.5971 26.7352 13.812 26.3105 12.4822 25.2713L18.477 21.8102C18.7139 21.6735 18.8597 21.4207 18.8597 21.1473V13.0416L21.2198 14.4042C21.3788 14.4961 21.4785 14.6675 21.4785 14.8511L21.479 20.8892V20.8894ZM26.3055 17.3123C25.835 19.0681 24.5748 20.4018 23.0099 21.034V14.1118C23.0099 13.8384 22.8641 13.5857 22.6273 13.4489L15.6075 9.39599L17.9676 8.03337C18.1266 7.94146 18.3249 7.94083 18.484 8.03275L23.7134 11.0513C25.8434 12.2792 26.972 14.8249 26.3056 17.3122L26.3055 17.3123Z`,
                }),
                (0, yi.jsx)(`path`, {
                  d: `M41.9916 18.5672C39.4791 18.5672 37.7343 16.6644 37.7343 14.0346C37.7343 11.4048 39.4817 9.50202 41.9539 9.50202C43.7599 9.50202 45.1515 10.5618 45.5638 11.8565H48.3704C47.8806 9.03104 45.2315 6.9707 41.9141 6.9707C37.93 6.9707 35.0078 10.1306 35.0078 14.0346C35.0078 17.9386 37.852 21.0985 41.9351 21.0985C45.3095 21.0985 47.8995 19.078 48.4295 16.2127H45.6439C45.1729 17.5267 43.8002 18.5672 41.9942 18.5672H41.992H41.9916Z`,
                }),
                (0, yi.jsx)(`path`, {
                  d: `M55.3097 10.8956C54.0145 10.8956 52.9951 11.4654 52.4251 12.2494V7.16797H49.875V20.9027H52.4251V15.6233C52.4251 14.0927 53.2494 13.0921 54.5844 13.0921C55.8018 13.0921 56.4868 14.0341 56.4868 15.3476V20.9001H59.0369V14.9357C59.0369 12.5033 57.5465 10.8925 55.3097 10.8925V10.8947V10.8956Z`,
                }),
                (0, yi.jsx)(`path`, {
                  d: `M69.4973 14.5063C69.4973 12.2697 67.9666 10.8965 65.1411 10.8965C62.8264 10.8965 60.9802 12.1917 60.6672 14.0753H63.2387C63.434 13.4279 64.1405 12.9166 65.1227 12.9166C66.3991 12.9166 67.0067 13.5828 67.0067 14.7414V14.8001L64.5152 15.0168C61.9064 15.2335 60.4531 16.2931 60.4531 18.2944C60.4531 19.9827 61.9059 21.101 63.9264 21.101C65.2803 21.101 66.5944 20.571 67.1454 19.6881C67.1454 20.1188 67.1853 20.5123 67.2632 20.9054H69.6369C69.538 20.2768 69.5003 19.5515 69.5003 18.7085V14.5098L69.4977 14.5051L69.4973 14.5063ZM67.0036 16.8425C67.0036 18.0011 66.1396 19.1782 64.3948 19.1782C63.4528 19.1782 62.942 18.726 62.942 18.0598C62.942 17.3344 63.4318 16.8824 64.5314 16.7834L67.0036 16.5667V16.842V16.8425Z`,
                }),
                (0, yi.jsx)(`path`, {
                  d: `M74.8572 7.91406H72.3071V11.0927H70.2656V13.1532H72.3071V17.9802C72.3071 19.8453 73.2679 20.9047 75.3283 20.9047H77.3698V18.7856H76.0746C75.2105 18.7856 74.8572 18.4915 74.8572 17.6861V13.1535H77.3698V11.0932H74.8572V7.91449V7.91406Z`,
                }),
                (0, yi.jsx)(`path`, {
                  d: `M90.0387 13.5641H85.6422V15.7609H89.3908C89.1344 17.5858 87.4268 18.6854 85.5245 18.6854C82.7765 18.6854 81.1684 16.6648 81.1684 14.035C81.1684 11.4053 82.9744 9.4832 85.4444 9.4832C87.1327 9.4832 88.508 10.465 88.8608 11.5624H91.6653C91.1352 8.83581 88.6231 6.9707 85.4063 6.9707C81.4432 6.9707 78.5 10.1682 78.5 14.0534C78.5 17.9386 81.2081 21.0985 85.2509 21.0985C87.0968 21.0985 88.764 20.2743 89.5082 19.1559V20.9033H91.7852V15.311C91.7852 14.1926 91.1588 13.5636 90.0382 13.5636L90.0387 13.5641Z`,
                }),
                (0, yi.jsx)(`path`, {
                  d: `M99.8947 7.16841H93.8125V20.9031H96.4003V15.7416H99.9132C102.624 15.7416 104.545 14.1522 104.545 11.4843C104.545 8.81642 102.624 7.16797 99.8947 7.16797V7.16841ZM99.7178 13.4671H96.4003V9.52289H99.7178C101.054 9.52289 101.917 10.2881 101.917 11.4843C101.917 12.6806 101.054 13.4668 99.7178 13.4668V13.4671Z`,
                }),
                (0, yi.jsx)(`path`, {
                  d: `M105.189 7.16797V9.52246H109.88V20.9027H112.468V9.52246H117.178V7.16797H105.188H105.19H105.189Z`,
                }),
              ],
            }),
            (0, yi.jsx)(`defs`, {
              children: (0, yi.jsx)(`clipPath`, {
                id: `clip0_1116_479`,
                children: (0, yi.jsx)(`rect`, {
                  width: 117.347,
                  height: 28,
                  fill: `white`,
                }),
              }),
            }),
          ],
        })));
  }))();
}
var Si, Ci;
function wi() {
  return (wi = e(() => {
    (y(),
      (Si = b()),
      (Ci = (e) =>
        (0, Si.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Si.jsx)(`path`, {
            d: `M4.81611 4.81587C5.07581 4.55617 5.49684 4.55617 5.75654 4.81587L9.99971 9.05903L14.2438 4.81587C14.5036 4.5565 14.9247 4.55632 15.1843 4.81587C15.4439 5.07546 15.4437 5.49657 15.1843 5.7563L10.9401 9.99946L15.1843 14.2436C15.4437 14.5033 15.4439 14.9244 15.1843 15.184C14.9247 15.4436 14.5036 15.4435 14.2438 15.184L9.99971 10.9399L5.75654 15.185C5.49699 15.4445 5.07583 15.4442 4.81611 15.185C4.55641 14.9253 4.55641 14.5033 4.81611 14.2436L9.05928 9.99946L4.81611 5.7563C4.55643 5.49661 4.55645 5.07557 4.81611 4.81587Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
var Ti, Ei;
function Di() {
  return (Di = e(() => {
    (y(),
      (Ti = b()),
      (Ei = (e) =>
        (0, Ti.jsxs)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 75,
          height: 20,
          viewBox: `0 0 74.917 19.9334`,
          fill: `currentColor`,
          ...e,
          children: [
            (0, Ti.jsx)(`path`, {
              d: `M8.99011 7.66492e-05H3.16296C2.7642 7.66492e-05 2.42508 0.289306 2.36288 0.682319L0.00611739 15.6006C-0.0407452 15.895 0.187603 16.1604 0.486672 16.1604H3.26861C3.66737 16.1604 4.00648 15.8711 4.06868 15.4773L4.70431 11.4536C4.76566 11.0597 5.10562 10.7705 5.50353 10.7705H7.34821C11.1867 10.7705 13.402 8.91601 13.9806 5.24109C14.2413 3.63331 13.9916 2.37006 13.2376 1.48536C12.4094 0.513885 10.9404 7.66492e-05 8.99011 7.66492e-05ZM9.66238 5.44866C9.34371 7.53621 7.74612 7.53621 6.20136 7.53621H5.32204L5.93893 3.63757C5.97557 3.40193 6.18006 3.22839 6.41863 3.22839H6.82165C7.87393 3.22839 8.86656 3.22839 9.3795 3.82727C9.68538 4.18455 9.77911 4.71537 9.66238 5.44866Z`,
            }),
            (0, Ti.jsx)(`path`, {
              d: `M26.4102 5.38469H23.6197C23.382 5.38469 23.1767 5.55823 23.14 5.79386L23.0165 6.57308L22.8214 6.29066C22.2173 5.41531 20.8702 5.12268 19.5256 5.12268C16.4421 5.12268 13.8084 7.45438 13.2955 10.7252C13.0288 12.3568 13.4079 13.917 14.335 15.005C15.1853 16.0054 16.402 16.4222 17.8497 16.4222C20.3342 16.4222 21.712 14.8272 21.712 14.8272L21.5876 15.6013C21.5407 15.8973 21.7691 16.1628 22.0664 16.1628H24.58C24.9796 16.1628 25.317 15.8735 25.3801 15.4797L26.8882 5.94443C26.9359 5.65095 26.7084 5.38469 26.4102 5.38469ZM22.5206 10.8069C22.2513 12.3985 20.986 13.467 19.3723 13.467C18.562 13.467 17.9144 13.2075 17.4986 12.7158C17.0862 12.2275 16.9294 11.5325 17.0607 10.7584C17.312 9.1804 18.5986 8.07708 20.1877 8.07708C20.9801 8.07708 21.6242 8.33994 22.0485 8.83588C22.4737 9.33693 22.6424 10.0362 22.5206 10.8069Z`,
            }),
            (0, Ti.jsx)(`path`, {
              d: `M41.2706 5.38434H38.4665C38.1989 5.38434 37.9476 5.51704 37.7959 5.73907L33.9285 11.4267L32.2891 5.9611C32.186 5.61913 31.8699 5.38434 31.5121 5.38434H28.7565C28.4217 5.38434 28.1891 5.711 28.2956 6.02575L31.3842 15.0752L28.4805 19.1678C28.2521 19.4902 28.4822 19.9334 28.8767 19.9334H31.6774C31.9432 19.9334 32.192 19.8041 32.3428 19.5864L41.6693 6.14569C41.8926 5.82414 41.6634 5.38434 41.2706 5.38434Z`,
            }),
            (0, Ti.jsx)(`path`, {
              d: `M50.5545 0.00012207H44.7265C44.3286 0.00012207 43.9895 0.289352 43.9273 0.682364L41.5705 15.6007C41.5237 15.895 41.752 16.1604 42.0494 16.1604H45.0401C45.3178 16.1604 45.5556 15.958 45.599 15.6823L46.2679 11.4536C46.3292 11.0598 46.6692 10.7705 47.0671 10.7705H48.9109C52.7502 10.7705 54.9647 8.91606 55.5441 5.24114C55.8057 3.63336 55.5543 2.3701 54.8003 1.4854C53.9729 0.51393 52.5049 0.00012207 50.5545 0.00012207ZM51.2268 5.4487C50.909 7.53626 49.3114 7.53626 47.7658 7.53626H46.8873L47.505 3.63761C47.5417 3.40197 47.7445 3.22844 47.9839 3.22844H48.3869C49.4383 3.22844 50.4318 3.22844 50.9448 3.82731C51.2506 4.1846 51.3435 4.71542 51.2268 5.4487Z`,
            }),
            (0, Ti.jsx)(`path`, {
              d: `M67.9717 5.38469H65.1829C64.9435 5.38469 64.7398 5.55823 64.7041 5.79386L64.5805 6.57308L64.3845 6.29066C63.7804 5.41531 62.4342 5.12268 61.0897 5.12268C58.0061 5.12268 55.3733 7.45438 54.8603 10.7252C54.5945 12.3568 54.972 13.917 55.899 15.005C56.751 16.0054 57.9661 16.4222 59.4137 16.4222C61.8983 16.4222 63.276 14.8272 63.276 14.8272L63.1516 15.6013C63.1048 15.8973 63.3331 16.1628 63.6322 16.1628H66.1449C66.5428 16.1628 66.8819 15.8735 66.9441 15.4797L68.4531 5.94443C68.4991 5.65095 68.2707 5.38469 67.9717 5.38469ZM64.0821 10.8069C63.8145 12.3985 62.5475 13.467 60.9338 13.467C60.1252 13.467 59.4759 13.2075 59.0601 12.7158C58.6477 12.2275 58.4926 11.5325 58.6221 10.7584C58.8752 9.1804 60.1601 8.07708 61.7492 8.07708C62.5416 8.07708 63.1857 8.33994 63.61 8.83588C64.0369 9.33693 64.2056 10.0362 64.0821 10.8069Z`,
            }),
            (0, Ti.jsx)(`path`, {
              d: `M71.2607 0.410148L68.869 15.6015C68.8221 15.8958 69.0505 16.1613 69.3478 16.1613H71.7523C72.1519 16.1613 72.491 15.872 72.5524 15.4782L74.9109 0.560717C74.9577 0.266384 74.7294 0.00012207 74.432 0.00012207H71.7395C71.5018 0.000972746 71.2973 0.17451 71.2607 0.410148Z`,
            }),
          ],
        })));
  }))();
}
var Oi, ki, Ai, ji, Mi, Ni, Pi, Fi, Ii, Li;
function Ri() {
  return (Ri = e(() => {
    ((Oi = `_shell_cwoyb_1`),
      (ki = `_header_cwoyb_8`),
      (Ai = `_close_cwoyb_19`),
      (ji = `_contents_cwoyb_35`),
      (Mi = `_terms_cwoyb_43`),
      (Ni = `_animatedGlow_cwoyb_60`),
      (Pi = `_lightGlow_cwoyb_70`),
      (Fi = `_darkGlow_cwoyb_71`),
      (Ii = `_blueGlow_cwoyb_90`),
      (Li = {
        shell: Oi,
        header: ki,
        close: Ai,
        contents: ji,
        terms: Mi,
        animatedGlow: Ni,
        "pricing-gradient-reveal": `_pricing-gradient-reveal_cwoyb_198`,
        lightGlow: Pi,
        darkGlow: Fi,
        "pricing-gradient-light-breathe": `_pricing-gradient-light-breathe_cwoyb_198`,
        blueGlow: Ii,
        "pricing-gradient-blue-light-breathe": `_pricing-gradient-blue-light-breathe_cwoyb_198`,
        "pricing-gradient-dark-reveal": `_pricing-gradient-dark-reveal_cwoyb_198`,
        "pricing-gradient-dark-migration": `_pricing-gradient-dark-migration_cwoyb_198`,
      }));
  }))();
}
function zi(e) {
  let t = (0, Ui.c)(14),
    { children: n, accessibleTitle: r, onClose: i } = e,
    a = (0, Wi.useId)(),
    o;
  t[0] !== r || t[1] !== a
    ? ((o = (0, Z.jsx)(`span`, { className: `sr-only`, id: a, children: r })),
      (t[0] = r),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Z.jsx)(Ci, { "aria-hidden": `true`, className: `size-5` })),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Z.jsx)(`span`, {
        className: `sr-only`,
        children: (0, Z.jsx)(u, {
          id: `chatgpt.checkout.paypal_promo.close.label`,
          defaultMessage: `Close`,
          description: `Accessible label for the button that closes a dialog or fullscreen page`,
        }),
      })),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] === i
    ? (l = t[6])
    : ((l = (0, Z.jsx)(`header`, {
        className: Li.header,
        children: (0, Z.jsxs)(`button`, {
          className: Li.close,
          type: `button`,
          onClick: i,
          "data-testid": `checkout-page-back-button`,
          children: [s, c],
        }),
      })),
      (t[5] = i),
      (t[6] = l));
  let d;
  t[7] === n
    ? (d = t[8])
    : ((d = (0, Z.jsx)(`div`, { className: Li.contents, children: n })),
      (t[7] = n),
      (t[8] = d));
  let f;
  return (
    t[9] !== o || t[10] !== l || t[11] !== d || t[12] !== a
      ? ((f = (0, Z.jsxs)(`section`, {
          className: Li.shell,
          "aria-labelledby": a,
          children: [o, l, d],
        })),
        (t[9] = o),
        (t[10] = l),
        (t[11] = d),
        (t[12] = a),
        (t[13] = f))
      : (f = t[13]),
    f
  );
}
function Bi(e) {
  let t = (0, Ui.c)(2),
    { onContinue: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Z.jsx)(`p`, {
          className: `mt-2 text-[13px] leading-[18px] font-medium tracking-[-0.08px] text-[var(--text-status-error,var(--color-text-danger))]`,
          role: `alert`,
          children: (0, Z.jsx)(u, {
            ...H.unsupportedBillingCountry,
            values: {
              continueToCheckoutLink: (e) =>
                (0, Z.jsx)(`a`, {
                  className: `underline underline-offset-2`,
                  href: `/purchase/plus`,
                  onClick:
                    n == null
                      ? void 0
                      : (e) => {
                          (e.preventDefault(), n());
                        },
                  children: e,
                }),
            },
          }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Vi(e) {
  let t = (0, Ui.c)(10),
    { errorCode: n, errorMessage: r, onContinue: i, onRetry: a } = e,
    o;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((o =
        n === `invalid_billing_details` ||
        r === `Billing country must match request country.`
          ? (0, Z.jsx)(Bi, { onContinue: i })
          : (0, Z.jsx)(`p`, {
              role: `alert`,
              className: `text-sm`,
              children: (0, Z.jsx)(u, {
                id: `chatgpt.checkout.paypal_promo.start.error`,
                defaultMessage: `We couldn’t start PayPal checkout. Please try again.`,
                description: `Error on the PayPal Germany ChatGPT Plus offer page when a checkout session cannot be created. No payment has been submitted. Ask the customer to use the nearby Retry button; do not imply a payment failure.`,
              }),
            })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Z.jsx)(u, {
        id: `chatgpt.checkout.paypal_promo.start.button.retry`,
        defaultMessage: `Retry`,
        description: `Short button label on the PayPal Germany ChatGPT Plus offer page after checkout could not start. Creates or resumes a checkout session for the same offer; does not submit a payment.`,
      })),
      (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === a
    ? (c = t[6])
    : ((c = (0, Z.jsx)(`div`, {
        className: `flex`,
        children: (0, Z.jsx)(S, {
          color: `secondary`,
          type: `button`,
          onClick: a,
          children: s,
        }),
      })),
      (t[5] = a),
      (t[6] = c));
  let l;
  return (
    t[7] !== o || t[8] !== c
      ? ((l = (0, Z.jsxs)(`div`, {
          className: `flex flex-col gap-4`,
          children: [o, c],
        })),
        (t[7] = o),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function Hi(e) {
  let { icon: t, message: n } = e;
  return (0, Z.jsxs)(
    `li`,
    {
      className: `flex items-center gap-3 text-base leading-6.5 font-normal tracking-[-0.32px] text-token-text-secondary`,
      children: [
        (0, Z.jsx)(t, {
          "aria-hidden": `true`,
          className: `size-5 shrink-0 text-blue-400`,
        }),
        (0, Z.jsx)(`span`, { children: (0, Z.jsx)(u, { ...n }) }),
      ],
    },
    n.id,
  );
}
var Ui, Wi, Z, Gi, Ki;
function qi() {
  return (qi = e(() => {
    ((Ui = A()),
      k(),
      (Wi = y()),
      f(),
      gt(),
      Ze(),
      qe(),
      R(),
      Ae(),
      vi(),
      xi(),
      wi(),
      hi(),
      Di(),
      Se(),
      Ri(),
      (Z = b()),
      (Gi = `https://www.paypal.com/de/cshelp/article/welche-angebote-und-cashback-kann-ich-bei-paypal-erhalten-help958`),
      (Ki = (e) => {
        "use forget";
        let t = (0, Ui.c)(57),
          {
            checkoutForm: n,
            glowImages: r,
            disclaimer: i,
            isFirstMonthFree: a,
            onClose: o,
            Shell: s,
            offerBanner: c,
          } = e,
          l = s === void 0 ? zi : s,
          d = h(),
          f;
        t[0] === a
          ? (f = t[1])
          : ((f = a
              ? [
                  { title: X.activateTitle, description: X.activateBody },
                  { title: X.subscribeTitle, description: X.subscribeBody },
                  { title: X.freeTrialTitle, description: X.freeTrialBody },
                  {
                    title: X.cashbackTitle,
                    description: X.firstMonthFreeCashbackBody,
                  },
                ]
              : [
                  {
                    title: X.subscribeTitle,
                    description: X.sixMonthSubscribeBody,
                  },
                  {
                    title: X.sixMonthCashbackTitle,
                    description: X.cashbackBody,
                  },
                ]),
            (t[0] = a),
            (t[1] = f));
        let p = f,
          m;
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((m = [
              { icon: Ie, message: X.advancedIntelligence },
              { icon: rt, message: X.imageCreation },
              { icon: Ge, message: X.expandedMemory },
              { icon: Oe, message: X.codex },
            ]),
            (t[2] = m))
          : (m = t[2]);
        let g = m,
          _ = a ? X.firstMonthFreeHeading : X.heading,
          v;
        t[3] === _
          ? (v = t[4])
          : ((v = (0, Z.jsx)(u, { ..._ })), (t[3] = _), (t[4] = v));
        let y;
        t[5] === d
          ? (y = t[6])
          : ((y = d.formatMessage(X.chatGptWordmark)), (t[5] = d), (t[6] = y));
        let b;
        t[7] === y
          ? (b = t[8])
          : ((b = (0, Z.jsx)(bi, {
              "aria-label": y,
              className: `h-6 w-[101px] text-token-text-primary`,
              role: `img`,
            })),
            (t[7] = y),
            (t[8] = b));
        let x;
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, Z.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `h-6 border-s border-token-border-default`,
            })),
            (t[9] = x))
          : (x = t[9]);
        let S;
        t[10] === d
          ? (S = t[11])
          : ((S = d.formatMessage(X.paypalWordmark)), (t[10] = d), (t[11] = S));
        let C;
        t[12] === S
          ? (C = t[13])
          : ((C = (0, Z.jsx)(Ei, {
              "aria-label": S,
              className: `h-5 w-[75px] text-[#003087] dark:text-white`,
              role: `img`,
            })),
            (t[12] = S),
            (t[13] = C));
        let w;
        t[14] !== C || t[15] !== b
          ? ((w = (0, Z.jsxs)(`div`, {
              className: `flex h-7 items-center gap-3`,
              children: [b, x, C],
            })),
            (t[14] = C),
            (t[15] = b),
            (t[16] = w))
          : (w = t[16]);
        let T;
        t[17] === a
          ? (T = t[18])
          : ((T = a
              ? (0, Z.jsx)(`h1`, {
                  className: `text-[36px] leading-10 font-[590] tracking-[0.36px] text-token-text-primary`,
                  children: (0, Z.jsx)(u, { ...X.firstMonthFreeHeading }),
                })
              : (0, Z.jsxs)(`div`, {
                  className: `flex flex-col gap-4`,
                  children: [
                    (0, Z.jsx)(`h1`, {
                      className: `text-[36px] leading-10 font-[590] tracking-[0.36px] text-token-text-primary`,
                      children: (0, Z.jsx)(u, { ...X.heading }),
                    }),
                    (0, Z.jsx)(`p`, {
                      className: `text-base leading-6.5 font-normal tracking-[-0.32px] text-token-text-secondary`,
                      children: (0, Z.jsx)(u, { ...X.availabilitySubtitle }),
                    }),
                  ],
                })),
            (t[17] = a),
            (t[18] = T));
        let E;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((E = (0, Z.jsx)(`h2`, {
              className: `text-base leading-6.5 font-[590] font-semibold tracking-[-0.32px] text-token-text-primary`,
              id: `paypal-promo-steps`,
              children: (0, Z.jsx)(u, { ...X.howItWorks }),
            })),
            (t[19] = E))
          : (E = t[19]);
        let D;
        t[20] === p
          ? (D = t[21])
          : ((D = (0, Z.jsx)(`ol`, {
              className: `flex w-full max-w-[368px] flex-col gap-4`,
              children: p.map((e, t) =>
                (0, Z.jsxs)(
                  `li`,
                  {
                    className: `relative flex gap-4`,
                    children: [
                      t < p.length - 1
                        ? (0, Z.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `absolute start-[9px] top-[13px] bottom-[-29px] w-0.5 bg-[#e7e7e7] dark:bg-[#363636]`,
                          })
                        : null,
                      (0, Z.jsxs)(`span`, {
                        className: `z-1 flex h-[26px] w-5 shrink-0 items-center justify-center`,
                        children: [
                          (0, Z.jsx)(`span`, {
                            className: `size-4 rounded-full bg-[#e7e7e7] dark:bg-[#363636]`,
                          }),
                          (0, Z.jsx)(`span`, {
                            className: `sr-only`,
                            children: t + 1,
                          }),
                        ],
                      }),
                      (0, Z.jsxs)(`div`, {
                        className: `flex min-w-0 flex-1 flex-col gap-1`,
                        children: [
                          (0, Z.jsx)(`h3`, {
                            className: `text-base leading-6.5 font-[590] font-semibold tracking-[-0.32px] text-token-text-primary`,
                            children: (0, Z.jsx)(u, { ...e.title }),
                          }),
                          (0, Z.jsx)(`p`, {
                            className: `text-base leading-6.5 font-normal tracking-[-0.32px] text-[#8f8f8f] dark:text-[#afafaf]`,
                            children: (0, Z.jsx)(u, { ...e.description }),
                          }),
                        ],
                      }),
                    ],
                  },
                  e.title.id,
                ),
              ),
            })),
            (t[20] = p),
            (t[21] = D));
        let O;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, Z.jsx)(`a`, {
              className: Li.terms,
              target: `_blank`,
              rel: `noopener noreferrer`,
              href: Gi,
              children: (0, Z.jsxs)(`span`, {
                className: `flex items-center gap-1.5`,
                children: [
                  (0, Z.jsx)(u, { ...X.readTerms }),
                  (0, Z.jsx)(_i, {
                    "aria-hidden": `true`,
                    className: `size-4`,
                  }),
                ],
              }),
            })),
            (t[22] = O))
          : (O = t[22]);
        let k;
        t[23] === D
          ? (k = t[24])
          : ((k = (0, Z.jsxs)(`section`, {
              "aria-labelledby": `paypal-promo-steps`,
              className: `flex flex-col gap-4`,
              children: [E, D, O],
            })),
            (t[23] = D),
            (t[24] = k));
        let A;
        t[25] !== w || t[26] !== T || t[27] !== k
          ? ((A = (0, Z.jsxs)(`section`, {
              className: `flex w-full max-w-[400px] shrink-0 flex-col gap-8 lg:pt-8`,
              children: [w, T, k],
            })),
            (t[25] = w),
            (t[26] = T),
            (t[27] = k),
            (t[28] = A))
          : (A = t[28]);
        let j = `url(${r.light})`,
          M;
        t[29] === j
          ? (M = t[30])
          : ((M = (0, Z.jsx)(`div`, {
              className: Li.lightGlow,
              style: { backgroundImage: j },
            })),
            (t[29] = j),
            (t[30] = M));
        let ee = `url(${r.dark})`,
          N;
        t[31] === ee
          ? (N = t[32])
          : ((N = (0, Z.jsx)(`div`, {
              className: Li.darkGlow,
              style: { backgroundImage: ee },
            })),
            (t[31] = ee),
            (t[32] = N));
        let P;
        t[33] !== M || t[34] !== N
          ? ((P = (0, Z.jsx)(`div`, {
              className: `pointer-events-none absolute inset-0 opacity-40 dark:opacity-30`,
              children: (0, Z.jsxs)(`div`, {
                "aria-hidden": `true`,
                className: `${Li.animatedGlow} ${Li.blueGlow}`,
                children: [M, N],
              }),
            })),
            (t[33] = M),
            (t[34] = N),
            (t[35] = P))
          : (P = t[35]);
        let F;
        t[36] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((F = (0, Z.jsx)(`span`, {
              className: `flex size-12 shrink-0 items-center justify-center rounded-full border border-white bg-white bg-linear-to-b from-[#e8f4ff]/60 to-[#a3d3ff]/60`,
              children: (0, Z.jsx)(pt, {
                "aria-hidden": `true`,
                className: `size-[29px] text-blue-400`,
              }),
            })),
            (t[36] = F))
          : (F = t[36]);
        let I;
        t[37] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((I = (0, Z.jsxs)(`header`, {
              className: `flex items-center gap-3`,
              children: [
                F,
                (0, Z.jsx)(`h2`, {
                  className: `text-lg leading-6.5 font-[590] tracking-[-0.45px] text-token-text-primary`,
                  children: (0, Z.jsx)(u, { ...X.plus }),
                }),
              ],
            })),
            (t[37] = I))
          : (I = t[37]);
        let te;
        t[38] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((te = (0, Z.jsx)(`h3`, {
              className: `text-base leading-6.5 font-[590] font-semibold tracking-[-0.32px] text-token-text-primary`,
              id: `paypal-promo-features`,
              children: (0, Z.jsx)(u, { ...X.topFeatures }),
            })),
            (t[38] = te))
          : (te = t[38]);
        let L;
        t[39] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((L = (0, Z.jsxs)(`section`, {
              "aria-labelledby": `paypal-promo-features`,
              className: `flex flex-col gap-2`,
              children: [
                te,
                (0, Z.jsx)(`ul`, {
                  className: `flex flex-col gap-2`,
                  children: g.map(Hi),
                }),
              ],
            })),
            (t[39] = L))
          : (L = t[39]);
        let ne;
        t[40] === n
          ? (ne = t[41])
          : ((ne = (0, Z.jsxs)(`div`, {
              className: `relative z-1 flex flex-col gap-4 rounded-[40px] border border-black/[.12] bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,.03),0_4px_24px_rgba(0,0,0,.03)] lg:p-8 dark:border-white/[.15] dark:bg-[#303030]`,
              children: [
                I,
                L,
                (0, Z.jsx)(`div`, {
                  className: `border-t border-token-border-default pt-4`,
                  children: n,
                }),
              ],
            })),
            (t[40] = n),
            (t[41] = ne));
        let R;
        t[42] !== P || t[43] !== ne
          ? ((R = (0, Z.jsxs)(`div`, {
              className: `relative`,
              children: [P, ne],
            })),
            (t[42] = P),
            (t[43] = ne),
            (t[44] = R))
          : (R = t[44]);
        let re;
        t[45] !== i || t[46] !== R
          ? ((re = (0, Z.jsxs)(`section`, {
              className: `flex w-full max-w-[460px] min-w-0 flex-col gap-4 lg:w-[460px] lg:shrink-0`,
              children: [R, i],
            })),
            (t[45] = i),
            (t[46] = R),
            (t[47] = re))
          : (re = t[47]);
        let z;
        t[48] !== A || t[49] !== re
          ? ((z = (0, Z.jsx)(`main`, {
              className: `min-h-full bg-token-bg-primary px-6 py-8 text-token-text-primary lg:flex lg:items-start lg:pt-[72px] lg:pb-12 dark:bg-[#131313]`,
              children: (0, Z.jsxs)(`div`, {
                className: `mx-auto flex w-full max-w-[916px] flex-col gap-8 lg:flex-row lg:items-start lg:gap-14`,
                children: [A, re],
              }),
            })),
            (t[48] = A),
            (t[49] = re),
            (t[50] = z))
          : (z = t[50]);
        let B;
        return (
          t[51] !== l ||
          t[52] !== c ||
          t[53] !== o ||
          t[54] !== z ||
          t[55] !== v
            ? ((B = (0, Z.jsxs)(l, {
                accessibleTitle: v,
                onClose: o,
                children: [c, z],
              })),
              (t[51] = l),
              (t[52] = c),
              (t[53] = o),
              (t[54] = z),
              (t[55] = v),
              (t[56] = B))
            : (B = t[56]),
          B
        );
      }));
  }))();
}
function Ji({ amount: e, intl: t }) {
  let n = Number(e);
  return Number.isFinite(n)
    ? t.formatMessage($i.creditAmount, { amount: n })
    : e;
}
function Yi(e) {
  return (0, Zi.jsx)(`strong`, { children: e });
}
var Xi, Zi, Qi, $i;
function ea() {
  return (ea = e(() => {
    ((Xi = A()),
      f(),
      Wr(),
      Xr(),
      (Zi = b()),
      (Qi = (e) => {
        "use forget";
        let t = (0, Xi.c)(12),
          { promoCreditGrant: n, className: r } = e,
          i = h();
        if (!n || (n.unit != null && n.unit !== `credit`)) return null;
        let a;
        t[0] === r
          ? (a = t[1])
          : ((a = [
              Yr.banner,
              `relative flex items-center gap-1.5 overflow-hidden rounded-2xl p-4 text-sm bg-blue-400/[.09] text-blue-500 dark:bg-blue-100/20 dark:text-blue-100`,
              r,
            ].filter(Boolean)),
            (t[0] = r),
            (t[1] = a));
        let o = a.join(` `),
          s,
          c;
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((s = (0, Zi.jsx)(`div`, {
              "aria-hidden": !0,
              className: `${Yr.shimmer} pointer-events-none absolute inset-0`,
            })),
            (c = (0, Zi.jsx)(`div`, {
              children: (0, Zi.jsx)(Ur, { "aria-hidden": !0 }),
            })),
            (t[2] = s),
            (t[3] = c))
          : ((s = t[2]), (c = t[3]));
        let l;
        t[4] !== i || t[5] !== n.amount
          ? ((l = Ji({ amount: n.amount, intl: i })),
            (t[4] = i),
            (t[5] = n.amount),
            (t[6] = l))
          : (l = t[6]);
        let d;
        t[7] === l
          ? (d = t[8])
          : ((d = (0, Zi.jsx)(`span`, {
              className: `min-w-0`,
              children: (0, Zi.jsx)(u, {
                ...$i.banner,
                values: { b: Yi, creditAmount: l },
              }),
            })),
            (t[7] = l),
            (t[8] = d));
        let f;
        return (
          t[9] !== o || t[10] !== d
            ? ((f = (0, Zi.jsxs)(`div`, {
                className: o,
                "data-testid": `promo-credit-grant-banner`,
                children: [s, c, d],
              })),
              (t[9] = o),
              (t[10] = d),
              (t[11] = f))
            : (f = t[11]),
          f
        );
      }),
      ($i = i({
        creditAmount: {
          id: `checkout.promoCreditGrantBanner.creditAmount`,
          defaultMessage: `{amount, number} {amount, plural, one {credit} other {credits}}`,
          description: `Amount label shown inside the promo credit grant banner on the checkout page. It appears in the right column when the checkout session includes a promo credit grant. Placeholder {amount} is the numeric number of credits granted and should remain numeric for locale-aware digit grouping and pluralization.`,
        },
        banner: {
          id: `checkout.promoCreditGrantBanner.banner.v2`,
          defaultMessage: `<b>Bonus:</b> Get {creditAmount}.`,
          description: `Promotional banner copy shown in the right column of the checkout page when the checkout session includes a promo credit grant. Audience is a prospective subscriber completing checkout, and the tone should feel celebratory but concise. The banner appears below the top feature list on the standard checkout page and above the invoice summary in other checkout layouts. Placeholder {creditAmount} is a localized short string such as '2,500 credits'. The credits are not limited to a single product. Only the word 'Bonus:' should be visually emphasized.`,
        },
      })));
  }))();
}
function ta(e) {
  "use forget";
  let t = (0, ra.c)(29),
    {
      checkout: n,
      immediateDiscountSettings: r,
      promoCreditGrant: i,
      scheduledDiscountPreview: a,
      isFirstMonthFree: o,
      renderInvoice: s,
    } = e,
    c = h(),
    l =
      (n.discountAmounts ?? []).length > 0 ||
      r != null ||
      i != null ||
      a != null,
    d = n.total.total.minorUnitsAmount,
    f,
    p;
  if (
    t[0] !== n.currency ||
    t[1] !== n.taxAmounts ||
    t[2] !== n.total.taxExclusive?.minorUnitsAmount ||
    t[3] !== n.total.taxInclusive ||
    t[4] !== c
  ) {
    let e = (n.taxAmounts ?? []).reduce(na, 0),
      r =
        e ||
        n.total.taxInclusive.minorUnitsAmount +
          (n.total.taxExclusive?.minorUnitsAmount ?? 0);
    ((f = e === 0 && r > 0),
      (p =
        r > 0
          ? (0, ia.jsx)(`p`, {
              className: `text-end text-[14px] leading-5 text-token-text-tertiary`,
              children: (0, ia.jsx)(u, {
                id: `chatgpt.checkout.paypal_promo.summary.inclusive_vat.label`,
                defaultMessage: `Includes {amount} of VAT`,
                description: `Caption below the amount due today in the PayPal Germany ChatGPT Plus cashback checkout. Placeholder {amount} is the locale-formatted VAT amount already included in the total. Figma German reference: Enthält {amount} MwSt.`,
                values: {
                  amount: jt({
                    amountMinorUnits: r,
                    currency: n.currency,
                    locale: c.locale,
                  }),
                },
              }),
            })
          : null),
      (t[0] = n.currency),
      (t[1] = n.taxAmounts),
      (t[2] = n.total.taxExclusive?.minorUnitsAmount),
      (t[3] = n.total.taxInclusive),
      (t[4] = c),
      (t[5] = f),
      (t[6] = p));
  } else ((f = t[5]), (p = t[6]));
  let m = p;
  if (l) {
    let e = i ?? null,
      n;
    t[7] === e
      ? (n = t[8])
      : ((n = (0, ia.jsx)(Qi, { className: `mb-4`, promoCreditGrant: e })),
        (t[7] = e),
        (t[8] = n));
    let r = f ? m : void 0,
      a;
    t[9] === o
      ? (a = t[10])
      : ((a = o
          ? (0, ia.jsx)(u, {
              id: `chatgpt.checkout.paypal_promo.summary.promotion.subtitle.first_month_free`,
              defaultMessage: `Free for your first month`,
              description: `Subtitle below the Promotion line on the PayPal Germany ChatGPT Plus cashback checkout when an OpenAI first-month-free promotion is active. It confirms that the displayed promotion makes the customer's first month free.`,
            })
          : void 0),
        (t[9] = o),
        (t[10] = a));
    let c;
    t[11] !== s || t[12] !== f || t[13] !== r || t[14] !== a
      ? ((c = s({
          afterTotalCallout: r,
          hideTaxLineItems: f,
          discountSubtitleOverride: a,
        })),
        (t[11] = s),
        (t[12] = f),
        (t[13] = r),
        (t[14] = a),
        (t[15] = c))
      : (c = t[15]);
    let l;
    return (
      t[16] !== n || t[17] !== c
        ? ((l = (0, ia.jsxs)(`div`, {
            className: `border-t border-token-border-default pt-4`,
            children: [n, c],
          })),
          (t[16] = n),
          (t[17] = c),
          (t[18] = l))
        : (l = t[18]),
      l
    );
  }
  let g;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, ia.jsx)(`span`, {
        children: (0, ia.jsx)(u, {
          id: `chatgpt.checkout.paypal_promo.summary.due_today.label`,
          defaultMessage: `Due today`,
          description: `Label for the full amount due today in the PayPal Germany ChatGPT Plus cashback checkout. The cashback is issued later by PayPal and is not deducted from this amount. Figma German reference: Heute fällig.`,
        }),
      })),
      (t[19] = g))
    : (g = t[19]);
  let _;
  t[20] !== n.currency || t[21] !== c.locale || t[22] !== d
    ? ((_ = jt({
        amountMinorUnits: d,
        currency: n.currency,
        locale: c.locale,
      })),
      (t[20] = n.currency),
      (t[21] = c.locale),
      (t[22] = d),
      (t[23] = _))
    : (_ = t[23]);
  let v;
  t[24] === _
    ? (v = t[25])
    : ((v = (0, ia.jsxs)(`div`, {
        className: `flex items-center justify-between gap-4 text-base leading-6.5 font-[590] text-token-text-primary`,
        children: [g, (0, ia.jsx)(`span`, { children: _ })],
      })),
      (t[24] = _),
      (t[25] = v));
  let y;
  return (
    t[26] !== m || t[27] !== v
      ? ((y = (0, ia.jsxs)(`div`, {
          className: `flex flex-col gap-1 border-t border-token-border-default pt-4`,
          children: [v, m],
        })),
        (t[26] = m),
        (t[27] = v),
        (t[28] = y))
      : (y = t[28]),
    y
  );
}
function na(e, t) {
  return e + t.minorUnitsAmount;
}
var ra, ia;
function aa() {
  return (aa = e(() => {
    ((ra = A()), f(), Ot(), ea(), (ia = b()));
  }))();
}
function oa(e) {
  let t = (0, sa.c)(52),
    {
      children: n,
      checkout: r,
      session: i,
      glowImages: a,
      taxPercent: o,
      isFirstMonthFree: s,
      disclosure: c,
      error: l,
      pending: d,
      quotePending: f,
      disabled: p,
      onSubmit: m,
      onBack: h,
      isDarkMode: g,
      Link: _,
      offerIcons: v,
      offerName: y,
    } = e,
    b = i.scheduled_discount_preview ?? null,
    x;
  t[0] !== r.currency || t[1] !== b
    ? ((x = mr({ scheduledDiscountPreview: b, currency: r.currency })),
      (t[0] = r.currency),
      (t[1] = b),
      (t[2] = x))
    : (x = t[2]);
  let S = x,
    C = `${V.root} h-full ${g ? `dark` : ``}`,
    w = g ? `dark` : `light`,
    T;
  t[3] !== _ || t[4] !== s || t[5] !== v || t[6] !== y
    ? ((T =
        !s && y
          ? (0, ca.jsx)(Yt, {
              announce: !0,
              Icon: v.Sparkle,
              TermsArrow: v.ArrowRight,
              Link: _,
              offer: (0, ca.jsx)(u, {
                ...At.additionalOfferApplied,
                values: { offerName: y },
              }),
            })
          : void 0),
      (t[3] = _),
      (t[4] = s),
      (t[5] = v),
      (t[6] = y),
      (t[7] = T))
    : (T = t[7]);
  let E;
  t[8] !== p || t[9] !== m || t[10] !== d
    ? ((E = (e) => {
        (e.preventDefault(), !d && !p && m());
      }),
      (t[8] = p),
      (t[9] = m),
      (t[10] = d),
      (t[11] = E))
    : (E = t[11]);
  let D;
  t[12] !== n || t[13] !== d
    ? ((D = (0, ca.jsx)(`div`, {
        className: `flex min-w-0 flex-col gap-4`,
        inert: d,
        children: n,
      })),
      (t[12] = n),
      (t[13] = d),
      (t[14] = D))
    : (D = t[14]);
  let O;
  t[15] !== r ||
  t[16] !== f ||
  t[17] !== S ||
  t[18] !== i.immediate_discount_settings ||
  t[19] !== o
    ? ((O = (e) =>
        (0, ca.jsxs)(ca.Fragment, {
          children: [
            (0, ca.jsx)(Or, {
              ...e,
              checkout: r,
              taxPercent: o,
              immediateDiscountSettings: i.immediate_discount_settings ?? null,
              showPremiumSeats: !1,
              showBalanceAdjustment: !1,
              isRunningServerUpdate: f,
              useCompactSpacing: !1,
              spacingVariant: `default`,
            }),
            S
              ? (0, ca.jsx)(li, {
                  children: (0, ca.jsx)(u, {
                    ...J.scheduledOfferApplied,
                    values: {
                      offerName: (0, ca.jsx)(u, {
                        ...S.descriptor,
                        values: S.values,
                      }),
                    },
                  }),
                })
              : null,
          ],
        })),
      (t[15] = r),
      (t[16] = f),
      (t[17] = S),
      (t[18] = i.immediate_discount_settings),
      (t[19] = o),
      (t[20] = O))
    : (O = t[20]);
  let k;
  t[21] !== r ||
  t[22] !== s ||
  t[23] !== i.immediate_discount_settings ||
  t[24] !== i.promo_credit_grant ||
  t[25] !== i.scheduled_discount_preview ||
  t[26] !== O
    ? ((k = (0, ca.jsx)(ta, {
        checkout: r,
        isFirstMonthFree: s,
        immediateDiscountSettings: i.immediate_discount_settings,
        promoCreditGrant: i.promo_credit_grant,
        scheduledDiscountPreview: i.scheduled_discount_preview,
        renderInvoice: O,
      })),
      (t[21] = r),
      (t[22] = s),
      (t[23] = i.immediate_discount_settings),
      (t[24] = i.promo_credit_grant),
      (t[25] = i.scheduled_discount_preview),
      (t[26] = O),
      (t[27] = k))
    : (k = t[27]);
  let A;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = ti({
        modalCredit: !1,
        standaloneCredit: !1,
        walletOptional: !1,
        payPalPromo: !0,
        premiumBusiness: !1,
      })),
      (t[28] = A))
    : (A = t[28]);
  let j = d || p,
    M = d || f,
    ee = s ? X.startFreeTrial : X.subscribe,
    N;
  t[29] === ee
    ? (N = t[30])
    : ((N = (0, ca.jsx)(u, { ...ee })), (t[29] = ee), (t[30] = N));
  let P;
  t[31] !== j || t[32] !== M || t[33] !== N
    ? ((P = (0, ca.jsx)(ci, {
        className: A,
        type: `submit`,
        disabled: j,
        "aria-busy": M,
        children: N,
      })),
      (t[31] = j),
      (t[32] = M),
      (t[33] = N),
      (t[34] = P))
    : (P = t[34]);
  let F;
  t[35] !== l || t[36] !== P || t[37] !== E || t[38] !== D || t[39] !== k
    ? ((F = (0, ca.jsxs)(qt, {
        spacing: `promo`,
        onSubmit: E,
        children: [D, l, k, P],
      })),
      (t[35] = l),
      (t[36] = P),
      (t[37] = E),
      (t[38] = D),
      (t[39] = k),
      (t[40] = F))
    : (F = t[40]);
  let I;
  t[41] !== c ||
  t[42] !== a ||
  t[43] !== s ||
  t[44] !== h ||
  t[45] !== F ||
  t[46] !== T
    ? ((I = (0, ca.jsx)(Ki, {
        glowImages: a,
        isFirstMonthFree: s,
        onClose: h,
        disclaimer: c,
        offerBanner: T,
        checkoutForm: F,
      })),
      (t[41] = c),
      (t[42] = a),
      (t[43] = s),
      (t[44] = h),
      (t[45] = F),
      (t[46] = T),
      (t[47] = I))
    : (I = t[47]);
  let te;
  return (
    t[48] !== I || t[49] !== C || t[50] !== w
      ? ((te = (0, ca.jsx)(`div`, {
          className: C,
          "data-checkout-theme": w,
          children: I,
        })),
        (t[48] = I),
        (t[49] = C),
        (t[50] = w),
        (t[51] = te))
      : (te = t[51]),
    te
  );
}
var sa, ca;
function la() {
  return (la = e(() => {
    ((sa = A()),
      f(),
      Et(),
      en(),
      gr(),
      Tr(),
      Vr(),
      mi(),
      hi(),
      qi(),
      aa(),
      I(),
      (ca = b()));
  }))();
}
function ua(e, t) {
  return (
    e.entry_point === `students_2026` &&
    (e.checkout_kind == null || e.checkout_kind === `standard`) &&
    e.plan_name === `chatgptplusplan` &&
    t.lineItems.length === 1 &&
    t.lineItems[0]?.recurring?.interval === `month` &&
    t.total.total.minorUnitsAmount === 0 &&
    (t.discountAmounts ?? []).some(
      (e) =>
        e.percentOff === 100 &&
        e.recurring?.type === `repeating` &&
        e.recurring.durationInMonths === 4,
    )
  );
}
var da;
function fa() {
  return (fa = e(() => {
    (f(),
      (da = i({
        pageHeading: {
          id: `chatgpt.checkout.students_2026.page.heading.four_month`,
          defaultMessage: `Claim your free 4 months`,
          description: `Main page heading and accessible fullscreen-dialog title on the secure 2026 verified college student checkout. It invites an eligible student to activate four free monthly ChatGPT Plus billing periods. Short headline with no punctuation.`,
        },
        studentClaimFreeOffer: {
          id: `chatgpt.checkout.students_2026.submit_button.label.four_month`,
          defaultMessage: `Claim free offer`,
          description: `Short secure checkout confirmation button label for a verified college student activating four free monthly ChatGPT Plus billing periods.`,
        },
        plusPlan: {
          id: `chatgpt.checkout.students_2026.summary.plan.heading`,
          defaultMessage: `ChatGPT Plus`,
          description: `Plan heading at the top of the order-summary card on the 2026 verified college student checkout. ChatGPT Plus is the official subscription plan name and must not be translated.`,
        },
        workFeature: {
          id: `chatgpt.checkout.students_2026.summary.features.work`,
          defaultMessage: `Access to ChatGPT Work`,
          description: `First feature in the secure checkout order-summary card for verified college students claiming the 2026 four-month ChatGPT Plus offer on desktop or mobile web. It tells students their subscription includes access to the ChatGPT Work product. Keep the branded product name ChatGPT Work unchanged. Short list item with no placeholders.`,
        },
        courseworkFeature: {
          id: `chatgpt.checkout.students_2026.summary.features.coursework`,
          defaultMessage: `Advanced intelligence for coursework`,
          description: `ChatGPT Plus feature listed on the 2026 verified college student checkout order-summary card. It describes access to more advanced AI capabilities for academic coursework.`,
        },
        imageCreationFeature: {
          id: `chatgpt.checkout.students_2026.summary.features.image_creation`,
          defaultMessage: `Higher quality image creation for projects`,
          description: `ChatGPT Plus feature listed on the 2026 verified college student checkout order-summary card. It describes higher-quality AI-generated images for student projects.`,
        },
        memoryFeature: {
          id: `chatgpt.checkout.students_2026.summary.features.memory`,
          defaultMessage: `Expanded memory and 20 GB of storage`,
          description: `ChatGPT Plus feature listed on the 2026 verified college student checkout order-summary card. It describes expanded ChatGPT memory and twenty gigabytes of storage; GB is the unit abbreviation for gigabytes.`,
        },
        codexFeature: {
          id: `chatgpt.checkout.students_2026.summary.features.codex`,
          defaultMessage: `Codex to help with coding projects`,
          description: `ChatGPT Plus feature listed on the 2026 verified college student checkout order-summary card. It describes access to Codex for programming projects; Codex is an OpenAI product name.`,
        },
      })));
  }))();
}
var pa, ma;
function ha() {
  return (ha = e(() => {
    ((pa = (e) => {
      let t,
        n = new Set(),
        r = (e, r) => {
          let i = typeof e == `function` ? e(t) : e;
          if (!Object.is(i, t)) {
            let e = t;
            ((t =
              (r ?? (typeof i != `object` || !i))
                ? i
                : Object.assign({}, t, i)),
              n.forEach((n) => n(t, e)));
          }
        },
        i = () => t,
        a = {
          setState: r,
          getState: i,
          getInitialState: () => o,
          subscribe: (e) => (n.add(e), () => n.delete(e)),
          destroy: () => {
            n.clear();
          },
        },
        o = (t = e(r, i, a));
      return a;
    }),
      (ma = (e) => (e ? pa(e) : pa)));
  }))();
}
var ga = n((e) => {
    var t = y();
    function n(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var r = typeof Object.is == `function` ? Object.is : n,
      i = t.useState,
      a = t.useEffect,
      o = t.useLayoutEffect,
      s = t.useDebugValue;
    function c(e, t) {
      var n = t(),
        r = i({ inst: { value: n, getSnapshot: t } }),
        c = r[0].inst,
        u = r[1];
      return (
        o(
          function () {
            ((c.value = n), (c.getSnapshot = t), l(c) && u({ inst: c }));
          },
          [e, n, t],
        ),
        a(
          function () {
            return (
              l(c) && u({ inst: c }),
              e(function () {
                l(c) && u({ inst: c });
              })
            );
          },
          [e],
        ),
        s(n),
        n
      );
    }
    function l(e) {
      var t = e.getSnapshot;
      e = e.value;
      try {
        var n = t();
        return !r(e, n);
      } catch {
        return !0;
      }
    }
    function u(e, t) {
      return t();
    }
    var d =
      typeof window > `u` ||
      window.document === void 0 ||
      window.document.createElement === void 0
        ? u
        : c;
    e.useSyncExternalStore =
      t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
  }),
  _a = n((e, t) => {
    t.exports = ga();
  }),
  va = n((e) => {
    var t = y(),
      n = _a();
    function r(e, t) {
      return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
    }
    var i = typeof Object.is == `function` ? Object.is : r,
      a = n.useSyncExternalStore,
      o = t.useRef,
      s = t.useEffect,
      c = t.useMemo,
      l = t.useDebugValue;
    e.useSyncExternalStoreWithSelector = function (e, t, n, r, u) {
      var d = o(null);
      if (d.current === null) {
        var f = { hasValue: !1, value: null };
        d.current = f;
      } else f = d.current;
      d = c(
        function () {
          function e(e) {
            if (!a) {
              if (((a = !0), (o = e), (e = r(e)), u !== void 0 && f.hasValue)) {
                var t = f.value;
                if (u(t, e)) return (s = t);
              }
              return (s = e);
            }
            if (((t = s), i(o, e))) return t;
            var n = r(e);
            return u !== void 0 && u(t, n) ? t : ((o = e), (s = n));
          }
          var a = !1,
            o,
            s,
            c = n === void 0 ? null : n;
          return [
            function () {
              return e(t());
            },
            c === null
              ? void 0
              : function () {
                  return e(c());
                },
          ];
        },
        [t, n, r, u],
      );
      var p = a(e, d[0], d[1]);
      return (
        s(
          function () {
            ((f.hasValue = !0), (f.value = p));
          },
          [p],
        ),
        l(p),
        p
      );
    };
  }),
  ya = n((e, t) => {
    t.exports = va();
  });
function ba(e, t = Ta, n) {
  let r = wa(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    n,
  );
  return (Ca(r), r);
}
var xa, Sa, Ca, wa, Ta, Ea, Da;
function Oa() {
  return (Oa = e(() => {
    (ha(),
      (xa = t(y(), 1)),
      (Sa = t(ya(), 1)),
      ({ useDebugValue: Ca } = xa.default),
      ({ useSyncExternalStoreWithSelector: wa } = Sa.default),
      (Ta = (e) => e),
      (Ea = (e) => {
        let t = typeof e == `function` ? ma(e) : e,
          n = (e, n) => ba(t, e, n);
        return (Object.assign(n, t), n);
      }),
      (Da = (e) => (e ? Ea(e) : Ea)));
  }))();
}
function ka({ checkout: e, isFreeTrial: t, isPremiumBusinessCheckout: n }) {
  let [r, ...i] = e.lineItems,
    a = n && i.length > 0;
  return {
    hasTrialDiscount:
      t ||
      (e.discountAmounts?.some((e) => e.recurring?.type === `repeating`) ?? !1),
    hasBusinessPremiumSeatLineItems: a,
    planLineItem:
      r && a
        ? {
            ...r,
            subtotal: {
              ...r.subtotal,
              minorUnitsAmount: e.total.subtotal.minorUnitsAmount,
            },
          }
        : r,
  };
}
function Aa({
  isWalletCheckout: e,
  geoVariant: t,
  isTrial: n,
  planKind: r,
  isRecurring: i,
  noAutoRenewalAtDiscountEnd: a = !1,
}) {
  return e
    ? Ma(t, {
        default: Q.walletCoveredSubscription,
        euUk: Q.walletCoveredSubscriptionEuUk,
        kr: Q.walletCoveredSubscriptionKr,
      })
    : r === `consumer`
      ? i
        ? n
          ? Ma(t, {
              default: Q.consumerRecurringWithTrial,
              euUk: Q.consumerRecurringWithTrialEuUk,
              kr: Q.consumerRecurringWithTrialKr,
            })
          : Ma(t, {
              default: Q.consumerRecurringWithoutTrial,
              euUk: Q.consumerRecurringWithoutTrialEuUk,
              kr: Q.consumerRecurringWithoutTrialKr,
            })
        : n
          ? a
            ? Ma(t, {
                default: Q.consumerNonRecurringWithTrial,
                euUk: Q.consumerNonRecurringWithTrialNoRenewalEuUk,
                kr: Q.consumerNonRecurringWithTrialNoRenewalKr,
              })
            : Ma(t, {
                default: Q.consumerNonRecurringWithTrial,
                euUk: Q.consumerNonRecurringWithTrialEuUk,
                kr: Q.consumerNonRecurringWithTrialKr,
              })
          : Ma(t, {
              default: Q.consumerNonRecurringWithoutTrial,
              euUk: Q.consumerNonRecurringWithoutTrialEuUk,
              kr: Q.consumerNonRecurringWithoutTrialKr,
            })
      : r === `academic` && !i && n
        ? Ma(t, {
            default: Q.sciSeatBasedNonRecurringWithTrial,
            euUk: Q.sciSeatBasedNonRecurringWithTrialEuUk,
            kr: Q.sciSeatBasedNonRecurringWithTrialKr,
          })
        : i
          ? n
            ? Ma(t, {
                default: Q.businessSeatBasedRecurringWithTrial,
                euUk: Q.businessSeatBasedRecurringWithTrialEuUk,
                kr: Q.businessSeatBasedRecurringWithTrialKr,
              })
            : Ma(t, {
                default: Q.businessSeatBasedRecurringWithoutTrial,
                euUk: Q.businessSeatBasedRecurringWithoutTrialEuUk,
                kr: Q.businessSeatBasedRecurringWithoutTrialKr,
              })
          : n
            ? Ma(t, {
                default: Q.businessSeatBasedNonRecurringWithTrial,
                euUk: Q.businessSeatBasedNonRecurringWithTrialEuUk,
                kr: Q.businessSeatBasedNonRecurringWithTrialKr,
              })
            : Ma(t, {
                default: Q.businessSeatBasedNonRecurringWithoutTrial,
                euUk: Q.businessSeatBasedNonRecurringWithoutTrialEuUk,
                kr: Q.businessSeatBasedNonRecurringWithoutTrialKr,
              });
}
function ja({
  checkout: e,
  lineItem: t,
  immediateDiscountSettings: n,
  walletBalanceEnabled: r,
  isTrial: i,
  trialDurationInDays: a = 0,
  renewalPreview: o,
  shouldUseRenewalPreviewTotalAsPrice: s = !1,
  postTrialAmountMinorUnits: c,
}) {
  let l = Math.max(
      -1,
      ...(e.discountAmounts ?? []).map((e) =>
        e.recurring?.type === `repeating`
          ? (e.recurring.durationInMonths ?? 0)
          : 0,
      ),
    ),
    u = a > 0 && a % 30 == 0 ? a / 30 : 0,
    d = l > 0 ? l : u || l,
    f =
      r &&
      !s &&
      !i &&
      n?.no_auto_renewal_at_discount_end !== !0 &&
      t.recurring?.interval
        ? (ne(e.total) ?? 0)
        : 0;
  return {
    trialLengthMonths: d,
    priceMinorUnits: s
      ? (o?.total.total.minorUnitsAmount ?? e.total.total.minorUnitsAmount)
      : e.total.total.minorUnitsAmount - f,
    priceCurrency: s ? (o?.currency ?? e.currency) : e.currency,
    postTrialPriceMinorUnits: o?.total.total.minorUnitsAmount ?? c,
    postTrialPriceCurrency: o?.currency ?? e.currency,
  };
}
function Ma(e, t) {
  switch (e) {
    case `euUk`:
      return t.euUk;
    case `kr`:
      return t.kr;
    default:
      return t.default;
  }
}
var Q, Na;
function Pa() {
  return (Pa = e(() => {
    (z(),
      (Q = F({
        walletCoveredSubscription: {
          id: `CheckoutDisclaimer.walletCoveredSubscription`,
          defaultMessage: `Renews {billingIntervalAdverb} until canceled, or until available balance runs out if no payment method is added. <cancelAnytimeLink>Cancel anytime in Settings</cancelAnytimeLink>. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>. If you add a payment method, you agree to our <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink> and authorize OpenAI to store and charge it for amounts not covered by your wallet balance.`,
          description: `Legal caption below Subscribe in personal ChatGPT checkout fully funded by a gift-card wallet balance, with an optional backup payment method. Explain renewal and cancellation and limit payment-method authorization to uncovered subscription amounts. This does not opt into saving a method for unrelated purchases. The billingIntervalAdverb is the localized cadence, such as monthly or annually. The three tagged phrases are links to cancellation instructions, Terms of Use, and Service Credit Terms. Multiline text; no placeholders are empty.`,
        },
        walletCoveredSubscriptionEuUk: {
          id: `CheckoutDisclaimer.walletCoveredSubscriptionEuUk`,
          defaultMessage: `Renews {billingIntervalAdverb} until canceled, or until available balance runs out if no payment method is added. {price}/{billingIntervalNoun} (incl. tax) will be charged. <cancelAnytimeLink>Cancel anytime in Settings</cancelAnytimeLink>. By selecting "Subscribe and pay", you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>. If you add a payment method, you agree to our <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink> and authorize OpenAI to store and charge it for amounts not covered by your wallet balance.`,
          description: `Legal caption below Subscribe and pay in EU/UK personal ChatGPT checkout fully funded by redeemed gift-card wallet funds, with an optional backup method. Preserve the tax-inclusive recurring price and privacy notice while limiting backup authorization to uncovered subscription amounts, not unrelated purchases. The price is a formatted amount; billingIntervalNoun and billingIntervalAdverb are localized cadence words such as month and monthly. Tagged phrases link to cancellation instructions, Terms of Use, Privacy Policy, and Service Credit Terms. Multiline text; no placeholders are empty.`,
        },
        walletCoveredSubscriptionKr: {
          id: `CheckoutDisclaimer.walletCoveredSubscriptionKr`,
          defaultMessage: `Renews {billingIntervalAdverb} until canceled, or until available balance runs out if no payment method is added. {price}/{billingIntervalNoun} will be charged. <cancelAnytimeLink>Cancel anytime in Settings</cancelAnytimeLink>. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>. If you add a payment method, you agree to our <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink> and authorize OpenAI to store and charge it for amounts not covered by your wallet balance. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Legal caption in South Korean personal ChatGPT checkout fully funded by redeemed gift-card wallet funds, with an optional backup method. Preserve recurring price, privacy, and refund disclosures while limiting backup authorization to uncovered subscription amounts, not unrelated purchases. The price is a formatted amount; billingIntervalNoun and billingIntervalAdverb are localized cadence words such as month and monthly. Tagged phrases link to cancellation instructions, Terms of Use, Privacy Policy, Service Credit Terms, and refund policy. Multiline text; no placeholders are empty.`,
        },
        consumerNonRecurringWithoutTrial: {
          id: `CheckoutDisclaimer.consumerNonRecurringWithoutTrial`,
          defaultMessage: `{price} will be charged. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Consumer non-recurring non-trial disclaimer for global/default checkout with Terms of Use, Service Credit Terms, and Privacy Policy links.`,
        },
        consumerNonRecurringWithoutTrialEuUk: {
          id: `CheckoutDisclaimer.consumerNonRecurringWithoutTrialEuUk`,
          defaultMessage: `{price} (incl. tax) will be charged. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By selecting "Subscribe and pay", you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Consumer non-recurring non-trial disclaimer for EU/UK checkout with Terms of Use, Service Credit Terms, and Privacy Policy links and "Subscribe and pay" CTA language.`,
        },
        consumerNonRecurringWithoutTrialKr: {
          id: `CheckoutDisclaimer.consumerNonRecurringWithoutTrialKr`,
          defaultMessage: `{price} will be charged. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink>. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Consumer non-recurring non-trial disclaimer for Korea with Terms of Use, Service Credit Terms, Privacy Policy, and refund policy links.`,
        },
        consumerNonRecurringWithTrial: {
          id: `CheckoutDisclaimer.consumerNonRecurringWithTrial`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}. Your subscription will not automatically renew. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Consumer non-recurring trial disclaimer for global/default checkout with Terms of Use, Service Credit Terms, and Privacy Policy links.`,
        },
        consumerNonRecurringWithTrialEuUk: {
          id: `CheckoutDisclaimer.consumerNonRecurringWithTrialEuUk`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice} (incl. tax) will be charged. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings before your trial ends to avoid charges. By selecting "Subscribe and pay", you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Consumer non-recurring trial disclaimer for EU/UK checkout with Terms of Use, Promo Terms, Service Credit Terms, and Privacy Policy links and "Subscribe and pay" CTA language.`,
        },
        consumerNonRecurringWithTrialKr: {
          id: `CheckoutDisclaimer.consumerNonRecurringWithTrialKr`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice} will be charged. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> before the trial ends to avoid charges. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Consumer non-recurring trial disclaimer for Korea with Terms of Use, Promo Terms, Service Credit Terms, Privacy Policy, and refund policy links.`,
        },
        consumerNonRecurringWithTrialNoRenewalEuUk: {
          id: `CheckoutDisclaimer.consumerNonRecurringWithTrialNoRenewalEuUk`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}. Your subscription will end automatically after the offer; no further subscription payment will be charged unless you choose to subscribe again. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By selecting "Subscribe and pay", you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method for any amount due today.`,
          description: `Consumer EU/UK checkout disclaimer for a time-limited offer with no paid renewal. Preserve the Terms of Use, Promo Terms, Service Credit Terms, and Privacy Policy links without promising a future charge.`,
        },
        consumerNonRecurringWithTrialNoRenewalKr: {
          id: `CheckoutDisclaimer.consumerNonRecurringWithTrialNoRenewalKr`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}. Your subscription will end automatically after the offer; no further subscription payment will be charged unless you choose to subscribe again. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink>. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method for any amount due today. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Consumer Korean checkout disclaimer for a time-limited offer with no paid renewal. Preserve the Terms of Use, Promo Terms, Service Credit Terms, Privacy Policy, and refund links without promising a future charge.`,
        },
        consumerRecurringWithoutTrial: {
          id: `CheckoutDisclaimer.consumerRecurringWithoutTrial`,
          defaultMessage: `Renews {billingIntervalAdverb} until canceled. {price}/{billingIntervalNoun} will be charged. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Consumer recurring non-trial disclaimer for global/default checkout with Terms of Use, Service Credit Terms, and Privacy Policy links.`,
        },
        consumerRecurringWithoutTrialEuUk: {
          id: `CheckoutDisclaimer.consumerRecurringWithoutTrialEuUk`,
          defaultMessage: `Renews {billingIntervalAdverb} until cancelled. {price}/{billingIntervalNoun} (incl. tax) will be charged. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By selecting "Subscribe and pay", you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Consumer recurring non-trial disclaimer for EU/UK checkout with Terms of Use, Service Credit Terms, and Privacy Policy links and "Subscribe and pay" CTA language.`,
        },
        consumerRecurringWithoutTrialKr: {
          id: `CheckoutDisclaimer.consumerRecurringWithoutTrialKr`,
          defaultMessage: `Renews {billingIntervalAdverb} until cancelled. {price}/{billingIntervalNoun} will be charged. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink>. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink> and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Consumer recurring non-trial disclaimer for Korea with Terms of Use, Service Credit Terms, Privacy Policy, and refund policy links.`,
        },
        consumerRecurringWithTrial: {
          id: `CheckoutDisclaimer.consumerRecurringWithTrial`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice}/{billingIntervalNoun}. Renews {billingIntervalAdverb} until cancelled. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings before your trial ends to avoid charges. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Consumer recurring trial disclaimer for global/default checkout with Terms of Use, Promo Terms, Service Credit Terms, and Privacy Policy links.`,
        },
        consumerRecurringWithTrialEuUk: {
          id: `CheckoutDisclaimer.consumerRecurringWithTrialEuUk`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then paid subscription starts {postTrialPrice}/{billingIntervalNoun} (incl. tax). Renews {billingIntervalAdverb} until cancelled. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings before your trial ends to avoid charges. By selecting "Subscribe and pay", you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Consumer recurring trial disclaimer for EU/UK checkout with Terms of Use, Promo Terms, Service Credit Terms, and Privacy Policy links and "Subscribe and pay" CTA language.`,
        },
        consumerRecurringWithTrialKr: {
          id: `CheckoutDisclaimer.consumerRecurringWithTrialKr`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice}/{billingIntervalNoun}. Renews {billingIntervalAdverb} until cancelled. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> before the trial ends to avoid charges. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Consumer recurring trial disclaimer for Korea with Terms of Use, Promo Terms, Service Credit Terms, Privacy Policy, and refund policy links.`,
        },
        businessSeatBasedNonRecurringWithoutTrial: {
          id: `CheckoutDisclaimer.businessSeatBasedNonRecurringWithoutTrial`,
          defaultMessage: `You'll be charged {price} based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink> and authorize us to store and charge your payment method.`,
          description: `Business seat-based non-recurring non-trial disclaimer for global/default checkout with a Business Terms link.`,
        },
        businessSeatBasedNonRecurringWithoutTrialEuUk: {
          id: `CheckoutDisclaimer.businessSeatBasedNonRecurringWithoutTrialEuUk`,
          defaultMessage: `You'll be charged {price} (incl. tax) based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By selecting "Subscribe and pay", you agree to the <businessTermsLink>Business Terms</businessTermsLink> and authorize us to store and charge your payment method.`,
          description: `Business seat-based non-recurring non-trial disclaimer for EU/UK checkout with a Business Terms link and "Subscribe and pay" CTA language.`,
        },
        businessSeatBasedNonRecurringWithoutTrialKr: {
          id: `CheckoutDisclaimer.businessSeatBasedNonRecurringWithoutTrialKr`,
          defaultMessage: `You'll be charged {price} based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink>. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink> and authorize us to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Business seat-based non-recurring non-trial disclaimer for Korea with Business Terms and refund policy links.`,
        },
        businessSeatBasedNonRecurringWithTrial: {
          id: `CheckoutDisclaimer.businessSeatBasedNonRecurringWithTrial`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice} will be charged based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings before your trial ends to avoid charges. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method.`,
          description: `Business seat-based non-recurring trial disclaimer for global/default checkout with Business Terms and Promo Terms links.`,
        },
        businessSeatBasedNonRecurringWithTrialEuUk: {
          id: `CheckoutDisclaimer.businessSeatBasedNonRecurringWithTrialEuUk`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice} (incl. tax) will be charged based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings before your trial ends to avoid charges. By selecting "Subscribe and pay", you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method.`,
          description: `Business seat-based non-recurring trial disclaimer for EU/UK checkout with Business Terms and Promo Terms links and "Subscribe and pay" CTA language.`,
        },
        businessSeatBasedNonRecurringWithTrialKr: {
          id: `CheckoutDisclaimer.businessSeatBasedNonRecurringWithTrialKr`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice} will be charged based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> before the trial ends to avoid charges. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Business seat-based non-recurring trial disclaimer for Korea with Business Terms, Promo Terms, and refund policy links.`,
        },
        sciSeatBasedNonRecurringWithTrial: {
          id: `CheckoutDisclaimer.sciSeatBasedNonRecurringWithTrial`,
          defaultMessage: `{trialLengthMonths, plural, one {{price} for # month. Your plan will not renew automatically. After # month, {postTrialPrice} will be charged based on active seats only if you choose to renew.} other {{price} for # months. Your plan will not renew automatically. After # months, {postTrialPrice} will be charged based on active seats only if you choose to renew.}} <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method.`,
          description: `Legal disclaimer below the subscribe button in the global or default Academic Researcher checkout for a non-auto-renewing, seat-based promotional trial. Placeholder {price} is the trial price, {trialLengthMonths} is the number of discounted months and uses one ICU plural rule for both trial-duration references, and {postTrialPrice} is the active-seat price charged only if the customer chooses to renew after the trial. Tagged placeholders link to cancellation settings, Business Terms, and Promo Terms.`,
        },
        sciSeatBasedNonRecurringWithTrialEuUk: {
          id: `CheckoutDisclaimer.sciSeatBasedNonRecurringWithTrialEuUk`,
          defaultMessage: `{trialLengthMonths, plural, one {{price} for # month. Your plan will not renew automatically. After # month, {postTrialPrice} (incl. tax) will be charged based on active seats only if you choose to renew.} other {{price} for # months. Your plan will not renew automatically. After # months, {postTrialPrice} (incl. tax) will be charged based on active seats only if you choose to renew.}} <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By selecting "Subscribe and pay", you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method.`,
          description: `Legal disclaimer below the "Subscribe and pay" button in the European Union or United Kingdom Academic Researcher checkout for a non-auto-renewing, seat-based promotional trial. Placeholder {price} is the trial price, {trialLengthMonths} is the number of discounted months and uses one ICU plural rule for both trial-duration references, and {postTrialPrice} is the tax-inclusive active-seat price charged only if the customer chooses to renew after the trial. Tagged placeholders link to cancellation settings, Business Terms, and Promo Terms.`,
        },
        sciSeatBasedNonRecurringWithTrialKr: {
          id: `CheckoutDisclaimer.sciSeatBasedNonRecurringWithTrialKr`,
          defaultMessage: `{trialLengthMonths, plural, one {{price} for # month. Your plan will not renew automatically. After # month, {postTrialPrice} will be charged based on active seats only if you choose to renew.} other {{price} for # months. Your plan will not renew automatically. After # months, {postTrialPrice} will be charged based on active seats only if you choose to renew.}} <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink>. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Legal disclaimer below the subscribe button in the South Korea Academic Researcher checkout for a non-auto-renewing, seat-based promotional trial. Placeholder {price} is the trial price, {trialLengthMonths} is the number of discounted months and uses one ICU plural rule for both trial-duration references, and {postTrialPrice} is the active-seat price charged only if the customer chooses to renew after the trial. Tagged placeholders link to cancellation settings, Business Terms, Promo Terms, and the refund policy.`,
        },
        businessSeatBasedRecurringWithoutTrial: {
          id: `CheckoutDisclaimer.businessSeatBasedRecurringWithoutTrial`,
          defaultMessage: `Renews {billingIntervalAdverb} until cancelled. You'll be charged {price} based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink> and authorize us to store and charge your payment method.`,
          description: `Business seat-based recurring non-trial disclaimer for global/default checkout with a Business Terms link.`,
        },
        businessSeatBasedRecurringWithoutTrialEuUk: {
          id: `CheckoutDisclaimer.businessSeatBasedRecurringWithoutTrialEuUk`,
          defaultMessage: `Starts now and renews {billingIntervalAdverb} until cancelled. You'll be charged {price} (incl. tax) based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings. By selecting "Subscribe and pay", you agree to the <businessTermsLink>Business Terms</businessTermsLink> and authorize us to store and charge your payment method.`,
          description: `Business seat-based recurring non-trial disclaimer for EU/UK checkout with a Business Terms link and "Subscribe and pay" CTA language.`,
        },
        businessSeatBasedRecurringWithoutTrialKr: {
          id: `CheckoutDisclaimer.businessSeatBasedRecurringWithoutTrialKr`,
          defaultMessage: `Renews {billingIntervalAdverb} until cancelled. You'll be charged {price} based on active seats. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink>. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink> and authorize us to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Business seat-based recurring non-trial disclaimer for Korea with Business Terms and refund policy links.`,
        },
        businessSeatBasedRecurringWithTrial: {
          id: `CheckoutDisclaimer.businessSeatBasedRecurringWithTrial`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice} billed {billingIntervalAdverb} based on active seats. Renews until cancelled. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings before your trial ends to avoid charges. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method.`,
          description: `Business trial disclaimer for global/default checkout with Business Terms and Promo Terms links.`,
        },
        businessSeatBasedRecurringWithTrialEuUk: {
          id: `CheckoutDisclaimer.businessSeatBasedRecurringWithTrialEuUk`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice} (incl. tax) billed {billingIntervalAdverb} based on active seats. Renews until cancelled. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> in Settings before your trial ends to avoid charges. By selecting "Subscribe and pay", you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method.`,
          description: `Business trial disclaimer for EU/UK checkout with Business Terms and Promo Terms links and "Subscribe and pay" CTA language.`,
        },
        businessSeatBasedRecurringWithTrialKr: {
          id: `CheckoutDisclaimer.businessSeatBasedRecurringWithTrialKr`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then {postTrialPrice} billed {billingIntervalAdverb} based on active seats. Renews until cancelled. <cancelAnytimeLink>Cancel anytime</cancelAnytimeLink> before the trial ends to avoid charges. By subscribing, you agree to the <businessTermsLink>Business Terms</businessTermsLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and authorize us to store and charge your payment method. <refundPolicyLink>Learn about refunds</refundPolicyLink>.`,
          description: `Business trial disclaimer for Korea with Business Terms, Promo Terms, and refund policy links.`,
        },
      })),
      (Na = F({
        krRefundRequestSentence: {
          id: `CheckoutDisclaimer.krRefundRequestSentence`,
          defaultMessage: `You may request a refund under the refund policy.`,
          description: `Standalone sentence appended after the legal disclaimer below the subscribe button for South Korea consumer, Business, and Academic Researcher checkout variants. It tells customers that they may request a refund under the refund policy. This is a concise full sentence with no links, placeholders, or formatting.`,
        },
        standaloneCreditDisclaimer: {
          id: `CheckoutDisclaimer.standaloneCreditDisclaimer`,
          defaultMessage: `By purchasing, you agree to the <termsOfUseLink>Terms of Use</termsOfUseLink> and authorize OpenAI to store and charge your payment method.`,
          description: `Disclaimer shown below the purchase button in standalone credit checkout.`,
        },
        standaloneCreditSavedCardDisclaimer: {
          id: `chatgpt.checkout.saved_payment.reuse.credit_disclaimer.checked_with_settings`,
          defaultMessage: `By purchasing, you agree to the <termsOfUseLink>Terms of Use</termsOfUseLink> and authorize OpenAI to save this card for future purchases and charge it for this purchase. You can add, edit, or delete payment methods in Settings.`,
          description: `Temporary placeholder footer below the purchase button in page standalone credit checkout when the OpenAI save-card checkbox is checked for a new card and auto-reload is off. Saving for future purchase redisplay is separate from charging today's purchase. This multi-sentence footer also explains that customers can add, edit, or delete payment methods in the app Settings; termsOfUseLink wraps the link to applicable terms. Replace with Jeffrey and Legal's approved localized text before launch.`,
        },
        standaloneCreditUnsavedCardDisclaimer: {
          id: `chatgpt.checkout.saved_payment.reuse.credit_disclaimer.unchecked`,
          defaultMessage: `By purchasing, you agree to the <termsOfUseLink>Terms of Use</termsOfUseLink> and authorize OpenAI to charge this card for this purchase. It won't be saved for future purchases.`,
          description: `Temporary placeholder footer below the purchase button in page standalone credit checkout when the OpenAI save-card checkbox is unchecked for a new card. Do not imply that unchecked gives consent to save for future purchase redisplay. Replace with Jeffrey and Legal's approved localized text before launch.`,
        },
        standaloneCreditSavedCardAutoReloadDisclaimer: {
          id: `chatgpt.checkout.saved_payment.reuse.credit_disclaimer.auto_reload_with_settings`,
          defaultMessage: `By purchasing, you agree to the <termsOfUseLink>Terms of Use</termsOfUseLink> and authorize OpenAI to save this card for future purchases. With auto-reload on, you also authorize automatic future charges as described in the separate auto-reload consent above. You can add, edit, or delete payment methods in Settings.`,
          description: `Temporary placeholder footer below the purchase button in page standalone credit checkout when saving a new card and opting into auto-reload. Saving for future purchases and recurring auto-reload are separate customer choices. This multi-sentence footer also explains that customers can add, edit, or delete payment methods in the app Settings; termsOfUseLink wraps the link to applicable terms. Replace with Jeffrey and Legal's approved localized text before launch.`,
        },
        standaloneCreditLinkDisclaimer: {
          id: `chatgpt.checkout.saved_payment.reuse.credit_disclaimer.link`,
          defaultMessage: `By purchasing, you agree to the <termsOfUseLink>Terms of Use</termsOfUseLink> and authorize OpenAI to charge this payment method for this purchase. Saving or signing up with Link follows Link's separate consent.`,
          description: `Temporary placeholder footer below the purchase button in page standalone credit checkout when the saved-payment experiment customer selects Stripe Link. The OpenAI save-card checkbox does not control Link's separate signup and payment-method consent; this sentence authorizes only today's charge. Replace with Jeffrey and Legal's approved localized text before launch.`,
        },
        standaloneCreditExpressWalletDisclaimer: {
          id: `chatgpt.checkout.saved_payment.reuse.credit_disclaimer.express_wallet`,
          defaultMessage: `By purchasing, you agree to the <termsOfUseLink>Terms of Use</termsOfUseLink> and authorize OpenAI to charge the payment method selected in your wallet for this purchase.`,
          description: `Temporary placeholder footer on standalone credit checkout while a saved-payment experiment customer uses an express wallet such as Apple Pay or Google Pay. This payment does not use the OpenAI save-card checkbox and does not opt into future purchase redisplay. The termsOfUseLink tag links to the applicable terms. Replace with Jeffrey and Legal's approved localized text before launch.`,
        },
        codexPaygLegalLanguageDisclaimer: {
          id: `CheckoutDisclaimer.codexPaygLegalLanguageDisclaimer`,
          defaultMessage: `Cancel anytime in Settings. By purchasing, you agree to the <businessTermsLink>Business Terms</businessTermsLink> and <serviceCreditTermsLink>Service credit terms</serviceCreditTermsLink> and authorize us to store and charge your payment method.`,
          description: `Disclaimer shown for the Codex usage-based based plan checkout flow.`,
        },
        paypalPromoDisclaimer: {
          id: `chatgpt.checkout.paypal_promo.disclaimer.body.v4`,
          defaultMessage: `Renews {billingIntervalAdverb} until cancelled. {price}/{billingIntervalNoun} will be charged. Cashback eligibility and payout are determined by PayPal. You must pay with PayPal at checkout. <cancelAnytimeLink>Cancel anytime in Settings</cancelAnytimeLink>. By subscribing, you agree to the <termsOfUseLink>Terms of Use</termsOfUseLink> and authorize OpenAI to store and charge your payment method.`,
          description: `Legal caption below the Subscribe with PayPal button in the PayPal Germany ChatGPT Plus cashback checkout when no first-month-free promotion is active. Placeholder {price} is the locale-formatted recurring price including tax; {billingIntervalAdverb} and {billingIntervalNoun} describe the renewal cadence (for example, monthly and month). The tagged placeholders create the cancellation and Terms of Use links. Cashback is determined and paid by PayPal, and the user must pay with PayPal at checkout; activating an offer in the PayPal app is not required.`,
        },
        paypalPromoTrialDisclaimer: {
          id: `chatgpt.checkout.paypal_promo.disclaimer.trial_body`,
          defaultMessage: `{price} for {trialLengthMonths, plural, one {# month} other {# months}}, then paid subscription starts {postTrialPrice}/{billingIntervalNoun} (incl. tax). Renews {billingIntervalAdverb} until cancelled. Cashback eligibility and payout are determined by PayPal. You must activate the offer in the PayPal app before subscribing and pay with PayPal at checkout. <cancelAnytimeLink>Cancel anytime in Settings</cancelAnytimeLink> before your trial ends to avoid charges. By subscribing, you agree to our <termsOfUseLink>Terms of Use</termsOfUseLink>, <promoTermsLink>Promo Terms</promoTermsLink>, and <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>, have read our <privacyPolicyLink>Privacy Policy</privacyPolicyLink>, and authorize OpenAI to store and charge your payment method.`,
          description: `Legal caption below the Subscribe with PayPal button on the PayPal Germany ChatGPT Plus cashback checkout when an OpenAI promotion or trial is also applied. Placeholder {price} is the locale-formatted discounted amount due for the trial, {trialLengthMonths} is the number of discounted billing months, {postTrialPrice} is the locale-formatted recurring amount including tax after the trial, and {billingIntervalNoun}/{billingIntervalAdverb} describe the renewal cadence. The tagged placeholders create the cancellation, Terms of Use, Promo Terms, Service Credit Terms, and Privacy Policy links. Cashback is determined and paid by PayPal, and the customer must activate the PayPal offer before subscribing and pay with PayPal. Figma German reference: {price} für {trialLengthMonths, plural, one {# Monat} other {# Monate}}, danach beginnt das kostenpflichtige Abo zu einem Preis von {postTrialPrice}/{billingIntervalNoun} (inkl. Steuern). Verlängert sich {billingIntervalAdverb}, bis du kündigst. Cashback-Berechtigung und Auszahlung werden von PayPal bestimmt. Du musst das Angebot in der PayPal-App aktivieren, bevor du ein Abo abschließt, und beim Checkout mit PayPal bezahlen. <cancelAnytimeLink>Jederzeit in den Einstellungen kündbar</cancelAnytimeLink>, bevor dein Probezeitraum endet, um Gebühren zu vermeiden. Mit dem Abschluss des Abos stimmst du den <termsOfUseLink>Nutzungsbedingungen</termsOfUseLink>, <promoTermsLink>Aktionsbedingungen</promoTermsLink> und <serviceCreditTermsLink>Bedingungen für Service-Credits</serviceCreditTermsLink> zu, bestätigst, dass du unsere <privacyPolicyLink>Datenschutzrichtlinie</privacyPolicyLink> gelesen hast, und autorisierst OpenAI, deine Zahlungsmethode zu speichern und zu belasten.`,
        },
      })));
  }))();
}
var Fa;
function Ia() {
  return (Ia = e(() => {
    (Oa(),
      (Fa = Da((e) => ({
        abortController: null,
        setAbortController: (t) => e({ abortController: t }),
        codexAutoTopUpEnabled: null,
        setCodexAutoTopUpEnabled: (t) => e({ codexAutoTopUpEnabled: t }),
        codexAutoTopUpMonthlyLimit: null,
        codexAutoTopUpMonthlyLimitValid: null,
        codexAutoTopUpConfigurationUnavailable: !1,
        codexAutoTopUpEnrollInDiscount: null,
        codexCreditPurchaseQuantityValid: null,
        setCodexCreditPurchaseQuantityValid: (t) =>
          e({ codexCreditPurchaseQuantityValid: t }),
        annualTrialPreviewPending: !1,
        setAnnualTrialPreviewPending: (t) =>
          e({ annualTrialPreviewPending: t }),
        annualTrialSummarySnapshot: null,
        setAnnualTrialSummarySnapshot: (t) =>
          e({ annualTrialSummarySnapshot: t }),
        annualTrialRenewalPreviewOverride: null,
        setAnnualTrialRenewalPreviewOverride: (t) =>
          e({ annualTrialRenewalPreviewOverride: t }),
        isRunningServerUpdate: !1,
        isPlanSelectionPending: !1,
        setIsRunningServerUpdate: (t) => e({ isRunningServerUpdate: t }),
        setIsPlanSelectionPending: (t) => e({ isPlanSelectionPending: t }),
        dataResidencyRenewalPortalContainer: null,
        setDataResidencyRenewalPortalContainer: (t) =>
          e({ dataResidencyRenewalPortalContainer: t }),
        subscribeButtonContainer: null,
        setSubscribeButtonContainer: (t) => e({ subscribeButtonContainer: t }),
        celebrationBannerText: null,
        setCelebrationBannerText: (t) => e({ celebrationBannerText: t }),
        checkoutSessionUpdateError: null,
        setCheckoutSessionUpdateError: (t) =>
          e({ checkoutSessionUpdateError: t }),
      }))));
  }))();
}
function La(e, t) {
  switch (e) {
    case `month`:
      return t.formatMessage({
        id: `StripeCheckoutBillingInterval.monthly`,
        defaultMessage: `monthly`,
        description: `Billing interval label for monthly`,
      });
    case `year`:
      return t.formatMessage({
        id: `StripeCheckoutBillingInterval.annually`,
        defaultMessage: `annually`,
        description: `Billing interval label for annually`,
      });
    case `week`:
      return t.formatMessage({
        id: `StripeCheckoutBillingInterval.weekly`,
        defaultMessage: `weekly`,
        description: `Billing interval label for weekly`,
      });
    case `day`:
      return t.formatMessage({
        id: `StripeCheckoutBillingInterval.daily`,
        defaultMessage: `daily`,
        description: `Billing interval label for daily`,
      });
    default:
      throw Error(`Unknown StripeCheckoutBillingInterval: ${e}`);
  }
}
function Ra(e, t) {
  switch (e) {
    case `month`:
      return t.formatMessage({
        id: `StripeCheckoutBillingInterval.month`,
        defaultMessage: `month`,
        description: `Billing interval noun for month`,
      });
    case `year`:
      return t.formatMessage({
        id: `StripeCheckoutBillingInterval.year`,
        defaultMessage: `year`,
        description: `Billing interval noun for year`,
      });
    case `week`:
      return t.formatMessage({
        id: `StripeCheckoutBillingInterval.week`,
        defaultMessage: `week`,
        description: `Billing interval noun for week`,
      });
    case `day`:
      return t.formatMessage({
        id: `StripeCheckoutBillingInterval.day`,
        defaultMessage: `day`,
        description: `Billing interval noun for day`,
      });
    default:
      throw Error(`Unknown StripeCheckoutBillingInterval: ${e}`);
  }
}
function za(e) {
  let t = (0, Ba.c)(9),
    { autoReloadEnabled: n, Link: r, onLinkClick: i, children: a } = e,
    o;
  t[0] !== r || t[1] !== i
    ? ((o = {
        serviceCreditTermsLink: (e) =>
          (0, Va.jsx)(r, {
            className: `underline decoration-dotted underline-offset-2`,
            href: `https://openai.com/policies/service-credit-terms/`,
            onClick:
              i == null
                ? void 0
                : () => i(`https://openai.com/policies/service-credit-terms/`),
            children: e,
          }),
      }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    c;
  t[3] !== n || t[4] !== s
    ? ((c = n
        ? (0, Va.jsx)(u, {
            id: `StandaloneCreditCheckoutModal.autoReloadDisclaimer`,
            defaultMessage: `By paying, you agree to the <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink> and authorize OpenAI to save and automatically charge this payment method for auto-reload.`,
            description: `Centered legal sentence below the payment button in the in-place personal Codex credit purchase modal after the purchaser turns on auto-reload. It states that paying accepts the Service Credit Terms and authorizes OpenAI to save and automatically charge the selected payment method for future auto-reloads. The serviceCreditTermsLink tag links the exact words 'Service Credit Terms' to the policy in a new browser tab. Compact footer copy with no other placeholders.`,
            values: s,
          })
        : (0, Va.jsx)(u, {
            id: `StandaloneCreditCheckoutModal.disclaimer`,
            defaultMessage: `By paying, you agree to the <serviceCreditTermsLink>Service Credit Terms</serviceCreditTermsLink>.`,
            description: `Centered legal sentence below the payment button in the in-place personal Codex credit purchase modal when auto-reload is off or unavailable. It tells the purchaser that paying accepts the Service Credit Terms. The serviceCreditTermsLink tag links the exact words 'Service Credit Terms' to the policy in a new browser tab. Compact footer copy with no other placeholders.`,
            values: s,
          })),
      (t[3] = n),
      (t[4] = s),
      (t[5] = c))
    : (c = t[5]);
  let l;
  return (
    t[6] !== a || t[7] !== c
      ? ((l = (0, Va.jsxs)(`div`, {
          className: `text-center text-xs leading-4 text-token-text-tertiary`,
          children: [c, a],
        })),
        (t[6] = a),
        (t[7] = c),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
var Ba, Va;
function Ha() {
  return (Ha = e(() => {
    ((Ba = A()), f(), (Va = b()));
  }))();
}
function Ua(e) {
  let t = (0, Wa.c)(6),
    { isTrial: n, values: r, className: i } = e,
    a = `text-xs leading-4 font-normal text-[var(--checkout-text-tertiary,var(--text-tertiary))] ${i ?? ``}`,
    o = n ? Na.paypalPromoTrialDisclaimer : Na.paypalPromoDisclaimer,
    s;
  t[0] !== o || t[1] !== r
    ? ((s = (0, Ga.jsx)(u, { ...o, values: r })),
      (t[0] = o),
      (t[1] = r),
      (t[2] = s))
    : (s = t[2]);
  let c;
  return (
    t[3] !== a || t[4] !== s
      ? ((c = (0, Ga.jsx)(`div`, { className: a, children: s })),
        (t[3] = a),
        (t[4] = s),
        (t[5] = c))
      : (c = t[5]),
    c
  );
}
var Wa, Ga;
function Ka() {
  return (Ka = e(() => {
    ((Wa = A()), f(), Pa(), (Ga = b()));
  }))();
}
function qa(e) {
  let t = (0, Ya.c)(52),
    {
      checkout: n,
      session: r,
      Link: i,
      trialDetails: a,
      showPremiumSeats: o,
      walletPaymentOptional: s,
      disableHorizontalPadding: c,
      paypalPromoPricing: l,
      presentation: d,
      savedPaymentConsentMode: f,
      autoReloadEnabled: p,
    } = e,
    m = o !== void 0 && o,
    g = s !== void 0 && s,
    _ = c !== void 0 && c,
    v = d === void 0 ? `page` : d,
    y = f === void 0 ? `none` : f,
    b = ba(Fa, Ja),
    x =
      p ??
      (r.checkout_kind === L.StandaloneCredit
        ? (b ?? r.credit_purchase_auto_top_up?.enabled)
        : r.checkout_kind !== L.RateLimitReset &&
          r.credit_purchase_auto_top_up?.enabled) ??
      !1,
    S = Na.standaloneCreditDisclaimer;
  bb0: switch (y) {
    case `new_card_saved`:
      S = x
        ? Na.standaloneCreditSavedCardAutoReloadDisclaimer
        : Na.standaloneCreditSavedCardDisclaimer;
      break bb0;
    case `new_card_unsaved`:
      S = Na.standaloneCreditUnsavedCardDisclaimer;
      break bb0;
    case `link`:
      S = Na.standaloneCreditLinkDisclaimer;
      break bb0;
    case `express_wallet`:
      S = Na.standaloneCreditExpressWalletDisclaimer;
  }
  let C = h(),
    w,
    T,
    E,
    D,
    O,
    k,
    A;
  if (
    t[0] !== i ||
    t[1] !== n ||
    t[2] !== S ||
    t[3] !== _ ||
    t[4] !== x ||
    t[5] !== C ||
    t[6] !== l ||
    t[7] !== v ||
    t[8] !== y ||
    t[9] !== r ||
    t[10] !== m ||
    t[11] !== a.isFreeTrial ||
    t[12] !== a.trialDurationInDays ||
    t[13] !== g
  ) {
    k = Symbol.for(`react.early_return_sentinel`);
    bb1: {
      let { planLineItem: e, hasTrialDiscount: o } = ka({
        checkout: n,
        isFreeTrial: a.isFreeTrial,
        isPremiumBusinessCheckout: m && r.plan_name === `chatgptteamplan`,
      });
      if (e == null) {
        k = null;
        break bb1;
      }
      let s;
      (t[21] !== n.billingAddress?.address.country ||
      t[22] !== C.locale ||
      t[23] !== r.billing_details?.country
        ? ((s =
            n.billingAddress?.address.country ??
            r.billing_details?.country ??
            new Intl.Locale(C.locale).maximize().region ??
            `US`),
          (t[21] = n.billingAddress?.address.country),
          (t[22] = C.locale),
          (t[23] = r.billing_details?.country),
          (t[24] = s))
        : (s = t[24]),
        (T = s));
      let c = P(T),
        d = e.recurring?.interval,
        f =
          d === `month` || d === `year` || d === `week` || d === `day`
            ? d
            : null,
        p = `recurring` in n ? n.recurring : null,
        h = r.entry_point === xt,
        b = ja({
          checkout: n,
          lineItem: e,
          immediateDiscountSettings: r.immediate_discount_settings ?? null,
          walletBalanceEnabled: g,
          isTrial: o,
          trialDurationInDays: a.trialDurationInDays,
          postTrialAmountMinorUnits:
            h && l?.taxBehavior === `inclusive`
              ? e.subtotal.minorUnitsAmount
              : h && l?.taxBehavior === `exclusive` && l.taxPercent != null
                ? e.subtotal.minorUnitsAmount +
                  ft({
                    inclusive: !1,
                    amount: e.subtotal.minorUnitsAmount,
                    taxPercent: l.taxPercent,
                  })
                : (p?.dueNext.total.minorUnitsAmount ??
                  e.subtotal.minorUnitsAmount),
        }),
        j;
      t[25] !== i || t[26] !== r.checkout_kind
        ? ((j = (e) => (t) =>
            (0, Xa.jsx)(i, {
              href: e,
              className: ae(r.checkout_kind)
                ? `underline decoration-dotted underline-offset-2`
                : `underline`,
              children: t,
            })),
          (t[25] = i),
          (t[26] = r.checkout_kind),
          (t[27] = j))
        : (j = t[27]);
      let M = j;
      if (
        ((A = {
          trialLengthMonths: b.trialLengthMonths,
          billingIntervalNoun: f ? Ra(f, C) : ``,
          billingIntervalAdverb: f ? La(f, C) : ``,
          price: jt({
            amountMinorUnits: b.priceMinorUnits,
            currency: b.priceCurrency,
            locale: C.locale,
          }),
          postTrialPrice: jt({
            amountMinorUnits: b.postTrialPriceMinorUnits,
            currency: b.postTrialPriceCurrency,
            locale: C.locale,
          }),
          termsOfUseLink: M(
            c
              ? `https://openai.com/policies/eu-terms-of-use`
              : `https://openai.com/policies/row-terms-of-use`,
          ),
          termsOfServiceLink: M(`https://openai.com/terms/`),
          privacyPolicyLink: M(`https://openai.com/privacy/`),
          serviceCreditTermsLink: M(
            `https://openai.com/policies/service-credit-terms/`,
          ),
          businessTermsLink: M(
            `https://openai.com/policies/services-agreement`,
          ),
          cancelAnytimeLink: M(
            `https://help.openai.com/en/articles/7232927-how-do-i-cancel-my-chatgpt-subscription`,
          ),
          promoTermsLink: M(
            r.plan_name === `chatgptgoplan`
              ? `https://help.openai.com/en/articles/12501659-chatgpt-go-promotions-and-referrals`
              : `https://help.openai.com/en/articles/10492689-chatgpt-plus-promotions-referrals`,
          ),
          refundPolicyLink: M(
            `https://help.openai.com/en/articles/7232895-how-do-i-request-a-refund-for-my-chatgpt-subscription`,
          ),
        }),
        h)
      ) {
        k = (0, Xa.jsx)(Ua, { isTrial: o, values: A });
        break bb1;
      }
      if (v === `modal` && r.checkout_kind === L.StandaloneCredit) {
        let e = x && (y === `none` || y === `saved_card`),
          n =
            y !== `none` && y !== `saved_card`
              ? (0, Xa.jsx)(`p`, {
                  className: `mt-2`,
                  children: (0, Xa.jsx)(u, { ...S, values: A }),
                })
              : null,
          r;
        t[28] === T
          ? (r = t[29])
          : ((r =
              T === `KR`
                ? (0, Xa.jsxs)(Xa.Fragment, {
                    children: [
                      ` `,
                      (0, Xa.jsx)(u, { ...Na.krRefundRequestSentence }),
                    ],
                  })
                : null),
            (t[28] = T),
            (t[29] = r));
        let a;
        (t[30] !== i || t[31] !== e || t[32] !== n || t[33] !== r
          ? ((a = (0, Xa.jsxs)(za, {
              autoReloadEnabled: e,
              Link: i,
              children: [n, r],
            })),
            (t[30] = i),
            (t[31] = e),
            (t[32] = n),
            (t[33] = r),
            (t[34] = a))
          : (a = t[34]),
          (k = a));
        break bb1;
      }
      ((D = `text-xs leading-4 font-normal ${_ ? `` : `px-3`} ${ae(r.checkout_kind) ? `text-[#8f8f8f] dark:text-white/45` : ``}`),
        t[35] === x
          ? (O = t[36])
          : ((O = x
              ? (0, Xa.jsx)(`p`, {
                  className: `mb-3`,
                  children: (0, Xa.jsx)(u, {
                    id: `checkout.autoTopUpEnabled`,
                    defaultMessage: `Automatic credit top-ups are enabled. By paying, you authorize OpenAI to save and automatically charge this payment method for top-ups. You can manage them in Settings.`,
                    description: `Consent to saving and charging the payment method for automatic future credit purchases after this Business credit purchase`,
                  }),
                })
              : null),
            (t[35] = x),
            (t[36] = O)),
        (w = u),
        (E =
          r.checkout_kind === L.StandaloneCredit
            ? S
            : r.checkout_kind === L.RateLimitReset
              ? Na.standaloneCreditDisclaimer
              : r.checkout_kind === L.CodexTeam
                ? Na.codexPaygLegalLanguageDisclaimer
                : Aa({
                    isWalletCheckout: g,
                    geoVariant:
                      T === `KR` ? `kr` : c || T === `GB` ? `euUk` : `default`,
                    isTrial: o,
                    planKind:
                      r.plan_name === `chatgptteamplan` ||
                      r.plan_name === `chatgptbusiness_usage_based`
                        ? `business`
                        : `consumer`,
                    isRecurring:
                      f != null &&
                      r.immediate_discount_settings
                        ?.no_auto_renewal_at_discount_end !== !0,
                  })));
    }
    ((t[0] = i),
      (t[1] = n),
      (t[2] = S),
      (t[3] = _),
      (t[4] = x),
      (t[5] = C),
      (t[6] = l),
      (t[7] = v),
      (t[8] = y),
      (t[9] = r),
      (t[10] = m),
      (t[11] = a.isFreeTrial),
      (t[12] = a.trialDurationInDays),
      (t[13] = g),
      (t[14] = w),
      (t[15] = T),
      (t[16] = E),
      (t[17] = D),
      (t[18] = O),
      (t[19] = k),
      (t[20] = A));
  } else
    ((w = t[14]),
      (T = t[15]),
      (E = t[16]),
      (D = t[17]),
      (O = t[18]),
      (k = t[19]),
      (A = t[20]));
  if (k !== Symbol.for(`react.early_return_sentinel`)) return k;
  let j;
  t[37] !== w || t[38] !== E || t[39] !== A
    ? ((j = (0, Xa.jsx)(w, { ...E, values: A })),
      (t[37] = w),
      (t[38] = E),
      (t[39] = A),
      (t[40] = j))
    : (j = t[40]);
  let M;
  t[41] === T
    ? (M = t[42])
    : ((M =
        T === `KR`
          ? (0, Xa.jsxs)(Xa.Fragment, {
              children: [
                ` `,
                (0, Xa.jsx)(u, { ...Na.krRefundRequestSentence }),
              ],
            })
          : null),
      (t[41] = T),
      (t[42] = M));
  let ee;
  t[43] !== y || t[44] !== r.checkout_kind
    ? ((ee =
        r.checkout_kind !== L.StandaloneCredit &&
        (y === `new_card_saved` || y === `new_card_unsaved`)
          ? (0, Xa.jsx)(`p`, {
              className: `mt-3`,
              "aria-live": `polite`,
              children:
                y === `new_card_saved`
                  ? (0, Xa.jsx)(u, {
                      id: `chatgpt.checkout.saved_payment.reuse.subscription_disclaimer.checked_with_settings`,
                      defaultMessage: `This card will be available for future purchases. Subscription renewals may still charge it. You can add, edit, or delete payment methods in Settings.`,
                      description: `Temporary placeholder consent text directly below the Subscribe button on subscription checkout when the OpenAI save-card checkbox is checked. Saving enables future purchase redisplay; subscription renewal is separate. This multi-sentence footer also tells customers they can add, edit, or delete payment methods in the app Settings. Replace with approved localized checked-state legal language before launch.`,
                    })
                  : (0, Xa.jsx)(u, {
                      id: `chatgpt.checkout.saved_payment.reuse.subscription_disclaimer.unchecked`,
                      defaultMessage: `This card won't be saved for future purchases. Subscription renewals may still charge it.`,
                      description: `Temporary placeholder consent text directly below the Subscribe button on subscription checkout when the OpenAI save-card checkbox is unchecked. Opting out disables future purchase redisplay without blocking subscription renewal. Replace with approved localized unchecked-state legal language before launch.`,
                    }),
            })
          : null),
      (t[43] = y),
      (t[44] = r.checkout_kind),
      (t[45] = ee))
    : (ee = t[45]);
  let N;
  return (
    t[46] !== j || t[47] !== M || t[48] !== ee || t[49] !== D || t[50] !== O
      ? ((N = (0, Xa.jsxs)(`div`, { className: D, children: [O, j, M, ee] })),
        (t[46] = j),
        (t[47] = M),
        (t[48] = ee),
        (t[49] = D),
        (t[50] = O),
        (t[51] = N))
      : (N = t[51]),
    N
  );
}
function Ja(e) {
  return e.codexAutoTopUpEnabled;
}
var Ya, Xa;
function Za() {
  return (Za = e(() => {
    ((Ya = A()),
      f(),
      Oa(),
      Pa(),
      z(),
      N(),
      Ia(),
      lt(),
      Ot(),
      Ha(),
      Ka(),
      vt(),
      (Xa = b()));
  }))();
}
function Qa(e, t) {
  return e == null
    ? null
    : e.reduce(
        (e, n) =>
          n.minimum_quantity > t
            ? e
            : e == null || n.minimum_quantity > e.minimum_quantity
              ? n
              : e,
        null,
      );
}
function $a(e, t) {
  return t.map((t) => ({
    minimum_quantity: t,
    percent_off: Qa(e, t)?.percent_off ?? 0,
  }));
}
function eo() {
  return (eo = e(() => {}))();
}
function to() {
  return ro.creditsCount;
}
function no() {
  return ro.pendingCreditsCount;
}
var ro;
function io() {
  return (io = e(() => {
    (f(),
      (ro = i({
        pendingCreditsCount: {
          id: `CheckoutForm.pendingCreditsCount`,
          defaultMessage: `500 credits`,
          description: `Fallback credit-quantity label shown while a personal or workspace credit selector is loading.`,
        },
        creditsCount: {
          id: `CheckoutForm.genericCreditsCount`,
          defaultMessage: `{credits} credits`,
          description: `Credit-quantity label in a personal or workspace credit selector and checkout summary. Placeholder {credits} is the locale-formatted number of credits being purchased.`,
        },
      })));
  }))();
}
function ao({
  checkout: e,
  renderInvoice: t,
  creditDiscountOffer: n,
  hasCreditDiscountOffer: r = !1,
  isRateLimitResetCheckout: i = !1,
  presentation: a = `page`,
  isSubmitting: o = !1,
  isTaxQuotePending: s = !1,
}) {
  "use no forget";
  let c = h(),
    l = ba(Fa, (e) => e.codexAutoTopUpEnabled),
    d = ba(Fa, (e) => e.codexAutoTopUpEnrollInDiscount),
    f = e.lineItems[0]?.quantity ?? 0,
    p = e.discountAmounts?.[0]?.percentOff,
    m = Qa(n?.auto_reload?.tiers, f),
    g = Qa(n?.one_time.tiers, f),
    _ = l === !0 && d === !0 && p != null && m != null && m.percent_off === p,
    v = _ && m.percent_off > (g?.percent_off ?? 0),
    y = i
      ? c.formatMessage(so.rateLimitResetLineItem, {
          quantity: c.formatNumber(f),
        })
      : c.formatMessage(to(), { credits: c.formatNumber(f) });
  return (0, oo.jsxs)(`section`, {
    className: a === `modal` ? `flex flex-col` : `flex flex-col gap-4`,
    children: [
      a === `modal`
        ? null
        : (0, oo.jsx)(`h2`, {
            className: `text-token-text-primary text-[18px] leading-6.5 font-semibold`,
            children: c.formatMessage(so.orderSummary),
          }),
      t({
        className: a === `modal` ? `[&>div]:gap-1.5` : void 0,
        discountAmountClassName:
          a === `modal` && r
            ? `text-token-text-accent font-normal`
            : v
              ? `bg-[var(--theme-purple-background)] text-[var(--theme-purple-text)] ms-auto inline-flex min-h-5 grow-0! items-center rounded-xl px-[5px] font-normal motion-safe:starting:bg-transparent motion-safe:starting:px-0 motion-safe:starting:text-token-text-secondary motion-safe:transition-[background-color,color,padding] motion-safe:delay-[800ms] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]`
              : r
                ? `text-green-600 font-normal dark:text-green-700`
                : void 0,
        discountTitleOverride:
          r && p != null
            ? c.formatMessage(so.creditVolumeDiscountPercentage, {
                percentOff: p / 100,
              })
            : void 0,
        discountSubtitleOverride: _
          ? (0, oo.jsx)(`span`, {
              className:
                a === `modal`
                  ? `text-token-text-tertiary mt-0.5 block text-xs leading-4 font-normal tracking-normal`
                  : void 0,
              children: (0, oo.jsx)(u, {
                id: `StandaloneCreditCheckout.futureAutoReloadDiscountSubtitle`,
                defaultMessage: `Discount also applies to future auto-reloads`,
                description: `Short, reassuring, plain-text subtitle beneath the applied discount in the order summary for a personal or workspace credit purchase. Shown only after the purchaser enables discounted auto-reload and its discount matches the current purchase; keep concise for limited space. No placeholders, HTML, or Markdown.`,
              }),
            })
          : r
            ? ``
            : void 0,
        isTaxQuoteLoading: a === `modal` && !o && s,
        forceSummaryLoading: a === `modal` && (o || s) ? !1 : void 0,
        spacingVariant: `standaloneCredit`,
        subtotalTitle: y,
        totalClassName:
          a === `modal`
            ? `text-token-text-primary! text-sm leading-5 font-semibold!`
            : void 0,
        totalTitleOverride:
          a === `modal` ? c.formatMessage(so.totalDueToday) : void 0,
      }),
    ],
  });
}
var oo, so;
function co() {
  return (co = e(() => {
    (f(),
      Oa(),
      Ia(),
      io(),
      (oo = b()),
      (so = i({
        rateLimitResetLineItem: {
          id: `chatgpt.codex.rate_limit_reset.checkout.summary.line_item`,
          defaultMessage: `{quantity} × Usage limit reset`,
          description: `Concise order-summary line item shown to a Codex customer purchasing an immediate usage limit reset. The {quantity} placeholder is the localized quantity from the checkout line item; the multiplication sign separates that quantity from the product name Usage limit reset.`,
        },
        creditVolumeDiscountPercentage: {
          id: `StandaloneCreditCheckout.creditVolumeDiscountPercentage`,
          defaultMessage: `{percentOff, number, ::percent} off`,
          description: `Short discount-row label in the standalone personal or workspace credit checkout order summary. It describes the one-time volume discount actually applied to the selected credit purchase. Placeholder {percentOff} is the numeric discount rate, formatted as a localized percentage. The purchased credit quantity is already shown in the subtotal row and is intentionally omitted from this label.`,
        },
        orderSummary: {
          id: `StandaloneCreditCheckout.orderSummary`,
          defaultMessage: `Order summary`,
          description: `Heading above the subtotal, tax, and total rows in standalone credit checkout.`,
        },
        totalDueToday: {
          id: `StandaloneCreditCheckout.totalDueToday`,
          defaultMessage: `Total due today`,
          description: `Label for the final amount due immediately in the standalone credit checkout modal.`,
        },
      })));
  }))();
}
var lo;
function uo() {
  return (uo = e(() => {
    lo = F({
      featureWorkAgent: {
        id: `pricing.tpp.feature.workAgent`,
        defaultMessage: `Work agent for multi-step tasks`,
        description: `Short feature-row label on ChatGPT Plus and Business pricing cards and on Plus and Pro checkout plan summaries. It tells prospective subscribers that the plan includes the Work product agent for multi-step tasks. Keep 'Work' as the product name and preserve its capitalization. No placeholders.`,
      },
      featureCodexAgentForCoding: {
        id: `pricing.tpp.feature.codexAgentForCoding`,
        defaultMessage: `Codex agent for coding`,
        description: `Short feature-row label on the ChatGPT Plus pricing card and on Plus and Pro checkout plan summaries. It tells prospective subscribers that the plan includes the Codex product agent for coding. Keep 'Codex' as the product name and preserve its capitalization. No placeholders.`,
      },
      featureMaximumCodexAgent: {
        id: `pricing.tpp.feature.maximumCodexAgent`,
        defaultMessage: `Maximum access to Codex agent`,
        description: `Short feature-row label on the ChatGPT Pro pricing card. It tells prospective Pro subscribers that the plan provides the highest offered access level to the Codex product agent. Keep 'Codex' as the product name and preserve its capitalization. No placeholders.`,
      },
      featureMaximumWorkAgent: {
        id: `pricing.tpp.feature.maximumWorkAgent`,
        defaultMessage: `Maximum access to Work agent`,
        description: `Short feature-row label on the ChatGPT Pro pricing card. It tells prospective Pro subscribers that the plan provides the highest offered access level to the Work product agent. Keep 'Work' as the product name and preserve its capitalization. No placeholders.`,
      },
      featureExpandedCodexAndWorkUsage: {
        id: `pricing.tpp.feature.expandedCodexAndWorkUsage`,
        defaultMessage: `Expanded Codex and Work usage`,
        description: `Short feature-row label on contextual ChatGPT Plus pricing and checkout surfaces. It tells prospective subscribers that Plus includes expanded usage allowances for both the Codex and Work products. Keep 'Codex' and 'Work' as product names and preserve their capitalization. No placeholders.`,
      },
    });
  }))();
}
function fo(e, t) {
  return [
    { label: So.proFamilyFrontierModel, icon: t.telescopePro },
    {
      label:
        e === `promax`
          ? So.proFamilyMaxUsage
          : e === `pro`
            ? So.proFamilyMoreUsage
            : So.proFamilyStandardUsage,
      icon: t.codex,
    },
    { label: So.proFamilyMemory, icon: t.brainPro },
    { label: So.proFamilyEarlyAccess, icon: t.branch },
  ];
}
function po({
  planType: e,
  proliteEnabled: t,
  isFreeTrial: n,
  icons: r,
  trialIcons: i,
}) {
  let a;
  switch (e) {
    case `free`:
      a = t ? at(r) : We(r);
      break;
    case `go`:
      a = t ? ut(r) : st(r);
      break;
    case `promax`:
      a = Ke(r);
      break;
    case `pro`:
    case `prolite`:
      a = t
        ? [
            {
              label:
                e === `pro`
                  ? Co.featureHigherUsageLimitsProOnly
                  : wo.featureHigherUsageLimits,
              icon: r.trending,
              categories: [`usage_messages`],
            },
            ...mt(r).slice(1),
          ]
        : Ke(r);
      break;
    case `team`:
    case `business`:
    case `enterprise_cbp_usage_based`:
    case `ent26`:
    case `hc`:
    case `finserv`:
    case `education`:
    case `edu_plus`:
    case `edu_pro`:
    case `quorum`:
    case `enterprise`:
    case `edu`:
      a = t ? Je(r) : $e(r);
      break;
    case `sci`:
      return n ? mo(i) : void 0;
    default:
      a = t ? nt(r) : dt(r);
  }
  return n ? [...mo(i), ...a] : a;
}
function mo(e) {
  return [
    { label: ho.cancelAnytime, icon: e.CheckIcon },
    { label: ho.remindYouBeforeTrialEnds, icon: e.ClockIcon },
  ];
}
var ho, go, _o, vo, yo, bo, xo, So, Co, wo, To, Eo, Do, Oo, ko, Ao, jo;
function Mo() {
  return (Mo = e(() => {
    (Xe(),
      uo(),
      (ho = F({
        cancelAnytime: {
          id: `pricingPlanConstants.freeTrial.cancelAnytime`,
          defaultMessage: `Cancel anytime`,
          description: `Free trial checkout message: cancel anytime`,
        },
        remindYouBeforeTrialEnds: {
          id: `pricingPlanConstants.freeTrial.remindYouBeforeTrialEnds`,
          defaultMessage: `We'll remind you before your trial ends`,
          description: `Free trial checkout message: remind you before trial ends`,
        },
      })),
      (go = F({
        featureExpandedMessagesUploads: {
          id: `pricing.plusRedesign.feature.expandedMessagesUploads`,
          defaultMessage: `Expanded messaging and uploads`,
          description: `Plus plan feature: expanded messaging/uploads`,
        },
        featureMoreImageCreation: {
          id: `pricing.plusRedesign.feature.moreImageCreation`,
          defaultMessage: `More image creation, faster loading`,
          description: `Plus plan feature: more/faster image generation`,
        },
        featureExpandedDeepResearchAgentMode: {
          id: `pricing.plusRedesign.feature.expandedDeepResearchAgentMode`,
          defaultMessage: `Expanded deep research and agent mode`,
          description: `Plus plan feature: more deep research + agent mode`,
        },
      })),
      (_o = F({
        featureEverythingInFree: {
          id: `pricingPlanConstants.go.checkout.featureEverythingInFree`,
          defaultMessage: `Smarter, faster responses with GPT-5`,
          description: `Checkout redesign value prop explaining that Go provides smarter, faster responses powered by GPT-5.`,
        },
        featureGPT5Extended: {
          id: `pricingPlanConstants.go.checkout.featureGPT5Extended`,
          defaultMessage: `More messages & uploads`,
          description: `Checkout redesign value prop explaining that Go increases the number of messages and uploads available each month.`,
        },
        featureImgGenExtended: {
          id: `pricingPlanConstants.go.checkout.featureImgGenExtended`,
          defaultMessage: `Create more images, faster`,
          description: `Checkout redesign value prop explaining that the Go plan speeds up image generation.`,
        },
        featureFileUploadsExtended: {
          id: `pricingPlanConstants.go.checkout.featureFileUploadsExtended`,
          defaultMessage: `Extra memory & context`,
          description: `Checkout redesign value prop explaining that Go offers more memory for longer context and uploads.`,
        },
      })),
      (vo = F({
        featureAdvancedIntelligence: {
          id: `pricingPlanConstants.plus.checkout.featureAdvancedIntelligence`,
          defaultMessage: `Advanced intelligence for complex work`,
          description: `Short feature-row label in the ChatGPT Plus checkout plan summary shown after a prospective subscriber selects Plus. It communicates that Plus includes advanced intelligence suited to complex work. Keep the label concise so it fits beside a 20px icon; plain text only, with no placeholders. The label must remain meaningful if shown outside the surrounding feature list.`,
        },
        featureFasterImages: {
          id: `pricingPlanConstants.plus.checkout.featureFasterImages`,
          defaultMessage: `Faster, higher-quality image creation`,
          description: `Checkout redesign value prop describing that Plus accelerates image creation while improving quality.`,
        },
        featureCodexAutomateCoding: {
          id: `pricingPlanConstants.plus.checkout.featureCodexAutomateCoding`,
          defaultMessage: `Codex to automate coding`,
          description: `Short feature-row label in the ChatGPT Plus checkout plan summary shown after a prospective subscriber selects Plus. It communicates that Codex can automate coding work. Keep 'Codex' as the product name with this capitalization and keep the label concise beside a 20px icon; plain text only, with no placeholders. The label must remain meaningful if shown outside the surrounding feature list.`,
        },
        featureEmailCalendarConnections: {
          id: `pricingPlanConstants.plus.checkout.featureEmailCalendarConnections`,
          defaultMessage: `Email and calendar connections`,
          description: `Short feature-row label in the ChatGPT Plus checkout plan summary shown after a prospective subscriber selects Plus. It communicates that Plus can connect to email and calendar services. Keep the label concise beside a 20px icon; plain text only, with no placeholders. The label must remain meaningful if shown outside the surrounding feature list.`,
        },
      })),
      (yo = F({
        models: {
          id: `pricingPlanConstants.sophia.checkout.featureExpandedBestModels`,
          defaultMessage: `Expanded access to our best models`,
          description: `Short value proposition in the Academic Researcher checkout plan summary. It tells an eligible workspace creator that the plan includes expanded access to OpenAI's best models without promising unlimited usage.`,
        },
        codex: {
          id: `pricingPlanConstants.pro.checkout.featureExpandedAgent`,
          defaultMessage: `Expanded, priority-speed Codex agent`,
          description: `Value proposition in the Academic Researcher checkout plan summary. It tells an eligible workspace creator that the plan includes expanded, priority-speed Codex agent access. Short feature label.`,
        },
        collaboration: {
          id: `pricingPlanConstants.sophia.checkout.featureCollaboration`,
          defaultMessage: `Team tools like projects and custom GPTs`,
          description: `Value proposition in the Sophia checkout plan summary. It tells an eligible workspace creator that the plan includes collaboration tools such as projects and custom GPTs. Short feature label.`,
        },
        privacy: {
          id: `pricingPlanConstants.sophia.checkout.featurePrivacy`,
          defaultMessage: `Privacy built in for your workspace`,
          description: `Value proposition in the Sophia checkout plan summary. It tells an eligible workspace creator that the plan includes built-in workspace privacy. Short feature label.`,
        },
      })),
      (bo = (e) => [
        { label: yo.models, icon: e.LoopCompactIcon },
        { label: yo.codex, icon: e.CodexIcon },
        { label: yo.collaboration, icon: e.FolderOpenIcon },
        { label: yo.privacy, icon: e.IdentityThickIcon },
      ]),
      (xo = F({
        featureChatGptWorkAndCodex: {
          id: `pricingPlanConstants.business.checkout.featureChatGptWorkAndCodex`,
          defaultMessage: `ChatGPT, ChatGPT Work, and Codex`,
          description: `Short feature row in the order-summary card for a Business checkout with Standard and Premium seat types. It tells prospective workspace owners that the plan includes the ChatGPT, ChatGPT Work, and Codex products. Preserve these branded product names and their capitalization.`,
        },
        featurePluginsAcrossAppsAndFiles: {
          id: `pricingPlanConstants.business.checkout.featurePluginsAcrossAppsAndFiles`,
          defaultMessage: `Plugins to act across apps and files`,
          description: `Short feature row in the order-summary card for a Business checkout with Standard and Premium seat types. It tells prospective workspace owners that plugins can perform actions across their connected applications and files.`,
        },
        featureMixAndMatchSeatTypes: {
          id: `pricingPlanConstants.business.checkout.featureMixAndMatchSeatTypes`,
          defaultMessage: `Mix-and-match seat types`,
          description: `Short feature row in the order-summary card for a Business checkout. It tells prospective workspace owners that they can combine Standard and Premium seat licenses in one workspace. Keep the label concise.`,
        },
        featureUnlimitedBestModel: {
          id: `pricingPlanConstants.business.checkout.featureUnlimitedBestModel`,
          defaultMessage: `Advanced access to our best model for work`,
          description: `Checkout redesign value prop describing that Business offers advanced access to OpenAI's best model for work.`,
        },
        featureAdvancedSecurity: {
          id: `pricingPlanConstants.business.checkout.featureAdvancedSecurity`,
          defaultMessage: `Advanced security with SSO, MFA, and more`,
          description: `Checkout redesign value prop describing that Business provides advanced security controls like SSO and MFA.`,
        },
        featureUnifiedBilling: {
          id: `pricingPlanConstants.business.checkout.featureUnifiedBilling`,
          defaultMessage: `Unified billing and org management`,
          description: `A business plan feature shown in checkout screen showing unified billing and org management`,
        },
        featureConnectExternalSources: {
          id: `pricingPlanConstants.business.checkout.featureConnectExternalSources`,
          defaultMessage: `Connect external apps securely`,
          description: `A business plan feature shown in checkout screen showing the ability to connect external apps securely`,
        },
        featureTeamTools: {
          id: `pricingPlanConstants.business.checkout.featureTeamTools`,
          defaultMessage: `Team tools like projects and custom GPTs`,
          description: `Checkout redesign value prop describing that Business includes collaboration tools such as projects and custom GPTs.`,
        },
        featureIntegrations: {
          id: `pricingPlanConstants.business.checkout.featureIntegrations`,
          defaultMessage: `Integration with SharePoint and more`,
          description: `Checkout redesign value prop describing that Business connects with SharePoint and other knowledge sources.`,
        },
      })),
      (So = F({
        proFamilyFrontierModel: {
          id: `pricingPlanConstants.pro.checkout.usageTier.frontierModel`,
          defaultMessage: `Our most capable frontier Pro model`,
          description: `Feature row in the Pro checkout summary across all three usage tiers. It describes access to the frontier Pro model; Pro is the model designation. Keep this concise beside a small icon.`,
        },
        proFamilyStandardUsage: {
          id: `pricingPlanConstants.pro.checkout.usageTier.standardUsage`,
          defaultMessage: `More Work and Codex usage`,
          description: `Feature row in Pro checkout when Pro 100, the Standard usage option, is selected. It advertises additional usage for Work and Codex, which are product names. Keep the label concise.`,
        },
        proFamilyMoreUsage: {
          id: `pricingPlanConstants.pro.checkout.usageTier.moreUsage`,
          defaultMessage: `Faster Work and Codex`,
          description: `Feature row in Pro checkout when Pro 200, the More usage option, is selected. Work and Codex are product names; the row describes their faster service in this tier. Keep the label concise.`,
        },
        proFamilyMaxUsage: {
          id: `pricingPlanConstants.pro.checkout.usageTier.maxUsage`,
          defaultMessage: `Fastest Work and Codex`,
          description: `Feature row in Pro checkout when Pro 500, the Max usage option, is selected. Work and Codex are product names; the row describes their fastest service in this tier. Keep the label concise.`,
        },
        proFamilyMemory: {
          id: `pricingPlanConstants.pro.checkout.usageTier.memory`,
          defaultMessage: `Maximum memory and 100 GB of storage`,
          description: `Feature row in the Pro checkout summary across all three usage tiers. Memory means ChatGPT remembering useful context, while 100 GB is the included file storage capacity. Keep this concise beside a small icon.`,
        },
        proFamilyEarlyAccess: {
          id: `pricingPlanConstants.pro.checkout.usageTier.earlyAccess`,
          defaultMessage: `Early access to new features`,
          description: `Feature row in the Pro checkout summary across all three usage tiers. It tells prospective subscribers they can try new product features early. Keep this concise beside a small icon.`,
        },
        featureUnlimitedBestModels: {
          id: `pricingPlanConstants.pro.checkout.featureUnlimitedBestModels`,
          defaultMessage: `Unlimited access to our best models`,
          description: `Checkout redesign value prop describing that Pro members can use our most capable models without limits.`,
        },
        featureUnlimitedAdvancedVoice: {
          id: `pricingPlanConstants.pro.checkout.featureUnlimitedAdvancedVoice`,
          defaultMessage: `Unlimited use of advanced voice features`,
          description: `Checkout redesign value prop describing that Pro members receive unlimited usage of advanced voice features.`,
        },
        featureMostImageVideo: {
          id: `pricingPlanConstants.pro.checkout.featureMostImageVideo`,
          defaultMessage: `The most image and video generation`,
          description: `Checkout redesign value prop describing that Pro members receive the highest limits for image and video generation.`,
        },
      })),
      (Co = F({
        featureHigherUsageLimits: {
          id: `pricingPlanConstants.pro.checkout.proliteGate.featureHigherUsageLimits.moreUsage`,
          defaultMessage: `More usage than Plus`,
          description: `Checkout redesign value prop shown for Pro and Pro Lite in the prolite-gated experience, emphasizing higher model usage limits.`,
        },
        featureHigherUsageLimitsProOnly: {
          id: `pricingPlanConstants.pro.checkout.proliteGate.featureHigherUsageLimitsProOnly.moreUsage`,
          defaultMessage: `More usage than Plus`,
          description: `Checkout redesign value prop shown for Pro and Pro Lite in the prolite-gated experience, emphasizing higher model usage limits.`,
        },
        featureResearchModel: {
          id: `pricingPlanConstants.pro.checkout.proliteGate.researchModel`,
          defaultMessage: `Frontier Pro model`,
          description: `Checkout redesign value prop shown for Pro and Pro Lite in the prolite-gated experience, emphasizing a frontier pro model.`,
        },
        featureExperimentalFeatures: {
          id: `pricingPlanConstants.pro.checkout.proliteGate.experimentalFeatures`,
          defaultMessage: `Early access to experimental features`,
          description: `Checkout redesign value prop shown for Pro and Pro Lite in the prolite-gated experience, emphasizing image and video generation limits.`,
        },
      })),
      (wo = F({
        featureHigherUsageLimits: {
          id: `pricingPlanConstants.proLite.checkout.proliteGate.higherUsageLimits.moreUsage`,
          defaultMessage: `More usage than Plus`,
          description: `Checkout redesign value prop shown for Pro and Pro Lite in the prolite-gated experience, emphasizing higher model usage limits.`,
        },
        featureResearchModel: {
          id: `pricingPlanConstants.proLite.checkout.proliteGate.researchModel`,
          defaultMessage: `Frontier Pro model`,
          description: `Checkout redesign value prop shown for Pro and Pro Lite in the prolite-gated experience, emphasizing a frontier pro model.`,
        },
        featureExperimentalFeatures: {
          id: `pricingPlanConstants.proLite.checkout.proliteGate.experimentalFeatures`,
          defaultMessage: `Early access to experimental features`,
          description: `Checkout redesign value prop shown for Pro and Pro Lite in the prolite-gated experience, emphasizing image and video generation limits.`,
        },
      })),
      (To = (e) => [
        { label: _o.featureEverythingInFree, icon: e.LightningThickIcon },
        { label: _o.featureGPT5Extended, icon: e.PaperClipThickIcon },
        { label: _o.featureImgGenExtended, icon: e.ImagesThickIcon },
        {
          label: _o.featureFileUploadsExtended,
          icon: e.RememberChatOnThickIcon,
        },
      ]),
      (Eo = (e) => [
        { label: vo.featureAdvancedIntelligence, icon: e.SparklePlusIcon },
        { label: vo.featureFasterImages, icon: e.ImagesThickIcon },
        { label: lo.featureWorkAgent, icon: e.BriefcaseIcon },
        { label: vo.featureCodexAutomateCoding, icon: e.CodexIcon },
        { label: vo.featureEmailCalendarConnections, icon: e.PluginIcon },
      ]),
      (Do = (e) => [
        { label: xo.featureUnlimitedBestModel, icon: e.LoopCompactIcon },
        { label: xo.featureAdvancedSecurity, icon: e.IdentityThickIcon },
        { label: xo.featureTeamTools, icon: e.FolderOpenIcon },
        { label: xo.featureIntegrations, icon: e.AddSourcesIcon },
      ]),
      (Oo = (e) => [
        { label: xo.featureChatGptWorkAndCodex, icon: e.ChatsIcon },
        { label: xo.featurePluginsAcrossAppsAndFiles, icon: e.AddSourcesIcon },
        { label: xo.featureUnifiedBilling, icon: e.PaidIcon },
        { label: xo.featureMixAndMatchSeatTypes, icon: e.GroupIcon },
      ]),
      (ko = (e, { includeReminder: t = !0 } = {}) => {
        let n = [
          { label: ho.cancelAnytime, icon: e.CheckIcon },
          { label: ho.remindYouBeforeTrialEnds, icon: e.ClockIcon },
          {
            label: go.featureExpandedMessagesUploads,
            icon: e.ChatsIcon,
            categories: [`usage_messages`, `uploads_storage`],
          },
          {
            label: go.featureMoreImageCreation,
            icon: e.ImagesIcon,
            categories: [`images_video`],
          },
          {
            label: go.featureExpandedDeepResearchAgentMode,
            icon: e.TelescopePlusIcon,
            categories: [`agents_research`],
          },
        ];
        return t ? n : n.filter((e) => e.label !== ho.remindYouBeforeTrialEnds);
      }),
      (Ao = (e, { includeReminder: t = !0 } = {}) => {
        let n = [
          { label: ho.cancelAnytime, icon: e.CheckIcon },
          { label: ho.remindYouBeforeTrialEnds, icon: e.ClockIcon },
          { label: xo.featureAdvancedSecurity, icon: e.LockKeyHoleIcon },
          { label: xo.featureUnifiedBilling, icon: e.InvoiceIcon },
          { label: xo.featureConnectExternalSources, icon: e.AddSourcesIcon },
        ];
        return t ? n : n.filter((e) => e.label !== ho.remindYouBeforeTrialEnds);
      }),
      (jo = F({
        proColumn: {
          id: `AccountPaymentModal.featureListLabel.proColumn`,
          description: `Label shown before a feature list. Means the user gets everything included in the ChatGPT Plus plan (Plus is a plan name; do not translate) plus the following items. Keep the trailing colon if natural in the target language.`,
          defaultMessage: `Everything in Plus and:`,
        },
      })));
  }))();
}
function No(e) {
  let t = (0, Po.c)(52),
    {
      heading: n,
      firstMonthFree: r,
      features: i,
      featureListLabel: a,
      featuresClassName: o,
      showTopFeatures: s,
      compactFeatures: c,
      contextualCopy: l,
      studentOffer: d,
      promoBanner: f,
      offerStatus: p,
      invoice: m,
      children: h,
      buttonContainerRef: g,
      buttonLabel: _,
      hideButtonSlot: v,
      premiumBusiness: y,
      wallet: b,
      proUsageTiers: x,
      businessPremiumDisclaimer: S,
    } = e,
    C = s === void 0 || s,
    w = c !== void 0 && c,
    T = v !== void 0 && v,
    E = y !== void 0 && y,
    D = b !== void 0 && b,
    O = x !== void 0 && x,
    [k, A] = (0, Fo.useState)(!1),
    j = (i?.length ?? 0) > 0,
    M = w && !k && (i?.length ?? 0) > Lo,
    ee;
  t[0] !== i || t[1] !== M
    ? ((ee = M ? i?.slice(0, Lo) : i), (t[0] = i), (t[1] = M), (t[2] = ee))
    : (ee = t[2]);
  let N = ee,
    P = E ? S : void 0,
    F;
  t[3] !== r || t[4] !== n
    ? ((F = r
        ? (0, Io.jsx)(oi, {
            children: (0, Io.jsx)(u, {
              id: `CheckoutSummary.firstMonthFreeHeading`,
              defaultMessage: `Start {planName} today for {firstMonthAmount}`,
              description: `Headline at the top of the redesigned checkout summary card for first-month-free monthly offers. {planName} is the selected ChatGPT plan name, such as Go or Plus. {firstMonthAmount} is a localized currency amount for the first month, usually $0. Short headline with no punctuation.`,
              values: { planName: r.planName, firstMonthAmount: r.amount },
            }),
          })
        : n
          ? (0, Io.jsx)(oi, { children: n })
          : null),
      (t[3] = r),
      (t[4] = n),
      (t[5] = F))
    : (F = t[5]);
  let I;
  t[6] === d
    ? (I = t[7])
    : ((I = d
        ? (0, Io.jsx)(`span`, {
            className: `bg-token-theme-blue-background text-token-theme-blue-default mb-3 inline-flex rounded-full px-2 py-1 text-xs font-medium`,
            children: (0, Io.jsx)(u, {
              id: `chatgpt.checkout.students_2026.offer.duration_badge.four_month`,
              defaultMessage: `4 months free`,
              description: `Short badge on the checkout summary for the verified 2026 college student offer, which provides four free monthly ChatGPT Plus billing periods.`,
            }),
          })
        : null),
      (t[6] = d),
      (t[7] = I));
  let te;
  t[8] !== w ||
  t[9] !== l ||
  t[10] !== j ||
  t[11] !== E ||
  t[12] !== O ||
  t[13] !== C ||
  t[14] !== D
    ? ((te =
        j && C && !w && !l
          ? (0, Io.jsx)(`h4`, {
              className: `text-body-small-regular py-2 leading-5 font-normal ${E || D || O ? `text-[14px]` : `text-[15px]`}`,
              children: (0, Io.jsx)(u, {
                id: `CheckoutSummary.topFeatures`,
                defaultMessage: `Top features`,
                description: `Description for the top features of the checkout summary`,
              }),
            })
          : null),
      (t[8] = w),
      (t[9] = l),
      (t[10] = j),
      (t[11] = E),
      (t[12] = O),
      (t[13] = C),
      (t[14] = D),
      (t[15] = te))
    : (te = t[15]);
  let L;
  t[16] === l
    ? (L = t[17])
    : ((L = l
        ? (0, Io.jsxs)(`div`, {
            className: `mb-3 flex flex-col items-start gap-2`,
            children: [
              l.impression,
              (0, Io.jsx)(`span`, {
                className: `rounded-full bg-blue-400/[.09] px-2 py-1 text-xs font-medium text-blue-500 dark:bg-blue-100/20 dark:text-blue-100`,
                children: l.badge,
              }),
              (0, Io.jsx)(`p`, {
                className: `text-[15px] leading-[22px] text-[var(--checkout-text-secondary,var(--text-secondary))]`,
                children: l.description,
              }),
            ],
          })
        : null),
      (t[16] = l),
      (t[17] = L));
  let ne;
  t[18] !== w ||
  t[19] !== k ||
  t[20] !== a ||
  t[21] !== o ||
  t[22] !== j ||
  t[23] !== f ||
  t[24] !== M ||
  t[25] !== N
    ? ((ne = j
        ? (0, Io.jsxs)(Io.Fragment, {
            children: [
              (0, Io.jsx)(`div`, {
                className: o ?? `contents`,
                children: (0, Io.jsx)(ke, {
                  surface: `checkout`,
                  compact: w,
                  label: a,
                  children: N,
                }),
              }),
              M
                ? (0, Io.jsx)(`button`, {
                    type: `button`,
                    className: `mb-3 cursor-pointer self-start p-0 text-start text-[15px] font-normal text-[#0A84FF] focus-visible:underline focus-visible:outline-none dark:text-[#0A84FF]`,
                    "aria-expanded": k,
                    onClick: () => A(!0),
                    children: (0, Io.jsx)(u, { ...J.showAllFeatures }),
                  })
                : null,
              f,
              (0, Io.jsx)(si, {}),
            ],
          })
        : null),
      (t[18] = w),
      (t[19] = k),
      (t[20] = a),
      (t[21] = o),
      (t[22] = j),
      (t[23] = f),
      (t[24] = M),
      (t[25] = N),
      (t[26] = ne))
    : (ne = t[26]);
  let R;
  t[27] === d
    ? (R = t[28])
    : ((R = d
        ? (0, Io.jsxs)(`div`, {
            className: `text-caption-emphasized bg-token-theme-blue-background text-token-theme-blue-default dark:text-token-theme-blue-text-on-background flex items-center gap-3 rounded-xl p-3`,
            role: `status`,
            children: [
              d.icon,
              (0, Io.jsx)(u, {
                id: `chatgpt.checkout.students_2026.summary.offer_applied.four_month`,
                defaultMessage: `Student offer applied: 4 months free`,
                description: `Confirmation in a blue status banner inside the 2026 verified college student checkout order-summary card. It confirms that the account-bound student promotion provides four free monthly ChatGPT Plus billing periods.`,
              }),
            ],
          })
        : null),
      (t[27] = d),
      (t[28] = R));
  let re = j ? `w-full pt-3 pb-5` : `w-full pt-1 pb-2`,
    z;
  t[29] !== m || t[30] !== re
    ? ((z = (0, Io.jsx)(`div`, { className: re, children: m })),
      (t[29] = m),
      (t[30] = re),
      (t[31] = z))
    : (z = t[31]);
  let B;
  t[32] !== g || t[33] !== _ || t[34] !== h || t[35] !== T || t[36] !== d
    ? ((B = T
        ? null
        : (0, Io.jsx)(`div`, {
            ref: g,
            "aria-label": _,
            className: d
              ? `min-h-[44px] w-full max-sm:min-h-16! max-sm:[&_button]:h-16 max-sm:[&_button]:min-h-16! max-sm:[&_button]:text-lg! max-sm:[&_button]:font-semibold!`
              : `min-h-[44px] w-full`,
            children: h,
          })),
      (t[32] = g),
      (t[33] = _),
      (t[34] = h),
      (t[35] = T),
      (t[36] = d),
      (t[37] = B))
    : (B = t[37]);
  let V;
  return (
    t[38] !== p ||
    t[39] !== E ||
    t[40] !== O ||
    t[41] !== I ||
    t[42] !== te ||
    t[43] !== L ||
    t[44] !== ne ||
    t[45] !== R ||
    t[46] !== z ||
    t[47] !== B ||
    t[48] !== P ||
    t[49] !== F ||
    t[50] !== D
      ? ((V = (0, Io.jsxs)(ni, {
          premiumBusiness: E,
          wallet: D,
          proUsageTiers: O,
          disclosure: P,
          children: [F, I, te, L, ne, R, p, z, B],
        })),
        (t[38] = p),
        (t[39] = E),
        (t[40] = O),
        (t[41] = I),
        (t[42] = te),
        (t[43] = L),
        (t[44] = ne),
        (t[45] = R),
        (t[46] = z),
        (t[47] = B),
        (t[48] = P),
        (t[49] = F),
        (t[50] = D),
        (t[51] = V))
      : (V = t[51]),
    V
  );
}
var Po, Fo, Io, Lo;
function Ro() {
  return (Ro = e(() => {
    ((Po = A()), (Fo = y()), f(), ct(), Tr(), mi(), (Io = b()), (Lo = 5));
  }))();
}
function zo(e) {
  let t = (0, Bo.c)(80),
    {
      children: n,
      disclosure: r,
      afterInvoice: i,
      checkout: a,
      session: o,
      trialDetails: s,
      trialIcons: c,
      includeTrialReminder: l,
      usePricingModalValueProps: d,
      isDarkMode: f,
      icons: p,
      proliteEnabled: m,
      promaxEnabled: h,
      walletPaymentOptional: g,
      premiumBusiness: _,
      showBalanceAdjustment: v,
      walletBalanceAllowed: y,
      quotePending: b,
    } = e,
    x = d !== void 0 && d,
    S = f !== void 0 && f,
    C = p === void 0 ? Yn : p,
    w = m !== void 0 && m,
    T = h !== void 0 && h,
    E = g !== void 0 && g,
    D = _ !== void 0 && _,
    O = v !== void 0 && v,
    k = y === void 0 || y,
    A = b !== void 0 && b,
    j = o.plan_name,
    M;
  t[0] !== a || t[1] !== o
    ? ((M = ua(o, a)), (t[0] = a), (t[1] = o), (t[2] = M))
    : (M = t[2]);
  let ee = M,
    N;
  t[3] === o.checkout_kind
    ? (N = t[4])
    : ((N = ae(o.checkout_kind)), (t[3] = o.checkout_kind), (t[4] = N));
  let P = N;
  if (P) {
    let e = o.checkout_kind === L.RateLimitReset,
      r = !!o.credit_discount_offer,
      i;
    t[5] !== a ||
    t[6] !== A ||
    t[7] !== o.immediate_discount_settings ||
    t[8] !== O ||
    t[9] !== k
      ? ((i = (e) => {
          let { className: t, ...n } = e;
          return (0, Vo.jsx)(`div`, {
            className: t,
            children: (0, Vo.jsx)(Or, {
              ...n,
              checkout: a,
              immediateDiscountSettings: o.immediate_discount_settings ?? null,
              showPremiumSeats: !1,
              showBalanceAdjustment: O,
              walletBalanceAllowed: k,
              useCompactSpacing: !1,
              isRunningServerUpdate: A,
            }),
          });
        }),
        (t[5] = a),
        (t[6] = A),
        (t[7] = o.immediate_discount_settings),
        (t[8] = O),
        (t[9] = k),
        (t[10] = i))
      : (i = t[10]);
    let s;
    t[11] !== a ||
    t[12] !== A ||
    t[13] !== o.credit_discount_offer ||
    t[14] !== e ||
    t[15] !== r ||
    t[16] !== i
      ? ((s = (0, Vo.jsx)(ao, {
          checkout: a,
          isRateLimitResetCheckout: e,
          creditDiscountOffer: o.credit_discount_offer,
          hasCreditDiscountOffer: r,
          isSubmitting: A,
          isTaxQuotePending: A,
          renderInvoice: i,
        })),
        (t[11] = a),
        (t[12] = A),
        (t[13] = o.credit_discount_offer),
        (t[14] = e),
        (t[15] = r),
        (t[16] = i),
        (t[17] = s))
      : (s = t[17]);
    let c;
    return (
      t[18] !== n || t[19] !== s
        ? ((c = (0, Vo.jsxs)(Vo.Fragment, { children: [s, n] })),
          (t[18] = n),
          (t[19] = s),
          (t[20] = c))
        : (c = t[20]),
      c
    );
  }
  let F, I, te, ne, R, re, z, B, V, ie;
  if (
    t[21] !== r ||
    t[22] !== C ||
    t[23] !== l ||
    t[24] !== P ||
    t[25] !== S ||
    t[26] !== ee ||
    t[27] !== j ||
    t[28] !== D ||
    t[29] !== w ||
    t[30] !== T ||
    t[31] !== s ||
    t[32] !== c ||
    t[33] !== x ||
    t[34] !== E
  ) {
    let e = oe(j),
      n = ee
        ? da.plusPlan
        : j === `chatgptsciplan`
          ? Ct.sophiaPlan
          : j === `chatgptgoplan`
            ? Ct.goPlan
            : j === `chatgptpro` || j === `chatgptprolite` || e === `promax`
              ? He.proPlanName
              : j === `chatgptteamplan` || j === `chatgptbusiness_usage_based`
                ? Ct.businessPlan
                : Ct.plusPlan,
      i = T && (e === `pro` || e === `prolite` || e === `promax`),
      a;
    ((a = P
      ? []
      : ee
        ? [
            { label: da.workFeature, icon: Ue.workWithApps },
            { label: da.courseworkFeature, icon: Ue.telescopePlus },
            { label: da.imageCreationFeature, icon: Ue.images },
            { label: da.memoryFeature, icon: Ue.brain },
            { label: da.codexFeature, icon: Ue.codex },
          ]
        : j === `chatgptsciplan`
          ? bo(C)
          : e === `pro` || e === `prolite` || e === `promax`
            ? fo(e, ot)
            : D && !s.isFreeTrial
              ? Oo(C)
              : x
                ? po({
                    planType: e,
                    proliteEnabled: w,
                    isFreeTrial: s.isFreeTrial,
                    icons: Ue,
                    trialIcons: c,
                  })
                : s.isFreeTrial && j === `chatgptplusplan`
                  ? ko(c, { includeReminder: l })
                  : s.isFreeTrial && j === `chatgptteamplan`
                    ? Ao(c, { includeReminder: l })
                    : j === `chatgptgoplan`
                      ? To(C)
                      : j === `chatgptteamplan` ||
                          j === `chatgptbusiness_usage_based`
                        ? D
                          ? Oo(C)
                          : Do(C)
                        : Eo(C)),
      (F = No),
      t[45] !== C || t[46] !== ee
        ? ((I = ee
            ? { icon: (0, Vo.jsx)(C.SparkleIcon, { "aria-hidden": !0 }) }
            : void 0),
          (t[45] = C),
          (t[46] = ee),
          (t[47] = I))
        : (I = t[47]),
      (te = i),
      (ne = E),
      (R = D),
      (re = r),
      t[48] !== n || t[49] !== P
        ? ((z = P
            ? (0, Vo.jsx)(u, {
                id: `checkout.summary`,
                defaultMessage: `Order summary`,
                description: `Heading above the server-calculated checkout prices`,
              })
            : (0, Vo.jsx)(u, { ...n })),
          (t[48] = n),
          (t[49] = P),
          (t[50] = z))
        : (z = t[50]),
      (B = x && !i),
      (V =
        !i && x && w && (e === `pro` || e === `prolite` || e === `promax`)
          ? (0, Vo.jsx)(u, { ...jo.proColumn })
          : void 0),
      (ie = a?.map((e) =>
        (0, Vo.jsx)(
          Be,
          {
            surface: `checkout`,
            compact: x && !i,
            icon: (0, Vo.jsx)(Ee, {
              icon: e.icon,
              surface: `checkout`,
              compact: x && !i,
              dark: S,
            }),
            label: (0, Vo.jsx)(u, { ...e.label }),
          },
          e.label.id,
        ),
      )),
      (t[21] = r),
      (t[22] = C),
      (t[23] = l),
      (t[24] = P),
      (t[25] = S),
      (t[26] = ee),
      (t[27] = j),
      (t[28] = D),
      (t[29] = w),
      (t[30] = T),
      (t[31] = s),
      (t[32] = c),
      (t[33] = x),
      (t[34] = E),
      (t[35] = F),
      (t[36] = I),
      (t[37] = te),
      (t[38] = ne),
      (t[39] = R),
      (t[40] = re),
      (t[41] = z),
      (t[42] = B),
      (t[43] = V),
      (t[44] = ie));
  } else
    ((F = t[35]),
      (I = t[36]),
      (te = t[37]),
      (ne = t[38]),
      (R = t[39]),
      (re = t[40]),
      (z = t[41]),
      (B = t[42]),
      (V = t[43]),
      (ie = t[44]));
  let se =
      o.checkout_provider === `open_ai` &&
      o.experiments?.localize_kr_checkout_tax_labels === `treatment`,
    H = o.immediate_discount_settings ?? null,
    U;
  t[51] === o ? (U = t[52]) : ((U = le(o)), (t[51] = o), (t[52] = U));
  let W = E ? `wallet` : `default`,
    ce;
  t[53] !== a ||
  t[54] !== D ||
  t[55] !== A ||
  t[56] !== o.business_discount_target_seat_types ||
  t[57] !== O ||
  t[58] !== se ||
  t[59] !== H ||
  t[60] !== U ||
  t[61] !== W ||
  t[62] !== k
    ? ((ce = (0, Vo.jsx)(Or, {
        localizeKoreanTaxLabels: se,
        checkout: a,
        immediateDiscountSettings: H,
        businessSeatLineItems: U,
        businessDiscountTargetSeatTypes: o.business_discount_target_seat_types,
        showPremiumSeats: D,
        isRunningServerUpdate: A,
        showBalanceAdjustment: O,
        walletBalanceAllowed: k,
        useCompactSpacing: !1,
        spacingVariant: W,
      })),
      (t[53] = a),
      (t[54] = D),
      (t[55] = A),
      (t[56] = o.business_discount_target_seat_types),
      (t[57] = O),
      (t[58] = se),
      (t[59] = H),
      (t[60] = U),
      (t[61] = W),
      (t[62] = k),
      (t[63] = ce))
    : (ce = t[63]);
  let ue;
  t[64] !== i || t[65] !== ce
    ? ((ue = (0, Vo.jsxs)(Vo.Fragment, { children: [ce, i] })),
      (t[64] = i),
      (t[65] = ce),
      (t[66] = ue))
    : (ue = t[66]);
  let de;
  return (
    t[67] !== F ||
    t[68] !== n ||
    t[69] !== I ||
    t[70] !== te ||
    t[71] !== ne ||
    t[72] !== R ||
    t[73] !== re ||
    t[74] !== z ||
    t[75] !== B ||
    t[76] !== V ||
    t[77] !== ie ||
    t[78] !== ue
      ? ((de = (0, Vo.jsx)(F, {
          studentOffer: I,
          proUsageTiers: te,
          wallet: ne,
          premiumBusiness: R,
          businessPremiumDisclaimer: re,
          heading: z,
          compactFeatures: B,
          featureListLabel: V,
          features: ie,
          invoice: ue,
          children: n,
        })),
        (t[67] = F),
        (t[68] = n),
        (t[69] = I),
        (t[70] = te),
        (t[71] = ne),
        (t[72] = R),
        (t[73] = re),
        (t[74] = z),
        (t[75] = B),
        (t[76] = V),
        (t[77] = ie),
        (t[78] = ue),
        (t[79] = de))
      : (de = t[79]),
    de
  );
}
var Bo, Vo;
function Ho() {
  return (Ho = e(() => {
    ((Bo = A()),
      f(),
      ce(),
      Et(),
      z(),
      co(),
      ct(),
      Qe(),
      Ve(),
      Mo(),
      Xn(),
      Vr(),
      fa(),
      Ro(),
      (Vo = b()));
  }))();
}
function Uo(e) {
  let t = (0, Ko.c)(8),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ isDarkMode: i, className: n, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = i !== void 0 && i,
    o = `${V.root} ${V.modal} ${n ?? ``}`,
    s = a ? `dark` : `light`,
    c;
  return (
    t[4] !== r || t[5] !== o || t[6] !== s
      ? ((c = (0, $.jsx)(`div`, {
          ...r,
          className: o,
          "data-checkout-theme": s,
        })),
        (t[4] = r),
        (t[5] = o),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function Wo(e) {
  let t = (0, Ko.c)(31),
    {
      children: n,
      busy: r,
      onBack: i,
      backIcon: a,
      banner: o,
      title: s,
      homeLink: c,
      isDarkMode: l,
      standaloneCredit: d,
      embedded: f,
      proUsageTiers: p,
    } = e,
    m = r !== void 0 && r,
    h = l !== void 0 && l,
    g = d !== void 0 && d,
    _ = f !== void 0 && f,
    v = p !== void 0 && p;
  if (_) {
    let e = h ? `dark` : `light`,
      r;
    return (
      t[0] !== n || t[1] !== e
        ? ((r = (0, $.jsx)(`div`, {
            className: V.root,
            "data-checkout-theme": e,
            children: n,
          })),
          (t[0] = n),
          (t[1] = e),
          (t[2] = r))
        : (r = t[2]),
      r
    );
  }
  if (g) {
    let e = h ? `dark` : `light`,
      r;
    t[3] !== m || t[4] !== n || t[5] !== c || t[6] !== i
      ? ((r = (0, $.jsx)(ir, {
          homeLink: c,
          onClose: i,
          busy: m,
          children: n,
        })),
        (t[3] = m),
        (t[4] = n),
        (t[5] = c),
        (t[6] = i),
        (t[7] = r))
      : (r = t[7]);
    let a;
    return (
      t[8] !== e || t[9] !== r
        ? ((a = (0, $.jsx)(`div`, {
            className: `${V.root} h-full overflow-y-auto`,
            "data-checkout-theme": e,
            children: r,
          })),
          (t[8] = e),
          (t[9] = r),
          (t[10] = a))
        : (a = t[10]),
      a
    );
  }
  let y = h ? `dark` : `light`,
    b = o != null,
    x;
  t[11] !== o || t[12] !== c || t[13] !== b
    ? ((x = (0, $.jsx)(sr, { homeLink: c, hasTopBanner: b, children: o })),
      (t[11] = o),
      (t[12] = c),
      (t[13] = b),
      (t[14] = x))
    : (x = t[14]);
  let S = o != null,
    C;
  t[15] === s
    ? (C = t[16])
    : ((C =
        s ??
        (0, $.jsx)(u, {
          id: `CheckoutRedesignPage.heading`,
          defaultMessage: `Configure your plan`,
          description: `Heading for the checkout page`,
        })),
      (t[15] = s),
      (t[16] = C));
  let w;
  t[17] !== a || t[18] !== m || t[19] !== i
    ? ((w = (0, $.jsx)(or, { disabled: m, onClick: i, children: a })),
      (t[17] = a),
      (t[18] = m),
      (t[19] = i),
      (t[20] = w))
    : (w = t[20]);
  let T;
  t[21] !== n || t[22] !== v || t[23] !== C || t[24] !== w || t[25] !== S
    ? ((T = (0, $.jsx)(cr, {
        proUsageTiers: v,
        hasTopBanner: S,
        title: C,
        backButton: w,
        children: n,
      })),
      (t[21] = n),
      (t[22] = v),
      (t[23] = C),
      (t[24] = w),
      (t[25] = S),
      (t[26] = T))
    : (T = t[26]);
  let E;
  return (
    t[27] !== T || t[28] !== y || t[29] !== x
      ? ((E = (0, $.jsxs)(`main`, {
          className: `${V.root} h-full overflow-y-auto bg-[var(--checkout-page-background)] text-[var(--checkout-text-primary)]`,
          "data-checkout-theme": y,
          children: [x, T],
        })),
        (t[27] = T),
        (t[28] = y),
        (t[29] = x),
        (t[30] = E))
      : (E = t[30]),
    E
  );
}
function Go(e) {
  let t = (0, Ko.c)(143),
    {
      children: n,
      creditPriceReview: r,
      beforeRenewal: i,
      paypalPromoGlowImages: a,
      paypalPromoOfferName: o,
      paypalPromoPricing: s,
      afterInvoice: c,
      checkout: l,
      session: d,
      trialDetails: f,
      trialIcons: p,
      offerIcons: m,
      includeTrialReminder: g,
      usePricingModalValueProps: _,
      quotePending: v,
      pending: y,
      disabled: b,
      error: x,
      formErrors: S,
      onSubmit: C,
      onBack: w,
      backIcon: T,
      homeLink: E,
      icons: D,
      Link: O,
      walletPaymentOptional: k,
      proliteEnabled: A,
      promaxEnabled: j,
      showBalanceAdjustment: M,
      walletBalanceAllowed: N,
      isDarkMode: P,
      premiumBusiness: F,
      premiumBusinessScreenSize: I,
      embedded: te,
      stickySummary: ne,
      savedPaymentConsentMode: R,
      autoReloadEnabled: z,
      subscribeLabel: B,
    } = e,
    V = _ !== void 0 && _,
    ie = v !== void 0 && v,
    se = b !== void 0 && b,
    U = D === void 0 ? Yn : D,
    W = k !== void 0 && k,
    ce = A !== void 0 && A,
    le = j !== void 0 && j,
    ue = M !== void 0 && M,
    de = N === void 0 || N,
    fe = P !== void 0 && P,
    G = F !== void 0 && F,
    pe = te !== void 0 && te,
    me = ne !== void 0 && ne,
    he = h(),
    ge = (0, qo.useId)(),
    _e;
  t[0] === d.checkout_kind
    ? (_e = t[1])
    : ((_e = ae(d.checkout_kind)), (t[0] = d.checkout_kind), (t[1] = _e));
  let K = _e,
    ve;
  t[2] !== l || t[3] !== d
    ? ((ve = ua(d, l)), (t[2] = l), (t[3] = d), (t[4] = ve))
    : (ve = t[4]);
  let ye = ve,
    be =
      !K &&
      le &&
      (d.plan_name === `chatgptprolite` ||
        d.plan_name === `chatgptpro` ||
        d.plan_name === `chatgptpromax`),
    xe = ye
      ? da.studentClaimFreeOffer
      : K || d.checkout_kind === L.CodexTeam
        ? H.buttonPurchase
        : be
          ? Tt.upgradeToPro
          : H.buttonSubscribe,
    Se;
  t[5] !== l ||
  t[6] !== r ||
  t[7] !== he ||
  t[8] !== K ||
  t[9] !== d.checkout_kind ||
  t[10] !== xe ||
  t[11] !== B
    ? ((Se = r
        ? cn(he, re(l))
        : !K && d.checkout_kind !== L.CodexTeam && B != null
          ? B
          : he.formatMessage(xe)),
      (t[5] = l),
      (t[6] = r),
      (t[7] = he),
      (t[8] = K),
      (t[9] = d.checkout_kind),
      (t[10] = xe),
      (t[11] = B),
      (t[12] = Se))
    : (Se = t[12]);
  let Ce = Se,
    we;
  t[13] === l.discountAmounts?.[0]?.displayName
    ? (we = t[14])
    : ((we = l.discountAmounts?.[0]?.displayName?.trim()),
      (t[13] = l.discountAmounts?.[0]?.displayName),
      (t[14] = we));
  let Te = we,
    Ee = K || G || W,
    De;
  t[15] !== O ||
  t[16] !== z ||
  t[17] !== l ||
  t[18] !== s ||
  t[19] !== G ||
  t[20] !== R ||
  t[21] !== d ||
  t[22] !== Ee ||
  t[23] !== f ||
  t[24] !== W
    ? ((De = (0, $.jsx)(qa, {
        checkout: l,
        session: d,
        trialDetails: f,
        paypalPromoPricing: s,
        savedPaymentConsentMode: R,
        autoReloadEnabled: z,
        showPremiumSeats: G,
        Link: O,
        walletPaymentOptional: W,
        disableHorizontalPadding: Ee,
      })),
      (t[15] = O),
      (t[16] = z),
      (t[17] = l),
      (t[18] = s),
      (t[19] = G),
      (t[20] = R),
      (t[21] = d),
      (t[22] = Ee),
      (t[23] = f),
      (t[24] = W),
      (t[25] = De))
    : (De = t[25]);
  let Oe = De;
  if (
    d.entry_point === `paypal_promo_checkout` &&
    (d.checkout_kind == null || d.checkout_kind === L.Standard)
  ) {
    let e = s?.taxPercent,
      r;
    t[26] !== l || t[27] !== f.isFirstMonthFreeTrial
      ? ((r = yt(l, f.isFirstMonthFreeTrial)),
        (t[26] = l),
        (t[27] = f.isFirstMonthFreeTrial),
        (t[28] = r))
      : (r = t[28]);
    let i;
    return (
      t[29] !== O ||
      t[30] !== l ||
      t[31] !== n ||
      t[32] !== se ||
      t[33] !== Oe ||
      t[34] !== x ||
      t[35] !== fe ||
      t[36] !== m ||
      t[37] !== w ||
      t[38] !== C ||
      t[39] !== a ||
      t[40] !== o ||
      t[41] !== y ||
      t[42] !== ie ||
      t[43] !== d ||
      t[44] !== e ||
      t[45] !== r
        ? ((i = (0, $.jsx)(oa, {
            glowImages: a,
            taxPercent: e,
            offerName: o,
            checkout: l,
            session: d,
            isFirstMonthFree: r,
            disclosure: Oe,
            error: x,
            pending: y,
            quotePending: ie,
            disabled: se,
            onSubmit: C,
            onBack: w,
            isDarkMode: fe,
            Link: O,
            offerIcons: m,
            children: n,
          })),
          (t[29] = O),
          (t[30] = l),
          (t[31] = n),
          (t[32] = se),
          (t[33] = Oe),
          (t[34] = x),
          (t[35] = fe),
          (t[36] = m),
          (t[37] = w),
          (t[38] = C),
          (t[39] = a),
          (t[40] = o),
          (t[41] = y),
          (t[42] = ie),
          (t[43] = d),
          (t[44] = e),
          (t[45] = r),
          (t[46] = i))
        : (i = t[46]),
      i
    );
  }
  let ke;
  t[47] !== ye || t[48] !== d.plan_name || t[49] !== f
    ? ((ke = ye
        ? (0, $.jsx)(u, { ...da.pageHeading })
        : f.isFreeTrial
          ? (0, $.jsx)(u, { ...kt(oe(d.plan_name)) })
          : void 0),
      (t[47] = ye),
      (t[48] = d.plan_name),
      (t[49] = f),
      (t[50] = ke))
    : (ke = t[50]);
  let Ae;
  t[51] !== O || t[52] !== m || t[53] !== Te
    ? ((Ae = Te
        ? (0, $.jsx)(Yt, {
            announce: !0,
            Icon: m.Sparkle,
            TermsArrow: m.ArrowRight,
            Link: O,
            offer: (0, $.jsx)(u, {
              ...At.offerApplied,
              values: { offerName: Te },
            }),
          })
        : void 0),
      (t[51] = O),
      (t[52] = m),
      (t[53] = Te),
      (t[54] = Ae))
    : (Ae = t[54]);
  let je;
  t[55] === d.checkout_kind
    ? (je = t[56])
    : ((je =
        d.checkout_kind == null || d.checkout_kind === L.Standard
          ? {}
          : void 0),
      (t[55] = d.checkout_kind),
      (t[56] = je));
  let Me = K ? void 0 : be ? `pro-usage` : W ? `wallet` : `standard`,
    Ne = K ? `credit` : `standard`,
    Pe;
  t[57] !== se || t[58] !== C || t[59] !== y
    ? ((Pe = (e) => {
        (e.preventDefault(), !y && !se && C());
      }),
      (t[57] = se),
      (t[58] = C),
      (t[59] = y),
      (t[60] = Pe))
    : (Pe = t[60]);
  let Fe = `flex min-w-0 flex-col ${K ? `gap-8` : `gap-6`}`,
    Ie;
  t[61] === d.checkout_kind
    ? (Ie = t[62])
    : ((Ie =
        d.checkout_kind === L.RateLimitReset
          ? (0, $.jsx)(`p`, {
              className: `text-token-text-secondary text-sm`,
              children: (0, $.jsx)(u, {
                id: `chatgpt.codex.rate_limit_reset.checkout.product.description.next_weekly_reset`,
                defaultMessage: `Your usage limits will reset immediately. Your next weekly reset will change to 7 days after your next Codex or ChatGPT Work message.`,
                description: `Supporting text beneath Usage limit reset in checkout, shown before a customer buys a one-time reset. Reassures the customer that usage limits reset immediately and explains that their next weekly reset will occur seven days after their next message in Codex or ChatGPT Work. ChatGPT Work is a product name, not generic employment or the verb work.`,
              }),
            })
          : null),
      (t[61] = d.checkout_kind),
      (t[62] = Ie));
  let Le;
  t[63] !== l || t[64] !== r
    ? ((Le = r
        ? (0, $.jsx)(an, { previousPrice: r, currentCreditPrice: re(l) })
        : null),
      (t[63] = l),
      (t[64] = r),
      (t[65] = Le))
    : (Le = t[65]);
  let Re;
  t[66] !== n || t[67] !== y || t[68] !== Fe || t[69] !== Ie || t[70] !== Le
    ? ((Re = (0, $.jsxs)(`div`, {
        className: Fe,
        inert: y,
        children: [Ie, Le, n],
      })),
      (t[66] = n),
      (t[67] = y),
      (t[68] = Fe),
      (t[69] = Ie),
      (t[70] = Le),
      (t[71] = Re))
    : (Re = t[71]);
  let ze;
  t[72] !== x ||
  t[73] !== S ||
  t[74] !== ge ||
  t[75] !== je ||
  t[76] !== Me ||
  t[77] !== Ne ||
  t[78] !== Pe ||
  t[79] !== Re
    ? ((ze = (0, $.jsxs)(qt, {
        id: ge,
        errors: S,
        endAnchor: je,
        pageVariant: Me,
        spacing: Ne,
        onSubmit: Pe,
        children: [Re, x],
      })),
      (t[72] = x),
      (t[73] = S),
      (t[74] = ge),
      (t[75] = je),
      (t[76] = Me),
      (t[77] = Ne),
      (t[78] = Pe),
      (t[79] = Re),
      (t[80] = ze))
    : (ze = t[80]);
  let Be = G ? Oe : void 0,
    Ve;
  t[81] !== K || t[82] !== be || t[83] !== G || t[84] !== W
    ? ((Ve = ti({
        modalCredit: !1,
        standaloneCredit: K,
        walletOptional: W,
        proUsageTiers: be,
        payPalPromo: !1,
        premiumBusiness: G,
      })),
      (t[81] = K),
      (t[82] = be),
      (t[83] = G),
      (t[84] = W),
      (t[85] = Ve))
    : (Ve = t[85]);
  let He = y || se,
    Ue = y || ie,
    We;
  t[86] !== K || t[87] !== y || t[88] !== ie || t[89] !== Ce || t[90] !== p
    ? ((We =
        y || ie
          ? (0, $.jsx)(ee, {})
          : (0, $.jsxs)($.Fragment, {
              children: [
                K ? (0, $.jsx)(p.LockKeyHoleIcon, { "aria-hidden": !0 }) : null,
                (0, $.jsx)(`span`, { children: Ce }),
              ],
            })),
      (t[86] = K),
      (t[87] = y),
      (t[88] = ie),
      (t[89] = Ce),
      (t[90] = p),
      (t[91] = We))
    : (We = t[91]);
  let Ge;
  t[92] !== ge ||
  t[93] !== Ce ||
  t[94] !== Ve ||
  t[95] !== He ||
  t[96] !== Ue ||
  t[97] !== We
    ? ((Ge = (0, $.jsx)(`div`, {
        className: `flex flex-col gap-3`,
        children: (0, $.jsx)(ci, {
          className: Ve,
          type: `submit`,
          form: ge,
          disabled: He,
          "aria-busy": Ue,
          "aria-label": Ce,
          children: We,
        }),
      })),
      (t[92] = ge),
      (t[93] = Ce),
      (t[94] = Ve),
      (t[95] = He),
      (t[96] = Ue),
      (t[97] = We),
      (t[98] = Ge))
    : (Ge = t[98]);
  let Ke;
  t[99] !== c ||
  t[100] !== l ||
  t[101] !== U ||
  t[102] !== g ||
  t[103] !== fe ||
  t[104] !== G ||
  t[105] !== ce ||
  t[106] !== le ||
  t[107] !== ie ||
  t[108] !== d ||
  t[109] !== ue ||
  t[110] !== Be ||
  t[111] !== Ge ||
  t[112] !== f ||
  t[113] !== p ||
  t[114] !== V ||
  t[115] !== de ||
  t[116] !== W
    ? ((Ke = (0, $.jsx)(zo, {
        checkout: l,
        afterInvoice: c,
        session: d,
        trialDetails: f,
        trialIcons: p,
        includeTrialReminder: g,
        usePricingModalValueProps: V,
        isDarkMode: fe,
        icons: U,
        proliteEnabled: ce,
        promaxEnabled: le,
        premiumBusiness: G,
        showBalanceAdjustment: ue,
        walletBalanceAllowed: de,
        quotePending: ie,
        walletPaymentOptional: W,
        disclosure: Be,
        children: Ge,
      })),
      (t[99] = c),
      (t[100] = l),
      (t[101] = U),
      (t[102] = g),
      (t[103] = fe),
      (t[104] = G),
      (t[105] = ce),
      (t[106] = le),
      (t[107] = ie),
      (t[108] = d),
      (t[109] = ue),
      (t[110] = Be),
      (t[111] = Ge),
      (t[112] = f),
      (t[113] = p),
      (t[114] = V),
      (t[115] = de),
      (t[116] = W),
      (t[117] = Ke))
    : (Ke = t[117]);
  let qe = !G && Oe,
    Je;
  t[118] !== i || t[119] !== Ke || t[120] !== qe
    ? ((Je = (0, $.jsxs)($.Fragment, { children: [Ke, i, qe] })),
      (t[118] = i),
      (t[119] = Ke),
      (t[120] = qe),
      (t[121] = Je))
    : (Je = t[121]);
  let Ye;
  t[122] !== K ||
  t[123] !== be ||
  t[124] !== G ||
  t[125] !== I ||
  t[126] !== me ||
  t[127] !== ze ||
  t[128] !== Je ||
  t[129] !== W
    ? ((Ye = (0, $.jsx)(lr, {
        proUsageTiers: be,
        standaloneCredit: K,
        wallet: W,
        premiumBusiness: G,
        premiumBusinessScreenSize: I,
        stickySummary: me,
        form: ze,
        summary: Je,
      })),
      (t[122] = K),
      (t[123] = be),
      (t[124] = G),
      (t[125] = I),
      (t[126] = me),
      (t[127] = ze),
      (t[128] = Je),
      (t[129] = W),
      (t[130] = Ye))
    : (Ye = t[130]);
  let Xe;
  return (
    t[131] !== T ||
    t[132] !== pe ||
    t[133] !== E ||
    t[134] !== K ||
    t[135] !== fe ||
    t[136] !== be ||
    t[137] !== w ||
    t[138] !== y ||
    t[139] !== ke ||
    t[140] !== Ae ||
    t[141] !== Ye
      ? ((Xe = (0, $.jsx)(Wo, {
          proUsageTiers: be,
          standaloneCredit: K,
          embedded: pe,
          busy: y,
          title: ke,
          isDarkMode: fe,
          onBack: w,
          backIcon: T,
          homeLink: E,
          banner: Ae,
          children: Ye,
        })),
        (t[131] = T),
        (t[132] = pe),
        (t[133] = E),
        (t[134] = K),
        (t[135] = fe),
        (t[136] = be),
        (t[137] = w),
        (t[138] = y),
        (t[139] = ke),
        (t[140] = Ae),
        (t[141] = Ye),
        (t[142] = Xe))
      : (Xe = t[142]),
    Xe
  );
}
var Ko, qo, $;
function Jo() {
  return (Jo = e(() => {
    ((Ko = A()),
      (qo = y()),
      f(),
      Et(),
      z(),
      en(),
      on(),
      fn(),
      R(),
      Xn(),
      pr(),
      la(),
      vt(),
      B(),
      fa(),
      Za(),
      Ho(),
      mi(),
      I(),
      ($ = b()));
  }))();
}
function Yo(e) {
  window.location.assign(e);
}
function Xo() {
  return (Xo = e(() => {}))();
}
function Zo(e) {
  return es.safeParse(e).data?.[me];
}
var Qo, $o, es;
function ts() {
  return (ts = e(() => {
    (K(),
      _e(),
      (Qo = ge({
        [G]: he(ye).optional(),
        "account-payment-modal-cta-target": ge({
          ctaTab: he([`personal`, `business`]).optional(),
          highlightPlan: he([
            `go`,
            `plus`,
            `pro`,
            `prolite`,
            `team`,
          ]).optional(),
        }).optional(),
        "account-payment-modal-open-from-location": ve().optional(),
      })),
      ($o = ge({
        pathname: ve().refine((e) => ie(e) && !/[?#]/u.test(e)),
        search: fe([pe(``), ve().startsWith(`?`)]).optional(),
        hash: fe([pe(``), ve().startsWith(`#`)]).optional(),
        state: Qo.optional(),
      })),
      (es = ge({ [me]: $o })));
  }))();
}
function ns(e) {
  let t = Zo(e);
  if (t?.hash !== `#pricing`) return t;
  let n = new URLSearchParams(t.search),
    r = t.state?.[`account-payment-modal-cta-target`];
  (r?.ctaTab != null && n.set(`cta_tab`, r.ctaTab),
    r?.highlightPlan != null && n.set(`highlight_plan`, r.highlightPlan));
  let i = n.toString();
  return {
    ...se({ pathname: t.pathname, search: i === `` ? `` : `?${i}` }),
    state: t.state,
  };
}
function rs(e, t, n, r) {
  r == null
    ? n == null
      ? e.get(d)
        ? t(-1)
        : t(se(), { replace: !0 })
      : `key` in n
        ? o(e, t, n)
        : t(n, { state: n.state, replace: !0 })
    : t(r, { replace: !0 });
}
function is() {
  return (is = e(() => {
    (ts(), te(), l());
  }))();
}
function as(e) {
  let t = (0, cs.c)(20),
    {
      children: n,
      busy: r,
      returnPath: i,
      presentation: o,
      onBack: s,
      documentReturnPath: c,
    } = e,
    l = r !== void 0 && r,
    u = E(a),
    d = C(),
    f = D(),
    p = f.state?.checkoutReturnLocation,
    m = j(`/`),
    h;
  if (t[0] !== f.search || t[1] !== i || t[2] !== m) {
    let e = new URL(m, window.location.origin);
    ((h = i ?? U(f.search, e)),
      (t[0] = f.search),
      (t[1] = i),
      (t[2] = m),
      (t[3] = h));
  } else h = t[3];
  let g = h,
    _ = M();
  if (o != null) {
    let e;
    return (
      t[4] === n
        ? (e = t[5])
        : ((e = (0, ls.jsx)(ls.Fragment, { children: n })),
          (t[4] = n),
          (t[5] = e)),
      e
    );
  }
  let v;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, ls.jsx)(ss, {})), (t[6] = v))
    : (v = t[6]);
  let y = !!_,
    b;
  t[7] !== g ||
  t[8] !== c ||
  t[9] !== f.state ||
  t[10] !== d ||
  t[11] !== s ||
  t[12] !== p ||
  t[13] !== u
    ? ((b =
        s ??
        (() => {
          c == null ? rs(u, d, p ?? ns(f.state), g) : Yo(c);
        })),
      (t[7] = g),
      (t[8] = c),
      (t[9] = f.state),
      (t[10] = d),
      (t[11] = s),
      (t[12] = p),
      (t[13] = u),
      (t[14] = b))
    : (b = t[14]);
  let x;
  return (
    t[15] !== l || t[16] !== n || t[17] !== y || t[18] !== b
      ? ((x = (0, ls.jsx)(Wo, {
          homeLink: v,
          busy: l,
          isDarkMode: y,
          onBack: b,
          children: n,
        })),
        (t[15] = l),
        (t[16] = n),
        (t[17] = y),
        (t[18] = b),
        (t[19] = x))
      : (x = t[19]),
    x
  );
}
function os(e) {
  let t = (0, cs.c)(9),
    { error: n, onRetry: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, ls.jsx)(u, {
        id: `checkout.failed`,
        defaultMessage: `Checkout could not be completed. Please try again.`,
        description: `Error in subscription checkout when a request fails; no payment success is implied`,
      })),
      (t[0] = i))
    : (i = t[0]);
  let a = i;
  if (n instanceof St) a = n.message;
  else if (n instanceof T && n.errorCode === `plan_not_available`) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, ls.jsx)(u, { ...H.planNotAvailable })), (t[1] = e))
      : (e = t[1]),
      (a = e));
  }
  let o;
  t[2] === a
    ? (o = t[3])
    : ((o = (0, ls.jsx)(`p`, {
        role: `alert`,
        className: `text-sm text-danger`,
        children: a,
      })),
      (t[2] = a),
      (t[3] = o));
  let s;
  t[4] === r
    ? (s = t[5])
    : ((s =
        r == null
          ? null
          : (0, ls.jsx)(c, {
              color: `secondary`,
              onClick: r,
              children: (0, ls.jsx)(u, {
                id: `checkout.retry`,
                defaultMessage: `Retry`,
                description: `Retry a failed subscription checkout request`,
              }),
            })),
      (t[4] = r),
      (t[5] = s));
  let l;
  return (
    t[6] !== o || t[7] !== s
      ? ((l = (0, ls.jsxs)(O, { children: [o, s] })),
        (t[6] = o),
        (t[7] = s),
        (t[8] = l))
      : (l = t[8]),
    l
  );
}
function ss() {
  let e = (0, cs.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, ls.jsx)(m, {
          to: `/`,
          className: `w-fit border-none p-0`,
          children: (0, ls.jsx)(ar, {}),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var cs, ls;
function us() {
  return (us = e(() => {
    ((cs = A()),
      R(),
      Jo(),
      pr(),
      x(),
      f(),
      g(),
      p(),
      _(),
      W(),
      s(),
      v(),
      w(),
      bt(),
      is(),
      (ls = b()));
  }))();
}
export {
  Vt as $,
  qi as A,
  mi as B,
  Ha as C,
  ba as D,
  Oa as E,
  ci as F,
  dn as G,
  Vr as H,
  ii as I,
  fn as J,
  sn as K,
  ri as L,
  li as M,
  Qr as N,
  Bi as O,
  pi as P,
  Bt as Q,
  ei as R,
  Za as S,
  Ia as T,
  un as U,
  Or as V,
  ln as W,
  on as X,
  an as Y,
  Ht as Z,
  io as _,
  ns as a,
  Mt as at,
  Qa as b,
  Yo as c,
  Go as d,
  Wt as et,
  Jo as f,
  no as g,
  to as h,
  us as i,
  en as it,
  ai as j,
  Vi as k,
  Xo as l,
  co as m,
  ss as n,
  Kt as nt,
  is as o,
  Rt as ot,
  ao as p,
  cn as q,
  as as r,
  Jt as rt,
  rs as s,
  Lt as st,
  os as t,
  zt as tt,
  Uo as u,
  $a as v,
  Fa as w,
  qa as x,
  eo as y,
  ti as z,
};
//# sourceMappingURL=shell-c29543a27c93.js.map
