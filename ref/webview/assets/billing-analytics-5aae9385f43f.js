import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $dn as n,
  $x as r,
  Atn as i,
  BT as a,
  Bb as o,
  DT as s,
  Din as c,
  Dqt as l,
  Dtn as u,
  Dy as d,
  Ejt as f,
  Ey as p,
  FG as m,
  FT as h,
  Fy as g,
  GJt as _,
  Gi as v,
  Gjt as y,
  Gx as b,
  HMt as x,
  Hcn as S,
  Hdn as C,
  IT as w,
  Ji as T,
  KJt as E,
  KNt as D,
  Ki as O,
  LE as k,
  Ldn as A,
  ME as j,
  MLt as M,
  Ndn as N,
  Nin as P,
  Ny as F,
  O5t as I,
  Oin as L,
  Otn as R,
  PE as z,
  PG as B,
  Q3 as V,
  Q4 as H,
  QT as ee,
  Qi as te,
  RE as ne,
  Rdn as re,
  Rin as ie,
  Sdn as ae,
  Sin as oe,
  Stn as se,
  Tdn as ce,
  Ty as le,
  UJt as ue,
  Ucn as U,
  Ux as de,
  WJt as fe,
  WMt as pe,
  Wdn as me,
  Wjt as he,
  XT as ge,
  X_t as _e,
  Xi as W,
  Yi as ve,
  ZA as G,
  ZG as ye,
  Z_t as be,
  Zi as xe,
  _7t as Se,
  _dn as K,
  a5 as Ce,
  ajt as we,
  cC as Te,
  cfn as Ee,
  cjt as De,
  dYt as Oe,
  eln as ke,
  f7t as Ae,
  jLt as je,
  jT as Me,
  k7t as Ne,
  kQt as Pe,
  kjt as Fe,
  ktn as Ie,
  ky as q,
  nE as Le,
  oC as Re,
  pC as ze,
  pFt as Be,
  qi as Ve,
  rE as He,
  sfn as Ue,
  uYt as We,
  udn as Ge,
  vA as Ke,
  vYt as qe,
  vtt as Je,
  win as Ye,
  xtn as Xe,
  zT as Ze,
  zb as Qe,
} from "./app-shared-122c56612a72.js";
import {
  $d as $e,
  B0t as et,
  GD as tt,
  GY as nt,
  HD as rt,
  Hpt as it,
  Ju as at,
  PMn as ot,
  Vpt as st,
  XS as J,
  ZS as ct,
  dW as lt,
  ef as ut,
  fW as dt,
  iX as ft,
  oHt as pt,
  q0t as mt,
  qY as ht,
  qu as gt,
  rX as _t,
} from "./app-initial-69cd8dbddec5.js";
import { c as vt, s as yt } from "./CartesianChart-d350b184fff1.js";
import { n as bt, t as xt } from "./Tooltip-406cb5a54924.js";
import {
  a as St,
  c as Ct,
  i as wt,
  n as Tt,
  o as Et,
  r as Dt,
  s as Ot,
  t as kt,
} from "./BarChart-afdbf64c2349.js";
import { n as At, t as jt } from "./Line-df6d5b020ebc.js";
import {
  _ as Mt,
  a as Nt,
  c as Pt,
  d as Ft,
  f as It,
  g as Lt,
  h as Rt,
  i as zt,
  l as Bt,
  m as Vt,
  n as Ht,
  o as Ut,
  p as Wt,
  r as Gt,
  t as Kt,
  u as qt,
} from "./activity-chart-5732e61aa408.js";
import { n as Jt, t as Yt } from "./settings-loading-row-6008cab4f8c4.js";
import { a as Xt, r as Zt } from "./visualization-theme-5e6eb0bf8790.js";
import {
  n as Qt,
  r as $t,
  t as en,
} from "./thread-usage-breakdown-ff84f0809f16.js";
import {
  a as tn,
  c as nn,
  d as rn,
  i as an,
  l as on,
  n as sn,
  o as cn,
  s as ln,
  t as un,
  u as dn,
} from "./queries-4aa8d8ccb785.js";
import {
  A as fn,
  C as pn,
  F as mn,
  I as hn,
  L as gn,
  M as _n,
  N as vn,
  O as yn,
  P as bn,
  S as xn,
  _ as Sn,
  a as Cn,
  b as wn,
  c as Tn,
  d as En,
  f as Dn,
  g as On,
  h as kn,
  i as An,
  j as jn,
  k as Mn,
  m as Nn,
  o as Pn,
  p as Fn,
  r as In,
  s as Ln,
  t as Rn,
  u as zn,
  x as Bn,
  y as Vn,
} from "./settings-analytics-telemetry-8d6060396cb5.js";
var Hn, Un, Wn;
function Gn() {
  return (Gn = e(() => {
    (Ae(),
      fe(),
      G(),
      E(),
      D(),
      y(),
      (Hn = 100),
      (Un = 2592e6),
      (Wn = Ne(_, ({ accountId: e, userId: t }, { get: n, scope: r }) => {
        let i = n(Ke, l);
        return {
          enabled: i != null,
          queryKey: [`top-consuming-chats`, e, t, l],
          queryFn: async ({ signal: e }) => {
            if (i == null) throw Error(`App Server is unavailable`);
            let t = (Date.now() - Un) / 1e3,
              n = [],
              a = new Set(),
              o = null;
            do {
              e.throwIfAborted();
              let i = await ue(r, l).sendRequest(
                `thread/list`,
                {
                  archived: !1,
                  cursor: o,
                  limit: Hn,
                  modelProviders: null,
                  sortKey: `updated_at`,
                  useStateDbOnly: !0,
                },
                { priority: `background`, source: `thread_list` },
              );
              e.throwIfAborted();
              let s = i.nextCursor;
              if (s != null && a.has(s))
                throw Error(`App Server repeated a thread list cursor`);
              let c = i.data.filter((e) => e.updatedAt >= t);
              if ((n.push(...c), c.length < i.data.length)) break;
              (s != null && a.add(s), (o = s));
            } while (o != null);
            return n;
          },
          refetchInterval: he.ONE_MINUTE,
          retry: !1,
          staleTime: he.ONE_MINUTE,
        };
      })));
  }))();
}
function Kn(e) {
  let t = (0, Zn.c)(48),
    { accountId: n, isUsdWorkspace: r, isPolling: i, userId: a } = e,
    o = r !== void 0 && r,
    s = i === void 0 || i,
    [c, l] = (0, Qn.useState)(!1),
    [u, f] = (0, Qn.useState)(!1),
    p;
  t[0] !== n || t[1] !== a
    ? ((p = { accountId: n, userId: a }), (t[0] = n), (t[1] = a), (t[2] = p))
    : (p = t[2]);
  let m = s || !c,
    h;
  t[3] === m ? (h = t[4]) : ((h = { enabled: m }), (t[3] = m), (t[4] = h));
  let {
      data: g,
      isError: _,
      isLoading: v,
      isSuccess: y,
      refetch: b,
    } = Se(Wn, p, h),
    x = o ? `usd` : `credit`,
    S;
  t[5] === g ? (S = t[6]) : ((S = g?.map(Yn) ?? []), (t[5] = g), (t[6] = S));
  let C;
  t[7] !== n || t[8] !== x || t[9] !== S
    ? ((C = { accountId: n, balanceUnit: x, conversationIds: S }),
      (t[7] = n),
      (t[8] = x),
      (t[9] = S),
      (t[10] = C))
    : (C = t[10]);
  let w = s || !u,
    T;
  t[11] === w ? (T = t[12]) : ((T = { enabled: w }), (t[11] = w), (t[12] = T));
  let {
    data: E,
    isError: D,
    isLoading: O,
    isSuccess: k,
    refetch: A,
  } = Se(ht, C, T);
  (!c && (y || _) && l(!0), !u && (_ || (y && (k || D))) && f(!0));
  let [N, L] = (0, Qn.useState)(!1),
    R,
    z,
    B,
    V,
    H,
    ee,
    te;
  if (
    t[13] !== _ ||
    t[14] !== v ||
    t[15] !== D ||
    t[16] !== O ||
    t[17] !== o ||
    t[18] !== g ||
    t[19] !== b ||
    t[20] !== A ||
    t[21] !== N ||
    t[22] !== E
  ) {
    te = g
      ?.flatMap((e) => {
        let t = E?.get(e.id);
        return t == null
          ? []
          : [{ conversationId: I(e.id), title: M(e, je), usage: t }];
      })
      .sort((e, t) =>
        o
          ? (t.usage.costUsd ?? 0) - (e.usage.costUsd ?? 0)
          : t.usage.creditsUsed - e.usage.creditsUsed,
      );
    let e = v || (g != null && g.length > 0 && O),
      n =
        _ ||
        D ||
        (g != null && g.length > 0 && (E == null || te?.length === 0)),
      r = o || (te?.some(Jn) ?? !1);
    B = J;
    let i;
    (t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Y.jsx)(P, {
          id: `settings.usage.topConsumingChats.title`,
          defaultMessage: `Top chats`,
          description: `Title for the highest-usage Work and Codex chats`,
        })),
        (t[30] = i))
      : (i = t[30]),
      t[31] === o
        ? (ee = t[32])
        : ((ee = (0, Y.jsx)(J.Header, {
            title: i,
            subtitle: o
              ? (0, Y.jsx)(P, {
                  id: `settings.usage.topConsumingChats.usdSubtitle`,
                  defaultMessage: `Work and Codex chats active in the last 30 days ranked by lifetime spend`,
                  description: `Explains that recently active Work and Codex chats are ranked by their native USD spend`,
                })
              : (0, Y.jsx)(P, {
                  id: `settings.usage.topConsumingChats.subtitle`,
                  defaultMessage: `Work and Codex chats active in the last 30 days ranked by lifetime credits`,
                  description: `Explains that recently active Work and Codex chats are ranked by lifetime credit usage`,
                }),
          })),
          (t[31] = o),
          (t[32] = ee)),
      (z = J.Content),
      (H = `gap-3`),
      (R = le),
      (V = e
        ? (0, Y.jsx)(Yt, {
            children: (0, Y.jsx)(P, {
              id: `settings.usage.topConsumingChats.loading`,
              defaultMessage: `Loading task usage…`,
              description: `Loading state while fetching the highest-credit Codex tasks`,
            }),
          })
        : n
          ? (0, Y.jsx)(F, {
              label: (0, Y.jsx)(P, {
                id: `settings.usage.topConsumingChats.error`,
                defaultMessage: `Could not load task usage`,
                description: `Error state when recent Codex task usage cannot be loaded`,
              }),
              control: (0, Y.jsx)(j, {
                color: `secondary`,
                size: `toolbar`,
                onClick: () => {
                  _ ? b() : A();
                },
                children: (0, Y.jsx)(P, {
                  id: `settings.usage.topConsumingChats.retry`,
                  defaultMessage: `Retry`,
                  description: `Retry button for loading top consuming Codex tasks`,
                }),
              }),
            })
          : te == null || te.length === 0
            ? (0, Y.jsx)($e, {
                layout: `settings-row`,
                children: (0, Y.jsx)(P, {
                  id: `settings.usage.topConsumingChats.empty`,
                  defaultMessage: `No thread activity during this period`,
                  description: `Empty state when no Codex thread has recorded activity during the displayed usage period`,
                }),
              })
            : (0, Y.jsxs)(`div`, {
                className: `${d} pb-2`,
                children: [
                  (0, Y.jsxs)(`div`, {
                    className: `grid h-[37px] grid-cols-[minmax(0,1fr)_6rem_6rem] items-center gap-2 px-4 text-xs leading-4 font-medium text-secondary after:hidden`,
                    children: [
                      (0, Y.jsx)(`span`, {
                        className: r && !o ? void 0 : `col-span-2`,
                        children: (0, Y.jsx)(P, {
                          id: `settings.usage.topConsumingChats.chatColumn`,
                          defaultMessage: `Chat`,
                          description: `Column heading for the title of a high-usage Codex chat`,
                        }),
                      }),
                      r
                        ? (0, Y.jsx)(`span`, {
                            className: `text-end`,
                            children: o
                              ? (0, Y.jsx)(P, {
                                  id: `settings.usage.topConsumingChats.nativeSpendColumn`,
                                  defaultMessage: `Spent`,
                                  description: `Column heading for native US dollar spend on a Codex chat`,
                                })
                              : (0, Y.jsx)(P, {
                                  id: `settings.usage.topConsumingChats.estimatedSpendColumn`,
                                  defaultMessage: `Est. $ spent`,
                                  description: `Column heading for estimated US dollars spent on a Codex chat`,
                                }),
                          })
                        : null,
                      o
                        ? null
                        : (0, Y.jsx)(`span`, {
                            className: `text-end`,
                            children: (0, Y.jsx)(P, {
                              id: `settings.usage.topConsumingChats.creditsColumn`,
                              defaultMessage: `Credits used`,
                              description: `Column heading for the lifetime credits used by a Codex chat`,
                            }),
                          }),
                    ],
                  }),
                  te
                    .slice(0, N ? void 0 : $n)
                    .map((e) =>
                      (0, Y.jsx)(
                        Xn,
                        { isUsdWorkspace: o, showEstimatedSpend: r, task: e },
                        e.conversationId,
                      ),
                    ),
                ],
              })),
      (t[13] = _),
      (t[14] = v),
      (t[15] = D),
      (t[16] = O),
      (t[17] = o),
      (t[18] = g),
      (t[19] = b),
      (t[20] = A),
      (t[21] = N),
      (t[22] = E),
      (t[23] = R),
      (t[24] = z),
      (t[25] = B),
      (t[26] = V),
      (t[27] = H),
      (t[28] = ee),
      (t[29] = te));
  } else
    ((R = t[23]),
      (z = t[24]),
      (B = t[25]),
      (V = t[26]),
      (H = t[27]),
      (ee = t[28]),
      (te = t[29]));
  let ne;
  t[33] !== R || t[34] !== V
    ? ((ne = (0, Y.jsx)(R, { children: V })),
      (t[33] = R),
      (t[34] = V),
      (t[35] = ne))
    : (ne = t[35]);
  let re;
  t[36] !== N || t[37] !== te
    ? ((re =
        te != null && te.length > $n
          ? (0, Y.jsx)(j, {
              color: `secondary`,
              className: `self-start`,
              size: `compact`,
              onClick: () => {
                L(qn);
              },
              children: N
                ? (0, Y.jsx)(P, {
                    id: `settings.usage.topConsumingChats.seeLess`,
                    defaultMessage: `See less`,
                    description: `Action to collapse the full list of top consuming Codex tasks`,
                  })
                : (0, Y.jsx)(P, {
                    id: `settings.usage.topConsumingChats.seeMore`,
                    defaultMessage: `See more`,
                    description: `Action to expand the full list of top consuming Codex tasks`,
                  }),
            })
          : null),
      (t[36] = N),
      (t[37] = te),
      (t[38] = re))
    : (re = t[38]);
  let ie;
  t[39] !== z || t[40] !== H || t[41] !== ne || t[42] !== re
    ? ((ie = (0, Y.jsxs)(z, { className: H, children: [ne, re] })),
      (t[39] = z),
      (t[40] = H),
      (t[41] = ne),
      (t[42] = re),
      (t[43] = ie))
    : (ie = t[43]);
  let ae;
  return (
    t[44] !== B || t[45] !== ee || t[46] !== ie
      ? ((ae = (0, Y.jsxs)(B, { children: [ee, ie] })),
        (t[44] = B),
        (t[45] = ee),
        (t[46] = ie),
        (t[47] = ae))
      : (ae = t[47]),
    ae
  );
}
function qn(e) {
  return !e;
}
function Jn(e) {
  let { usage: t } = e;
  return t.costUsd != null;
}
function Yn(e) {
  let { id: t } = e;
  return I(t);
}
function Xn(e) {
  let t = (0, Zn.c)(34),
    { isUsdWorkspace: n, showEstimatedSpend: r, task: i } = e,
    a = it(),
    o;
  t[0] === i.conversationId
    ? (o = t[1])
    : ((o = { hostId: l, threadId: i.conversationId }),
      (t[0] = i.conversationId),
      (t[1] = o));
  let s = Se(dt, o),
    c = (0, Qn.useRef)(null),
    u = (0, Qn.useRef)(null),
    d = (0, Qn.useRef)(!1),
    f = s ?? i.title,
    p;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () =>
        Array.from(
          u.current?.querySelectorAll(
            `button:not([disabled]):not([tabindex="-1"])`,
          ) ?? [],
        )),
      (t[2] = p))
    : (p = t[2]);
  let m = p,
    h;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (e) => {
        d.current = e;
      }),
      (t[3] = h))
    : (h = t[3]);
  let g;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (e) => {
        if (e.key === `Escape`) {
          (e.preventDefault(), c.current?.focus(), Le());
          return;
        }
        if (e.key !== `Tab`) return;
        let t = m(),
          n = t[0],
          r = t.at(-1);
        if (e.shiftKey && e.target === n) {
          (e.preventDefault(), c.current?.focus());
          return;
        }
        if (!e.shiftKey && e.target === r) {
          let t =
            c.current?.nextElementSibling ??
            c.current?.parentElement?.parentElement?.nextElementSibling;
          if (!(t instanceof HTMLButtonElement)) return;
          (e.preventDefault(), Le(), t.focus());
        }
      }),
      (t[4] = g))
    : (g = t[4]);
  let _;
  t[5] !== i.usage || t[6] !== f
    ? ((_ = (0, Y.jsx)(`div`, {
        ref: u,
        className: `w-96 max-w-full`,
        role: `presentation`,
        onKeyDown: g,
        children: (0, Y.jsx)(Qt, { title: f, usage: i.usage }),
      })),
      (t[5] = i.usage),
      (t[6] = f),
      (t[7] = _))
    : (_ = t[7]);
  let v;
  t[8] !== a || t[9] !== i.conversationId
    ? ((v = (e) => {
        (e.preventDefault(), Le(), a(i.conversationId));
      }),
      (t[8] = a),
      (t[9] = i.conversationId),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (e) => {
        if (e.key === `Escape` && d.current) {
          (e.preventDefault(), Le());
          return;
        }
        if (e.key !== `Tab` || e.shiftKey) return;
        let t = m()[0];
        t != null && (e.preventDefault(), t.focus());
      }),
      (t[11] = y))
    : (y = t[11]);
  let b = r && !n ? `flex min-w-0` : `col-span-2 flex min-w-0`,
    x;
  t[12] === f
    ? (x = t[13])
    : ((x =
        f ??
        (0, Y.jsx)(P, {
          id: `settings.usage.topConsumingChats.untitled`,
          defaultMessage: `Untitled task`,
          description: `Fallback label for a Codex task that does not have a title`,
        })),
      (t[12] = f),
      (t[13] = x));
  let S;
  t[14] === x
    ? (S = t[15])
    : ((S = (0, Y.jsx)(_t, {
        className: `min-w-0 flex-1 underline underline-offset-2`,
        animateOnGroupHover: !0,
        children: x,
      })),
      (t[14] = x),
      (t[15] = S));
  let C;
  t[16] !== S || t[17] !== b
    ? ((C = (0, Y.jsx)(`span`, { className: b, children: S })),
      (t[16] = S),
      (t[17] = b),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] !== n || t[20] !== r || t[21] !== i.usage
    ? ((w = r
        ? (0, Y.jsx)(`span`, {
            className: `text-end text-secondary`,
            children:
              i.usage.costUsd == null
                ? null
                : (0, Y.jsx)(Ye, {
                    value: i.usage.costUsd,
                    style: `currency`,
                    currency: `USD`,
                    maximumFractionDigits:
                      n && Math.abs(i.usage.costUsd) < 0.01 ? 6 : 2,
                  }),
          })
        : null),
      (t[19] = n),
      (t[20] = r),
      (t[21] = i.usage),
      (t[22] = w))
    : (w = t[22]);
  let T;
  t[23] !== n || t[24] !== i.usage
    ? ((T = n
        ? null
        : (0, Y.jsx)(`span`, {
            className: `text-end text-default`,
            children: (0, Y.jsx)(Ye, {
              value: i.usage.creditsUsed,
              maximumFractionDigits: 0,
            }),
          })),
      (t[23] = n),
      (t[24] = i.usage),
      (t[25] = T))
    : (T = t[25]);
  let E;
  t[26] !== C || t[27] !== w || t[28] !== T || t[29] !== v
    ? ((E = (0, Y.jsxs)(`button`, {
        className: `group grid h-[35px] w-full cursor-interaction grid-cols-[minmax(0,1fr)_6rem_6rem] items-center gap-2 px-4 text-start text-xs leading-4 select-none hover:bg-primary-ghost-hover not-last:hover:after:opacity-0 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring has-[+button:hover]:after:opacity-0`,
        type: `button`,
        onClick: v,
        onKeyDown: y,
        children: [C, w, T],
      })),
      (t[26] = C),
      (t[27] = w),
      (t[28] = T),
      (t[29] = v),
      (t[30] = E))
    : (E = t[30]);
  let D;
  return (
    t[31] !== E || t[32] !== _
      ? ((D = (0, Y.jsx)(ge, {
          align: `center`,
          delayDuration: 0,
          interactive: !0,
          onOpenChange: h,
          side: `top`,
          sideOffset: 8,
          tooltipContent: _,
          tooltipMaxWidth: `min(24rem, calc(100vw - 16px))`,
          tooltipBodyClassName: `overflow-y-auto`,
          triggerRef: c,
          variant: `rich`,
          children: E,
        })),
        (t[31] = E),
        (t[32] = _),
        (t[33] = D))
      : (D = t[33]),
    D
  );
}
var Zn, Qn, Y, $n;
function er() {
  return (er = e(() => {
    ((Zn = Ue()),
      Be(),
      Ae(),
      qe(),
      (Qn = Ee()),
      L(),
      z(),
      ut(),
      ft(),
      ee(),
      He(),
      ct(),
      Jt(),
      g(),
      q(),
      p(),
      D(),
      lt(),
      nt(),
      st(),
      Gn(),
      $t(),
      (Y = ke()),
      ($n = 5));
  }))();
}
function tr(e, t) {
  return t.formatDate(new Date(e), {
    month: `short`,
    day: `numeric`,
    hour: `numeric`,
    minute: `2-digit`,
    timeZone: `UTC`,
    timeZoneName: `short`,
  });
}
function nr(e, t) {
  return e == null || t == null ? null : Date.parse(e) <= Date.parse(t) ? e : t;
}
function rr({
  current: e,
  days: t,
  enabled: n,
  fallback: r = [],
  hasManualSelection: i,
  hasResolved: a,
}) {
  let o =
    n &&
    t === 7 &&
    !i &&
    !a &&
    e.length > 0 &&
    e.every(({ isError: e, isLoading: t, total: n }) => !e && !t && n === 0);
  if (!o || r.length === 0)
    return { shouldProbe: o, shouldResolve: !1, shouldSelectThirtyDays: !1 };
  let s = r.some(({ total: e }) => (e ?? 0) > 0);
  return {
    shouldProbe: o,
    shouldResolve:
      s ||
      r.every(
        ({ isError: e, isLoading: t, total: n }) => e || (!t && n != null),
      ),
    shouldSelectThirtyDays: s,
  };
}
function ir(e) {
  let t = (0, cr.c)(107),
    {
      isActive: n,
      isPolling: r,
      reduceMotion: i,
      consumerAnalytics: a,
      scope: o,
    } = e,
    s = r === void 0 || r,
    c = a !== void 0 && a,
    l = (0, lr.use)(yn)?.scope ?? null,
    u = m(),
    d = ie(),
    [f, p] = (0, lr.useState)(7),
    [h, g] = (0, lr.useState)(`model`),
    [_, v] = (0, lr.useState)(null),
    y = u.accountId ?? null,
    b = u.userId ?? null,
    x;
  t[0] !== o || t[1] !== y || t[2] !== b
    ? ((x = {
        accountId: y,
        userId: b,
        scope: o,
        hasManualSelection: !1,
        hasResolved: !1,
      }),
      (t[0] = o),
      (t[1] = y),
      (t[2] = b),
      (t[3] = x))
    : (x = t[3]);
  let [S, C] = (0, lr.useState)(x),
    w =
      S.accountId === (u.accountId ?? null) &&
      S.userId === (u.userId ?? null) &&
      S.scope === o;
  w ||
    (C({
      accountId: u.accountId ?? null,
      userId: u.userId ?? null,
      scope: o,
      hasManualSelection: !1,
      hasResolved: !1,
    }),
    p(7),
    v(null));
  let [T, E] = (0, lr.useState)(!1),
    D;
  t[4] !== u || t[5] !== f || t[6] !== n || t[7] !== s || t[8] !== o
    ? ((D = tn({ isPolling: s, auth: u, days: f, enabled: n, scope: o })),
      (t[4] = u),
      (t[5] = f),
      (t[6] = n),
      (t[7] = s),
      (t[8] = o),
      (t[9] = D))
    : (D = t[9]);
  let O = Oe(D),
    { data: k, isLoading: A, isError: j, refetch: M } = O,
    N;
  t[10] !== u || t[11] !== f || t[12] !== n || t[13] !== s || t[14] !== o
    ? ((N = an({ isPolling: s, auth: u, days: f, enabled: n, scope: o })),
      (t[10] = u),
      (t[11] = f),
      (t[12] = n),
      (t[13] = s),
      (t[14] = o),
      (t[15] = N))
    : (N = t[15]);
  let F = Oe(N),
    { data: I, isLoading: L, isError: R, refetch: z } = F,
    B = {
      current: [
        { total: k?.byModel.total, isLoading: A, isError: j },
        ...(o === `business`
          ? [{ total: I?.total, isLoading: L, isError: R }]
          : []),
      ],
      days: f,
      enabled: n && w,
      ...S,
    },
    { shouldProbe: V } = rr(B),
    {
      data: H,
      isLoading: ee,
      isError: te,
    } = Oe(tn({ isPolling: s, auth: u, days: 30, enabled: V, scope: o })),
    ne = V && o === `business` && !ee && !te && H?.byModel.total === 0,
    {
      data: re,
      isLoading: ae,
      isError: oe,
    } = Oe(an({ isPolling: s, auth: u, days: 30, enabled: ne, scope: o })),
    se = rr({
      ...B,
      fallback: [
        { total: H?.byModel.total, isLoading: ee, isError: te },
        ...(ne ? [{ total: re?.total, isLoading: ae, isError: oe }] : []),
      ],
    }),
    ce = (V && !se.shouldResolve) || (o === `business` && L && !j);
  se.shouldResolve && (C(or), se.shouldSelectThirtyDays && p(30));
  let [le, ue] = (0, lr.useState)(null),
    U =
      le?.accountId === (u.accountId ?? null) &&
      le.userId === (u.userId ?? null),
    de = A && !j && k == null && U && le.data.turns != null,
    fe = L && !R && I == null && U && le.data.linesOfCode != null,
    pe = de ? le.data.turns : k,
    me = fe ? le.data.linesOfCode : I,
    he = pe?.[h === `model` ? `byModel` : `bySurface`],
    ge =
      U &&
      (le.data.turns?.[h === `model` ? `byModel` : `bySurface`].total ?? 0) >
        0 &&
      he?.total === 0,
    _e = U && (le.data.linesOfCode?.total ?? 0) > 0 && me?.total === 0,
    W;
  t[16] !== n || t[17] !== F || t[18] !== o || t[19] !== O
    ? ((W = n
        ? (0, ur.jsx)(Rn, {
            chart: `product_activity`,
            queries: [O, ...(o === `business` ? [F] : [])],
          })
        : null),
      (t[16] = n),
      (t[17] = F),
      (t[18] = o),
      (t[19] = O),
      (t[20] = W))
    : (W = t[20]);
  let ve, G;
  t[21] === c
    ? ((ve = t[22]), (G = t[23]))
    : ((G = c
        ? (0, ur.jsx)(P, {
            id: `settings.usage.billing.messages.sectionTitle`,
            defaultMessage: `Messages`,
            description: `Heading for the Consumer message count section`,
          })
        : (0, ur.jsx)(P, {
            id: `settings.usage.billing.productActivity.title`,
            defaultMessage: `Product activity`,
            description: `Heading for a Consumer or Business user's Codex conversation turns and, when available to Business users, lines of code`,
          })),
      (ve = c
        ? (0, ur.jsx)(P, {
            id: `settings.usage.billing.messages.subtitle`,
            defaultMessage: `Track the number of messages sent over time`,
            description: `Description for Consumer message counts grouped by model or product surface`,
          })
        : (0, ur.jsx)(P, {
            id: `settings.usage.billing.productActivity.subtitle`,
            defaultMessage: `See how your activity varies across products and models`,
            description: `Description for Codex activity charts showing personal conversation turns and eligible lines of code grouped by product surface or AI model`,
          })),
      (t[21] = c),
      (t[22] = ve),
      (t[23] = G));
  let ye;
  t[24] !== c || t[25] !== d
    ? ((ye = c
        ? d.formatMessage({
            id: `settings.usage.billing.messages.periodLabel`,
            defaultMessage: `Messages time range`,
            description: `Accessible label for the Consumer message count date-range selector`,
          })
        : d.formatMessage({
            id: `settings.usage.billing.turns.periodLabel`,
            defaultMessage: `Turns and lines of code time range`,
            description: `Accessible label for the shared seven-day or thirty-day time range used by the turns and lines-of-code charts`,
          })),
      (t[24] = c),
      (t[25] = d),
      (t[26] = ye))
    : (ye = t[26]);
  let be;
  t[27] !== l ||
  t[28] !== u.accountId ||
  t[29] !== u.userId ||
  t[30] !== f ||
  t[31] !== me ||
  t[32] !== he?.total ||
  t[33] !== pe
    ? ((be = (e) => {
        (e !== f && jn(l, `product_activity`, e),
          E(pe != null && he?.total === 0),
          ue(
            (he?.total ?? 0) > 0 || (me?.total ?? 0) > 0
              ? {
                  accountId: u.accountId ?? null,
                  data: { turns: pe, linesOfCode: me },
                  userId: u.userId ?? null,
                }
              : null,
          ),
          C(ar),
          p(e));
      }),
      (t[27] = l),
      (t[28] = u.accountId),
      (t[29] = u.userId),
      (t[30] = f),
      (t[31] = me),
      (t[32] = he?.total),
      (t[33] = pe),
      (t[34] = be))
    : (be = t[34]);
  let xe;
  t[35] !== f || t[36] !== ye || t[37] !== be
    ? ((xe = (0, ur.jsx)(Vt, { ariaLabel: ye, days: f, onChange: be })),
      (t[35] = f),
      (t[36] = ye),
      (t[37] = be),
      (t[38] = xe))
    : (xe = t[38]);
  let Se;
  t[39] !== c || t[40] !== d
    ? ((Se = c
        ? d.formatMessage({
            id: `settings.usage.billing.messages.breakdownLabel`,
            defaultMessage: `Group messages by model or surface`,
            description: `Accessible label for grouping Consumer messages by AI model or Codex product surface`,
          })
        : d.formatMessage({
            id: `settings.usage.billing.turns.breakdownLabel`,
            defaultMessage: `Group turns by model or surface`,
            description: `Accessible label for the selector that groups the turns chart by AI model or Codex product surface`,
          })),
      (t[39] = c),
      (t[40] = d),
      (t[41] = Se))
    : (Se = t[41]);
  let K;
  t[42] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = { id: `model`, label: (0, ur.jsx)(Wt, { breakdown: `model` }) }),
      (t[42] = K))
    : (K = t[42]);
  let Ce;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ce = [
        K,
        { id: `surface`, label: (0, ur.jsx)(Wt, { breakdown: `surface` }) },
      ]),
      (t[43] = Ce))
    : (Ce = t[43]);
  let we;
  t[44] !== l || t[45] !== h
    ? ((we = (e) => {
        (e !== h && fn(l, `product_activity`, e), v(h), g(e));
      }),
      (t[44] = l),
      (t[45] = h),
      (t[46] = we))
    : (we = t[46]);
  let Te;
  t[47] !== h || t[48] !== Se || t[49] !== we
    ? ((Te = (0, ur.jsx)(gt, {
        ariaLabel: Se,
        options: Ce,
        selectedId: h,
        variant: `inset`,
        onSelect: we,
      })),
      (t[47] = h),
      (t[48] = Se),
      (t[49] = we),
      (t[50] = Te))
    : (Te = t[50]);
  let Ee;
  t[51] !== xe || t[52] !== Te
    ? ((Ee = (0, ur.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-end gap-2`,
        children: [xe, Te],
      })),
      (t[51] = xe),
      (t[52] = Te),
      (t[53] = Ee))
    : (Ee = t[53]);
  let De;
  t[54] !== ve || t[55] !== Ee || t[56] !== G
    ? ((De = (0, ur.jsx)(J.Header, {
        className: `max-sm:flex-col max-sm:items-stretch`,
        actionsAlignment: `end`,
        title: G,
        subtitle: ve,
        actions: Ee,
      })),
      (t[54] = ve),
      (t[55] = Ee),
      (t[56] = G),
      (t[57] = De))
    : (De = t[57]);
  let ke;
  t[58] !== c ||
  t[59] !== me?.total ||
  t[60] !== pe ||
  t[61] !== A ||
  t[62] !== T ||
  t[63] !== o
    ? ((ke =
        pe != null || (A && T)
          ? (0, ur.jsx)(sr, {
              consumerAnalytics: c,
              scope: o,
              hasNoLinesOfCode: me?.total === 0,
            })
          : void 0),
      (t[58] = c),
      (t[59] = me?.total),
      (t[60] = pe),
      (t[61] = A),
      (t[62] = T),
      (t[63] = o),
      (t[64] = ke))
    : (ke = t[64]);
  let Ae =
      !i &&
      ((_ != null && _ !== h) ||
        (k != null && U && le.data.turns != null && le.data.turns !== k)),
    je = A || ce,
    Me;
  t[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = () => v(null)), (t[65] = Me))
    : (Me = t[65]);
  let Ne;
  t[66] === M
    ? (Ne = t[67])
    : ((Ne = () => {
        M();
      }),
      (t[66] = M),
      (t[67] = Ne));
  let Pe;
  t[68] !== j ||
  t[69] !== de ||
  t[70] !== T ||
  t[71] !== i ||
  t[72] !== Ae ||
  t[73] !== je ||
  t[74] !== Ne
    ? ((Pe = {
        animateDataChanges: Ae,
        isError: j,
        isLoading: je,
        isUpdating: de,
        preserveEmptyLayout: T,
        reduceMotion: i,
        onAnimationEnd: Me,
        onRetry: Ne,
      }),
      (t[68] = j),
      (t[69] = de),
      (t[70] = T),
      (t[71] = i),
      (t[72] = Ae),
      (t[73] = je),
      (t[74] = Ne),
      (t[75] = Pe))
    : (Pe = t[75]);
  let Fe;
  t[76] === c
    ? (Fe = t[77])
    : ((Fe = c
        ? (0, ur.jsx)(P, {
            id: `settings.usage.billing.messages.title`,
            defaultMessage: `Messages`,
            description: `Metric label for the Consumer message count chart; the underlying conversation-turn count is unchanged`,
          })
        : (0, ur.jsx)(P, {
            id: `settings.usage.billing.turns.title`,
            defaultMessage: `Turns`,
            description: `Label for the chart showing the number of Codex conversation turns`,
          })),
      (t[76] = c),
      (t[77] = Fe));
  let Ie;
  t[78] !== h ||
  t[79] !== c ||
  t[80] !== he ||
  t[81] !== ge ||
  t[82] !== o ||
  t[83] !== ke ||
  t[84] !== Pe ||
  t[85] !== Fe
    ? ((Ie = (0, ur.jsx)(Kt, {
        analyticsChart: `product_activity`,
        consumerAnalytics: c,
        breakdown: h,
        data: he,
        emptyMessage: ke,
        preservePopulatedCardLayout: ge,
        scope: o,
        status: Pe,
        title: Fe,
        unit: `turns`,
      })),
      (t[78] = h),
      (t[79] = c),
      (t[80] = he),
      (t[81] = ge),
      (t[82] = o),
      (t[83] = ke),
      (t[84] = Pe),
      (t[85] = Fe),
      (t[86] = Ie))
    : (Ie = t[86]);
  let q;
  t[87] !== c ||
  t[88] !== me ||
  t[89] !== R ||
  t[90] !== L ||
  t[91] !== fe ||
  t[92] !== I ||
  t[93] !== _e ||
  t[94] !== le ||
  t[95] !== U ||
  t[96] !== i ||
  t[97] !== z ||
  t[98] !== o
    ? ((q =
        o === `business` && ((me?.total ?? 0) > 0 || _e || R)
          ? (0, ur.jsx)(Kt, {
              analyticsChart: `product_activity`,
              consumerAnalytics: c,
              data: me,
              emptyMessage: (0, ur.jsx)(P, {
                id: `settings.usage.billing.linesOfCode.empty`,
                defaultMessage: `No lines of code during this period`,
                description: `Empty state for a Business user's lines-of-code chart when the selected period has no lines of code after a previously populated period`,
              }),
              preservePopulatedCardLayout: _e,
              scope: o,
              status: {
                animateDataChanges:
                  !i &&
                  I != null &&
                  U &&
                  le.data.linesOfCode != null &&
                  le.data.linesOfCode !== I,
                isError: R,
                isLoading: L,
                isUpdating: fe,
                reduceMotion: i,
                onRetry: () => {
                  z();
                },
              },
              title: (0, ur.jsx)(P, {
                id: `settings.usage.billing.linesOfCode.title`,
                defaultMessage: `Lines of code`,
                description: `Label for the chart showing lines of code added through Codex during the selected time range`,
              }),
              unit: `lines`,
            })
          : null),
      (t[87] = c),
      (t[88] = me),
      (t[89] = R),
      (t[90] = L),
      (t[91] = fe),
      (t[92] = I),
      (t[93] = _e),
      (t[94] = le),
      (t[95] = U),
      (t[96] = i),
      (t[97] = z),
      (t[98] = o),
      (t[99] = q))
    : (q = t[99]);
  let Le;
  t[100] !== Ie || t[101] !== q
    ? ((Le = (0, ur.jsxs)(J.Content, {
        className: `gap-3`,
        children: [Ie, q],
      })),
      (t[100] = Ie),
      (t[101] = q),
      (t[102] = Le))
    : (Le = t[102]);
  let Re;
  return (
    t[103] !== De || t[104] !== Le || t[105] !== W
      ? ((Re = (0, ur.jsxs)(J, { children: [W, De, Le] })),
        (t[103] = De),
        (t[104] = Le),
        (t[105] = W),
        (t[106] = Re))
      : (Re = t[106]),
    Re
  );
}
function ar(e) {
  return { ...e, hasManualSelection: !0 };
}
function or(e) {
  return { ...e, hasResolved: !0 };
}
function sr(e) {
  let t = (0, cr.c)(3),
    { consumerAnalytics: n, scope: r, hasNoLinesOfCode: i } = e;
  if (n !== void 0 && n) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, ur.jsx)(P, {
            id: `settings.usage.billing.messages.empty`,
            defaultMessage: `No messages during this period`,
            description: `Empty state for the Consumer message count chart during the selected period`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r === `business` && i) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, ur.jsx)(P, {
            id: `settings.usage.billing.productActivity.empty`,
            defaultMessage: `No turns or lines of code during this period`,
            description: `Empty state for a Business user's product activity section when there were no conversation turns and no lines of code during the selected period`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let a;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, ur.jsx)(P, {
          id: `settings.usage.billing.turns.empty`,
          defaultMessage: `No turns during this period`,
          description: `Empty state for a Consumer or Business user's conversation-turns chart during the selected period`,
        })),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
