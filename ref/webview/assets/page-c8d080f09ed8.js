const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-token-auth.browser-9f4ab1381ceb.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./pending-image-download-b81938819ff9.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./workspace-access.browser-7d86cabb0fda.js",
      "./workspace-f4d3d9a660a8.js",
      "./logout-engine-7248d00ed7c0.js",
      "./datadog-rum.browser-cfc6ec0948ab.js",
      "./esm-3e2ce6e31ba0.js",
      "./datadogProfiler-28213fd72e35.js",
      "./replayStats-8eb2b3f5a1de.js",
      "./session-e9f705bab8a2.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  B5t as r,
  Bvt as i,
  Cr as a,
  Din as o,
  FE as s,
  FG as c,
  GJt as l,
  Gvt as u,
  HMt as d,
  IE as f,
  Jo as p,
  KJt as m,
  LE as h,
  ME as g,
  NE as _,
  Nin as v,
  Oin as y,
  PE as b,
  PG as x,
  Q3 as S,
  QJt as C,
  QMt as w,
  QT as T,
  Qun as E,
  RE as D,
  Rin as ee,
  S0t as te,
  UMt as O,
  UPt as k,
  VMt as A,
  WMt as j,
  XT as M,
  Y5t as N,
  YPt as ne,
  YS as P,
  ZJt as F,
  ZRt as I,
  _7t as L,
  _Yt as re,
  _jt as R,
  bE as z,
  cC as B,
  cdn as V,
  cfn as H,
  d7t as ie,
  dYt as U,
  dkt as ae,
  eln as W,
  f7t as G,
  gYt as oe,
  gjt as se,
  gtt as ce,
  i6 as K,
  i7t as q,
  jjt as le,
  kjt as ue,
  ldn as de,
  m7t as fe,
  mkt as pe,
  n7t as me,
  nOt as he,
  ntt as ge,
  oC as _e,
  pC as J,
  qMt as ve,
  qS as Y,
  qo as ye,
  rOt as be,
  sYt as xe,
  sfn as Se,
  t7t as Ce,
  tNt as we,
  uYt as Te,
  vYt as Ee,
  vjt as De,
  vtt as Oe,
  wr as ke,
  xE as Ae,
  xjt as je,
} from "./app-shared-122c56612a72.js";
import {
  $Ct as Me,
  B0t as Ne,
  Dtt as Pe,
  GPt as Fe,
  IWt as Ie,
  OCt as Le,
  Ott as Re,
  SPt as ze,
  SWt as Be,
  W4t as Ve,
  YLn as He,
  aGt as Ue,
  eyn as We,
  jX as Ge,
  kX as Ke,
  nRn as qe,
  nZt as Je,
  p8t as Ye,
  q0t as Xe,
  q4t as Ze,
  swt as Qe,
  tZt as $e,
  tyn as et,
  xPt as tt,
  xWt as nt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Xs as rt,
  Zs as it,
  eo as at,
  io as ot,
} from "./app-primary-1a9a7a89414a.js";
import {
  d as st,
  i as ct,
  r as lt,
} from "./chatgpt_subscription-3c17a9c54ef1.js";
import { a as ut, i as dt, o as ft, r as pt } from "./queries-8d4ea6590a83.js";
import {
  C as mt,
  S as ht,
  _ as gt,
  a as _t,
  b as vt,
  d as yt,
  f as bt,
  g as xt,
  h as St,
  i as Ct,
  l as wt,
  m as Tt,
  n as Et,
  o as Dt,
  p as Ot,
  r as kt,
  s as At,
  t as jt,
  u as Mt,
  v as Nt,
  x as Pt,
  y as Ft,
} from "./telemetry-5dfac150ac3f.js";
import { i as It, r as Lt } from "./shell-c29543a27c93.js";
import {
  c as Rt,
  d as zt,
  n as Bt,
  p as Vt,
  r as Ht,
  s as Ut,
} from "./promo-funnel-context-6478ac82d3fa.js";
import { i as Wt, s as Gt } from "./session-3d8f3afe963f.js";
import {
  n as Kt,
  t as qt,
} from "./workspace-auto-generated-name-1491a624d4c1.js";
function Jt() {
  let e = (0, Yt.c)(14),
    t = me(),
    n;
  e[0] === t.search
    ? (n = e[1])
    : ((n = new URLSearchParams(t.search)),
      n.set(`account_switch`, `true`),
      n.set(`account_switch_login`, `add_account`),
      (e[0] = t.search),
      (e[1] = n));
  let r = `?${n}`,
    i;
  e[2] !== t.hash || e[3] !== t.pathname || e[4] !== r
    ? ((i = { pathname: t.pathname, search: r, hash: t.hash }),
      (e[2] = t.hash),
      (e[3] = t.pathname),
      (e[4] = r),
      (e[5] = i))
    : (i = e[5]);
  let a = Ce(i),
    o;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Xt.jsx)(`h1`, {
        className: `text-xl font-semibold`,
        children: (0, Xt.jsx)(v, {
          id: `checkout.userMismatch.title`,
          defaultMessage: `This purchase is linked to another account`,
          description: `Heading on checkout recovery after the server confirms that the signed-in user is not the purchaser; explains the mismatch without identifying the other account`,
        }),
      })),
      (e[6] = o))
    : (o = e[6]);
  let s;
  e[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Xt.jsx)(`p`, {
        className: `text-secondary`,
        children: (0, Xt.jsx)(v, {
          id: `checkout.userMismatch.body`,
          defaultMessage: `Switch to the ChatGPT account that started checkout to use this subscription`,
          description: `Instruction on the checkout account-mismatch screen directing the customer to sign in to the account that made the purchase; no account identity is disclosed`,
        }),
      })),
      (e[7] = s))
    : (s = e[7]);
  let c = `/auth/login?next=${encodeURIComponent(a)}`,
    l;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Xt.jsx)(v, {
        id: `checkout.userMismatch.switchAccounts`,
        defaultMessage: `Switch accounts`,
        description: `Primary action on the checkout account-mismatch screen that opens login and preserves the checkout return so the purchaser can retry completion`,
      })),
      (e[8] = l))
    : (l = e[8]);
  let u;
  e[9] === c
    ? (u = e[10])
    : ((u = (0, Xt.jsx)(_, { color: `primary`, href: c, children: l })),
      (e[9] = c),
      (e[10] = u));
  let d;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Xt.jsx)(_, {
        color: `secondary`,
        to: `/`,
        children: (0, Xt.jsx)(v, {
          id: `checkout.userMismatch.return`,
          defaultMessage: `Return to ChatGPT`,
          description: `Secondary action on the checkout account-mismatch screen that leaves recovery and continues with the currently signed-in account`,
        }),
      })),
      (e[11] = d))
    : (d = e[11]);
  let f;
  return (
    e[12] === u
      ? (f = e[13])
      : ((f = (0, Xt.jsx)(Lt, {
          returnPath: `/`,
          children: (0, Xt.jsxs)(Y, { children: [o, s, u, d] }),
        })),
        (e[12] = u),
        (e[13] = f)),
    f
  );
}
var Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    ((Yt = Se()), y(), N(), b(), P(), It(), (Xt = W()));
  }))();
}
function Qt(e, t) {
  return Ut({
    checkoutSessionId: e,
    processorEntity: t,
    checkoutPlanType: `team`,
    resultType: `success`,
  });
}
function $t() {
  return ($t = e(() => {
    Rt();
  }))();
}
function en(e, t) {
  return (e === `prolite` && (t.includeProlite || t.preserveProlite)) ||
    (e === `usage_based` && t.includeUsageBased)
    ? e
    : `default`;
}
function tn({
  defaultInviteSeatTypeOverride: e,
  workspaceDefaultSeatType: t,
  isUsageBasedSeatEnabled: n,
  isPremiumSeatEnabled: r = !1,
  availablePaidSeatCounts: i,
}) {
  let a =
    !n && !r && i == null
      ? ln
      : en(e ?? t, {
          includeUsageBased: n,
          includeProlite: r,
          preserveProlite: i != null,
        });
  if (i == null) return a;
  let o = a === `prolite` ? `prolite` : `default`,
    s = o === "default" ? `prolite` : `default`;
  return i[o] > 0 || i[s] <= 0 ? o : s;
}
function nn({ rows: e, defaultInviteSeatType: t, availablePaidSeatCounts: n }) {
  if (n == null) return [...e];
  let r = t === `prolite` ? `prolite` : `default`,
    i = [r, r === "default" ? `prolite` : `default`],
    a = { default: 0, prolite: 0 };
  return e.map((e) => {
    let t =
        e.seatType === "default" || e.seatType === `prolite`
          ? e.seatType
          : null,
      r = t != null && a[t] < n[t] ? t : i.find((e) => a[e] < n[e]);
    return r == null
      ? e
      : ((a[r] += 1), e.seatType === r ? e : { ...e, seatType: r });
  });
}
function rn({ rows: e, currentSeatType: t, availablePaidSeatCounts: n }) {
  if (n == null) return [];
  let r = e.reduce(
    (e, t) => (
      (t.seatType === "default" || t.seatType === `prolite`) &&
        (e[t.seatType] += 1),
      e
    ),
    { default: 0, prolite: 0 },
  );
  return [`default`, `prolite`].filter((e) => r[e] - +(e === t) >= n[e]);
}
function an(e, t, n, r) {
  let i = [],
    a = new Set();
  for (let o of e.split(/\r?\n/)) {
    let [e = ``, s = ``, c = ``] = o.split(`,`).map((e) =>
      e
        .trim()
        .replace(/^(["'])(.*)\1$/, `$2`)
        .trim(),
    );
    if (!zt.test(e) || a.has(e)) continue;
    a.add(e);
    let l = s.toLowerCase().replace(/[- ]/g, `_`),
      u = c.toLowerCase().replace(/[- ]/g, `_`),
      d = r;
    (u === `codex` || u === `usage_based`
      ? (d = `usage_based`)
      : u === `premium` || u === `prolite`
        ? (d = `prolite`)
        : [`chatgpt`, `default`, `standard`].includes(u) && (d = `default`),
      i.push({
        id: crypto.randomUUID(),
        email: e,
        role: t.find((e) => e === l) ?? n,
        seatType: d,
      }));
  }
  return i;
}
function on(e, t) {
  if (t == null) return e;
  let n = new Set();
  return e
    .filter((e) => {
      let t = e.email.trim().toLowerCase();
      return !n.has(t) && (n.add(t), !0);
    })
    .slice(0, t);
}
function sn(e) {
  let t = e?.redemption;
  if (
    e?.coupon !== `team-1-month-free` ||
    !t?.redeemed ||
    !t.redeemed_by_workspace
  )
    return !1;
  let n = t.workspace_redeemed_at ?? t.redeemed_at,
    r = NaN;
  return (
    t.expires_at
      ? (r = new Date(t.expires_at).getTime())
      : n &&
        (r = new Date(n).getTime() + (t.promotion_length_days ?? 30) * 864e5),
    Date.now() < r
  );
}
function cn(e, t, n, r) {
  if (t == null || t.seats_entitled > 10) return !1;
  let i = new Set(n.map((e) => e.trim().toLowerCase())),
    a = new Set(
      e
        .map((e) => e.email.trim().toLowerCase())
        .filter((e) => e.length > 0 && !i.has(e)),
    );
  return Math.max(0, t.seats_in_use) + r + a.size > 10;
}
var ln;
function un() {
  return (un = e(() => {
    (Vt(), (ln = `default`));
  }))();
}
function dn(e) {
  let t = (0, fn.c)(28),
    { workspaceId: n, seatType: r } = e,
    i = ee(),
    a = ve(),
    o;
  t[0] === n ? (o = t[1]) : ((o = Le(n)), (t[0] = n), (t[1] = o));
  let { data: s } = U(o),
    c;
  s?.billing_period === `yearly`
    ? (c = `year`)
    : s?.billing_period === `monthly` && (c = `month`);
  let l;
  t[2] === a
    ? (l = t[3])
    : ((l = (e) => A(a, `3768341700`).get(e, !1)), (t[2] = a), (t[3] = l));
  let u;
  t[4] !== s || t[5] !== l || t[6] !== n
    ? ((u = ft(n, s, l)), (t[4] = s), (t[5] = l), (t[6] = n), (t[7] = u))
    : (u = t[7]);
  let d;
  t[8] !== c || t[9] !== s
    ? ((d = c != null && pt(s) != null), (t[8] = c), (t[9] = s), (t[10] = d))
    : (d = t[10]);
  let f;
  t[11] !== u || t[12] !== d
    ? ((f = { ...u, enabled: d, staleTime: 0 }),
      (t[11] = u),
      (t[12] = d),
      (t[13] = f))
    : (f = t[13]);
  let { data: p } = U(f),
    m = `business`;
  r === `premium`
    ? (m = `business_prolite`)
    : s?.non_profit_org_discount_applied === !0 && (m = `business_non_profit`);
  let h;
  t[14] !== c || t[15] !== p || t[16] !== m || t[17] !== s
    ? ((h =
        c != null && p != null && ut(s, p)
          ? p.currency_config[m]?.[c]?.amount
          : void 0),
      (t[14] = c),
      (t[15] = p),
      (t[16] = m),
      (t[17] = s),
      (t[18] = h))
    : (h = t[18]);
  let g = h,
    _ = s?.billing_currency;
  if (g == null || _ == null) {
    let e;
    return (
      t[19] === r
        ? (e = t[20])
        : ((e =
            r === `premium`
              ? (0, pn.jsx)(v, {
                  id: `WorkspaceMembers.seatTypePremiumUsageDescription`,
                  defaultMessage: `5x more usage than Standard`,
                  description: `Supporting text under Premium in the Business workspace invite flow and default-seat selector while its price is unavailable. Workspace admins use it to compare Premium with the lower-priced Standard seat. The multiplier means five times the usage allowance. Keep this menu description concise; no placeholders or markup.`,
                })
              : null),
          (t[19] = r),
          (t[20] = e)),
      e
    );
  }
  let y;
  t[21] !== _ || t[22] !== i || t[23] !== g
    ? ((y = i.formatNumber(g, {
        style: `currency`,
        currency: _,
        currencyDisplay: `narrowSymbol`,
        minimumFractionDigits: 0,
      })),
      (t[21] = _),
      (t[22] = i),
      (t[23] = g),
      (t[24] = y))
    : (y = t[24]);
  let b = y,
    x;
  return (
    t[25] !== b || t[26] !== r
      ? ((x =
          r === `premium`
            ? (0, pn.jsx)(v, {
                id: `WorkspaceMembers.seatTypePremiumPriceDescription`,
                defaultMessage: `{price}/month, 5x more usage than Standard`,
                description: `Supporting text under Premium in the Business workspace invite flow and default-seat selector. Workspace admins use it to compare paid seats. {price} is the localized per-seat monthly-equivalent price in the workspace billing currency, such as $100 on annual billing or $125 on monthly billing. The multiplier means five times the Standard seat usage allowance. Keep this menu description concise; it may wrap and supports no markup.`,
                values: { price: b },
              })
            : (0, pn.jsx)(v, {
                id: `WorkspaceMembers.seatTypeStandardPriceDescription`,
                defaultMessage: `{price}/month`,
                description: `Supporting text under Standard in the Business workspace invite flow and default-seat selector. Workspace admins use it to compare paid seats. {price} is the localized per-seat monthly-equivalent price in the workspace billing currency, such as $20 on annual billing or $25 on monthly billing. Keep this menu description concise; no markup.`,
                values: { price: b },
              })),
        (t[25] = b),
        (t[26] = r),
        (t[27] = x))
      : (x = t[27]),
    x
  );
}
var fn, pn;
function mn() {
  return (mn = e(() => {
    ((fn = Se()), Te(), y(), d(), dt(), (pn = W()));
  }))();
}
var hn, gn, _n, vn, yn;
function bn() {
  return (bn = e(() => {
    ((hn = `_checkbox_kkegw_2`),
      (gn = `_checkboxMark_kkegw_30`),
      (_n = `_inviteControls_kkegw_52`),
      (vn = `_secondaryButton_kkegw_60`),
      (yn = {
        checkbox: hn,
        checkboxMark: gn,
        inviteControls: _n,
        secondaryButton: vn,
      }));
  }))();
}
function xn(e) {
  let t = (0, Ln.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, X.jsx)(Sn, { ...e }, e.workspaceId)), (t[0] = e), (t[1] = n)),
    n
  );
}
function Sn(e) {
  let t = (0, Ln.c)(80),
    n = fe(l),
    r = ve(),
    a;
  t[0] !== e.workspace || t[1] !== n || t[2] !== r
    ? ((a = () => Tt(n, r, e.workspace)),
      (t[0] = e.workspace),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a))
    : (a = t[3]);
  let [o] = (0, Rn.useState)(a),
    c = (0, Rn.useRef)(!1),
    u,
    d;
  (t[4] === o
    ? ((u = t[5]), (d = t[6]))
    : ((u = () => {
        c.current = !0;
        let e = (e) => {
          e.persisted || o.exit();
        };
        return (
          window.addEventListener(`pagehide`, e),
          () => {
            ((c.current = !1),
              window.removeEventListener(`pagehide`, e),
              queueMicrotask(() => {
                c.current || o.exit();
              }));
          }
        );
      }),
      (d = [o]),
      (t[4] = o),
      (t[5] = u),
      (t[6] = d)),
    (0, Rn.useEffect)(u, d));
  let f = e.workspaceId,
    p;
  t[7] === f
    ? (p = t[8])
    : ((p = { "ChatGPT-Account-ID": f, [te]: f }), (t[7] = f), (t[8] = p));
  let m = p,
    h;
  t[9] === f
    ? (h = t[10])
    : ((h = [`workspace-settings`, f]), (t[9] = f), (t[10] = h));
  let g;
  t[11] !== m || t[12] !== f
    ? ((g = (e) => {
        let { signal: t } = e;
        return i.safeGet(`/accounts/{account_id}/settings`, {
          additionalHeaders: m,
          signal: t,
          parameters: { path: { account_id: f } },
        });
      }),
      (t[11] = m),
      (t[12] = f),
      (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] !== h || t[15] !== g
    ? ((_ = { queryKey: h, staleTime: 0, queryFn: g }),
      (t[14] = h),
      (t[15] = g),
      (t[16] = _))
    : (_ = t[16]);
  let { data: y, isLoading: b } = U(_),
    x;
  t[17] === f
    ? (x = t[18])
    : ((x = [`business-onboarding-invite`, f, `identity`]),
      (t[17] = f),
      (t[18] = x));
  let S;
  t[19] !== m || t[20] !== f
    ? ((S = (e) => {
        let { signal: t } = e;
        return i.safeGet(`/accounts/{account_id}/identity`, {
          additionalHeaders: m,
          signal: t,
          parameters: { path: { account_id: f } },
        });
      }),
      (t[19] = m),
      (t[20] = f),
      (t[21] = S))
    : (S = t[21]);
  let C;
  t[22] !== x || t[23] !== S
    ? ((C = { queryKey: x, staleTime: 0, queryFn: S }),
      (t[22] = x),
      (t[23] = S),
      (t[24] = C))
    : (C = t[24]);
  let { data: w } = U(C),
    T;
  t[25] === f
    ? (T = t[26])
    : ((T = [`business-onboarding-invite`, f, `promo`]),
      (t[25] = f),
      (t[26] = T));
  let E;
  t[27] !== m || t[28] !== f
    ? ((E = (e) => {
        let { signal: t } = e;
        return i.safeGet(`/promo_campaign/check_coupon`, {
          additionalHeaders: m,
          signal: t,
          parameters: {
            query: { coupon: `team-1-month-free`, workspace_id: f },
          },
        });
      }),
      (t[27] = m),
      (t[28] = f),
      (t[29] = E))
    : (E = t[29]);
  let D;
  t[30] !== T || t[31] !== E
    ? ((D = { queryKey: T, staleTime: 0, queryFn: E }),
      (t[30] = T),
      (t[31] = E),
      (t[32] = D))
    : (D = t[32]);
  let { data: ee } = U(D),
    O;
  t[33] === f ? (O = t[34]) : ((O = Le(f)), (t[33] = f), (t[34] = O));
  let { data: k } = U(O),
    A;
  t[35] === f
    ? (A = t[36])
    : ((A = [`business-onboarding-invite`, f, `invites`]),
      (t[35] = f),
      (t[36] = A));
  let j;
  t[37] !== m || t[38] !== f
    ? ((j = (e) => {
        let { signal: t } = e;
        return i.safeGet(`/accounts/{account_id}/invites`, {
          additionalHeaders: m,
          signal: t,
          parameters: {
            path: { account_id: f },
            query: { offset: 0, limit: 25, query: `` },
          },
        });
      }),
      (t[37] = m),
      (t[38] = f),
      (t[39] = j))
    : (j = t[39]);
  let M;
  t[40] !== A || t[41] !== j
    ? ((M = { queryKey: A, staleTime: 0, queryFn: j }),
      (t[40] = A),
      (t[41] = j),
      (t[42] = M))
    : (M = t[42]);
  let { data: N } = U(M),
    ne;
  t[43] === ee ? (ne = t[44]) : ((ne = sn(ee)), (t[43] = ee), (t[44] = ne));
  let P = ne,
    F;
  t[45] === f
    ? (F = t[46])
    : ((F = [`business-onboarding-invite`, f, `users`]),
      (t[45] = f),
      (t[46] = F));
  let I;
  t[47] !== m || t[48] !== f
    ? ((I = (e) => {
        let { signal: t } = e;
        return i.safeGet(`/accounts/{account_id}/users`, {
          additionalHeaders: m,
          signal: t,
          parameters: {
            path: { account_id: f },
            query: { offset: 0, limit: 100, query: `` },
          },
        });
      }),
      (t[47] = m),
      (t[48] = f),
      (t[49] = I))
    : (I = t[49]);
  let L;
  t[50] !== P || t[51] !== F || t[52] !== I
    ? ((L = { queryKey: F, enabled: P, staleTime: 0, queryFn: I }),
      (t[50] = P),
      (t[51] = F),
      (t[52] = I),
      (t[53] = L))
    : (L = t[53]);
  let { data: re } = U(L),
    R,
    z;
  (t[54] !== e.workspace || t[55] !== b || t[56] !== k || t[57] !== o
    ? ((R = () => {
        b || o.updateContext(e.workspace, k);
      }),
      (z = [o, e.workspace, k, b]),
      (t[54] = e.workspace),
      (t[55] = b),
      (t[56] = k),
      (t[57] = o),
      (t[58] = R),
      (t[59] = z))
    : ((R = t[58]), (z = t[59])),
    (0, Rn.useEffect)(R, z));
  let B;
  t[60] !== e || t[61] !== o
    ? ((B = () => {
        (o.cancel(), e.onCancel());
      }),
      (t[60] = e),
      (t[61] = o),
      (t[62] = B))
    : (B = t[62]);
  let V = B;
  if (b) {
    let e;
    t[63] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(`div`, {
          className: `flex min-h-48 items-center justify-center`,
          children: (0, X.jsx)(s, { className: `size-6 text-tertiary` }),
        })),
        (t[63] = e))
      : (e = t[63]);
    let n;
    t[64] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, X.jsx)(v, { ...Z.skip })), (t[64] = n))
      : (n = t[64]);
    let r;
    return (
      t[65] === V
        ? (r = t[66])
        : ((r = (0, X.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [
              e,
              (0, X.jsx)(`div`, {
                className: `mt-8 flex w-full flex-col gap-2`,
                children: (0, X.jsx)(Nt, {
                  secondary: !0,
                  onClick: V,
                  children: n,
                }),
              }),
            ],
          })),
          (t[65] = V),
          (t[66] = r)),
      r
    );
  }
  let H;
  t[67] !== P ||
  t[68] !== w ||
  t[69] !== N ||
  t[70] !== y ||
  t[71] !== k ||
  t[72] !== re
    ? ((H = {
        settings: y,
        identity: w,
        subscription: k,
        invites: N,
        users: re,
        hasTrial: P,
      }),
      (t[67] = P),
      (t[68] = w),
      (t[69] = N),
      (t[70] = y),
      (t[71] = k),
      (t[72] = re),
      (t[73] = H))
    : (H = t[73]);
  let ie;
  return (
    t[74] !== V || t[75] !== e || t[76] !== H || t[77] !== o || t[78] !== f
      ? ((ie = (0, X.jsx)(Cn, {
          ...e,
          onCancel: V,
          telemetry: o,
          workspaceId: f,
          data: H,
        })),
        (t[74] = V),
        (t[75] = e),
        (t[76] = H),
        (t[77] = o),
        (t[78] = f),
        (t[79] = ie))
      : (ie = t[79]),
    ie
  );
}
function Cn(e) {
  let t = (0, Ln.c)(152),
    {
      workspace: n,
      workspaceId: r,
      maxInvites: o,
      availablePaidSeatCounts: s,
      onCancel: u,
      onSuccess: d,
      data: f,
      telemetry: m,
    } = e,
    y = fe(l),
    b = ee(),
    x = re(),
    { email: S } = c(),
    [C] = ie(),
    w;
  t[0] === C ? (w = t[1]) : ((w = je(Ie, C)), (t[0] = C), (t[1] = w));
  let T = w,
    E = O(`3528236309`),
    D = j(`4176229075`),
    k = n.account.account_user_role === `account-owner`,
    A = k || n.account.account_user_role === `account-admin`,
    N = n.account.plan_type === `free_workspace`,
    P;
  t[2] !== S || t[3] !== N
    ? ((P =
        N && S != null && zt.test(S.trim())
          ? S.trim().split(`@`)[1]?.toLowerCase()
          : void 0),
      (t[2] = S),
      (t[3] = N),
      (t[4] = P))
    : (P = t[4]);
  let F = P,
    I = !N && k,
    L = N && k ? `owner` : `member`,
    R = n.account.is_usage_based_seat_enabled === !0,
    z = R && s == null,
    V =
      !!n.entitlement.has_active_subscription &&
      !!n.account.subscription_seat_pools_enabled &&
      D,
    H = k && (R || V),
    U = f.settings?.default_seat_type,
    W;
  t[5] !== s || t[6] !== V || t[7] !== U || t[8] !== R
    ? ((W = tn({
        workspaceDefaultSeatType: U,
        isUsageBasedSeatEnabled: R,
        isPremiumSeatEnabled: V,
        availablePaidSeatCounts: s,
      })),
      (t[5] = s),
      (t[6] = V),
      (t[7] = U),
      (t[8] = R),
      (t[9] = W))
    : (W = t[9]);
  let G = W,
    oe;
  t[10] !== E || t[11] !== k
    ? ((oe = k
        ? [
            `member`,
            ...(E.get(`can_see_analytics_viewer_role`, !1)
              ? [`analytics_viewer`]
              : []),
            `admin`,
            `owner`,
          ]
        : [`member`]),
      (t[10] = E),
      (t[11] = k),
      (t[12] = oe))
    : (oe = t[12]);
  let se = oe,
    ce;
  t[13] !== L || t[14] !== G || t[15] !== o
    ? ((ce = () =>
        o === 0
          ? []
          : [{ id: crypto.randomUUID(), email: ``, role: L, seatType: G }]),
      (t[13] = L),
      (t[14] = G),
      (t[15] = o),
      (t[16] = ce))
    : (ce = t[16]);
  let [q, le] = (0, Rn.useState)(ce),
    [de, pe] = (0, Rn.useState)(!1),
    [me, he] = (0, Rn.useState)(``),
    [J, ve] = (0, Rn.useState)(!1),
    [Y, ye] = (0, Rn.useState)(null),
    [be, xe] = (0, Rn.useState)(!1),
    Se = (0, Rn.useRef)(null),
    Ce = (0, Rn.useRef)(!0),
    we = (0, Rn.useRef)(!1),
    Te,
    Ee;
  (t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = () => (
        (Ce.current = !0),
        () => {
          Ce.current = !1;
        }
      )),
      (Ee = []),
      (t[17] = Te),
      (t[18] = Ee))
    : ((Te = t[17]), (Ee = t[18])),
    (0, Rn.useEffect)(Te, Ee));
  let De, Oe, ke, Ae, Me, Ne, Pe, Fe, Re, ze, Be, Ve;
  if (
    t[19] !== s ||
    t[20] !== T ||
    t[21] !== J ||
    t[22] !== A ||
    t[23] !== me ||
    t[24] !== de ||
    t[25] !== f.hasTrial ||
    t[26] !== f.identity?.allow_external_domain_invites ||
    t[27] !== f.identity?.domains ||
    t[28] !== f.invites?.items ||
    t[29] !== f.subscription ||
    t[30] !== f.users?.items ||
    t[31] !== L ||
    t[32] !== G ||
    t[33] !== Y ||
    t[34] !== V ||
    t[35] !== z ||
    t[36] !== b ||
    t[37] !== F ||
    t[38] !== k ||
    t[39] !== o ||
    t[40] !== d ||
    t[41] !== be ||
    t[42] !== x ||
    t[43] !== se ||
    t[44] !== q ||
    t[45] !== y ||
    t[46] !== I ||
    t[47] !== H ||
    t[48] !== m ||
    t[49] !== n.account.name ||
    t[50] !== r
  ) {
    Oe = q.filter(Nn);
    let e = f.identity?.domains.filter(Mn);
    ke =
      f.identity?.allow_external_domain_invites === !1 &&
      e != null &&
      e.length > 0
        ? Oe.filter(
            (t) =>
              !e.some((e) =>
                t.email
                  .trim()
                  .toLowerCase()
                  .endsWith(`@${e.hostname.toLowerCase()}`),
              ),
          ).map(jn)
        : [];
    let c;
    if (
      t[63] !== f.hasTrial ||
      t[64] !== f.invites?.items ||
      t[65] !== f.subscription ||
      t[66] !== f.users?.items ||
      t[67] !== q
    ) {
      let e = f.invites?.items.flatMap(An) ?? [],
        n = f.users?.items.flatMap(kn) ?? [];
      ((c = f.hasTrial && cn(q, f.subscription, [...e, ...n], e.length)),
        (t[63] = f.hasTrial),
        (t[64] = f.invites?.items),
        (t[65] = f.subscription),
        (t[66] = f.users?.items),
        (t[67] = q),
        (t[68] = c));
    } else c = t[68];
    De = c;
    let l;
    t[69] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = {
          member: Z.member,
          admin: Z.admin,
          owner: Z.owner,
          analytics_viewer: Z.analyticsViewer,
        }),
        (t[69] = l))
      : (l = t[69]);
    let u = l,
      S = [
        `default`,
        ...(V || q.some(On) ? [`prolite`] : []),
        ...(z ? [`usage_based`] : []),
      ],
      C = V ? Z.standard : Z.chatgpt,
      w;
    t[70] === C
      ? (w = t[71])
      : ((w = { default: C, prolite: Z.premium, usage_based: Z.codex }),
        (t[70] = C),
        (t[71] = w));
    let E = w,
      D;
    t[72] !== s || t[73] !== G || t[74] !== b || t[75] !== o || t[76] !== y
      ? ((D = function (e) {
          let t = on(e, o);
          return (
            o != null &&
              new Set(e.map(Dn)).size > o &&
              y
                .get(ne)
                .warning(b.formatMessage(Z.inviteLimit, { maxInvites: o })),
            le(
              nn({
                rows: t,
                defaultInviteSeatType: G,
                availablePaidSeatCounts: s,
              }),
            ),
            t
          );
        }),
        (t[72] = s),
        (t[73] = G),
        (t[74] = b),
        (t[75] = o),
        (t[76] = y),
        (t[77] = D))
      : (D = t[77]);
    let ee = D,
      O;
    t[78] !== de || t[79] !== L || t[80] !== G || t[81] !== o || t[82] !== m
      ? ((O = function (e) {
          (le((t) => {
            let n = t.filter((t) => t.id !== e);
            return !de && n.length === 0 && o !== 0
              ? [{ id: crypto.randomUUID(), email: ``, role: L, seatType: G }]
              : n;
          }),
            m.legacy(`Account Pay: Collaborator Email Removed`));
        }),
        (t[78] = de),
        (t[79] = L),
        (t[80] = G),
        (t[81] = o),
        (t[82] = m),
        (t[83] = O))
      : (O = t[83]);
    let j = O,
      N;
    t[84] !== L ||
    t[85] !== G ||
    t[86] !== o ||
    t[87] !== ee ||
    t[88] !== q ||
    t[89] !== m
      ? ((N = function (e, t) {
          let n = t !== void 0 && t,
            r = e
              .split(/[\s,]+/)
              .map(En)
              .filter(Tn),
            i = (e) => (o == null ? e : e.trim().toLowerCase()),
            a = new Set(q.map((e) => i(e.email))),
            s = r
              .filter((e) => {
                let t = i(e);
                return !a.has(t) && (a.add(t), !0);
              })
              .map((e) => ({
                id: crypto.randomUUID(),
                email: e,
                role: L,
                seatType: G,
              }));
          (ee([...q, ...s]),
            he(``),
            n &&
              m.legacy(`Account Pay: Collaborator Emails Added`, {
                numEmailsAdded: r.length,
                uploadType: `Manual`,
              }));
        }),
        (t[84] = L),
        (t[85] = G),
        (t[86] = o),
        (t[87] = ee),
        (t[88] = q),
        (t[89] = m),
        (t[90] = N))
      : (N = t[90]);
    let P = N,
      re;
    t[91] !== L ||
    t[92] !== G ||
    t[93] !== b ||
    t[94] !== ee ||
    t[95] !== se ||
    t[96] !== y ||
    t[97] !== m
      ? ((re = async function (e) {
          if (e.size > 26214400) {
            y.get(ne).danger(
              b.formatMessage(Z.fileTooLarge, { maxSize: `25MB` }),
              { errorAnalytics: { toastId: `csv_upload_too_large` } },
            );
            return;
          }
          if (e.type !== `text/csv`) {
            y.get(ne).danger(b.formatMessage(Z.fileType), {
              errorAnalytics: { toastId: `csv_upload` },
            });
            return;
          }
          try {
            let t = an(await e.text(), se, L, G);
            if (!Ce.current) return;
            let n = ee(t);
            (pe(!0),
              m.legacy(`Account Pay: Collaborator Emails Added`, {
                numEmailsAdded: n.length,
                uploadType: `Bulk`,
              }));
          } catch {
            Ce.current && ye(b.formatMessage(Z.fileReadError));
          }
        }),
        (t[91] = L),
        (t[92] = G),
        (t[93] = b),
        (t[94] = ee),
        (t[95] = se),
        (t[96] = y),
        (t[97] = m),
        (t[98] = re))
      : (re = t[98]);
    let R = re;
    Ae = async function () {
      if (
        !Ce.current ||
        y.get(ae).authenticatedAccountId !== r ||
        we.current ||
        J ||
        Oe.length === 0 ||
        ke.length > 0 ||
        De
      )
        return;
      ((we.current = !0), ve(!0), ye(null), xe(!1));
      let e = Oe.slice(0, o ?? void 0).map((e) => ({
          ...e,
          email: e.email.trim(),
          role: I ? e.role : L,
          seatType:
            H || s != null
              ? en(e.seatType, {
                  includeUsageBased: z,
                  includeProlite: V,
                  preserveProlite: s != null,
                })
              : G,
        })),
        t = m.start(e);
      m.legacy(`Account Pay: Add Collaborators Modal Clicked`, {
        buttonType: `Send`,
      });
      let a = new Map();
      for (let t of e) {
        let e = zn[t.role],
          n = `${e}:${t.seatType}`,
          r = a.get(n);
        r
          ? r.emails.push(t.email)
          : a.set(n, { emails: [t.email], role: e, seatType: t.seatType });
      }
      let c = crypto.randomUUID(),
        l = 0,
        u = 0,
        f = !1,
        p = !1,
        h = [];
      await (async () => {
        let e = await Promise.allSettled(
          [...a.values()].flatMap((e) => {
            let n = [],
              a = Math.max(5, Math.round(e.emails.length / 10));
            for (let t = 0; t < e.emails.length; t += a)
              n.push(e.emails.slice(t, t + a));
            return n.map((n) =>
              i.safePost(`/accounts/{account_id}/invites`, {
                isExpectedError: In,
                additionalHeaders: { "ChatGPT-Account-ID": r, [te]: r },
                parameters: { path: { account_id: r } },
                requestBody: {
                  email_addresses: n,
                  role: e.role,
                  seat_type: e.seatType,
                  flow_id: t.flowId,
                  submission_id: c,
                  resend_emails: !0,
                },
              }),
            );
          }),
        );
        for (let t of e) {
          if (t.status === `rejected`) {
            ((f = !0), t.reason instanceof ue && In(t.reason) && (p = !0));
            continue;
          }
          ((l += t.value.account_invites?.length ?? 0),
            (u += t.value.already_member_emails?.length ?? 0));
          for (let e of t.value.errored_emails ?? [])
            h.push(`${e.email_address}: ${e.error}`);
        }
        if ((t.finish(l, !f, u, f && !p ? void 0 : p), Ce.current)) {
          if (
            (l > 0 &&
              (y.get(ne).success(
                b.formatMessage(Z.success, {
                  numRows: l,
                  userStr: l === 1 ? `user` : `users`,
                  workspaceName: n.account.name ?? ``,
                }),
              ),
              setTimeout(() => {
                (x.invalidateQueries({
                  queryKey: [`business-onboarding-invite`, r],
                }),
                  x.invalidateQueries({ queryKey: Le(r).queryKey }));
              }, 1e3)),
            u > 0 &&
              y.get(ne).info(
                b.formatMessage(
                  {
                    id: `codex.business-onboarding.invite.toast.already_member`,
                    defaultMessage: `{count, plural, one {Already a member — no invitation sent} other {# people are already members — no invitations sent}}`,
                    description: `Informational toast after an administrator submits manual or CSV workspace invitations. Count is the number of active members whose role and seat already match; they were skipped without an email. Other people in the batch may still have been invited.`,
                  },
                  { count: u },
                ),
              ),
            h.length > 0 &&
              y
                .get(ne)
                .danger(
                  b.formatMessage(Z.failure, { emailsStr: h.join(`, `) }),
                  { errorAnalytics: { toastId: `admin_invite` } },
                ),
            f)
          ) {
            p ? xe(!0) : ye(b.formatMessage(Z.sendError));
            return;
          }
          d();
        }
      })().finally(() => {
        ((we.current = !1), Ce.current && ve(!1));
      });
    };
    let ie = `w-[calc(100%-3rem)]`;
    I && H ? (ie = `w-[56%]`) : (I || H) && (ie = `w-[68%]`);
    let U;
    t[99] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((U = (0, X.jsx)(v, { ...Z.uploadTooltip })), (t[99] = U))
      : (U = t[99]);
    let W;
    t[100] === m
      ? (W = t[101])
      : ((W = () => {
          (m.legacy(`Account Pay: Add Collaborators Upload Clicked`),
            Se.current?.click());
        }),
        (t[100] = m),
        (t[101] = W));
    let oe;
    t[102] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((oe = (0, X.jsx)(h, { asset: a })), (t[102] = oe))
      : (oe = t[102]);
    let ce = de ? Z.reupload : Z.upload,
      fe;
    t[103] === ce
      ? (fe = t[104])
      : ((fe = (0, X.jsx)(v, { ...ce })), (t[103] = ce), (t[104] = fe));
    let Te;
    t[105] !== J || t[106] !== W || t[107] !== fe
      ? ((Te = (0, X.jsx)(M, {
          tooltipContent: U,
          side: `top`,
          tooltipMaxWidth: `280px`,
          delayDuration: 200,
          children: (0, X.jsxs)(`button`, {
            type: `button`,
            className: yn.secondaryButton,
            disabled: J,
            onClick: W,
            children: [oe, fe],
          }),
        })),
        (t[105] = J),
        (t[106] = W),
        (t[107] = fe),
        (t[108] = Te))
      : (Te = t[108]);
    let Ee = Te;
    ((Be = `${yn.inviteControls} flex flex-col gap-2`),
      (Ve = `relative left-1/2 flex w-[calc(100vw-2rem)] max-w-[720px] -translate-x-1/2 flex-col gap-4`),
      t[109] === R
        ? (Me = t[110])
        : ((Me = (0, X.jsx)(`input`, {
            ref: Se,
            type: `file`,
            accept: `.csv,text/csv`,
            className: `hidden`,
            onChange: (e) => {
              let t = e.target.files?.[0];
              ((e.target.value = ``), t && R(t));
            },
          })),
          (t[109] = R),
          (t[110] = Me)),
      t[111] === Y
        ? (Ne = t[112])
        : ((Ne = Y && (0, X.jsx)($e, { type: `error`, content: Y })),
          (t[111] = Y),
          (t[112] = Ne)),
      t[113] !== T || t[114] !== k || t[115] !== be
        ? ((Pe =
            be &&
            (0, X.jsx)($e, {
              type: `error`,
              content: k
                ? (0, X.jsx)(v, {
                    id: `codex.businessOnboarding.invitePaymentRequired.owner`,
                    defaultMessage: `Invitations couldn't be sent because your workspace has an unpaid subscription. Update your payment details, then try sending the invitations again.`,
                    description: `Invite failure shown to a workspace owner who can manage billing. Resolving payment does not automatically resend invitations.`,
                  })
                : (0, X.jsx)(v, {
                    id: `codex.businessOnboarding.invitePaymentRequired.member`,
                    defaultMessage: `Invitations couldn't be sent because your workspace has an unpaid subscription. Ask a workspace owner to update the payment details, then try again.`,
                    description: `Invite failure shown to an inviter without billing access, including admins who are not owners. A workspace owner must resolve payment before invitations can be retried.`,
                  }),
              customCtas: k
                ? (0, X.jsx)(_, {
                    href: T,
                    target: `_blank`,
                    rel: `noopener noreferrer`,
                    onClick: (e) =>
                      et({
                        event: e,
                        href: T,
                        disposition: `new-tab`,
                        initiator: `open_in_browser_bridge`,
                      }),
                    children: (0, X.jsx)(v, {
                      id: `codex.businessOnboarding.invitePaymentRequired.updatePayment`,
                      defaultMessage: `Update payment`,
                      description: `Opens workspace billing separately so the owner can resolve payment without losing the invite form.`,
                    }),
                  })
                : void 0,
            })),
          (t[113] = T),
          (t[114] = k),
          (t[115] = be),
          (t[116] = Pe))
        : (Pe = t[116]),
      (Fe =
        ke.length > 0 &&
        (0, X.jsx)($e, {
          type: `error`,
          content: (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(v, { ...Z.externalDescription }),
              (0, X.jsx)(`p`, {
                className: `break-words select-text`,
                children: ke.join(`, `),
              }),
              (0, X.jsx)(v, { ...Z.externalResolution }),
            ],
          }),
        })),
      t[117] !== T || t[118] !== A || t[119] !== De
        ? ((Re =
            De &&
            (0, X.jsx)($e, {
              type: `warning`,
              title: (0, X.jsx)(v, { ...Z.trialTitle }),
              content: (0, X.jsx)(v, {
                ...(A ? Z.trialLimit : Z.trialAskAdmin),
              }),
              customCtas: A
                ? (0, X.jsx)(`a`, {
                    href: T,
                    className: `inline-flex h-9 shrink-0 cursor-interaction items-center justify-center rounded-full bg-primary-solid px-4 text-sm font-semibold text-primary-solid hover:opacity-90`,
                    onClick: (e) =>
                      et({
                        event: e,
                        href: T,
                        disposition: `current-tab`,
                        openTarget: `external-browser`,
                        initiator: `open_in_browser_bridge`,
                      }),
                    children: (0, X.jsx)(v, { ...Z.upgrade }),
                  })
                : void 0,
            })),
          (t[117] = T),
          (t[118] = A),
          (t[119] = De),
          (t[120] = Re))
        : (Re = t[120]),
      (ze = de
        ? (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(`div`, {
                className: `flex justify-end`,
                children: Ee,
              }),
              (0, X.jsxs)(`div`, {
                className: `flex h-48 min-h-48 flex-wrap content-start items-start overflow-auto rounded-lg border border-default bg-surface p-2 text-sm focus-within:border-ring`,
                children: [
                  q.map((e) =>
                    (0, X.jsx)(
                      Fn,
                      { email: e.email, disabled: J, onRemove: () => j(e.id) },
                      e.id,
                    ),
                  ),
                  (0, X.jsx)(`input`, {
                    "aria-label": b.formatMessage(Z.addEmails),
                    "aria-invalid": q.some(wn) || void 0,
                    className: `h-8 min-w-20 flex-1 border-0 bg-transparent px-2 text-sm text-secondary outline-none placeholder:text-tertiary focus:ring-0`,
                    name: `add-member-emails`,
                    placeholder:
                      q.length === 0
                        ? b.formatMessage(Z.csvPlaceholder)
                        : void 0,
                    value: me,
                    disabled: J,
                    onChange: (e) => he(e.target.value),
                    onBlur: () => {
                      me.trim() && P(me);
                    },
                    onKeyDown: (e) => {
                      if (!e.nativeEvent.isComposing) {
                        if (me.length === 0 && e.key === `Backspace`) {
                          let e = q.at(-1);
                          e != null && j(e.id);
                          return;
                        }
                        me.length > 0 &&
                          [`Enter`, `,`, ` `].includes(e.key) &&
                          (e.preventDefault(), P(me, !0));
                      }
                    },
                  }),
                ],
              }),
            ],
          })
        : (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(`div`, {
                className: `overflow-x-auto`,
                children: (0, X.jsxs)(`table`, {
                  className: `w-full table-fixed border-separate border-spacing-0 text-start text-base`,
                  children: [
                    (0, X.jsxs)(`colgroup`, {
                      children: [
                        (0, X.jsx)(`col`, { className: ie }),
                        I &&
                          (0, X.jsx)(`col`, {
                            className: H ? `w-[20%]` : `w-[28%]`,
                          }),
                        H &&
                          (0, X.jsx)(`col`, {
                            className: I ? `w-[20%]` : `w-[28%]`,
                          }),
                        (0, X.jsx)(`col`, { className: `w-12` }),
                      ],
                    }),
                    (0, X.jsx)(`thead`, {
                      children: (0, X.jsxs)(`tr`, {
                        children: [
                          (0, X.jsx)(`th`, {
                            className: `border-b-[0.5px] border-(--business-control-border) py-2 pe-4 text-start font-semibold`,
                            children: (0, X.jsx)(v, { ...Z.email }),
                          }),
                          I &&
                            (0, X.jsx)(`th`, {
                              className: `border-b-[0.5px] border-(--business-control-border) py-2 ps-3 pe-4 text-start font-semibold`,
                              children: (0, X.jsx)(v, { ...Z.role }),
                            }),
                          H &&
                            (0, X.jsx)(`th`, {
                              className: `border-b-[0.5px] border-(--business-control-border) py-2 ps-3 pe-4 text-start font-semibold`,
                              children: (0, X.jsx)(v, { ...Z.seatType }),
                            }),
                          (0, X.jsx)(`th`, {
                            className: `w-12 border-b-[0.5px] border-(--business-control-border)`,
                            "aria-label": b.formatMessage(Z.remove),
                          }),
                        ],
                      }),
                    }),
                    (0, X.jsx)(`tbody`, {
                      children: q.map((e, t) =>
                        (0, X.jsxs)(
                          `tr`,
                          {
                            className: `h-14`,
                            children: [
                              (0, X.jsx)(`td`, {
                                className: `border-b-[0.5px] border-(--business-control-border) py-2 pe-4 align-middle [tr:last-child_&]:border-b-0`,
                                children: (0, X.jsx)(Pn, {
                                  email: e.email,
                                  duplicate: q
                                    .slice(0, t)
                                    .some(
                                      (t) =>
                                        t.email.trim().toLowerCase() ===
                                        e.email.trim().toLowerCase(),
                                    ),
                                  disabled: J,
                                  inviteDomain: F,
                                  onDomainMismatch: () => m.domainMismatch(),
                                  onChange: (t) =>
                                    le((n) =>
                                      n.map((n) =>
                                        n.id === e.id ? { ...n, email: t } : n,
                                      ),
                                    ),
                                }),
                              }),
                              I &&
                                (0, X.jsx)(`td`, {
                                  className: `border-b-[0.5px] border-(--business-control-border) pe-4 align-middle [tr:last-child_&]:border-b-0`,
                                  children: (0, X.jsx)(_e, {
                                    surface: `chatgpt`,
                                    triggerButton: (0, X.jsxs)(g, {
                                      className: `w-32 justify-between`,
                                      color: `ghostActive`,
                                      disabled: J,
                                      size: `dialogGhost`,
                                      children: [
                                        (0, X.jsx)(v, { ...u[e.role] }),
                                        (0, X.jsx)(K, {}),
                                      ],
                                    }),
                                    children: (0, X.jsx)(B.RadioGroup, {
                                      value: e.role,
                                      onValueChange: (t) => {
                                        let n = se.find((e) => e === t);
                                        n &&
                                          le((t) =>
                                            t.map((t) =>
                                              t.id === e.id
                                                ? { ...t, role: n }
                                                : t,
                                            ),
                                          );
                                      },
                                      children: se.map((e) =>
                                        (0, X.jsx)(
                                          B.RadioItem,
                                          {
                                            value: e,
                                            variant: `chatgpt`,
                                            children: (0, X.jsx)(v, {
                                              ...u[e],
                                            }),
                                          },
                                          e,
                                        ),
                                      ),
                                    }),
                                  }),
                                }),
                              H &&
                                (0, X.jsx)(`td`, {
                                  className: `border-b-[0.5px] border-(--business-control-border) pe-4 align-middle [tr:last-child_&]:border-b-0`,
                                  children: (0, X.jsx)(_e, {
                                    surface: `chatgpt`,
                                    triggerButton: (0, X.jsxs)(g, {
                                      className: `w-36 justify-between`,
                                      color: `ghostActive`,
                                      disabled: J,
                                      size: `dialogGhost`,
                                      children: [
                                        (0, X.jsx)(v, { ...E[e.seatType] }),
                                        (0, X.jsx)(K, {}),
                                      ],
                                    }),
                                    children: (0, X.jsx)(B.RadioGroup, {
                                      value: e.seatType,
                                      onValueChange: (t) => {
                                        (t === "default" ||
                                          t === `usage_based` ||
                                          t === `prolite`) &&
                                          le((n) =>
                                            n.map((n) =>
                                              n.id === e.id
                                                ? { ...n, seatType: t }
                                                : n,
                                            ),
                                          );
                                      },
                                      children: S.map((t) => {
                                        let n = null;
                                        return (
                                          V && t !== `usage_based`
                                            ? (n = (0, X.jsx)(dn, {
                                                workspaceId: r,
                                                seatType:
                                                  t === `prolite`
                                                    ? `premium`
                                                    : `standard`,
                                              }))
                                            : t === `usage_based`
                                              ? (n = (0, X.jsx)(v, {
                                                  id: `WorkspaceMembers.seatTypeCodexSubtitle`,
                                                  defaultMessage: `No fixed costs, pay as you go pricing`,
                                                  description: `Subtitle shown under the Codex seat type option in workspace seat type dropdowns`,
                                                }))
                                              : t === "default" &&
                                                (n = (0, X.jsx)(v, {
                                                  id: `WorkspaceMembers.seatTypeChatgptSubtitle`,
                                                  defaultMessage: `ChatGPT, ChatGPT Work, and Codex, fixed price per seat`,
                                                  description: `Subtitle shown under the ChatGPT seat type option in workspace seat type dropdowns for Business workspaces. It tells admins that this fixed-price seat includes access to ChatGPT, ChatGPT Work, and Codex. 'ChatGPT Work' is a product name and must remain in English and unchanged. Short, single-line option subtitle.`,
                                                })),
                                          (0, X.jsx)(
                                            B.RadioItem,
                                            {
                                              value: t,
                                              variant: `chatgpt`,
                                              SubText: n,
                                              disabled:
                                                (t === `prolite` && !V) ||
                                                rn({
                                                  rows: q,
                                                  currentSeatType: e.seatType,
                                                  availablePaidSeatCounts: s,
                                                }).includes(t),
                                              children: (0, X.jsx)(v, {
                                                ...E[t],
                                              }),
                                            },
                                            t,
                                          )
                                        );
                                      }),
                                    }),
                                  }),
                                }),
                              (0, X.jsx)(`td`, {
                                className: `border-b-[0.5px] border-(--business-control-border) text-end align-middle [tr:last-child_&]:border-b-0`,
                                children: (0, X.jsx)(g, {
                                  size: `iconCircle`,
                                  color: `ghost`,
                                  disabled: J,
                                  "aria-label": b.formatMessage(Z.remove),
                                  onClick: () => j(e.id),
                                  children: (0, X.jsx)(ge, {}),
                                }),
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                  ],
                }),
              }),
              (0, X.jsxs)(`div`, {
                className: `mb-4 flex justify-between`,
                children: [
                  o == null || q.length < o
                    ? (0, X.jsxs)(`button`, {
                        type: `button`,
                        className: yn.secondaryButton,
                        disabled: J,
                        onClick: () =>
                          le((e) =>
                            nn({
                              rows: [
                                ...e,
                                {
                                  id: crypto.randomUUID(),
                                  email: ``,
                                  role: L,
                                  seatType: G,
                                },
                              ],
                              defaultInviteSeatType: G,
                              availablePaidSeatCounts: s,
                            }),
                          ),
                        children: [
                          (0, X.jsx)(h, { asset: p }),
                          (0, X.jsx)(v, { ...Z.addMore }),
                        ],
                      })
                    : (0, X.jsx)(`span`, {}),
                  Ee,
                ],
              }),
            ],
          })),
      (t[19] = s),
      (t[20] = T),
      (t[21] = J),
      (t[22] = A),
      (t[23] = me),
      (t[24] = de),
      (t[25] = f.hasTrial),
      (t[26] = f.identity?.allow_external_domain_invites),
      (t[27] = f.identity?.domains),
      (t[28] = f.invites?.items),
      (t[29] = f.subscription),
      (t[30] = f.users?.items),
      (t[31] = L),
      (t[32] = G),
      (t[33] = Y),
      (t[34] = V),
      (t[35] = z),
      (t[36] = b),
      (t[37] = F),
      (t[38] = k),
      (t[39] = o),
      (t[40] = d),
      (t[41] = be),
      (t[42] = x),
      (t[43] = se),
      (t[44] = q),
      (t[45] = y),
      (t[46] = I),
      (t[47] = H),
      (t[48] = m),
      (t[49] = n.account.name),
      (t[50] = r),
      (t[51] = De),
      (t[52] = Oe),
      (t[53] = ke),
      (t[54] = Ae),
      (t[55] = Me),
      (t[56] = Ne),
      (t[57] = Pe),
      (t[58] = Fe),
      (t[59] = Re),
      (t[60] = ze),
      (t[61] = Be),
      (t[62] = Ve));
  } else
    ((De = t[51]),
      (Oe = t[52]),
      (ke = t[53]),
      (Ae = t[54]),
      (Me = t[55]),
      (Ne = t[56]),
      (Pe = t[57]),
      (Fe = t[58]),
      (Re = t[59]),
      (ze = t[60]),
      (Be = t[61]),
      (Ve = t[62]));
  let He;
  t[121] !== Me ||
  t[122] !== Ne ||
  t[123] !== Pe ||
  t[124] !== Fe ||
  t[125] !== Re ||
  t[126] !== ze ||
  t[127] !== Ve
    ? ((He = (0, X.jsxs)(`div`, {
        className: Ve,
        children: [Me, Ne, Pe, Fe, Re, ze],
      })),
      (t[121] = Me),
      (t[122] = Ne),
      (t[123] = Pe),
      (t[124] = Fe),
      (t[125] = Re),
      (t[126] = ze),
      (t[127] = Ve),
      (t[128] = He))
    : (He = t[128]);
  let Ue = J || Oe.length === 0 || ke.length > 0 || De,
    We;
  t[129] === Ae
    ? (We = t[130])
    : ((We = () => void Ae()), (t[129] = Ae), (t[130] = We));
  let Ge = J ? Z.sending : Z.send,
    Ke;
  t[131] === Ge
    ? (Ke = t[132])
    : ((Ke = (0, X.jsx)(v, { ...Ge })), (t[131] = Ge), (t[132] = Ke));
  let qe;
  t[133] !== J || t[134] !== Ue || t[135] !== We || t[136] !== Ke
    ? ((qe = (0, X.jsx)(Nt, {
        busy: J,
        disabled: Ue,
        onClick: We,
        children: Ke,
      })),
      (t[133] = J),
      (t[134] = Ue),
      (t[135] = We),
      (t[136] = Ke),
      (t[137] = qe))
    : (qe = t[137]);
  let Je;
  t[138] !== u || t[139] !== m
    ? ((Je = () => {
        (m.legacy(`Account Pay: Add Collaborators Modal Clicked`, {
          buttonType: `Skip`,
        }),
          u());
      }),
      (t[138] = u),
      (t[139] = m),
      (t[140] = Je))
    : (Je = t[140]);
  let Ye;
  t[141] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ye = (0, X.jsx)(v, { ...Z.skip })), (t[141] = Ye))
    : (Ye = t[141]);
  let Xe;
  t[142] !== J || t[143] !== Je
    ? ((Xe = (0, X.jsx)(Nt, {
        secondary: !0,
        disabled: J,
        onClick: Je,
        children: Ye,
      })),
      (t[142] = J),
      (t[143] = Je),
      (t[144] = Xe))
    : (Xe = t[144]);
  let Ze;
  t[145] !== qe || t[146] !== Xe
    ? ((Ze = (0, X.jsxs)(`div`, {
        className: `mt-8 flex w-full flex-col gap-2`,
        children: [qe, Xe],
      })),
      (t[145] = qe),
      (t[146] = Xe),
      (t[147] = Ze))
    : (Ze = t[147]);
  let Qe;
  return (
    t[148] !== Be || t[149] !== He || t[150] !== Ze
      ? ((Qe = (0, X.jsxs)(`div`, { className: Be, children: [He, Ze] })),
        (t[148] = Be),
        (t[149] = He),
        (t[150] = Ze),
        (t[151] = Qe))
      : (Qe = t[151]),
    Qe
  );
}
function wn(e) {
  return !zt.test(e.email);
}
function Tn(e) {
  return e.length > 0;
}
function En(e) {
  return e.trim();
}
function Dn(e) {
  return e.email.trim().toLowerCase();
}
function On(e) {
  return e.seatType === `prolite`;
}
function kn(e) {
  return e.email ? [e.email] : [];
}
function An(e) {
  return e.email_address ? [e.email_address] : [];
}
function jn(e) {
  return e.email;
}
function Mn(e) {
  return e.status === `verified`;
}
function Nn(e) {
  return e.email.trim().length > 0;
}
function Pn(e) {
  let t = (0, Ln.c)(29),
    {
      email: n,
      duplicate: r,
      disabled: i,
      inviteDomain: a,
      onDomainMismatch: o,
      onChange: s,
    } = e,
    c = ee(),
    [l, u] = (0, Rn.useState)(!1),
    d;
  t[0] === n
    ? (d = t[1])
    : ((d = n.trim().length > 0 && !zt.test(n.trim())), (t[0] = n), (t[1] = d));
  let f = d,
    p;
  t[2] !== n || t[3] !== f || t[4] !== a
    ? ((p =
        n.trim().length > 0 &&
        !f &&
        a != null &&
        n.trim().split(`@`)[1]?.toLowerCase() !== a),
      (t[2] = n),
      (t[3] = f),
      (t[4] = a),
      (t[5] = p))
    : (p = t[5]);
  let m = p,
    h = null;
  l && f
    ? (h = Z.invalidEmail)
    : l && m
      ? (h = Z.mismatchedDomain)
      : !f && !m && r && n.trim().length > 0 && (h = Z.duplicateEmail);
  let g;
  t[6] === c
    ? (g = t[7])
    : ((g = c.formatMessage(Z.email)), (t[6] = c), (t[7] = g));
  let _ = h != null,
    y;
  t[8] === c
    ? (y = t[9])
    : ((y = c.formatMessage(Z.placeholder)), (t[8] = c), (t[9] = y));
  let b;
  t[10] === s
    ? (b = t[11])
    : ((b = (e) => s(e.target.value)), (t[10] = s), (t[11] = b));
  let x;
  t[12] !== m || t[13] !== o
    ? ((x = () => {
        (u(!0), m && o());
      }),
      (t[12] = m),
      (t[13] = o),
      (t[14] = x))
    : (x = t[14]);
  let S;
  t[15] !== i ||
  t[16] !== n ||
  t[17] !== g ||
  t[18] !== _ ||
  t[19] !== y ||
  t[20] !== b ||
  t[21] !== x
    ? ((S = (0, X.jsx)(`div`, {
        className: `ms-px w-[90%] rounded-sm border border-(--business-control-border) px-4 py-2 shadow-none focus-within:border-(--checkout-text-primary) focus-within:ring-1 focus-within:ring-(--checkout-text-secondary)`,
        children: (0, X.jsx)(`input`, {
          className: `block w-full border-0 bg-transparent p-0 text-default shadow-none outline-hidden placeholder:text-tertiary focus:ring-0 sm:text-sm`,
          type: `email`,
          "aria-label": g,
          "aria-invalid": _,
          placeholder: y,
          value: n,
          disabled: i,
          onChange: b,
          onBlur: x,
        }),
      })),
      (t[15] = i),
      (t[16] = n),
      (t[17] = g),
      (t[18] = _),
      (t[19] = y),
      (t[20] = b),
      (t[21] = x),
      (t[22] = S))
    : (S = t[22]);
  let C;
  t[23] !== h || t[24] !== a
    ? ((C =
        h &&
        (0, X.jsx)(`div`, {
          className: `text-xs text-danger`,
          children: (0, X.jsx)(v, { ...h, values: { domain: a ?? `` } }),
        })),
      (t[23] = h),
      (t[24] = a),
      (t[25] = C))
    : (C = t[25]);
  let w;
  return (
    t[26] !== S || t[27] !== C
      ? ((w = (0, X.jsxs)(`div`, {
          className: `flex flex-col gap-1`,
          children: [S, C],
        })),
        (t[26] = S),
        (t[27] = C),
        (t[28] = w))
      : (w = t[28]),
    w
  );
}
function Fn(e) {
  let t = (0, Ln.c)(20),
    { email: n, disabled: r, onRemove: i } = e,
    a = ee(),
    o;
  t[0] === n ? (o = t[1]) : ((o = zt.test(n)), (t[0] = n), (t[1] = o));
  let s = o,
    c;
  t[2] !== n || t[3] !== s
    ? ((c = s
        ? null
        : (0, X.jsx)(v, { ...Z.invalidCsvEmail, values: { email: n } })),
      (t[2] = n),
      (t[3] = s),
      (t[4] = c))
    : (c = t[4]);
  let l;
  t[5] !== n || t[6] !== a
    ? ((l = a.formatMessage(Z.removeMember, { member: n })),
      (t[5] = n),
      (t[6] = a),
      (t[7] = l))
    : (l = t[7]);
  let u = `m-1 inline-flex cursor-interaction items-center gap-1 rounded-md border border-transparent px-1.5 py-1 text-sm select-none disabled:cursor-default ${s ? `bg-primary-soft text-default hover:border-default` : `bg-danger-surface text-danger`}`,
    d;
  t[8] === n
    ? (d = t[9])
    : ((d = (0, X.jsx)(`span`, { children: n })), (t[8] = n), (t[9] = d));
  let f;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(ce, {})), (t[10] = f))
    : (f = t[10]);
  let p;
  t[11] !== r || t[12] !== i || t[13] !== l || t[14] !== u || t[15] !== d
    ? ((p = (0, X.jsxs)(`button`, {
        type: `button`,
        disabled: r,
        "aria-label": l,
        className: u,
        onClick: i,
        children: [d, f],
      })),
      (t[11] = r),
      (t[12] = i),
      (t[13] = l),
      (t[14] = u),
      (t[15] = d),
      (t[16] = p))
    : (p = t[16]);
  let m;
  return (
    t[17] !== c || t[18] !== p
      ? ((m = (0, X.jsx)(M, { tooltipContent: c, side: `top`, children: p })),
        (t[17] = c),
        (t[18] = p),
        (t[19] = m))
      : (m = t[19]),
    m
  );
}
function In(e) {
  return (
    e.status === 401 &&
    (e.errorCode === `workspace_subscription_delinquent` ||
      (e.errorCode == null &&
        e.diagnosticError?.message === `Team has a delinquent subscription`))
  );
}
var Ln, Rn, X, zn, Z;
function Bn() {
  return (Bn = e(() => {
    ((Ln = Se()),
      De(),
      mt(),
      Vt(),
      ke(),
      ye(),
      Te(),
      oe(),
      G(),
      Ee(),
      (Rn = H()),
      y(),
      N(),
      pe(),
      x(),
      u(),
      Ue(),
      Je(),
      b(),
      J(),
      We(),
      D(),
      Oe(),
      f(),
      k(),
      T(),
      m(),
      d(),
      le(),
      dt(),
      un(),
      St(),
      mn(),
      bn(),
      (X = W()),
      (zn = {
        member: `standard-user`,
        admin: `account-admin`,
        owner: `account-owner`,
        analytics_viewer: `analytics-viewer`,
      }),
      (Z = o({
        uploadTooltip: {
          id: `admin-invite.importCSVTooltip`,
          defaultMessage: `Upload a CSV file. Your file must include an email on each line.`,
          description: `Tooltip for import from CSV button and guidance on CSV format`,
        },
        csvPlaceholder: {
          id: `emailsTextarea.placeholder`,
          defaultMessage: `Type an email and press enter...`,
          description: `Placeholder for input to add emails`,
        },
        invalidCsvEmail: {
          id: `emailsTextarea.tooltipInvalidEmail`,
          defaultMessage: `"{email}" may not be a valid email`,
          description: `Tooltip for invalid email addresses`,
        },
        removeMember: {
          id: `emailsTextarea.removeMember`,
          defaultMessage: `Remove {member}`,
          description: `Remove a member from the list of members to be added`,
        },
        mismatchedDomain: {
          id: `admin-invite.mismatchedDomainWarning`,
          defaultMessage: `Enter an email address with the {domain} domain.`,
          description: `Error helper text under the single-email invite input when a workspace admin blurs the field after typing an address from a different domain than their own. {domain} is the lowercase domain of the current user's email.`,
        },
        trialAskAdmin: {
          id: `admin-invite.freeTrialInviteLimitWarningAskAdmin`,
          defaultMessage: `You can only invite 10 users while on an active free trial. Ask your workspace admin to upgrade for more.`,
          description: `Warning body in the Invite members modal. Shown to non-admin, non-owner workspace members when sending the current batch would exceed the free-trial invite cap.`,
        },
        upgrade: {
          id: `admin-invite.upgradeButton`,
          defaultMessage: `Upgrade`,
          description: `Call to action in the Invite members modal free-trial limit warning that navigates workspace admins and owners to billing.`,
        },
        email: {
          id: `admin-invite.inviteTableHeaderEmail`,
          defaultMessage: `Email`,
          description: `Label for email column of invite table header which shows the email of the user being invited`,
        },
        role: {
          id: `admin-invite.inviteTableHeaderRole`,
          defaultMessage: `Role`,
          description: `Label for role column of invite table header. A user's role indicates their permissions in the workspace.`,
        },
        seatType: {
          id: `WorkspaceMembers.seatType`,
          defaultMessage: `Seat type`,
          description: `Column header for workspace invitation seat types`,
        },
        member: {
          id: `admin-invite.inviteRoleMember`,
          defaultMessage: `Member`,
          description: `Label for role of the newly invited workspace user: workspace member`,
        },
        admin: {
          id: `admin-invite.inviteRoleAdmin`,
          defaultMessage: `Admin`,
          description: `Label for role of the newly invited workspace user: workspace administrator`,
        },
        owner: {
          id: `admin-invite.inviteRoleOwner`,
          defaultMessage: `Owner`,
          description: `Label for role of the newly invited workspace user: workspace owner`,
        },
        analyticsViewer: {
          id: `admin-invite.inviteRoleAnalyticsViewer`,
          defaultMessage: `Analytics viewer`,
          description: `Label for role of the newly invited workspace user: analytics viewer`,
        },
        standard: {
          id: `WorkspaceMembers.seatTypeStandard`,
          defaultMessage: `Standard`,
          description: `Standard Business seat label`,
        },
        premium: {
          id: `WorkspaceMembers.seatTypePremium`,
          defaultMessage: `Premium`,
          description: `Premium Business seat label`,
        },
        chatgpt: {
          id: `WorkspaceMembers.seatTypeChatgpt`,
          defaultMessage: `ChatGPT`,
          description: `Default workspace seat label`,
        },
        codex: {
          id: `WorkspaceMembers.seatTypeCodex`,
          defaultMessage: `Codex`,
          description: `Usage-based workspace seat label`,
        },
        placeholder: {
          id: `admin-invite.emailInputPlaceholder`,
          defaultMessage: `Email`,
          description: `Placeholder for email input`,
        },
        invalidEmail: {
          id: `admin-invite.invalidEmailWarning`,
          defaultMessage: `Please enter a valid email address.`,
          description: `Warning for invalid email`,
        },
        duplicateEmail: {
          id: `admin-invite.duplicateEmailWarning`,
          defaultMessage: `This email is a duplicate.`,
          description: `Warning for duplicate email`,
        },
        addMore: {
          id: `admin-invite.addEmailButton`,
          defaultMessage: `Add more`,
          description: `Button to add another email input`,
        },
        upload: {
          id: `admin-invite.importCSVButton`,
          defaultMessage: `Upload CSV`,
          description: `Name of upload from CSV button which permits uploading a CSV file of emails to invite`,
        },
        reupload: {
          id: `admin-invite.reimportCSVButton`,
          defaultMessage: `Re-upload CSV`,
          description: `Name of re-upload from CSV button which permits re-uploading a CSV file of emails to invite`,
        },
        send: {
          id: `admin-invite.inviteMemberInviteSubmitButton`,
          defaultMessage: `Send invites`,
          description: `The title of the invite member modal submit button`,
        },
        sending: {
          id: `admin-invite.inviteMemberInviteSubmitButtonLoading`,
          defaultMessage: `Sending invites...`,
          description: `Button label while inviting members which indicates that the job to send invites is in progress`,
        },
        skip: {
          id: `UpgradedToTeamSuccess.skipAddMembers`,
          defaultMessage: `Skip this step`,
          description: `Skips adding members during Business setup`,
        },
        addEmails: {
          id: `admin-invite.addEmailsFieldName.0`,
          defaultMessage: `Emails`,
          description: `Name of input for adding emails to workspace`,
        },
        remove: {
          id: `codex.businessOnboarding.removeInvite`,
          defaultMessage: `Remove invitation`,
          description: `Removes a recipient from Business workspace setup`,
        },
        inviteLimit: {
          id: `admin-invite.inviteLimitWarning`,
          defaultMessage: `You can invite up to {maxInvites} people at a time. Extra emails were not added.`,
          description: `Warning shown when pasted or imported invite emails exceed the maximum allowed for the flow.`,
        },
        fileTooLarge: {
          id: `admin-invite.fileTooLargeWarning`,
          defaultMessage: `File is too large. Please upload a CSV file smaller than {maxSize}.`,
          description: `Error when uploading a file that is too large`,
        },
        fileType: {
          id: `admin-invite.fileIncorrectTypeWarning`,
          defaultMessage: `Please upload a CSV file.`,
          description: `Error when uploading a file that is not a CSV`,
        },
        success: {
          id: `admin-invite.inviteSuccessToast`,
          defaultMessage: `Invited {numRows} {userStr} to {workspaceName}`,
          description: `Message on successfully sending out invites`,
        },
        failure: {
          id: `admin-invite.inviteMessageFailure`,
          defaultMessage: `Unable to invite {emailsStr}`,
          description: `Message that shows which emails were unsuccessful at being invited`,
        },
        externalDescription: {
          id: `admin-invite.prohibitedExternalEmailDescription`,
          defaultMessage: `The following emails are not a part of your organization's verified domains:`,
          description: `Description text for error message`,
        },
        externalResolution: {
          id: `admin-invite.prohibitedExternalEmailResolution`,
          defaultMessage: `Either remove these emails, enable "Allow External Domain Invites" from your workspace settings, or verify these email domains.`,
          description: `Description text for error message`,
        },
        trialTitle: {
          id: `admin-invite.freeTrialInviteLimitWarningTitle`,
          defaultMessage: `Trial invite limit reached`,
          description: `Short title for the free-trial invite limit warning in the Invite members modal.`,
        },
        trialLimit: {
          id: `admin-invite.freeTrialInviteLimitWarning`,
          defaultMessage: `You can only invite 10 users while on an active free trial. Upgrade now to invite more.`,
          description: `Warning body in the Invite members modal. Shown to workspace owners and admins when sending the current batch would exceed the free-trial invite cap.`,
        },
        loading: {
          id: `codex.businessOnboarding.loadingInvites`,
          defaultMessage: `Loading invitation settings…`,
          description: `Business setup invitation policy loading state`,
        },
        loadError: {
          id: `codex.businessOnboarding.inviteSettingsError`,
          defaultMessage: `Unable to load invitation settings`,
          description: `Business setup invitation policy request failed`,
        },
        retry: {
          id: `codex.businessOnboarding.retryInvites`,
          defaultMessage: `Retry`,
          description: `Retries loading invitation settings`,
        },
        sendError: {
          id: `codex.businessOnboarding.inviteSendError`,
          defaultMessage: `Some invitations could not be sent. Please try again.`,
          description: `Invitation transport failed and the editable recipients are preserved for retry`,
        },
        fileReadError: {
          id: `codex.businessOnboarding.inviteFileReadError`,
          defaultMessage: `Unable to read this CSV file. Please try again.`,
          description: `The chosen invitation file could not be read`,
        },
      })));
  }))();
}
var Vn;
function Hn() {
  return (Hn = e(() => {
    (y(),
      (Vn = o({
        sophiaDescription: {
          id: `UpgradedToSophiaSuccess.workspaceCreated`,
          defaultMessage: `Your workspace has been created`,
          description: `Confirmation on the Academic Researcher payment success page, telling the workspace creator that checkout completed and their workspace exists.`,
        },
        sophiaCompleteDescription: {
          id: `UpgradedToSophiaSuccess.setupCompleteDescription`,
          defaultMessage: `Continue to ChatGPT to start using your workspace`,
          description: `Description on the final Academic Researcher workspace setup screen, inviting the workspace creator to enter ChatGPT.`,
        },
        standard: {
          id: `UpgradedToTeamSuccess.trial`,
          description: `Message displayed when the payment is successful`,
          defaultMessage: `Payment successful`,
        },
        description: {
          id: `UpgradedToTeamSuccess.description`,
          description: `Message displayed when the payment is successful`,
          defaultMessage: `Your team has been created. You can invite members to join the workspace to start collaborating.`,
        },
        continueToChatgpt: {
          id: `UpgradedToTeamSuccess.continueToChatgpt`,
          description: `Label for the 'Continue' button on the payment success page`,
          defaultMessage: `Continue to ChatGPT`,
        },
        inviteTitle: {
          id: `UpgradedToTeamSuccess.inviteTitle`,
          description: `Title for invite team workspace`,
          defaultMessage: `Invite {seatCount, plural, one {# member} other {# members}} to {workspaceName}`,
        },
        inviteTitleFreeWorkspace: {
          id: `UpgradedToTeamSuccess.inviteTitleFreeWorkspace`,
          description: `Title for the invite step when the workspace is free`,
          defaultMessage: `Add your team`,
        },
        inviteSubtitleFreeWorkspace: {
          id: `UpgradedToTeamSuccess.inviteSubtitleFreeWorkspace`,
          description: `Subtitle explaining domain-based invites for free workspaces in the invite step`,
          defaultMessage: `Invite anyone with an @{domain} email to join this workspace.`,
        },
        completeTitle: {
          id: `UpgradedToTeamSuccess.completeTitle`,
          description: `Title for invite team workspace`,
          defaultMessage: `Workspace setup complete`,
        },
        completeDescription: {
          id: `UpgradedToTeamSuccess.completeDescription`,
          description: `Description for invite team workspace`,
          defaultMessage: `Supercharge your team's productivity with ChatGPT.`,
        },
        skipAddMembers: {
          id: `UpgradedToTeamSuccess.skipAddMembers`,
          description: `Label for the 'Skip' button on the payment success page`,
          defaultMessage: `Skip this step`,
        },
      })));
  }))();
}
function Un(e) {
  let t = e?.filter((e) => e.type === "default" || e.type === `prolite`);
  return t?.some((e) => e.available != null)
    ? {
        default: Math.max(
          0,
          t.find((e) => e.type === "default")?.available ?? 0,
        ),
        prolite: Math.max(
          0,
          t.find((e) => e.type === `prolite`)?.available ?? 0,
        ),
      }
    : null;
}
function Wn({
  isImmediateInvoiceRolloutEnabled: e,
  planType: t,
  isTrialing: n,
  seatCapacity: r,
  seatsEntitled: i,
  seatsInUse: a,
}) {
  if (!e || t !== `team` || n) return null;
  let o = Un(r);
  return o == null
    ? i == null || a == null
      ? 0
      : Math.max(0, i - Math.max(1, a))
    : Math.min(5, o.default + o.prolite);
}
var Gn;
function Kn() {
  return (Kn = e(() => {
    (y(),
      (Gn = o({
        workspaceSetupTitle: {
          id: `workspaceOnboarding.workspaceSetupTitle`,
          defaultMessage: `What's your company or team name?`,
          description: `Title on the workspace naming screen during workspace onboarding. Prompts the user (workspace admin) to enter their company or team name; appears as a short header above the workspace name input.`,
        },
        discoverabilityCheckboxWithDomain: {
          id: `workspaceOnboarding.discoverabilityCheckboxWithDomain`,
          defaultMessage: `Anyone with a <b>{domain}</b> email can ask to join`,
          description: `Checkbox label on the workspace naming screen when the user's email domain is known. Placeholder {domain} is the user's email domain including the @, rendered in bold. Short sentence shown next to a checkbox.`,
        },
        discoverabilityCheckboxGeneric: {
          id: `workspaceOnboarding.discoverabilityCheckboxGeneric`,
          defaultMessage: `Anyone with your company email can ask to join`,
          description: `Checkbox label on the workspace naming screen when the user's email domain is unknown. Short sentence shown next to a checkbox.`,
        },
      })));
  }))();
}
function qn(e) {
  return xe({
    queryKey: [`workspace-settings`, e],
    queryFn: ({ signal: t }) =>
      i.safeGet(`/accounts/{account_id}/settings`, {
        parameters: { path: { account_id: e } },
        signal: t,
      }),
    staleTime: 0,
  });
}
function Jn(e) {
  let t = (0, $n.c)(9),
    { workspaceId: n, onClick: r, children: i } = e,
    { accountId: a, userId: o } = c(),
    s;
  t[0] !== a || t[1] !== o
    ? ((s = { accountId: a, userId: o }), (t[0] = a), (t[1] = o), (t[2] = s))
    : (s = t[2]);
  let { isLoading: l } = L(Ke, s),
    u;
  t[3] === n ? (u = t[4]) : ((u = qn(n)), (t[3] = n), (t[4] = u));
  let { isLoading: d } = U(u),
    f = l || d,
    p;
  return (
    t[5] !== i || t[6] !== r || t[7] !== f
      ? ((p = (0, tr.jsx)(Nt, { busy: f, onClick: r, children: i })),
        (t[5] = i),
        (t[6] = r),
        (t[7] = f),
        (t[8] = p))
      : (p = t[8]),
    p
  );
}
function Yn(e) {
  let t = (0, $n.c)(61),
    { workspace: n, workspaceId: r, source: a, onNext: o } = e,
    s = fe(l),
    u = ee(),
    d = ve(),
    { accountId: f, userId: p } = c(),
    m;
  t[0] !== f || t[1] !== p
    ? ((m = { accountId: f, userId: p }), (t[0] = f), (t[1] = p), (t[2] = m))
    : (m = t[2]);
  let { data: h } = L(Ke, m),
    g;
  t[3] === r ? (g = t[4]) : ((g = qn(r)), (t[3] = r), (t[4] = g));
  let { data: _ } = U(g),
    [y, b] = (0, er.useState)(null),
    x;
  t[5] !== u || t[6] !== h || t[7] !== n || t[8] !== y
    ? ((x =
        y ??
        qt(u, { data: { name: n.account.name }, isPersonalAccount: Zn }, h)),
      (t[5] = u),
      (t[6] = h),
      (t[7] = n),
      (t[8] = y),
      (t[9] = x))
    : (x = t[9]);
  let w = x,
    T = h?.email,
    [E, D] = (0, er.useState)(null),
    te = _?.workspace_discoverable,
    O =
      _ != null &&
      _.support_workspace_discovery !== !1 &&
      typeof te == `boolean`,
    k = E ?? te ?? !0,
    A;
  t[10] === T
    ? (A = t[11])
    : ((A = T?.split(`@`)[1]), (t[10] = T), (t[11] = A));
  let j = A,
    M,
    N;
  (t[12] !== s || t[13] !== a || t[14] !== d || t[15] !== n || t[16] !== r
    ? ((M = () => {
        (Dt(d, `Account Pay: Create Workspace Modal Show`, xt(n)),
          At(s, `viewed`),
          Ct(s, {
            checkpoint: `workspace_naming_viewed`,
            flow: `standard_business`,
            source: a,
            targetWorkspaceId: r,
          }));
      }),
      (N = [s, a, d, r, n]),
      (t[12] = s),
      (t[13] = a),
      (t[14] = d),
      (t[15] = n),
      (t[16] = r),
      (t[17] = M),
      (t[18] = N))
    : ((M = t[17]), (N = t[18])),
    (0, er.useEffect)(M, N));
  let P;
  t[19] !== u ||
  t[20] !== o ||
  t[21] !== s ||
  t[22] !== te ||
  t[23] !== O ||
  t[24] !== a ||
  t[25] !== d ||
  t[26] !== p ||
  t[27] !== n ||
  t[28] !== k ||
  t[29] !== r ||
  t[30] !== w
    ? ((P = {
        mutationFn: async () => {
          let e = Date.now(),
            t = w !== n.account.name,
            c = O && k !== te,
            l = {
              flow: `standard_business`,
              source: a,
              targetWorkspaceId: r,
              workspaceNameChanged: t,
              discoverabilityChanged: c,
            };
          (Dt(d, `Account Pay: Create Workspace Modal Clicked`, xt(n)),
            At(s, `submitted`, t, c),
            Ct(s, { ...l, checkpoint: `workspace_naming_submitted` }));
          try {
            let a = [],
              f = !1;
            (t &&
              (Dt(d, `Account Pay: Create Workspace Modal Renamed`, xt(n)),
              a.push(
                i
                  .safePatch(`/accounts/{account_id}`, {
                    parameters: { path: { account_id: r } },
                    requestBody: {
                      name: w,
                      profile_picture_id: ``,
                      profile_picture_url: ``,
                    },
                  })
                  .catch(() => {
                    ((f = !0),
                      s.get(ne).danger(
                        u.formatMessage({
                          id: `workspaceAppearanceModal.saveError`,
                          defaultMessage: `Failed to save workspace appearance`,
                          description: `Error message when saving workspace appearance fails`,
                        }),
                        {
                          errorAnalytics: {
                            toastId: `workspace_appearance_modal`,
                          },
                        },
                      ));
                  }),
              )),
              c &&
                (Dt(
                  d,
                  `Account Pay: Create Workspace Discoverability Submitted`,
                  { workspaceDiscoverable: k },
                ),
                a.push(
                  i.safePost(
                    `/accounts/{account_id}/settings/workspace_discoverable`,
                    {
                      parameters: { path: { account_id: r } },
                      requestBody: {
                        value: k,
                        public_display_name: null,
                        use_workspace_name_for_discovery: k,
                      },
                    },
                  ),
                )),
              await Promise.all(a),
              At(s, f ? `failed` : `succeeded`, t, c),
              f
                ? _t(s, {
                    ...l,
                    checkpoint: `workspace_naming_failed`,
                    severity: `error`,
                    durationMs: Date.now() - e,
                  })
                : Ct(s, {
                    ...l,
                    checkpoint: `workspace_naming_succeeded`,
                    durationMs: Date.now() - e,
                  }),
              Promise.all([
                s.queryClient.invalidateQueries({
                  queryKey: [`workspace-settings`, r],
                }),
                s.queryClient.invalidateQueries({
                  queryKey: [`usage-settings`, `accounts-check`],
                }),
                s.queryClient.invalidateQueries({
                  queryKey: [`accounts`, `check`],
                }),
              ]));
            let { getBrowserChatGptAuthSnapshot: m } = await Qn();
            m()?.userId === p && m()?.accountId === r && o();
          } catch (n) {
            let r = n;
            throw (
              At(s, `failed`, t, c),
              _t(s, {
                ...l,
                checkpoint: `workspace_naming_failed`,
                severity: `error`,
                durationMs: Date.now() - e,
                errorType: r instanceof Error ? r.name : typeof r,
              }),
              s.get(ne).warning(
                u.formatMessage({
                  id: `workspaceAppearanceModal.saveError`,
                  defaultMessage: `Failed to save workspace appearance`,
                  description: `Error message when saving workspace appearance fails`,
                }),
                { hasCloseButton: !0 },
              ),
              r
            );
          }
        },
      }),
      (t[19] = u),
      (t[20] = o),
      (t[21] = s),
      (t[22] = te),
      (t[23] = O),
      (t[24] = a),
      (t[25] = d),
      (t[26] = p),
      (t[27] = n),
      (t[28] = k),
      (t[29] = r),
      (t[30] = w),
      (t[31] = P))
    : (P = t[31]);
  let { mutate: F, isPending: I } = C(P),
    re;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, tr.jsx)(vt, {
        className: `md:whitespace-nowrap`,
        children: (0, tr.jsx)(v, { ...Gn.workspaceSetupTitle }),
      })),
      (t[32] = re))
    : (re = t[32]);
  let R;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, tr.jsx)(`div`, {
        className: `mb-4 flex-wrap`,
        children: (0, tr.jsx)(`p`, {
          className: `text-sm text-secondary`,
          children: (0, tr.jsx)(v, {
            id: `createWorkspace.workspaceNameDescription`,
            defaultMessage: `This will be your workspace name — the shared home for your team in ChatGPT.`,
            description: `Description under the workspace naming input during Business onboarding`,
          }),
        }),
      })),
      (t[33] = R))
    : (R = t[33]);
  let z;
  t[34] === u
    ? (z = t[35])
    : ((z = u.formatMessage({
        id: `createWorkspace.exampleTeamWorkspaceName`,
        defaultMessage: `Acme Inc`,
        description: `Placeholder example for the Business workspace name`,
      })),
      (t[34] = u),
      (t[35] = z));
  let B;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (e) => b(e.target.value)), (t[36] = B))
    : (B = t[36]);
  let V;
  t[37] !== z || t[38] !== w
    ? ((V = (0, tr.jsx)(`input`, {
        className: `w-full rounded-full border border-(--checkout-border-default) bg-(--checkout-bg-primary) px-5 py-3 text-base text-(--checkout-text-primary) placeholder:text-(--checkout-text-tertiary) focus:border-(--checkout-icon-accent) focus:ring-0`,
        type: `text`,
        name: `workspace-name`,
        maxLength: 64,
        placeholder: z,
        value: w,
        onChange: B,
      })),
      (t[37] = z),
      (t[38] = w),
      (t[39] = V))
    : (V = t[39]);
  let H;
  t[40] !== j || t[41] !== O || t[42] !== d || t[43] !== k
    ? ((H = O
        ? (0, tr.jsxs)(`div`, {
            className: `mt-4 flex justify-center gap-2 text-start`,
            children: [
              (0, tr.jsxs)(`span`, {
                className: `relative mt-1 flex size-4 shrink-0 items-center justify-center`,
                children: [
                  (0, tr.jsx)(`input`, {
                    type: `checkbox`,
                    id: `workspace-discoverability-opt-in`,
                    name: `workspace-discoverability`,
                    className: yn.checkbox,
                    checked: k,
                    onChange: (e) => {
                      let t = e.currentTarget.checked;
                      (D(t),
                        Dt(
                          d,
                          `chatgpt_business_workspace_create_discoverability_checkbox_toggled`,
                          { workspaceDiscoverable: t },
                        ));
                    },
                  }),
                  (0, tr.jsx)(S, { className: yn.checkboxMark }),
                ],
              }),
              (0, tr.jsx)(`label`, {
                htmlFor: `workspace-discoverability-opt-in`,
                className: `text-sm text-(--checkout-text-primary)`,
                children:
                  j == null
                    ? (0, tr.jsx)(v, { ...Gn.discoverabilityCheckboxGeneric })
                    : (0, tr.jsx)(v, {
                        ...Gn.discoverabilityCheckboxWithDomain,
                        values: { domain: `@${j}`, b: Xn },
                      }),
              }),
            ],
          })
        : null),
      (t[40] = j),
      (t[41] = O),
      (t[42] = d),
      (t[43] = k),
      (t[44] = H))
    : (H = t[44]);
  let ie;
  t[45] !== V || t[46] !== H
    ? ((ie = (0, tr.jsxs)(Ft, { children: [R, V, H] })),
      (t[45] = V),
      (t[46] = H),
      (t[47] = ie))
    : (ie = t[47]);
  let ae;
  t[48] !== I || t[49] !== w
    ? ((ae = I || w.trim().length === 0),
      (t[48] = I),
      (t[49] = w),
      (t[50] = ae))
    : (ae = t[50]);
  let W;
  t[51] === F ? (W = t[52]) : ((W = () => F()), (t[51] = F), (t[52] = W));
  let G;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, tr.jsx)(v, {
        id: `common.continue`,
        defaultMessage: `Continue`,
        description: `Continue to the next onboarding step`,
      })),
      (t[53] = G))
    : (G = t[53]);
  let oe;
  t[54] !== I || t[55] !== ae || t[56] !== W
    ? ((oe = (0, tr.jsx)(Nt, {
        busy: I,
        disabled: ae,
        onClick: W,
        children: G,
      })),
      (t[54] = I),
      (t[55] = ae),
      (t[56] = W),
      (t[57] = oe))
    : (oe = t[57]);
  let se;
  return (
    t[58] !== ie || t[59] !== oe
      ? ((se = (0, tr.jsxs)(tr.Fragment, { children: [re, ie, oe] })),
        (t[58] = ie),
        (t[59] = oe),
        (t[60] = se))
      : (se = t[60]),
    se
  );
}
function Xn(e) {
  return (0, tr.jsx)(`strong`, { className: `font-semibold`, children: e });
}
function Zn() {
  return !1;
}
function Qn() {
  return E(
    () => import(`./chatgpt-token-auth.browser-9f4ab1381ceb.js`),
    __vite__mapDeps([0, 1, 2, 3]),
    import.meta.url,
  );
}
var $n, er, tr;
function nr() {
  return (nr = e(() => {
    (($n = Se()),
      mt(),
      Kt(),
      F(),
      Te(),
      G(),
      (er = H()),
      y(),
      x(),
      Ge(),
      u(),
      Oe(),
      k(),
      m(),
      d(),
      St(),
      Kn(),
      kt(),
      bn(),
      (tr = W()),
      n());
  }))();
}
function rr(e, t, n, r, i) {
  let a = `oai/apps/businessPostCheckoutTiming/v1/${t}`;
  try {
    let o = window.sessionStorage.getItem(a),
      s;
    if (o != null) s = JSON.parse(o);
    else {
      let e = performance.getEntriesByType(`navigation`)[0],
        r = e ? new URL(e.name) : null,
        i =
          r?.pathname.endsWith(`/payments/success-team`) === !0 &&
          r.searchParams.get(`stripe_session_id`) === t;
      s = {
        startedAtMs:
          performance.timeOrigin + (i && e ? e.startTime : performance.now()),
        flow: n,
        fromReturnNavigation: i,
      };
    }
    if (
      !Number.isFinite(s?.startedAtMs) ||
      (s.flow !== `durable_business` && s.flow !== `standard_business`) ||
      typeof s.fromReturnNavigation != `boolean` ||
      (s.finishedAtMs != null &&
        (!Number.isFinite(s.finishedAtMs) || s.finishedAtMs < s.startedAtMs))
    )
      throw Error(`Invalid stored post-checkout timing`);
    let c = r === `finish` && s.finishedAtMs == null,
      l = performance.timeOrigin + performance.now();
    if (l < s.startedAtMs)
      throw Error(`Post-checkout timing clock moved backwards`);
    (c && (s.finishedAtMs = l),
      window.sessionStorage.setItem(a, JSON.stringify(s)));
    let u = { checkoutSessionId: t, targetWorkspaceId: i, flow: s.flow };
    (o ??
      Ct(e, {
        ...u,
        checkpoint: s.fromReturnNavigation
          ? `post_checkout_started`
          : `post_checkout_route_mounted`,
        durationMs: Math.round(l - s.startedAtMs),
      }),
      c &&
        s.finishedAtMs != null &&
        Ct(e, {
          ...u,
          checkpoint: s.fromReturnNavigation
            ? `post_checkout_continue_enabled`
            : `post_checkout_route_mount_continue_enabled`,
          durationMs: Math.round(s.finishedAtMs - s.startedAtMs),
        }));
  } catch (r) {
    _t(e, {
      checkoutSessionId: t,
      targetWorkspaceId: i,
      flow: n,
      checkpoint: `post_checkout_timing_unavailable`,
      severity: `warning`,
      errorType: r instanceof Error ? r.name : `unknown`,
    });
  }
}
function ir() {
  return (ir = e(() => {
    kt();
  }))();
}
function ar(e) {
  return e === `caOnboarding`
    ? `complete`
    : e === `landing` || e === `naming` || e === `invite` || e === `complete`
      ? e
      : null;
}
function or(e) {
  let t = (0, _r.c)(126),
    {
      workspace: n,
      workspaceId: r,
      checkoutSessionId: a,
      durable: o,
      startedAt: s,
      isSophia: u,
    } = e,
    d = u !== void 0 && u,
    f = fe(l),
    p = ee(),
    m = ve(),
    h = Ae(),
    { userId: g, accountId: _ } = c(),
    v = Ce(`/`),
    y = me(),
    b = q(),
    [x] = ie(),
    S;
  t[0] === r ? (S = t[1]) : ((S = he(r)), (t[0] = r), (t[1] = S));
  let w;
  t[2] === S
    ? (w = t[3])
    : ((w = { queryKey: S, queryFn: lr, staleTime: 1 / 0 }),
      (t[2] = S),
      (t[3] = w));
  let { data: T } = U(w),
    E = T?.accounts[r] ?? n,
    D = E.entitlement.has_active_subscription === !0,
    O,
    k;
  (t[4] !== _ || t[5] !== D || t[6] !== p || t[7] !== r
    ? ((O = () => {
        if (!D || _ !== r) return;
        let e = new AbortController();
        return (
          gr()
            .then((t) => {
              let { resumePendingCheckoutImageDownload: n } = t;
              return n({ hasPaidSubscription: D, intl: p, signal: e.signal });
            })
            .catch((t) => {
              e.signal.aborted ||
                de.warning(`Failed to load checkout image download recovery`, {
                  safe: {},
                  sensitive: { error: t },
                });
            }),
          () => e.abort()
        );
      }),
      (k = [D, _, r, p]),
      (t[4] = _),
      (t[5] = D),
      (t[6] = p),
      (t[7] = r),
      (t[8] = O),
      (t[9] = k))
    : ((O = t[8]), (k = t[9])),
    (0, vr.useEffect)(O, k));
  let A = d ? xr : br,
    j;
  t[10] !== y.hash || t[11] !== A || t[12] !== x
    ? ((j = ar(y.hash.slice(1)) ?? ar(x.get(A)) ?? `landing`),
      (t[10] = y.hash),
      (t[11] = A),
      (t[12] = x),
      (t[13] = j))
    : (j = t[13]);
  let M = j,
    N = d && M === `invite` ? `complete` : M,
    ne;
  t[14] === x
    ? (ne = t[15])
    : ((ne = se(x) ?? `unknown`), (t[14] = x), (t[15] = ne));
  let P = ne,
    F = o ? `durable_business` : `standard_business`,
    I;
  t[16] === m
    ? (I = t[17])
    : ((I = m.checkGate(`1400990654`)), (t[16] = m), (t[17] = I));
  let L = I,
    re;
  t[18] === a
    ? (re = t[19])
    : ((re = [`business-onboarding-refresh-wait`, a]),
      (t[18] = a),
      (t[19] = re));
  let R;
  t[20] !== a ||
  t[21] !== F ||
  t[22] !== f ||
  t[23] !== P ||
  t[24] !== s ||
  t[25] !== r
    ? ((R = async (e) => {
        let { signal: t } = e;
        return (
          await Ot(15e3, t),
          _t(f, {
            flow: F,
            source: P,
            checkoutSessionId: a,
            targetWorkspaceId: r,
            checkpoint: `account_refresh_wait_timed_out`,
            severity: `warning`,
            durationMs: Date.now() - s,
            timeoutMs: 15e3,
          }),
          !0
        );
      }),
      (t[20] = a),
      (t[21] = F),
      (t[22] = f),
      (t[23] = P),
      (t[24] = s),
      (t[25] = r),
      (t[26] = R))
    : (R = t[26]);
  let z;
  t[27] !== o || t[28] !== x || t[29] !== L
    ? ((z = !o && !L && x.get(`refresh_account`) !== `true`),
      (t[27] = o),
      (t[28] = x),
      (t[29] = L),
      (t[30] = z))
    : (z = t[30]);
  let B;
  t[31] !== R || t[32] !== z || t[33] !== re
    ? ((B = {
        queryKey: re,
        queryFn: R,
        enabled: z,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
      }),
      (t[31] = R),
      (t[32] = z),
      (t[33] = re),
      (t[34] = B))
    : (B = t[34]);
  let { data: V } = U(B),
    H;
  t[35] !== o || t[36] !== V || t[37] !== x || t[38] !== L
    ? ((H = !o && !L && x.get(`refresh_account`) !== `true` && V !== !0),
      (t[35] = o),
      (t[36] = V),
      (t[37] = x),
      (t[38] = L),
      (t[39] = H))
    : (H = t[39]);
  let ae = H,
    W;
  t[40] !== a || t[41] !== F || t[42] !== P || t[43] !== r
    ? ((W = { flow: F, source: P, checkoutSessionId: a, targetWorkspaceId: r }),
      (t[40] = a),
      (t[41] = F),
      (t[42] = P),
      (t[43] = r),
      (t[44] = W))
    : (W = t[44]);
  let G = W,
    oe = (0, vr.useRef)(!1),
    ce = (0, vr.useRef)(!1),
    K = (0, vr.useRef)(!1),
    le = (0, vr.useRef)(null),
    ue,
    pe;
  (t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = () => () => le.current?.abort()),
      (pe = []),
      (t[45] = ue),
      (t[46] = pe))
    : ((ue = t[45]), (pe = t[46])),
    (0, vr.useEffect)(ue, pe));
  let ge, _e;
  (t[47] !== a ||
  t[48] !== F ||
  t[49] !== L ||
  t[50] !== f ||
  t[51] !== P ||
  t[52] !== s ||
  t[53] !== ae ||
  t[54] !== r
    ? ((ge = () => {
        let e = {
          flow: F,
          source: P,
          checkoutSessionId: a,
          targetWorkspaceId: r,
        };
        (oe.current ||
          ((oe.current = !0),
          Ct(f, {
            ...e,
            checkpoint: `onboarding_started`,
            accountResolutionFixEnabled: L,
          })),
          ae &&
            !K.current &&
            ((K.current = !0),
            _t(f, {
              ...e,
              checkpoint: `resolved_workspace_still_loading`,
              severity: `warning`,
              durationMs: Date.now() - s,
              accountResolutionFixEnabled: L,
            })),
          !ae &&
            !ce.current &&
            ((ce.current = !0),
            Ct(f, {
              ...e,
              checkpoint: `onboarding_ready`,
              durationMs: Date.now() - s,
              accountResolutionFixEnabled: L,
            })));
      }),
      (_e = [f, F, P, a, r, L, ae, s]),
      (t[47] = a),
      (t[48] = F),
      (t[49] = L),
      (t[50] = f),
      (t[51] = P),
      (t[52] = s),
      (t[53] = ae),
      (t[54] = r),
      (t[55] = ge),
      (t[56] = _e))
    : ((ge = t[55]), (_e = t[56])),
    (0, vr.useEffect)(ge, _e));
  let J;
  t[57] !== G ||
  t[58] !== d ||
  t[59] !== y.pathname ||
  t[60] !== b ||
  t[61] !== A ||
  t[62] !== x ||
  t[63] !== f ||
  t[64] !== s ||
  t[65] !== N ||
  t[66] !== ae ||
  t[67] !== r
    ? ((J = function (e) {
        let t = e !== void 0 && e;
        if (ae) {
          _t(f, {
            ...G,
            checkpoint: `onboarding_step_blocked_by_loading`,
            severity: `warning`,
            step: N,
            durationMs: Date.now() - s,
          });
          return;
        }
        let n = d && N === `naming` ? `complete` : yr[yr.indexOf(N) + 1];
        if (
          (Ct(f, {
            ...G,
            checkpoint: `onboarding_step_advanced`,
            currentStep: N,
            nextStep: n,
            durationMs: Date.now() - s,
          }),
          n != null)
        ) {
          let e = new URLSearchParams(x);
          (e.set(`account_id`, r),
            e.set(A, n),
            b(`${y.pathname}?${e}#${n}`, { replace: t }));
        }
      }),
      (t[57] = G),
      (t[58] = d),
      (t[59] = y.pathname),
      (t[60] = b),
      (t[61] = A),
      (t[62] = x),
      (t[63] = f),
      (t[64] = s),
      (t[65] = N),
      (t[66] = ae),
      (t[67] = r),
      (t[68] = J))
    : (J = t[68]);
  let Y = J,
    ye;
  t[69] !== _ ||
  t[70] !== Y ||
  t[71] !== G ||
  t[72] !== v ||
  t[73] !== b ||
  t[74] !== f ||
  t[75] !== s ||
  t[76] !== m ||
  t[77] !== g ||
  t[78] !== E.account ||
  t[79] !== E.features ||
  t[80] !== r
    ? ((ye = async () => {
        if (g == null || _ !== r) return;
        let e = new AbortController();
        le.current = e;
        let t = AbortSignal.any([e.signal, AbortSignal.timeout(6e4)]),
          { getBrowserChatGptAuthSnapshot: n, readChatGptTokenClaims: a } =
            await hr(),
          o = () => {
            t.throwIfAborted();
            let e = n();
            if (
              e?.userId !== g ||
              e.accountId !== r ||
              a(e.accessToken)?.accountId !== r
            )
              throw new DOMException(`Checkout owner changed`, `AbortError`);
          };
        (o(), Y());
        let c =
            (E.account.plan_type === `team` ||
              E.account.plan_type === `self_serve_business_prolite`) &&
            m.checkGate(`1625797156`) &&
            E.features?.includes(`flora`) === !0,
          l =
            c &&
            m
              .getLayer(`1746256812`)
              .get(`drop_into_work_after_team_onboarding`, !1),
          u = new URL(v, window.location.origin);
        (l &&
          (u.searchParams.set(`surface`, `work`),
          u.searchParams.set(`refresh_account`, `true`)),
          c &&
            (await Promise.race([
              f.get(we)?.flush().catch(cr),
              new Promise(sr),
            ])),
          o());
        try {
          await i.safePost(`/settings/announcement_viewed`, {
            parameters: {
              query: { announcement_id: `oai/apps/hasSeenOnboarding` },
            },
            additionalHeaders: { "ChatGPT-Account-ID": r, [te]: r },
            signal: t,
          });
        } catch {}
        (o(),
          l && qe(f, `work`),
          Ct(f, {
            ...G,
            checkpoint: `onboarding_completed`,
            durationMs: Date.now() - s,
            redirected: l,
          }),
          l ? window.location.assign(u.href) : await b(`/`));
      }),
      (t[69] = _),
      (t[70] = Y),
      (t[71] = G),
      (t[72] = v),
      (t[73] = b),
      (t[74] = f),
      (t[75] = s),
      (t[76] = m),
      (t[77] = g),
      (t[78] = E.account),
      (t[79] = E.features),
      (t[80] = r),
      (t[81] = ye))
    : (ye = t[81]);
  let be;
  t[82] !== G || t[83] !== f || t[84] !== s
    ? ((be = (e) => {
        le.current?.signal.aborted ||
          _t(f, {
            ...G,
            checkpoint: `final_workspace_switch_failed`,
            severity: `error`,
            durationMs: Date.now() - s,
            errorType: e.name,
          });
      }),
      (t[82] = G),
      (t[83] = f),
      (t[84] = s),
      (t[85] = be))
    : (be = t[85]);
  let xe;
  t[86] !== ye || t[87] !== be
    ? ((xe = { mutationFn: ye, onError: be }),
      (t[86] = ye),
      (t[87] = be),
      (t[88] = xe))
    : (xe = t[88]);
  let { mutate: Se, isPending: Te, error: Ee } = C(xe);
  if (_ !== r) {
    let e;
    return (
      t[89] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(rt, { stage: `opening_workspace` })), (t[89] = e))
        : (e = t[89]),
      e
    );
  }
  let De = !!h,
    Oe;
  t[90] !== Y ||
  t[91] !== a ||
  t[92] !== F ||
  t[93] !== d ||
  t[94] !== P ||
  t[95] !== N ||
  t[96] !== ae ||
  t[97] !== E ||
  t[98] !== r
    ? ((Oe =
        N === `landing`
          ? (0, Q.jsx)(dr, {
              workspace: E,
              workspaceId: r,
              checkoutSessionId: a,
              flow: F,
              source: P,
              waitingForRefresh: ae,
              isSophia: d,
              onNext: Y,
            })
          : null),
      (t[90] = Y),
      (t[91] = a),
      (t[92] = F),
      (t[93] = d),
      (t[94] = P),
      (t[95] = N),
      (t[96] = ae),
      (t[97] = E),
      (t[98] = r),
      (t[99] = Oe))
    : (Oe = t[99]);
  let ke;
  t[100] !== Y || t[101] !== P || t[102] !== N || t[103] !== E || t[104] !== r
    ? ((ke =
        N === `naming`
          ? (0, Q.jsx)(
              Yn,
              { workspace: E, workspaceId: r, source: P, onNext: Y },
              r,
            )
          : null),
      (t[100] = Y),
      (t[101] = P),
      (t[102] = N),
      (t[103] = E),
      (t[104] = r),
      (t[105] = ke))
    : (ke = t[105]);
  let je;
  t[106] !== Y || t[107] !== N || t[108] !== E || t[109] !== r
    ? ((je =
        N === `invite`
          ? (0, Q.jsx)(fr, { workspace: E, workspaceId: r, onNext: Y })
          : null),
      (t[106] = Y),
      (t[107] = N),
      (t[108] = E),
      (t[109] = r),
      (t[110] = je))
    : (je = t[110]);
  let Me;
  t[111] !== Se ||
  t[112] !== Ee ||
  t[113] !== Te ||
  t[114] !== d ||
  t[115] !== N ||
  t[116] !== E
    ? ((Me =
        N === `complete`
          ? (0, Q.jsx)(mr, {
              workspace: E,
              isSophia: d,
              onNext: () => {
                Te || Se();
              },
              disabled: Te,
              error: Ee,
            })
          : null),
      (t[111] = Se),
      (t[112] = Ee),
      (t[113] = Te),
      (t[114] = d),
      (t[115] = N),
      (t[116] = E),
      (t[117] = Me))
    : (Me = t[117]);
  let Ne;
  t[118] !== Oe || t[119] !== ke || t[120] !== je || t[121] !== Me
    ? ((Ne = (0, Q.jsx)(`div`, {
        className: `max-w-sm pb-6`,
        children: (0, Q.jsxs)(`div`, { children: [Oe, ke, je, Me] }),
      })),
      (t[118] = Oe),
      (t[119] = ke),
      (t[120] = je),
      (t[121] = Me),
      (t[122] = Ne))
    : (Ne = t[122]);
  let Pe;
  return (
    t[123] !== De || t[124] !== Ne
      ? ((Pe = (0, Q.jsx)(Pt, { isDarkMode: De, children: Ne })),
        (t[123] = De),
        (t[124] = Ne),
        (t[125] = Pe))
      : (Pe = t[125]),
    Pe
  );
}
function sr(e) {
  return window.setTimeout(e, 1e3);
}
function cr() {}
function lr(e) {
  let { signal: t } = e;
  return i.safeGet(`/accounts/check/{version}`, {
    parameters: { path: { version: `v4-2023-04-27` } },
    signal: t,
  });
}
function ur(e) {
  return (
    e.account.account_user_role === `account-owner` &&
    e.account.plan_type === `team` &&
    e.entitlement.has_active_subscription === !0 &&
    e.entitlement.trial?.is_trialing !== !0 &&
    e.account.subscription_seat_pools_enabled === !0
  );
}
function dr(e) {
  let n = (0, _r.c)(45),
    {
      workspace: r,
      workspaceId: i,
      checkoutSessionId: a,
      flow: o,
      source: s,
      waitingForRefresh: u,
      isSophia: d,
      onNext: f,
    } = e,
    p = fe(l),
    m = c(),
    h = ve(),
    g;
  n[0] === i ? (g = n[1]) : ((g = Le(i)), (n[0] = i), (n[1] = g));
  let { data: _, isPending: y } = U(g),
    b;
  n[2] !== y || n[3] !== _ || n[4] !== u || n[5] !== r
    ? ((b = u || (ur(r) && _ == null && y)),
      (n[2] = y),
      (n[3] = _),
      (n[4] = u),
      (n[5] = r),
      (n[6] = b))
    : (b = n[6]);
  let x = b,
    S = (0, vr.useRef)(null),
    C,
    w;
  (n[7] !== a ||
  n[8] !== o ||
  n[9] !== x ||
  n[10] !== p ||
  n[11] !== s ||
  n[12] !== i
    ? ((C = () => {
        let e = {
          flow: o,
          source: s,
          checkoutSessionId: a,
          targetWorkspaceId: i,
          step: `landing`,
        };
        x && S.current == null
          ? ((S.current = performance.now()),
            Ct(p, { ...e, checkpoint: `loading_screen_shown` }))
          : x ||
            (S.current != null &&
              (Ct(p, {
                ...e,
                checkpoint: `loading_screen_hidden`,
                durationMs: Math.max(
                  0,
                  Math.round(performance.now() - S.current),
                ),
              }),
              (S.current = null)),
            rr(p, a, o, `finish`, i));
      }),
      (w = [p, a, o, s, i, x]),
      (n[7] = a),
      (n[8] = o),
      (n[9] = x),
      (n[10] = p),
      (n[11] = s),
      (n[12] = i),
      (n[13] = C),
      (n[14] = w))
    : ((C = n[13]), (w = n[14])),
    (0, vr.useEffect)(C, w));
  let T;
  n[15] !== m.accountId ||
  n[16] !== m.computeResidency ||
  n[17] !== d ||
  n[18] !== p ||
  n[19] !== h ||
  n[20] !== r
    ? ((T = () => {
        let e =
          new URLSearchParams(window.location.search).get(`referrer`) ||
          document.referrer;
        t(
          p,
          lt,
          {
            surface: d
              ? ct.CHATGPT_SUBSCRIPTION_PAYMENT_CONFIRMATION_SURFACE_SOPHIA
              : ct.CHATGPT_SUBSCRIPTION_PAYMENT_CONFIRMATION_SURFACE_BUSINESS,
            legacyStatsigEventName: `Account Pay: Payment Confirmation Modal Show`,
            ...Pe(e, m.accountId, m.computeResidency),
          },
          void 0,
          (t) =>
            Dt(
              h,
              `Account Pay: Payment Confirmation Modal Show`,
              { ...xt(r), referrer: e },
              t,
            ),
        );
      }),
      (n[15] = m.accountId),
      (n[16] = m.computeResidency),
      (n[17] = d),
      (n[18] = p),
      (n[19] = h),
      (n[20] = r),
      (n[21] = T))
    : (T = n[21]);
  let E = (0, vr.useEffectEvent)(T),
    D;
  n[22] === E
    ? (D = n[23])
    : ((D = () => {
        E();
      }),
      (n[22] = E),
      (n[23] = D));
  let ee;
  if (
    (n[24] !== d || n[25] !== p || n[26] !== h || n[27] !== r
      ? ((ee = [p, h, r, d]),
        (n[24] = d),
        (n[25] = p),
        (n[26] = h),
        (n[27] = r),
        (n[28] = ee))
      : (ee = n[28]),
    (0, vr.useEffect)(D, ee),
    x)
  ) {
    let e;
    return (
      n[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(rt, {})), (n[29] = e))
        : (e = n[29]),
      e
    );
  }
  let te;
  n[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, Q.jsx)(gt, { isTrial: !1 })), (n[30] = te))
    : (te = n[30]);
  let O;
  n[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Q.jsx)(vt, { children: (0, Q.jsx)(v, { ...Vn.standard }) })),
      (n[31] = O))
    : (O = n[31]);
  let k;
  n[32] === d
    ? (k = n[33])
    : ((k = (0, Q.jsx)(ht, {
        children: d
          ? (0, Q.jsx)(v, { ...Vn.sophiaDescription })
          : (0, Q.jsx)(v, { ...Vn.description }),
      })),
      (n[32] = d),
      (n[33] = k));
  let A;
  n[34] !== f || n[35] !== h || n[36] !== r
    ? ((A = () => {
        (f(),
          Dt(h, `Account Pay: Payment Confirmation Modal Clicked`, {
            ...xt(r),
            referrer:
              new URLSearchParams(window.location.search).get(`referrer`) ||
              document.referrer,
          }));
      }),
      (n[34] = f),
      (n[35] = h),
      (n[36] = r),
      (n[37] = A))
    : (A = n[37]);
  let j;
  n[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, Q.jsx)(v, {
        id: `common.continue`,
        defaultMessage: `Continue`,
        description: `Continue to the next onboarding step`,
      })),
      (n[38] = j))
    : (j = n[38]);
  let M;
  n[39] !== A || n[40] !== i
    ? ((M = (0, Q.jsx)(Jn, { workspaceId: i, onClick: A, children: j })),
      (n[39] = A),
      (n[40] = i),
      (n[41] = M))
    : (M = n[41]);
  let N;
  return (
    n[42] !== k || n[43] !== M
      ? ((N = (0, Q.jsxs)(Q.Fragment, { children: [te, O, k, M] })),
        (n[42] = k),
        (n[43] = M),
        (n[44] = N))
      : (N = n[44]),
    N
  );
}
function fr(e) {
  let t = (0, _r.c)(37),
    { workspace: n, workspaceId: r, onNext: i } = e,
    a = ve(),
    { email: o } = c(),
    s;
  t[0] === r ? (s = t[1]) : ((s = Le(r)), (t[0] = r), (t[1] = s));
  let { data: l, isPending: u } = U(s),
    d,
    f,
    p;
  t[2] !== l?.seat_capacity ||
  t[3] !== l?.seats_entitled ||
  t[4] !== l?.seats_in_use ||
  t[5] !== n
    ? ((f = ur(n)),
      (d = f ? Un(l?.seat_capacity) : null),
      (p = Wn({
        isImmediateInvoiceRolloutEnabled: f,
        planType: n.account.plan_type ?? `free`,
        isTrialing: n.entitlement.trial?.is_trialing === !0,
        seatCapacity: l?.seat_capacity,
        seatsEntitled: l?.seats_entitled,
        seatsInUse: l?.seats_in_use,
      })),
      (t[2] = l?.seat_capacity),
      (t[3] = l?.seats_entitled),
      (t[4] = l?.seats_in_use),
      (t[5] = n),
      (t[6] = d),
      (t[7] = f),
      (t[8] = p))
    : ((d = t[6]), (f = t[7]), (p = t[8]));
  let m = p,
    h = f && l == null && u,
    g = f && !h && (l == null || (d != null && d.default + d.prolite === 0)),
    _,
    y;
  if (
    (t[9] !== g || t[10] !== a || t[11] !== h || t[12] !== n
      ? ((_ = () => {
          !h &&
            !g &&
            Dt(a, `Account Pay: Invite Collaborators Modal Show`, xt(n));
        }),
        (y = [a, h, g, n]),
        (t[9] = g),
        (t[10] = a),
        (t[11] = h),
        (t[12] = n),
        (t[13] = _),
        (t[14] = y))
      : ((_ = t[13]), (y = t[14])),
    (0, vr.useEffect)(_, y),
    h)
  ) {
    let e;
    return (
      t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(rt, {})), (t[15] = e))
        : (e = t[15]),
      e
    );
  }
  if (g) {
    let e;
    return (
      t[16] === i
        ? (e = t[17])
        : ((e = (0, Q.jsx)(pr, { onNext: i })), (t[16] = i), (t[17] = e)),
      e
    );
  }
  let b = n.account.plan_type === `free_workspace`,
    x;
  t[18] === o
    ? (x = t[19])
    : ((x = o?.split(`@`)[1]), (t[18] = o), (t[19] = x));
  let S = x,
    C = b
      ? 5
      : (m ??
        (l?.seats_entitled == null
          ? 1
          : Math.max(0, l.seats_entitled - Math.max(1, l.seats_in_use ?? 1)))),
    w;
  t[20] !== b || t[21] !== C || t[22] !== n.account.name
    ? ((w = (0, Q.jsx)(vt, {
        children: b
          ? (0, Q.jsx)(v, { ...Vn.inviteTitleFreeWorkspace })
          : (0, Q.jsx)(v, {
              ...Vn.inviteTitle,
              values: { seatCount: C, workspaceName: n.account.name },
            }),
      })),
      (t[20] = b),
      (t[21] = C),
      (t[22] = n.account.name),
      (t[23] = w))
    : (w = t[23]);
  let T;
  t[24] !== S || t[25] !== b
    ? ((T = (0, Q.jsx)(`div`, {
        className: `text-md mt-2 mb-8 text-(--checkout-text-secondary)`,
        children:
          b && S
            ? (0, Q.jsx)(v, {
                ...Vn.inviteSubtitleFreeWorkspace,
                values: { domain: S },
              })
            : (0, Q.jsx)(v, { ...Vn.completeDescription }),
      })),
      (t[24] = S),
      (t[25] = b),
      (t[26] = T))
    : (T = t[26]);
  let E;
  t[27] !== d || t[28] !== m || t[29] !== i || t[30] !== n || t[31] !== r
    ? ((E = (0, Q.jsx)(xn, {
        workspace: n,
        workspaceId: r,
        maxInvites: m,
        availablePaidSeatCounts: d,
        onCancel: i,
        onSuccess: i,
      })),
      (t[27] = d),
      (t[28] = m),
      (t[29] = i),
      (t[30] = n),
      (t[31] = r),
      (t[32] = E))
    : (E = t[32]);
  let D;
  return (
    t[33] !== w || t[34] !== T || t[35] !== E
      ? ((D = (0, Q.jsxs)(Q.Fragment, { children: [w, T, E] })),
        (t[33] = w),
        (t[34] = T),
        (t[35] = E),
        (t[36] = D))
      : (D = t[36]),
    D
  );
}
function pr(e) {
  let t = (0, _r.c)(4),
    { onNext: n } = e,
    r,
    i;
  (t[0] === n
    ? ((r = t[1]), (i = t[2]))
    : ((r = () => {
        n(!0);
      }),
      (i = [n]),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i)),
    (0, vr.useEffect)(r, i));
  let a;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Q.jsx)(rt, {})), (t[3] = a))
      : (a = t[3]),
    a
  );
}
function mr(e) {
  let t = (0, _r.c)(21),
    { workspace: n, isSophia: r, onNext: i, disabled: a, error: o } = e,
    s = ve(),
    c,
    l;
  (t[0] !== s || t[1] !== n
    ? ((c = () => {
        Dt(s, `Account Pay: Workspace Setup Complete Modal Show`, xt(n));
      }),
      (l = [s, n]),
      (t[0] = s),
      (t[1] = n),
      (t[2] = c),
      (t[3] = l))
    : ((c = t[2]), (l = t[3])),
    (0, vr.useEffect)(c, l));
  let u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsx)(vt, {
        children: (0, Q.jsx)(v, { ...Vn.completeTitle }),
      })),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] === r
    ? (d = t[6])
    : ((d = (0, Q.jsx)(ht, {
        children: r
          ? (0, Q.jsx)(v, { ...Vn.sophiaCompleteDescription })
          : (0, Q.jsx)(v, { ...Vn.completeDescription }),
      })),
      (t[5] = r),
      (t[6] = d));
  let f;
  t[7] === o
    ? (f = t[8])
    : ((f =
        o == null
          ? null
          : (0, Q.jsx)(`p`, {
              role: `alert`,
              children: (0, Q.jsx)(v, {
                id: `common.somethingWentWrong`,
                defaultMessage: `Something went wrong`,
                description: `Generic unexpected error`,
              }),
            })),
      (t[7] = o),
      (t[8] = f));
  let p;
  t[9] !== i || t[10] !== s || t[11] !== n
    ? ((p = () => {
        (i(),
          Dt(s, `Account Pay: Workspace Setup Complete Modal Clicked`, xt(n)));
      }),
      (t[9] = i),
      (t[10] = s),
      (t[11] = n),
      (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(v, { ...Vn.continueToChatgpt })), (t[13] = m))
    : (m = t[13]);
  let h;
  t[14] !== a || t[15] !== p
    ? ((h = (0, Q.jsx)(Nt, { disabled: a, onClick: p, children: m })),
      (t[14] = a),
      (t[15] = p),
      (t[16] = h))
    : (h = t[16]);
  let g;
  return (
    t[17] !== d || t[18] !== f || t[19] !== h
      ? ((g = (0, Q.jsxs)(Q.Fragment, { children: [u, d, f, h] })),
        (t[17] = d),
        (t[18] = f),
        (t[19] = h),
        (t[20] = g))
      : (g = t[20]),
    g
  );
}
function hr() {
  return E(
    () => import(`./chatgpt-token-auth.browser-9f4ab1381ceb.js`),
    __vite__mapDeps([0, 1, 2, 3]),
    import.meta.url,
  );
}
function gr() {
  return E(
    () => import(`./pending-image-download-b81938819ff9.js`),
    __vite__mapDeps([4, 2, 1, 3, 5, 6]),
    import.meta.url,
  );
}
var _r, vr, Q, yr, br, xr;
function Sr() {
  return (Sr = e(() => {
    ((_r = Se()),
      De(),
      mt(),
      st(),
      F(),
      Te(),
      G(),
      Ee(),
      (vr = H()),
      y(),
      N(),
      Re(),
      be(),
      x(),
      u(),
      He(),
      it(),
      I(),
      m(),
      d(),
      w(),
      V(),
      z(),
      dt(),
      Bn(),
      Hn(),
      St(),
      nr(),
      ir(),
      yt(),
      kt(),
      (Q = W()),
      n(),
      (yr = [`landing`, `naming`, `invite`, `complete`]),
      (br = `business_workspace_onboarding_step`),
      (xr = `sophia_workspace_onboarding_step`));
  }))();
}
function Cr(e) {
  let t = (0, Dr.c)(15),
    { returnData: n } = e,
    { userId: i, accountId: a, isLoading: o } = c(),
    s = me(),
    [l] = ie(),
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = Wt.safeParse({
        processorEntity: l.get(`processor_entity`),
        checkoutSessionId: l.get(`stripe_session_id`),
      })),
      (t[0] = l),
      (t[1] = u));
  let d = u;
  if (!d.success) {
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(r, { to: nt(), replace: !0 })), (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (!o && i == null) {
    let e = `${s.pathname}${s.search}${s.hash}`,
      n;
    t[3] === e
      ? (n = t[4])
      : ((n = new URLSearchParams({ next: e })), (t[3] = e), (t[4] = n));
    let i = `/auth/login?${n}`,
      a;
    return (
      t[5] === i
        ? (a = t[6])
        : ((a = (0, $.jsx)(r, { to: i, replace: !0 })), (t[5] = i), (t[6] = a)),
      a
    );
  }
  if (i == null || a == null) {
    let e;
    return (
      t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(rt, { stage: `preparing_workspace` })), (t[7] = e))
        : (e = t[7]),
      e
    );
  }
  let f = `${i}:${d.data.checkoutSessionId}`,
    p;
  return (
    t[8] !== a ||
    t[9] !== d.data.checkoutSessionId ||
    t[10] !== d.data.processorEntity ||
    t[11] !== n ||
    t[12] !== f ||
    t[13] !== i
      ? ((p = (0, $.jsx)(
          wr,
          {
            userId: i,
            accountId: a,
            checkoutSessionId: d.data.checkoutSessionId,
            processorEntity: d.data.processorEntity,
            returnData: n,
          },
          f,
        )),
        (t[8] = a),
        (t[9] = d.data.checkoutSessionId),
        (t[10] = d.data.processorEntity),
        (t[11] = n),
        (t[12] = f),
        (t[13] = i),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function wr(e) {
  let n = (0, Dr.c)(145),
    {
      userId: a,
      accountId: o,
      checkoutSessionId: s,
      processorEntity: c,
      returnData: u,
    } = e,
    d = fe(l),
    f = ve(),
    p;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { preview: !1 }), (n[0] = p))
    : (p = n[0]);
  let { data: m } = Xe(void 0, p),
    h = !!Ae(),
    y = me(),
    [b] = ie(),
    [x, S] = (0, Or.useState)(`preparing_workspace`),
    [C] = (0, Or.useState)(Date.now);
  (0, Or.useState)(!1);
  let [w] = (0, Or.useState)(!1),
    [T] = (0, Or.useState)(!1),
    E = (0, Or.useRef)(null);
  ((0, Or.useRef)(null), Ce(`/workspace/deactivated`), Ce(`/`));
  let D, ee;
  (n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => () => E.current?.abort()), (ee = []), (n[1] = D), (n[2] = ee))
    : ((D = n[1]), (ee = n[2])),
    (0, Or.useEffect)(D, ee));
  let te = (0, Or.useRef)(!1),
    O = (0, Or.useRef)(null),
    k;
  n[3] === b ? (k = n[4]) : ((k = b.get(`account_id`)), (n[3] = b), (n[4] = k));
  let A = k,
    j;
  n[5] !== b || n[6] !== f
    ? ((j =
        b.get(`durable_business_checkout`) === `true` ||
        f
          .getLayer(`550361471`)
          .get(`durable_workspace_onboarding_enabled`, !1)),
      (n[5] = b),
      (n[6] = f),
      (n[7] = j))
    : (j = n[7]);
  let M = j,
    N;
  n[8] === b
    ? (N = n[9])
    : ((N = b.get(`wallet_covered`)), (n[8] = b), (n[9] = N));
  let ne = N === `true`,
    P;
  n[10] !== s || n[11] !== c || n[12] !== ne || n[13] !== a
    ? ((P = [`business-checkout-fulfillment`, a, s, c, ne]),
      (n[10] = s),
      (n[11] = c),
      (n[12] = ne),
      (n[13] = a),
      (n[14] = P))
    : (P = n[14]);
  let F =
      u?.userId === a &&
      u.checkoutSessionId === s &&
      u.processorEntity === c &&
      u.walletCovered === (b.get(`wallet_covered`) === `true`)
        ? u.result
        : void 0,
    I;
  n[15] !== s || n[16] !== b || n[17] !== c
    ? ((I = async (e) => {
        let { signal: t } = e;
        try {
          return {
            ok: !0,
            completion: await i.safePost(`/payments/checkout_session`, {
              requestBody: {
                stripe_checkout_session_id: s,
                processor_entity: c,
                payment_method_behavior:
                  b.get(`wallet_covered`) === `true`
                    ? `skip_if_wallet_covered`
                    : void 0,
              },
              signal: t,
            }),
          };
        } catch (e) {
          let n = e;
          return (
            t.throwIfAborted(),
            {
              ok: !1,
              status: n instanceof ue ? n.status : void 0,
              errorCode: n instanceof ue ? n.errorCode : void 0,
            }
          );
        }
      }),
      (n[15] = s),
      (n[16] = b),
      (n[17] = c),
      (n[18] = I))
    : (I = n[18]);
  let L;
  n[19] !== I || n[20] !== P || n[21] !== F
    ? ((L = {
        queryKey: P,
        initialData: F,
        queryFn: I,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (n[19] = I),
      (n[20] = P),
      (n[21] = F),
      (n[22] = L))
    : (L = n[22]);
  let { data: re, isPending: R, refetch: z } = U(L),
    B = re?.ok === !0 ? re.completion : void 0,
    V = re?.ok === !1 ? re : null,
    H = V?.status === 403 && V.errorCode === `checkout_user_mismatch`,
    ae;
  n[23] !== s || n[24] !== V || n[25] !== a
    ? ((ae = [`business-checkout-ambiguous`, a, s, V]),
      (n[23] = s),
      (n[24] = V),
      (n[25] = a),
      (n[26] = ae))
    : (ae = n[26]);
  let W = V != null && V.status !== 422 && !H,
    G;
  n[27] === s
    ? (G = n[28])
    : ((G = async (e) => {
        let { signal: t } = e;
        return (
          Mt(
            await i.safeGet(`/accounts/business_workspace_provisioning`, {
              parameters: { query: { checkout_session_id: s, wait_ms: 0 } },
              signal: AbortSignal.any([t, AbortSignal.timeout(1e4)]),
            }),
          ).checkoutSessionId === s
        );
      }),
      (n[27] = s),
      (n[28] = G));
  let oe;
  n[29] !== ae || n[30] !== W || n[31] !== G
    ? ((oe = {
        queryKey: ae,
        enabled: W,
        networkMode: `always`,
        queryFn: G,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
      }),
      (n[29] = ae),
      (n[30] = W),
      (n[31] = G),
      (n[32] = oe))
    : (oe = n[32]);
  let { data: se, isPending: ce } = U(oe),
    K =
      B != null &&
      `workspace_provisioning` in B &&
      B.workspace_provisioning === !0,
    q =
      B != null && `checkout_kind` in B
        ? (B.checkout_kind ?? `standard`)
        : `standard`,
    le =
      B != null && `entry_point` in B
        ? (B.entry_point ?? `unknown`)
        : `unknown`,
    de =
      le === at.SOPHIA_CHECKOUT_PAGE_CONTENT ||
      (!K && (A == null || m?.id === A) && m?.plan_type === `sci`),
    pe = de ? `sci` : `team`,
    he;
  n[33] !== q || n[34] !== s || n[35] !== y.search
    ? ((he = Tr(q, s, y.search)),
      (n[33] = q),
      (n[34] = s),
      (n[35] = y.search),
      (n[36] = he))
    : (he = n[36]);
  let ge = he,
    _e;
  n[37] !== o || n[38] !== s || n[39] !== K || n[40] !== a
    ? ((_e = [`business-checkout-access`, a, s, o, K]),
      (n[37] = o),
      (n[38] = s),
      (n[39] = K),
      (n[40] = a),
      (n[41] = _e))
    : (_e = n[41]);
  let J = B != null,
    Y;
  n[42] !== A ||
  n[43] !== q ||
  n[44] !== pe ||
  n[45] !== s ||
  n[46] !== B ||
  n[47] !== K ||
  n[48] !== le ||
  n[49] !== y.search ||
  n[50] !== c ||
  n[51] !== d ||
  n[52] !== ge ||
  n[53] !== f ||
  n[54] !== a
    ? ((Y = (e) => {
        let { signal: t } = e;
        return Er({
          scope: d,
          statsig: f,
          userId: a,
          checkoutSessionId: s,
          durable: K,
          source: ge,
          checkoutKind: q,
          entryPoint: le,
          checkoutPlanType: pe,
          processorEntity: c,
          search: y.search,
          accountIdParam: A,
          completedWorkspaceId:
            B != null && `workspace_id` in B ? (B.workspace_id ?? A) : A,
          setStage: S,
          signal: t,
        });
      }),
      (n[42] = A),
      (n[43] = q),
      (n[44] = pe),
      (n[45] = s),
      (n[46] = B),
      (n[47] = K),
      (n[48] = le),
      (n[49] = y.search),
      (n[50] = c),
      (n[51] = d),
      (n[52] = ge),
      (n[53] = f),
      (n[54] = a),
      (n[55] = Y))
    : (Y = n[55]);
  let ye;
  n[56] !== _e || n[57] !== J || n[58] !== Y
    ? ((ye = {
        queryKey: _e,
        enabled: J,
        queryFn: Y,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (n[56] = _e),
      (n[57] = J),
      (n[58] = Y),
      (n[59] = ye))
    : (ye = n[59]);
  let { data: be, error: xe, refetch: Se } = U(ye),
    we,
    Te;
  (n[60] !== A ||
  n[61] !== pe ||
  n[62] !== s ||
  n[63] !== V ||
  n[64] !== M ||
  n[65] !== H ||
  n[66] !== y.search ||
  n[67] !== c ||
  n[68] !== d
    ? ((we = () => {
        if (V == null) return;
        let e = `other_error`;
        (H ? (e = `user_mismatch`) : V.status === 422 && (e = `payment_failed`),
          M &&
            _t(d, {
              checkpoint: `checkout_confirmation_failed`,
              flow: `durable_business`,
              severity: `error`,
              checkoutSessionId: s,
              targetWorkspaceId: A ?? void 0,
              checkoutKind: `unknown`,
              entryPoint: `unknown`,
              planType: pe,
              errorType: e,
            }),
          t(d, Ve, {
            checkoutPlanType: pe,
            checkoutId: s,
            processorEntity: c,
            outcome: e,
          }),
          Et(
            d,
            {
              checkoutSessionId: s,
              checkoutPlanType: pe,
              processorEntity: c,
              sourceSearchParams: y.search,
            },
            e,
          ));
      }),
      (Te = [d, V, H, pe, M, s, A, c, y.search]),
      (n[60] = A),
      (n[61] = pe),
      (n[62] = s),
      (n[63] = V),
      (n[64] = M),
      (n[65] = H),
      (n[66] = y.search),
      (n[67] = c),
      (n[68] = d),
      (n[69] = we),
      (n[70] = Te))
    : ((we = n[69]), (Te = n[70])),
    (0, Or.useEffect)(we, Te));
  let Ee, De;
  (n[71] !== o ||
  n[72] !== A ||
  n[73] !== pe ||
  n[74] !== s ||
  n[75] !== B ||
  n[76] !== K ||
  n[77] !== y.search ||
  n[78] !== c ||
  n[79] !== d ||
  n[80] !== f
    ? ((Ee = () => {
        if (B == null || te.current) return;
        te.current = !0;
        let e =
            `checkout_kind` in B ? (B.checkout_kind ?? `standard`) : `standard`,
          n = Qt(s, c);
        (n?.checkoutSessionId === s &&
          Ct(d, {
            checkpoint: `checkout_success_latency`,
            flow: K ? `durable_business` : `standard_business`,
            checkoutSessionId: s,
            targetWorkspaceId: A ?? void 0,
            durationMs: n.durationMs,
            checkoutKind: e,
            source: Tr(e, s, y.search),
            entryPoint:
              `entry_point` in B ? (B.entry_point ?? `unknown`) : `unknown`,
            planType: pe,
          }),
          Dt(f, `Subscription: Payment Success Page`, { plan_type: pe }),
          t(
            d,
            Ze,
            {
              checkoutPlanType: pe,
              checkoutId: s,
              processorEntity: c,
              checkoutKind:
                `checkout_kind` in B ? (B.checkout_kind ?? void 0) : void 0,
              entryPoint:
                `entry_point` in B ? (B.entry_point ?? `unknown`) : `unknown`,
            },
            void 0,
            (e) => {
              f.logEvent(
                `chatgpt_team_payment_success`,
                void 0,
                e == null ? void 0 : { unique_event_id: e },
              );
            },
          ),
          Me());
        let r = Bt();
        (r != null &&
          (r.accountId == null || r.accountId === o) &&
          t(d, tt, {
            accountId: r.accountId,
            eventType:
              ze.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_CHECKOUT_COMPLETED,
            location: `PaymentsSuccessTeamPage`,
            planName: pe,
            organizationId: r.organizationId,
            promoCampaignId: r.promoCampaignId,
            promoCode: r.promoCode,
            referralCode: r.referralCode,
          }),
          Ct(d, {
            checkpoint: `payment_confirmed`,
            flow: K ? `durable_business` : `standard_business`,
            source: Tr(e, s, y.search),
            checkoutSessionId: s,
            targetWorkspaceId: A ?? void 0,
            planType: pe,
            checkoutKind: e,
            entryPoint:
              `entry_point` in B ? (B.entry_point ?? `unknown`) : `unknown`,
          }));
      }),
      (De = [o, A, s, pe, B, K, c, y.search, d, f]),
      (n[71] = o),
      (n[72] = A),
      (n[73] = pe),
      (n[74] = s),
      (n[75] = B),
      (n[76] = K),
      (n[77] = y.search),
      (n[78] = c),
      (n[79] = d),
      (n[80] = f),
      (n[81] = Ee),
      (n[82] = De))
    : ((Ee = n[81]), (De = n[82])),
    (0, Or.useEffect)(Ee, De));
  let Oe = K && be == null && xe == null,
    ke,
    je;
  if (
    (n[83] !== A ||
    n[84] !== s ||
    n[85] !== B ||
    n[86] !== K ||
    n[87] !== Oe ||
    n[88] !== d
      ? ((ke = () => {
          if (
            B == null ||
            (rr(
              d,
              s,
              K ? `durable_business` : `standard_business`,
              `start`,
              A ?? void 0,
            ),
            !K)
          )
            return;
          let e = {
            flow: `durable_business`,
            checkoutSessionId: s,
            targetWorkspaceId: A ?? void 0,
            step: `workspace_provisioning`,
          };
          Oe && O.current == null
            ? ((O.current = performance.now()),
              Ct(d, { ...e, checkpoint: `loading_screen_shown` }))
            : !Oe &&
              O.current != null &&
              (Ct(d, {
                ...e,
                checkpoint: `loading_screen_hidden`,
                durationMs: Math.max(
                  0,
                  Math.round(performance.now() - O.current),
                ),
              }),
              (O.current = null));
        }),
        (je = [d, s, B, K, Oe, A]),
        (n[83] = A),
        (n[84] = s),
        (n[85] = B),
        (n[86] = K),
        (n[87] = Oe),
        (n[88] = d),
        (n[89] = ke),
        (n[90] = je))
      : ((ke = n[89]), (je = n[90])),
    (0, Or.useEffect)(ke, je),
    H)
  ) {
    let e;
    return (
      n[91] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Jt, {})), (n[91] = e))
        : (e = n[91]),
      e
    );
  }
  if (R) {
    let e;
    return (
      n[92] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(rt, { stage: `preparing_workspace` })), (n[92] = e))
        : (e = n[92]),
      e
    );
  }
  if (V != null && V.status !== 422 && !M && ce) {
    let e;
    return (
      n[93] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(rt, { stage: `preparing_workspace` })), (n[93] = e))
        : (e = n[93]),
      e
    );
  }
  if (V != null && (V.status === 422 || (!M && se !== !0))) {
    let e;
    return (
      n[94] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(r, { to: nt(), replace: !0 })), (n[94] = e))
        : (e = n[94]),
      e
    );
  }
  if (V != null || xe != null) {
    let e = xe instanceof wt && xe.reason === `failed_action_required`,
      t = xe instanceof wt && xe.status?.authenticationRequired === !0,
      r =
        xe instanceof wt &&
        (xe.status?.failureCode === `workspace_inactive` ||
          xe.status?.failureCode === `checkout_subscription_canceled` ||
          t)
          ? xe.status.workspaceId
          : null,
      i = kr.retryDescription;
    B == null && se !== !0
      ? (i = kr.unconfirmed)
      : e && (i = kr.supportDescription);
    let a;
    n[95] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, $.jsx)(`h1`, {
          className: `text-xl font-semibold`,
          children: (0, $.jsx)(v, { ...kr.title }),
        })),
        (n[95] = a))
      : (a = n[95]);
    let o;
    n[96] === t
      ? (o = n[97])
      : ((o =
          t &&
          (0, $.jsx)(v, {
            id: `businessWorkspaceRecovery.authentication.description`,
            defaultMessage: `Your workspace was created, but this session cannot access it. Sign in with the same account to continue. If access is still blocked, contact your administrator or support.`,
            description: `Body on the paid Business onboarding recovery screen when canonical workspace authorization denies the current session. Signing in resumes the same checkout without another purchase; it does not bypass workspace access policy.`,
          })),
        (n[96] = t),
        (n[97] = o));
    let s;
    n[98] !== t || n[99] !== T
      ? ((s =
          !t &&
          T &&
          (0, $.jsx)(v, {
            id: `businessWorkspaceRecovery.inactive.unavailable`,
            defaultMessage: `We couldn’t find an available reactivation option for this workspace. Contact support to restore access.`,
            description: `Recovery message after refreshing workspace access when the previous Business checkout cannot use the existing reactivation flow. This may be an inconsistent workspace state or missing eligibility; no purchase has been started.`,
          })),
        (n[98] = t),
        (n[99] = T),
        (n[100] = s))
      : (s = n[100]);
    let c;
    n[101] !== t || n[102] !== T || n[103] !== r
      ? ((c =
          !t &&
          !T &&
          r != null &&
          (0, $.jsx)(v, {
            id: `businessWorkspaceRecovery.inactive.description`,
            defaultMessage: `This checkout belongs to a previous workspace subscription. Open the workspace to review your access and reactivation options.`,
            description: `Body on the Business checkout recovery screen when an old canceled subscription or an inactive workspace cannot resume onboarding. The owner can open the existing workspace; this does not start a new purchase.`,
          })),
        (n[101] = t),
        (n[102] = T),
        (n[103] = r),
        (n[104] = c))
      : (c = n[104]);
    let l;
    n[105] !== t || n[106] !== i || n[107] !== T || n[108] !== r
      ? ((l = !t && !T && r == null && (0, $.jsx)(v, { ...i })),
        (n[105] = t),
        (n[106] = i),
        (n[107] = T),
        (n[108] = r),
        (n[109] = l))
      : (l = n[109]);
    let u;
    n[110] !== o || n[111] !== s || n[112] !== c || n[113] !== l
      ? ((u = (0, $.jsxs)(`p`, {
          className: `text-sm leading-6 text-(--checkout-text-secondary)`,
          children: [o, s, c, l],
        })),
        (n[110] = o),
        (n[111] = s),
        (n[112] = c),
        (n[113] = l),
        (n[114] = u))
      : (u = n[114]);
    let d;
    n[115] === w
      ? (d = n[116])
      : ((d = w
          ? (0, $.jsx)(`p`, {
              role: `alert`,
              children: (0, $.jsx)(v, {
                id: `businessWorkspaceRecovery.inactive.openFailed`,
                defaultMessage: `We couldn’t open your workspace. Try again or contact support.`,
                description: `Inline error on the Business checkout recovery screen if refreshing account access or switching to the existing workspace fails. The owner can retry the Open workspace button or contact support; no new purchase was started.`,
              }),
            })
          : null),
        (n[115] = w),
        (n[116] = d));
    let f;
    n[117] !== e ||
    n[118] !== t ||
    n[119] !== V ||
    n[120] !== Se ||
    n[121] !== z
      ? ((f =
          !e || t
            ? (0, $.jsx)(g, {
                color: t ? `secondary` : `primary`,
                size: `dialogAction`,
                radius: `full`,
                className: `justify-center`,
                onClick: () => {
                  V == null ? Se() : z();
                },
                children: (0, $.jsx)(v, { ...kr.retry }),
              })
            : null),
        (n[117] = e),
        (n[118] = t),
        (n[119] = V),
        (n[120] = Se),
        (n[121] = z),
        (n[122] = f))
      : (f = n[122]);
    let p = T || (e && r == null) ? `primary` : `secondary`,
      m;
    n[123] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, $.jsx)(v, { ...kr.contactSupport })), (n[123] = m))
      : (m = n[123]);
    let y;
    n[124] === p
      ? (y = n[125])
      : ((y = (0, $.jsx)(_, {
          color: p,
          size: `dialogAction`,
          radius: `full`,
          className: `justify-center`,
          href: `https://help.openai.com`,
          target: `_blank`,
          rel: `noopener noreferrer`,
          children: m,
        })),
        (n[124] = p),
        (n[125] = y));
    let b;
    n[126] !== u ||
    n[127] !== d ||
    n[128] !== null ||
    n[129] !== f ||
    n[130] !== y
      ? ((b = (0, $.jsx)(`div`, {
          className: `fixed inset-0 flex items-center justify-center px-6`,
          role: `alert`,
          children: (0, $.jsxs)(`div`, {
            className: `flex w-full max-w-md flex-col gap-5 text-center`,
            children: [a, u, d, null, f, y],
          }),
        })),
        (n[126] = u),
        (n[127] = d),
        (n[128] = null),
        (n[129] = f),
        (n[130] = y),
        (n[131] = b))
      : (b = n[131]);
    let x;
    return (
      n[132] !== h || n[133] !== b
        ? ((x = (0, $.jsx)(Pt, { isDarkMode: h, children: b })),
          (n[132] = h),
          (n[133] = b),
          (n[134] = x))
        : (x = n[134]),
      x
    );
  }
  if (be == null) {
    let e;
    return (
      n[135] === x
        ? (e = n[136])
        : ((e = (0, $.jsx)(rt, { stage: x })), (n[135] = x), (n[136] = e)),
      e
    );
  }
  if (
    B != null &&
    `checkout_action` in B &&
    B.checkout_action === `reactivate`
  ) {
    let e;
    return (
      n[137] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(r, { to: `/`, replace: !0 })), (n[137] = e))
        : (e = n[137]),
      e
    );
  }
  let Ne = de || be.workspace.account.plan_type === `sci`,
    Pe;
  return (
    n[138] !== s ||
    n[139] !== K ||
    n[140] !== be.workspace ||
    n[141] !== be.workspaceId ||
    n[142] !== C ||
    n[143] !== Ne
      ? ((Pe = (0, $.jsx)(or, {
          workspace: be.workspace,
          workspaceId: be.workspaceId,
          checkoutSessionId: s,
          durable: K,
          startedAt: C,
          isSophia: Ne,
        })),
        (n[138] = s),
        (n[139] = K),
        (n[140] = be.workspace),
        (n[141] = be.workspaceId),
        (n[142] = C),
        (n[143] = Ne),
        (n[144] = Pe))
      : (Pe = n[144]),
    Pe
  );
}
function Tr(e, t, n) {
  return R(e, t, n).source;
}
async function Er({
  scope: e,
  statsig: t,
  userId: n,
  checkoutSessionId: r,
  durable: i,
  source: a,
  checkoutKind: o,
  entryPoint: s,
  checkoutPlanType: c,
  processorEntity: l,
  search: u,
  accountIdParam: d,
  completedWorkspaceId: f,
  setStage: p,
  signal: m,
}) {
  let h = {
      flow: i ? `durable_business` : `standard_business`,
      source: a,
      checkoutSessionId: r,
      targetWorkspaceId: d ?? void 0,
      checkoutKind: o,
      entryPoint: s,
      planType: c,
    },
    g = 0,
    _ = i ? 6e5 : 1e4,
    v = i ? `workspace_provisioning_failed` : `account_discovery_failed`,
    y = !1,
    b = !1,
    x = 0,
    S = Date.now(),
    C = (e) => {
      t.logEvent(`chatgpt_team_success_account_resolution`, void 0, {
        account_state: e,
        previously_missing: String(y),
      });
    };
  Ct(e, { ...h, checkpoint: `account_resolution_started`, timeoutMs: _ });
  try {
    let a = i
        ? await bt({
            checkoutSessionId: r,
            signal: m,
            onStatusChange: (t) => {
              ((x += 1),
                p(
                  t.state === `succeeded`
                    ? `setting_up_access`
                    : `preparing_workspace`,
                ),
                Ct(e, {
                  ...h,
                  checkpoint: `workspace_provisioning_status_changed`,
                  targetWorkspaceId: t.workspaceId ?? void 0,
                  step: t.state,
                  attempt: x,
                  durationMs: Date.now() - S,
                }));
            },
          })
        : null,
      o = a?.workspaceId ?? f;
    if (o == null) throw new wt(`invalid_status`, a);
    (p(`setting_up_access`), (_ = i ? 6e4 : 1e4));
    let s = AbortSignal.timeout(_),
      c = AbortSignal.any([m, s]),
      l = new URL(window.location.href);
    (l.searchParams.set(`account_id`, o),
      l.searchParams.set(`refresh_account`, `true`));
    let { prepareWorkspaceAccess: u } = await E(
      async () => {
        let { prepareWorkspaceAccess: e } = await import(
          `./workspace-access.browser-7d86cabb0fda.js`
        );
        return { prepareWorkspaceAccess: e };
      },
      __vite__mapDeps([7, 2, 1, 3, 8, 5, 6, 9, 10, 11, 12, 13, 14]),
      import.meta.url,
    );
    for (; !c.aborted; ) {
      g += 1;
      try {
        if (
          i &&
          g > 1 &&
          ((v = `account_refresh_failed`),
          (a = await bt({ checkoutSessionId: r, signal: c })),
          a.workspaceId !== o)
        )
          throw new wt(`checkout_mismatch`, a);
        let s = await u({
          scope: e,
          statsig: t,
          userId: n,
          workspaceId: o,
          workspaceAccount: a?.workspaceAccount,
          returnUrl: l.href,
          signal: c,
          onStageChange: (e) => {
            v = e;
          },
        });
        if (s != null)
          return (
            i || C(`found`),
            Ct(e, {
              ...h,
              checkpoint: `workspace_ready`,
              targetWorkspaceId: o,
              durationMs: Date.now() - S,
              retryCount: g - 1,
              previouslyMissing: i ? void 0 : y,
            }),
            { workspace: s, workspaceId: o }
          );
        !i &&
          !y &&
          (C(`missing`),
          (y = !0),
          _t(e, {
            ...h,
            checkpoint: `workspace_missing_after_payment`,
            severity: `warning`,
            attempt: g,
            durationMs: Date.now() - S,
          }));
      } catch (t) {
        if (m.aborted || t instanceof wt) throw t;
        !i &&
          (v === `workspace_switch_failed` || !b) &&
          ((b = !0),
          _t(e, {
            ...h,
            checkpoint:
              v === `workspace_switch_failed`
                ? `workspace_switch_failed`
                : `account_refresh_failed`,
            severity: v === `workspace_switch_failed` ? `error` : `warning`,
            attempt: g,
            durationMs: Date.now() - S,
            errorType: t instanceof Error ? t.name : typeof t,
          }));
      }
      await Ot(500, c).catch((e) => {
        throw m.aborted ? e : new wt(`timed_out`, a);
      });
    }
    throw new wt(`timed_out`, a);
  } catch (t) {
    if (!m.aborted) {
      let n = t instanceof wt && t.reason === `timed_out`,
        i = t instanceof wt ? t.status : null,
        a = v;
      (n &&
        (a =
          _ === 6e5
            ? `workspace_provisioning_timed_out`
            : `account_resolution_timed_out`),
        _t(e, {
          ...h,
          checkpoint: a,
          targetWorkspaceId: i?.workspaceId ?? d ?? void 0,
          severity: `error`,
          step: i?.state,
          durationMs: Date.now() - S,
          retryCount: Math.max(0, g - 1),
          timeoutMs: n ? _ : void 0,
          errorType: t instanceof Error ? t.name : typeof t,
        }),
        jt(
          e,
          {
            checkoutSessionId: r,
            checkoutPlanType: c,
            processorEntity: l,
            checkoutKind: o,
            entryPoint: s,
            sourceSearchParams: u,
          },
          n ? `account_resolution_timeout` : `account_status_missing`,
        ));
    }
    throw t;
  }
}
var Dr, Or, $, kr;
function Ar() {
  return (Ar = e(() => {
    ((Dr = Se()),
      De(),
      mt(),
      ot(),
      Qe(),
      Ye(),
      Fe(),
      Te(),
      G(),
      (Or = H()),
      y(),
      N(),
      x(),
      u(),
      Ne(),
      b(),
      Be(),
      it(),
      I(),
      m(),
      d(),
      z(),
      le(),
      Ht(),
      Gt(),
      Zt(),
      $t(),
      Sr(),
      ir(),
      yt(),
      kt(),
      ($ = W()),
      n(),
      (kr = o({
        title: {
          id: `businessWorkspaceRecovery.title`,
          defaultMessage: `Your workspace needs attention`,
          description: `Heading when a paid Business workspace cannot finish preparing automatically`,
        },
        retryDescription: {
          id: `businessWorkspaceRecovery.retryDescription`,
          defaultMessage: `Your payment succeeded. Try again to finish setting up your workspace without being charged again.`,
          description: `Explains that a retry resumes the same paid checkout`,
        },
        supportDescription: {
          id: `businessWorkspaceRecovery.supportDescription`,
          defaultMessage: `Your payment succeeded, but we need help finishing your workspace setup.`,
          description: `Recovery description when workspace provisioning requires support`,
        },
        unconfirmed: {
          id: `common.somethingWentWrong`,
          defaultMessage: `Something went wrong`,
          description: `Generic unexpected error`,
        },
        retry: {
          id: `businessWorkspaceRecovery.retry`,
          defaultMessage: `Try again`,
          description: `Retry the same paid Business checkout`,
        },
        contactSupport: {
          id: `businessWorkspaceRecovery.support`,
          defaultMessage: `Contact support`,
          description: `Contact support for paid Business workspace setup`,
        },
      })));
  }))();
}
export { Zt as i, Ar as n, Jt as r, Cr as t };
//# sourceMappingURL=page-c8d080f09ed8.js.map
