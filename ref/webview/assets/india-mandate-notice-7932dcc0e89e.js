import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GJt as n,
  KJt as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  R7t as c,
  Y5t as l,
  ZRt as u,
  cfn as d,
  eOt as f,
  eln as p,
  f7t as m,
  fkt as h,
  i7t as g,
  iOt as _,
  ikt as v,
  m7t as y,
  mkt as b,
  rOt as x,
  sMt as S,
  sfn as C,
  y7t as w,
} from "./app-shared-122c56612a72.js";
import {
  GPt as T,
  lPt as E,
  nZt as D,
  tZt as O,
  uPt as k,
} from "./app-initial-69cd8dbddec5.js";
function A(e) {
  let r = (0, M.c)(14),
    i = y(n),
    a = w(F),
    o = g(),
    s = a?.last_active_subscription.purchase_origin_platform,
    c = a?.entitlement.has_active_subscription,
    l =
      c &&
      (s === `chatgpt_mobile_ios` ||
        s === `sora_mobile_ios` ||
        s === `chatgpt_mobile_android` ||
        s === `partner_managed`),
    u =
      a?.account.structure === `personal` &&
      (((a.account.plan_type ?? `free`) !== `free` &&
        !(c && s === `chatgpt_no_payment_trial`)) ||
        a.account.processor?.a001?.has_customer_object === !0),
    d =
      a?.account.structure === `workspace` &&
      (a.account.plan_type === S.SELF_SERVE_BUSINESS ||
        a.account.plan_type === S.SELF_SERVE_BUSINESS_PROLITE) &&
      a.account.account_user_role === `account-owner`,
    f;
  r[0] !== a || r[1] !== l || r[2] !== d || r[3] !== u
    ? ((f =
        a?.features?.includes(`billing_india_card_mandate_recovery_notice`) &&
        a.can_access_with_session &&
        !a.account.is_deactivated &&
        !l &&
        (u || d)),
      (r[0] = a),
      (r[1] = l),
      (r[2] = d),
      (r[3] = u),
      (r[4] = f))
    : (f = r[4]);
  let p = f,
    m = a?.account.account_id,
    h,
    _;
  if (
    (r[5] !== m || r[6] !== i || r[7] !== p
      ? ((h = () => {
          p &&
            m != null &&
            t(i, E, {
              actionType:
                k.CHATGPT_WEB_INDIA_MANDATE_RECOVERY_NOTICE_ACTION_TYPE_IMPRESSION,
            });
        }),
        (_ = [m, i, p]),
        (r[5] = m),
        (r[6] = i),
        (r[7] = p),
        (r[8] = h),
        (r[9] = _))
      : ((h = r[8]), (_ = r[9])),
    (0, N.useEffect)(h, _),
    !p)
  )
    return null;
  let v;
  return (
    r[10] !== u || r[11] !== o || r[12] !== i
      ? ((v = (0, P.jsx)(j, {
          onOpenBilling: () => {
            (t(i, E, {
              actionType:
                k.CHATGPT_WEB_INDIA_MANDATE_RECOVERY_NOTICE_ACTION_TYPE_BILLING_LINK_CLICKED,
            }),
              u
                ? o(`/settings/billing`)
                : window.location.assign(`/admin/billing`));
          },
        })),
        (r[10] = u),
        (r[11] = o),
        (r[12] = i),
        (r[13] = v))
      : (v = r[13]),
    v
  );
}
function j(e) {
  let t = (0, M.c)(2),
    { onOpenBilling: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, P.jsx)(O, {
          variant: `strip`,
          role: `status`,
          content: (0, P.jsx)(a, {
            id: `codex.indiaMandateRecoveryNotice.description`,
            defaultMessage: `Review your card authorization in Billing and reauthorize if needed. <billing>Open Billing</billing>`,
            description: `Top notice on ChatGPT for users in the India recurring card mandate recovery cohort. Invites them to review their saved card's authorization for future subscription payments, without asserting that another authorization is still needed. The billing tag is a button that opens the current personal account or owned Business workspace's Billing settings. This button only navigates and does not submit bank authorization. Keep the tag within the complete message so translators control word order. Billing is the settings page name.`,
            values: {
              billing: (e) =>
                (0, P.jsx)(i, {
                  className: `inline-flex align-baseline underline`,
                  color: `ghostMuted`,
                  size: `inline`,
                  onClick: n,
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
var M, N, P, F;
function I() {
  return (I = e(() => {
    ((M = C()),
      T(),
      m(),
      (N = d()),
      o(),
      l(),
      x(),
      b(),
      D(),
      s(),
      u(),
      r(),
      _(),
      (P = p()),
      (F = c(n, ({ get: e }) => {
        let t = e(v);
        if (t != null && e(h) === `allowed`) return e(f, t).data?.accounts[t];
      })));
  }))();
}
I();
export { A as IndiaMandateNotice };
//# sourceMappingURL=india-mandate-notice-7932dcc0e89e.js.map