var cr, lr, ur;
function dr() {
  return (dr = e(() => {
    ((cr = Ue()),
      We(),
      (lr = Ee()),
      L(),
      B(),
      at(),
      sn(),
      ct(),
      Rt(),
      Ht(),
      Mn(),
      In(),
      (ur = ke()));
  }))();
}
var fr;
function pr() {
  return (pr = e(() => {
    (L(),
      (fr = c({
        desktop_app: {
          id: `settings.usage.surface.desktopApp`,
          defaultMessage: `Desktop App`,
          description: `Desktop app usage surface`,
        },
        work_desktop: {
          id: `settings.usage.surface.workDesktop`,
          defaultMessage: `Desktop (Work)`,
          description: `Short product surface label in Codex usage settings. Identifies Codex usage from the ChatGPT Work desktop client, distinct from the Codex desktop app.`,
        },
        cli: {
          id: `settings.usage.surface.cli`,
          defaultMessage: `CLI`,
          description: `CLI usage surface`,
        },
        vscode: {
          id: `settings.usage.surface.vscode`,
          defaultMessage: `Extension`,
          description: `VS Code extension usage surface`,
        },
        web: {
          id: `settings.usage.surface.web`,
          defaultMessage: `Cloud`,
          description: `Cloud usage surface`,
        },
        work_web: {
          id: `settings.usage.surface.workWeb`,
          defaultMessage: `Web`,
          description: `Short product surface label in Codex usage settings. Identifies Codex usage from ChatGPT Work on the web, distinct from Codex Cloud usage.`,
        },
        mobile: {
          id: `settings.usage.surface.mobile`,
          defaultMessage: `Mobile`,
          description: `Mobile usage surface`,
        },
        work_mobile: {
          id: `settings.usage.surface.workMobile`,
          defaultMessage: `Mobile`,
          description: `Short product surface label in Codex usage settings. Identifies Codex usage from the ChatGPT Work mobile client.`,
        },
        agent_identity: {
          id: `settings.usage.surface.agentIdentity`,
          defaultMessage: `Access tokens`,
          description: `Access token usage surface`,
        },
        github: {
          id: `settings.usage.surface.github`,
          defaultMessage: `GitHub`,
          description: `GitHub usage surface`,
        },
        github_code_review: {
          id: `settings.usage.surface.githubCodeReview`,
          defaultMessage: `GitHub code review`,
          description: `GitHub code review usage surface`,
        },
        jetbrains: {
          id: `settings.usage.surface.jetbrains`,
          defaultMessage: `JetBrains`,
          description: `JetBrains usage surface`,
        },
        slack: {
          id: `settings.usage.surface.slack`,
          defaultMessage: `Slack`,
          description: `Slack usage surface`,
        },
        linear: {
          id: `settings.usage.surface.linear`,
          defaultMessage: `Linear`,
          description: `Linear usage surface`,
        },
        sdk: {
          id: `settings.usage.surface.sdk`,
          defaultMessage: `SDK`,
          description: `SDK usage surface`,
        },
        exec: {
          id: `settings.usage.surface.exec`,
          defaultMessage: `Exec`,
          description: `Exec usage surface`,
        },
        unknown: {
          id: `settings.usage.surface.unknown`,
          defaultMessage: `Uncategorized`,
          description: `Unknown usage surface`,
        },
        other: {
          id: `settings.usage.surface.other`,
          defaultMessage: `Other`,
          description: `Other usage surface`,
        },
      })));
  }))();
}
function mr({
  breakdown: e,
  data: t,
  intl: n,
  isPersonalUsage: r,
  unit: i,
  scope: a,
  consumerAnalytics: o,
}) {
  let s = t != null && `bucketTotals` in t,
    c = s
      ? new Map(
          t.series
            .toSorted((e, t) => t.total - e.total)
            .map(({ key: e }, t) => [e, _r[t % _r.length]]),
        )
      : null,
    l = [`codex`, `work`, ...Object.keys(fr)],
    u = (
      s
        ? t.series
        : [...(t?.series ?? [])].sort((t, n) =>
            a !== `workspace` && (t.key === `other` || n.key === `other`)
              ? Number(t.key === `other`) - Number(n.key === `other`)
              : a !== `workspace` && e === `product`
                ? l.indexOf(t.key) - l.indexOf(n.key)
                : n.total - t.total,
          )
    )
      .map(({ key: t, label: r, total: i }, l) => {
        if (s) return { key: t, name: r, total: i, color: c?.get(t) };
        let u = o ? Zt[l % Zt.length] : void 0;
        return {
          key: t,
          name:
            a !== `workspace` && gr(t)
              ? n.formatMessage(fr[t])
              : hr(t, r, e, n, a),
          total: i,
          color:
            a !== `workspace` &&
            e === `product` &&
            (t === `codex` || t === `work`)
              ? Zt[+(t === `work`)]
              : u,
        };
      })
      .filter(({ key: e, total: n }) =>
        o || i === `usd`
          ? t?.data.some((t) => (t.values[e] ?? 0) !== 0)
          : n > 0,
      ),
    d =
      !r && u.length > 3
        ? u.filter(({ key: e }) => e !== `other`).slice(0, 3)
        : u,
    f = u.filter(({ key: e }) => !d.some((t) => t.key === e));
  return {
    availableSeries: u,
    barSeries:
      f.length === 0
        ? d
        : [
            ...d,
            {
              color: o ? Ln(d) : void 0,
              key: An,
              name: n.formatMessage({
                id: `settings.usage.billing.history.other`,
                defaultMessage: `Other`,
                description: `Combined usage from models or surfaces outside the three most-used categories`,
              }),
            },
          ],
    otherSeries: f,
    otherSeriesKeys: f.map(({ key: e }) => e),
  };
}
function hr(e, t, n, r, i) {
  switch (n) {
    case `product`:
      return i !== `workspace` && (e === `codex` || e === `work`)
        ? r.formatMessage(
            {
              id: `settings.usage.billing.history.productSeries`,
              defaultMessage: `{product, select, codex {Codex} work {Work} other {Other}}`,
              description: `Short product legend label in a Consumer or Business account holder's personal plan-usage or purchased-credit chart. Codex and Work are OpenAI product names and should remain consistent with their branding.`,
            },
            { product: e },
          )
        : t;
    case `model`:
      return i === `workspace`
        ? t
        : e === `other`
          ? r.formatMessage(fr.other)
          : pt(t);
    case `reasoning`:
      return r.formatMessage(
        {
          id: `settings.usage.billing.credits.history.reasoningSeries`,
          defaultMessage: `{effort, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Ultra} unspecified {Unspecified} unknown {Unknown} other {Other}}`,
          description: `Reasoning effort label in the credit usage history chart`,
        },
        { effort: e },
      );
    case `speed`:
      return r.formatMessage(
        {
          id: `settings.usage.billing.credits.history.speedSeries`,
          defaultMessage: `{speed, select, fast {Fast mode} ultrafast {Ultrafast} standard {Standard} unknown {Unknown} other {Other}}`,
          description: `Response speed label in the credit usage history chart`,
        },
        { speed: e },
      );
  }
}
function gr(e) {
  return Object.hasOwn(fr, e);
}
var _r;
function vr() {
  return (vr = e(() => {
    (Xt(),
      pr(),
      En(),
      (_r = [
        ...Zt,
        `var(--color-chart-yellow)`,
        `var(--color-chart-red)`,
        `var(--color-chart-purple)`,
        `var(--color-text-tertiary)`,
      ]));
  }))();
}
function yr(e) {
  let t = (0, xr.c)(7),
    { children: n, rangeKey: r, direction: i, reduceMotion: a } = e,
    o = a !== void 0 && a,
    s;
  t[0] !== n || t[1] !== i || t[2] !== r || t[3] !== o
    ? ((s = o
        ? n
        : (0, Cr.jsx)(u, {
            initial: !1,
            custom: i,
            children: (0, Cr.jsx)(br, { direction: i, children: n }, r),
          })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = r),
      (t[3] = o),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] === s
      ? (c = t[6])
      : ((c = (0, Cr.jsx)(`div`, {
          className: `grid h-full min-h-0 min-w-0 overflow-hidden`,
          children: s,
        })),
        (t[5] = s),
        (t[6] = c)),
    c
  );
}
function br(e) {
  let t = (0, xr.c)(13),
    { children: n, direction: r } = e,
    a = i(),
    [o, s] = (0, Sr.useState)(!1),
    c = (!a || o) && `pointer-events-none`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = S(`col-start-1 row-start-1 h-full min-h-0 min-w-0`, c)),
      (t[0] = c),
      (t[1] = l));
  let u = !a || void 0,
    d = !a,
    f;
  t[2] === r
    ? (f = t[3])
    : ((f = r === 0 ? { duration: 0 } : h), (t[2] = r), (t[3] = f));
  let p, m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => s(!0)), (m = () => s(!1)), (t[4] = p), (t[5] = m))
    : ((p = t[4]), (m = t[5]));
  let g;
  return (
    t[6] !== n ||
    t[7] !== r ||
    t[8] !== l ||
    t[9] !== u ||
    t[10] !== d ||
    t[11] !== f
      ? ((g = (0, Cr.jsx)(se.div, {
          className: l,
          "aria-hidden": u,
          inert: d,
          custom: r,
          variants: wr,
          initial: `enter`,
          animate: `visible`,
          exit: `exit`,
          transition: f,
          onAnimationStart: p,
          onAnimationComplete: m,
          children: n,
        })),
        (t[6] = n),
        (t[7] = r),
        (t[8] = l),
        (t[9] = u),
        (t[10] = d),
        (t[11] = f),
        (t[12] = g))
      : (g = t[12]),
    g
  );
}
var xr, Sr, Cr, wr;
function Tr() {
  return (Tr = e(() => {
    ((xr = Ue()),
      U(),
      R(),
      Xe(),
      Ie(),
      (Sr = Ee()),
      w(),
      (Cr = ke()),
      (wr = {
        enter: (e) => ({ x: `${e * 100}%` }),
        visible: { x: `0%` },
        exit: (e) => ({
          x: `${-e * 100}%`,
          transition: e === 0 ? { duration: 0 } : h,
        }),
      }));
  }))();
}
function Er(e) {
  let t = (0, Mr.c)(259),
    {
      actions: n,
      analyticsChart: r,
      ariaLabel: i,
      barSize: a,
      breakdown: o,
      data: s,
      dateRange: c,
      emptyMessage: l,
      estimatedSpendUsd: u,
      hideTotal: d,
      isPersonalUsage: f,
      preservePopulatedCardLayout: p,
      consumerAnalytics: m,
      selectedDayLegend: h,
      rangeDirection: g,
      scope: _,
      status: v,
      title: y,
      unit: b,
    } = e,
    x = f !== void 0 && f,
    S = p !== void 0 && p,
    C = m !== void 0 && m,
    w = h !== void 0 && h,
    T = b === void 0 ? `credits` : b,
    E = ie(),
    D = T === `usd`,
    O = s != null && `bucketTotals` in s ? s : void 0,
    k = O?.data[0]?.date,
    A;
  t[0] === O?.data
    ? (A = t[1])
    : ((A = O?.data.at(-1)?.date), (t[0] = O?.data), (t[1] = A));
  let j = A,
    M = `${k}:${j}`,
    [N, F] = (0, Pr.useState)(M),
    [I, L] = (0, Pr.useState)(null),
    [R, z] = (0, Pr.useState)(null),
    B;
  t[2] !== I || t[3] !== O?.data
    ? ((B =
        O?.data.findIndex((e) => {
          let { date: t } = e;
          return t === I;
        }) ?? -1),
      (t[2] = I),
      (t[3] = O?.data),
      (t[4] = B))
    : (B = t[4]);
  let V = B,
    H;
  t[5] !== R || t[6] !== V || t[7] !== O?.data
    ? ((H =
        V >= 0
          ? V
          : (O?.data.findIndex((e) => {
              let { date: t } = e;
              return t === R;
            }) ?? -1)),
      (t[5] = R),
      (t[6] = V),
      (t[7] = O?.data),
      (t[8] = H))
    : (H = t[8]);
  let ee = H,
    te = O?.data[ee],
    ne = te?.date,
    re = (0, Pr.useId)(),
    [ae, oe] = (0, Pr.useState)(null),
    [se, ce] = (0, Pr.useState)(null),
    [le, ue] = (0, Pr.useState)(void 0),
    [U, de] = (0, Pr.useState)(!1);
  N !== M && (F(M), L(null), z(null), de(!1));
  let [fe, pe] = (0, Pr.useState)(null),
    me;
  t[9] !== s?.series ||
  t[10] !== ae ||
  t[11] !== x ||
  t[12] !== _ ||
  t[13] !== w
    ? ((me =
        w ||
        (x &&
          _ !== `workspace` &&
          ae != null &&
          !s?.series.some((e) => {
            let { key: t } = e;
            return t === ae;
          }))
          ? null
          : ae),
      (t[9] = s?.series),
      (t[10] = ae),
      (t[11] = x),
      (t[12] = _),
      (t[13] = w),
      (t[14] = me))
    : (me = t[14]);
  let he = me,
    [ge, _e] = (0, Pr.useState)(null),
    [W, ve] = (0, Pr.useState)(null),
    G = s?.total ?? 0,
    ye =
      O != null ||
      (x && (s == null || !(`units` in s) || s.units !== `credits`)),
    be = D || u == null || G <= 0 ? null : u / G,
    xe;
  t[15] !== o ||
  t[16] !== C ||
  t[17] !== s ||
  t[18] !== E ||
  t[19] !== x ||
  t[20] !== _ ||
  t[21] !== T
    ? ((xe = mr({
        breakdown: o,
        data: s,
        intl: E,
        isPersonalUsage: x,
        unit: T,
        scope: _,
        consumerAnalytics: C,
      })),
      (t[15] = o),
      (t[16] = C),
      (t[17] = s),
      (t[18] = E),
      (t[19] = x),
      (t[20] = _),
      (t[21] = T),
      (t[22] = xe))
    : (xe = t[22]);
  let {
      availableSeries: Se,
      barSeries: K,
      otherSeries: Ce,
      otherSeriesKeys: we,
    } = xe,
    Te;
  t[23] !== K || t[24] !== _ || t[25] !== ge
    ? ((Te =
        _ !== `workspace` &&
        ge != null &&
        !K.some((e) => {
          let { key: t } = e;
          return !ge.has(t);
        })
          ? null
          : ge),
      (t[23] = K),
      (t[24] = _),
      (t[25] = ge),
      (t[26] = Te))
    : (Te = t[26]);
  let Ee = Te,
    De;
  t[27] !== K || t[28] !== C || t[29] !== D || t[30] !== Ee || t[31] !== ge
    ? ((De = C || D ? Pn(ge, K) : Ee),
      (t[27] = K),
      (t[28] = C),
      (t[29] = D),
      (t[30] = Ee),
      (t[31] = ge),
      (t[32] = De))
    : (De = t[32]);
  let Oe = De,
    ke;
  t[33] !== K || t[34] !== Oe || t[35] !== se
    ? ((ke = K.some((e) => {
        let { key: t } = e;
        return t === se && !Oe?.has(t);
      })
        ? se
        : null),
      (t[33] = K),
      (t[34] = Oe),
      (t[35] = se),
      (t[36] = ke))
    : (ke = t[36]);
  let Ae = ke,
    je = W != null && W.history === s && W.series === (C || D ? ge : Oe),
    Me;
  t[37] !== K ||
  t[38] !== C ||
  t[39] !== Oe ||
  t[40] !== je ||
  t[41] !== O ||
  t[42] !== W ||
  t[43] !== v.reduceMotion
    ? ((Me =
        C && O != null
          ? O.data.map(
              (e, t) =>
                (0, Nr.default)(K, (n) => {
                  let { key: r } = n;
                  return (
                    (!Oe?.has(r) ||
                      (!v.reduceMotion && je && W.topSeriesKeys?.[t] === r)) &&
                    (e.values[r] ?? 0) > 0
                  );
                })?.key,
            )
          : void 0),
      (t[37] = K),
      (t[38] = C),
      (t[39] = Oe),
      (t[40] = je),
      (t[41] = O),
      (t[42] = W),
      (t[43] = v.reduceMotion),
      (t[44] = Me))
    : (Me = t[44]);
  let Ne = Me,
    Pe = s?.total;
  if (s != null && Oe?.size) {
    let e = 0,
      n = 0;
    if (
      t[45] !== Se ||
      t[46] !== K ||
      t[47] !== Oe ||
      t[48] !== e ||
      t[49] !== n
    ) {
      for (let t of Se) {
        let r = K.some((e) => {
          let { key: n } = e;
          return n === t.key;
        })
          ? t.key
          : An;
        Oe.has(r) ? (e += t.total) : (n += t.total);
      }
      ((t[45] = Se),
        (t[46] = K),
        (t[47] = Oe),
        (t[48] = e),
        (t[49] = n),
        (t[50] = e),
        (t[51] = n));
    } else ((e = t[50]), (n = t[51]));
    Pe = D ? n : s.total - e;
  }
  let Fe;
  t[52] !== s?.data || t[53] !== O
    ? ((Fe = s?.data.reduce(
        (e, t) =>
          Math.max(
            e,
            O == null
              ? Object.values(t.values).reduce(Ar, 0)
              : (O.bucketTotals[t.date] ?? 0),
          ),
        0,
      )),
      (t[52] = s?.data),
      (t[53] = O),
      (t[54] = Fe))
    : (Fe = t[54]);
  let Ie = Fe,
    q;
  t[55] !== K || t[56] !== s?.data || t[57] !== D || t[58] !== Ce
    ? ((q = D
        ? s?.data.reduce(
            (e, t) => {
              let n = 0,
                r = 0;
              for (let e of K) {
                let i =
                  e.key === `__other_usage_series__`
                    ? Ce.reduce((e, n) => e + (t.values[n.key] ?? 0), 0)
                    : (t.values[e.key] ?? 0);
                ((n += Math.max(0, i)), (r += Math.min(0, i)));
              }
              return {
                minimum: Math.min(e.minimum, r),
                maximum: Math.max(e.maximum, n),
              };
            },
            { minimum: 0, maximum: 0 },
          )
        : void 0),
      (t[55] = K),
      (t[56] = s?.data),
      (t[57] = D),
      (t[58] = Ce),
      (t[59] = q))
    : (q = t[59]);
  let Le = q,
    Re;
  t[60] === O
    ? (Re = t[61])
    : ((Re = O?.data.every((e) => {
        let { date: t } = e;
        return O.bucketTotals[t] != null;
      })
        ? O.data.reduce((e, t) => {
            let { date: n } = t;
            return e + (O.bucketTotals[n] ?? 0);
          }, 0)
        : 0),
      (t[60] = O),
      (t[61] = Re));
  let ze = Re,
    Be = ne == null ? ze : O?.bucketTotals[ne],
    Ve = c?.startDate ?? k,
    He = c?.endDate ?? j,
    Ue;
  t[62] !== E || t[63] !== ne || t[64] !== He || t[65] !== Ve
    ? ((Ue =
        Ve != null && He != null
          ? E.formatDateTimeRange(
              new Date(`${ne ?? Ve}T00:00:00Z`),
              new Date(`${ne ?? He}T00:00:00Z`),
              {
                month: `short`,
                day: `numeric`,
                year: `numeric`,
                timeZone: `UTC`,
              },
            )
          : void 0),
      (t[62] = E),
      (t[63] = ne),
      (t[64] = He),
      (t[65] = Ve),
      (t[66] = Ue))
    : (Ue = t[66]);
  let We = Ue,
    Ge;
  if (
    t[67] !== n ||
    t[68] !== Ae ||
    t[69] !== he ||
    t[70] !== r ||
    t[71] !== i ||
    t[72] !== K ||
    t[73] !== a ||
    t[74] !== le ||
    t[75] !== C ||
    t[76] !== s ||
    t[77] !== l ||
    t[78] !== u ||
    t[79] !== k ||
    t[80] !== Oe ||
    t[81] !== d ||
    t[82] !== E ||
    t[83] !== x ||
    t[84] !== ye ||
    t[85] !== je ||
    t[86] !== U ||
    t[87] !== D ||
    t[88] !== j ||
    t[89] !== ne ||
    t[90] !== ee ||
    t[91] !== We ||
    t[92] !== te ||
    t[93] !== Be ||
    t[94] !== Ie ||
    t[95] !== Ce ||
    t[96] !== we ||
    t[97] !== ze ||
    t[98] !== V ||
    t[99] !== S ||
    t[100] !== g ||
    t[101] !== M ||
    t[102] !== O ||
    t[103] !== W ||
    t[104] !== _ ||
    t[105] !== w ||
    t[106] !== Le?.maximum ||
    t[107] !== Le?.minimum ||
    t[108] !== fe ||
    t[109] !== re ||
    t[110] !== v ||
    t[111] !== ge ||
    t[112] !== y ||
    t[113] !== Ne ||
    t[114] !== G ||
    t[115] !== T ||
    t[116] !== be ||
    t[117] !== Pe
  ) {
    let e =
        w && O != null
          ? new Map(
              K.map((e) => {
                let { key: t, total: n } = e;
                return [
                  t,
                  Be != null && Be > 0
                    ? (te == null ? (n ?? 0) : (te.values[t] ?? 0)) / Be
                    : null,
                ];
              }),
            )
          : void 0,
      o;
    t[119] !== k ||
    t[120] !== E ||
    t[121] !== j ||
    t[122] !== ze ||
    t[123] !== O ||
    t[124] !== w
      ? ((o = (e) =>
          w || O == null || ze <= 0 || k == null || j == null
            ? e
            : {
                ...e,
                tooltip: (0, Fr.jsx)(P, {
                  id: `settings.usage.billing.chart.legend.totalUsagePeriodSummary`,
                  defaultMessage: `{series} · {share} of total usage · {period} UTC`,
                  description: `Tooltip for a usage chart legend item, showing its share of all plan and purchased-credit usage in the selected UTC period. Hiding series does not change this denominator`,
                  values: {
                    series: e.name,
                    share: E.formatNumber((e.total ?? 0) / ze, {
                      style: `percent`,
                      maximumFractionDigits: 1,
                    }),
                    period: E.formatDateTimeRange(
                      new Date(`${k}T00:00:00Z`),
                      new Date(`${j}T00:00:00Z`),
                      {
                        month: `short`,
                        day: `numeric`,
                        year: `numeric`,
                        timeZone: `UTC`,
                      },
                    ),
                  },
                }),
              }),
        (t[119] = k),
        (t[120] = E),
        (t[121] = j),
        (t[122] = ze),
        (t[123] = O),
        (t[124] = w),
        (t[125] = o))
      : (o = t[125]);
    let c = K.map(o),
      { onAnimationEnd: f } = v,
      p;
    t[126] !== f || t[127] !== W
      ? ((p = () => {
          (f?.(), ve((e) => (e === W ? null : e)));
        }),
        (t[126] = f),
        (t[127] = W),
        (t[128] = p))
      : (p = t[128]);
    let m = p,
      h;
    t[129] !== s || t[130] !== f
      ? ((h = () => {
          (ue(s), ve(null), f?.());
        }),
        (t[129] = s),
        (t[130] = f),
        (t[131] = h))
      : (h = t[131]);
    let b = h,
      A;
    t[132] !== s || t[133] !== Ne
      ? ((A = (e) => {
          (ue(s),
            ve(s == null ? null : { history: s, series: e, topSeriesKeys: Ne }),
            _e(e));
        }),
        (t[132] = s),
        (t[133] = Ne),
        (t[134] = A))
      : (A = t[134]);
    let N = A,
      F;
    t[135] === O?.data
      ? (F = t[136])
      : ((F = (e, t, n) => {
          n.stopPropagation();
          let r = O?.data[t]?.date;
          r != null && (L((e) => (e === r ? null : r)), z(null), de(!0));
        }),
        (t[135] = O?.data),
        (t[136] = F));
    let I = F,
      R;
    t[137] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((R = () => {
          (L(null), z(null), de(!0));
        }),
        (t[137] = R))
      : (R = t[137]);
    let B = R,
      H;
    if (
      t[138] !== Ae ||
      t[139] !== K ||
      t[140] !== le ||
      t[141] !== C ||
      t[142] !== s ||
      t[143] !== m ||
      t[144] !== b ||
      t[145] !== I ||
      t[146] !== Oe ||
      t[147] !== x ||
      t[148] !== je ||
      t[149] !== U ||
      t[150] !== Ce ||
      t[151] !== we ||
      t[152] !== V ||
      t[153] !== M ||
      t[154] !== _ ||
      t[155] !== w ||
      t[156] !== re ||
      t[157] !== v.animateDataChanges ||
      t[158] !== v.reduceMotion ||
      t[159] !== Ne
    ) {
      let e;
      (t[161] !== Ae ||
      t[162] !== le ||
      t[163] !== C ||
      t[164] !== s ||
      t[165] !== m ||
      t[166] !== b ||
      t[167] !== I ||
      t[168] !== Oe ||
      t[169] !== x ||
      t[170] !== je ||
      t[171] !== U ||
      t[172] !== Ce ||
      t[173] !== we ||
      t[174] !== V ||
      t[175] !== M ||
      t[176] !== _ ||
      t[177] !== w ||
      t[178] !== re ||
      t[179] !== v.animateDataChanges ||
      t[180] !== v.reduceMotion ||
      t[181] !== Ne
        ? ((e = (e, t) =>
            C
              ? (0, Fr.jsx)(
                  Pt,
                  {
                    seriesKey: e.key,
                    name: e.key,
                    color: e.color,
                    dimmed: Ae != null && Ae !== e.key,
                    highlightHoveredDay: w && !U,
                    pinnedDayIndex: V >= 0 ? V : void 0,
                    hidden: !!Oe?.has(e.key),
                    otherSeriesKeys:
                      e.key === `__other_usage_series__` ? we : void 0,
                    stackId: `usage`,
                    stackClipId: Ne == null ? void 0 : `${re}-${M}`,
                    topSeriesKeys: Ne,
                    stackRadius: Cn,
                    grow:
                      !!v.animateDataChanges &&
                      (!w || le !== s) &&
                      !je &&
                      !v.reduceMotion,
                    restack: je && !v.reduceMotion,
                    onAnimationEnd: m,
                    onClick: w ? I : void 0,
                    onGrowEnd: b,
                    onHoverChange: w ? void 0 : oe,
                  },
                  e.key,
                )
              : (0, Fr.jsx)(
                  Dt,
                  {
                    animationDuration: 150,
                    animationEasing: `ease-out`,
                    dataKey: (t) =>
                      Oe?.has(e.key)
                        ? null
                        : e.key === `__other_usage_series__`
                          ? Ce.reduce((e, n) => e + (t.values[n.key] ?? 0), 0)
                          : (t.values[e.key] ?? 0),
                    fill: e.color ?? Zt[t % Zt.length],
                    isAnimationActive:
                      !v.reduceMotion &&
                      ((_ !== `workspace` && !!v.animateDataChanges) || je),
                    name: e.key,
                    onAnimationEnd: m,
                    onMouseEnter: () => {
                      oe(e.key);
                    },
                    onMouseLeave: () => {
                      oe(null);
                    },
                    radius: 0,
                    stackId: `usage`,
                  },
                  x ? t : e.key,
                )),
          (t[161] = Ae),
          (t[162] = le),
          (t[163] = C),
          (t[164] = s),
          (t[165] = m),
          (t[166] = b),
          (t[167] = I),
          (t[168] = Oe),
          (t[169] = x),
          (t[170] = je),
          (t[171] = U),
          (t[172] = Ce),
          (t[173] = we),
          (t[174] = V),
          (t[175] = M),
          (t[176] = _),
          (t[177] = w),
          (t[178] = re),
          (t[179] = v.animateDataChanges),
          (t[180] = v.reduceMotion),
          (t[181] = Ne),
          (t[182] = e))
        : (e = t[182]),
        (H = K.map(e)),
        (t[138] = Ae),
        (t[139] = K),
        (t[140] = le),
        (t[141] = C),
        (t[142] = s),
        (t[143] = m),
        (t[144] = b),
        (t[145] = I),
        (t[146] = Oe),
        (t[147] = x),
        (t[148] = je),
        (t[149] = U),
        (t[150] = Ce),
        (t[151] = we),
        (t[152] = V),
        (t[153] = M),
        (t[154] = _),
        (t[155] = w),
        (t[156] = re),
        (t[157] = v.animateDataChanges),
        (t[158] = v.reduceMotion),
        (t[159] = Ne),
        (t[160] = H));
    } else H = t[160];
    let ie = H,
      ae;
    t[183] !== C || t[184] !== E || t[185] !== x || t[186] !== _ || t[187] !== T
      ? ((ae = jr(E, x, _, C, T)),
        (t[183] = C),
        (t[184] = E),
        (t[185] = x),
        (t[186] = _),
        (t[187] = T),
        (t[188] = ae))
      : (ae = t[188]);
    let se = ae,
      me = y === void 0 ? se.title : y;
    if (w && We != null) {
      let e;
      (t[189] !== E || t[190] !== ne || t[191] !== We
        ? ((e =
            ne == null
              ? We
              : (0, Fr.jsx)(`time`, { dateTime: ne, children: Nt(ne, E) })),
          (t[189] = E),
          (t[190] = ne),
          (t[191] = We),
          (t[192] = e))
        : (e = t[192]),
        (me = e));
    }
    let xe = u;
    D ? (xe = void 0) : Oe?.size && be != null && Pe != null && (xe = Pe * be);
    let Se;
    t[193] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Se = () => {
          (pe(null), oe(null), z(null));
        }),
        (t[193] = Se))
      : (Se = t[193]);
    let Te = !w,
      Ee;
    t[194] === w
      ? (Ee = t[195])
      : ((Ee = w ? [] : void 0), (t[194] = w), (t[195] = Ee));
    let De = w ? void 0 : (i ?? se.ariaLabel),
      ke = s?.data,
      Me = O == null ? 4 : 20,
      Fe;
    t[196] === Me
      ? (Fe = t[197])
      : ((Fe = { top: Me, right: 0, left: 0, bottom: 0 }),
        (t[196] = Me),
        (t[197] = Fe));
    let q = _ !== `workspace` && s?.data.length === 1 ? 44 : void 0,
      Re = D ? `sign` : void 0,
      Ve = w ? B : void 0,
      He = _ === `workspace` ? void 0 : kr,
      Ue;
    t[198] === C
      ? (Ue = t[199])
      : ((Ue = C ? () => pe(null) : void 0), (t[198] = C), (t[199] = Ue));
    let Ke;
    t[200] !== C || t[201] !== w
      ? ((Ke = C
          ? (e, t) => {
              let { activeLabel: n, isTooltipActive: r } = e;
              if (w) {
                z(r && typeof n == `string` ? n : null);
                return;
              }
              pe(kn(t, !1, !0));
            }
          : void 0),
        (t[200] = C),
        (t[201] = w),
        (t[202] = Ke))
      : (Ke = t[202]);
    let qe;
    t[203] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((qe = (0, Fr.jsx)(Ot, {
          stroke: `var(--color-border-subtle)`,
          vertical: !1,
        })),
        (t[203] = qe))
      : (qe = t[203]);
    let Je = O != null,
      Ye = Le?.maximum ?? Ie,
      Xe = Le?.minimum,
      Ze = ye ? `percent` : T,
      Qe;
    t[204] !== Je || t[205] !== Ye || t[206] !== Xe || t[207] !== Ze
      ? ((Qe = (0, Fr.jsx)(mn, {
          hideValues: Je,
          maximumValue: Ye,
          minimumValue: Xe,
          showPercentageUnit: !1,
          unit: Ze,
        })),
        (t[204] = Je),
        (t[205] = Ye),
        (t[206] = Xe),
        (t[207] = Ze),
        (t[208] = Qe))
      : (Qe = t[208]);
    let $e;
    t[209] === O
      ? ($e = t[210])
      : (($e = O == null ? void 0 : { left: 20, right: 20 }),
        (t[209] = O),
        (t[210] = $e));
    let et = O == null ? vn : Or,
      tt;
    t[211] === E
      ? (tt = t[212])
      : ((tt = (e) => Nt(e, E)), (t[211] = E), (t[212] = tt));
    let nt = s?.data,
      rt;
    t[213] === nt
      ? (rt = t[214])
      : ((rt = Ut(nt)), (t[213] = nt), (t[214] = rt));
    let it;
    t[215] !== $e || t[216] !== et || t[217] !== tt || t[218] !== rt
      ? ((it = (0, Fr.jsx)(yt, {
          axisLine: !1,
          dataKey: `date`,
          height: 22,
          interval: 0,
          minTickGap: 32,
          padding: $e,
          tick: et,
          tickFormatter: tt,
          tickLine: !1,
          ticks: rt,
        })),
        (t[215] = $e),
        (t[216] = et),
        (t[217] = tt),
        (t[218] = rt),
        (t[219] = it))
      : (it = t[219]);
    let at = !U && void 0,
      ot = w
        ? Dr
        : (0, Fr.jsx)(Gt, {
            consumerAnalytics: C,
            activeSeriesKey: he,
            hiddenSeriesKeys: Oe,
            isRelativeUsage: ye,
            report: O,
            scope: _,
            series: c,
            unit: ye ? `percent` : T,
            usdPerCredit: be,
          }),
      st;
    t[220] === w
      ? (st = t[221])
      : ((st = !w && (0, Fr.jsx)(bn, {})), (t[220] = w), (t[221] = st));
    let J;
    t[222] === fe
      ? (J = t[223])
      : ((J = fe == null ? void 0 : On(fe)), (t[222] = fe), (t[223] = J));
    let ct;
    t[224] !== at || t[225] !== ot || t[226] !== st || t[227] !== J
      ? ((ct = (0, Fr.jsx)(xt, {
          active: at,
          isAnimationActive: !1,
          content: ot,
          cursor: st,
          position: J,
        })),
        (t[224] = at),
        (t[225] = ot),
        (t[226] = st),
        (t[227] = J),
        (t[228] = ct))
      : (ct = t[228]);
    let lt;
    t[229] !== ie || t[230] !== Ne
      ? ((lt = Ne == null ? (0, Fr.jsx)(St, { radius: Cn, children: ie }) : ie),
        (t[229] = ie),
        (t[230] = Ne),
        (t[231] = lt))
      : (lt = t[231]);
    let ut;
    t[232] !== a ||
    t[233] !== Te ||
    t[234] !== Ee ||
    t[235] !== De ||
    t[236] !== ke ||
    t[237] !== Fe ||
    t[238] !== q ||
    t[239] !== Re ||
    t[240] !== Ve ||
    t[241] !== He ||
    t[242] !== Ue ||
    t[243] !== Ke ||
    t[244] !== Qe ||
    t[245] !== it ||
    t[246] !== ct ||
    t[247] !== lt
      ? ((ut = (0, Fr.jsxs)(kt, {
          accessibilityLayer: Te,
          throttledEvents: Ee,
          "aria-label": De,
          barSize: a,
          data: ke,
          margin: Fe,
          maxBarSize: q,
          stackOffset: Re,
          onClick: Ve,
          onMouseDown: He,
          onMouseLeave: Ue,
          onMouseMove: Ke,
          children: [qe, Qe, it, ct, lt],
        })),
        (t[232] = a),
        (t[233] = Te),
        (t[234] = Ee),
        (t[235] = De),
        (t[236] = ke),
        (t[237] = Fe),
        (t[238] = q),
        (t[239] = Re),
        (t[240] = Ve),
        (t[241] = He),
        (t[242] = Ue),
        (t[243] = Ke),
        (t[244] = Qe),
        (t[245] = it),
        (t[246] = ct),
        (t[247] = lt),
        (t[248] = ut))
      : (ut = t[248]);
    let dt;
    t[249] !== C || t[250] !== U || t[251] !== _ || t[252] !== ut
      ? ((dt = (0, Fr.jsx)(Dn, {
          consumerAnalytics: C,
          isTooltipDismissed: U,
          onResetHover: Se,
          onTooltipDismissedChange: de,
          scope: _,
          children: ut,
        })),
        (t[249] = C),
        (t[250] = U),
        (t[251] = _),
        (t[252] = ut),
        (t[253] = dt))
      : (dt = t[253]);
    let ft = dt,
      pt;
    (t[254] !== d || t[255] !== E || t[256] !== D || t[257] !== Pe
      ? ((pt = D && !d && Pe != null ? gn(Pe, E, !0) : void 0),
        (t[254] = d),
        (t[255] = E),
        (t[256] = D),
        (t[257] = Pe),
        (t[258] = pt))
      : (pt = t[258]),
      (Ge = (0, Fr.jsx)(Bn, {
        analyticsChart: r,
        consumerAnalytics: C,
        actions: n,
        dailyLegend: w ? { shares: e } : void 0,
        fillChartHeight: w || O != null,
        activeSeriesKey: he,
        onHoverSeriesChange: w ? ce : void 0,
        emptyMessage: l ?? se.emptyMessage,
        estimatedSpendUsd: xe,
        hasData: C || D ? G !== 0 || c.length > 0 : G > 0,
        hiddenSeriesKeys: Oe,
        hideTotal: ye || d,
        preservePopulatedCardLayout: S,
        scope: _,
        series: c,
        status: v,
        title: me,
        total: Pe,
        totalLabel: pt,
        onChangeSeriesIsolation: C
          ? (e) => {
              N(e == null ? new Set() : Tn(e, c, ge));
            }
          : void 0,
        onToggleSeries: (e) => {
          let t = zn(Oe, e, c, C ? ge : Oe);
          t.has(e) !== !!Oe?.has(e) && N(t);
        },
        children:
          w && O != null
            ? (0, Fr.jsxs)(Fr.Fragment, {
                children: [
                  (0, Fr.jsx)(`div`, {
                    className: `h-full`,
                    role: `slider`,
                    tabIndex: 0,
                    "aria-label": i ?? se.ariaLabel,
                    "aria-valuemin": 0,
                    "aria-valuemax": O.data.length,
                    "aria-valuenow": ee + 1,
                    "aria-valuetext": We,
                    onKeyDown: (e) => {
                      let t = ee;
                      bb867: switch (e.key) {
                        case `ArrowLeft`:
                        case `ArrowDown`:
                          --t;
                          break bb867;
                        case `ArrowRight`:
                        case `ArrowUp`:
                          t += 1;
                          break bb867;
                        case `Home`:
                          t = -1;
                          break bb867;
                        case `End`:
                          t = O.data.length - 1;
                          break bb867;
                        case `Escape`:
                          (e.preventDefault(), e.stopPropagation(), B());
                          return;
                        default:
                          return;
                      }
                      e.preventDefault();
                      let n =
                        O.data[Math.max(-1, Math.min(t, O.data.length - 1))]
                          ?.date ?? null;
                      (L(n), z(null), de(n == null));
                    },
                    children:
                      g == null
                        ? ft
                        : (0, Fr.jsx)(yr, {
                            rangeKey: M,
                            direction: g,
                            reduceMotion: v.reduceMotion,
                            children: ft,
                          }),
                  }),
                  (0, Fr.jsxs)(`div`, {
                    className: `sr-only`,
                    role: `status`,
                    "aria-live": `polite`,
                    children: [
                      We,
                      c.map((t) => {
                        let { key: n, name: r } = t,
                          i = e?.get(n);
                        return Oe?.has(n)
                          ? null
                          : (0, Fr.jsx)(
                              `div`,
                              {
                                children:
                                  i != null && i > 0 && i < 0.001
                                    ? (0, Fr.jsx)(P, {
                                        id: `settings.usage.billing.chart.smallShareAnnouncement`,
                                        defaultMessage: `{series}: less than {threshold}`,
                                        description: `Screen reader announcement of a usage category with a positive share below 0.1 percent for the inspected day or displayed date range`,
                                        values: {
                                          series: r,
                                          threshold: E.formatNumber(0.001, {
                                            style: `percent`,
                                            maximumFractionDigits: 1,
                                          }),
                                        },
                                      })
                                    : (0, Fr.jsx)(P, {
                                        id: `settings.usage.billing.chart.shareAnnouncement`,
                                        defaultMessage: `{series}: {share}`,
                                        description: `Screen reader announcement of a usage category and its percentage of all usage for the inspected day or displayed date range. Share is a formatted percentage, or a dash when unavailable`,
                                        values: {
                                          series: r,
                                          share:
                                            i == null
                                              ? `-`
                                              : E.formatNumber(i, {
                                                  style: `percent`,
                                                  maximumFractionDigits: 1,
                                                }),
                                        },
                                      }),
                              },
                              n,
                            );
                      }),
                    ],
                  }),
                ],
              })
            : ft,
      })),
      (t[67] = n),
      (t[68] = Ae),
      (t[69] = he),
      (t[70] = r),
      (t[71] = i),
      (t[72] = K),
      (t[73] = a),
      (t[74] = le),
      (t[75] = C),
      (t[76] = s),
      (t[77] = l),
      (t[78] = u),
      (t[79] = k),
      (t[80] = Oe),
      (t[81] = d),
      (t[82] = E),
      (t[83] = x),
      (t[84] = ye),
      (t[85] = je),
      (t[86] = U),
      (t[87] = D),
      (t[88] = j),
      (t[89] = ne),
      (t[90] = ee),
      (t[91] = We),
      (t[92] = te),
      (t[93] = Be),
      (t[94] = Ie),
      (t[95] = Ce),
      (t[96] = we),
      (t[97] = ze),
      (t[98] = V),
      (t[99] = S),
      (t[100] = g),
      (t[101] = M),
      (t[102] = O),
      (t[103] = W),
      (t[104] = _),
      (t[105] = w),
      (t[106] = Le?.maximum),
      (t[107] = Le?.minimum),
      (t[108] = fe),
      (t[109] = re),
      (t[110] = v),
      (t[111] = ge),
      (t[112] = y),
      (t[113] = Ne),
      (t[114] = G),
      (t[115] = T),
      (t[116] = be),
      (t[117] = Pe),
      (t[118] = Ge));
  } else Ge = t[118];
  return Ge;
}
function Dr() {
  return null;
}
function Or(e) {
  return (0, Fr.jsx)(vn, { ...e, centerLabels: !0 });
}
function kr(e, t) {
  t.preventDefault();
}
function Ar(e, t) {
  return e + t;
}
function jr(e, t, n, r, i) {
  if (i === `usd`)
    return {
      title: (0, Fr.jsx)(P, {
        id: `settings.usage.billing.spend.title`,
        defaultMessage: `Spend`,
        description: `Metric label for an Enterprise workspace member's native USD spend`,
      }),
      ariaLabel: e.formatMessage({
        id: `settings.usage.billing.spend.chartLabel`,
        defaultMessage: `Spend in USD`,
        description: `Accessible label for the Enterprise workspace member's native USD spend chart`,
      }),
      emptyMessage: (0, Fr.jsx)(P, {
        id: `settings.usage.billing.spend.empty`,
        defaultMessage: `No spend recorded during this period`,
        description: `Empty state for the Enterprise workspace member's native USD spend history when the selected period has no spend`,
      }),
    };
  let a = t
    ? (0, Fr.jsx)(P, {
        id: `settings.usage.billing.chart.empty`,
        defaultMessage: `No usage recorded yet`,
        description: `Empty state for enterprise billing and usage charts`,
      })
    : (0, Fr.jsx)(P, {
        id: `settings.usage.billing.credits.empty`,
        defaultMessage: `No plan usage or credits consumed during this period`,
        description: `Empty state when the selected enterprise workspace usage period has no plan usage or consumed credits`,
      });
  return t
    ? {
        emptyMessage: a,
        title: (0, Fr.jsx)(P, {
          id: `settings.usage.billing.personalUsage.title`,
          defaultMessage: `Plan usage`,
          description: `Chart title showing a Consumer or Business user's own included-plan Codex activity or included plan credits, not separately purchased credits or remaining allowance`,
        }),
        ariaLabel: e.formatMessage({
          id: `settings.usage.billing.personalUsage.chartLabel`,
          defaultMessage: `Plan usage`,
          description: `Accessible label for a Consumer or Business user's included-plan Codex usage chart; values represent relative activity or included plan credits, not separately purchased credits or remaining allowance`,
        }),
      }
    : n === `workspace` || r
      ? {
          emptyMessage: a,
          title: (0, Fr.jsx)(P, {
            id: `settings.usage.billing.credits.title`,
            defaultMessage: `Credits used`,
            description: `Label for the Consumer or enterprise credits usage chart`,
          }),
          ariaLabel: e.formatMessage({
            id: `settings.usage.billing.credits.chartLabel`,
            defaultMessage: `Credits used`,
            description: `Accessible label for the Consumer or enterprise credits usage chart`,
          }),
        }
      : {
          emptyMessage: a,
          title: (0, Fr.jsx)(P, {
            id: `settings.usage.billing.credits.personalTitle`,
            defaultMessage: `Credits spent`,
            description: `Chart title showing separately purchased credits spent by the current Consumer or Business workspace member in Codex desktop analytics settings`,
          }),
          ariaLabel: e.formatMessage({
            id: `settings.usage.billing.credits.personalChartLabel`,
            defaultMessage: `Credits spent`,
            description: `Accessible label for a Consumer or Business workspace member's purchased-credit spending chart in Codex desktop analytics settings`,
          }),
        };
}
var Mr, Nr, Pr, Fr;
function Ir() {
  return (Ir = e(() => {
    ((Mr = Ue()),
      (Nr = t(Pe(), 1)),
      (Pr = Ee()),
      L(),
      wt(),
      Tt(),
      Et(),
      Ct(),
      bt(),
      vt(),
      w(),
      Xt(),
      hn(),
      pn(),
      Bt(),
      vr(),
      Nn(),
      Sn(),
      Tr(),
      En(),
      zt(),
      (Fr = ke()));
  }))();
}
function Lr(e) {
  let t = (0, Br.c)(147),
    {
      data: n,
      preservePopulatedCardLayout: r,
      selectedModel: i,
      scope: a,
      status: o,
    } = e,
    s = r !== void 0 && r,
    c = ie(),
    [l, u] = (0, Vr.useState)(null),
    [d, f] = (0, Vr.useState)(!1),
    [p, m] = (0, Vr.useState)(null),
    [h, g] = (0, Vr.useState)(null),
    _,
    v,
    y,
    b,
    x,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    F,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    ee,
    te,
    ne,
    re,
    ae,
    oe,
    se,
    ce,
    le,
    ue,
    U,
    de,
    fe,
    pe,
    me,
    he;
  if (
    t[0] !== l ||
    t[1] !== n?.data ||
    t[2] !== n?.models ||
    t[3] !== n?.total ||
    t[4] !== c ||
    t[5] !== d ||
    t[6] !== s ||
    t[7] !== a ||
    t[8] !== i ||
    t[9] !== o ||
    t[10] !== h
  ) {
    ((T =
      a === `business`
        ? (n?.models ?? [])
            .filter((e) => {
              let { key: t, total: n } = e;
              return n > 0 && (i == null || t === i);
            })
            .map((e) => {
              let { key: t } = e;
              return {
                key: t,
                name: t === `other` ? c.formatMessage(fr.other) : pt(t),
              };
            })
        : [
            {
              key: `outputTokens`,
              name: c.formatMessage({
                id: `settings.usage.billing.tokens.output`,
                defaultMessage: `Output`,
                description: `Output token series in enterprise token usage charts`,
              }),
            },
            {
              key: `uncachedInputTokens`,
              name: c.formatMessage({
                id: `settings.usage.billing.tokens.uncachedInput`,
                defaultMessage: `Uncached input`,
                description: `Uncached input token series in enterprise token usage charts`,
              }),
            },
            {
              key: `cachedInputTokens`,
              name: c.formatMessage({
                id: `settings.usage.billing.tokens.cachedInput`,
                defaultMessage: `Cached input`,
                description: `Cached input token series in enterprise token usage charts`,
              }),
            },
          ]),
      (C =
        h != null &&
        !T.some((e) => {
          let { key: t } = e;
          return !h.has(t);
        })
          ? null
          : h),
      (x = n?.data.map((e) => {
        if (a === `business` || i == null) return e;
        let t = e.tokensByModel[i];
        return {
          ...e,
          uncachedInputTokens: t?.uncachedInputTokens ?? 0,
          cachedInputTokens: t?.cachedInputTokens ?? 0,
          outputTokens: t?.outputTokens ?? 0,
        };
      })));
    let e;
    t[51] !== n?.models || t[52] !== n?.total || t[53] !== i
      ? ((e =
          i == null
            ? n?.total
            : n?.models.find((e) => {
                let { key: t } = e;
                return t === i;
              })?.total),
        (t[51] = n?.models),
        (t[52] = n?.total),
        (t[53] = i),
        (t[54] = e))
      : (e = t[54]);
    let r = e,
      p;
    (t[55] === C
      ? (p = t[56])
      : ((p = (e) => {
          let { key: t } = e;
          return !C?.has(t);
        }),
        (t[55] = C),
        (t[56] = p)),
      (w = T.map(zr).filter(p)));
    let S =
      r == null || !C?.size
        ? r
        : r -
          (x?.reduce(
            (e, t) =>
              e +
              T.reduce(
                (e, n) =>
                  C.has(n.key)
                    ? e +
                      (n.key === `outputTokens` ||
                      n.key === `uncachedInputTokens` ||
                      n.key === `cachedInputTokens`
                        ? t[n.key]
                        : (t.tokensByModel[n.key]?.totalTokens ?? 0))
                    : e,
                0,
              ),
            0,
          ) ?? 0);
    ((b = Bn),
      (V = l),
      t[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((H = (0, Hr.jsx)(P, {
            id: `settings.usage.billing.tokens.empty`,
            defaultMessage: `No tokens used during this period`,
            description: `Empty state when the selected enterprise workspace usage period has no tokens consumed`,
          })),
          (t[57] = H))
        : (H = t[57]),
      (ee = (r ?? 0) > 0),
      (te = s),
      (ne = (e) => {
        g(zn(C, e, T, C));
      }),
      (re = a),
      (ae = C),
      (se = T),
      (ce = o),
      t[58] === a
        ? (le = t[59])
        : ((le =
            a === `workspace`
              ? (0, Hr.jsx)(P, {
                  id: `settings.usage.billing.tokens.title`,
                  defaultMessage: `Tokens used`,
                  description: `Label for the enterprise token usage chart`,
                })
              : (0, Hr.jsx)(P, {
                  id: `settings.usage.billing.tokens.personalTitle`,
                  defaultMessage: `Total tokens`,
                  description: `Chart title showing the total input, output, and cached tokens consumed by the current Business workspace member in Codex desktop analytics settings`,
                })),
          (t[58] = a),
          (t[59] = le)),
      (ue = S),
      (y = Dn),
      (I = d),
      t[60] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = () => {
            (m(null), u(null));
          }),
          (t[60] = R))
        : (R = t[60]),
      (z = f),
      (B = a),
      (v = Lt),
      t[61] !== c || t[62] !== a
        ? ((D =
            a === `workspace`
              ? c.formatMessage({
                  id: `settings.usage.billing.tokens.chartLabel`,
                  defaultMessage: `Tokens used`,
                  description: `Accessible label for the enterprise token usage chart`,
                })
              : c.formatMessage({
                  id: `settings.usage.billing.tokens.personalChartLabel`,
                  defaultMessage: `Total tokens`,
                  description: `Accessible label for a Business workspace member's chart of total input, output, and cached tokens in Codex desktop analytics settings`,
                })),
          (t[61] = c),
          (t[62] = a),
          (t[63] = D))
        : (D = t[63]),
      (O = x),
      t[64] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = { top: 4, right: 0, left: 0, bottom: 0 }), (t[64] = k))
        : (k = t[64]),
      (A = a === `workspace` ? void 0 : Rr),
      t[65] === a
        ? ((j = t[66]), (M = t[67]))
        : ((j = () => {
            (m(null), a !== `workspace` && u(null));
          }),
          (M = (e, t) => {
            m(kn(t, a === `workspace`));
          }),
          (t[65] = a),
          (t[66] = j),
          (t[67] = M)),
      t[68] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, Hr.jsx)(Ot, {
            stroke: `var(--color-border-subtle)`,
            vertical: !1,
          })),
          (F = (0, Hr.jsx)(mn, { unit: `tokens` })),
          (t[68] = N),
          (t[69] = F))
        : ((N = t[68]), (F = t[69])),
      (_ = yt),
      (L = !1),
      (oe = `date`),
      (U = 22),
      (de = 0),
      (fe = 32),
      (pe = vn),
      t[70] === c
        ? (me = t[71])
        : ((me = (e) => Nt(e, c)), (t[70] = c), (t[71] = me)),
      (he = !1),
      (E = Ut(x)),
      (t[0] = l),
      (t[1] = n?.data),
      (t[2] = n?.models),
      (t[3] = n?.total),
      (t[4] = c),
      (t[5] = d),
      (t[6] = s),
      (t[7] = a),
      (t[8] = i),
      (t[9] = o),
      (t[10] = h),
      (t[11] = _),
      (t[12] = v),
      (t[13] = y),
      (t[14] = b),
      (t[15] = x),
      (t[16] = C),
      (t[17] = w),
      (t[18] = T),
      (t[19] = E),
      (t[20] = D),
      (t[21] = O),
      (t[22] = k),
      (t[23] = A),
      (t[24] = j),
      (t[25] = M),
      (t[26] = N),
      (t[27] = F),
      (t[28] = I),
      (t[29] = L),
      (t[30] = R),
      (t[31] = z),
      (t[32] = B),
      (t[33] = V),
      (t[34] = H),
      (t[35] = ee),
      (t[36] = te),
      (t[37] = ne),
      (t[38] = re),
      (t[39] = ae),
      (t[40] = oe),
      (t[41] = se),
      (t[42] = ce),
      (t[43] = le),
      (t[44] = ue),
      (t[45] = U),
      (t[46] = de),
      (t[47] = fe),
      (t[48] = pe),
      (t[49] = me),
      (t[50] = he));
  } else
    ((_ = t[11]),
      (v = t[12]),
      (y = t[13]),
      (b = t[14]),
      (x = t[15]),
      (C = t[16]),
      (w = t[17]),
      (T = t[18]),
      (E = t[19]),
      (D = t[20]),
      (O = t[21]),
      (k = t[22]),
      (A = t[23]),
      (j = t[24]),
      (M = t[25]),
      (N = t[26]),
      (F = t[27]),
      (I = t[28]),
      (L = t[29]),
      (R = t[30]),
      (z = t[31]),
      (B = t[32]),
      (V = t[33]),
      (H = t[34]),
      (ee = t[35]),
      (te = t[36]),
      (ne = t[37]),
      (re = t[38]),
      (ae = t[39]),
      (oe = t[40]),
      (se = t[41]),
      (ce = t[42]),
      (le = t[43]),
      (ue = t[44]),
      (U = t[45]),
      (de = t[46]),
      (fe = t[47]),
      (pe = t[48]),
      (me = t[49]),
      (he = t[50]));
  let ge;
  t[72] !== _ ||
  t[73] !== E ||
  t[74] !== L ||
  t[75] !== oe ||
  t[76] !== U ||
  t[77] !== de ||
  t[78] !== fe ||
  t[79] !== pe ||
  t[80] !== me ||
  t[81] !== he
    ? ((ge = (0, Hr.jsx)(_, {
        axisLine: L,
        dataKey: oe,
        height: U,
        interval: de,
        minTickGap: fe,
        tick: pe,
        tickFormatter: me,
        tickLine: he,
        ticks: E,
      })),
      (t[72] = _),
      (t[73] = E),
      (t[74] = L),
      (t[75] = oe),
      (t[76] = U),
      (t[77] = de),
      (t[78] = fe),
      (t[79] = pe),
      (t[80] = me),
      (t[81] = he),
      (t[82] = ge))
    : (ge = t[82]);
  let _e = !d && void 0,
    W;
  t[83] !== l || t[84] !== C || t[85] !== a || t[86] !== T
    ? ((W = (0, Hr.jsx)(Gt, {
        activeSeriesKey: l,
        hiddenSeriesKeys: C,
        scope: a,
        series: T,
        unit: `tokens`,
      })),
      (t[83] = l),
      (t[84] = C),
      (t[85] = a),
      (t[86] = T),
      (t[87] = W))
    : (W = t[87]);
  let ve;
  t[88] === p
    ? (ve = t[89])
    : ((ve = p == null && (0, Hr.jsx)(bn, {})), (t[88] = p), (t[89] = ve));
  let G;
  t[90] === p
    ? (G = t[91])
    : ((G = p == null ? void 0 : On(p)), (t[90] = p), (t[91] = G));
  let ye;
  t[92] !== _e || t[93] !== W || t[94] !== ve || t[95] !== G
    ? ((ye = (0, Hr.jsx)(xt, {
        active: _e,
        isAnimationActive: !1,
        content: W,
        cursor: ve,
        position: G,
      })),
      (t[92] = _e),
      (t[93] = W),
      (t[94] = ve),
      (t[95] = G),
      (t[96] = ye))
    : (ye = t[96]);
  let be;
  if (
    t[97] !== C ||
    t[98] !== a ||
    t[99] !== T ||
    t[100] !== p ||
    t[101] !== o
  ) {
    let e;
    (t[103] !== C || t[104] !== a || t[105] !== p || t[106] !== o
      ? ((e = (e, t) => {
          let n =
            e.key === `outputTokens` ||
            e.key === `uncachedInputTokens` ||
            e.key === `cachedInputTokens`
              ? e.key
              : (t) => t.tokensByModel[e.key]?.totalTokens ?? 0;
          return (0, Hr.jsx)(
            jt,
            {
              className: S(
                !o.reduceMotion &&
                  `transition-opacity duration-basic ease-basic motion-reduce:transition-none`,
                C?.has(e.key) && `pointer-events-none opacity-0`,
              ),
              activeDot: !1,
              animationDuration: 200,
              animationEasing: `ease-out`,
              animationInterpolateFn: Vn,
              animationMatchBy: wn,
              dataKey: n,
              dot: !1,
              isAnimationActive:
                !o.reduceMotion &&
                !!o.animateDataChanges &&
                (a === `workspace` || p == null),
              name: e.key,
              onMouseEnter: () => {
                u(e.key);
              },
              onMouseLeave: () => {
                u(null);
              },
              shape: { visibleLength: null },
              stroke: Zt[t % Zt.length],
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: 2,
              type: `linear`,
            },
            e.key,
          );
        }),
        (t[103] = C),
        (t[104] = a),
        (t[105] = p),
        (t[106] = o),
        (t[107] = e))
      : (e = t[107]),
      (be = T.map(e)),
      (t[97] = C),
      (t[98] = a),
      (t[99] = T),
      (t[100] = p),
      (t[101] = o),
      (t[102] = be));
  } else be = t[102];
  let xe;
  t[108] !== x || t[109] !== w || t[110] !== p
    ? ((xe = (0, Hr.jsx)(Fn, { data: x, pointer: p, series: w })),
      (t[108] = x),
      (t[109] = w),
      (t[110] = p),
      (t[111] = xe))
    : (xe = t[111]);
  let Se;
  t[112] !== v ||
  t[113] !== D ||
  t[114] !== O ||
  t[115] !== k ||
  t[116] !== A ||
  t[117] !== j ||
  t[118] !== M ||
  t[119] !== N ||
  t[120] !== F ||
  t[121] !== ge ||
  t[122] !== ye ||
  t[123] !== be ||
  t[124] !== xe
    ? ((Se = (0, Hr.jsxs)(v, {
        "aria-label": D,
        data: O,
        margin: k,
        onMouseDown: A,
        onMouseLeave: j,
        onMouseMove: M,
        children: [N, F, ge, ye, be, xe],
      })),
      (t[112] = v),
      (t[113] = D),
      (t[114] = O),
      (t[115] = k),
      (t[116] = A),
      (t[117] = j),
      (t[118] = M),
      (t[119] = N),
      (t[120] = F),
      (t[121] = ge),
      (t[122] = ye),
      (t[123] = be),
      (t[124] = xe),
      (t[125] = Se))
    : (Se = t[125]);
  let K;
  t[126] !== y ||
  t[127] !== I ||
  t[128] !== R ||
  t[129] !== z ||
  t[130] !== B ||
  t[131] !== Se
    ? ((K = (0, Hr.jsx)(y, {
        isTooltipDismissed: I,
        onResetHover: R,
        onTooltipDismissedChange: z,
        scope: B,
        children: Se,
      })),
      (t[126] = y),
      (t[127] = I),
      (t[128] = R),
      (t[129] = z),
      (t[130] = B),
      (t[131] = Se),
      (t[132] = K))
    : (K = t[132]);
  let Ce;
  return (
    t[133] !== b ||
    t[134] !== V ||
    t[135] !== H ||
    t[136] !== ee ||
    t[137] !== te ||
    t[138] !== ne ||
    t[139] !== re ||
    t[140] !== ae ||
    t[141] !== se ||
    t[142] !== ce ||
    t[143] !== le ||
    t[144] !== ue ||
    t[145] !== K
      ? ((Ce = (0, Hr.jsx)(b, {
          activeSeriesKey: V,
          emptyMessage: H,
          hasData: ee,
          preservePopulatedCardLayout: te,
          onToggleSeries: ne,
          scope: re,
          hiddenSeriesKeys: ae,
          series: se,
          status: ce,
          title: le,
          total: ue,
          children: K,
        })),
        (t[133] = b),
        (t[134] = V),
        (t[135] = H),
        (t[136] = ee),
        (t[137] = te),
        (t[138] = ne),
        (t[139] = re),
        (t[140] = ae),
        (t[141] = se),
        (t[142] = ce),
        (t[143] = le),
        (t[144] = ue),
        (t[145] = K),
        (t[146] = Ce))
      : (Ce = t[146]),
    Ce
  );
}
function Rr(e, t) {
  t.preventDefault();
}
function zr(e, t) {
  return {
    key: e.key,
    name: e.name,
    color: Zt[t % Zt.length],
    value: (t) =>
      e.key === `outputTokens` ||
      e.key === `uncachedInputTokens` ||
      e.key === `cachedInputTokens`
        ? t[e.key]
        : (t.tokensByModel[e.key]?.totalTokens ?? 0),
  };
}
var Br, Vr, Hr;
function Ur() {
  return (Ur = e(() => {
    ((Br = Ue()),
      U(),
      (Vr = Ee()),
      L(),
      Mt(),
      Ct(),
      At(),
      bt(),
      vt(),
      Xt(),
      pr(),
      hn(),
      pn(),
      Nn(),
      Sn(),
      En(),
      zt(),
      (Hr = ke()));
  }))();
}
function Wr(e, t, n) {
  let r = new Map(),
    i = [],
    a = {};
  for (let n of e) {
    if (n.attribution == null) return;
    let e = {};
    a[n.date] = 0;
    for (let i of n.attribution) {
      a[n.date] += i.value;
      let o = {
        feature:
          i.thread_source === `aeon_child`
            ? `agent_created_thread`
            : i.thread_source,
        "turn-start": `start-${i.turn_trigger}`,
        model: i.model,
        surface: i.surface,
      }[t];
      ((e[o] = (e[o] ?? 0) + i.value), r.set(o, (r.get(o) ?? 0) + i.value));
    }
    i.push({ date: n.date, values: e });
  }
  let o = [...r.entries()]
    .sort(([e], [t]) => e.localeCompare(t))
    .map(([e, t]) => ({ key: e, total: t, label: n(e) }));
  return {
    data: i,
    series: o,
    total: o.reduce((e, t) => e + t.total, 0),
    bucketTotals: a,
  };
}
function Gr(e) {
  let t = (0, qr.c)(14),
    { ariaLabel: n, breakdown: r, triggerWidth: i, onChange: a } = e,
    o = (i === void 0 ? `fixed` : i) === `fixed` && `w-32`,
    s;
  t[0] === o ? (s = t[1]) : ((s = S(`shrink-0`, o)), (t[0] = o), (t[1] = s));
  let c;
  t[2] === r
    ? (c = t[3])
    : ((c = (0, Jr.jsx)(`span`, {
        className: `truncate`,
        children: (0, Jr.jsx)(Kr, { breakdown: r }),
      })),
      (t[2] = r),
      (t[3] = c));
  let l;
  t[4] !== n || t[5] !== s || t[6] !== c
    ? ((l = (0, Jr.jsx)(rt, { className: s, "aria-label": n, children: c })),
      (t[4] = n),
      (t[5] = s),
      (t[6] = c),
      (t[7] = l))
    : (l = t[7]);
  let u;
  t[8] !== r || t[9] !== a
    ? ((u = Yr.map((e) =>
        (0, Jr.jsx)(
          Te.Item,
          {
            "aria-checked": r === e,
            RightIcon: r === e ? V : void 0,
            role: `menuitemradio`,
            onSelect: () => a(e),
            children: (0, Jr.jsx)(Kr, { breakdown: e }),
          },
          e,
        ),
      )),
      (t[8] = r),
      (t[9] = a),
      (t[10] = u))
    : (u = t[10]);
  let d;
  return (
    t[11] !== l || t[12] !== u
      ? ((d = (0, Jr.jsx)(Re, {
          align: `start`,
          contentWidth: `menuNarrow`,
          triggerButton: l,
          children: u,
        })),
        (t[11] = l),
        (t[12] = u),
        (t[13] = d))
      : (d = t[13]),
    d
  );
}
function Kr(e) {
  let t = (0, qr.c)(2),
    { breakdown: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Jr.jsx)(P, {
          id: `consumerUsage.breakdown.label`,
          defaultMessage: `{breakdown, select, feature {By feature} model {By model} surface {By surface} other {By turn start}}`,
          description: `Chart grouping options; all options include usage from every feature. By turn start groups usage by what started each turn`,
          values: { breakdown: n },
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var qr, Jr, Yr;
function Xr() {
  return (Xr = e(() => {
    ((qr = Ue()),
      U(),
      L(),
      ze(),
      Je(),
      tt(),
      (Jr = ke()),
      (Yr = [`feature`, `model`, `surface`, `turn-start`]));
  }))();
}
function Zr(e, t, n) {
  if (n === `model` && t !== `unknown`) return t;
  switch (t) {
    case `cli`:
    case `mobile`:
    case `slack`:
    case `linear`:
    case `jetbrains`:
    case `sdk`:
    case `exec`:
    case `github`:
    case `github_code_review`:
    case `other`:
      return e.formatMessage(fr[t]);
  }
  if (n === `turn-start`) {
    let n = t.slice(6);
    return (
      e.formatMessage(
        {
          id: `consumerUsage.series.turnTriggerLabel`,
          defaultMessage: `{trigger, select,
        user {User messages}
        composer {User messages}
        composer_queue {Queued messages}
        composer_queue_run_now {Manually started queued messages}
        automation_cron_scheduled {Scheduled automations}
        automation_cron_run_now {Manually started automations}
        automation_heartbeat_scheduled {Scheduled follow-ups}
        automation_heartbeat_run_now {Manually started follow-ups}
        ambient_suggestion_task {Suggested tasks}
        environment_onboarding {Environment setup}
        pull_request_review_chat {PR review conversations}
        app_tool_create_thread {Agent-created tasks}
        app_tool_send_message {Agent follow-ups}
        app_update_resume {App update resumes}
        artifact_comment {Artifact comments}
        avatar_quick_chat {Avatar chats}
        avatar_follow_up {Avatar follow-ups}
        avatar_implement_plan {Avatar plan execution}
        capacity_retry_automatic {Automatic retries after capacity limits}
        capacity_retry_manual {Manual retries after capacity limits}
        chatgpt_handoff {ChatGPT handoffs}
        code_review {Code review}
        codex_replay {Codex replay}
        conversational_onboarding {Onboarding}
        conversational_onboarding_revert {Onboarding resets}
        edit_user_message {Edited messages}
        image_edit {Image edits}
        implement_todo {TODO implementation}
        local_environment_configuration {Environment configuration}
        mcp_app_follow_up {App follow-ups}
        notification_reply {Notification replies}
        onboarding_checklist {Onboarding checklist}
        plan_feedback {Plan feedback}
        plan_implementation {Plan implementation}
        plugin_suggestion_connected {Connected plugin suggestions}
        pull_request_fix_setup {PR fix setup}
        queued_side_chat {Queued side chats}
        resume_interrupted_task {Resumed tasks}
        safety_buffer_retry {Safety retries}
        send_user_message_async_question {Replies to agent questions}
        security_remediation {Security remediation}
        security_scan {Security scans}
        side_chat {Side chats}
        slides_outline {Slide outlines}
        thread_handoff {Task handoffs}
        visualization_follow_up {Visualization follow-ups}
        visualization_repair {Visualization repairs}
        visualization_sites_handoff {Site creation from visualizations}
        guardian_classifier {Auto review checks}
        guardian_review {Auto review}
        goal {Goal continuations}
        queue {Queued turns}
        retry {Retries}
        realtime {Realtime}
        persistent_mode {Persistent continuations}
        unknown {Unknown}
        other {}
      }`,
          description: `Legend label for the recorded reason a task turn started. User messages come from the composer. Automations run on a recurring schedule; follow-ups are scheduled within an existing task. Run now means manually started. Queued messages wait for an active turn to finish. Unrecognized identifiers are shown as readable words; their underlying category is unchanged.`,
        },
        { trigger: n },
      ) || Zr(e, n, `feature`)
    );
  }
  return e.formatMessage(
    {
      id: `consumerUsage.series.sourceLabel`,
      defaultMessage: `{key, select,
        agent_created_thread {Agent-created tasks}
        agent_forked_thread {Agent-forked tasks}
        ambient_suggestion_safety {Suggestion safety checks}
        ambient_suggestion_task {Suggested tasks}
        ambient_suggestions {Proactive suggestions}
        automated_review {Automated code review}
        automation {Automations}
        avatar_quick_chat {Avatar chats}
        chatgpt_handoff {ChatGPT handoffs}
        code_review {Code review}
        codex_replay {Codex replay}
        codex_web_code_review {Cloud code review}
        codex_web_pr {Cloud coding}
        codex_web_qa {Cloud questions}
        codex_web_security_review {Cloud security review}
        commit_message {Commit messages}
        commit_pull_request_message {Commit and PR descriptions}
        computer_history {Computer history}
        conversation_digest {Conversation digests}
        conversational_onboarding {Onboarding}
        dictation_cleanup {Dictation cleanup}
        guardian_classifier {Auto review checks}
        guardian_review {Auto review}
        implement_todo {TODO implementation}
        inline_edit {Inline edits}
        local_environment_configuration {Environment configuration}
        mcp_app_follow_up {App follow-ups}
        mcp_extension_host {App integrations}
        memory_consolidation {Memory updates}
        onboarding_checklist {Onboarding checklist}
        pull_request_fix_automation {Automated PR fixes}
        pull_request_message {PR descriptions}
        realtime_voice {Realtime voice}
        security_remediation {Security remediation}
        security_scan {Security scans}
        subagent {Subagents}
        system {System}
        thread_description {Task descriptions}
        thread_summary {Task summaries}
        thread_title {Task titles}
        thread_title_reconsideration {Task title updates}
        title {Titles}
        title_generation {Title generation}
        user {Tasks}
        voice_chat {Voice chats}
        worktree_setup_auto_fix {Worktree setup repairs}
        vscode {VS Code}
        web {Web}
        work_web {Web (Work)}
        work_mobile {Mobile (Work)}
        desktop_app {Desktop app}
        work_desktop {Desktop (Work)}
        agent_identity {Workspace agents}
        unknown {Unknown}
      other {{fallback}}
    }`,
      description: `Legend label for a recorded consumer usage source. Tasks are user-created tasks; technical sources are separate categories. Preserve brand names. Unrecognized identifiers are shown as readable words without merging categories. Model identifiers bypass this formatter.`,
    },
    { key: t, fallback: (0, Qr.default)(t.replace(/[_:-]+/g, ` `)) },
  );
}
var Qr;
function $r() {
  return ($r = e(() => {
    ((Qr = t(ot(), 1)), pr());
  }))();
}
function ei(e) {
  let t = (0, ti.c)(55),
    { buckets: n, days: r, onDaysChange: i, pagination: a, status: o } = e,
    s = (0, ni.use)(yn)?.scope ?? null,
    c = ie(),
    [l, u] = (0, ni.useState)(`feature`),
    [d, f] = (0, ni.useState)(!1),
    [p, m] = (0, ni.useState)(0),
    h;
  t[0] !== l || t[1] !== n || t[2] !== c
    ? ((h = n == null ? void 0 : Wr(n, l, (e) => Zr(c, e, l))),
      (t[0] = l),
      (t[1] = n),
      (t[2] = c),
      (t[3] = h))
    : (h = t[3]);
  let g = h,
    _;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, ri.jsx)(J.Header, {
        subtitleWrap: `wrap`,
        title: (0, ri.jsx)(P, {
          id: `consumerUsage.history.title`,
          defaultMessage: `Usage history`,
          description: `Heading for total usage across plan allowances and purchased credits`,
        }),
        subtitle: (0, ri.jsx)(P, {
          id: `consumerUsage.history.description`,
          defaultMessage: `See how plan usage and credits were consumed in Work, Codex, and other agentic tasks. Conversations in Chat are not included.`,
          description: `Description of usage history covering plan allowances and credits for agentic work, excluding Chat conversations`,
        }),
      })),
      (t[4] = _))
    : (_ = t[4]);
  let v;
  t[5] === c
    ? (v = t[6])
    : ((v = c.formatMessage({
        id: `consumerAnalyticsPreview.history.period`,
        defaultMessage: `Usage history date range`,
        description: `Accessible label for the date range of total usage history, including plan usage and credits`,
      })),
      (t[5] = c),
      (t[6] = v));
  let y;
  t[7] === i
    ? (y = t[8])
    : ((y = (e) => {
        (m(0), i(e));
      }),
      (t[7] = i),
      (t[8] = y));
  let b;
  t[9] !== r || t[10] !== v || t[11] !== y
    ? ((b = (0, ri.jsx)(Vt, { ariaLabel: v, days: r, onChange: y })),
      (t[9] = r),
      (t[10] = v),
      (t[11] = y),
      (t[12] = b))
    : (b = t[12]);
  let x;
  t[13] === c
    ? (x = t[14])
    : ((x = c.formatMessage({
        id: `consumerUsage.history.breakdown`,
        defaultMessage: `Group usage history`,
        description: `Accessible label for grouping total usage by feature, model, surface, or how each turn started`,
      })),
      (t[13] = c),
      (t[14] = x));
  let S;
  t[15] !== s || t[16] !== l
    ? ((S = (e) => {
        e !== l &&
          ((e === `model` || e === `surface`) && fn(s, `usage_history`, e),
          f(!0),
          u(e));
      }),
      (t[15] = s),
      (t[16] = l),
      (t[17] = S))
    : (S = t[17]);
  let C;
  t[18] !== l || t[19] !== x || t[20] !== S
    ? ((C = (0, ri.jsx)(Gr, {
        ariaLabel: x,
        breakdown: l,
        triggerWidth: `content`,
        onChange: S,
      })),
      (t[18] = l),
      (t[19] = x),
      (t[20] = S),
      (t[21] = C))
    : (C = t[21]);
  let w;
  t[22] !== b || t[23] !== C
    ? ((w = (0, ri.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-between gap-2 select-none`,
        children: [b, C],
      })),
      (t[22] = b),
      (t[23] = C),
      (t[24] = w))
    : (w = t[24]);
  let T;
  t[25] === c
    ? (T = t[26])
    : ((T = c.formatMessage({
        id: `consumerUsage.history.chartLabel`,
        defaultMessage: `Compare total usage by day, including plan usage and credits.`,
        description: `Accessible description of relative daily usage across plan allowances and purchased credits`,
      })),
      (t[25] = c),
      (t[26] = T));
  let E = a?.offsetDays,
    D;
  t[27] !== r || t[28] !== E
    ? ((D = un(r, E)), (t[27] = r), (t[28] = E), (t[29] = D))
    : (D = t[29]);
  let O;
  t[30] !== r ||
  t[31] !== c ||
  t[32] !== a ||
  t[33] !== o.isLoading ||
  t[34] !== o.isUpdating
    ? ((O =
        a == null
          ? void 0
          : (0, ri.jsxs)(`div`, {
              className: `flex items-center justify-end`,
              children: [
                (0, ri.jsx)(j, {
                  "aria-label": c.formatMessage({
                    id: `consumerUsage.history.previousPeriod`,
                    defaultMessage: `Previous period`,
                    description: `Move the usage history chart to the previous 7-day or 30-day period`,
                  }),
                  color: `ghostActive`,
                  radius: `large`,
                  size: `iconCircle`,
                  disabled: o.isLoading || o.isUpdating,
                  onClick: () => {
                    (f(!1), m(-1), a.onOffsetDaysChange(a.offsetDays + r));
                  },
                  children: (0, ri.jsx)(k, {
                    className: `rtl:rotate-180`,
                    asset: xe,
                  }),
                }),
                (0, ri.jsx)(j, {
                  "aria-label": c.formatMessage({
                    id: `consumerUsage.history.nextPeriod`,
                    defaultMessage: `Next period`,
                    description: `Move the usage history chart to the next 7-day or 30-day period, up to the current period`,
                  }),
                  color: `ghostActive`,
                  radius: `large`,
                  size: `iconCircle`,
                  disabled: a.offsetDays === 0 || o.isLoading || o.isUpdating,
                  onClick: () => {
                    (f(!1),
                      m(1),
                      a.onOffsetDaysChange(Math.max(0, a.offsetDays - r)));
                  },
                  children: (0, ri.jsx)(k, {
                    className: `rtl:rotate-180`,
                    asset: ve,
                  }),
                }),
              ],
            })),
      (t[30] = r),
      (t[31] = c),
      (t[32] = a),
      (t[33] = o.isLoading),
      (t[34] = o.isUpdating),
      (t[35] = O))
    : (O = t[35]);
  let A;
  t[36] !== n || t[37] !== g
    ? ((A =
        n != null && g == null
          ? (0, ri.jsx)(P, {
              id: `consumerUsage.history.unavailableAttribution`,
              defaultMessage: `Usage breakdown is unavailable for this period`,
              description: `Shown when historical usage exists but the API does not have category attribution for the selected dates`,
            })
          : (0, ri.jsx)(P, {
              id: `consumerUsage.history.emptyPeriod`,
              defaultMessage: `No usage recorded during this period`,
              description: `Shown when no plan usage or purchased credits were consumed during the selected usage history period`,
            })),
      (t[36] = n),
      (t[37] = g),
      (t[38] = A))
    : (A = t[38]);
  let M = (g?.data.length ?? r) > 7 ? 18 : 38,
    N = !o.reduceMotion && (d || (p === 0 && o.animateDataChanges)),
    F;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = () => f(!1)), (t[39] = F))
    : (F = t[39]);
  let I;
  t[40] !== o || t[41] !== N
    ? ((I = { ...o, animateDataChanges: N, onAnimationEnd: F }),
      (t[40] = o),
      (t[41] = N),
      (t[42] = I))
    : (I = t[42]);
  let L;
  t[43] !== g ||
  t[44] !== p ||
  t[45] !== T ||
  t[46] !== D ||
  t[47] !== O ||
  t[48] !== A ||
  t[49] !== M ||
  t[50] !== I
    ? ((L = (0, ri.jsx)(Er, {
        consumerAnalytics: !0,
        selectedDayLegend: !0,
        breakdown: `model`,
        scope: `consumer`,
        isPersonalUsage: !0,
        preservePopulatedCardLayout: !0,
        ariaLabel: T,
        data: g,
        dateRange: D,
        hideTotal: !0,
        rangeDirection: p,
        actions: O,
        emptyMessage: A,
        barSize: M,
        status: I,
      })),
      (t[43] = g),
      (t[44] = p),
      (t[45] = T),
      (t[46] = D),
      (t[47] = O),
      (t[48] = A),
      (t[49] = M),
      (t[50] = I),
      (t[51] = L))
    : (L = t[51]);
  let R;
  return (
    t[52] !== L || t[53] !== w
      ? ((R = (0, ri.jsxs)(J, {
          children: [
            _,
            (0, ri.jsxs)(J.Content, { className: `gap-3`, children: [w, L] }),
          ],
        })),
        (t[52] = L),
        (t[53] = w),
        (t[54] = R))
      : (R = t[54]),
    R
  );
}
var ti, ni, ri;
function ii() {
  return (ii = e(() => {
    ((ti = Ue()),
      te(),
      W(),
      (ni = Ee()),
      L(),
      z(),
      ne(),
      ct(),
      Rt(),
      Ir(),
      sn(),
      Mn(),
      Xr(),
      $r(),
      (ri = ke()));
  }))();
}
function ai(e, t) {
  if (e?.data_as_of == null) return;
  let n = Date.parse(e.data_as_of),
    r = {
      feature: `thread_source`,
      "turn-start": `turn_trigger`,
      model: `model`,
      surface: `surface`,
    }[t.breakdown];
  return {
    asOf: n,
    coverage: e.coverage_complete ? `complete` : `partial`,
    periods: e.periods
      .filter(
        (e) => e.window_minutes === (t.limit === `fiveHour` ? 300 : 10080),
      )
      .sort((e, t) => Date.parse(t.starts_at) - Date.parse(e.starts_at))
      .map((e) => {
        let t = e.breakdowns?.find((e) => e.dimension === r);
        return {
          id: e.id,
          interval: {
            startAt: Date.parse(e.starts_at),
            endAt: Date.parse(e.ends_at),
          },
          status: Date.parse(e.ends_at) > n ? `current` : `ended`,
          usedBasisPoints: e.used_basis_points,
          accountingComplete: e.accounting_complete,
          breakdown:
            t == null
              ? null
              : {
                  rows: t.rows.map((e) => ({
                    key: r === `turn_trigger` ? `start-${e.key}` : e.key,
                    basisPoints: e.basis_points,
                  })),
                },
        };
      }),
  };
}
function oi(e) {
  let t = (0, fi.c)(55),
    {
      period: n,
      asOf: r,
      limit: i,
      breakdown: a,
      expanded: o,
      onToggle: s,
      reduceMotion: c,
    } = e,
    l = ie(),
    d = (0, pi.useId)(),
    f;
  t[0] !== l ||
  t[1] !== i ||
  t[2] !== n.interval.endAt ||
  t[3] !== n.interval.startAt ||
  t[4] !== n.status
    ? ((f = l.formatMessage(
        {
          id: `consumerAnalyticsPreview.limitHistory.openPeriod`,
          defaultMessage: `{limit, select, fiveHour {5-hour period} other {Weekly period}} from {start} to {end} UTC{current, select, yes {, current at last update} other {}}`,
          description: `Expand or collapse the usage details for this exact reset period, including full dates and current-period status`,
        },
        {
          limit: i,
          start: l.formatDate(n.interval.startAt, {
            year: `numeric`,
            month: `short`,
            day: `numeric`,
            hour: `numeric`,
            minute: `2-digit`,
            timeZone: `UTC`,
          }),
          end: l.formatDate(n.interval.endAt, {
            year: `numeric`,
            month: `short`,
            day: `numeric`,
            hour: `numeric`,
            minute: `2-digit`,
            timeZone: `UTC`,
          }),
          current: n.status === `current` ? `yes` : `no`,
        },
      )),
      (t[0] = l),
      (t[1] = i),
      (t[2] = n.interval.endAt),
      (t[3] = n.interval.startAt),
      (t[4] = n.status),
      (t[5] = f))
    : (f = t[5]);
  let p = f,
    m;
  t[6] !== o || t[7] !== s || t[8] !== p || t[9] !== d
    ? ((m = (0, X.jsx)(j, {
        className: `absolute inset-0 w-full`,
        "aria-controls": d,
        "aria-expanded": o,
        "aria-label": p,
        color: `ghostMuted`,
        focusRing: `inset`,
        size: `inline`,
        onPointerDown: si,
        onClick: s,
      })),
      (t[6] = o),
      (t[7] = s),
      (t[8] = p),
      (t[9] = d),
      (t[10] = m))
    : (m = t[10]);
  let h;
  t[11] !== p || t[12] !== m
    ? ((h = (0, X.jsx)(ge, {
        tooltipContent: p,
        closeOnTriggerClick: !0,
        children: m,
      })),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h))
    : (h = t[13]);
  let g;
  t[14] !== l ||
  t[15] !== i ||
  t[16] !== n.interval.endAt ||
  t[17] !== n.interval.startAt
    ? ((g = l.formatDateTimeRange(n.interval.startAt, n.interval.endAt, {
        month: `short`,
        day: `numeric`,
        ...(i === `fiveHour` ? { hour: `numeric`, minute: `2-digit` } : {}),
        timeZone: `UTC`,
      })),
      (t[14] = l),
      (t[15] = i),
      (t[16] = n.interval.endAt),
      (t[17] = n.interval.startAt),
      (t[18] = g))
    : (g = t[18]);
  let _;
  t[19] === g
    ? (_ = t[20])
    : ((_ = (0, X.jsx)(`span`, {
        className: `min-w-0 whitespace-normal`,
        children: g,
      })),
      (t[19] = g),
      (t[20] = _));
  let y = o ? Ve : v,
    b;
  t[21] === y
    ? (b = t[22])
    : ((b = (0, X.jsx)(k, {
        className: `shrink-0`,
        asset: y,
        focusable: `false`,
      })),
      (t[21] = y),
      (t[22] = b));
  let x;
  t[23] !== _ || t[24] !== b
    ? ((x = (0, X.jsxs)(`span`, {
        className: `pointer-events-none relative flex items-center gap-2`,
        children: [_, b],
      })),
      (t[23] = _),
      (t[24] = b),
      (t[25] = x))
    : (x = t[25]);
  let S;
  t[26] !== r || t[27] !== l || t[28] !== n.status
    ? ((S =
        n.status === `current`
          ? (0, X.jsxs)(`span`, {
              className: `pointer-events-none relative mt-1 flex items-center gap-1 text-xs text-secondary`,
              children: [
                (0, X.jsx)(P, {
                  id: `consumerUsage.limitHistory.bucketDataAsOf`,
                  defaultMessage: `Usage as of {asOf}`,
                  description: `Data timestamp for this allowance period, rather than the time the page was refreshed`,
                  values: {
                    asOf: (0, X.jsx)(oe, {
                      value: r,
                      month: `short`,
                      day: `numeric`,
                      hour: `numeric`,
                      minute: `2-digit`,
                      timeZone: `UTC`,
                      timeZoneName: `short`,
                    }),
                  },
                }),
                (0, X.jsx)(`span`, {
                  className: `pointer-events-auto`,
                  children: (0, X.jsx)(ge, {
                    cloneCustomTrigger: !0,
                    tooltipContent: (0, X.jsx)(P, {
                      id: `consumerUsage.limitHistory.dailyCalculationNotice`,
                      defaultMessage: `Calculations run daily. Usage for this period may be out of date.`,
                      description: `Explains why the allowance period still open at the last daily calculation may not include recent usage`,
                    }),
                    children: (0, X.jsx)(j, {
                      "aria-label": l.formatMessage({
                        id: `consumerUsage.limitHistory.staleUsage`,
                        defaultMessage: `Usage may be out of date`,
                        description: `Accessible label for the explanation of delayed usage calculations for this period`,
                      }),
                      color: `ghostTertiary`,
                      size: `inline`,
                      children: (0, X.jsx)(Ce, {}),
                    }),
                  }),
                }),
              ],
            })
          : null),
      (t[26] = r),
      (t[27] = l),
      (t[28] = n.status),
      (t[29] = S))
    : (S = t[29]);
  let C;
  t[30] !== h || t[31] !== x || t[32] !== S
    ? ((C = (0, X.jsxs)(`th`, {
        className: `px-4 py-3 text-start font-normal`,
        scope: `row`,
        children: [h, x, S],
      })),
      (t[30] = h),
      (t[31] = x),
      (t[32] = S),
      (t[33] = C))
    : (C = t[33]);
  let w;
  t[34] === n.usedBasisPoints
    ? (w = t[35])
    : ((w = (0, X.jsx)(`td`, {
        className: `pointer-events-none px-4 py-3 text-end align-top font-semibold tabular-nums`,
        children:
          n.usedBasisPoints == null
            ? (0, X.jsx)(P, {
                id: `consumerAnalyticsPreview.limitHistory.totalUnavailable`,
                defaultMessage: `Not available`,
                description: `The total for this period was not provided; never display it as zero`,
              })
            : (0, X.jsx)(di, { basisPoints: n.usedBasisPoints }),
      })),
      (t[34] = n.usedBasisPoints),
      (t[35] = w));
  let T;
  t[36] !== C || t[37] !== w
    ? ((T = (0, X.jsxs)(`tr`, {
        className: `relative border-t border-default hover:bg-primary-ghost-hover has-[:focus-visible]:bg-primary-ghost-hover`,
        children: [C, w],
      })),
      (t[36] = C),
      (t[37] = w),
      (t[38] = T))
    : (T = t[38]);
  let E = !o,
    D;
  t[39] !== a || t[40] !== o || t[41] !== n || t[42] !== c
    ? ((D = o
        ? (0, X.jsx)(ci, { period: n, breakdown: a, reduceMotion: c })
        : null),
      (t[39] = a),
      (t[40] = o),
      (t[41] = n),
      (t[42] = c),
      (t[43] = D))
    : (D = t[43]);
  let O;
  t[44] === D
    ? (O = t[45])
    : ((O = (0, X.jsx)(u, { initial: !1, children: D })),
      (t[44] = D),
      (t[45] = O));
  let A;
  t[46] !== d || t[47] !== O
    ? ((A = (0, X.jsx)(`td`, {
        id: d,
        className: `p-0`,
        colSpan: 2,
        children: O,
      })),
      (t[46] = d),
      (t[47] = O),
      (t[48] = A))
    : (A = t[48]);
  let M;
  t[49] !== E || t[50] !== A
    ? ((M = (0, X.jsx)(`tr`, { "aria-hidden": E, children: A })),
      (t[49] = E),
      (t[50] = A),
      (t[51] = M))
    : (M = t[51]);
  let N;
  return (
    t[52] !== T || t[53] !== M
      ? ((N = (0, X.jsxs)(X.Fragment, { children: [T, M] })),
        (t[52] = T),
        (t[53] = M),
        (t[54] = N))
      : (N = t[54]),
    N
  );
}
function si(e) {
  e.button === 0 && e.currentTarget.blur();
}
function ci(e) {
  let t = (0, fi.c)(22),
    { period: n, breakdown: i, reduceMotion: a } = e,
    o = ie(),
    [c, l] = (0, pi.useState)(),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (e) => {
        l(r(e).height);
      }),
      (t[0] = u))
    : (u = t[0]);
  let d = b(u),
    f = c ?? `auto`,
    p;
  t[1] === f ? (p = t[2]) : ((p = { height: f }), (t[1] = f), (t[2] = p));
  let m, h;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { height: 0 }), (h = { height: 0 }), (t[3] = m), (t[4] = h))
    : ((m = t[3]), (h = t[4]));
  let g;
  t[5] === a
    ? (g = t[6])
    : ((g = a ? { duration: 0 } : s), (t[5] = a), (t[6] = g));
  let _;
  t[7] === n.accountingComplete
    ? (_ = t[8])
    : ((_ = n.accountingComplete
        ? null
        : (0, X.jsx)(`p`, {
            className: `text-secondary`,
            children: (0, X.jsx)(P, {
              id: `consumerUsage.limitHistory.incompleteAccounting`,
              defaultMessage: `Some usage is unavailable; this period may be incomplete`,
              description: `Some observations could not be accounted for, even when a known approximate amount is shown`,
            }),
          })),
      (t[7] = n.accountingComplete),
      (t[8] = _));
  let v;
  t[9] !== i ||
  t[10] !== o ||
  t[11] !== n.accountingComplete ||
  t[12] !== n.breakdown
    ? ((v =
        n.breakdown == null
          ? (0, X.jsx)(`p`, {
              className: `text-xs text-secondary`,
              children: (0, X.jsx)(P, {
                id: `consumerAnalyticsPreview.limitHistory.breakdownUnavailable`,
                defaultMessage: `Breakdown isn't available for this period`,
                description: `A known limit period can lack attribution data; never substitute another period's data or sample rows`,
              }),
            })
          : (0, X.jsxs)(X.Fragment, {
              children: [
                (0, X.jsx)(`dl`, {
                  className: `flex flex-col gap-2.5`,
                  children: n.breakdown.rows.filter(ui).map((e) =>
                    (0, X.jsxs)(
                      `div`,
                      {
                        className: `flex items-start justify-between gap-4`,
                        children: [
                          (0, X.jsx)(`dt`, {
                            className: `text-secondary`,
                            children: Zr(o, e.key, i),
                          }),
                          (0, X.jsx)(`dd`, {
                            className: `text-end tabular-nums`,
                            children: (0, X.jsx)(di, {
                              basisPoints: e.basisPoints,
                            }),
                          }),
                        ],
                      },
                      e.key,
                    ),
                  ),
                }),
                n.accountingComplete && n.breakdown.rows.every(li)
                  ? (0, X.jsx)(`p`, {
                      className: `text-secondary`,
                      children: (0, X.jsx)(P, {
                        id: `consumerAnalyticsPreview.limitHistory.noContributions`,
                        defaultMessage: `No usage to show for this breakdown`,
                        description: `No positive contributions exist for this grouping in the selected period`,
                      }),
                    })
                  : null,
              ],
            })),
      (t[9] = i),
      (t[10] = o),
      (t[11] = n.accountingComplete),
      (t[12] = n.breakdown),
      (t[13] = v))
    : (v = t[13]);
  let y;
  t[14] !== d || t[15] !== _ || t[16] !== v
    ? ((y = (0, X.jsxs)(`div`, {
        ref: d,
        className: `flex flex-col gap-3 px-4 pb-3`,
        children: [_, v],
      })),
      (t[14] = d),
      (t[15] = _),
      (t[16] = v),
      (t[17] = y))
    : (y = t[17]);
  let x;
  return (
    t[18] !== p || t[19] !== g || t[20] !== y
      ? ((x = (0, X.jsx)(se.div, {
          className: `overflow-hidden`,
          animate: p,
          exit: m,
          initial: h,
          transition: g,
          children: y,
        })),
        (t[18] = p),
        (t[19] = g),
        (t[20] = y),
        (t[21] = x))
      : (x = t[21]),
    x
  );
}
function li(e) {
  return e.basisPoints === 0;
}
function ui(e) {
  return e.basisPoints > 0;
}
function di(e) {
  let t = (0, fi.c)(2),
    { basisPoints: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r =
          n > 0 && n < 10
            ? (0, X.jsx)(P, {
                id: `consumerAnalyticsPreview.limitHistory.belowPrecision`,
                defaultMessage: `<{threshold}`,
                description: `Positive plan usage below the displayed one-decimal percentage precision; less than 0.1 percent, not zero usage`,
                values: {
                  threshold: (0, X.jsx)(Ye, {
                    value: 0.001,
                    style: `percent`,
                    maximumFractionDigits: 1,
                  }),
                },
              })
            : (0, X.jsx)(Ye, {
                value: n / 1e4,
                style: `percent`,
                maximumFractionDigits: 1,
              })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var fi, pi, X;
function mi() {
  return (mi = e(() => {
    ((fi = Ue()),
      T(),
      O(),
      R(),
      Xe(),
      (pi = Ee()),
      L(),
      z(),
      ne(),
      Je(),
      ee(),
      de(),
      w(),
      $r(),
      (X = ke()));
  }))();
}
var hi;
function gi() {
  return (gi = e(() => {
    (Ge(),
      (hi = re({
        data_as_of: n({ offset: !0 }).nullable(),
        coverage_start: n({ offset: !0 }).nullable(),
        coverage_complete: ce(),
        approximate: ce().default(!0),
        boundary_tolerance_seconds: A().nullable(),
        periods: ae(
          re({
            id: C(),
            window_minutes: me([N(300), N(10080)]),
            plan_type: C(),
            starts_at: n({ offset: !0 }),
            ends_at: n({ offset: !0 }),
            accounting_complete: ce(),
            used_basis_points: A().nullable(),
            breakdowns: ae(
              re({
                dimension: K([
                  `thread_source`,
                  `turn_trigger`,
                  `model`,
                  `surface`,
                ]),
                rows: ae(re({ key: C(), basis_points: A() })),
              }),
            ).nullable(),
          }),
        ),
      })));
  }))();
}
function _i({ accountId: e, userId: t, authMethod: n }, r = !0, i = !0) {
  return {
    queryKey: [`consumer-plan-limit-history`, e, t, 7],
    enabled: r && n === `chatgpt` && e != null && t != null,
    queryFn: async ({ signal: e }) => {
      try {
        let t = await we.safeGet(`/wham/usage/plan_limit_history`, {
          parameters: { query: { days: 7 } },
          signal: e,
          expectedErrorStatuses: [404],
        });
        return hi.parse(t);
      } catch (e) {
        if (e instanceof Fe && e.status === 404) return null;
        throw e;
      }
    },
    retry: !1,
    staleTime: he.FIVE_MINUTES,
    refetchInterval: i ? he.FIVE_MINUTES : !1,
    refetchOnWindowFocus: !1,
  };
}
function vi() {
  return (vi = e(() => {
    (y(), De(), f(), gi());
  }))();
}
function yi(e) {
  let t = (0, Ci.c)(56),
    { isActive: n, isPolling: r, reduceMotion: i } = e,
    a = r === void 0 || r,
    o = m(),
    s;
  t[0] !== o || t[1] !== n || t[2] !== a
    ? ((s = _i(o, n, a)), (t[0] = o), (t[1] = n), (t[2] = a), (t[3] = s))
    : (s = t[3]);
  let { data: c, isLoading: l, isError: u, refetch: d } = Oe(s),
    f = c ?? void 0,
    p;
  t[4] !== u || t[5] !== l
    ? ((p = `ready`),
      l ? (p = `loading`) : u && (p = `error`),
      (t[4] = u),
      (t[5] = l),
      (t[6] = p))
    : (p = t[6]);
  let h = ie(),
    [g, _] = (0, wi.useState)(`feature`),
    v;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = [`fiveHour`, `weekly`]), (t[7] = v))
    : (v = t[7]);
  let y;
  t[8] !== f || t[9] !== p
    ? ((y = v.filter(
        (e) =>
          p !== `ready` ||
          f?.data_as_of == null ||
          f.periods.length === 0 ||
          f.periods.some(
            (t) => t.window_minutes === (e === `fiveHour` ? 300 : 10080),
          ),
      )),
      (t[8] = f),
      (t[9] = p),
      (t[10] = y))
    : (y = t[10]);
  let b = y,
    x;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Z.jsx)(P, {
        id: `consumerAnalyticsPreview.limitHistory.title`,
        defaultMessage: `Plan usage history`,
        description: `Analytics section for exploring current and past five-hour and weekly plan allowances separately`,
      })),
      (t[11] = x))
    : (x = t[11]);
  let C;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, Z.jsx)(`p`, {
        children: (0, Z.jsx)(P, {
          id: `consumerAnalyticsPreview.limitHistory.description`,
          defaultMessage: `See what used each of your plan limits`,
          description: `Explains the period-by-period allowance breakdown, separate from total usage and purchased credit history`,
        }),
      })),
      (t[12] = C))
    : (C = t[12]);
  let w;
  t[13] === g
    ? (w = t[14])
    : ((w =
        g === `turn-start`
          ? (0, Z.jsx)(`p`, {
              children: (0, Z.jsx)(P, {
                id: `consumerUsage.limitHistory.tasksOnly`,
                defaultMessage: `By turn start includes Tasks only; percentages use the full period limit`,
                description: `Allowance history turn-trigger breakdown excludes other features and need not sum to the period total`,
              }),
            })
          : null),
      (t[13] = g),
      (t[14] = w));
  let T;
  t[15] !== f?.approximate || t[16] !== p
    ? ((T =
        f?.approximate && p === `ready`
          ? (0, Z.jsx)(`p`, {
              children: (0, Z.jsx)(P, {
                id: `consumerUsage.limitHistory.approximateAmounts`,
                defaultMessage: `Amounts and period boundaries are approximate`,
                description: `Explains that historical usage amounts and allowance period boundaries are estimates`,
              }),
            })
          : null),
      (t[15] = f?.approximate),
      (t[16] = p),
      (t[17] = T))
    : (T = t[17]);
  let E;
  t[18] !== f || t[19] !== p
    ? ((E =
        p === `ready` && f?.coverage_complete === !1 && f.periods.length > 0
          ? (0, Z.jsx)(`p`, {
              children: (0, Z.jsx)(P, {
                id: `consumerAnalyticsPreview.limitHistory.partial`,
                defaultMessage: `Some periods aren't available yet`,
                description: `The response does not cover the full selected lookback; absence of rows must not imply no usage`,
              }),
            })
          : null),
      (t[18] = f),
      (t[19] = p),
      (t[20] = E))
    : (E = t[20]);
  let D;
  t[21] !== w || t[22] !== T || t[23] !== E
    ? ((D = (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [C, w, T, E],
      })),
      (t[21] = w),
      (t[22] = T),
      (t[23] = E),
      (t[24] = D))
    : (D = t[24]);
  let O;
  t[25] === h
    ? (O = t[26])
    : ((O = h.formatMessage({
        id: `consumerUsage.limitHistory.details`,
        defaultMessage: `About plan usage history`,
        description: `Accessible label for the tooltip explaining plan usage history coverage and timing`,
      })),
      (t[25] = h),
      (t[26] = O));
  let k;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(Ce, {})), (t[27] = k))
    : (k = t[27]);
  let A;
  t[28] === O
    ? (A = t[29])
    : ((A = (0, Z.jsx)(j, {
        "aria-label": O,
        color: `ghostTertiary`,
        size: `inline`,
        children: k,
      })),
      (t[28] = O),
      (t[29] = A));
  let M;
  t[30] !== D || t[31] !== A
    ? ((M = (0, Z.jsxs)(`span`, {
        className: `inline-flex items-center gap-2`,
        children: [
          x,
          (0, Z.jsx)(ge, {
            cloneCustomTrigger: !0,
            side: `bottom`,
            align: `start`,
            tooltipContent: D,
            children: A,
          }),
        ],
      })),
      (t[30] = D),
      (t[31] = A),
      (t[32] = M))
    : (M = t[32]);
  let N;
  t[33] === h
    ? (N = t[34])
    : ((N = h.formatMessage({
        id: `consumerAnalyticsPreview.limitHistory.sharedGroup`,
        defaultMessage: `Group plan usage history`,
        description: `Choose the breakdown for both the five-hour and weekly limit tables without changing their periods, total percentages, or other analytics sections`,
      })),
      (t[33] = h),
      (t[34] = N));
  let F;
  t[35] !== g || t[36] !== N
    ? ((F = (0, Z.jsx)(Gr, { ariaLabel: N, breakdown: g, onChange: _ })),
      (t[35] = g),
      (t[36] = N),
      (t[37] = F))
    : (F = t[37]);
  let I;
  t[38] !== M || t[39] !== F
    ? ((I = (0, Z.jsx)(J.Header, {
        className: `@max-2xl:flex-col @max-2xl:items-start`,
        actionsAlignment: `end`,
        title: M,
        actions: F,
      })),
      (t[38] = M),
      (t[39] = F),
      (t[40] = I))
    : (I = t[40]);
  let L = b.length > 1 && `@2xl:grid-cols-2`,
    R;
  t[41] === L
    ? (R = t[42])
    : ((R = S(`grid grid-cols-1 items-start gap-6`, L)),
      (t[41] = L),
      (t[42] = R));
  let z;
  t[43] !== g ||
  t[44] !== f ||
  t[45] !== b ||
  t[46] !== i ||
  t[47] !== d ||
  t[48] !== p
    ? ((z = b.map((e) =>
        (0, Z.jsx)(
          bi,
          {
            limit: e,
            breakdown: g,
            data: f,
            state: p,
            onRetry: () => void d(),
            reduceMotion: i,
          },
          `${e}:${f?.data_as_of}`,
        ),
      )),
      (t[43] = g),
      (t[44] = f),
      (t[45] = b),
      (t[46] = i),
      (t[47] = d),
      (t[48] = p),
      (t[49] = z))
    : (z = t[49]);
  let B;
  t[50] !== R || t[51] !== z
    ? ((B = (0, Z.jsx)(J.Content, {
        className: `gap-4`,
        children: (0, Z.jsx)(`div`, { className: R, children: z }),
      })),
      (t[50] = R),
      (t[51] = z),
      (t[52] = B))
    : (B = t[52]);
  let V;
  return (
    t[53] !== I || t[54] !== B
      ? ((V = (0, Z.jsxs)(J, {
          id: `consumer-plan-limit-history`,
          className: `@container`,
          children: [I, B],
        })),
        (t[53] = I),
        (t[54] = B),
        (t[55] = V))
      : (V = t[55]),
    V
  );
}
function bi(e) {
  let t = (0, Ci.c)(31),
    {
      limit: n,
      breakdown: r,
      data: i,
      state: a,
      onRetry: o,
      reduceMotion: s,
    } = e,
    [c, l] = (0, wi.useState)(),
    [u, d] = (0, wi.useState)(!1),
    f,
    p,
    m,
    h;
  t[0] !== r || t[1] !== i || t[2] !== c || t[3] !== n || t[4] !== u
    ? ((p = ai(i, { limit: n, breakdown: r })),
      (f = p?.periods),
      (h = f?.slice(0, u ? void 0 : 5)),
      (m =
        c !== void 0 && c == null
          ? null
          : (h?.find((e) => e.id === c)?.id ?? h?.find(xi)?.id ?? h?.[0]?.id)),
      (t[0] = r),
      (t[1] = i),
      (t[2] = c),
      (t[3] = n),
      (t[4] = u),
      (t[5] = f),
      (t[6] = p),
      (t[7] = m),
      (t[8] = h))
    : ((f = t[5]), (p = t[6]), (m = t[7]), (h = t[8]));
  let g = m,
    _;
  t[9] === n
    ? (_ = t[10])
    : ((_ = (0, Z.jsx)(J.Header, {
        size: `compact`,
        title: (0, Z.jsx)(P, {
          id: `consumerAnalyticsPreview.limitHistory.limitHeading`,
          defaultMessage: `{limit, select, fiveHour {5-hour limits} other {Weekly limits}}`,
          description: `Separate headings for five-hour and weekly allowances; one shared grouping control applies to both tables`,
          values: { limit: n },
        }),
      })),
      (t[9] = n),
      (t[10] = _));
  let v;
  t[11] !== r ||
  t[12] !== n ||
  t[13] !== o ||
  t[14] !== s ||
  t[15] !== p ||
  t[16] !== g ||
  t[17] !== a ||
  t[18] !== h
    ? ((v = (0, Z.jsx)(le, {
        children: (0, Z.jsx)(Si, {
          limit: n,
          breakdown: r,
          report: p,
          visiblePeriods: h,
          selectedId: g,
          onSelect: l,
          state: a,
          onRetry: o,
          reduceMotion: s,
        }),
      })),
      (t[11] = r),
      (t[12] = n),
      (t[13] = o),
      (t[14] = s),
      (t[15] = p),
      (t[16] = g),
      (t[17] = a),
      (t[18] = h),
      (t[19] = v))
    : (v = t[19]);
  let y;
  t[20] !== f || t[21] !== g || t[22] !== u || t[23] !== a
    ? ((y =
        a === `ready` && f != null && f.length > 5
          ? (0, Z.jsx)(j, {
              className: `self-start`,
              color: `secondary`,
              size: `compact`,
              onClick: () => {
                (u && !f.slice(0, 5).some((e) => e.id === g) && l(void 0),
                  d(!u));
              },
              children: (0, Z.jsx)(P, {
                id: `consumerAnalyticsPreview.limitHistory.toggleRows`,
                defaultMessage: `{expanded, select, yes {Show less} other {Show more}}`,
                description: `Expand or collapse older periods in this limit table only; the other table and date range stay unchanged`,
                values: { expanded: u ? `yes` : `no` },
              }),
            })
          : null),
      (t[20] = f),
      (t[21] = g),
      (t[22] = u),
      (t[23] = a),
      (t[24] = y))
    : (y = t[24]);
  let b;
  t[25] !== v || t[26] !== y
    ? ((b = (0, Z.jsxs)(J.Content, { className: `gap-3`, children: [v, y] })),
      (t[25] = v),
      (t[26] = y),
      (t[27] = b))
    : (b = t[27]);
  let x;
  return (
    t[28] !== _ || t[29] !== b
      ? ((x = (0, Z.jsxs)(J, {
          className: `@container min-w-0`,
          children: [_, b],
        })),
        (t[28] = _),
        (t[29] = b),
        (t[30] = x))
      : (x = t[30]),
    x
  );
}
function xi(e) {
  return e.status === `current`;
}
function Si(e) {
  let t = (0, Ci.c)(26),
    {
      limit: n,
      breakdown: r,
      report: i,
      visiblePeriods: a,
      selectedId: o,
      onSelect: s,
      state: c,
      onRetry: l,
      reduceMotion: u,
    } = e,
    d = ie();
  if (c === `loading`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(Yt, {
            children: (0, Z.jsx)(P, {
              id: `consumerAnalyticsPreview.limitHistory.loading`,
              defaultMessage: `Loading limit history…`,
              description: `Loading state for one plan limit history table`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (c === `error`) {
    let e;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(P, {
          id: `consumerAnalyticsPreview.limitHistory.error`,
          defaultMessage: `Couldn't load limit history`,
          description: `Error state for one plan limit history table`,
        })),
        (t[1] = e))
      : (e = t[1]);
    let n;
    t[2] === l
      ? (n = t[3])
      : ((n =
          l == null
            ? void 0
            : (0, Z.jsx)(j, {
                color: `secondary`,
                size: `compact`,
                onClick: l,
                children: (0, Z.jsx)(P, {
                  id: `consumerAnalyticsPreview.limitHistory.retry`,
                  defaultMessage: `Retry`,
                  description: `Retry loading limit period history`,
                }),
              })),
        (t[2] = l),
        (t[3] = n));
    let r;
    return (
      t[4] === n
        ? (r = t[5])
        : ((r = (0, Z.jsx)(F, { label: e, control: n })),
          (t[4] = n),
          (t[5] = r)),
      r
    );
  }
  if (i == null || (i.coverage === `partial` && i.periods.length === 0)) {
    let e;
    return (
      t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)($e, {
            layout: `settings-row`,
            children: (0, Z.jsx)(P, {
              id: `consumerAnalyticsPreview.limitHistory.unavailable`,
              defaultMessage: `Limit history isn't available yet`,
              description: `The data does not include historical periods or does not yet cover the selected range; absence of data is not zero usage and never falls back to samples`,
            }),
          })),
          (t[6] = e))
        : (e = t[6]),
      e
    );
  }
  if (c === `empty` || i.periods.length === 0) {
    let e;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)($e, {
            layout: `settings-row`,
            children: (0, Z.jsx)(P, {
              id: `consumerAnalyticsPreview.limitHistory.empty`,
              defaultMessage: `No limit periods in this date range`,
              description: `Empty history response for the selected lookback, distinct from unsupported or missing data`,
            }),
          })),
          (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let f;
  t[8] !== d || t[9] !== n
    ? ((f = d.formatMessage(
        {
          id: `consumerAnalyticsPreview.limitHistory.tableName`,
          defaultMessage: `{limit, select, fiveHour {5-hour limits} other {Weekly limits}}`,
          description: `Accessible names of the two independent allowance history tables`,
        },
        { limit: n },
      )),
      (t[8] = d),
      (t[9] = n),
      (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Z.jsx)(`th`, {
        className: `px-4 py-2 text-start font-medium`,
        scope: `col`,
        children: (0, Z.jsx)(P, {
          id: `consumerAnalyticsPreview.limitHistory.period`,
          defaultMessage: `Period`,
          description: `Column containing the actual beginning and reset time of one plan allowance`,
        }),
      })),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Z.jsx)(`thead`, {
        className: `bg-surface-secondary/92 text-secondary`,
        children: (0, Z.jsxs)(`tr`, {
          children: [
            p,
            (0, Z.jsx)(`th`, {
              className: `px-4 py-2 text-end font-medium`,
              scope: `col`,
              children: (0, Z.jsx)(P, {
                id: `consumerAnalyticsPreview.limitHistory.used`,
                defaultMessage: `% of limit used`,
                description: `Percentage consumed from the particular allowance identified by this row, not a share of all usage`,
              }),
            }),
          ],
        }),
      })),
      (t[12] = m))
    : (m = t[12]);
  let h;
  t[13] !== r ||
  t[14] !== n ||
  t[15] !== s ||
  t[16] !== u ||
  t[17] !== i ||
  t[18] !== o ||
  t[19] !== a
    ? ((h = a?.map((e) =>
        (0, Z.jsx)(
          oi,
          {
            period: e,
            asOf: i.asOf,
            limit: n,
            breakdown: r,
            expanded: o === e.id,
            onToggle: () => s(o === e.id ? null : e.id),
            reduceMotion: u,
          },
          e.id,
        ),
      )),
      (t[13] = r),
      (t[14] = n),
      (t[15] = s),
      (t[16] = u),
      (t[17] = i),
      (t[18] = o),
      (t[19] = a),
      (t[20] = h))
    : (h = t[20]);
  let g;
  t[21] === h
    ? (g = t[22])
    : ((g = (0, Z.jsx)(`tbody`, { children: h })), (t[21] = h), (t[22] = g));
  let _;
  return (
    t[23] !== f || t[24] !== g
      ? ((_ = (0, Z.jsxs)(`table`, {
          className: `w-full text-xs leading-4`,
          "aria-label": f,
          children: [m, g],
        })),
        (t[23] = f),
        (t[24] = g),
        (t[25] = _))
      : (_ = t[25]),
    _
  );
}
var Ci, wi, Z;
function Ti() {
  return (Ti = e(() => {
    ((Ci = Ue()),
      We(),
      U(),
      (wi = Ee()),
      L(),
      B(),
      z(),
      Je(),
      ut(),
      ee(),
      ct(),
      Jt(),
      g(),
      p(),
      Xr(),
      mi(),
      vi(),
      (Z = ke()));
  }))();
}
function Ei(e) {
  let t = (0, Di.c)(5),
    { isActive: n, isPolling: r, reduceMotion: i, scope: a } = e,
    o = r === void 0 || r,
    s = a === void 0 ? `consumer` : a,
    c = m();
  if (!pe(s === `business` ? `1014047933` : `1504786190`)) return null;
  let l = `${c.accountId}:${c.userId}`,
    u;
  return (
    t[0] !== n || t[1] !== o || t[2] !== i || t[3] !== l
      ? ((u = (0, Oi.jsx)(
          yi,
          { isActive: n, isPolling: o, reduceMotion: i },
          l,
        )),
        (t[0] = n),
        (t[1] = o),
        (t[2] = i),
        (t[3] = l),
        (t[4] = u))
      : (u = t[4]),
    u
  );
}
var Di, Oi;
function ki() {
  return (ki = e(() => {
    ((Di = Ue()), B(), x(), Ti(), (Oi = ke()));
  }))();
}
function Ai(e) {
  let t = (0, Mi.c)(2),
    { metric: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Ni.jsx)(P, {
          id: `consumerUsage.chats.metric`,
          defaultMessage: `{metric, select, five_hour_limit_percent {% of 5h limit} weekly_limit_percent {% of weekly limit} other {Credits used}}`,
          description: `Chat lifetime usage compared with the current full allowance, or actual purchased/granted credits debited`,
          values: { metric: n },
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function ji(e) {
  let t = (0, Mi.c)(5),
    { value: n, metric: r } = e;
  if (n == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Ni.jsx)(P, {
            id: `consumerUsage.chats.unavailable`,
            defaultMessage: `-`,
            description: `An amount is unknown; it is not zero`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let i = r === `balance_usage_credits`,
    a = i ? n : n / 100,
    o = i ? `decimal` : `percent`,
    s = n !== 0 && Math.abs(n) < 0.01 ? 2 : void 0,
    c;
  return (
    t[1] !== a || t[2] !== o || t[3] !== s
      ? ((c = (0, Ni.jsx)(Ye, {
          value: a,
          style: o,
          maximumFractionDigits: 2,
          maximumSignificantDigits: s,
        })),
        (t[1] = a),
        (t[2] = o),
        (t[3] = s),
        (t[4] = c))
      : (c = t[4]),
    c
  );
}
var Mi, Ni;
function Pi() {
  return (Pi = e(() => {
    ((Mi = Ue()), L(), (Ni = ke()));
  }))();
}
function Fi(e) {
  let t = (0, Li.c)(3),
    { row: n, metric: r } = e,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = (0, Ri.jsx)(`div`, {
          className: `flex min-w-0 flex-col gap-3 text-sm leading-5 font-normal select-none`,
          children: (0, Ri.jsx)(`dl`, {
            className: `grid w-fit max-w-full grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-1.5 @lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)]`,
            children: [`model`, `reasoning_effort`, `speed`].map((e) => {
              let t = Ii(n.usage, e, r);
              return (0, Ri.jsxs)(
                `div`,
                {
                  className: `col-span-full grid grid-cols-subgrid items-baseline`,
                  children: [
                    (0, Ri.jsx)(`dt`, {
                      className: `w-16 text-xs leading-5 text-secondary`,
                      children: (0, Ri.jsx)(P, {
                        id: `consumerUsage.chats.breakdownDimension`,
                        defaultMessage: `{dimension, select, model {Model} reasoning_effort {Effort} other {Speed}}`,
                        description: `Row labels for a chat's independent model, reasoning effort, and speed usage breakdowns`,
                        values: { dimension: e },
                      }),
                    }),
                    (0, Ri.jsx)(`dd`, {
                      className: `col-start-2 -col-end-1 grid min-w-0 grid-cols-subgrid items-baseline gap-y-1.5`,
                      children:
                        t.length === 0
                          ? (0, Ri.jsx)(`span`, {
                              className: `text-secondary`,
                              children: (0, Ri.jsx)(P, {
                                id: `consumerUsage.chats.breakdownUnavailable`,
                                defaultMessage: `Not available`,
                                description: `A chat has no available usage breakdown`,
                              }),
                            })
                          : t.map((n) =>
                              (0, Ri.jsxs)(
                                `span`,
                                {
                                  className: `inline-flex min-w-0 flex-wrap items-baseline gap-x-1.5 justify-self-start wrap-anywhere`,
                                  children: [
                                    (0, Ri.jsx)(en, {
                                      dimension: e,
                                      value: n.value,
                                    }),
                                    t.length === 1 && n.share === 1
                                      ? null
                                      : (0, Ri.jsx)(`span`, {
                                          className: `text-secondary tabular-nums`,
                                          children:
                                            n.share == null
                                              ? (0, Ri.jsx)(P, {
                                                  id: `consumerUsage.chats.unavailable`,
                                                  defaultMessage: `-`,
                                                  description: `An amount is unknown; it is not zero`,
                                                })
                                              : (0, Ri.jsx)(Ye, {
                                                  value: n.share,
                                                  style: `percent`,
                                                  maximumFractionDigits: 0,
                                                }),
                                        }),
                                  ],
                                },
                                JSON.stringify(n.value),
                              ),
                            ),
                    }),
                  ],
                },
                e,
              );
            }),
          }),
        })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function Ii(e, t, n) {
  if (e == null || e.data_status === `unavailable`) return [];
  let r = e[n] == null ? null : Number(e[n]),
    i = new Map();
  for (let r of e.groups) {
    let e = r[t],
      a = r[n] == null ? null : Number(r[n]),
      o = i.get(e);
    i.set(e, a == null || (i.has(e) && o == null) ? null : (o ?? 0) + a);
  }
  return [...i]
    .map(([e, t]) => ({
      value: e,
      share: r != null && r > 0 && t != null ? t / r : null,
    }))
    .sort((e, t) =>
      e.share == null
        ? t.share == null
          ? 0
          : 1
        : t.share == null
          ? -1
          : t.share - e.share,
    );
}
var Li, Ri;
function zi() {
  return (zi = e(() => {
    ((Li = Ue()), L(), $t(), (Ri = ke()));
  }))();
}
var Bi;
function Vi() {
  return (Vi = e(() => {
    Bi = [
      `five_hour_limit_percent`,
      `weekly_limit_percent`,
      `balance_usage_credits`,
    ];
  }))();
}
var Hi, Ui, Wi, Gi, Ki;
function qi() {
  return (qi = e(() => {
    ((Hi = t(ye(), 1)),
      Ae(),
      qe(),
      fe(),
      be(),
      E(),
      D(),
      y(),
      De(),
      (Ui = 2),
      (Wi = 100),
      (Gi = 1e3),
      (Ki = Ne(_, ({ accountId: e, userId: t, threads: n }, { scope: r }) => {
        let i = n
            .filter((e) => !_e(e))
            .sort(
              (e, t) => t.updatedAt - e.updatedAt || e.id.localeCompare(t.id),
            ),
          a = i.slice(0, Wi);
        return {
          enabled: n.length > 0,
          queryKey: [
            `consumer-task-usage-v2`,
            e,
            t,
            l,
            a
              .map(({ id: e, createdAt: t }) => [e, t])
              .sort(([e], [t]) => e.localeCompare(t)),
            i.length > a.length,
          ],
          queryFn: async ({ signal: e }) => {
            let t = [],
              n = [];
            for (let i of (0, Hi.default)(a, Ui)) {
              e.throwIfAborted();
              let a = await Promise.all(
                i.map((e) =>
                  ue(r, l).discoverSubagentDescendantSnapshot(I(e.id), {
                    reconcile: !1,
                  }),
                ),
              );
              (e.throwIfAborted(),
                i.forEach((e, r) => {
                  let i = a[r],
                    o = [...new Set(i.descendantThreads.map(({ id: e }) => e))];
                  (t.push({
                    thread: e,
                    usage: null,
                    subagentCount: i.isComplete ? o.length : null,
                  }),
                    !(!i.isComplete || o.length >= Gi) &&
                      n.push({
                        thread_id: e.id,
                        created_at:
                          Number.isFinite(e.createdAt) && e.createdAt > 0
                            ? new Date(e.createdAt * 1e3).toISOString()
                            : null,
                        descendant_thread_ids: o,
                      }));
                }));
            }
            let o = [],
              s = [],
              c = 0,
              u = new Set();
            for (let e of n) {
              let t = [e.thread_id, ...(e.descendant_thread_ids ?? [])];
              if (t.some((e) => u.has(e)))
                throw Error(`Task usage groups overlap`);
              (t.forEach((e) => u.add(e)),
                (s.length === Wi || c + t.length > Gi) &&
                  (o.push(s), (s = []), (c = 0)),
                s.push(e),
                (c += t.length));
            }
            s.length > 0 && o.push(s);
            let d = [];
            for (let t of (0, Hi.default)(o, Ui)) {
              e.throwIfAborted();
              let n = await Promise.all(
                t.map((t) =>
                  we.safePost(`/wham/usage/thread_usage/query_v2`, {
                    requestBody: { threads: t },
                    signal: e,
                  }),
                ),
              );
              d.push(...n);
            }
            let f = new Map(
                d.flatMap((e) => e.threads.map((e) => [e.thread_id, e])),
              ),
              p = d.map((e) => e.data_as_of);
            return {
              isTruncated: a.length < i.length,
              dataAsOf: p.every((e) => e != null)
                ? (p.sort((e, t) => Date.parse(e) - Date.parse(t))[0] ?? null)
                : null,
              rows: t.map((e) => ({ ...e, usage: f.get(e.thread.id) ?? null })),
            };
          },
          retry: !1,
          staleTime: he.FIVE_MINUTES,
          refetchInterval: he.FIVE_MINUTES,
        };
      })));
  }))();
}
function Ji(e) {
  let t = (0, ta.c)(18),
    { accountId: n, isPolling: r, userId: i } = e,
    a = r === void 0 || r,
    [o, s] = (0, na.useState)(!1),
    c;
  t[0] !== n || t[1] !== i
    ? ((c = { accountId: n, userId: i }), (t[0] = n), (t[1] = i), (t[2] = c))
    : (c = t[2]);
  let l = a || !o,
    u;
  t[3] === l ? (u = t[4]) : ((u = { enabled: l }), (t[3] = l), (t[4] = u));
  let {
    data: d,
    isPending: f,
    isError: p,
    isSuccess: m,
    refetch: h,
  } = Se(Wn, c, u);
  if ((!o && (m || p) && s(!0), f || p)) {
    let e;
    t[5] !== p || t[6] !== f
      ? ((e = ea(p, f)), (t[5] = p), (t[6] = f), (t[7] = e))
      : (e = t[7]);
    let n;
    t[8] === h ? (n = t[9]) : ((n = () => void h()), (t[8] = h), (t[9] = n));
    let r;
    return (
      t[10] !== e || t[11] !== n
        ? ((r = (0, Q.jsx)(Xi, { rows: void 0, status: e, onRetry: n })),
          (t[10] = e),
          (t[11] = n),
          (t[12] = r))
        : (r = t[12]),
      r
    );
  }
  let g;
  return (
    t[13] !== n || t[14] !== a || t[15] !== d || t[16] !== i
      ? ((g = (0, Q.jsx)(Yi, {
          isPolling: a,
          accountId: n,
          userId: i,
          threads: d,
        })),
        (t[13] = n),
        (t[14] = a),
        (t[15] = d),
        (t[16] = i),
        (t[17] = g))
      : (g = t[17]),
    g
  );
}
function Yi(e) {
  let t = (0, ta.c)(18),
    { accountId: n, isPolling: r, userId: i, threads: a } = e,
    [o, s] = (0, na.useState)(!1),
    c;
  t[0] !== n || t[1] !== a || t[2] !== i
    ? ((c = { accountId: n, userId: i, threads: a }),
      (t[0] = n),
      (t[1] = a),
      (t[2] = i),
      (t[3] = c))
    : (c = t[3]);
  let l = r || !o,
    u;
  t[4] === l ? (u = t[5]) : ((u = { enabled: l }), (t[4] = l), (t[5] = u));
  let {
    data: d,
    isPending: f,
    isError: p,
    isSuccess: m,
    refetch: h,
  } = Se(Ki, c, u);
  !o && (m || p) && s(!0);
  let g;
  t[6] !== d?.rows || t[7] !== a.length
    ? ((g = a.length === 0 ? [] : d?.rows),
      (t[6] = d?.rows),
      (t[7] = a.length),
      (t[8] = g))
    : (g = t[8]);
  let _ = a.length > 0 && f,
    v;
  t[9] !== p || t[10] !== _
    ? ((v = ea(p, _)), (t[9] = p), (t[10] = _), (t[11] = v))
    : (v = t[11]);
  let y;
  t[12] === h ? (y = t[13]) : ((y = () => void h()), (t[12] = h), (t[13] = y));
  let b;
  return (
    t[14] !== g || t[15] !== v || t[16] !== y
      ? ((b = (0, Q.jsx)(Xi, { rows: g, status: v, onRetry: y })),
        (t[14] = g),
        (t[15] = v),
        (t[16] = y),
        (t[17] = b))
      : (b = t[17]),
    b
  );
}
function Xi(e) {
  let t = (0, ta.c)(27),
    { rows: n, status: r, onRetry: i, defaultExpandedThreadId: a } = e,
    o = (0, na.useId)(),
    [s, c] = (0, na.useState)(!1),
    [l, u] = (0, na.useState)(`weekly_limit_percent`),
    d,
    f;
  if (t[0] !== n || t[1] !== l) {
    let e;
    (t[4] === n
      ? (e = t[5])
      : ((e = (e) =>
          e === `balance_usage_credits` ||
          n?.some((t) => {
            let { usage: n } = t;
            return $i(n, e) != null;
          })),
        (t[4] = n),
        (t[5] = e)),
      (d = Bi.filter(e)),
      (f = d.includes(l) ? l : (d[0] ?? `balance_usage_credits`)),
      (t[0] = n),
      (t[1] = l),
      (t[2] = d),
      (t[3] = f));
  } else ((d = t[2]), (f = t[3]));
  let p = f,
    m;
  t[6] !== p || t[7] !== n
    ? ((m = n?.slice().sort((e, t) => {
        let n = $i(e.usage, p),
          r = $i(t.usage, p);
        return n == null ? (r == null ? 0 : 1) : r == null ? -1 : r - n;
      })),
      (t[6] = p),
      (t[7] = n),
      (t[8] = m))
    : (m = t[8]);
  let h = m,
    g;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, Q.jsx)(J.Header, {
        title: (0, Q.jsx)(P, {
          id: `consumerUsage.chats.title`,
          defaultMessage: `Top chats`,
          description: `Heading for task usage ranked by the selected allowance or credit metric`,
        }),
        subtitle: (0, Q.jsx)(P, {
          id: `consumerUsage.chats.recentDescription`,
          defaultMessage: `Compare each chat’s plan and credit usage`,
          description: `At most the 100 most recently active local root chats from the last thirty days are checked. Amounts cover each chat's lifetime including subagents.`,
        }),
      })),
      (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] !== a ||
  t[11] !== p ||
  t[12] !== d ||
  t[13] !== i ||
  t[14] !== s ||
  t[15] !== h ||
  t[16] !== r ||
  t[17] !== o
    ? ((_ = (0, Q.jsx)(le, {
        children: (0, Q.jsx)(Zi, {
          id: o,
          rows: h,
          status: r,
          onRetry: i,
          metric: p,
          metrics: d,
          setMetric: u,
          showAll: s,
          defaultExpandedThreadId: a,
        }),
      })),
      (t[10] = a),
      (t[11] = p),
      (t[12] = d),
      (t[13] = i),
      (t[14] = s),
      (t[15] = h),
      (t[16] = r),
      (t[17] = o),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  t[19] !== n || t[20] !== s || t[21] !== r || t[22] !== o
    ? ((v =
        r === `ready` && n != null && n.length > 5
          ? (0, Q.jsx)(j, {
              className: `self-start`,
              "aria-controls": o,
              "aria-expanded": s,
              color: `secondary`,
              size: `compact`,
              onClick: () => c(!s),
              children: (0, Q.jsx)(P, {
                id: `consumerAnalyticsPreview.chats.toggleRows`,
                defaultMessage: `{expanded, select, yes {Show less} other {Show more}}`,
                description: `Expand or collapse the full chat table`,
                values: { expanded: s ? `yes` : `no` },
              }),
            })
          : null),
      (t[19] = n),
      (t[20] = s),
      (t[21] = r),
      (t[22] = o),
      (t[23] = v))
    : (v = t[23]);
  let y;
  return (
    t[24] !== _ || t[25] !== v
      ? ((y = (0, Q.jsxs)(J, {
          id: `consumer-top-chats`,
          children: [
            g,
            (0, Q.jsxs)(J.Content, { className: `gap-3`, children: [_, v] }),
          ],
        })),
        (t[24] = _),
        (t[25] = v),
        (t[26] = y))
      : (y = t[26]),
    y
  );
}
function Zi(e) {
  let t = (0, ta.c)(54),
    {
      id: n,
      rows: r,
      status: i,
      onRetry: o,
      metric: s,
      metrics: c,
      setMetric: l,
      showAll: u,
      defaultExpandedThreadId: d,
    } = e,
    f = (0, na.useId)(),
    p = a(),
    [m, h] = (0, na.useState)(d ?? null),
    g,
    _,
    v,
    y,
    b,
    x,
    C;
  if (
    t[0] !== m ||
    t[1] !== f ||
    t[2] !== n ||
    t[3] !== s ||
    t[4] !== c ||
    t[5] !== o ||
    t[6] !== p ||
    t[7] !== r ||
    t[8] !== l ||
    t[9] !== u ||
    t[10] !== i
  ) {
    C = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = r?.slice(0, u ? void 0 : 5);
      if (
        (m != null &&
          (i !== `ready` || !e?.some((e) => e.thread.id === m)) &&
          h(null),
        i === `loading`)
      ) {
        let e;
        (t[18] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(Yt, {
              children: (0, Q.jsx)(P, {
                id: `consumerAnalyticsPreview.chats.loading`,
                defaultMessage: `Loading chat usage…`,
                description: `Loading the consumer chat-usage table`,
              }),
            })),
            (t[18] = e))
          : (e = t[18]),
          (C = e));
        break bb0;
      }
      if (i === `error`) {
        let e;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(P, {
              id: `consumerAnalyticsPreview.chats.error`,
              defaultMessage: `Couldn't load chat usage`,
              description: `Chat usage could not be fetched; previous results are not presented as fresh usage`,
            })),
            (t[19] = e))
          : (e = t[19]);
        let n;
        t[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, Q.jsx)(P, {
              id: `consumerAnalyticsPreview.chats.retry`,
              defaultMessage: `Retry`,
              description: `Reload chat usage`,
            })),
            (t[20] = n))
          : (n = t[20]);
        let r;
        (t[21] === o
          ? (r = t[22])
          : ((r = (0, Q.jsx)(F, {
              label: e,
              control: (0, Q.jsx)(j, {
                color: `secondary`,
                size: `compact`,
                onClick: o,
                children: n,
              }),
            })),
            (t[21] = o),
            (t[22] = r)),
          (C = r));
        break bb0;
      }
      if (r == null || r.length === 0) {
        let e;
        (t[23] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)($e, {
              layout: `settings-row`,
              children: (0, Q.jsx)(P, {
                id: `consumerUsage.chats.empty`,
                defaultMessage: `No recent chats on this device`,
                description: `No local root tasks were active in the last thirty days`,
              }),
            })),
            (t[23] = e))
          : (e = t[23]),
          (C = e));
        break bb0;
      }
      ((x = `@container min-w-0 overflow-x-auto`),
        (_ = n),
        (v = `w-full text-sm leading-5 font-normal`));
      let a;
      t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, Q.jsx)(`col`, {})), (t[24] = a))
        : (a = t[24]);
      let d;
      if (t[25] !== c) {
        let e;
        (t[27] === c.length
          ? (e = t[28])
          : ((e = (e) =>
              (0, Q.jsx)(
                `col`,
                {
                  className: S(
                    c.length === 3 && `w-1/6`,
                    c.length === 2 && `w-1/4`,
                    c.length === 1 && `w-1/3`,
                  ),
                },
                e,
              )),
            (t[27] = c.length),
            (t[28] = e)),
          (d = c.map(e)),
          (t[25] = c),
          (t[26] = d));
      } else d = t[26];
      t[29] === d
        ? (y = t[30])
        : ((y = (0, Q.jsxs)(`colgroup`, { children: [a, d] })),
          (t[29] = d),
          (t[30] = y));
      let w;
      t[31] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, Q.jsx)(`th`, {
            className: `py-2 ps-10 pe-4 text-start font-normal`,
            scope: `col`,
            children: (0, Q.jsx)(P, {
              id: `consumerAnalyticsPreview.chats.chat`,
              defaultMessage: `Chat`,
              description: `Column heading for the chat title`,
            }),
          })),
          (t[31] = w))
        : (w = t[31]);
      let T;
      if (t[32] !== f || t[33] !== s || t[34] !== c || t[35] !== l) {
        let e;
        (t[37] !== f || t[38] !== s || t[39] !== l
          ? ((e = (e) =>
              (0, Q.jsx)(
                `th`,
                {
                  className: `py-2 ps-2 pe-6 text-end font-normal`,
                  scope: `col`,
                  "aria-labelledby": `${f}-${e}`,
                  "aria-sort": e === s ? `descending` : `none`,
                  children: (0, Q.jsx)(`div`, {
                    className: `flex justify-end`,
                    children: (0, Q.jsx)(j, {
                      color: `ghostMuted`,
                      size: `inline`,
                      onClick: () => l(e),
                      children: (0, Q.jsx)(`span`, {
                        id: `${f}-${e}`,
                        className: `text-end`,
                        children: (0, Q.jsx)(Ai, { metric: e }),
                      }),
                    }),
                  }),
                },
                e,
              )),
            (t[37] = f),
            (t[38] = s),
            (t[39] = l),
            (t[40] = e))
          : (e = t[40]),
          (T = c.map(e)),
          (t[32] = f),
          (t[33] = s),
          (t[34] = c),
          (t[35] = l),
          (t[36] = T));
      } else T = t[36];
      (t[41] === T
        ? (b = t[42])
        : ((b = (0, Q.jsx)(`thead`, {
            className: `text-xs leading-5 text-secondary`,
            children: (0, Q.jsxs)(`tr`, { children: [w, T] }),
          })),
          (t[41] = T),
          (t[42] = b)),
        (g = e?.map((e) =>
          (0, Q.jsx)(
            Qi,
            {
              row: e,
              metric: s,
              metrics: c,
              expanded: e.thread.id === m,
              onToggle: () => h(e.thread.id === m ? null : e.thread.id),
              reduceMotion: p,
            },
            e.thread.id,
          ),
        )));
    }
    ((t[0] = m),
      (t[1] = f),
      (t[2] = n),
      (t[3] = s),
      (t[4] = c),
      (t[5] = o),
      (t[6] = p),
      (t[7] = r),
      (t[8] = l),
      (t[9] = u),
      (t[10] = i),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v),
      (t[14] = y),
      (t[15] = b),
      (t[16] = x),
      (t[17] = C));
  } else
    ((g = t[11]),
      (_ = t[12]),
      (v = t[13]),
      (y = t[14]),
      (b = t[15]),
      (x = t[16]),
      (C = t[17]));
  if (C !== Symbol.for(`react.early_return_sentinel`)) return C;
  let w;
  t[43] === g
    ? (w = t[44])
    : ((w = (0, Q.jsx)(`tbody`, { children: g })), (t[43] = g), (t[44] = w));
  let T;
  t[45] !== _ || t[46] !== v || t[47] !== y || t[48] !== b || t[49] !== w
    ? ((T = (0, Q.jsxs)(`table`, { id: _, className: v, children: [y, b, w] })),
      (t[45] = _),
      (t[46] = v),
      (t[47] = y),
      (t[48] = b),
      (t[49] = w),
      (t[50] = T))
    : (T = t[50]);
  let E;
  return (
    t[51] !== x || t[52] !== T
      ? ((E = (0, Q.jsx)(`div`, { className: x, children: T })),
        (t[51] = x),
        (t[52] = T),
        (t[53] = E))
      : (E = t[53]),
    E
  );
}
function Qi(e) {
  let t = (0, ta.c)(73),
    {
      row: n,
      metric: i,
      metrics: a,
      expanded: o,
      onToggle: s,
      reduceMotion: c,
    } = e,
    u = it(),
    d = (0, na.useId)(),
    [f, p] = (0, na.useState)(),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (e) => {
        p(r(e).height);
      }),
      (t[0] = m))
    : (m = t[0]);
  let h = b(m),
    g =
      Se(dt, { hostId: `local`, threadId: I(n.thread.id) }) ?? M(n.thread, je),
    _ = o
      ? `bg-text/3`
      : `hover:bg-primary-ghost-hover has-[:focus-visible]:bg-primary-ghost-hover`,
    v;
  t[1] === _
    ? (v = t[2])
    : ((v = S(`group relative border-t border-default`, _)),
      (t[1] = _),
      (t[2] = v));
  let y = `${d}-trigger`,
    x = `${d}-details`,
    C = `${d}-title`,
    w;
  t[3] !== o || t[4] !== s || t[5] !== y || t[6] !== x || t[7] !== C
    ? ((w = (0, Q.jsx)(j, {
        id: y,
        className: `absolute inset-0 w-full`,
        "aria-controls": x,
        "aria-expanded": o,
        "aria-labelledby": C,
        color: `ghostMuted`,
        focusRing: `inset`,
        size: `inline`,
        onClick: s,
      })),
      (t[3] = o),
      (t[4] = s),
      (t[5] = y),
      (t[6] = x),
      (t[7] = C),
      (t[8] = w))
    : (w = t[8]);
  let T = o && `rotate-90`,
    E = c && `transition-none`,
    D;
  t[9] !== T || t[10] !== E
    ? ((D = S(
        `shrink-0 text-secondary transition-transform duration-relaxed ease-enter-snappy`,
        T,
        E,
      )),
      (t[9] = T),
      (t[10] = E),
      (t[11] = D))
    : (D = t[11]);
  let O;
  t[12] === D
    ? (O = t[13])
    : ((O = (0, Q.jsx)(k, { className: D, asset: ve, focusable: `false` })),
      (t[12] = D),
      (t[13] = O));
  let A = `${d}-title`,
    N;
  t[14] === g
    ? (N = t[15])
    : ((N =
        g ||
        (0, Q.jsx)(P, {
          id: `consumerUsage.chats.untitled`,
          defaultMessage: `Untitled chat`,
          description: `Fallback title for a chat without a name or preview`,
        })),
      (t[14] = g),
      (t[15] = N));
  let F;
  t[16] !== A || t[17] !== N
    ? ((F = (0, Q.jsx)(_t, {
        id: A,
        className: `min-w-0 flex-1`,
        animateOnGroupHover: !0,
        children: N,
      })),
      (t[16] = A),
      (t[17] = N),
      (t[18] = F))
    : (F = t[18]);
  let L;
  t[19] !== O || t[20] !== F
    ? ((L = (0, Q.jsxs)(`span`, {
        className: `pointer-events-none relative flex items-center gap-2 select-none`,
        children: [O, F],
      })),
      (t[19] = O),
      (t[20] = F),
      (t[21] = L))
    : (L = t[21]);
  let R;
  t[22] !== L || t[23] !== w
    ? ((R = (0, Q.jsxs)(`th`, {
        className: `max-w-0 px-4 py-2.5 text-start font-normal text-default`,
        scope: `row`,
        children: [w, L],
      })),
      (t[22] = L),
      (t[23] = w),
      (t[24] = R))
    : (R = t[24]);
  let z;
  if (t[25] !== a || t[26] !== n.usage) {
    let e;
    (t[28] === n.usage
      ? (e = t[29])
      : ((e = (e) =>
          (0, Q.jsx)(
            `td`,
            {
              className: `pointer-events-none py-2.5 ps-2 pe-6 text-end tabular-nums`,
              children: (0, Q.jsx)(ji, { value: $i(n.usage, e), metric: e }),
            },
            e,
          )),
        (t[28] = n.usage),
        (t[29] = e)),
      (z = a.map(e)),
      (t[25] = a),
      (t[26] = n.usage),
      (t[27] = z));
  } else z = t[27];
  let B;
  t[30] !== R || t[31] !== z || t[32] !== v
    ? ((B = (0, Q.jsxs)(`tr`, { className: v, children: [R, z] })),
      (t[30] = R),
      (t[31] = z),
      (t[32] = v),
      (t[33] = B))
    : (B = t[33]);
  let V = !o,
    ee = a.length + 1,
    te = `${d}-details`,
    ne = o ? `opacity-100` : `opacity-0`,
    re = c && `transition-none`,
    ie;
  t[34] !== ne || t[35] !== re
    ? ((ie = S(
        `overflow-hidden transition-opacity duration-basic ease-out`,
        ne,
        re,
      )),
      (t[34] = ne),
      (t[35] = re),
      (t[36] = ie))
    : (ie = t[36]);
  let ae = `${d}-title`,
    oe = !o,
    ce = !o,
    le = o ? (f ?? `auto`) : 0,
    ue;
  t[37] === le
    ? (ue = t[38])
    : ((ue = { height: le }), (t[37] = le), (t[38] = ue));
  let U = c ? 0 : 300 / 1e3,
    de;
  t[39] === U
    ? (de = t[40])
    : ((de = { duration: U, ease: Me }), (t[39] = U), (t[40] = de));
  let fe;
  t[41] !== i || t[42] !== n
    ? ((fe = (0, Q.jsx)(Fi, { row: n, metric: i })),
      (t[41] = i),
      (t[42] = n),
      (t[43] = fe))
    : (fe = t[43]);
  let pe;
  t[44] !== u || t[45] !== n.thread.id
    ? ((pe = () => u(I(n.thread.id), l)),
      (t[44] = u),
      (t[45] = n.thread.id),
      (t[46] = pe))
    : (pe = t[46]);
  let me, he;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, Q.jsx)(P, {
        id: `consumerUsage.chats.openInChat`,
        defaultMessage: `Open chat`,
        description: `Open the chat whose usage breakdown is expanded`,
      })),
      (he = (0, Q.jsx)(H, {})),
      (t[47] = me),
      (t[48] = he))
    : ((me = t[47]), (he = t[48]));
  let ge;
  t[49] === pe
    ? (ge = t[50])
    : ((ge = (0, Q.jsxs)(j, {
        className: `underline-offset-2 hover:underline focus-visible:underline`,
        color: `ghostMuted`,
        size: `inline`,
        onClick: pe,
        children: [me, he],
      })),
      (t[49] = pe),
      (t[50] = ge));
  let _e;
  t[51] !== h || t[52] !== fe || t[53] !== ge
    ? ((_e = (0, Q.jsxs)(`div`, {
        ref: h,
        className: `flex flex-col items-start gap-3 ps-10 pe-6 pt-1.5 pb-4`,
        children: [fe, ge],
      })),
      (t[51] = h),
      (t[52] = fe),
      (t[53] = ge),
      (t[54] = _e))
    : (_e = t[54]);
  let W;
  t[55] !== te ||
  t[56] !== ie ||
  t[57] !== ae ||
  t[58] !== oe ||
  t[59] !== ce ||
  t[60] !== ue ||
  t[61] !== de ||
  t[62] !== _e
    ? ((W = (0, Q.jsx)(se.section, {
        id: te,
        className: ie,
        "aria-labelledby": ae,
        "aria-hidden": oe,
        inert: ce,
        animate: ue,
        initial: !1,
        transition: de,
        children: _e,
      })),
      (t[55] = te),
      (t[56] = ie),
      (t[57] = ae),
      (t[58] = oe),
      (t[59] = ce),
      (t[60] = ue),
      (t[61] = de),
      (t[62] = _e),
      (t[63] = W))
    : (W = t[63]);
  let G;
  t[64] !== ee || t[65] !== W
    ? ((G = (0, Q.jsx)(`td`, { className: `p-0`, colSpan: ee, children: W })),
      (t[64] = ee),
      (t[65] = W),
      (t[66] = G))
    : (G = t[66]);
  let ye;
  t[67] !== V || t[68] !== G
    ? ((ye = (0, Q.jsx)(`tr`, {
        className: `bg-text/3`,
        "aria-hidden": V,
        children: G,
      })),
      (t[67] = V),
      (t[68] = G),
      (t[69] = ye))
    : (ye = t[69]);
  let be;
  return (
    t[70] !== B || t[71] !== ye
      ? ((be = (0, Q.jsxs)(Q.Fragment, { children: [B, ye] })),
        (t[70] = B),
        (t[71] = ye),
        (t[72] = be))
      : (be = t[72]),
    be
  );
}
function $i(e, t) {
  return e == null || e.data_status === `unavailable` || e[t] == null
    ? null
    : Number(e[t]);
}
function ea(e, t) {
  return e ? `error` : t ? `loading` : `ready`;
}
var ta, na, Q;
function ra() {
  return (ra = e(() => {
    ((ta = Ue()),
      W(),
      Be(),
      U(),
      Xe(),
      Ae(),
      qe(),
      (na = Ee()),
      L(),
      z(),
      ne(),
      Je(),
      ut(),
      ft(),
      Ze(),
      de(),
      ct(),
      Jt(),
      g(),
      p(),
      D(),
      lt(),
      Gn(),
      w(),
      st(),
      Pi(),
      zi(),
      Vi(),
      qi(),
      (Q = ke()));
  }))();
}
function ia(e) {
  let t = (0, la.c)(49),
    { enabled: n, isPolling: r, reduceMotion: i } = e,
    a = r === void 0 || r,
    o = ie(),
    [s, c] = (0, ua.useState)(7),
    [l, u] = (0, ua.useState)(`product`),
    [d, f] = (0, ua.useState)(),
    p;
  t[0] !== l || t[1] !== s || t[2] !== n || t[3] !== a
    ? ((p = {
        isPolling: a,
        balanceUnit: `usd`,
        breakdown: l,
        days: s,
        enabled: n,
        scope: `workspace`,
      }),
      (t[0] = l),
      (t[1] = s),
      (t[2] = n),
      (t[3] = a),
      (t[4] = p))
    : (p = t[4]);
  let { data: m, isError: h, isLoading: g, refetch: _ } = ln(p),
    v;
  t[5] === d?.data
    ? (v = t[6])
    : ((v = d?.data.some(sa)), (t[5] = d?.data), (t[6] = v));
  let y = v,
    b = g && !h && !!y,
    x = b ? d : m,
    S = x?.dataFreshnessTimestamp,
    C;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, da.jsx)(P, {
        id: `settings.usage.billing.spend.history.title`,
        defaultMessage: `Spend history`,
        description: `Heading for the enterprise workspace member's native USD spend history`,
      })),
      (t[7] = C))
    : (C = t[7]);
  let w;
  t[8] !== o || t[9] !== S
    ? ((w =
        S == null
          ? (0, da.jsx)(P, {
              id: `settings.usage.billing.spend.history.subtitle`,
              defaultMessage: `Track spend in USD over time`,
              description: `Description of the enterprise workspace member's native USD spend history`,
            })
          : (0, da.jsx)(P, {
              id: `settings.usage.billing.spend.history.subtitle.updated`,
              defaultMessage: `Track spend in USD over time. Updated {date}`,
              description: `Description of the enterprise workspace member's native USD spend history, with the source's last update date`,
              values: { date: tr(S, o) },
            })),
      (t[8] = o),
      (t[9] = S),
      (t[10] = w))
    : (w = t[10]);
  let T;
  t[11] === o
    ? (T = t[12])
    : ((T = o.formatMessage({
        id: `settings.usage.billing.spend.history.periodLabel`,
        defaultMessage: `Spend history time range`,
        description: `Accessible label for the seven-day or thirty-day range of the native USD spend history`,
      })),
      (t[11] = o),
      (t[12] = T));
  let E;
  t[13] === x
    ? (E = t[14])
    : ((E = (e) => {
        (f(x), c(e));
      }),
      (t[13] = x),
      (t[14] = E));
  let D;
  t[15] !== s || t[16] !== T || t[17] !== E
    ? ((D = (0, da.jsx)(Vt, { ariaLabel: T, days: s, onChange: E })),
      (t[15] = s),
      (t[16] = T),
      (t[17] = E),
      (t[18] = D))
    : (D = t[18]);
  let O;
  t[19] === o
    ? (O = t[20])
    : ((O = o.formatMessage({
        id: `settings.usage.billing.spend.history.breakdownLabel`,
        defaultMessage: `Group spend history`,
        description: `Accessible label for the product, model, reasoning effort, or speed breakdown of the native USD spend history`,
      })),
      (t[19] = o),
      (t[20] = O));
  let k;
  t[21] === x
    ? (k = t[22])
    : ((k = (e) => {
        (f(x?.data.some(aa) ? void 0 : x), u(e));
      }),
      (t[21] = x),
      (t[22] = k));
  let A;
  t[23] !== l || t[24] !== k || t[25] !== O
    ? ((A = (0, da.jsx)(qt, {
        ariaLabel: O,
        breakdown: l,
        scope: `workspace`,
        onChange: k,
      })),
      (t[23] = l),
      (t[24] = k),
      (t[25] = O),
      (t[26] = A))
    : (A = t[26]);
  let j;
  t[27] !== A || t[28] !== D
    ? ((j = (0, da.jsxs)(`div`, {
        className: `flex flex-wrap items-center justify-end gap-2`,
        children: [D, A],
      })),
      (t[27] = A),
      (t[28] = D),
      (t[29] = j))
    : (j = t[29]);
  let M;
  t[30] !== j || t[31] !== w
    ? ((M = (0, da.jsx)(J.Header, {
        actionsAlignment: `end`,
        title: C,
        subtitle: w,
        actions: j,
      })),
      (t[30] = j),
      (t[31] = w),
      (t[32] = M))
    : (M = t[32]);
  let N = d != null && !y,
    F;
  t[33] === _
    ? (F = t[34])
    : ((F = () => {
        _();
      }),
      (t[33] = _),
      (t[34] = F));
  let I;
  t[35] !== h ||
  t[36] !== g ||
  t[37] !== b ||
  t[38] !== i ||
  t[39] !== N ||
  t[40] !== F
    ? ((I = {
        isError: h,
        isLoading: g,
        isUpdating: b,
        preserveEmptyLayout: N,
        reduceMotion: i,
        onRetry: F,
      }),
      (t[35] = h),
      (t[36] = g),
      (t[37] = b),
      (t[38] = i),
      (t[39] = N),
      (t[40] = F),
      (t[41] = I))
    : (I = t[41]);
  let L;
  t[42] !== l || t[43] !== x || t[44] !== I
    ? ((L = (0, da.jsx)(J.Content, {
        children: (0, da.jsx)(Er, {
          breakdown: l,
          data: x,
          hideTotal: !0,
          scope: `workspace`,
          status: I,
          unit: `usd`,
        }),
      })),
      (t[42] = l),
      (t[43] = x),
      (t[44] = I),
      (t[45] = L))
    : (L = t[45]);
  let R;
  return (
    t[46] !== M || t[47] !== L
      ? ((R = (0, da.jsxs)(J, { children: [M, L] })),
        (t[46] = M),
        (t[47] = L),
        (t[48] = R))
      : (R = t[48]),
    R
  );
}
function aa(e) {
  let { values: t } = e;
  return Object.values(t).some(oa);
}
function oa(e) {
  return e !== 0;
}
function sa(e) {
  let { values: t } = e;
  return Object.values(t).some(ca);
}
function ca(e) {
  return e !== 0;
}
var la, ua, da;
function fa() {
  return (fa = e(() => {
    ((la = Ue()), (ua = Ee()), L(), ct(), Rt(), Ir(), sn(), (da = ke()));
  }))();
}
function pa(e) {
  let t = (0, Da.c)(7),
    {
      canViewCreditSettings: n,
      isUsdWorkspace: r,
      isPolling: i,
      reduceMotion: a,
      scope: o,
      workspaceTaskUsage: s,
    } = e,
    c = n === void 0 || n,
    l = r !== void 0 && r,
    u = i === void 0 || i,
    d = a !== void 0 && a,
    f = o === void 0 ? `workspace` : o,
    p = f === `workspace` || (s !== void 0 && s),
    m;
  return (
    t[0] !== c ||
    t[1] !== u ||
    t[2] !== l ||
    t[3] !== d ||
    t[4] !== f ||
    t[5] !== p
      ? ((m = (0, $.jsx)(ma, {
          canViewCreditSettings: c,
          isUsdWorkspace: l,
          isPolling: u,
          reduceMotion: d,
          scope: f,
          workspaceTaskUsage: p,
        })),
        (t[0] = c),
        (t[1] = u),
        (t[2] = l),
        (t[3] = d),
        (t[4] = f),
        (t[5] = p),
        (t[6] = m))
      : (m = t[6]),
    m
  );
}
function ma(e) {
  let t = (0, Da.c)(376),
    {
      canViewCreditSettings: n,
      isActive: r,
      isUsdWorkspace: i,
      isPolling: a,
      reduceMotion: o,
      scope: s,
      workspaceTaskUsage: c,
    } = e,
    l = r === void 0 || r,
    u = i !== void 0 && i,
    d = a === void 0 || a,
    f = o !== void 0 && o,
    p = (0, Oa.use)(yn)?.scope ?? null,
    h = ie(),
    { accountId: g, userId: _ } = m(),
    { data: v } = mt(),
    y = s === `workspace` ? (v?.id ?? null) : g,
    b = s === `consumer`,
    x = pe(b ? `393259752` : !1),
    C = pe(s === `business` && `1014047933`),
    w = (b && x) || C,
    T = pe(w && !c ? `1034085511` : !1),
    [E, D] = (0, Oa.useState)(7),
    [O, A] = (0, Oa.useState)(0),
    [j, M] = (0, Oa.useState)(`surface`),
    [N, F] = (0, Oa.useState)(null),
    [I, L] = (0, Oa.useState)(null),
    [R, z] = (0, Oa.useState)(7),
    [B, V] = (0, Oa.useState)(null),
    [H, ee] = (0, Oa.useState)(s === `workspace` ? 30 : 7),
    te = y ?? null,
    ne = _ ?? null,
    re,
    ae,
    oe;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = { hasManualSelection: !1, hasResolved: !1 }),
      (ae = { hasManualSelection: !1, hasResolved: !1 }),
      (oe = { hasManualSelection: !1, hasResolved: !1 }),
      (t[0] = re),
      (t[1] = ae),
      (t[2] = oe))
    : ((re = t[0]), (ae = t[1]), (oe = t[2]));
  let se;
  t[3] !== s || t[4] !== te || t[5] !== ne
    ? ((se = {
        accountId: te,
        userId: ne,
        scope: s,
        usage: re,
        tokens: ae,
        tools: oe,
      }),
      (t[3] = s),
      (t[4] = te),
      (t[5] = ne),
      (t[6] = se))
    : (se = t[6]);
  let [ce, ue] = (0, Oa.useState)(se),
    U =
      s === `workspace` ||
      (ce.accountId === (y ?? null) &&
        ce.userId === (_ ?? null) &&
        ce.scope === s);
  U ||
    (ue({
      accountId: y ?? null,
      userId: _ ?? null,
      scope: s,
      usage: { hasManualSelection: !1, hasResolved: !1 },
      tokens: { hasManualSelection: !1, hasResolved: !1 },
      tools: { hasManualSelection: !1, hasResolved: !1 },
    }),
    D(7),
    A(0),
    M(`surface`),
    F(null),
    L(null),
    z(7),
    V(null),
    ee(7));
  let [de, fe] = (0, Oa.useState)(!1),
    [me, he] = (0, Oa.useState)(!1),
    [ge, _e] = (0, Oa.useState)(!1),
    [W, ve] = (0, Oa.useState)(!1),
    [G, ye] = (0, Oa.useState)(null),
    [be, xe] = (0, Oa.useState)(null),
    [Se, K] = (0, Oa.useState)(null),
    [Ce, we] = (0, Oa.useState)(null),
    [Te, Ee] = (0, Oa.useState)(null),
    De =
      b || (s === `business` && I === `reasoning`)
        ? `product`
        : (I ?? `product`),
    Oe = w ? O : 0,
    ke = l && s !== `workspace` && U,
    Ae;
  t[7] !== d || t[8] !== Oe || t[9] !== ke || t[10] !== E
    ? ((Ae = { isPolling: d, days: E, offsetDays: Oe, enabled: ke }),
      (t[7] = d),
      (t[8] = Oe),
      (t[9] = ke),
      (t[10] = E),
      (t[11] = Ae))
    : (Ae = t[11]);
  let je = nn(Ae),
    { data: Me, isLoading: Ne, isError: Pe, refetch: Fe } = je,
    Ie =
      Ne &&
      !Pe &&
      Me == null &&
      G?.accountId === (y ?? null) &&
      G.userId === (_ ?? null),
    q = Ie ? G.data : Me,
    Le =
      s !== `workspace` &&
      G?.accountId === (y ?? null) &&
      G.userId === (_ ?? null) &&
      Math.max(G.data.total, G.data.byModel.total) > 0 &&
      q != null &&
      Math.max(q.total, q.byModel.total) === 0,
    Re;
  t[12] === q?.byModel.series
    ? (Re = t[13])
    : ((Re = q?.byModel.series.some(wa) ?? !1),
      (t[12] = q?.byModel.series),
      (t[13] = Re));
  let ze = Re,
    Be = q?.series.some(Ca) ?? !1,
    Ve = ze && (j === `model` || !Be) ? `model` : `surface`,
    He = l && !u && (!b || n),
    Ue;
  t[14] !== d || t[15] !== s || t[16] !== De || t[17] !== He || t[18] !== E
    ? ((Ue = { isPolling: d, breakdown: De, days: E, enabled: He, scope: s }),
      (t[14] = d),
      (t[15] = s),
      (t[16] = De),
      (t[17] = He),
      (t[18] = E),
      (t[19] = Ue))
    : (Ue = t[19]);
  let We = ln(Ue),
    { data: Ge, isLoading: Ke, isError: qe, refetch: Je } = We,
    Ye =
      s === `business` &&
      I == null &&
      (Ve === `model` || Ge?.total === 0) &&
      (Ge?.paidModelTotal ?? 0) > 0,
    Xe = l && Ye,
    Ze;
  t[20] !== d || t[21] !== s || t[22] !== Xe || t[23] !== E
    ? ((Ze = {
        isPolling: d,
        breakdown: `model`,
        days: E,
        enabled: Xe,
        scope: s,
      }),
      (t[20] = d),
      (t[21] = s),
      (t[22] = Xe),
      (t[23] = E),
      (t[24] = Ze))
    : (Ze = t[24]);
  let et = ln(Ze),
    { data: tt, isLoading: nt, isError: rt, refetch: it } = et,
    at = Ye ? tt : Ge,
    ot = Ye ? nt : Ke,
    st = Ye ? rt : qe,
    ct = Ye ? it : Je,
    lt = Ye ? `model` : De,
    ut = {
      current: [
        {
          total: Me == null ? void 0 : Math.max(Me.total, Me.byModel.total),
          isLoading: Ne,
          isError: Pe,
        },
        ...(!b || n
          ? [
              {
                total:
                  at == null
                    ? void 0
                    : Math.max(at.total, at.paidModelTotal ?? 0),
                isLoading: ot,
                isError: st,
              },
            ]
          : []),
      ],
      days: E,
      enabled: l && s !== `workspace` && U,
      ...ce.usage,
    },
    { shouldProbe: dt } = rr(ut),
    {
      data: ft,
      isLoading: pt,
      isError: ht,
    } = nn({ isPolling: d, days: 30, enabled: dt }),
    {
      data: _t,
      isLoading: vt,
      isError: yt,
    } = ln({
      isPolling: d,
      breakdown: De,
      days: 30,
      enabled: dt && (!b || n),
      scope: s,
    }),
    bt = rr({
      ...ut,
      fallback: [
        {
          total: ft == null ? void 0 : Math.max(ft.total, ft.byModel.total),
          isLoading: pt,
          isError: ht,
        },
        ...(!b || n
          ? [
              {
                total:
                  _t == null
                    ? void 0
                    : Math.max(_t.total, _t.paidModelTotal ?? 0),
                isLoading: vt,
                isError: yt,
              },
            ]
          : []),
      ],
    }),
    xt = (dt && !bt.shouldResolve) || (ot && !Pe);
  bt.shouldResolve && (ue(Sa), bt.shouldSelectThirtyDays && D(30));
  let St =
      ot &&
      !st &&
      at == null &&
      be?.accountId === (y ?? null) &&
      be.userId === (_ ?? null),
    Ct = St ? be.data : at,
    wt =
      Ct?.dataFreshnessTimestamp ??
      (ot &&
      !st &&
      at == null &&
      Se?.accountId === (y ?? null) &&
      Se.userId === (_ ?? null)
        ? Se.data
        : null),
    Tt;
  t[25] !== y || t[26] !== wt || t[27] !== _
    ? ((Tt = () => {
        K(
          wt == null
            ? null
            : { accountId: y ?? null, data: wt, userId: _ ?? null },
        );
      }),
      (t[25] = y),
      (t[26] = wt),
      (t[27] = _),
      (t[28] = Tt))
    : (Tt = t[28]);
  let Et = Tt,
    Dt;
  t[29] !== y ||
  t[30] !== p ||
  t[31] !== Ct ||
  t[32] !== q ||
  t[33] !== Et ||
  t[34] !== E ||
  t[35] !== _
    ? ((Dt = (e, t) => {
        let n = t === void 0 ? 0 : t;
        e !== E && jn(p, `usage_history`, e);
        let r = q == null ? void 0 : Math.max(q.total, q.byModel.total);
        (fe(r === 0),
          ye(
            q != null && (r ?? 0) > 0
              ? { accountId: y ?? null, data: q, userId: _ ?? null }
              : null,
          ),
          e !== E &&
            (Et(),
            he(Ct?.total === 0),
            xe(
              Ct != null && Ct.total > 0
                ? { accountId: y ?? null, data: Ct, userId: _ ?? null }
                : null,
            )),
          ue(xa),
          D(e),
          A(n));
      }),
      (t[29] = y),
      (t[30] = p),
      (t[31] = Ct),
      (t[32] = q),
      (t[33] = Et),
      (t[34] = E),
      (t[35] = _),
      (t[36] = Dt))
    : (Dt = t[36]);
  let Ot = Dt,
    kt =
      !f &&
      at != null &&
      be?.accountId === (y ?? null) &&
      be.userId === (_ ?? null) &&
      be.data !== at,
    At;
  t[37] === ct
    ? (At = t[38])
    : ((At = () => {
        ct();
      }),
      (t[37] = ct),
      (t[38] = At));
  let jt;
  t[39] !== st ||
  t[40] !== ot ||
  t[41] !== St ||
  t[42] !== me ||
  t[43] !== f ||
  t[44] !== kt ||
  t[45] !== At
    ? ((jt = {
        animateDataChanges: kt,
        isError: st,
        isLoading: ot,
        isUpdating: St,
        preserveEmptyLayout: me,
        reduceMotion: f,
        onRetry: At,
      }),
      (t[39] = st),
      (t[40] = ot),
      (t[41] = St),
      (t[42] = me),
      (t[43] = f),
      (t[44] = kt),
      (t[45] = At),
      (t[46] = jt))
    : (jt = t[46]);
  let Mt = jt,
    Nt = l && !b,
    Pt;
  t[47] !== d || t[48] !== s || t[49] !== Nt || t[50] !== R
    ? ((Pt = { isPolling: d, days: R, enabled: Nt, scope: s }),
      (t[47] = d),
      (t[48] = s),
      (t[49] = Nt),
      (t[50] = R),
      (t[51] = Pt))
    : (Pt = t[51]);
  let Lt = rn(Pt),
    { data: Rt, isLoading: zt, isError: Bt, refetch: Ht } = Lt,
    Ut = {
      current: [{ total: Rt?.total, isLoading: zt, isError: Bt }],
      days: R,
      enabled: l && s === `business` && U,
      ...ce.tokens,
    },
    { shouldProbe: Gt } = rr(Ut),
    {
      data: Jt,
      isLoading: Yt,
      isError: Xt,
    } = rn({ isPolling: d, days: 30, enabled: Gt, scope: s }),
    Zt = rr({
      ...Ut,
      fallback: [{ total: Jt?.total, isLoading: Yt, isError: Xt }],
    }),
    Qt = Gt && !Zt.shouldResolve;
  Zt.shouldResolve && (ue(ba), Zt.shouldSelectThirtyDays && z(30));
  let $t =
      zt &&
      !Bt &&
      Rt == null &&
      Ce?.accountId === (y ?? null) &&
      Ce.userId === (_ ?? null),
    en = $t ? Ce.data : Rt,
    tn;
  t[52] !== en?.models || t[53] !== s
    ? ((tn = s === `business` ? en?.models.filter(ya) : en?.models),
      (t[52] = en?.models),
      (t[53] = s),
      (t[54] = tn))
    : (tn = t[54]);
  let an = tn,
    sn;
  t[55] !== B || t[56] !== an
    ? ((sn =
        B != null &&
        an?.some((e) => {
          let { key: t } = e;
          return t === B;
        })
          ? B
          : null),
      (t[55] = B),
      (t[56] = an),
      (t[57] = sn))
    : (sn = t[57]);
  let cn = sn,
    un =
      !f &&
      Rt != null &&
      Ce?.accountId === (y ?? null) &&
      Ce.userId === (_ ?? null) &&
      Ce.data !== Rt,
    pn = zt || Qt,
    mn;
  t[58] === Ht
    ? (mn = t[59])
    : ((mn = () => {
        Ht();
      }),
      (t[58] = Ht),
      (t[59] = mn));
  let hn;
  t[60] !== Bt ||
  t[61] !== $t ||
  t[62] !== ge ||
  t[63] !== f ||
  t[64] !== un ||
  t[65] !== pn ||
  t[66] !== mn
    ? ((hn = {
        animateDataChanges: un,
        isError: Bt,
        isLoading: pn,
        isUpdating: $t,
        preserveEmptyLayout: ge,
        reduceMotion: f,
        onRetry: mn,
      }),
      (t[60] = Bt),
      (t[61] = $t),
      (t[62] = ge),
      (t[63] = f),
      (t[64] = un),
      (t[65] = pn),
      (t[66] = mn),
      (t[67] = hn))
    : (hn = t[67]);
  let gn = hn,
    vn;
  t[68] !== H || t[69] !== l || t[70] !== d || t[71] !== s
    ? ((vn = { isPolling: d, days: H, enabled: l, scope: s }),
      (t[68] = H),
      (t[69] = l),
      (t[70] = d),
      (t[71] = s),
      (t[72] = vn))
    : (vn = t[72]);
  let bn = on(vn),
    { data: Sn, isLoading: Cn, isError: wn, refetch: Tn } = bn,
    En;
  t[73] !== H || t[74] !== l || t[75] !== d || t[76] !== s
    ? ((En = { isPolling: d, days: H, enabled: l, scope: s }),
      (t[73] = H),
      (t[74] = l),
      (t[75] = d),
      (t[76] = s),
      (t[77] = En))
    : (En = t[77]);
  let Dn = dn(En),
    { data: On, isLoading: kn, isError: An, refetch: Mn } = Dn,
    Nn = {
      current: [
        { total: Sn?.total, isLoading: Cn, isError: wn },
        { total: On?.total, isLoading: kn, isError: An },
      ],
      days: H,
      enabled: l && s !== `workspace` && U,
      ...ce.tools,
    },
    { shouldProbe: Pn } = rr(Nn),
    {
      data: Fn,
      isLoading: In,
      isError: Ln,
    } = on({ isPolling: d, days: 30, enabled: Pn, scope: s }),
    {
      data: zn,
      isLoading: Bn,
      isError: Vn,
    } = dn({ isPolling: d, days: 30, enabled: Pn, scope: s }),
    Hn = rr({
      ...Nn,
      fallback: [
        { total: Fn?.total, isLoading: In, isError: Ln },
        { total: zn?.total, isLoading: Bn, isError: Vn },
      ],
    });
  Hn.shouldResolve && (ue(va), Hn.shouldSelectThirtyDays && ee(30));
  let Un = Te?.accountId === (y ?? null) && Te.userId === (_ ?? null),
    Wn;
  t[78] !== Un || t[79] !== f
    ? ((Wn = (e, t) => !f && e != null && Un && t != null && t !== e),
      (t[78] = Un),
      (t[79] = f),
      (t[80] = Wn))
    : (Wn = t[80]);
  let Gn = Wn,
    qn = Cn && !wn && Sn == null && Un && Te.data.plugins != null,
    Jn = kn && !An && On == null && Un && Te.data.skills != null,
    Yn = qn ? Te.data.plugins : Sn,
    Xn = Jn ? Te.data.skills : On,
    Zn =
      s !== `workspace` &&
      Un &&
      (Te.data.plugins?.total ?? 0) > 0 &&
      Yn?.total === 0,
    Qn =
      s !== `workspace` &&
      Un &&
      (Te.data.skills?.total ?? 0) > 0 &&
      Xn?.total === 0,
    Y,
    $n,
    er,
    ar,
    or,
    sr,
    cr,
    lr,
    ur,
    dr,
    fr,
    pr,
    mr,
    hr,
    gr,
    _r,
    vr,
    yr,
    br,
    xr,
    Sr,
    Cr;
  if (
    t[81] !== y ||
    t[82] !== p ||
    t[83] !== g ||
    t[84] !== n ||
    t[85] !== w ||
    t[86] !== wt ||
    t[87] !== Mt ||
    t[88] !== lt ||
    t[89] !== Ct ||
    t[90] !== q ||
    t[91] !== Yn?.dataFreshnessTimestamp ||
    t[92] !== Yn?.total ||
    t[93] !== Xn?.dataFreshnessTimestamp ||
    t[94] !== Xn?.total ||
    t[95] !== en ||
    t[96] !== U ||
    t[97] !== ze ||
    t[98] !== h ||
    t[99] !== l ||
    t[100] !== b ||
    t[101] !== st ||
    t[102] !== Pe ||
    t[103] !== Ne ||
    t[104] !== Ie ||
    t[105] !== wn ||
    t[106] !== Cn ||
    t[107] !== d ||
    t[108] !== An ||
    t[109] !== kn ||
    t[110] !== xt ||
    t[111] !== u ||
    t[112] !== et ||
    t[113] !== je ||
    t[114] !== Me ||
    t[115] !== Sn ||
    t[116] !== bn ||
    t[117] !== W ||
    t[118] !== de ||
    t[119] !== Le ||
    t[120] !== N ||
    t[121] !== G ||
    t[122] !== Ce ||
    t[123] !== f ||
    t[124] !== Fe ||
    t[125] !== Et ||
    t[126] !== s ||
    t[127] !== We ||
    t[128] !== Ve ||
    t[129] !== cn ||
    t[130] !== Pn ||
    t[131] !== On ||
    t[132] !== Dn ||
    t[133] !== T ||
    t[134] !== R ||
    t[135] !== Lt ||
    t[136] !== gn ||
    t[137] !== an ||
    t[138] !== Hn.shouldResolve ||
    t[139] !== Ot ||
    t[140] !== E ||
    t[141] !== O ||
    t[142] !== Ye ||
    t[143] !== _ ||
    t[144] !== c
  ) {
    let e = nr(Yn?.dataFreshnessTimestamp, Xn?.dataFreshnessTimestamp);
    ((er =
      Sn != null &&
      On != null &&
      Sn.total === 0 &&
      On.total === 0 &&
      !Cn &&
      !kn &&
      !wn &&
      !An),
      (ar =
        W &&
        (Cn || kn) &&
        (Sn?.total ?? 0) === 0 &&
        (On?.total ?? 0) === 0 &&
        !wn &&
        !An),
      (or =
        s !== `workspace` &&
        ((Cn && Sn == null) ||
          (kn && On == null) ||
          (Pn && !Hn.shouldResolve)) &&
        (Yn?.total ?? 0) === 0 &&
        (Xn?.total ?? 0) === 0 &&
        !wn &&
        !An));
    let r;
    t[167] !== w || t[168] !== q || t[169] !== O
      ? ((r = w && (O > 0 || q == null || q.attribution.every(_a))),
        (t[167] = w),
        (t[168] = q),
        (t[169] = O),
        (t[170] = r))
      : (r = t[170]);
    let i = r,
      a;
    t[171] !== y ||
    t[172] !== l ||
    t[173] !== d ||
    t[174] !== u ||
    t[175] !== _ ||
    t[176] !== c
      ? ((a =
          c && l && y != null && _ != null
            ? (0, $.jsx)(
                Kn,
                { accountId: y, isUsdWorkspace: u, isPolling: d, userId: _ },
                `workspace-top-chats:${y}:${_}`,
              )
            : null),
        (t[171] = y),
        (t[172] = l),
        (t[173] = d),
        (t[174] = u),
        (t[175] = _),
        (t[176] = c),
        (t[177] = a))
      : (a = t[177]);
    let o = a;
    dr = `flex w-full flex-col gap-[22px]`;
    let m;
    t[178] !== U || t[179] !== l || t[180] !== je || t[181] !== s
      ? ((m = s !== `workspace` && l && U ? [je] : []),
        (t[178] = U),
        (t[179] = l),
        (t[180] = je),
        (t[181] = s),
        (t[182] = m))
      : (m = t[182]);
    let v;
    (t[183] !== n ||
    t[184] !== l ||
    t[185] !== b ||
    t[186] !== u ||
    t[187] !== et ||
    t[188] !== We ||
    t[189] !== Ye
      ? ((v = l && !u && (!b || n) ? [Ye ? et : We] : []),
        (t[183] = n),
        (t[184] = l),
        (t[185] = b),
        (t[186] = u),
        (t[187] = et),
        (t[188] = We),
        (t[189] = Ye),
        (t[190] = v))
      : (v = t[190]),
      t[191] !== m || t[192] !== v
        ? ((fr = (0, $.jsx)(Rn, {
            chart: `usage_history`,
            queries: [...m, ...v],
          })),
          (t[191] = m),
          (t[192] = v),
          (t[193] = fr))
        : (fr = t[193]),
      t[194] !== l || t[195] !== b || t[196] !== Lt
        ? ((pr =
            !b && l
              ? (0, $.jsx)(Rn, { chart: `tokens`, queries: [Lt] })
              : null),
          (t[194] = l),
          (t[195] = b),
          (t[196] = Lt),
          (t[197] = pr))
        : (pr = t[197]),
      t[198] !== l || t[199] !== bn || t[200] !== Dn
        ? ((mr = l
            ? (0, $.jsx)(Rn, { chart: `tool_activity`, queries: [bn, Dn] })
            : null),
          (t[198] = l),
          (t[199] = bn),
          (t[200] = Dn),
          (t[201] = mr))
        : (mr = t[201]),
      t[202] !== y ||
      t[203] !== w ||
      t[204] !== q?.attribution ||
      t[205] !== Pe ||
      t[206] !== Ne ||
      t[207] !== Ie ||
      t[208] !== xt ||
      t[209] !== Me ||
      t[210] !== de ||
      t[211] !== G ||
      t[212] !== f ||
      t[213] !== Fe ||
      t[214] !== i ||
      t[215] !== Ot ||
      t[216] !== E ||
      t[217] !== O ||
      t[218] !== _
        ? ((hr = i
            ? (0, $.jsx)(
                ei,
                {
                  buckets: q?.attribution,
                  days: E,
                  onDaysChange: Ot,
                  pagination: w
                    ? { offsetDays: O, onOffsetDaysChange: (e) => Ot(E, e) }
                    : void 0,
                  status: {
                    animateDataChanges:
                      Me != null &&
                      G?.accountId === (y ?? null) &&
                      G.userId === (_ ?? null) &&
                      G.data !== Me,
                    isError: Pe,
                    isLoading: Ne || xt,
                    isUpdating: Ie,
                    preserveEmptyLayout: de,
                    reduceMotion: f,
                    onRetry: () => {
                      Fe();
                    },
                  },
                },
                `consumer-usage-history:${y}:${_}`,
              )
            : null),
          (t[202] = y),
          (t[203] = w),
          (t[204] = q?.attribution),
          (t[205] = Pe),
          (t[206] = Ne),
          (t[207] = Ie),
          (t[208] = xt),
          (t[209] = Me),
          (t[210] = de),
          (t[211] = G),
          (t[212] = f),
          (t[213] = Fe),
          (t[214] = i),
          (t[215] = Ot),
          (t[216] = E),
          (t[217] = O),
          (t[218] = _),
          (t[219] = hr))
        : (hr = t[219]),
      t[220] !== y ||
      t[221] !== p ||
      t[222] !== w ||
      t[223] !== q ||
      t[224] !== ze ||
      t[225] !== h ||
      t[226] !== Pe ||
      t[227] !== Ne ||
      t[228] !== Ie ||
      t[229] !== d ||
      t[230] !== xt ||
      t[231] !== Me ||
      t[232] !== de ||
      t[233] !== Le ||
      t[234] !== N ||
      t[235] !== G ||
      t[236] !== f ||
      t[237] !== Fe ||
      t[238] !== s ||
      t[239] !== Ve ||
      t[240] !== i ||
      t[241] !== Ot ||
      t[242] !== E ||
      t[243] !== _
        ? ((gr =
            !i && s !== `workspace`
              ? (0, $.jsxs)(J, {
                  children: [
                    (0, $.jsx)(J.Header, {
                      actionsAlignment: `end`,
                      size: `default`,
                      title: (0, $.jsx)(P, {
                        id: `settings.usage.billing.personalUsage.history.title`,
                        defaultMessage: `Usage history`,
                        description: `Heading above a Consumer or Business user's own included-plan usage history in Codex desktop analytics settings; the chart does not show remaining plan allowance`,
                      }),
                      subtitle: (0, $.jsx)(P, {
                        id: `settings.usage.billing.personalUsage.history.subtitle`,
                        defaultMessage: `See how plan usage and credits were consumed in Work, Codex, and other agentic tasks. Conversations in Chat are not included.`,
                        description: `Supporting text beneath Usage history in Codex desktop analytics settings. Explains that a Consumer or Business user's included-plan activity and credit charts include Work, Codex, and other agentic tasks, but exclude ordinary Chat conversations. Work, Codex, and Chat are OpenAI product names.`,
                      }),
                      actions: (0, $.jsx)(Vt, {
                        ariaLabel: h.formatMessage({
                          id: `settings.usage.billing.personalUsage.history.periodLabel`,
                          defaultMessage: `Personal usage history time range`,
                          description: `Accessible label for a Consumer or Business user's historical personal Codex usage date-range selector`,
                        }),
                        days: E,
                        onChange: Ot,
                      }),
                    }),
                    (0, $.jsx)(J.Content, {
                      children: (0, $.jsx)(Ta, {
                        isPolling: d,
                        consumerAnalytics: w,
                        actions: ze
                          ? (0, $.jsx)(gt, {
                              ariaLabel: h.formatMessage({
                                id: `settings.usage.billing.personalUsage.breakdownLabel`,
                                defaultMessage: `Group personal usage by product or model`,
                                description: `Accessible label for the selector that groups a Consumer or Business account holder’s personal usage by the Codex or Work product, or by AI model`,
                              }),
                              options: [
                                {
                                  id: `surface`,
                                  label: (0, $.jsx)(Ft, {
                                    breakdown: `product`,
                                  }),
                                },
                                {
                                  id: `model`,
                                  label: (0, $.jsx)(Wt, { breakdown: `model` }),
                                },
                              ],
                              selectedId: Ve,
                              variant: `inset`,
                              onSelect: (e) => {
                                (e !== Ve &&
                                  fn(
                                    p,
                                    `usage_history`,
                                    e === `surface` ? `product` : e,
                                  ),
                                  F(Ve),
                                  M(e));
                              },
                            })
                          : void 0,
                        breakdown: Ve === `model` ? `model` : `product`,
                        data: Ve === `model` ? q?.byModel : q,
                        isPersonalUsage: !0,
                        preservePopulatedCardLayout: Le,
                        scope: s,
                        status: {
                          animateDataChanges:
                            !f &&
                            ((N != null && N !== Ve) ||
                              (Me != null &&
                                G?.accountId === (y ?? null) &&
                                G.userId === (_ ?? null) &&
                                G.data !== Me)),
                          isError: Pe,
                          isLoading: Ne || xt,
                          isUpdating: Ie,
                          preserveEmptyLayout: de,
                          reduceMotion: f,
                          onAnimationEnd: () => F(null),
                          onRetry: () => {
                            Fe();
                          },
                        },
                      }),
                    }),
                    (0, $.jsxs)(J.Footer, {
                      className: `flex items-center gap-2`,
                      children: [
                        (0, $.jsx)(k, { className: `shrink-0`, asset: Qe }),
                        (0, $.jsx)(P, {
                          id: `settings.usage.daily.subtitle`,
                          defaultMessage: `Usage data is approximate and may be delayed by up to 6 hours`,
                          description: `Description for daily usage in usage settings`,
                        }),
                      ],
                    }),
                  ],
                })
              : null),
          (t[220] = y),
          (t[221] = p),
          (t[222] = w),
          (t[223] = q),
          (t[224] = ze),
          (t[225] = h),
          (t[226] = Pe),
          (t[227] = Ne),
          (t[228] = Ie),
          (t[229] = d),
          (t[230] = xt),
          (t[231] = Me),
          (t[232] = de),
          (t[233] = Le),
          (t[234] = N),
          (t[235] = G),
          (t[236] = f),
          (t[237] = Fe),
          (t[238] = s),
          (t[239] = Ve),
          (t[240] = i),
          (t[241] = Ot),
          (t[242] = E),
          (t[243] = _),
          (t[244] = gr))
        : (gr = t[244]),
      t[245] !== y ||
      t[246] !== w ||
      t[247] !== l ||
      t[248] !== d ||
      t[249] !== T ||
      t[250] !== _ ||
      t[251] !== c
        ? ((_r =
            w && !c && T && l && y != null && _ != null
              ? (0, $.jsx)(
                  Ji,
                  { isPolling: d, accountId: y, userId: _ },
                  `consumer-top-chats:${y}:${_}`,
                )
              : null),
          (t[245] = y),
          (t[246] = w),
          (t[247] = l),
          (t[248] = d),
          (t[249] = T),
          (t[250] = _),
          (t[251] = c),
          (t[252] = _r))
        : (_r = t[252]),
      (vr = s === `consumer` ? o : null),
      t[253] !== w ||
      t[254] !== l ||
      t[255] !== d ||
      t[256] !== f ||
      t[257] !== s
        ? ((yr = w
            ? (0, $.jsx)(Ei, {
                isPolling: d,
                isActive: l,
                reduceMotion: f,
                scope: s === `business` ? `business` : `consumer`,
              })
            : null),
          (t[253] = w),
          (t[254] = l),
          (t[255] = d),
          (t[256] = f),
          (t[257] = s),
          (t[258] = yr))
        : (yr = t[258]),
      t[259] !== g ||
      t[260] !== l ||
      t[261] !== d ||
      t[262] !== u ||
      t[263] !== f ||
      t[264] !== _
        ? ((br = u
            ? (0, $.jsx)(
                ia,
                { isPolling: d, enabled: l, reduceMotion: f },
                `enterprise-spend-history:${g}:${_}`,
              )
            : null),
          (t[259] = g),
          (t[260] = l),
          (t[261] = d),
          (t[262] = u),
          (t[263] = f),
          (t[264] = _),
          (t[265] = br))
        : (br = t[265]),
      t[266] !== y ||
      t[267] !== p ||
      t[268] !== n ||
      t[269] !== w ||
      t[270] !== wt ||
      t[271] !== Mt ||
      t[272] !== lt ||
      t[273] !== Ct ||
      t[274] !== h ||
      t[275] !== b ||
      t[276] !== st ||
      t[277] !== d ||
      t[278] !== u ||
      t[279] !== Et ||
      t[280] !== s ||
      t[281] !== Ot ||
      t[282] !== E ||
      t[283] !== _
        ? ((xr =
            !u &&
            (!b || n) &&
            (s === `workspace` ||
              st ||
              (Ct?.total ?? 0) > 0 ||
              (Ct?.paidModelTotal ?? 0) > 0)
              ? (0, $.jsxs)(J, {
                  children: [
                    (0, $.jsx)(J.Header, {
                      className:
                        s === `workspace`
                          ? void 0
                          : `max-sm:flex-col max-sm:items-stretch`,
                      actionsAlignment: `end`,
                      size: `default`,
                      title: (0, $.jsx)(Ea, { scope: s, consumerAnalytics: w }),
                      subtitle:
                        wt == null
                          ? (0, $.jsx)(P, {
                              id: `settings.usage.billing.credits.history.subtitle`,
                              defaultMessage: `Track credits usage over time`,
                              description: `Description for the credit usage history chart when freshness is unavailable`,
                            })
                          : (0, $.jsx)(P, {
                              id: `settings.usage.billing.credits.history.subtitle.updated`,
                              defaultMessage: `Track credits usage over time. Updated {date}`,
                              description: `Description and source freshness timestamp for the credit usage history chart`,
                              values: { date: tr(wt, h) },
                            }),
                      actions: (0, $.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-end gap-2`,
                        children: [
                          (0, $.jsx)(Vt, {
                            ariaLabel: w
                              ? h.formatMessage({
                                  id: `settings.usage.billing.credits.consumer.history.periodLabel`,
                                  defaultMessage: `Credits history time range`,
                                  description: `Accessible label for the Consumer credit history date-range selector`,
                                })
                              : h.formatMessage({
                                  id: `settings.usage.billing.credits.history.periodLabel`,
                                  defaultMessage: `Credit usage history time range`,
                                  description: `Accessible label for the enterprise credit usage history date-range selector`,
                                }),
                            days: E,
                            onChange: (e) => {
                              if (s !== `workspace`) {
                                Ot(e);
                                return;
                              }
                              (e !== E && jn(p, `usage_history`, e),
                                Et(),
                                he(Ct?.total === 0),
                                xe(
                                  Ct != null && Ct.total > 0
                                    ? {
                                        accountId: y ?? null,
                                        data: Ct,
                                        userId: _ ?? null,
                                      }
                                    : null,
                                ),
                                D(e));
                            },
                          }),
                          (0, $.jsx)(qt, {
                            breakdown: lt,
                            scope: s,
                            onChange: (e) => {
                              (e !== lt &&
                                (e === `model` || e === `product`) &&
                                fn(p, `usage_history`, e),
                                Et(),
                                he(Ct?.total === 0),
                                xe(null),
                                L(e));
                            },
                          }),
                        ],
                      }),
                    }),
                    (0, $.jsx)(J.Content, {
                      children: (0, $.jsx)(Ta, {
                        isPolling: d,
                        consumerAnalytics: w,
                        breakdown: lt,
                        data: Ct,
                        scope: s,
                        status: Mt,
                      }),
                    }),
                  ],
                })
              : null),
          (t[266] = y),
          (t[267] = p),
          (t[268] = n),
          (t[269] = w),
          (t[270] = wt),
          (t[271] = Mt),
          (t[272] = lt),
          (t[273] = Ct),
          (t[274] = h),
          (t[275] = b),
          (t[276] = st),
          (t[277] = d),
          (t[278] = u),
          (t[279] = Et),
          (t[280] = s),
          (t[281] = Ot),
          (t[282] = E),
          (t[283] = _),
          (t[284] = xr))
        : (xr = t[284]),
      t[285] !== y ||
      t[286] !== p ||
      t[287] !== en ||
      t[288] !== h ||
      t[289] !== b ||
      t[290] !== Ce ||
      t[291] !== s ||
      t[292] !== cn ||
      t[293] !== R ||
      t[294] !== gn ||
      t[295] !== an ||
      t[296] !== _
        ? ((Sr = b
            ? null
            : (0, $.jsxs)(J, {
                children: [
                  (0, $.jsx)(J.Header, {
                    className:
                      s === `workspace`
                        ? void 0
                        : `max-sm:flex-col max-sm:items-stretch`,
                    actionsAlignment: `end`,
                    size: `default`,
                    title:
                      s === `workspace`
                        ? (0, $.jsx)(P, {
                            id: `settings.usage.billing.tokens.history.title`,
                            defaultMessage: `Token usage history`,
                            description: `Title for the token usage history chart in enterprise billing settings`,
                          })
                        : (0, $.jsx)(P, {
                            id: `settings.usage.billing.tokens.business.history.title`,
                            defaultMessage: `Tokens by model`,
                            description: `Heading above a Business workspace member's own token usage grouped by AI model in Codex desktop analytics settings`,
                          }),
                    subtitle:
                      en?.dataFreshnessTimestamp == null
                        ? (0, $.jsx)(P, {
                            id: `settings.usage.billing.tokens.history.subtitle`,
                            defaultMessage: `Track token usage over time`,
                            description: `Description for the token usage history chart when freshness is unavailable`,
                          })
                        : (0, $.jsx)(P, {
                            id: `settings.usage.billing.tokens.history.subtitle.updated`,
                            defaultMessage: `Track token usage over time. Updated {date}`,
                            description: `Description and source freshness timestamp for the token usage history chart`,
                            values: { date: tr(en.dataFreshnessTimestamp, h) },
                          }),
                    actions: (0, $.jsxs)(`div`, {
                      className: `flex flex-wrap items-center justify-end gap-2`,
                      children: [
                        (0, $.jsx)(Vt, {
                          ariaLabel: h.formatMessage({
                            id: `settings.usage.billing.tokens.history.periodLabel`,
                            defaultMessage: `Token usage history time range`,
                            description: `Accessible label for the enterprise token usage history date-range selector`,
                          }),
                          days: R,
                          onChange: (e) => {
                            (e !== R && jn(p, `tokens`, e),
                              _e(en?.total === 0),
                              we((e) =>
                                en?.total
                                  ? {
                                      accountId: y ?? null,
                                      data: en,
                                      userId: _ ?? null,
                                    }
                                  : s === `business` &&
                                      e?.accountId === (y ?? null) &&
                                      e.userId === (_ ?? null)
                                    ? e
                                    : null,
                              ),
                              ue(ga),
                              z(e));
                          },
                        }),
                        (0, $.jsx)(It, {
                          models: an ?? [],
                          selectedModel: cn,
                          onChange: (e) => {
                            (e !== cn && _n(p, `tokens`, e), V(e));
                          },
                        }),
                      ],
                    }),
                  }),
                  (0, $.jsx)(J.Content, {
                    children: (0, $.jsx)(Lr, {
                      data: en,
                      preservePopulatedCardLayout:
                        s === `business` &&
                        Ce?.accountId === (y ?? null) &&
                        Ce.userId === (_ ?? null) &&
                        Ce.data.total > 0 &&
                        en?.total === 0,
                      selectedModel: cn,
                      scope: s,
                      status: gn,
                    }),
                  }),
                ],
              })),
          (t[285] = y),
          (t[286] = p),
          (t[287] = en),
          (t[288] = h),
          (t[289] = b),
          (t[290] = Ce),
          (t[291] = s),
          (t[292] = cn),
          (t[293] = R),
          (t[294] = gn),
          (t[295] = an),
          (t[296] = _),
          (t[297] = Sr))
        : (Sr = t[297]),
      (Cr = s === `workspace` ? o : null),
      ($n = J),
      (Y = J.Header),
      (sr = `end`),
      (cr = `default`),
      t[298] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((lr = (0, $.jsx)(P, {
            id: `settings.usage.billing.activity.title`,
            defaultMessage: `Tool activity`,
            description: `Title for skill and plugin usage charts in enterprise billing settings`,
          })),
          (t[298] = lr))
        : (lr = t[298]),
      (ur =
        e == null
          ? (0, $.jsx)(P, {
              id: `settings.usage.billing.activity.subtitle`,
              defaultMessage: `See which plugins and skills were used over time`,
              description: `Description for plugin and skill activity charts when freshness is unavailable`,
            })
          : (0, $.jsx)(P, {
              id: `settings.usage.billing.activity.subtitle.updated`,
              defaultMessage: `See which plugins and skills were used over time. Updated {date}`,
              description: `Description and oldest source freshness timestamp for the combined plugin and skill activity charts`,
              values: { date: tr(e, h) },
            })),
      (t[81] = y),
      (t[82] = p),
      (t[83] = g),
      (t[84] = n),
      (t[85] = w),
      (t[86] = wt),
      (t[87] = Mt),
      (t[88] = lt),
      (t[89] = Ct),
      (t[90] = q),
      (t[91] = Yn?.dataFreshnessTimestamp),
      (t[92] = Yn?.total),
      (t[93] = Xn?.dataFreshnessTimestamp),
      (t[94] = Xn?.total),
      (t[95] = en),
      (t[96] = U),
      (t[97] = ze),
      (t[98] = h),
      (t[99] = l),
      (t[100] = b),
      (t[101] = st),
      (t[102] = Pe),
      (t[103] = Ne),
      (t[104] = Ie),
      (t[105] = wn),
      (t[106] = Cn),
      (t[107] = d),
      (t[108] = An),
      (t[109] = kn),
      (t[110] = xt),
      (t[111] = u),
      (t[112] = et),
      (t[113] = je),
      (t[114] = Me),
      (t[115] = Sn),
      (t[116] = bn),
      (t[117] = W),
      (t[118] = de),
      (t[119] = Le),
      (t[120] = N),
      (t[121] = G),
      (t[122] = Ce),
      (t[123] = f),
      (t[124] = Fe),
      (t[125] = Et),
      (t[126] = s),
      (t[127] = We),
      (t[128] = Ve),
      (t[129] = cn),
      (t[130] = Pn),
      (t[131] = On),
      (t[132] = Dn),
      (t[133] = T),
      (t[134] = R),
      (t[135] = Lt),
      (t[136] = gn),
      (t[137] = an),
      (t[138] = Hn.shouldResolve),
      (t[139] = Ot),
      (t[140] = E),
      (t[141] = O),
      (t[142] = Ye),
      (t[143] = _),
      (t[144] = c),
      (t[145] = Y),
      (t[146] = $n),
      (t[147] = er),
      (t[148] = ar),
      (t[149] = or),
      (t[150] = sr),
      (t[151] = cr),
      (t[152] = lr),
      (t[153] = ur),
      (t[154] = dr),
      (t[155] = fr),
      (t[156] = pr),
      (t[157] = mr),
      (t[158] = hr),
      (t[159] = gr),
      (t[160] = _r),
      (t[161] = vr),
      (t[162] = yr),
      (t[163] = br),
      (t[164] = xr),
      (t[165] = Sr),
      (t[166] = Cr));
  } else
    ((Y = t[145]),
      ($n = t[146]),
      (er = t[147]),
      (ar = t[148]),
      (or = t[149]),
      (sr = t[150]),
      (cr = t[151]),
      (lr = t[152]),
      (ur = t[153]),
      (dr = t[154]),
      (fr = t[155]),
      (pr = t[156]),
      (mr = t[157]),
      (hr = t[158]),
      (gr = t[159]),
      (_r = t[160]),
      (vr = t[161]),
      (yr = t[162]),
      (br = t[163]),
      (xr = t[164]),
      (Sr = t[165]),
      (Cr = t[166]));
  let wr;
  t[299] === h
    ? (wr = t[300])
    : ((wr = h.formatMessage({
        id: `settings.usage.billing.activity.periodLabel`,
        defaultMessage: `Tool activity time range`,
        description: `Accessible label for the enterprise tool activity date-range selector`,
      })),
      (t[299] = h),
      (t[300] = wr));
  let Tr;
  t[301] !== y ||
  t[302] !== H ||
  t[303] !== p ||
  t[304] !== Yn ||
  t[305] !== Xn ||
  t[306] !== er ||
  t[307] !== _
    ? ((Tr = (e) => {
        (e !== H && jn(p, `tool_activity`, e),
          ve(er),
          Ee(
            (Yn?.total ?? 0) > 0 || (Xn?.total ?? 0) > 0
              ? {
                  accountId: y ?? null,
                  data: { plugins: Yn, skills: Xn },
                  userId: _ ?? null,
                }
              : null,
          ),
          ue(ha),
          ee(e));
      }),
      (t[301] = y),
      (t[302] = H),
      (t[303] = p),
      (t[304] = Yn),
      (t[305] = Xn),
      (t[306] = er),
      (t[307] = _),
      (t[308] = Tr))
    : (Tr = t[308]);
  let Er;
  t[309] !== H || t[310] !== wr || t[311] !== Tr
    ? ((Er = (0, $.jsx)(Vt, { ariaLabel: wr, days: H, onChange: Tr })),
      (t[309] = H),
      (t[310] = wr),
      (t[311] = Tr),
      (t[312] = Er))
    : (Er = t[312]);
  let Dr;
  t[313] !== Y ||
  t[314] !== sr ||
  t[315] !== cr ||
  t[316] !== lr ||
  t[317] !== ur ||
  t[318] !== Er
    ? ((Dr = (0, $.jsx)(Y, {
        actionsAlignment: sr,
        size: cr,
        title: lr,
        subtitle: ur,
        actions: Er,
      })),
      (t[313] = Y),
      (t[314] = sr),
      (t[315] = cr),
      (t[316] = lr),
      (t[317] = ur),
      (t[318] = Er),
      (t[319] = Dr))
    : (Dr = t[319]);
  let Or =
      s === `workspace` &&
      `transition-all duration-relaxed ease-basic motion-reduce:transition-none`,
    kr =
      s === `workspace` && (er || ar ? `min-h-16 justify-center` : `min-h-128`),
    Ar;
  t[320] !== Or || t[321] !== kr
    ? ((Ar = S(`gap-3`, Or, kr)), (t[320] = Or), (t[321] = kr), (t[322] = Ar))
    : (Ar = t[322]);
  let jr;
  t[323] !== w ||
  t[324] !== Yn ||
  t[325] !== Xn ||
  t[326] !== er ||
  t[327] !== ar ||
  t[328] !== or ||
  t[329] !== wn ||
  t[330] !== Cn ||
  t[331] !== qn ||
  t[332] !== An ||
  t[333] !== kn ||
  t[334] !== Jn ||
  t[335] !== Sn ||
  t[336] !== W ||
  t[337] !== Zn ||
  t[338] !== Qn ||
  t[339] !== Te?.data ||
  t[340] !== f ||
  t[341] !== Tn ||
  t[342] !== Mn ||
  t[343] !== s ||
  t[344] !== Gn ||
  t[345] !== On
    ? ((jr =
        (er && !Zn && !Qn) || ar || or
          ? (0, $.jsx)(le, {
              children: (0, $.jsx)($e, {
                layout: `settings-row`,
                children:
                  ar || or
                    ? (0, $.jsx)(xn, { compact: !0, reduceMotion: f })
                    : (0, $.jsx)(P, {
                        id: `settings.usage.billing.activity.empty`,
                        defaultMessage: `No plugin calls or skills used during this period`,
                        description: `Empty state when neither plugins nor skills were used during the selected enterprise workspace usage period`,
                      }),
              }),
            })
          : (0, $.jsxs)($.Fragment, {
              children: [
                s === `workspace` || (Yn?.total ?? 0) > 0 || wn || Zn
                  ? (0, $.jsx)(Kt, {
                      analyticsChart: `tool_activity`,
                      consumerAnalytics: w,
                      data: Yn,
                      preservePopulatedCardLayout: Zn,
                      scope: s,
                      status: {
                        animateDataChanges: Gn(Sn, Te?.data.plugins),
                        isError: wn,
                        isLoading: Cn,
                        isUpdating: qn,
                        preserveEmptyLayout: W,
                        reduceMotion: f,
                        onRetry: () => {
                          Tn();
                        },
                      },
                      title:
                        s === `workspace` || w
                          ? (0, $.jsx)(P, {
                              id: `settings.usage.billing.activity.plugins`,
                              defaultMessage: `Plugins called`,
                              description: `Label for Consumer or enterprise plugin invocation activity`,
                            })
                          : (0, $.jsx)(P, {
                              id: `settings.usage.billing.activity.personalPluginCalls`,
                              defaultMessage: `Plugin calls`,
                              description: `Chart title showing the number of plugins called by the current Consumer or Business workspace member in Codex desktop analytics settings`,
                            }),
                      unit: `calls`,
                    })
                  : null,
                s === `workspace` || (Xn?.total ?? 0) > 0 || An || Qn
                  ? (0, $.jsx)(Kt, {
                      analyticsChart: `tool_activity`,
                      consumerAnalytics: w,
                      data: Xn,
                      preservePopulatedCardLayout: Qn,
                      scope: s,
                      status: {
                        animateDataChanges: Gn(On, Te?.data.skills),
                        isError: An,
                        isLoading: kn,
                        isUpdating: Jn,
                        preserveEmptyLayout: W,
                        reduceMotion: f,
                        onRetry: () => {
                          Mn();
                        },
                      },
                      title: (0, $.jsx)(P, {
                        id: `settings.usage.billing.activity.skills`,
                        defaultMessage: `Skills used`,
                        description: `Label for enterprise skill invocation activity`,
                      }),
                      unit: `uses`,
                    })
                  : null,
              ],
            })),
      (t[323] = w),
      (t[324] = Yn),
      (t[325] = Xn),
      (t[326] = er),
      (t[327] = ar),
      (t[328] = or),
      (t[329] = wn),
      (t[330] = Cn),
      (t[331] = qn),
      (t[332] = An),
      (t[333] = kn),
      (t[334] = Jn),
      (t[335] = Sn),
      (t[336] = W),
      (t[337] = Zn),
      (t[338] = Qn),
      (t[339] = Te?.data),
      (t[340] = f),
      (t[341] = Tn),
      (t[342] = Mn),
      (t[343] = s),
      (t[344] = Gn),
      (t[345] = On),
      (t[346] = jr))
    : (jr = t[346]);
  let Mr;
  t[347] !== Ar || t[348] !== jr
    ? ((Mr = (0, $.jsx)(J.Content, { className: Ar, children: jr })),
      (t[347] = Ar),
      (t[348] = jr),
      (t[349] = Mr))
    : (Mr = t[349]);
  let Nr;
  t[350] !== $n || t[351] !== Dr || t[352] !== Mr
    ? ((Nr = (0, $.jsxs)($n, { children: [Dr, Mr] })),
      (t[350] = $n),
      (t[351] = Dr),
      (t[352] = Mr),
      (t[353] = Nr))
    : (Nr = t[353]);
  let Pr;
  t[354] !== w || t[355] !== l || t[356] !== d || t[357] !== f || t[358] !== s
    ? ((Pr =
        s === `consumer` || s === `business`
          ? (0, $.jsx)(ir, {
              isPolling: d,
              consumerAnalytics: w,
              isActive: l,
              reduceMotion: f,
              scope: s,
            })
          : null),
      (t[354] = w),
      (t[355] = l),
      (t[356] = d),
      (t[357] = f),
      (t[358] = s),
      (t[359] = Pr))
    : (Pr = t[359]);
  let Fr;
  return (
    t[360] !== dr ||
    t[361] !== fr ||
    t[362] !== pr ||
    t[363] !== mr ||
    t[364] !== hr ||
    t[365] !== gr ||
    t[366] !== _r ||
    t[367] !== vr ||
    t[368] !== yr ||
    t[369] !== br ||
    t[370] !== xr ||
    t[371] !== Sr ||
    t[372] !== Cr ||
    t[373] !== Nr ||
    t[374] !== Pr
      ? ((Fr = (0, $.jsxs)(`div`, {
          className: dr,
          children: [fr, pr, mr, hr, gr, _r, vr, yr, br, xr, Sr, Cr, Nr, Pr],
        })),
        (t[360] = dr),
        (t[361] = fr),
        (t[362] = pr),
        (t[363] = mr),
        (t[364] = hr),
        (t[365] = gr),
        (t[366] = _r),
        (t[367] = vr),
        (t[368] = yr),
        (t[369] = br),
        (t[370] = xr),
        (t[371] = Sr),
        (t[372] = Cr),
        (t[373] = Nr),
        (t[374] = Pr),
        (t[375] = Fr))
      : (Fr = t[375]),
    Fr
  );
}
function ha(e) {
  return { ...e, tools: { ...e.tools, hasManualSelection: !0 } };
}
function ga(e) {
  return { ...e, tokens: { ...e.tokens, hasManualSelection: !0 } };
}
function _a(e) {
  return e.attribution != null;
}
function va(e) {
  return { ...e, tools: { ...e.tools, hasResolved: !0 } };
}
function ya(e) {
  let { total: t } = e;
  return t > 0;
}
function ba(e) {
  return { ...e, tokens: { ...e.tokens, hasResolved: !0 } };
}
function xa(e) {
  return { ...e, usage: { ...e.usage, hasManualSelection: !0 } };
}
function Sa(e) {
  return { ...e, usage: { ...e.usage, hasResolved: !0 } };
}
function Ca(e) {
  let { total: t } = e;
  return t > 0;
}
function wa(e) {
  let { total: t } = e;
  return t > 0;
}
function Ta(e) {
  let t = (0, Da.c)(14),
    {
      isPolling: n,
      actions: r,
      breakdown: i,
      data: a,
      isPersonalUsage: o,
      preservePopulatedCardLayout: s,
      consumerAnalytics: c,
      scope: l,
      status: u,
    } = e,
    d = c !== void 0 && c,
    f = a?.total ?? 0,
    p = l === `workspace` && (a?.total ?? 0) > 0,
    m;
  t[0] !== n || t[1] !== f || t[2] !== p
    ? ((m = { isPolling: n, credits: f, enabled: p }),
      (t[0] = n),
      (t[1] = f),
      (t[2] = p),
      (t[3] = m))
    : (m = t[3]);
  let { data: h } = cn(m),
    g =
      l !== `workspace` || h?.estimated_usage_usd_micros == null
        ? null
        : h.estimated_usage_usd_micros / 1e6,
    _;
  return (
    t[4] !== r ||
    t[5] !== i ||
    t[6] !== d ||
    t[7] !== a ||
    t[8] !== o ||
    t[9] !== s ||
    t[10] !== l ||
    t[11] !== u ||
    t[12] !== g
      ? ((_ = (0, $.jsx)(Er, {
          analyticsChart: `usage_history`,
          consumerAnalytics: d,
          actions: r,
          breakdown: i,
          data: a,
          estimatedSpendUsd: g,
          isPersonalUsage: o,
          preservePopulatedCardLayout: s,
          scope: l,
          status: u,
        })),
        (t[4] = r),
        (t[5] = i),
        (t[6] = d),
        (t[7] = a),
        (t[8] = o),
        (t[9] = s),
        (t[10] = l),
        (t[11] = u),
        (t[12] = g),
        (t[13] = _))
      : (_ = t[13]),
    _
  );
}
function Ea(e) {
  let t = (0, Da.c)(3),
    { consumerAnalytics: n, scope: r } = e;
  if (n !== void 0 && n) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(P, {
            id: `settings.usage.billing.credits.consumer.history.title`,
            defaultMessage: `Credits history`,
            description: `Credit history section heading for Consumer analytics`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r === `workspace`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(P, {
            id: `settings.usage.billing.credits.workspace.history.title`,
            defaultMessage: `Credits usage history`,
            description: `Title for the credit usage history chart in enterprise workspace usage settings`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let i;
  return (
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(P, {
          id: `settings.usage.billing.credits.history.title`,
          defaultMessage: `Credit usage history`,
          description: `Title for the credit usage history chart in usage settings`,
        })),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var Da, Oa, $;
function ka() {
  return (ka = e(() => {
    ((Da = Ue()),
      o(),
      U(),
      (Oa = Ee()),
      L(),
      B(),
      et(),
      ne(),
      ut(),
      at(),
      sn(),
      ct(),
      p(),
      x(),
      er(),
      Rt(),
      dr(),
      Ht(),
      pn(),
      Ir(),
      Ur(),
      ii(),
      ki(),
      ra(),
      fa(),
      Mn(),
      In(),
      ($ = ke()));
  }))();
}
export { ka as n, pa as t };
//# sourceMappingURL=billing-analytics-5aae9385f43f.js.map
