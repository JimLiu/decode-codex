const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./chatgpt-token-auth.browser-9f4ab1381ceb.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  B5t as r,
  Bvt as i,
  FE as a,
  FG as o,
  GJt as s,
  Gvt as c,
  HMt as l,
  IE as u,
  KJt as d,
  ME as f,
  Nin as p,
  Oin as m,
  PE as h,
  PG as g,
  Qun as _,
  Rin as v,
  S0t as y,
  VMt as b,
  Y5t as x,
  ZRt as S,
  a7t as ee,
  bE as C,
  cdn as w,
  cfn as T,
  dYt as E,
  eln as te,
  f7t as ne,
  gtt as D,
  i7t as O,
  jjt as k,
  kjt as A,
  ldn as j,
  m7t as M,
  n7t as N,
  qMt as P,
  sfn as re,
  t7t as F,
  uYt as I,
  vYt as L,
  vtt as R,
  xE as z,
} from "./app-shared-122c56612a72.js";
import {
  Bwt as B,
  CTt as ie,
  Dtt as ae,
  Dw as V,
  GPt as H,
  Ott as oe,
  Ow as se,
  UNt as ce,
  Vwt as le,
  dF as ue,
  dTt as U,
  fF as de,
  iTt as fe,
} from "./app-initial-69cd8dbddec5.js";
import { Xs as pe, Zs as me } from "./app-primary-1a9a7a89414a.js";
import {
  _ as he,
  a as W,
  p as ge,
  s as _e,
} from "./business-checkout-a788e1236aa6.js";
import { n as ve, t as ye } from "./billing-pricing-3e016ebd634c.js";
import {
  C as be,
  a as G,
  c as xe,
  d as Se,
  g as Ce,
  h as we,
  i as K,
  o as Te,
  r as Ee,
  u as De,
  x as Oe,
} from "./telemetry-5dfac150ac3f.js";
import {
  i as ke,
  m as Ae,
  p as je,
  r as Me,
} from "./checkout-page-c9dde35a8486.js";
import {
  a as Ne,
  i as Pe,
  r as Fe,
} from "./promo-funnel-context-6478ac82d3fa.js";
async function Ie({
  scope: e,
  accountId: t,
  account: n,
  request: r,
  statsig: a,
  isDark: o,
  cancelUrl: s,
  attemptId: c,
  signal: l,
}) {
  (l.throwIfAborted(), Pe(e, t, r, n));
  let u = await ue(`chatgpt_checkout`);
  l.throwIfAborted();
  let d = ie(r, {
      isServerOwnedModeEnabled: () => a.checkGate(`2065253865`),
      isCustomModeEnabled: (e) => b(a, `3950229590`).get(e, !0),
    }),
    f = await i.safePost(`/payments/checkout`, {
      requestBody: {
        ...r,
        checkout_ui_mode: d,
        team_plan_data: _e(r, {
          checkoutUiMode: d,
          isPremiumSeatsEnabled: () => a.checkGate(`1445075732`),
          getConfiguredDefaultSeats: () =>
            a.getLayer(`1945869247`).get(`default_seat_count`, void 0),
          getConfiguredSeatQuantities: () =>
            a.getLayer(`1945869247`).get(`default_seat_quantities`, void 0),
        }),
        checkout_appearance: o ? `dark` : `light`,
        cancel_url: s,
        purchase_attempt_id: c,
      },
      additionalHeaders: u,
      signal: l,
    });
  if (
    (l.throwIfAborted(),
    !(`tag` in f && f.tag === `custom_checkout_session`) && f.url == null)
  )
    throw Error(`Checkout URL unavailable`);
  return (Ne(t, r, n), f);
}
function q() {
  return (q = e(() => {
    (he(), U(), de(), c(), l(), Fe());
  }))();
}
async function Le({ accountId: e, durable: t, signal: n }) {
  let r = { additionalHeaders: { "ChatGPT-Account-ID": e, [y]: e }, signal: n },
    a = null,
    o = !1;
  if (t) {
    let e = await i
      .safeGet(`/accounts/business_workspace_provisioning`, {
        ...r,
        parameters: { query: { wait_ms: 0 } },
        signal: AbortSignal.any([n, AbortSignal.timeout(xe)]),
      })
      .then(De)
      .catch((e) => {
        if (e instanceof A && e.status === 404) return null;
        throw e;
      });
    n.throwIfAborted();
    let t = await ze(),
      s = t.getBrowserChatGptAuthSnapshot(),
      c =
        s == null ? void 0 : t.readChatGptTokenClaims(s.accessToken)?.accountId;
    if (e != null && (e.state !== `succeeded` || e.workspaceId !== c)) {
      let t = new URLSearchParams({
        durable_business_checkout: `true`,
        stripe_session_id: e.checkoutSessionId,
        processor_entity: e.processorEntity,
      });
      if (
        (e.workspaceId != null && t.set(`account_id`, e.workspaceId),
        (a = `/payments/success-team?${t}`),
        (o = e.state === `succeeded`),
        !o)
      )
        return { pendingWorkspace: void 0, resumeUrl: a, completed: o };
    }
  }
  let s = await i.safeGet(`/accounts/pending_team_workspace`, r).catch(() => {
    n.throwIfAborted();
  });
  return {
    pendingWorkspace: s?.status === `completed` ? void 0 : s,
    resumeUrl: a,
    completed: o,
  };
}
async function Re({
  scope: e,
  statsig: n,
  accountId: r,
  userId: a,
  pendingWorkspace: o,
  search: s,
  locationKey: c,
  navigationType: l,
  cancelUrl: u,
  isDark: d,
  attemptId: f,
  signal: p,
}) {
  let m = Date.now(),
    h = { additionalHeaders: { "ChatGPT-Account-ID": r, [y]: r }, signal: p },
    g = new URLSearchParams(s);
  o ??
    (e.queryClient.prefetchQuery({
      queryKey: [`business-workspace-signup-receipt`, a, r, f],
      queryFn: async () => {
        K(e, {
          checkpoint: `pending_workspace_save_started`,
          flow: `standard_business`,
          step: `configure-plan`,
        });
        try {
          (await i.safePost(`/accounts/pending_team_workspace`, {
            additionalHeaders: h.additionalHeaders,
            signal: AbortSignal.timeout(3e4),
            requestBody: {
              step_name: `configure-plan`,
              query_params: s,
              user_segment: `v1`,
            },
          }),
            K(e, {
              checkpoint: `pending_workspace_saved`,
              flow: `standard_business`,
              durationMs: Date.now() - m,
            }));
        } catch (t) {
          (G(e, {
            checkpoint: `pending_workspace_save_failed`,
            flow: `standard_business`,
            severity: `error`,
            durationMs: Date.now() - m,
            errorType: t instanceof Error ? t.name : typeof t,
          }),
            j.warning(`Failed to save pending Business workspace`, {
              safe: {},
              sensitive: { error: t },
            }));
        }
        return !0;
      },
      staleTime: 1 / 0,
      retry: !1,
    }),
    p.throwIfAborted());
  let _ = !1,
    v = !1,
    x = setTimeout(() => {
      !_ &&
        !p.aborted &&
        G(e, {
          checkpoint: `checkout_dependencies_timed_out`,
          flow: `standard_business`,
          severity: `warning`,
          durationMs: Date.now() - m,
          timeoutMs: 1e4,
        });
    }, 1e4);
  try {
    let s = n.getContext().user.country,
      y = g.get(`country_code`),
      x = y && le(y) ? y : s,
      S = x && le(x) ? x : `US`,
      [ee, C] = await Promise.all([
        i.safeGet(`/accounts/check/{version}`, {
          ...h,
          parameters: { path: { version: `v4-2023-04-27` } },
        }),
        ye({
          country: S,
          signal: p,
          isPricingEnabled: (e) => n.getLayer(`3768341700`).get(e, !1),
        }).catch((t) => {
          throw (
            G(e, {
              checkpoint: `checkout_pricing_config_failed`,
              flow: `standard_business`,
              severity: `error`,
              durationMs: Date.now() - m,
              errorType: t instanceof Error ? t.name : typeof t,
            }),
            t
          );
        }),
      ]),
      w = ee.accounts[r];
    if (
      w == null ||
      w.account.account_user_id !== `${a}__${r}` ||
      w.account.is_deactivated === !0 ||
      w.can_access_with_session === !1
    )
      throw Error(`Business checkout account is unavailable`);
    let T = C.currency_config.symbol_code;
    if (!T || !J(T)) throw Error(`Business checkout currency is unavailable`);
    let E = { country: S, currency: T },
      te = b(n, `3573128711`, { disableExposureLog: !0 }).get(`enabled`, !1),
      ne =
        w.entitlement.has_active_subscription === !0 &&
        w.last_active_subscription.purchase_origin_platform !==
          `chatgpt_no_payment_trial` &&
        (!te || w.account.structure === `personal`),
      D = w.entitlement.billing_currency ?? `USD`,
      O = C.currency_config.business_currency_override;
    if (ne && D !== T) {
      if (!J(D)) throw Error(`Subscription billing currency is unavailable`);
      E = { currency: D };
    } else
      typeof O == `string` &&
        J(O) &&
        b(n, `2658206886`).get(`is_business_currency_override_enabled`, !1) &&
        (E = { country: S, currency: O });
    (E.country !== S || E.currency !== T) &&
      (await ye({
        country: E.country ?? void 0,
        currency: E.currency ?? void 0,
        signal: p,
        isPricingEnabled: (e) => n.getLayer(`3768341700`).get(e, !1),
      }));
    let k =
        g.get(`promo_campaign`) ??
        new URLSearchParams(o?.query_params ?? ``).get(`promo_campaign`),
      A = k
        ? await i.safeGet(`/promo_campaign/check_coupon`, {
            ...h,
            parameters: {
              query: { coupon: k, is_coupon_from_query_param: !0 },
            },
          })
        : null,
      j = g.get(`selectedPlan`) === `year` ? W.ANNUAL : W.FLEXIBLE,
      M = w.eligible_promo_campaigns?.team?.id,
      N = !k && M && !M.startsWith(`resurrection-discount-v1-`) ? M : void 0,
      P = A?.coupon ?? N,
      re =
        w.account.plan_type === `free_workspace`
          ? await i.safeGet(`/accounts/{account_id}/users`, {
              ...h,
              parameters: {
                path: { account_id: r },
                query: { limit: 1, offset: 0 },
              },
            })
          : null,
      F = ge({
        isFreeWorkspace: w.account.plan_type === `free_workspace`,
        workspaceMemberCount: re?.total,
      }),
      I = Number.parseInt(g.get(`numSeats`) ?? ``, 10),
      L = Math.max(
        o?.seat_quantity ?? (Number.isNaN(I) ? F.defaultSeats : I),
        F.minimumSeats,
      );
    (p.throwIfAborted(), (_ = !0));
    let R = (await ze()).getBrowserChatGptAuthSnapshot();
    if ((p.throwIfAborted(), R?.userId !== a || R.accountId !== r))
      throw new DOMException(`Checkout owner changed`, `AbortError`);
    let z = [`business-workspace-signup-visit`, a, r, f];
    if (e.queryClient.getQueryData(z) !== !0) {
      let r = g.get(`referrer`) || document.referrer;
      (t(
        e,
        ce,
        {
          ...ae(r, R?.accountId ?? null, R?.computeResidency ?? null),
          checkpoint: `signup_step_viewed`,
          flow: `standard_business`,
          entryPoint: `team_direct_signup`,
          step: `configure-plan`,
          initialStep:
            o?.step_name === `configure-plan` ? `configure-plan` : void 0,
        },
        void 0,
        (e) => {
          se(
            n,
            `chatgpt_account_payment_team_direct_sign_up_flow`,
            {
              ...Ce(w),
              referrer: r,
              initialTab: o?.step_name,
              currentTab: `configure-plan`,
              locationKey: c,
              navigationType: l,
              initialCountrySelectorCountry: y ?? S,
              selectedCountry: E.country ?? ``,
              selectedCurrency: E.currency ?? ``,
              userCountry: s ?? ``,
            },
            void 0,
            { eventId: e },
          );
        },
      ),
        e.queryClient.setQueryData(z, !0));
    }
    K(e, {
      checkpoint: `checkout_dependencies_ready`,
      flow: `standard_business`,
      durationMs: Date.now() - m,
      seatCount: L,
      hasPromo: P != null,
    });
    let B = document.referrer,
      ie = {
        planType: `team`,
        ...Ce(w),
        referrer: B,
        checkout_origin_product_experience: `work`,
        checkout_origin_delivery_surface: `web`,
      };
    t(
      e,
      ce,
      {
        ...ae(B, R?.accountId ?? null, R?.computeResidency ?? null),
        checkpoint: `checkout_started`,
        flow: `standard_business`,
        seatCount: L,
        billingCountry: E.country ?? void 0,
        priceInterval: j,
      },
      void 0,
      (e) => {
        Te(n, `Account Pay: Payment Checkout Clicked`, ie, e);
      },
    );
    let V = {
        entry_point: `team_direct_signup`,
        plan_name: `chatgptteamplan`,
        checkout_ui_mode: `custom`,
        team_plan_data: {
          workspace_name: o?.workspace_name ?? ``,
          price_interval: j,
          seat_quantity: L,
        },
        billing_details: E,
        ...(j === W.FLEXIBLE && P
          ? {
              promo_campaign: {
                promo_campaign_id: P,
                is_coupon_from_query_param: A != null,
              },
            }
          : {}),
      },
      H = await Ie({
        scope: e,
        accountId: r,
        account: w,
        request: V,
        statsig: n,
        isDark: d,
        cancelUrl: u,
        attemptId: f,
        signal: p,
      });
    return (
      (v = !0),
      K(e, {
        checkpoint: `checkout_session_created`,
        flow: `standard_business`,
        checkoutSessionId:
          `checkout_session_id` in H ? H.checkout_session_id : void 0,
        durationMs: Date.now() - m,
        seatCount: L,
        priceInterval: j,
      }),
      { session: H, request: V }
    );
  } catch (t) {
    if (!p.aborted) {
      let n = `checkout_start_failed`;
      (v
        ? (n = `checkout_navigation_failed`)
        : _ && (n = `checkout_creation_failed`),
        G(e, {
          checkpoint: n,
          flow: `standard_business`,
          severity: `error`,
          durationMs: Date.now() - m,
          errorType: t instanceof Error ? t.name : typeof t,
        }),
        j.warning(`Failed to prepare Business workspace checkout`, {
          safe: {},
          sensitive: { error: t },
        }));
    }
    throw t;
  } finally {
    clearTimeout(x);
  }
}
function ze() {
  return _(
    () => import(`./chatgpt-token-auth.browser-9f4ab1381ceb.js`),
    __vite__mapDeps([0, 1, 2, 3]),
    import.meta.url,
  );
}
function J(e) {
  return Number.isFinite(fe(e));
}
function Be() {
  return (Be = e(() => {
    (he(),
      U(),
      B(),
      H(),
      L(),
      oe(),
      c(),
      S(),
      V(),
      l(),
      w(),
      k(),
      ve(),
      q(),
      we(),
      Se(),
      Ee(),
      n());
  }))();
}
function Ve() {
  let e = (0, X.c)(9),
    { userId: t, accountId: n, isLoading: i } = o(),
    a = N();
  if (!i && t == null) {
    let t = `${a.pathname}${a.search}`,
      n;
    e[0] === t
      ? (n = e[1])
      : ((n = new URLSearchParams({ next: t })), (e[0] = t), (e[1] = n));
    let i = `/auth/login?${n}`,
      o;
    return (
      e[2] === i
        ? (o = e[3])
        : ((o = (0, Q.jsx)(r, { to: i, replace: !0 })), (e[2] = i), (e[3] = o)),
      o
    );
  }
  if (t == null || n == null) {
    let t;
    return (
      e[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Q.jsx)(pe, {})), (e[4] = t))
        : (t = e[4]),
      t
    );
  }
  let s = `${t}:${n}`,
    c;
  return (
    e[5] !== n || e[6] !== s || e[7] !== t
      ? ((c = (0, Q.jsx)(He, { userId: t, accountId: n }, s)),
        (e[5] = n),
        (e[6] = s),
        (e[7] = t),
        (e[8] = c))
      : (c = e[8]),
    c
  );
}
function He(e) {
  let t = (0, X.c)(37),
    { userId: n, accountId: i } = e,
    a = P(),
    o = N(),
    s = O(),
    [c, l] = (0, Z.useState)(null),
    u;
  t[0] === a
    ? (u = t[1])
    : ((u = a
        .getLayer(`550361471`)
        .get(`durable_workspace_onboarding_enabled`, !1)),
      (t[0] = a),
      (t[1] = u));
  let d = u,
    f;
  t[2] !== i || t[3] !== d || t[4] !== n
    ? ((f = [`business-workspace-signup`, n, i, d]),
      (t[2] = i),
      (t[3] = d),
      (t[4] = n),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] !== i || t[7] !== d
    ? ((p = (e) => {
        let { signal: t } = e;
        return Le({ accountId: i, durable: d, signal: t });
      }),
      (t[6] = i),
      (t[7] = d),
      (t[8] = p))
    : (p = t[8]);
  let m;
  t[9] !== f || t[10] !== p
    ? ((m = {
        queryKey: f,
        queryFn: p,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (t[9] = f),
      (t[10] = p),
      (t[11] = m))
    : (m = t[11]);
  let { data: h, error: g, refetch: _ } = E(m);
  if (g != null) {
    let e;
    return (
      t[12] === _
        ? (e = t[13])
        : ((e = (0, Q.jsx)(Y, {
            onRetry: () => {
              _();
            },
          })),
          (t[12] = _),
          (t[13] = e)),
      e
    );
  }
  if (h == null) {
    let e;
    return (
      t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(Y, {})), (t[14] = e))
        : (e = t[14]),
      e
    );
  }
  if (h.resumeUrl != null && !h.completed) {
    let e;
    return (
      t[15] === h.resumeUrl
        ? (e = t[16])
        : ((e = (0, Q.jsx)(r, { to: h.resumeUrl, replace: !0 })),
          (t[15] = h.resumeUrl),
          (t[16] = e)),
      e
    );
  }
  if (h.resumeUrl != null && c !== h.resumeUrl) {
    let e;
    t[17] !== h.resumeUrl || t[18] !== s
      ? ((e = () => {
          s(h.resumeUrl ?? `/`);
        }),
        (t[17] = h.resumeUrl),
        (t[18] = s),
        (t[19] = e))
      : (e = t[19]);
    let n;
    t[20] === h.resumeUrl
      ? (n = t[21])
      : ((n = () => l(h.resumeUrl)), (t[20] = h.resumeUrl), (t[21] = n));
    let r;
    t[22] === s
      ? (r = t[23])
      : ((r = () => {
          s(`/`);
        }),
        (t[22] = s),
        (t[23] = r));
    let i;
    return (
      t[24] !== e || t[25] !== n || t[26] !== r
        ? ((i = (0, Q.jsx)(Ge, { onResume: e, onCreate: n, onClose: r })),
          (t[24] = e),
          (t[25] = n),
          (t[26] = r),
          (t[27] = i))
        : (i = t[27]),
      i
    );
  }
  let v;
  if (t[28] !== h.pendingWorkspace?.query_params || t[29] !== o.search) {
    v = new URLSearchParams(o.search);
    for (let [e, t] of new URLSearchParams(
      h.pendingWorkspace?.query_params ?? ``,
    ))
      e !== `step` && !v.get(e) && v.set(e, t);
    (v.set(`step`, `configure-plan`),
      (t[28] = h.pendingWorkspace?.query_params),
      (t[29] = o.search),
      (t[30] = v));
  } else v = t[30];
  let y = `?${v}`;
  if (y !== o.search) {
    let e = `${o.pathname}${y}`,
      n;
    return (
      t[31] === e
        ? (n = t[32])
        : ((n = (0, Q.jsx)(r, { to: e, replace: !0 })),
          (t[31] = e),
          (t[32] = n)),
      n
    );
  }
  let b;
  return (
    t[33] !== i || t[34] !== h.pendingWorkspace || t[35] !== n
      ? ((b = (0, Q.jsx)(Ue, {
          userId: n,
          accountId: i,
          pendingWorkspace: h.pendingWorkspace,
        })),
        (t[33] = i),
        (t[34] = h.pendingWorkspace),
        (t[35] = n),
        (t[36] = b))
      : (b = t[36]),
    b
  );
}
function Ue(e) {
  let t = (0, X.c)(31),
    { userId: n, accountId: i, pendingWorkspace: a } = e,
    o = M(s),
    c = P(),
    l = N(),
    u = ee(),
    d = F(`${l.pathname}${l.search}`),
    f = z(),
    [p] = (0, Z.useState)(We),
    m;
  t[0] !== i || t[1] !== p || t[2] !== n
    ? ((m = [`business-workspace-auto-checkout`, n, i, p]),
      (t[0] = i),
      (t[1] = p),
      (t[2] = n),
      (t[3] = m))
    : (m = t[3]);
  let h;
  t[4] !== i ||
  t[5] !== p ||
  t[6] !== d ||
  t[7] !== f ||
  t[8] !== l.key ||
  t[9] !== l.search ||
  t[10] !== u ||
  t[11] !== a ||
  t[12] !== o ||
  t[13] !== c ||
  t[14] !== n
    ? ((h = async (e) => {
        let { signal: t } = e,
          r = await Re({
            scope: o,
            statsig: c,
            accountId: i,
            userId: n,
            pendingWorkspace: a,
            search: l.search,
            locationKey: l.key,
            navigationType: u,
            cancelUrl: new URL(d, window.location.origin).href,
            isDark: !!f,
            attemptId: p,
            signal: t,
          });
        return (t.throwIfAborted(), Ae(o, r.session, r.request, l.search), r);
      }),
      (t[4] = i),
      (t[5] = p),
      (t[6] = d),
      (t[7] = f),
      (t[8] = l.key),
      (t[9] = l.search),
      (t[10] = u),
      (t[11] = a),
      (t[12] = o),
      (t[13] = c),
      (t[14] = n),
      (t[15] = h))
    : (h = t[15]);
  let g;
  t[16] !== m || t[17] !== h
    ? ((g = {
        queryKey: m,
        queryFn: h,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (t[16] = m),
      (t[17] = h),
      (t[18] = g))
    : (g = t[18]);
  let { data: _, error: v, refetch: y } = E(g);
  if (_ != null) {
    let { session: e, request: n } = _;
    if (`tag` in e && e.tag === `custom_checkout_session`) {
      let i = `/checkout/${e.processor_entity}/${e.checkout_session_id}${l.search}`,
        a;
      t[19] === n
        ? (a = t[20])
        : ((a = { checkoutRequest: n }), (t[19] = n), (t[20] = a));
      let o = a,
        s;
      return (
        t[21] !== i || t[22] !== o
          ? ((s = (0, Q.jsx)(r, { to: i, state: o, replace: !0 })),
            (t[21] = i),
            (t[22] = o),
            (t[23] = s))
          : (s = t[23]),
        s
      );
    }
    if (e.url != null) {
      let n;
      return (
        t[24] === e.url
          ? (n = t[25])
          : ((n = (0, Q.jsx)(Me, { url: e.url })),
            (t[24] = e.url),
            (t[25] = n)),
        n
      );
    }
  }
  let b;
  t[26] !== v || t[27] !== y
    ? ((b =
        v == null
          ? void 0
          : () => {
              y();
            }),
      (t[26] = v),
      (t[27] = y),
      (t[28] = b))
    : (b = t[28]);
  let x;
  return (
    t[29] === b
      ? (x = t[30])
      : ((x = (0, Q.jsx)(Y, { onRetry: b })), (t[29] = b), (t[30] = x)),
    x
  );
}
function We() {
  return crypto.randomUUID();
}
function Y(e) {
  let t = (0, X.c)(10),
    { onRetry: n } = e,
    r = v(),
    i = !!z(),
    o;
  t[0] === r
    ? (o = t[1])
    : ((o = r.formatMessage({
        id: `Q4AUMN`,
        defaultMessage: `Sign up for a Business plan`,
        description: `Page title for the Business sign-up page.`,
      })),
      (t[0] = r),
      (t[1] = o));
  let s;
  t[2] === o
    ? (s = t[3])
    : ((s = (0, Q.jsx)(`title`, { children: o })), (t[2] = o), (t[3] = s));
  let c;
  t[4] === n
    ? (c = t[5])
    : ((c = (0, Q.jsx)(`div`, {
        className: `fixed inset-0 flex min-h-[100dvh] w-screen justify-center overflow-y-auto pt-16 [@media(min-width:450px)]:pt-[12vh]`,
        children: (0, Q.jsx)(`div`, {
          className: `flex max-w-full flex-none items-center justify-center [@media(min-width:450px)]:w-[380px]`,
          children:
            n == null
              ? (0, Q.jsx)(a, {
                  className: `size-8 text-(--checkout-text-secondary)`,
                })
              : (0, Q.jsxs)(`div`, {
                  className: `box-content flex w-full flex-col gap-6 px-4`,
                  children: [
                    (0, Q.jsxs)(`div`, {
                      className: `flex flex-col gap-4 text-center`,
                      children: [
                        (0, Q.jsx)(`h1`, {
                          className: `text-3xl font-normal`,
                          children: (0, Q.jsx)(p, {
                            id: `gkk9XT`,
                            defaultMessage: `We couldn't start checkout`,
                            description: `Title shown when automatic checkout fails to start in the Business sign-up flow.`,
                          }),
                        }),
                        (0, Q.jsx)(`p`, {
                          className: `text-(--checkout-text-secondary)`,
                          children: (0, Q.jsx)(p, {
                            id: `qYixEj`,
                            defaultMessage: `Please try again to continue with checkout.`,
                            description: `Subtitle shown when automatic checkout fails to start in the Business sign-up flow.`,
                          }),
                        }),
                      ],
                    }),
                    (0, Q.jsx)(f, {
                      size: `beaconAction`,
                      radius: `full`,
                      color: `primary`,
                      onClick: n,
                      children: (0, Q.jsx)(p, {
                        id: `Bwtv5e`,
                        defaultMessage: `Try again`,
                        description: `Button text used to retry automatic checkout in the Business sign-up flow.`,
                      }),
                    }),
                  ],
                }),
        }),
      })),
      (t[4] = n),
      (t[5] = c));
  let l;
  return (
    t[6] !== i || t[7] !== s || t[8] !== c
      ? ((l = (0, Q.jsxs)(Oe, { isDarkMode: i, children: [s, c] })),
        (t[6] = i),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    l
  );
}
function Ge(e) {
  let t = (0, X.c)(23),
    { onResume: n, onCreate: r, onClose: i } = e,
    a = z(),
    o = v(),
    s = !!a,
    c;
  t[0] === o
    ? (c = t[1])
    : ((c = o.formatMessage({
        id: `businessWorkspaceResumeChoice.close`,
        defaultMessage: `Back to ChatGPT`,
        description: `Accessible label for closing the workspace choice without resuming setup or starting another checkout.`,
      })),
      (t[0] = o),
      (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(D, {})), (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] !== i || t[4] !== c
    ? ((u = (0, Q.jsx)(`header`, {
        className: `sticky top-0 flex h-14 shrink-0 items-center gap-2 border-b border-(--checkout-border-default) px-2 md:px-4`,
        children: (0, Q.jsx)(f, {
          color: `ghost`,
          size: `icon`,
          onClick: i,
          "aria-label": c,
          children: l,
        }),
      })),
      (t[3] = i),
      (t[4] = c),
      (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(`h1`, {
        className: `text-xl font-semibold`,
        children: (0, Q.jsx)(p, {
          id: `businessWorkspaceResumeChoice.title`,
          defaultMessage: `Your workspace is ready`,
          description: `Heading when a previous Business checkout has finished creating its workspace.`,
        }),
      })),
      (t[6] = d))
    : (d = t[6]);
  let m;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Q.jsx)(`p`, {
        className: `text-sm leading-6 text-(--checkout-text-secondary)`,
        children: (0, Q.jsx)(p, {
          id: `businessWorkspaceResumeChoice.description`,
          defaultMessage: `Your previous checkout already created a workspace. You can continue its setup or create another workspace.`,
          description: `Explains the choice before a Business customer in a different workspace starts another checkout. Setup may or may not have been completed.`,
        }),
      })),
      (t[7] = m))
    : (m = t[7]);
  let h;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsx)(p, {
        id: `businessWorkspaceResumeChoice.resume`,
        defaultMessage: `Continue previous setup`,
        description: `Returns to onboarding for the same paid Business checkout without starting a new purchase.`,
      })),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] === n
    ? (g = t[10])
    : ((g = (0, Q.jsx)(f, {
        color: `primary`,
        size: `dialogAction`,
        radius: `full`,
        onClick: n,
        children: h,
      })),
      (t[9] = n),
      (t[10] = g));
  let _;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Q.jsx)(p, {
        id: `businessWorkspaceResumeChoice.create`,
        defaultMessage: `Create another workspace`,
        description: `Explicitly starts the existing new-workspace flow after the previous workspace was successfully created.`,
      })),
      (t[11] = _))
    : (_ = t[11]);
  let y;
  t[12] === r
    ? (y = t[13])
    : ((y = (0, Q.jsx)(f, {
        color: `secondary`,
        size: `dialogAction`,
        radius: `full`,
        onClick: r,
        children: _,
      })),
      (t[12] = r),
      (t[13] = y));
  let b;
  t[14] !== y || t[15] !== g
    ? ((b = (0, Q.jsx)(`div`, {
        className: `flex flex-1 items-center justify-center px-6`,
        children: (0, Q.jsxs)(`div`, {
          className: `flex w-full max-w-md flex-col gap-5 text-center`,
          children: [d, m, g, y],
        }),
      })),
      (t[14] = y),
      (t[15] = g),
      (t[16] = b))
    : (b = t[16]);
  let x;
  t[17] !== b || t[18] !== u
    ? ((x = (0, Q.jsxs)(`div`, {
        className: `fixed inset-0 flex flex-col`,
        children: [u, b],
      })),
      (t[17] = b),
      (t[18] = u),
      (t[19] = x))
    : (x = t[19]);
  let S;
  return (
    t[20] !== s || t[21] !== x
      ? ((S = (0, Q.jsx)(Oe, { isDarkMode: s, children: x })),
        (t[20] = s),
        (t[21] = x),
        (t[22] = S))
      : (S = t[22]),
    S
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = re()),
      be(),
      I(),
      ne(),
      (Z = T()),
      m(),
      x(),
      g(),
      h(),
      R(),
      u(),
      me(),
      d(),
      l(),
      C(),
      je(),
      ke(),
      Be(),
      (Q = te()));
  }))();
}
$();
export { Ve as CreateWorkspacePage };
//# sourceMappingURL=create-workspace-page-5221a7b57dd1.js.map
