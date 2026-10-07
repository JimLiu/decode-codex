import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B5t as n,
  Bvt as r,
  Cjt as i,
  FG as a,
  GDt as o,
  GJt as s,
  Gvt as c,
  HMt as l,
  Hdn as u,
  KJt as d,
  Ldn as f,
  ME as p,
  Nin as m,
  Oin as h,
  PE as g,
  PG as _,
  Rdn as v,
  Rin as ee,
  Sjt as te,
  VMt as ne,
  Y5t as y,
  YS as b,
  ZRt as x,
  _Yt as S,
  bE as re,
  cfn as ie,
  d7t as C,
  dYt as ae,
  eln as w,
  f7t as oe,
  gYt as T,
  hjt as E,
  jjt as D,
  m7t as O,
  n7t as k,
  nzt as A,
  pjt as se,
  qMt as ce,
  qS as le,
  sfn as ue,
  uYt as de,
  udn as j,
  vjt as M,
  xE as fe,
} from "./app-shared-122c56612a72.js";
import {
  $St as pe,
  BSt as me,
  Bwt as he,
  C3t as ge,
  DTt as _e,
  H4t as ve,
  J4t as ye,
  JSt as N,
  KSt as P,
  RSt as F,
  STt as be,
  TCt as I,
  Vwt as xe,
  _Ct as Se,
  bCt as Ce,
  cCt as we,
  dCt as L,
  dF as R,
  dTt as z,
  fF as B,
  gCt as Te,
  hCt as Ee,
  lCt as V,
  lWt as De,
  p8t as H,
  pCt as U,
  rWt as W,
  vCt as Oe,
  wCt as G,
  xCt as K,
  yCt as ke,
  zSt as q,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ma as J,
  Oo as Ae,
  Wa as Y,
  bo as X,
  vo as Z,
  yo as je,
} from "./app-primary-1a9a7a89414a.js";
import { i as Me, o as Ne } from "./dialog-fields-7d55714b8957.js";
import { n as Pe, t as Fe } from "./billing-pricing-3e016ebd634c.js";
import {
  c as Ie,
  d as Le,
  f as Re,
  i as ze,
  l as Be,
  n as Ve,
  r as He,
  s as Ue,
  u as We,
} from "./checkout-page-c9dde35a8486.js";
import { c as Ge, i as Ke, r as qe } from "./shell-c29543a27c93.js";
import { c as Je, i as Ye, s as Xe } from "./receipt-9e710275efeb.js";
import { c as Ze, s as Qe } from "./return-d30332168b79.js";
import {
  a as $e,
  i as et,
  n as tt,
  o as nt,
  r as rt,
  s as it,
  t as at,
} from "./one-time-session-f96c0ad93a06.js";
async function ot({
  scope: e,
  accountId: t,
  userId: n,
  direct: i,
  search: a,
  queryClient: o,
  statsig: s,
  signal: c,
  restartBillingDetails: l,
  modal: d = !1,
}) {
  let f = a.getAll(`account_id`),
    p = f[0];
  if (f.length > 1 || p === `` || (p != null && p !== t)) return null;
  let m = { additionalHeaders: rt(t), signal: c },
    h = await nt(t, n, c);
  if (h == null) return null;
  let g = st(i, h.account.structure);
  if (a.get(`audience`) === `workspace` && g !== `workspace`) return null;
  let _ = h.account.plan_type,
    v = g === `personal` && me(s, _);
  if (g === `workspace`) {
    let e = await r.safeGet(`/pageConfigs/billing`, m);
    if (
      e.credits.eligible !== !0 ||
      e.credits.credit_policy?.kind !== `business` ||
      e.credits.credit_policy.can_purchase_credits !== !0
    )
      return null;
  } else {
    if (h.account.structure !== `personal`) return null;
    let e = W(_) || v;
    if (
      (!e &&
        (_ === `free` || _ === `go`) &&
        (a.get(`source`) === `codex` ||
          a.get(`source`) === `codex_app_browser` ||
          a.get(`source`) === `chatgpt_web_merged`) &&
        (e =
          (
            await r
              .safeGet(`/pageConfigs/usage_limits`, m)
              .catch(() => (c.throwIfAborted(), null))
          )?.show_buy_credits === !0),
      (e ||=
        (
          await r
            .safePost(`/students/refresh_enrollment_status`, {
              ...m,
              requestBody: { campaign_id: `student_codex_credits` },
            })
            .catch(() => (c.throwIfAborted(), null))
        )?.metadata?.enrollment_step === `enrolled`),
      !e)
    )
      return null;
  }
  let ee = s.getContext().user.country?.trim().toUpperCase(),
    te = l?.country ?? ee,
    y = te != null && xe(te) ? te : `US`,
    b = {
      isPricingEnabled: (e) => s.getLayer(`3768341700`).get(e, !1),
      signal: c,
    },
    x = await Fe({ country: y, ...b }),
    S = et(x.currency_config.symbol_code);
  if (S == null) throw Error(`Credit billing currency is unavailable`);
  let re =
      g === `workspace`
        ? u().nullish().parse(x.currency_config.business_currency_override)
        : void 0,
    ie =
      g === `workspace` &&
      re != null &&
      ne(s, `2658206886`).get(`is_business_currency_override_enabled`, !1),
    C = ie ? et(re) : null;
  if (ie && C == null) throw Error(`Credit billing currency is unavailable`);
  let ae =
      l ??
      $e(h, {
        country: y,
        localCurrency: S,
        useSubscriptionCurrency: !v,
        businessCurrencyOverride: C,
      }),
    w =
      et(l?.currency) ??
      (g === `personal` && !v
        ? et(h.entitlement.billing_currency ?? `USD`)
        : ae.currency);
  if (w == null) throw Error(`Credit pricing currency is unavailable`);
  let [oe, T] = await Promise.all([
    w === S ? x : Fe({ currency: w, ...b }),
    o.fetchQuery({
      ...G({ accountId: t, userId: n, authMethod: `chatgpt`, enabled: !0 }),
      staleTime: 0,
      retry: !1,
    }),
  ]);
  c.throwIfAborted();
  let E = ut.parse(oe.currency_config),
    D = {
      amountPerCredit: E.amount_per_credit,
      currencyCode: w,
      minorUnitExponent: E.minor_unit_exponent,
    },
    O = U({
      amountPerCredit: D.amountPerCredit,
      minorUnitExponent: D.minorUnitExponent,
      ...Ee,
    }),
    k = Math.floor(pe(s.getDynamicConfig(N).value) / P) * P,
    A = L({
      minimumCreditPurchaseQuantity: O,
      presetCreditQuantities: Ee.presetCreditQuantities,
    }).filter((e) => e <= k),
    se =
      d && g === `personal` ? `codex_inline_credit_purchase_modal` : ct(g, i),
    ce = null;
  if (T != null) {
    let e = Se(g, s.getContext().user.custom?.plan_type);
    if (e != null) {
      let t = ne(s, e),
        n = Oe({
          defaultQuantity: t.get(`default_credit_quantity`, 0),
          presetQuantities: t.get(`preset_credit_quantities`, []),
          minimumCreditQuantity: O,
          maximumCreditQuantity: k,
          creditQuantityStep: P,
        });
      ((ce = n.defaultCreditQuantity), (A = n.presetCreditQuantities ?? A));
    }
  }
  let le = Ce({
    audience: g,
    minimumCreditQuantity: O,
    maximumCreditQuantity: k,
    creditQuantityStep: P,
    presetCreditQuantities: A,
    offer: T,
    experimentDefaultQuantity: ce,
  });
  if (le == null) return null;
  let ue = d
    ? `custom`
    : lt({ audience: g, direct: i, hasOffer: T != null, statsig: s });
  return {
    audience: g,
    pricingInfo: D,
    minimum: O,
    maximum: k,
    presets: A,
    defaultQuantity: le,
    experimentDefaultQuantity: ce,
    offer: T,
    entryPoint: se,
    checkoutUiMode: ue,
    billingDetails: ae,
  };
}
function st(e, t) {
  return e || t === `personal` ? `personal` : `workspace`;
}
function ct(e, t) {
  return e === `workspace`
    ? `credit_purchase_modal`
    : t
      ? `codex_purchase_credits_route`
      : `codex_credit_purchase_modal`;
}
function lt({ audience: e, direct: t, hasOffer: n, statsig: r }) {
  if (n) return `custom`;
  if (!t) return q(r, e) ? `custom` : `redirect`;
}
var ut;
function dt() {
  return (dt = e(() => {
    (he(),
      K(),
      j(),
      o(),
      c(),
      De(),
      I(),
      V(),
      F(),
      l(),
      Pe(),
      it(),
      (ut = v({
        amount_per_credit: f().positive(),
        minor_unit_exponent: f().int().nonnegative(),
      })));
  }))();
}
async function ft(e, t, n, r) {
  let i = performance.now(),
    a = (e, t) => {
      performance.now() - i;
    };
  a(`started`);
  try {
    let e = await r();
    return (
      n.aborted ? a(`cancelled`) : a(e == null ? `unavailable` : `success`),
      e
    );
  } catch (e) {
    throw (a(n.aborted ? `cancelled` : `failed`, e), e);
  }
}
function pt() {
  return (pt = e(() => {
    D();
  }))();
}
function mt(e) {
  let t = (0, wt.c)(23),
    n;
  t[0] === e
    ? (n = t[1])
    : ((n = e === void 0 ? {} : e), (t[0] = e), (t[1] = n));
  let { presentation: r } = n,
    { accountId: i, userId: o, isLoading: s } = a(),
    c = k(),
    [l] = C();
  if (s || i == null || o == null) {
    let e;
    return (
      t[2] === r
        ? (e = t[3])
        : ((e = (0, $.jsx)(Qe, { loading: !0, presentation: r, onRetry: ht })),
          (t[2] = r),
          (t[3] = e)),
      e
    );
  }
  let u = `${i}:${o}:${c.key}`,
    d;
  return (
    t[18] !== i || t[19] !== r || t[20] !== u || t[21] !== o
      ? ((d = (0, $.jsx)(gt, { accountId: i, userId: o, presentation: r }, u)),
        (t[18] = i),
        (t[19] = r),
        (t[20] = u),
        (t[21] = o),
        (t[22] = d))
      : (d = t[22]),
    d
  );
}
function ht() {}
function gt(e) {
  let r = (0, wt.c)(79),
    { accountId: a, userId: o, presentation: c } = e,
    l = O(s),
    u = ee(),
    d = ce(),
    f = S(),
    h = fe(),
    g = k(),
    [_] = C(),
    v = c == null ? _ : new URLSearchParams(c.search),
    y =
      c?.creditCheckoutAnalytics ??
      We({ context: g.state?.creditCheckoutAnalytics, accountId: a }) ??
      (c == null
        ? Be({ search: v.toString(), accountId: a, userId: o })
        : void 0),
    b =
      c == null
        ? je.CHATGPT_CREDIT_CHECKOUT_PRESENTATION_FULL_PAGE
        : je.CHATGPT_CREDIT_CHECKOUT_PRESENTATION_MODAL,
    x = c == null && g.pathname.includes(`/purchase/`),
    [re, ie] = (0, Q.useState)(null),
    [w] = (0, Q.useState)(St),
    [oe, T] = (0, Q.useState)(null),
    [E, D] = (0, Q.useState)(!1),
    [ue, de] = (0, Q.useState)(null),
    {
      data: j,
      error: M,
      isPending: pe,
      refetch: me,
    } = ae({
      queryKey: [`credit-checkout-preparation`, a, o, w],
      queryFn: async (e) => {
        let { signal: t } = e;
        try {
          let e = await ft(`preparation`, w, t, () =>
            ot({
              scope: l,
              accountId: a,
              userId: o,
              direct: x,
              modal: c != null,
              search: v,
              queryClient: f,
              statsig: d,
              signal: t,
              restartBillingDetails: g.state?.creditRestartBillingDetails,
            }),
          );
          return (
            t.throwIfAborted(),
            c?.assertCurrent(),
            e ??
              Y(
                l,
                y,
                void 0,
                Z.CHATGPT_CREDIT_CHECKOUT_PREPARATION_FAILURE_REASON_CREDIT_QUANTITY_UNAVAILABLE,
                b,
              ),
            e
          );
        } catch (e) {
          let n = e;
          throw (
            t.throwIfAborted(),
            c?.assertCurrent(),
            Y(
              l,
              y,
              void 0,
              Z.CHATGPT_CREDIT_CHECKOUT_PREPARATION_FAILURE_REASON_INITIAL_DATA_ERROR,
              b,
            ),
            n
          );
        }
      },
      staleTime: 1 / 0,
      gcTime: 0,
      retry: !1,
      refetchOnWindowFocus: !1,
      refetchOnReconnect: !1,
    }),
    he = x
      ? Number(v.get(`quantity`))
      : (ue ??
        (typeof g.state?.creditPurchaseQuantity == `number`
          ? g.state.creditPurchaseQuantity
          : null)),
    N =
      j == null
        ? null
        : (he ?? (j.checkoutUiMode === `custom` ? j.defaultQuantity : null)),
    F;
  r[0] !== a || r[1] !== w || r[2] !== N || r[3] !== o
    ? ((F = [`credit-checkout-create`, a, o, w, N]),
      (r[0] = a),
      (r[1] = w),
      (r[2] = N),
      (r[3] = o),
      (r[4] = F))
    : (F = r[4]);
  let {
    data: I,
    error: xe,
    isFetching: Se,
    refetch: Ce,
  } = ae({
    queryKey: F,
    enabled: j != null && N != null,
    queryFn: async (e) => {
      let { signal: n } = e;
      if (
        j == null ||
        N == null ||
        !Number.isSafeInteger(N) ||
        N > j.maximum ||
        we({ value: String(N), pricingInfo: j.pricingInfo }) != null
      )
        throw (
          Y(
            l,
            y,
            void 0,
            Z.CHATGPT_CREDIT_CHECKOUT_PREPARATION_FAILURE_REASON_CREDIT_QUANTITY_UNAVAILABLE,
            b,
          ),
          Error(`Invalid credit purchase quantity`)
        );
      let r = se(v),
        s = {
          supports_saved_payment_link: !0,
          ...Te({
            accountId: a,
            quantity: ke({
              quantity: N,
              offer: j.offer,
              maximumCreditQuantity: j.maximum,
              experimentDefaultQuantity:
                g.state?.creditPurchaseQuantity == null
                  ? j.experimentDefaultQuantity
                  : null,
              clampToDiscountTier: g.state?.creditPurchaseQuantity == null,
            }),
            discountOfferId: j.offer?.offer_id,
            entryPoint: j.entryPoint,
            checkoutUiMode: j.checkoutUiMode,
            billingDetails: j.billingDetails,
            cancelUrl: new URL(
              _e(
                v.get(`return_to`),
                j.audience === `workspace`
                  ? `/admin/billing`
                  : `/settings/usage`,
              ),
              window.location.origin,
            ).href,
          }),
          checkout_appearance: h ? `dark` : `light`,
          checkout_source: r === `unknown` ? void 0 : r,
          purchase_attempt_id: w,
          prefetch: !1,
          supports_oaics_credit_modal: c != null,
        },
        u = !be(s) && ne(d, `3950229590`).get(`skip_sentinel_checkout`, !1);
      t(l, ye, {
        checkoutUiMode: s.checkout_ui_mode ?? void 0,
        isCheckoutModalEnabled: c != null,
        checkoutKind: `standalone_credit`,
        entryPoint: j.entryPoint,
      });
      let f = u ? {} : await ft(`integrity`, w, n, xt);
      (n.throwIfAborted(), c?.assertCurrent());
      let p = await ft(`session_creation`, w, n, () =>
        at({
          accountId: a,
          requestBody: s,
          integrityHeaders: {
            ...f,
            "x-credit-checkout-presentation": c == null ? `full_page` : `modal`,
          },
          signal: n,
        }),
      ).catch((e) => {
        throw (
          n.throwIfAborted(),
          c?.assertCurrent(),
          Y(
            l,
            y,
            void 0,
            Z.CHATGPT_CREDIT_CHECKOUT_PREPARATION_FAILURE_REASON_CHECKOUT_PREPARATION_ERROR,
            b,
          ),
          e
        );
      });
      if ((n.throwIfAborted(), c?.assertCurrent(), p != null))
        try {
          if (
            `tag` in p &&
            (p.tag === `custom_checkout_session` ||
              p.tag === `hosted_checkout_session`) &&
            (te(
              p.checkout_session_id,
              s.checkout_source ?? null,
              v.get(`checkout_from`),
            ),
            Xe(p.checkout_session_id, v),
            i(p.checkout_session_id, v),
            c?.continuationTask != null &&
              Je(p.checkout_session_id, c.continuationTask),
            p.tag === `custom_checkout_session` &&
              p.status === `complete` &&
              c != null)
          )
            return (await c.onCompleted(p, null), { status: `completed` });
          if (
            (`tag` in p &&
              (p.tag === `custom_checkout_session` ||
                p.tag === `hosted_checkout_session`)) ||
            p.url != null
          ) {
            if (
              ((!(`tag` in p) || p.tag !== `redirect_to_portal`) &&
                t(l, ge, {
                  checkoutKind: `standalone_credit`,
                  entryPoint: j.entryPoint,
                }),
              t(l, ve, {
                checkoutId:
                  `checkout_session_id` in p
                    ? p.checkout_session_id
                    : p.url?.match(/cs_[A-Za-z0-9_]+/)?.[0],
                checkoutResponseTag: `tag` in p ? p.tag : `missing_tag`,
                checkoutOriginProductExperience: c?.workHomeBeacon
                  ? `work`
                  : void 0,
                checkoutOriginDeliverySurface: c?.workHomeBeacon
                  ? `web`
                  : void 0,
                isCheckoutModalEnabled: c != null,
                checkoutKind: `standalone_credit`,
                entryPoint: j.entryPoint,
              }),
              !(`tag` in p) || p.tag !== `custom_checkout_session`)
            ) {
              if (
                (await l.get(A).flush(1e3).catch(bt),
                n.throwIfAborted(),
                c?.assertCurrent(),
                `tag` in p && p.tag === `custom_checkout_session`)
              )
                return (
                  Re({
                    checkoutSessionId: p.checkout_session_id,
                    checkoutPayload: s,
                    userId: o,
                    analytics: y,
                  }),
                  Ge(
                    `/checkout/${p.processor_entity}/${p.checkout_session_id}?${v}`,
                  ),
                  { status: `document_navigation` }
                );
              (x || j.audience === `workspace`) && p.url != null && Ge(p.url);
            }
            return { status: `checkout`, response: p };
          }
        } catch {
          n.throwIfAborted();
        }
      return (
        Y(
          l,
          y,
          void 0,
          Z.CHATGPT_CREDIT_CHECKOUT_PREPARATION_FAILURE_REASON_CHECKOUT_PREPARATION_ERROR,
          b,
        ),
        { status: `uncertain` }
      );
    },
    staleTime: 1 / 0,
    gcTime: 0,
    retry: !1,
    refetchOnWindowFocus: !1,
    refetchOnReconnect: !1,
    refetchOnMount: !1,
  });
  if (I?.status === `document_navigation`) {
    let e;
    return (
      r[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Qe, { loading: !0, onRetry: yt })), (r[5] = e))
        : (e = r[5]),
      e
    );
  }
  if (I?.status === `checkout`) {
    if (`tag` in I.response && I.response.tag === `custom_checkout_session`) {
      if (c != null) {
        let e = re ?? I.response;
        if (e.status === `expired`) {
          let e;
          r[6] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, $.jsx)(`p`, {
                role: `alert`,
                children: (0, $.jsx)(m, {
                  id: `checkout.creditModal.expired`,
                  defaultMessage: `This checkout has expired`,
                  description: `The existing credit checkout can no longer accept a payment`,
                }),
              })),
              (r[6] = e))
            : (e = r[6]);
          let t;
          r[7] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((t = (0, $.jsx)(m, {
                id: `checkout.creditModal.restart`,
                defaultMessage: `Start a new checkout`,
                description: `Create another checkout after the prior one expired`,
              })),
              (r[7] = t))
            : (t = r[7]);
          let n;
          return (
            r[8] === c.onRestart
              ? (n = r[9])
              : ((n = (0, $.jsxs)(le, {
                  children: [
                    e,
                    (0, $.jsx)(p, { onClick: c.onRestart, children: t }),
                  ],
                })),
                (r[8] = c.onRestart),
                (r[9] = n)),
            n
          );
        }
        let t;
        r[10] === c
          ? (t = r[11])
          : ((t = { ...c, onSessionReplaced: ie }), (r[10] = c), (r[11] = t));
        let n;
        return (
          r[12] !== c.onRestart || r[13] !== e || r[14] !== t
            ? ((n = (0, $.jsx)(
                Ve,
                { session: e, onRetry: c.onRestart, presentation: t },
                e.checkout_session_id,
              )),
              (r[12] = c.onRestart),
              (r[13] = e),
              (r[14] = t),
              (r[15] = n))
            : (n = r[15]),
          n
        );
      }
      return (0, $.jsx)(n, {
        to: `/checkout/${I.response.processor_entity}/${I.response.checkout_session_id}?${v}`,
        state: Ae({
          analytics: y,
          accountId: a,
          checkoutSessionId: I.response.checkout_session_id,
        }),
        replace: !0,
      });
    }
    if (I.response.url != null) {
      let e;
      return (
        r[16] !== c || r[17] !== I.response.url
          ? ((e = (0, $.jsx)(He, { url: I.response.url, presentation: c })),
            (r[16] = c),
            (r[17] = I.response.url),
            (r[18] = e))
          : (e = r[18]),
        e
      );
    }
    if (`tag` in I.response && I.response.tag === `hosted_checkout_session`) {
      let e = new URLSearchParams(v);
      (e.set(`processor_entity`, I.response.processor_entity),
        e.set(`stripe_session_id`, I.response.checkout_session_id));
      let t = `/checkout/verify?${e}`,
        i;
      return (
        r[19] === t
          ? (i = r[20])
          : ((i = (0, $.jsx)(n, { to: t, replace: !0 })),
            (r[19] = t),
            (r[20] = i)),
        i
      );
    }
  }
  if (I?.status === `completed`) {
    let e;
    return (
      r[21] !== void 0 || r[22] !== c
        ? ((e = (0, $.jsx)(Qe, {
            loading: !0,
            presentation: c,
            documentReturnPath: void 0,
            onRetry: vt,
          })),
          (r[21] = void 0),
          (r[22] = c),
          (r[23] = e))
        : (e = r[23]),
      e
    );
  }
  if (I?.status === `uncertain`) {
    let e;
    r[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`p`, {
          role: `status`,
          children: (0, $.jsx)(m, {
            id: `checkout.creditCreationUncertain`,
            defaultMessage: `We couldn’t confirm whether checkout was created. Check your billing activity before starting another purchase`,
            description: `Credit checkout creation returned an unknown outcome, so another session is not created automatically`,
          }),
        })),
        (r[24] = e))
      : (e = r[24]);
    let t;
    return (
      r[25] !== void 0 || r[26] !== c
        ? ((t = (0, $.jsx)(qe, {
            presentation: c,
            documentReturnPath: void 0,
            children: e,
          })),
          (r[25] = void 0),
          (r[26] = c),
          (r[27] = t))
        : (t = r[27]),
      t
    );
  }
  if (pe || M != null || xe != null || Se) {
    let e = pe || Se,
      t = M ?? xe,
      n;
    r[28] !== M || r[29] !== Ce || r[30] !== me
      ? ((n = () => {
          M == null ? Ce() : me();
        }),
        (r[28] = M),
        (r[29] = Ce),
        (r[30] = me),
        (r[31] = n))
      : (n = r[31]);
    let i;
    return (
      r[32] !== void 0 ||
      r[33] !== c ||
      r[34] !== e ||
      r[35] !== t ||
      r[36] !== n
        ? ((i = (0, $.jsx)(Qe, {
            loading: e,
            presentation: c,
            error: t,
            documentReturnPath: void 0,
            onRetry: n,
          })),
          (r[32] = void 0),
          (r[33] = c),
          (r[34] = e),
          (r[35] = t),
          (r[36] = n),
          (r[37] = i))
        : (i = r[37]),
      i
    );
  }
  if (j == null) {
    let e;
    r[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(`p`, {
          role: `alert`,
          children: (0, $.jsx)(m, {
            id: `checkout.creditUnavailable`,
            defaultMessage: `Credit purchases aren’t available for this account`,
            description: `The signed-in account does not have permission or eligibility to buy prepaid credits`,
          }),
        })),
        (r[38] = e))
      : (e = r[38]);
    let t;
    return (
      r[39] !== void 0 || r[40] !== c
        ? ((t = (0, $.jsx)(qe, {
            presentation: c,
            documentReturnPath: void 0,
            children: e,
          })),
          (r[39] = void 0),
          (r[40] = c),
          (r[41] = t))
        : (t = r[41]),
      t
    );
  }
  let L = oe ?? String(j.defaultQuantity),
    R;
  r[42] !== E || r[43] !== j.maximum || r[44] !== j.pricingInfo || r[45] !== L
    ? ((R = Ct({
        invalidCurrency: E,
        maximum: j.maximum,
        pricingInfo: j.pricingInfo,
        value: L,
      })),
      (r[42] = E),
      (r[43] = j.maximum),
      (r[44] = j.pricingInfo),
      (r[45] = L),
      (r[46] = R))
    : (R = r[46]);
  let z = R,
    B;
  r[47] !== z || r[48] !== de || r[49] !== L
    ? ((B = (e) => {
        (e.preventDefault(), z ?? de(Number(L)));
      }),
      (r[47] = z),
      (r[48] = de),
      (r[49] = L),
      (r[50] = B))
    : (B = r[50]);
  let Ee = j.pricingInfo.amountPerCredit,
    V = j.pricingInfo.minorUnitExponent ?? 2,
    De = j.pricingInfo.currencyCode,
    H;
  r[51] !== z || r[52] !== j.maximum || r[53] !== j.minimum
    ? ((H =
        z == null
          ? void 0
          : (0, $.jsx)(Me, {
              fieldError: z,
              minimumQuantity: j.minimum,
              maximumQuantity: j.maximum,
              quantityStep: P,
            })),
      (r[51] = z),
      (r[52] = j.maximum),
      (r[53] = j.minimum),
      (r[54] = H))
    : (H = r[54]);
  let U;
  r[55] === u
    ? (U = r[56])
    : ((U = u.formatMessage({
        id: `checkout.creditAmount`,
        defaultMessage: `Credit purchase amount`,
        description: `Amount of money to spend on prepaid credits`,
      })),
      (r[55] = u),
      (r[56] = U));
  let W;
  r[57] !== j.pricingInfo.amountPerCredit ||
  r[58] !== j.pricingInfo.currencyCode ||
  r[59] !== D ||
  r[60] !== T ||
  r[61] !== H ||
  r[62] !== U ||
  r[63] !== V ||
  r[64] !== L
    ? ((W = (0, $.jsx)(Ue, {
        name: `credit-purchase-amount`,
        creditQuantity: L,
        amountPerCredit: Ee,
        minorUnitExponent: V,
        currency: De,
        placeholder: ``,
        error: H,
        ariaLabel: U,
        onCreditQuantityChange: T,
        onInvalidCurrencyDraftChange: D,
        onBlur: _t,
      })),
      (r[57] = j.pricingInfo.amountPerCredit),
      (r[58] = j.pricingInfo.currencyCode),
      (r[59] = D),
      (r[60] = T),
      (r[61] = H),
      (r[62] = U),
      (r[63] = V),
      (r[64] = L),
      (r[65] = W))
    : (W = r[65]);
  let Oe = z != null,
    G;
  r[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, $.jsx)(m, {
        id: `checkout.continue`,
        defaultMessage: `Continue`,
        description: `Continue to review pricing and enter payment details; this button does not buy the plan`,
      })),
      (r[66] = G))
    : (G = r[66]);
  let K;
  r[67] === Oe
    ? (K = r[68])
    : ((K = (0, $.jsx)(p, {
        type: `submit`,
        color: `primary`,
        disabled: Oe,
        children: G,
      })),
      (r[67] = Oe),
      (r[68] = K));
  let q;
  r[69] !== W || r[70] !== K
    ? ((q = (0, $.jsxs)(le, { children: [W, K] })),
      (r[69] = W),
      (r[70] = K),
      (r[71] = q))
    : (q = r[71]);
  let J;
  r[72] !== q || r[73] !== B
    ? ((J = (0, $.jsx)(`form`, { onSubmit: B, children: q })),
      (r[72] = q),
      (r[73] = B),
      (r[74] = J))
    : (J = r[74]);
  let X;
  return (
    r[75] !== void 0 || r[76] !== c || r[77] !== J
      ? ((X = (0, $.jsx)(qe, {
          presentation: c,
          documentReturnPath: void 0,
          children: J,
        })),
        (r[75] = void 0),
        (r[76] = c),
        (r[77] = J),
        (r[78] = X))
      : (X = r[78]),
    X
  );
}
function _t() {}
function vt() {}
function yt() {}
function bt() {}
function xt() {
  return R(`chatgpt_checkout`);
}
function St() {
  return crypto.randomUUID();
}
function Ct({ invalidCurrency: e, maximum: t, pricingInfo: n, value: r }) {
  return e
    ? `invalid-currency-amount`
    : Number(r) > t
      ? `above-maximum`
      : we({ value: r, pricingInfo: n });
}
var wt, Q, $;
function Tt() {
  return (Tt = e(() => {
    ((wt = ue()),
      z(),
      M(),
      K(),
      Le(),
      Ie(),
      H(),
      X(),
      de(),
      T(),
      oe(),
      (Q = ie()),
      h(),
      y(),
      _(),
      B(),
      g(),
      b(),
      J(),
      Ne(),
      V(),
      x(),
      d(),
      l(),
      E(),
      re(),
      ze(),
      Ze(),
      tt(),
      Ke(),
      dt(),
      Ye(),
      pt(),
      ($ = w()));
  }))();
}
export { Tt as n, mt as t };
//# sourceMappingURL=purchase-page-a678917fa774.js.map
