const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-523bd47ca264.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./checkout-page-c9dde35a8486.js",
      "./business-checkout-a788e1236aa6.js",
      "./types-1360f01f5925.js",
      "./plan-names-c0397f7cf7f2.js",
      "./queries-b1b92c41449e.js",
      "./tax-4921d55430da.js",
      "./checkbox-3b7a9aae2028.js",
      "./checkbox-a29fd55a92ab.css",
      "./billing-pricing-3e016ebd634c.js",
      "./stripe-elements-appearance-56ae51c38e4d.js",
      "./prop-types-1ebacf647ac7.js",
      "./pure-98fbcd3a7769.js",
      "./tax-types-36740eb04fe5.js",
      "./policy-1fcace2828ea.js",
      "./form-options-80f89915d4cc.js",
      "./amount-787342348265.js",
      "./shell-c29543a27c93.js",
      "./shell-d894f9133a06.css",
      "./receipt-9e710275efeb.js",
      "./education-return-7a5de250c921.js",
      "./student-checkout-recovery-65be3cb43c82.js",
      "./return-d30332168b79.js",
      "./secure-form-status-d69769843fcd.js",
      "./elements-options-f94fc1a5c921.js",
      "./checkout-billing-prefill-f2425cb8ba5d.js",
      "./promo-funnel-context-6478ac82d3fa.js",
      "./popover-6fa16a00ff7d.js",
      "./popover-33fff3f58ec9.css",
      "./session-3d8f3afe963f.js",
      "./offer-queries-5d3eb5771e3d.js",
      "./checkout-page-c700c339c737.css",
      "./purchase-page-a678917fa774.js",
      "./dialog-fields-7d55714b8957.js",
      "./one-time-session-f96c0ad93a06.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  IKt as r,
  LKt as i,
  PKt as a,
  Qun as o,
  RKt as s,
  ZRt as c,
} from "./app-shared-122c56612a72.js";
import {
  LWt as l,
  S3t as u,
  aGt as d,
  p8t as f,
} from "./app-initial-69cd8dbddec5.js";
import {
  Kv as p,
  Lv as m,
  Rv as h,
  qv as g,
} from "./app-primary-1a9a7a89414a.js";
import { i as _, n as v } from "./queries-b1b92c41449e.js";
import { n as y, t as b } from "./beacon-renewal-eligibility-6ea1ac57b06e.js";
import { n as x, t as S } from "./renewal-dialog-b948b71db56a.js";
async function C(e, t, n, r, o, c, l = !1) {
  if (!g(e, t, n) || !(o?.() ?? !0)) return !1;
  let u = (await e.queryClient.fetchQuery(v(t))).accounts[t];
  if (!g(e, t, n) || !(o?.() ?? !0) || u == null || !b(u) || i(e, S)) return !1;
  let d,
    f,
    p = !1,
    m = () => {
      (d?.(), f?.());
    };
  (s(e, S, { account: u, accountId: t, onRenewed: r, onClose: m }),
    (d = e.watch((e) => {
      i(e, S) ? (!g(e, t, n) || (!p && !(o?.() ?? !0))) && (a(e, S), m()) : m();
    })),
    (f = c?.(() => {
      p || (a(e, S), m());
    })));
  let h = i(e, S) && (o?.() ?? !0);
  return (h && l && ((p = !0), f?.(), (f = void 0)), h);
}
async function w(e, n, r, c, d) {
  let { scope: f } = e;
  if (
    !g(f, r, c) ||
    !(e.isCurrentPresentation?.() ?? !0) ||
    (n.searchParams.has(`account_id`) && n.searchParams.get(`account_id`) !== r)
  )
    return !1;
  if (n.pathname === `/admin/billing/manage_member_usage_limit`) {
    let t = new URL(l);
    return (
      (t.search = n.search),
      (t.hash = n.hash),
      t.searchParams.set(`workspace_id`, r),
      t.searchParams.set(`account_id`, r),
      h(e, t.href, d)
    );
  }
  let p = (await f.queryClient.fetchQuery(v(r))).accounts[r];
  if (!g(f, r, c) || !(e.isCurrentPresentation?.() ?? !0) || p == null)
    return !1;
  if (n.pathname === `/admin/billing`) {
    if (
      p.account.structure !== `workspace` ||
      p.account.account_user_role !== `account-owner`
    )
      return !1;
    let { CreditCheckoutDialog: l } = await o(
      async () => {
        let { CreditCheckoutDialog: e } = await import(
          `./dialog-523bd47ca264.js`
        );
        return { CreditCheckoutDialog: e };
      },
      __vite__mapDeps([
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37,
        38, 39, 40, 41,
      ]),
      import.meta.url,
    );
    if (!g(f, r, c) || !(e.isCurrentPresentation?.() ?? !0) || i(f, l))
      return !1;
    (n.searchParams.set(`account_id`, r),
      n.searchParams.set(`audience`, `workspace`),
      n.searchParams.set(`return_to`, e.currentPath ?? `/`),
      n.searchParams.set(`source`, `work_home_beacon`));
    try {
      t(f, u, {
        checkoutKind: `standalone_credit`,
        entryPoint: `credit_purchase_modal`,
        surface: `work_home_beacon`,
        checkoutOriginProductExperience: `work`,
        checkoutOriginDeliverySurface: `web`,
      });
    } catch {}
    return new Promise((t) => {
      let o,
        u,
        d = !1,
        p = () => {
          (o?.(), u?.());
        };
      (s(f, l, {
        accountId: r,
        userId: c,
        search: n.search,
        workHomeBeacon: !0,
        onCheckoutPresented: () => {
          let n = g(f, r, c) && (e.isCurrentPresentation?.() ?? !0);
          (n && ((d = !0), u?.(), (u = void 0)), t(n));
        },
        onClose: () => {
          (p(), t(!1));
        },
      }),
        (o = f.watch((n) => {
          i(n, l)
            ? (!g(n, r, c) || (!d && !(e.isCurrentPresentation?.() ?? !0))) &&
              (a(n, l), p(), t(!1))
            : (p(), t(!1));
        })),
        (u = e.onPresentationInvalidated?.(() => {
          d || (a(f, l), p(), t(!1));
        })));
    });
  }
  let m = p.account.plan_type;
  if (
    !b(p) ||
    m == null ||
    ![`go`, `plus`, `prolite`, `pro`, `promax`].includes(m)
  )
    return !1;
  if (
    n.searchParams.get(`open`) === `plan-renew-confirmation` ||
    m === `promax`
  )
    return C(
      f,
      r,
      c,
      void 0,
      e.isCurrentPresentation,
      e.onPresentationInvalidated,
      !0,
    );
  let _ = e.currentPath ?? `/`,
    y = new URL(_, `https://chatgpt.com`);
  return (
    y.searchParams.delete(`open`),
    y.searchParams.set(`highlight_plan`, m),
    y.searchParams.set(`cta_tab`, `personal`),
    m === `pro` && y.searchParams.set(`pro_variant`, `2x`),
    (y.hash = `pricing`),
    (e.isCurrentPresentation?.() ?? !0)
      ? (e.navigate(y.pathname + y.search + y.hash, {
          returnPath: _,
          source: `beacon-banner-plan_renew`,
          defaultTab: `personal`,
          subscriptionRenewalEntry: { accountId: r, userId: c },
        }),
        !0)
      : !1
  );
}
function T() {
  return (T = e(() => {
    (f(), p(), m(), d(), r(), _(), y(), c(), x(), n());
  }))();
}
T();
export { C as openBeaconSubscriptionRenewal, w as openBillingBeaconAction };
//# sourceMappingURL=beacon-actions-ae9fb0d9f6a9.js.map
