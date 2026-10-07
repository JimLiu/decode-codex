const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-6615eae1a200.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./payment-method-display-ffff0d3ecb4f.js",
      "./payment-methods-cafa99dd62be.js",
      "./format-amount-47b203c896a5.js",
      "./queries-89fe9d2a29ee.js",
      "./query-error-5f98ec41192d.js",
      "./stripe-client-5b76b0755c70.js",
      "./pure-98fbcd3a7769.js",
      "./billing-state-8665b37187da.js",
      "./add-method-d8d938fc44f8.js",
      "./stripe-elements-appearance-56ae51c38e4d.js",
      "./prop-types-1ebacf647ac7.js",
      "./secure-form-status-d69769843fcd.js",
      "./policy-1fcace2828ea.js",
      "./form-options-80f89915d4cc.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./add-method-ade5da91188d.css",
      "./edit-method-d73386fef052.js",
      "./edit-method-16c68c1350e0.css",
      "./stripe-payment-confirmation-ff492adf70b6.js",
      "./confirm-subscription-upgrade-79e97dc7fa67.js",
      "./subscription-update-plan-c4639aa28585.js",
      "./delinquent-upgrade-preparation-d2f1bf668d6e.js",
      "./queries-b1b92c41449e.js",
      "./selector-77af68b7ebad.js",
      "./display-114d83666abf.js",
      "./events-4ded23680827.js",
      "./chatgpt_subscription-3c17a9c54ef1.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  GJt as n,
  KJt as r,
  Nin as i,
  Oin as a,
  Qun as o,
  Rin as s,
  TE as c,
  _7t as l,
  cfn as u,
  eln as d,
  f7t as f,
  iOt as p,
  l8 as m,
  lOt as h,
  lkt as g,
  m7t as _,
  mkt as v,
  sfn as y,
  vtt as b,
  wE as x,
  y7t as S,
} from "./app-shared-122c56612a72.js";
import {
  B0t as C,
  G2t as w,
  IWt as ee,
  J2t as T,
  aGt as E,
  eyn as te,
  lWt as ne,
  nZt as D,
  q0t as O,
  tZt as k,
  tyn as A,
  uWt as j,
} from "./app-initial-69cd8dbddec5.js";
import { _y as re, gy as ie } from "./app-primary-1a9a7a89414a.js";
import { n as ae, r as M, t as N } from "./state-e7bcd7b88868.js";
import { n as P, t as F } from "./home-announcement-slot-3d96dbc08657.js";
import { n as I, t as oe } from "./events-4ded23680827.js";
import {
  a as se,
  i as ce,
  n as L,
  o as R,
  r as z,
  s as B,
} from "./state-ca5348b6164e.js";
function V(e) {
  let t = (0, W.c)(25),
    { entries: n, renderSlot: r, trackVisibility: i } = e,
    a = i === void 0 || i,
    { data: o, isLoading: s } = O(),
    c;
  t[0] === o
    ? (c = t[1])
    : ((c =
        o?.structure === `workspace` &&
        o.account_user_role === `account-owner` &&
        h(o.plan_type)
          ? o.id
          : null),
      (t[0] = o),
      (t[1] = c));
  let u = c,
    { data: d, isLoading: f } = l(M, u),
    p;
  t[2] === d
    ? (p = t[3])
    : ((p =
        d?.grace_period_end_timestamp == null
          ? null
          : Date.parse(d.grace_period_end_timestamp)),
      (t[2] = d),
      (t[3] = p));
  let m = T(p),
    g;
  t[4] !== m || t[5] !== d
    ? ((g = N(d, m)), (t[4] = m), (t[5] = d), (t[6] = g))
    : (g = t[6]);
  let _ = g;
  if (n == null) {
    let e;
    return (
      t[7] === _
        ? (e = t[8])
        : ((e = _ == null ? null : (0, K.jsx)(H, { gracePeriodEnd: _ })),
          (t[7] = _),
          (t[8] = e)),
      e
    );
  }
  let v;
  t[9] === _
    ? (v = t[10])
    : ((v = _ == null ? null : (0, K.jsx)(H, { gracePeriodEnd: _ })),
      (t[9] = _),
      (t[10] = v));
  let y = u != null && _ != null,
    b = s || (u != null && f),
    x,
    S,
    C;
  if (
    t[11] !== n ||
    t[12] !== _ ||
    t[13] !== r ||
    t[14] !== v ||
    t[15] !== y ||
    t[16] !== b ||
    t[17] !== a
  ) {
    let e = [{ content: v, isEligible: y, isLoading: b }, ...n];
    ((x = G.Fragment),
      (S = _),
      (C = r?.(e) ?? (0, K.jsx)(F, { entries: e, trackVisibility: a })),
      (t[11] = n),
      (t[12] = _),
      (t[13] = r),
      (t[14] = v),
      (t[15] = y),
      (t[16] = b),
      (t[17] = a),
      (t[18] = x),
      (t[19] = S),
      (t[20] = C));
  } else ((x = t[18]), (S = t[19]), (C = t[20]));
  let w;
  return (
    t[21] !== x || t[22] !== S || t[23] !== C
      ? ((w = (0, K.jsx)(x, { children: C }, S)),
        (t[21] = x),
        (t[22] = S),
        (t[23] = C),
        (t[24] = w))
      : (w = t[24]),
    w
  );
}
function H(e) {
  let t = (0, W.c)(9),
    { gracePeriodEnd: n } = e,
    r = s(),
    a;
  t[0] !== n || t[1] !== r
    ? ((a = r.formatDate(n, { month: `long`, day: `numeric` })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === a
    ? (o = t[4])
    : ((o = (0, K.jsx)(i, {
        id: `codex.workspaceRenewalPaymentBanner.description`,
        defaultMessage: `Update your payment method before {date} to keep access to your workspace`,
        description: `Warning that a Business workspace payment must be updated before {date}, when the grace period ends`,
        values: { date: a },
      })),
      (t[3] = a),
      (t[4] = o));
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, K.jsx)(i, {
        id: `codex.workspaceRenewalPaymentBanner.updatePayment`,
        defaultMessage: `Update payment`,
        description: `Opens workspace billing settings to update the payment method`,
      })),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, K.jsx)(i, {
        id: `codex.workspaceRenewalPaymentBanner.title`,
        defaultMessage: `Workspace renewal failed`,
        description: `Title shown when a Business workspace renewal payment fails`,
      })),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] === o
      ? (u = t[8])
      : ((u = (0, K.jsx)(k, {
          ariaLive: `polite`,
          content: o,
          Icon: ie,
          layout: `warningCallout`,
          onPrimaryCtaClick: U,
          primaryCtaText: c,
          role: `status`,
          stackOnNarrow: !0,
          title: l,
          type: `warning`,
        })),
        (t[7] = o),
        (t[8] = u)),
    u
  );
}
function U(e) {
  A({ event: e, href: ee, initiator: `open_in_browser_bridge` });
}
var W, G, K;
function q() {
  return (q = e(() => {
    ((W = y()),
      f(),
      (G = u()),
      a(),
      C(),
      E(),
      D(),
      te(),
      w(),
      P(),
      re(),
      p(),
      ae(),
      (K = d()));
  }))();
}
function le(e) {
  let t = (0, Y.c)(4),
    { data: n } = O(),
    r = S(g),
    i;
  return (
    t[0] !== n || t[1] !== e || t[2] !== r
      ? ((i =
          n?.structure === `personal` && j(n.plan_type)
            ? (0, Z.jsx)(ue, { ...e, accountId: n.id }, `${r}:${n.id}`)
            : (0, Z.jsx)(V, { ...e })),
        (t[0] = n),
        (t[1] = e),
        (t[2] = r),
        (t[3] = i))
      : (i = t[3]),
    i
  );
}
function ue(e) {
  let t = (0, Y.c)(10),
    { accountId: n, entries: r, renderSlot: i, trackVisibility: a } = e,
    o = a === void 0 || a,
    s = J(n);
  if (r == null) {
    let e;
    return (
      t[0] === s.content
        ? (e = t[1])
        : ((e = (0, Z.jsx)(Z.Fragment, { children: s.content })),
          (t[0] = s.content),
          (t[1] = e)),
      e
    );
  }
  let c = s.isEligible ? `recovery` : `fallback`,
    l;
  t[2] !== s || t[3] !== r || t[4] !== i || t[5] !== o
    ? ((l =
        i?.([s, ...r]) ??
        (0, Z.jsx)(F, { entries: [s, ...r], trackVisibility: o })),
      (t[2] = s),
      (t[3] = r),
      (t[4] = i),
      (t[5] = o),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] !== c || t[8] !== l
      ? ((u = (0, Z.jsx)(X.Fragment, { children: l }, c)),
        (t[7] = c),
        (t[8] = l),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
function de(e) {
  let t = (0, Y.c)(3),
    { accountId: n, children: r } = e,
    i = J(n),
    a;
  return (
    t[0] !== r || t[1] !== i
      ? ((a = r(i)), (t[0] = r), (t[1] = i), (t[2] = a))
      : (a = t[2]),
    a
  );
}
function J(e) {
  let t = (0, Y.c)(16),
    { data: n, isPending: r } = l(B, e),
    i = S(R),
    a;
  t[0] === n
    ? (a = t[1])
    : ((a =
        n?.grace_period_end_timestamp == null
          ? null
          : Date.parse(n.grace_period_end_timestamp)),
      (t[0] = n),
      (t[1] = a));
  let o = T(a),
    s;
  t[2] !== i || t[3] !== o || t[4] !== n
    ? ((s = ce(n, o) && (i == null || o.getTime() > i + 864e5)),
      (t[2] = i),
      (t[3] = o),
      (t[4] = n),
      (t[5] = s))
    : (s = t[5]);
  let c = s,
    u;
  t[6] === c ? (u = t[7]) : ((u = { enabled: c }), (t[6] = c), (t[7] = u));
  let { data: d, isPending: f } = l(se, e, u),
    p = c && d?.recovery_surface === `payment_recovery_banner`,
    m;
  t[8] !== e || t[9] !== p || t[10] !== n
    ? ((m =
        p && n != null
          ? (0, Z.jsx)(fe, { accountId: e, planName: L(n.plan_type) })
          : null),
      (t[8] = e),
      (t[9] = p),
      (t[10] = n),
      (t[11] = m))
    : (m = t[11]);
  let h = m,
    g = r || (c && f),
    _;
  return (
    t[12] !== h || t[13] !== p || t[14] !== g
      ? ((_ = { content: h, isEligible: p, isLoading: g }),
        (t[12] = h),
        (t[13] = p),
        (t[14] = g),
        (t[15] = _))
      : (_ = t[15]),
    _
  );
}
function fe(e) {
  let t = (0, Y.c)(30),
    { accountId: r, planName: a } = e,
    o = _(n),
    { data: s } = O(),
    [c, l] = (0, X.useState)(!1),
    u,
    d;
  (t[0] !== s || t[1] !== o
    ? ((u = () => {
        s != null && I(o, `shown`);
      }),
      (d = [s, o]),
      (t[0] = s),
      (t[1] = o),
      (t[2] = u),
      (t[3] = d))
    : ((u = t[2]), (d = t[3])),
    (0, X.useEffect)(u, d));
  let f;
  t[4] === o
    ? (f = t[5])
    : ((f = () => {
        (o.set(R, Date.now()), l(!1));
      }),
      (t[4] = o),
      (t[5] = f));
  let p = f,
    h;
  t[6] === a
    ? (h = t[7])
    : ((h = (0, Z.jsx)(i, {
        id: `codex.subscriptionPaymentRecovery.banner.title`,
        defaultMessage: `{planName} plan failed to renew`,
        description: `Warning banner for a personal subscriber whose renewal payment failed. planName is their short branded plan name, such as Plus or Pro.`,
        values: { planName: a },
      })),
      (t[6] = a),
      (t[7] = h));
  let g;
  t[8] === a
    ? (g = t[9])
    : ((g = (0, Z.jsx)(i, {
        id: `codex.subscriptionPaymentRecovery.banner.description`,
        defaultMessage: `Update your payment method to continue using ChatGPT {planName}`,
        description: `Recovery banner explaining how a personal subscriber can keep access after a failed renewal. planName is the short branded plan name.`,
        values: { planName: a },
      })),
      (t[8] = a),
      (t[9] = g));
  let v;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Z.jsx)(i, {
        id: `codex.subscriptionPaymentRecovery.banner.review`,
        defaultMessage: `Review payment`,
        description: `Short button in the failed personal renewal banner that opens the invoice and saved payment methods for review before payment.`,
      })),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] === o
    ? (y = t[12])
    : ((y = () => {
        (I(o, `cta_clicked`), l(!0));
      }),
      (t[11] = o),
      (t[12] = y));
  let b;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Z.jsx)(i, {
        id: `codex.subscriptionPaymentRecovery.banner.dismiss`,
        defaultMessage: `Dismiss`,
        description: `Dismisses the personal subscription payment recovery banner for one day without changing the subscription or making a payment.`,
      })),
      (t[13] = b))
    : (b = t[13]);
  let x;
  t[14] !== p || t[15] !== o
    ? ((x = () => {
        (I(o, `dismissed`), p());
      }),
      (t[14] = p),
      (t[15] = o),
      (t[16] = x))
    : (x = t[16]);
  let S;
  t[17] !== h || t[18] !== g || t[19] !== y || t[20] !== x
    ? ((S = (0, Z.jsx)(k, {
        ariaLive: `polite`,
        role: `status`,
        type: `warning`,
        layout: `warningCallout`,
        stackOnNarrow: !0,
        Icon: m,
        title: h,
        content: g,
        primaryCtaText: v,
        onPrimaryCtaClick: y,
        secondaryCtaText: b,
        secondaryCtaColor: `ghost`,
        onSecondaryCtaClick: x,
      })),
      (t[17] = h),
      (t[18] = g),
      (t[19] = y),
      (t[20] = x),
      (t[21] = S))
    : (S = t[21]);
  let C;
  t[22] !== r || t[23] !== p || t[24] !== c || t[25] !== a
    ? ((C = c
        ? (0, Z.jsx)(Q, {
            accountId: r,
            planName: a,
            onClose: p,
            onComplete: p,
          })
        : null),
      (t[22] = r),
      (t[23] = p),
      (t[24] = c),
      (t[25] = a),
      (t[26] = C))
    : (C = t[26]);
  let w;
  return (
    t[27] !== S || t[28] !== C
      ? ((w = (0, Z.jsxs)(Z.Fragment, { children: [S, C] })),
        (t[27] = S),
        (t[28] = C),
        (t[29] = w))
      : (w = t[29]),
    w
  );
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = y()),
      f(),
      (X = u()),
      a(),
      q(),
      v(),
      C(),
      D(),
      b(),
      x(),
      w(),
      ne(),
      P(),
      r(),
      oe(),
      z(),
      (Z = d()),
      t(),
      (Q = c(
        async () =>
          (
            await o(
              async () => {
                let { RecoveryDialog: e } = await import(
                  `./dialog-6615eae1a200.js`
                );
                return { RecoveryDialog: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
              ]),
              import.meta.url,
            )
          ).RecoveryDialog,
      )));
  }))();
}
$();
export {
  de as PersonalPaymentRecoverySource,
  le as SubscriptionPaymentAnnouncement,
};
//# sourceMappingURL=announcement-5e7fdbb6e785.js.map
