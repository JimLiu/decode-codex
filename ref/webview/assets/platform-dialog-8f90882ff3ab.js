import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Ey as n,
  Fy as r,
  GS as i,
  KS as a,
  ME as o,
  Nin as s,
  Ny as c,
  Oin as l,
  PE as u,
  Ty as d,
  US as f,
  WS as p,
  YS as m,
  ZS as h,
  eC as g,
  eln as _,
  sfn as v,
  tC as y,
} from "./app-shared-122c56612a72.js";
import { eyn as b, tyn as x } from "./app-initial-69cd8dbddec5.js";
import { r as S, t as C } from "./status-b81aa4e07c7c.js";
function w(e) {
  let n = (0, T.c)(38),
    { account: r, managementSource: l, onClose: u } = e,
    m;
  n[0] === u
    ? (m = n[1])
    : ((m = (e) => {
        e || u();
      }),
      (n[0] = u),
      (n[1] = m));
  let _;
  n[2] === l
    ? (_ = n[3])
    : ((_ = (0, E.jsx)(g, {
        children: (0, E.jsx)(s, {
          id: `settings.consumerBilling.externalManagementTitle`,
          defaultMessage: `{source, select, app_store {Manage your plan in the App Store} google_play_store {Manage your plan on Google Play} other {Plan managed by an external partner}}`,
          description: `Title of the subscription management dialog opened from personal Billing settings. source is the original billing provider: Apple App Store, Google Play, or an external partner.`,
          values: { source: l },
        }),
      })),
      (n[2] = l),
      (n[3] = _));
  let v;
  n[4] === l
    ? (v = n[5])
    : ((v = (0, E.jsx)(t, {
        children: (0, E.jsx)(s, {
          id: `settings.consumerBilling.externalManagementDescription`,
          defaultMessage: `{source, select, app_store {You signed up for ChatGPT through Apple’s App Store. This plan can’t be changed, canceled, or managed on the web. Open the App Store to make changes.} google_play_store {You signed up for ChatGPT through Google Play. This plan can’t be changed, canceled, or managed on the web. Open Google Play to make changes.} other {This plan can’t be changed, renewed, canceled, or managed on the web. Contact the partner you subscribed through to make changes.}}`,
          description: `Explains why a personal ChatGPT subscription must be managed by its original provider. source selects the Apple, Google Play, or external-partner instructions.`,
          values: { source: l },
        }),
      })),
      (n[4] = l),
      (n[5] = v));
  let y;
  n[6] !== _ || n[7] !== v
    ? ((y = (0, E.jsx)(a, {
        children: (0, E.jsx)(i, { title: _, subtitle: v }),
      })),
      (n[6] = _),
      (n[7] = v),
      (n[8] = y))
    : (y = n[8]);
  let b;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, E.jsx)(s, {
        id: `settings.consumerBilling.externalManagementPlan`,
        defaultMessage: `Your plan`,
        description: `Label for the current plan in the external subscription management dialog.`,
      })),
      (n[9] = b))
    : (b = n[9]);
  let S = r.account.plan_type ?? `free`,
    w;
  n[10] === S
    ? (w = n[11])
    : ((w = (0, E.jsx)(c, { label: b, control: (0, E.jsx)(C, { plan: S }) })),
      (n[10] = S),
      (n[11] = w));
  let D;
  n[12] === l
    ? (D = n[13])
    : ((D = (0, E.jsx)(s, {
        id: `settings.consumerBilling.externalManagementProviderLabel`,
        defaultMessage: `{source, select, partner_managed {Managed by} other {Signed up through}}`,
        description: `Label beside the original subscription provider in the management dialog. Partner subscriptions use Managed by; store purchases use Signed up through.`,
        values: { source: l },
      })),
      (n[12] = l),
      (n[13] = D));
  let O;
  n[14] === l
    ? (O = n[15])
    : ((O = (0, E.jsx)(s, {
        id: `settings.consumerBilling.externalManagementProvider`,
        defaultMessage: `{source, select, app_store {App Store} google_play_store {Google Play Store} other {External partner}}`,
        description: `Value identifying the provider responsible for managing the user's subscription in the external-management dialog.`,
        values: { source: l },
      })),
      (n[14] = l),
      (n[15] = O));
  let k;
  n[16] !== D || n[17] !== O
    ? ((k = (0, E.jsx)(c, { label: D, control: O })),
      (n[16] = D),
      (n[17] = O),
      (n[18] = k))
    : (k = n[18]);
  let A;
  n[19] !== k || n[20] !== w
    ? ((A = (0, E.jsx)(a, { children: (0, E.jsxs)(d, { children: [w, k] }) })),
      (n[19] = k),
      (n[20] = w),
      (n[21] = A))
    : (A = n[21]);
  let j = l === `partner_managed` ? `primary` : `secondary`,
    M;
  n[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, E.jsx)(s, {
        id: `settings.consumerBilling.externalManagementClose`,
        defaultMessage: `Close`,
        description: `Closes the external subscription management dialog without changing the plan.`,
      })),
      (n[22] = M))
    : (M = n[22]);
  let N;
  n[23] !== u || n[24] !== j
    ? ((N = (0, E.jsx)(o, {
        type: `button`,
        color: j,
        onClick: u,
        children: M,
      })),
      (n[23] = u),
      (n[24] = j),
      (n[25] = N))
    : (N = n[25]);
  let P;
  n[26] === l
    ? (P = n[27])
    : ((P =
        l === `partner_managed`
          ? null
          : (0, E.jsx)(o, {
              color: `primary`,
              type: `button`,
              onClick: (e) =>
                x({
                  event: e,
                  href:
                    l === `app_store`
                      ? `https://apps.apple.com/account/subscriptions`
                      : `https://play.google.com/store/account/subscriptions`,
                  initiator: `open_in_browser_bridge`,
                  openTarget: `external-browser`,
                }),
              children: (0, E.jsx)(s, {
                id: `settings.consumerBilling.openSubscriptionStore`,
                defaultMessage: `{source, select, app_store {Open App Store} other {Open Google Play}}`,
                description: `Opens the user's subscriptions page with the original Apple or Google billing provider in a new browser tab.`,
                values: { source: l },
              }),
            })),
      (n[26] = l),
      (n[27] = P));
  let F;
  n[28] !== N || n[29] !== P
    ? ((F = (0, E.jsx)(a, { children: (0, E.jsxs)(p, { children: [N, P] }) })),
      (n[28] = N),
      (n[29] = P),
      (n[30] = F))
    : (F = n[30]);
  let I;
  n[31] !== A || n[32] !== F || n[33] !== y
    ? ((I = (0, E.jsxs)(f, { children: [y, A, F] })),
      (n[31] = A),
      (n[32] = F),
      (n[33] = y),
      (n[34] = I))
    : (I = n[34]);
  let L;
  return (
    n[35] !== m || n[36] !== I
      ? ((L = (0, E.jsx)(h, { open: !0, onOpenChange: m, children: I })),
        (n[35] = m),
        (n[36] = I),
        (n[37] = L))
      : (L = n[37]),
    L
  );
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = v()), l(), u(), y(), m(), b(), r(), n(), S(), (E = _()));
  }))();
}
D();
export { w as SubscriptionPlatformDialog };
//# sourceMappingURL=platform-dialog-8f90882ff3ab.js.map
