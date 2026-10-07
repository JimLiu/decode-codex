import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  TE as i,
  _7t as a,
  cfn as o,
  eln as s,
  f7t as c,
  iOt as l,
  lOt as u,
  lkt as d,
  mkt as f,
  sfn as p,
  wE as m,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import {
  B0t as g,
  G2t as _,
  IWt as v,
  J2t as y,
  aGt as b,
  ajt as x,
  bjt as S,
  eyn as C,
  lWt as w,
  nZt as T,
  q0t as E,
  tZt as D,
  tyn as O,
  uWt as k,
} from "./app-initial-69cd8dbddec5.js";
import {
  _y as A,
  gy as j,
  vy as M,
  yy as N,
} from "./app-primary-1a9a7a89414a.js";
import { n as P, r as F, t as I } from "./state-e7bcd7b88868.js";
function L(e) {
  let t = (0, V.c)(17),
    {
      entries: n,
      fallbackContent: r,
      renderSlot: i,
      renderCandidates: a,
      trackVisibility: o,
    } = e,
    s = o === void 0 || o,
    c;
  t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i || t[4] !== s
    ? ((c = (e) => {
        let [t] = e,
          o = [{ ...t, id: `workspace-renewal-payment` }, ...(n ?? [])];
        return (0, U.jsx)(U.Fragment, {
          children:
            i?.(o) ??
            (0, U.jsx)(M, {
              entries: o,
              renderCandidates: a,
              fallbackContent: r,
              trackVisibility: s,
            }),
        });
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = i),
      (t[4] = s),
      (t[5] = c))
    : (c = t[5]);
  let l = c,
    { data: u, isLoading: f } = E(),
    p = h(d);
  if ((u != null || !f) && !(u?.structure === `personal` && k(u.plan_type))) {
    let e;
    return (
      t[6] === l
        ? (e = t[7])
        : ((e = (0, U.jsx)(R, { renderPayment: l })), (t[6] = l), (t[7] = e)),
      e
    );
  }
  let m;
  t[8] === l
    ? (m = t[9])
    : ((m = l([{ content: null, isEligible: !1, isLoading: !0 }])),
      (t[8] = l),
      (t[9] = m));
  let g;
  t[10] !== u || t[11] !== l || t[12] !== p
    ? ((g =
        u == null
          ? l([{ content: null, isEligible: !1, isLoading: !0 }])
          : (0, U.jsx)(
              W,
              { accountId: u.id, children: (e) => l([e]) },
              `${p}:${u.id}`,
            )),
      (t[10] = u),
      (t[11] = l),
      (t[12] = p),
      (t[13] = g))
    : (g = t[13]);
  let _;
  return (
    t[14] !== m || t[15] !== g
      ? ((_ = (0, U.jsx)(H.Suspense, { fallback: m, children: g })),
        (t[14] = m),
        (t[15] = g),
        (t[16] = _))
      : (_ = t[16]),
    _
  );
}
function R(e) {
  let t = (0, V.c)(3),
    { renderPayment: n } = e,
    r = z(),
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = n([r])), (t[0] = r), (t[1] = n), (t[2] = i))
      : (i = t[2]),
    i
  );
}
function z() {
  let e = (0, V.c)(21),
    n = r(),
    { data: i, isLoading: o } = E(),
    s;
  e[0] === i
    ? (s = e[1])
    : ((s =
        i?.structure === `workspace` &&
        i.account_user_role === `account-owner` &&
        u(i.plan_type)
          ? i.id
          : null),
      (e[0] = i),
      (e[1] = s));
  let c = s,
    { data: l, isLoading: d } = a(F, c),
    f;
  e[2] === l
    ? (f = e[3])
    : ((f =
        l?.grace_period_end_timestamp == null
          ? null
          : Date.parse(l.grace_period_end_timestamp)),
      (e[2] = l),
      (e[3] = f));
  let p = y(f),
    m,
    h,
    g,
    _,
    v;
  if (
    e[4] !== c ||
    e[5] !== n ||
    e[6] !== o ||
    e[7] !== d ||
    e[8] !== p ||
    e[9] !== l
  ) {
    let r = I(l, p);
    ((m = `workspace-renewal-payment`),
      (h = r),
      (g = c != null && r != null),
      (_ = o || (c != null && d)),
      (v =
        r == null
          ? null
          : (0, U.jsx)(D, {
              ariaLive: `polite`,
              content: (0, U.jsx)(t, {
                id: `codex.workspaceRenewalPaymentBanner.description`,
                defaultMessage: `Update your payment method before {date} to keep access to your workspace`,
                description: `Warning that a Business workspace payment must be updated before {date}, when the grace period ends`,
                values: {
                  date: n.formatDate(r, { month: `long`, day: `numeric` }),
                },
              }),
              Icon: j,
              layout: `warningCallout`,
              onPrimaryCtaClick: B,
              primaryCtaText: (0, U.jsx)(t, {
                id: `codex.workspaceRenewalPaymentBanner.updatePayment`,
                defaultMessage: `Update payment`,
                description: `Opens workspace billing settings to update the payment method`,
              }),
              role: `status`,
              stackOnNarrow: !0,
              title: (0, U.jsx)(t, {
                id: `codex.workspaceRenewalPaymentBanner.title`,
                defaultMessage: `Workspace renewal failed`,
                description: `Title shown when a Business workspace renewal payment fails`,
              }),
              type: `warning`,
            })),
      (e[4] = c),
      (e[5] = n),
      (e[6] = o),
      (e[7] = d),
      (e[8] = p),
      (e[9] = l),
      (e[10] = m),
      (e[11] = h),
      (e[12] = g),
      (e[13] = _),
      (e[14] = v));
  } else ((m = e[10]), (h = e[11]), (g = e[12]), (_ = e[13]), (v = e[14]));
  let b;
  return (
    e[15] !== m || e[16] !== h || e[17] !== g || e[18] !== _ || e[19] !== v
      ? ((b = {
          id: m,
          gracePeriodEnd: h,
          isEligible: g,
          isLoading: _,
          content: v,
        }),
        (e[15] = m),
        (e[16] = h),
        (e[17] = g),
        (e[18] = _),
        (e[19] = v),
        (e[20] = b))
      : (b = e[20]),
    b
  );
}
function B(e) {
  O({ event: e, href: v, initiator: `open_in_browser_bridge` });
}
var V, H, U, W;
function G() {
  return (G = e(() => {
    ((V = p()),
      x(),
      c(),
      (H = o()),
      n(),
      N(),
      P(),
      f(),
      g(),
      b(),
      T(),
      C(),
      m(),
      _(),
      w(),
      A(),
      l(),
      (U = s()),
      (W = i(S, {
        suspendToParent: !0,
        errorFallback: ({ children: e }) =>
          e({ content: null, isEligible: !1, isLoading: !1 }),
      })));
  }))();
}
export { G as n, L as t };
//# sourceMappingURL=workspace-renewal-payment-d17da5ff2ad7.js.map
