import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Bvt as n,
  FG as r,
  GJt as i,
  Gvt as a,
  HMt as o,
  Hdn as s,
  KJt as c,
  Ldn as l,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  PG as m,
  Rdn as h,
  Rin as g,
  S0t as ee,
  VMt as _,
  Y5t as v,
  _7t as y,
  _Yt as te,
  bE as b,
  cfn as x,
  dYt as ne,
  eln as re,
  f7t as S,
  gYt as C,
  hjt as w,
  i7t as ie,
  iG as T,
  iOt as E,
  jjt as D,
  kjt as ae,
  m7t as oe,
  n7t as O,
  pjt as se,
  qMt as ce,
  rG as le,
  s7t as k,
  sMt as A,
  sfn as ue,
  t7t as de,
  uYt as fe,
  udn as pe,
  vYt as me,
  xE as he,
} from "./app-shared-122c56612a72.js";
import {
  AX as ge,
  Awt as _e,
  B0t as ve,
  CTt as ye,
  Mwt as be,
  Nwt as xe,
  Owt as Se,
  S9 as j,
  SWt as Ce,
  cwt as we,
  dTt as Te,
  hWt as Ee,
  iwt as De,
  jX as Oe,
  jwt as ke,
  kX as Ae,
  kwt as je,
  mWt as Me,
  q0t as Ne,
  rwt as Pe,
  swt as Fe,
  x9 as Ie,
  xWt as M,
} from "./app-initial-69cd8dbddec5.js";
import {
  Cv as Le,
  Mv as Re,
  Nv as ze,
  Ov as Be,
  Pv as Ve,
  Tv as He,
  bv as Ue,
  eo as We,
  io as N,
  wv as Ge,
} from "./app-primary-1a9a7a89414a.js";
import {
  _ as P,
  a as Ke,
  c as qe,
  g as Je,
  l as Ye,
  m as Xe,
  o as Ze,
  p as Qe,
  s as $e,
} from "./business-checkout-a788e1236aa6.js";
import { n as et, t as tt } from "./session-e6eaf158b339.js";
import { i as F, n as nt } from "./queries-b1b92c41449e.js";
import { n as rt, t as it } from "./payment-upgrade-analytics-31003fc4e782.js";
import {
  i as I,
  m as at,
  p as ot,
  r as st,
} from "./checkout-page-c9dde35a8486.js";
import { i as ct, r as lt } from "./shell-c29543a27c93.js";
import { c as L, s as R } from "./return-d30332168b79.js";
import {
  a as ut,
  i as dt,
  r as ft,
} from "./promo-funnel-context-6478ac82d3fa.js";
import { c as z, n as pt, o as mt, s as B } from "./session-3d8f3afe963f.js";
import { n as ht, r as V } from "./offer-queries-5d3eb5771e3d.js";
import {
  n as H,
  t as gt,
} from "./workspace-auto-generated-name-1491a624d4c1.js";
import { n as _t, t as vt } from "./purchase-page-a678917fa774.js";
function U(e) {
  let n = (0, Dt.c)(23),
    {
      route: i,
      cancelHref: a,
      onPrepared: o,
      loadingContent: s,
      upsellContextId: c,
      checkoutEntryPoint: l,
      pricingCheckoutId: u,
      pricingLocation: d,
    } = e,
    f = O(),
    { accountId: p, userId: m } = r(),
    h,
    g;
  n[0] === i
    ? ((h = n[1]), (g = n[2]))
    : ((g = new URL(i, `https://chatgpt.com`)),
      (h = z.safeParse(g.pathname.split(`/`).at(-1))),
      (n[0] = i),
      (n[1] = h),
      (n[2] = g));
  let ee = h;
  if (!ee.success) {
    let e;
    return (
      n[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(t, { to: M(), replace: !0 })), (n[3] = e))
        : (e = n[3]),
      e
    );
  }
  if (p == null || m == null) return s;
  let _ = `${m}:${p}:${i}`,
    v;
  n[4] !== f || n[5] !== g.pathname || n[6] !== g.search
    ? ((v = { ...f, pathname: g.pathname, search: g.search }),
      (n[4] = f),
      (n[5] = g.pathname),
      (n[6] = g.search),
      (n[7] = v))
    : (v = n[7]);
  let y;
  n[8] !== a ||
  n[9] !== l ||
  n[10] !== s ||
  n[11] !== o ||
  n[12] !== u ||
  n[13] !== d ||
  n[14] !== c
    ? ((y = {
        onPrepared: o,
        loadingContent: s,
        cancelHref: a,
        upsellContextId: c,
        checkoutEntryPoint: l,
        pricingCheckoutId: u,
        pricingLocation: d,
      }),
      (n[8] = a),
      (n[9] = l),
      (n[10] = s),
      (n[11] = o),
      (n[12] = u),
      (n[13] = d),
      (n[14] = c),
      (n[15] = y))
    : (y = n[15]);
  let te;
  return (
    n[16] !== p ||
    n[17] !== ee.data ||
    n[18] !== _ ||
    n[19] !== v ||
    n[20] !== y ||
    n[21] !== m
      ? ((te = (0, G.jsx)(
          bt,
          {
            accountId: p,
            plan: ee.data,
            userId: m,
            location: v,
            preparation: y,
          },
          _,
        )),
        (n[16] = p),
        (n[17] = ee.data),
        (n[18] = _),
        (n[19] = v),
        (n[20] = y),
        (n[21] = m),
        (n[22] = te))
      : (te = n[22]),
    te
  );
}
function W() {
  let e = (0, Dt.c)(11),
    { plan: n } = k(),
    i = O(),
    { accountId: a, userId: o } = r();
  if (n === `credits`) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, G.jsx)(vt, {})), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let s;
  e[1] === n ? (s = e[2]) : ((s = z.safeParse(n)), (e[1] = n), (e[2] = s));
  let c = s;
  if (!c.success) {
    let n;
    return (
      e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, G.jsx)(t, { to: M(), replace: !0 })), (e[3] = n))
        : (n = e[3]),
      n
    );
  }
  if (a == null || o == null) {
    let t;
    return (
      e[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, G.jsx)(R, { loading: !0, onRetry: yt })), (e[4] = t))
        : (t = e[4]),
      t
    );
  }
  let l = `${o}:${a}:${c.data}`,
    u;
  return (
    e[5] !== a || e[6] !== i || e[7] !== c.data || e[8] !== l || e[9] !== o
      ? ((u = (0, G.jsx)(
          bt,
          { accountId: a, plan: c.data, userId: o, location: i },
          l,
        )),
        (e[5] = a),
        (e[6] = i),
        (e[7] = c.data),
        (e[8] = l),
        (e[9] = o),
        (e[10] = u))
      : (u = e[10]),
    u
  );
}
function yt() {}
function bt(e) {
  let a = (0, Dt.c)(143),
    { accountId: o, plan: s, userId: c, location: l, preparation: f } = e,
    p = oe(i),
    m = r(),
    h = ie(),
    v = he(),
    b = ce(),
    x = te(),
    re;
  a[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = { preview: !1 }), (a[0] = re))
    : (re = a[0]);
  let { data: S, isLoading: C, isError: w } = Ne(void 0, re),
    T = !C && !w && S?.id === o,
    E = s !== `team` && T && S.plan_type !== `free`,
    D;
  a[1] === o ? (D = a[2]) : ((D = nt(o)), (a[1] = o), (a[2] = D));
  let O;
  a[3] !== E || a[4] !== D
    ? ((O = { ...D, enabled: E, staleTime: 0 }),
      (a[3] = E),
      (a[4] = D),
      (a[5] = O))
    : (O = a[5]);
  let { data: k, isPending: ue, error: fe, refetch: pe } = ne(O),
    me = T && (!E || (!ue && fe == null && k != null)),
    _e =
      me &&
      (!E ||
        (k != null &&
          (!k.entitlement.has_active_subscription ||
            (k.last_active_subscription.purchase_origin_platform ===
              `chatgpt_no_payment_trial` &&
              we({ eligibleOffers: k.eligible_offers, planName: pt[s] }))))),
    ve =
      s === `team` &&
      S?.plan_type === `free_workspace` &&
      S.account_user_role !== `account-owner`,
    j = s === `team` && S?.plan_type === `free_workspace` && !ve ? S : null,
    Ce = s === `team` && !C && !w && (j == null || b.checkGate(`4176229075`)),
    Te = g(),
    Ee = s === `team` ? o : null,
    Oe = s === `team` ? c : null,
    Fe;
  a[6] !== Ee || a[7] !== Oe
    ? ((Fe = { accountId: Ee, userId: Oe }),
      (a[6] = Ee),
      (a[7] = Oe),
      (a[8] = Fe))
    : (Fe = a[8]);
  let { data: ze, isLoading: He, error: N } = y(Ae, Fe),
    [P] = (0, Ot.useState)(Tt),
    Je;
  a[9] !== Te || a[10] !== ze || a[11] !== j
    ? ((Je = gt(Te, j == null ? null : { data: j, isPersonalAccount: wt }, ze)),
      (a[9] = Te),
      (a[10] = ze),
      (a[11] = j),
      (a[12] = Je))
    : (Je = a[12]);
  let et = Je,
    F = new URLSearchParams(l.search),
    it = Be({ accountId: o, search: F, state: f == null ? l.state : null }),
    I = it?.targetPlan === At[s] ? it : null,
    ot =
      I == null &&
      (Ge(l.search) ||
        (f == null &&
          l.state != null &&
          typeof l.state == `object` &&
          `beaconUpgrade` in l.state));
  (0, Ot.useEffect)(() => {
    f == null &&
      I != null &&
      I.accountId == null &&
      h(
        { pathname: l.pathname, search: l.search },
        {
          replace: !0,
          state: { ...l.state, beaconUpgrade: { ...I, accountId: o } },
        },
      );
  }, [o, I, l.pathname, l.search, l.state, h, f]);
  let ct = kt.safeParse({
      standard: F.get(`standardSeats`) ?? `0`,
      premium: F.get(`premiumSeats`) ?? `0`,
    }),
    L =
      ct.success &&
      (ct.data.premium === 0 ||
        (Ce &&
          F.get(`promo_campaign`)?.trim().toLowerCase() !==
            `team-1-month-free`))
        ? ct.data
        : null,
    ft =
      f == null &&
      I == null &&
      !ot &&
      s === `team` &&
      !C &&
      !w &&
      L == null &&
      _(b, `1069053961`).get(`redirect_team_purchase_to_create_workspace`, !1),
    z = qe(F.toString()),
    { promoCode: B, promoCampaign: V } = z,
    H = B != null || V != null,
    {
      data: _t,
      isPending: vt,
      error: U,
    } = ne({
      queryKey: [`business-promotion-checkout`, o, B, V],
      enabled: s === `team` && H,
      queryFn: async (e) => {
        let { signal: t } = e,
          r = { "ChatGPT-Account-ID": o, [ee]: o };
        if (B != null) {
          let e = await ht({ accountId: o, code: B, kind: `promo`, signal: t });
          return (
            t.throwIfAborted(),
            {
              metadata: e.is_eligible ? e.metadata : null,
              eligibleCampaign: null,
            }
          );
        }
        if (V == null) throw Error(`Promotion input missing`);
        let i = await n.safeGet(`/promo_campaign/check_coupon`, {
          additionalHeaders: r,
          parameters: { query: { coupon: V, is_coupon_from_query_param: !0 } },
          signal: t,
        });
        return (
          t.throwIfAborted(),
          {
            metadata: null,
            eligibleCampaign:
              i.state === `eligible` ? (i.coupon ?? null) : null,
          }
        );
      },
      staleTime: 0,
      retry: !1,
      refetchOnWindowFocus: !1,
    }),
    W = l.state,
    [yt, bt] = (0, Ot.useState)(!1),
    K = (0, Ot.useRef)(null),
    q = async () => {
      let e = new URLSearchParams(l.hash.slice(1)).get(`pricingCheckoutId`),
        t =
          f == null && e != null
            ? await je(p, e, l.pathname + l.search, P, o, c)
            : Se(
                p,
                f?.pricingCheckoutId ?? W?.pricingCheckoutId,
                l.pathname + l.search,
                P,
                o,
                c,
              );
      return ((K.current = t), t);
    },
    jt = _t?.metadata?.duration?.period,
    Mt = z.priceInterval;
  !F.has(`price_interval`) &&
    !F.has(`selectedPlan`) &&
    (jt === `year` ? (Mt = Ke.ANNUAL) : jt === `month` && (Mt = Ke.FLEXIBLE));
  let Nt = Ye({
      input: { ...z, priceInterval: Mt },
      metadata: _t?.metadata,
      eligibleCampaign: _t?.eligibleCampaign,
    }),
    Pt = se(F),
    Ft = F.get(`promoCode`),
    It = F.get(`referralCode`),
    J = s === `team` ? null : (Ft ?? It),
    Lt = Ft == null ? `referral` : `promo`,
    {
      data: Rt,
      error: zt,
      isPending: Bt,
      refetch: Vt,
    } = ne({
      queryKey: [`purchase-promotion`, o, c, Lt, J],
      enabled: s !== `team` && J != null,
      queryFn: async (e) => {
        let { signal: t } = e;
        return (
          await q(),
          t.throwIfAborted(),
          ht({ accountId: o, code: J ?? ``, kind: Lt, signal: t })
        );
      },
      retry: !1,
      staleTime: 0,
    }),
    Ht = Rt?.is_eligible === !0 && Rt.metadata != null ? Pe(Rt.metadata) : null,
    Ut = J == null || Ht === pt[s],
    Wt = F.get(`promo_campaign`)?.trim() || void 0,
    Gt = W?.[`account-payment-modal-promo-campaign-handoff`],
    Kt =
      s === `team`
        ? {}
        : De({
            promoCode: Ft,
            referralCode: It,
            promoCampaign: Wt ?? Gt ?? W?.paypalPromoCampaign,
            isPromoCampaignFromQueryParam: I == null && f == null && Wt != null,
            checkoutSource: Pt === `unknown` ? void 0 : Pt,
          }),
    qt = F.get(`offer_return_path`),
    Y =
      I?.returnPath ?? (qt?.startsWith(`/pricing/offers`) === !0 ? qt : void 0),
    Jt;
  a[13] !== Y || a[14] !== W?.checkoutReturnLocation
    ? ((Jt = Y ?? W?.checkoutReturnLocation ?? M()),
      (a[13] = Y),
      (a[14] = W?.checkoutReturnLocation),
      (a[15] = Jt))
    : (Jt = a[15]);
  let Yt = de(Jt),
    Xt = new URL(I == null ? (f?.cancelHref ?? Yt) : Yt, window.location.origin)
      .href,
    Zt;
  a[16] !== I || a[17] !== l.state
    ? ((Zt =
        I?.checkoutMode === `direct` && I.targetPlan === A.SELF_SERVE_BUSINESS
          ? Ve(l.state)
          : null),
      (a[16] = I),
      (a[17] = l.state),
      (a[18] = Zt))
    : (Zt = a[18]);
  let Qt = Zt,
    $t = j?.id,
    en;
  a[19] === $t ? (en = a[20]) : ((en = mt($t)), (a[19] = $t), (a[20] = en));
  let { data: tn, isPending: nn, error: rn, refetch: an } = ne(en),
    on = j != null,
    sn = tn?.total,
    cn;
  a[21] !== on || a[22] !== sn
    ? ((cn = Qe({ isFreeWorkspace: on, workspaceMemberCount: sn })),
      (a[21] = on),
      (a[22] = sn),
      (a[23] = cn))
    : (cn = a[23]);
  let { minimumSeats: ln } = cn,
    un =
      !C &&
      !w &&
      !ve &&
      !He &&
      ze != null &&
      N == null &&
      (j == null || (!nn && rn == null)) &&
      (!H ||
        (!vt &&
          U == null &&
          (Nt.promo_code != null || Nt.promo_campaign != null))),
    dn = L?.premium ?? 0,
    fn;
  if (L != null) fn = Math.max(L.standard, ln - dn);
  else if (z.requestedSeatQuantity == null) {
    let e;
    (a[24] !== un || a[25] !== ln || a[26] !== s || a[27] !== b
      ? ((e = Ze({
          configuredDefaultSeats:
            s === `team` && un
              ? b.getLayer(`1945869247`).get(`default_seat_count`, void 0)
              : void 0,
          fallbackDefaultSeats: Xe(),
          maxSeats: 200,
          minimumSeats: ln,
        })),
        (a[24] = un),
        (a[25] = ln),
        (a[26] = s),
        (a[27] = b),
        (a[28] = e))
      : (e = a[28]),
      (fn = e));
  } else fn = Math.max(ln, Math.min(200, z.requestedSeatQuantity));
  let X =
    s === `team` && un
      ? {
          entry_point: `team_workspace_purchase_modal`,
          plan_name: `chatgptteamplan`,
          ...Nt,
          team_plan_data: {
            workspace_name: et,
            price_interval: Mt,
            existing_workspace_id: j?.id,
            seat_quantity: fn + dn,
            seat_quantities:
              L != null && Ce
                ? [
                    { seat_type: `default`, quantity: fn },
                    { seat_type: `prolite`, quantity: dn },
                  ]
                : void 0,
          },
        }
      : null;
  if (
    (s !== `team` && (X = _e && Ut ? { plan_name: pt[s], ...Kt } : null),
    X != null && f != null)
  ) {
    let e;
    (a[29] !== s || a[30] !== f
      ? ((e =
          s === `plus` && f.upsellContextId != null
            ? { upsell_context_id: f.upsellContextId }
            : {}),
        (a[29] = s),
        (a[30] = f),
        (a[31] = e))
      : (e = a[31]),
      (X = {
        ...X,
        entry_point:
          X.entry_point ??
          (s === `plus` ? f.checkoutEntryPoint : void 0) ??
          We.ALL_PLANS_PRICING_MODAL,
        ...e,
      }));
  }
  ot
    ? (X = null)
    : X != null &&
      I != null &&
      (X = {
        ...X,
        entry_point:
          I.checkoutMode === `direct` ? Ue : We.ALL_PLANS_PRICING_MODAL,
        lightweight_return_to: Le(I, Xt) ?? void 0,
        promo_campaign_source: X.promo_campaign == null ? void 0 : Ue,
        upsell_context_id: I.upsellContextId ?? void 0,
      });
  let pn = Qt?.actionId,
    Z;
  a[32] !== P || a[33] !== l.pathname || a[34] !== X || a[35] !== pn
    ? ((Z = [`subscription-checkout-create`, P, l.pathname, X, pn]),
      (a[32] = P),
      (a[33] = l.pathname),
      (a[34] = X),
      (a[35] = pn),
      (a[36] = Z))
    : (Z = a[36]);
  let mn = X != null && !ft,
    hn;
  a[37] !== o ||
  a[38] !== P ||
  a[39] !== I ||
  a[40] !== k ||
  a[41] !== Xt ||
  a[42] !== q ||
  a[43] !== Qt ||
  a[44] !== v ||
  a[45] !== l.search ||
  a[46] !== W?.pricingCheckoutId ||
  a[47] !== s ||
  a[48] !== f ||
  a[49] !== X ||
  a[50] !== p ||
  a[51] !== b
    ? ((hn = async (e) => {
        let { signal: t } = e;
        if (X == null) throw Error(`Checkout selection missing`);
        let n = await q();
        if (
          (t.throwIfAborted(),
          I != null &&
            (f?.pricingCheckoutId ?? W?.pricingCheckoutId) != null &&
            n == null)
        )
          throw Error(`Checkout selection no longer belongs to this account`);
        let r =
          s !== `team` && n?.billingDetails != null
            ? { ...X, billing_details: n.billingDetails }
            : X;
        try {
          let e = ye(r, {
            isServerOwnedModeEnabled: () => b.checkGate(`2065253865`),
            isCustomModeEnabled: (e) => _(b, `3950229590`).get(e, !0),
          });
          dt(p, o, r, k);
          let i = await tt({
            accountId: o,
            requestBody: {
              ...r,
              supports_saved_payment_link: !0,
              checkout_ui_mode: e,
              team_plan_data: $e(r, {
                checkoutUiMode: e,
                isPremiumSeatsEnabled: () => b.checkGate(`1445075732`),
                getConfiguredDefaultSeats: () =>
                  b.getLayer(`1945869247`).get(`default_seat_count`, void 0),
                getConfiguredSeatQuantities: () =>
                  b
                    .getLayer(`1945869247`)
                    .get(`default_seat_quantities`, void 0),
              }),
            },
            appearance: v ? `dark` : `light`,
            cancelUrl: Xt,
            purchaseAttemptId: P,
            signal: t,
          });
          return (
            t.throwIfAborted(),
            Et(i),
            ut(o, r, k),
            t.aborted ||
              be(
                p,
                n,
                `checkout_session_id` in i
                  ? i.checkout_session_id
                  : i.url?.match(/cs_[A-Za-z0-9_]+/)?.[0],
              ),
            Qt != null && !t.aborted && Re(p, o, Qt).catch(Ct),
            t.throwIfAborted(),
            at(p, i, r, l.search),
            !t.aborted && f != null && (await f.onPrepared(i, r)),
            i
          );
        } catch (e) {
          let r = e;
          throw (t.aborted || ke(p, n), r);
        }
      }),
      (a[37] = o),
      (a[38] = P),
      (a[39] = I),
      (a[40] = k),
      (a[41] = Xt),
      (a[42] = q),
      (a[43] = Qt),
      (a[44] = v),
      (a[45] = l.search),
      (a[46] = W?.pricingCheckoutId),
      (a[47] = s),
      (a[48] = f),
      (a[49] = X),
      (a[50] = p),
      (a[51] = b),
      (a[52] = hn))
    : (hn = a[52]);
  let gn;
  a[53] !== Z || a[54] !== mn || a[55] !== hn
    ? ((gn = {
        queryKey: Z,
        enabled: mn,
        queryFn: hn,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (a[53] = Z),
      (a[54] = mn),
      (a[55] = hn),
      (a[56] = gn))
    : (gn = a[56]);
  let { data: Q, isPending: _n, error: $, refetch: vn } = ne(gn);
  if (ot || ($ instanceof ae && $.status === 403)) {
    let e;
    a[57] === $
      ? (e = a[58])
      : ((e = (0, G.jsx)(`p`, {
          role: `alert`,
          children:
            $ instanceof ae &&
            $.status === 403 &&
            le($)?.message ===
              `Enterprise workspace members cannot purchase personal subscriptions.`
              ? (0, G.jsx)(d, {
                  id: `checkout.enterpriseWorkspacePersonalCheckoutError`,
                  defaultMessage: `Enterprise workspace members cannot purchase personal subscriptions`,
                  description: `Shown when an Enterprise workspace member is blocked from purchasing a personal subscription, even with their personal workspace selected`,
                })
              : (0, G.jsx)(d, {
                  id: `checkout.unavailable`,
                  defaultMessage: `Checkout isn’t available for this account right now. Close checkout to choose another plan or switch accounts.`,
                  description: `The checkout service denied this account's purchase request. The user can return to pricing or switch accounts.`,
                }),
        })),
        (a[57] = $),
        (a[58] = e));
    let t;
    return (
      a[59] !== Y || a[60] !== e
        ? ((t = (0, G.jsx)(lt, { returnPath: Y, children: e })),
          (a[59] = Y),
          (a[60] = e),
          (a[61] = t))
        : (t = a[61]),
      t
    );
  }
  if (ft) {
    let e = `/create-workspace${l.search}`,
      n;
    return (
      a[62] === e
        ? (n = a[63])
        : ((n = (0, G.jsx)(t, { to: e, replace: !0 })),
          (a[62] = e),
          (a[63] = n)),
      n
    );
  }
  if (s !== `team` && !me) {
    let e = f?.loadingContent,
      t = C || (E && ue),
      n;
    a[64] !== T || a[65] !== x || a[66] !== pe
      ? ((n = () => {
          T ? pe() : x.invalidateQueries({ queryKey: [`accounts`, `check`] });
        }),
        (a[64] = T),
        (a[65] = x),
        (a[66] = pe),
        (a[67] = n))
      : (n = a[67]);
    let r;
    return (
      a[68] !== fe || a[69] !== Y || a[70] !== e || a[71] !== t || a[72] !== n
        ? ((r = (0, G.jsx)(R, {
            returnPath: Y,
            loadingContent: e,
            loading: t,
            error: fe,
            onRetry: n,
          })),
          (a[68] = fe),
          (a[69] = Y),
          (a[70] = e),
          (a[71] = t),
          (a[72] = n),
          (a[73] = r))
        : (r = a[73]),
      r
    );
  }
  if (s !== `team` && !_e) {
    let e;
    a[74] !== l.search || a[75] !== s
      ? ((e = new URLSearchParams(l.search)),
        e.set(`plan`, s),
        (a[74] = l.search),
        (a[75] = s),
        (a[76] = e))
      : (e = a[76]);
    let n = `?${e}`,
      r;
    a[77] === n
      ? (r = a[78])
      : ((r = M({ search: n })), (a[77] = n), (a[78] = r));
    let i;
    return (
      a[79] !== l.state || a[80] !== r
        ? ((i = (0, G.jsx)(t, { to: r, state: l.state, replace: !0 })),
          (a[79] = l.state),
          (a[80] = r),
          (a[81] = i))
        : (i = a[81]),
      i
    );
  }
  if (Q != null) {
    if (f != null && X != null) return f.loadingContent;
    let e =
        W?.checkoutLoadingContext === `pricing-to-checkout`
          ? _(b, `2942273643`)
          : null,
      n = e?.get(
        `pricing_to_checkout_loading_animation_exit_timing`,
        `immediate`,
      );
    if (
      !yt &&
      e?.get(`pricing_to_checkout_loading_animation_enabled`, !1) &&
      (n === `fade_before_navigation` || n === `after_current_slide_dwell`)
    ) {
      let e = f?.loadingContent,
        t;
      a[82] === bt
        ? (t = a[83])
        : ((t = () => bt(!0)), (a[82] = bt), (a[83] = t));
      let n;
      return (
        a[84] !== Y || a[85] !== e || a[86] !== t
          ? ((n = (0, G.jsx)(R, {
              returnPath: Y,
              loadingContent: e,
              loading: !0,
              exitRequested: !0,
              onExitReady: t,
              onRetry: St,
            })),
            (a[84] = Y),
            (a[85] = e),
            (a[86] = t),
            (a[87] = n))
          : (n = a[87]),
        n
      );
    }
    if (`tag` in Q && Q.tag === `custom_checkout_session`) {
      let e;
      a[88] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(Ie, {})), (a[88] = e))
        : (e = a[88]);
      let n;
      a[89] === Q ? (n = a[90]) : ((n = Me(Q)), (a[89] = Q), (a[90] = n));
      let r = `${n}${l.search}`,
        i = X ?? void 0,
        o = W?.checkoutReturnLocation,
        s = W?.checkoutLoadingValuePropMessages,
        c;
      a[91] !== i || a[92] !== o || a[93] !== s
        ? ((c = {
            checkoutRequest: i,
            checkoutReturnLocation: o,
            checkoutLoadingValuePropMessages: s,
          }),
          (a[91] = i),
          (a[92] = o),
          (a[93] = s),
          (a[94] = c))
        : (c = a[94]);
      let u = c,
        d;
      return (
        a[95] !== r || a[96] !== u
          ? ((d = (0, G.jsxs)(G.Fragment, {
              children: [e, (0, G.jsx)(t, { to: r, state: u, replace: !0 })],
            })),
            (a[95] = r),
            (a[96] = u),
            (a[97] = d))
          : (d = a[97]),
        d
      );
    }
    if (Q.url != null) {
      let e;
      return (
        a[98] !== Y || a[99] !== Q.url
          ? ((e = (0, G.jsx)(st, { url: Q.url, returnPath: Y })),
            (a[98] = Y),
            (a[99] = Q.url),
            (a[100] = e))
          : (e = a[100]),
        e
      );
    }
  }
  if (ve) {
    let e;
    return (
      a[101] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(t, { to: M(), replace: !0 })), (a[101] = e))
        : (e = a[101]),
      e
    );
  }
  if (
    s === `team` &&
    (C ||
      w ||
      He ||
      N != null ||
      (H && (vt || U != null)) ||
      (j != null && (nn || rn != null)))
  ) {
    let e = f?.loadingContent,
      t = C || He || (H && vt) || (j != null && nn),
      n = N ?? U ?? rn,
      r;
    a[102] !== w ||
    a[103] !== o ||
    a[104] !== B ||
    a[105] !== U ||
    a[106] !== V ||
    a[107] !== x ||
    a[108] !== an ||
    a[109] !== N ||
    a[110] !== c
      ? ((r = () => {
          w
            ? x.invalidateQueries({ queryKey: [`accounts`, `check`] })
            : N == null
              ? U == null
                ? an()
                : x.invalidateQueries({
                    queryKey: [`business-promotion-checkout`, o, B, V],
                  })
              : x.invalidateQueries({
                  queryKey: ge({ accountId: o, userId: c }),
                });
        }),
        (a[102] = w),
        (a[103] = o),
        (a[104] = B),
        (a[105] = U),
        (a[106] = V),
        (a[107] = x),
        (a[108] = an),
        (a[109] = N),
        (a[110] = c),
        (a[111] = r))
      : (r = a[111]);
    let i;
    return (
      a[112] !== Y ||
      a[113] !== e ||
      a[114] !== t ||
      a[115] !== n ||
      a[116] !== r
        ? ((i = (0, G.jsx)(R, {
            returnPath: Y,
            loadingContent: e,
            loading: t,
            error: n,
            onRetry: r,
          })),
          (a[112] = Y),
          (a[113] = e),
          (a[114] = t),
          (a[115] = n),
          (a[116] = r),
          (a[117] = i))
        : (i = a[117]),
      i
    );
  }
  if (s === `team` && H && Nt.promo_code == null && Nt.promo_campaign == null) {
    let e;
    return (
      a[118] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, G.jsx)(t, { to: M(), replace: !0 })), (a[118] = e))
        : (e = a[118]),
      e
    );
  }
  if (J != null && Bt) {
    let e = f?.loadingContent,
      t;
    return (
      a[119] !== Y || a[120] !== e
        ? ((t = (0, G.jsx)(R, {
            returnPath: Y,
            loading: !0,
            loadingContent: e,
            onRetry: xt,
          })),
          (a[119] = Y),
          (a[120] = e),
          (a[121] = t))
        : (t = a[121]),
      t
    );
  }
  if (J != null && (zt != null || !Ut)) {
    let e;
    a[122] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, G.jsx)(`p`, {
          role: `alert`,
          children: (0, G.jsx)(d, {
            id: `checkout.offerUnavailable`,
            defaultMessage: `This promotion isn’t available for this checkout`,
            description: `Shown before checkout when a promo or referral cannot be applied to the selected personal plan`,
          }),
        })),
        (a[122] = e))
      : (e = a[122]);
    let t;
    a[123] !== zt || a[124] !== Vt
      ? ((t =
          zt == null
            ? null
            : (0, G.jsx)(u, {
                onClick: () => void Vt(),
                children: (0, G.jsx)(d, {
                  id: `checkout.offers.retry`,
                  defaultMessage: `Try again`,
                  description: `Retries promotion eligibility before checkout`,
                }),
              })),
        (a[123] = zt),
        (a[124] = Vt),
        (a[125] = t))
      : (t = a[125]);
    let n;
    return (
      a[126] !== Y || a[127] !== t
        ? ((n = (0, G.jsxs)(lt, { returnPath: Y, children: [e, t] })),
          (a[126] = Y),
          (a[127] = t),
          (a[128] = n))
        : (n = a[128]),
      n
    );
  }
  let yn = f?.loadingContent,
    bn;
  a[129] !== m ||
  a[130] !== s ||
  a[131] !== f ||
  a[132] !== K ||
  a[133] !== vn ||
  a[134] !== p ||
  a[135] !== Pt
    ? ((bn = () => {
        ((f != null || K.current != null) &&
          rt(
            p,
            m,
            s === `pro5x` ? A.PROLITE : s,
            f?.pricingLocation ?? K.current?.location,
            Pt,
          ),
          xe(p, K.current),
          vn());
      }),
      (a[129] = m),
      (a[130] = s),
      (a[131] = f),
      (a[132] = K),
      (a[133] = vn),
      (a[134] = p),
      (a[135] = Pt),
      (a[136] = bn))
    : (bn = a[136]);
  let xn;
  return (
    a[137] !== Y ||
    a[138] !== $ ||
    a[139] !== _n ||
    a[140] !== yn ||
    a[141] !== bn
      ? ((xn = (0, G.jsx)(R, {
          returnPath: Y,
          loadingContent: yn,
          loading: _n,
          error: $,
          onRetry: bn,
        })),
        (a[137] = Y),
        (a[138] = $),
        (a[139] = _n),
        (a[140] = yn),
        (a[141] = bn),
        (a[142] = xn))
      : (xn = a[142]),
    xn
  );
}
function xt() {}
function St() {}
function Ct() {
  return !1;
}
function wt() {
  return !1;
}
function Tt() {
  return crypto.randomUUID();
}
function Et(e) {
  if (!(`tag` in e && e.tag === `custom_checkout_session`) && e.url == null)
    throw Error(`Checkout URL unavailable`);
}
var Dt, Ot, G, K, kt, At;
function q() {
  return (q = e(() => {
    ((Dt = ue()),
      P(),
      Te(),
      N(),
      Fe(),
      H(),
      fe(),
      C(),
      S(),
      me(),
      (Ot = x()),
      f(),
      v(),
      pe(),
      m(),
      ze(),
      Oe(),
      a(),
      ve(),
      p(),
      F(),
      He(),
      Ce(),
      j(),
      it(),
      _e(),
      Ee(),
      et(),
      c(),
      o(),
      w(),
      T(),
      E(),
      b(),
      D(),
      ot(),
      I(),
      _t(),
      L(),
      V(),
      ft(),
      B(),
      ct(),
      (G = re()),
      (K = s()
        .regex(/^\d+$/)
        .transform(Number)
        .pipe(l().int().min(0).max(200))),
      (kt = h({ standard: K, premium: K }).refine(
        ({ standard: e, premium: t }) => e + t >= Je() && e + t <= 200,
      )),
      (At = {
        go: A.GO,
        plus: A.PLUS,
        pro: A.PRO,
        pro5x: A.PRO,
        team: A.SELF_SERVE_BUSINESS,
      }));
  }))();
}
q();
export { U as PricingCheckoutPreparation, W as PurchasePage };
//# sourceMappingURL=purchase-page-dc92e8366ba3.js.map
