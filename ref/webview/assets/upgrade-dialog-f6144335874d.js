import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  FG as n,
  GDt as r,
  GJt as i,
  HMt as a,
  JDt as o,
  KJt as s,
  MKt as c,
  Nin as l,
  Oin as u,
  PG as d,
  Rin as f,
  UPt as p,
  YPt as ee,
  ZRt as m,
  ZS as h,
  _7t as g,
  _Kt as _,
  cfn as v,
  eC as y,
  eln as b,
  f7t as x,
  gKt as S,
  iOt as C,
  lOt as te,
  m7t as ne,
  qMt as re,
  sMt as w,
  sfn as T,
  tC as ie,
} from "./app-shared-122c56612a72.js";
import {
  ACt as ae,
  ASt as oe,
  B0t as se,
  CCt as ce,
  DCt as le,
  Dwt as ue,
  Ewt as E,
  GCt as de,
  GPt as D,
  KCt as fe,
  LCt as pe,
  MPt as me,
  RSt as O,
  TCt as k,
  VSt as he,
  WCt as ge,
  aWt as _e,
  eyn as A,
  jPt as ve,
  jSt as ye,
  kCt as be,
  lWt as xe,
  nyn as Se,
  q0t as Ce,
  tyn as we,
  uWt as Te,
} from "./app-initial-69cd8dbddec5.js";
import {
  d as j,
  l as Ee,
  u as De,
} from "./chatgpt_subscription-3c17a9c54ef1.js";
import { i as Oe, t as ke } from "./queries-b1b92c41449e.js";
import {
  n as Ae,
  r as je,
  t as Me,
} from "./payment-upgrade-analytics-31003fc4e782.js";
import {
  i as Ne,
  n as M,
  o as Pe,
  r as Fe,
  s as N,
  t as Ie,
} from "./actions-5571d3ea0fae.js";
import {
  n as Le,
  r as P,
  t as Re,
} from "./subscription-update-plan-c4639aa28585.js";
import { n as F, t as ze } from "./subscription-update-dialog-7b26b8caeed4.js";
function Be(e) {
  let t = (0, Ue.c)(23),
    {
      currentPlan: n,
      defaultTab: r,
      loadingTargetPlan: i,
      pricingInfo: a,
      pricingUnavailable: o,
      blockedUpgradeAction: s,
      isSubscriptionScheduleLoading: c,
      onRetryPricing: u,
      onCtaClick: d,
      onOpenChange: f,
      onOpenUrl: p,
      open: ee,
    } = e,
    m = r === void 0 ? `personal` : r,
    g = i === void 0 ? null : i,
    _;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { "aria-describedby": void 0 }), (t[0] = _))
    : (_ = t[0]);
  let v;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, L.jsx)(y, {
        className: `sr-only`,
        children: (0, L.jsx)(l, {
          id: `pricing.comparison.title`,
          defaultMessage: `Upgrade your plan`,
          description: `Heading of the full-screen plan comparison`,
        }),
      })),
      (t[1] = v))
    : (v = t[1]);
  let b;
  t[2] === f ? (b = t[3]) : ((b = () => f(!1)), (t[2] = f), (t[3] = b));
  let x;
  t[4] !== n || t[5] !== d || t[6] !== p
    ? ((x = (e, t, r, i) => {
        let a = Pe(n, t, i);
        a != null && (d(e, t), p(a, t, r));
      }),
      (t[4] = n),
      (t[5] = d),
      (t[6] = p),
      (t[7] = x))
    : (x = t[7]);
  let S;
  t[8] !== s ||
  t[9] !== n ||
  t[10] !== m ||
  t[11] !== c ||
  t[12] !== g ||
  t[13] !== u ||
  t[14] !== a ||
  t[15] !== o ||
  t[16] !== b ||
  t[17] !== x
    ? ((S = (0, L.jsx)(Fe, {
        currentPlan: n,
        defaultTab: m,
        loadingTargetPlan: g,
        pricingInfo: a,
        pricingUnavailable: o,
        blockedUpgradeAction: s,
        isSubscriptionScheduleLoading: c,
        onRetryPricing: u,
        modal: !0,
        onBack: b,
        onCtaClick: x,
      })),
      (t[8] = s),
      (t[9] = n),
      (t[10] = m),
      (t[11] = c),
      (t[12] = g),
      (t[13] = u),
      (t[14] = a),
      (t[15] = o),
      (t[16] = b),
      (t[17] = x),
      (t[18] = S))
    : (S = t[18]);
  let C;
  return (
    t[19] !== f || t[20] !== ee || t[21] !== S
      ? ((C = (0, L.jsxs)(h, {
          open: ee,
          onOpenChange: f,
          unstyledContent: !0,
          viewportSized: !0,
          showDialogClose: !1,
          contentProps: _,
          children: [v, S],
        })),
        (t[19] = f),
        (t[20] = ee),
        (t[21] = S),
        (t[22] = C))
      : (C = t[22]),
    C
  );
}
function Ve(e) {
  let r = (0, Ue.c)(101),
    { currentPlan: a, defaultTab: s, onClose: c, source: l } = e,
    u = ne(i),
    d = ue(c),
    p = f(),
    m = u.queryClient,
    h = n(),
    { email: v, userId: y } = h,
    b = re(),
    { data: x } = Ce(),
    [C, T] = (0, I.useState)(null),
    [ie, se] = (0, I.useState)(null),
    [E, de] = (0, I.useState)(!1),
    [D, O] = (0, I.useState)(null),
    k = x?.id ?? ``,
    A;
  r[0] === a ? (A = r[1]) : ((A = Te(a)), (r[0] = a), (r[1] = A));
  let ye = A,
    xe = ye && k !== ``,
    j;
  r[2] === xe ? (j = r[3]) : ((j = { enabled: xe }), (r[2] = xe), (r[3] = j));
  let { data: Oe, isLoading: Me } = g(ke, k, j),
    Ne = ye && k !== ``,
    M;
  r[4] === Ne ? (M = r[5]) : ((M = { enabled: Ne }), (r[4] = Ne), (r[5] = M));
  let { data: Pe, isLoading: Fe } = g(le, k, M),
    N;
  r[6] !== x?.id || r[7] !== Oe || r[8] !== D || r[9] !== Pe
    ? ((N = D != null && D === x?.id ? `upgrades_and_promotions` : ge(Oe, Pe)),
      (r[6] = x?.id),
      (r[7] = Oe),
      (r[8] = D),
      (r[9] = Pe),
      (r[10] = N))
    : (N = r[10]);
  let P = N,
    F = ye && k !== `` && (Me || Fe),
    Ve =
      C != null &&
      C.kind !== `scheduled_downgrade` &&
      P != null &&
      (P === `upgrades_and_promotions` ||
        C.upgrade?.promoCode != null ||
        C.upgrade?.promoCampaign != null),
    R = Ve || (C != null && C.kind !== `scheduled_downgrade` && F),
    z = (D != null && D === x?.id) || Ve,
    B = (0, I.useRef)(null),
    We;
  r[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = { enabled: !0 }), (r[11] = We))
    : (We = r[11]);
  let { data: V, isError: Ge, isSuccess: Ke, refetch: qe } = pe(We),
    H = x?.plan_type,
    Je,
    Ye;
  (r[12] !== a || r[13] !== H || r[14] !== c
    ? ((Je = () => {
        H != null && H !== a.valueOf() && c();
      }),
      (Ye = [a, H, c]),
      (r[12] = a),
      (r[13] = H),
      (r[14] = c),
      (r[15] = Je),
      (r[16] = Ye))
    : ((Je = r[15]), (Ye = r[16])),
    (0, I.useEffect)(Je, Ye));
  let Xe, Ze;
  (r[17] !== s || r[18] !== u || r[19] !== l
    ? ((Xe = () => {
        t(u, _, { defaultTab: s, source: l });
      }),
      (Ze = [s, u, l]),
      (r[17] = s),
      (r[18] = u),
      (r[19] = l),
      (r[20] = Xe),
      (r[21] = Ze))
    : ((Xe = r[20]), (Ze = r[21])),
    (0, I.useEffect)(Xe, Ze));
  let Qe;
  r[22] === d
    ? (Qe = r[23])
    : ((Qe = (e, t, n) => {
        if (!d(e, t, n)) {
          if (t != null) {
            we({
              disposition: void 0,
              event: t,
              href: e,
              initiator: `open_in_browser_bridge`,
              openTarget: `external-browser`,
            });
            return;
          }
          Se({
            disposition: void 0,
            href: e,
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          });
        }
      }),
      (r[22] = d),
      (r[23] = Qe));
  let U = Qe,
    $e;
  r[24] !== h ||
  r[25] !== x ||
  r[26] !== a ||
  r[27] !== v ||
  r[28] !== p ||
  r[29] !== U ||
  r[30] !== V ||
  r[31] !== m ||
  r[32] !== u ||
  r[33] !== l ||
  r[34] !== b ||
  r[35] !== y
    ? (($e = async (e, t, n) => {
        let r =
            x != null && y != null
              ? {
                  accountId: x.id,
                  userId: y,
                  selectedPlan: t,
                  billingDetails:
                    t == null || te(t) ? void 0 : V?.personalBillingDetails,
                  location: l,
                  startedAtMs: performance.timeOrigin + performance.now(),
                }
              : void 0,
          i = oe({ loginHint: v, statsigClient: b, url: e });
        if (
          x == null ||
          a === w.FREE ||
          (t !== w.PLUS && t !== w.PROLITE && t !== w.PRO && t !== w.PROMAX)
        ) {
          (Ae(u, h, t, l, new URL(i).searchParams.get(`source`)), U(i, n, r));
          return;
        }
        let o = Re(t),
          s = a === w.GO,
          c =
            a === w.PLUS && (t === w.PROLITE || t === w.PRO || t === w.PROMAX),
          d = Te(a) && _e({ currentPlan: a, targetPlan: t }) === `downgrade`,
          f =
            (a === w.PROLITE && t === w.PRO) ||
            ((a === w.PROLITE || a === w.PRO) && t === w.PROMAX);
        if (!s && !c && !d && !f) {
          (Ae(u, h, t, l, new URL(i).searchParams.get(`source`)), U(i, n, r));
          return;
        }
        (je(u, h, t, l),
          se(t),
          await He(
            () => m.fetchQuery(be({ accountId: x.id, updatedPlan: o })),
            (e) => {
              if (d) {
                T({
                  kind: `scheduled_downgrade`,
                  currentPlan: a,
                  pricingCheckout: r,
                  preview: e,
                  updatedPlan: o,
                  webUrl: i,
                });
                return;
              }
              let t = e.default_payment_method;
              if (
                !t?.card_last4?.trim() ||
                V?.minorUnitExponent == null ||
                V.currencyCode.toUpperCase() !== e.currency.toUpperCase()
              ) {
                U(i, n, r);
                return;
              }
              ((B.current = null),
                T({
                  kind: `saved_card_upgrade`,
                  currentPlan: a,
                  pricingCheckout: r,
                  minorUnitExponent: V.minorUnitExponent,
                  paymentMethod: t,
                  preview: e,
                  updatedPlan: o,
                  webUrl: i,
                }));
            },
            (e) => {
              fe(u, p, e) ? O(x?.id ?? null) : U(i, n, r);
            },
            () => se(null),
          ));
      }),
      (r[24] = h),
      (r[25] = x),
      (r[26] = a),
      (r[27] = v),
      (r[28] = p),
      (r[29] = U),
      (r[30] = V),
      (r[31] = m),
      (r[32] = u),
      (r[33] = l),
      (r[34] = b),
      (r[35] = y),
      (r[36] = $e))
    : ($e = r[36]);
  let et = $e,
    tt;
  r[37] !== C || r[38] !== u || r[39] !== l
    ? ((tt = (e) => {
        C != null &&
          t(u, S, {
            ctaAction: e,
            modalType: C.kind,
            source: l,
            targetPlan: Le(C.updatedPlan),
          });
      }),
      (r[37] = C),
      (r[38] = u),
      (r[39] = l),
      (r[40] = tt))
    : (tt = r[40]);
  let W = tt,
    nt;
  r[41] !== C?.kind || r[42] !== u
    ? ((nt = (e) => {
        C?.kind === `saved_card_upgrade` &&
          B.current != null &&
          t(u, ve, { actionType: e, upgradeAttemptId: B.current });
      }),
      (r[41] = C?.kind),
      (r[42] = u),
      (r[43] = nt))
    : (nt = r[43]);
  let G = nt,
    rt;
  r[44] !== x ||
  r[45] !== a ||
  r[46] !== p ||
  r[47] !== R ||
  r[48] !== G ||
  r[49] !== c ||
  r[50] !== U ||
  r[51] !== C ||
  r[52] !== m ||
  r[53] !== u
    ? ((rt = async () => {
        C == null ||
          x == null ||
          R ||
          (de(!0),
          await (async () => {
            try {
              G(
                me.CHATGPT_WEB_SUBSCRIPTION_UPGRADE_CONFIRMATION_ACTION_TYPE_SUBSCRIPTION_UPDATE_REQUEST_STARTED,
              );
              let e = await ae({ accountId: x.id, updatedPlan: C.updatedPlan });
              if (e.status == null || e.status === `pending`) {
                (T(null),
                  e.status == null &&
                    C.kind === `saved_card_upgrade` &&
                    (t(u, De, {
                      changeType:
                        Ee.CHATGPT_SUBSCRIPTION_PLAN_CHANGE_TYPE_UPGRADE,
                      previousPlan: a,
                      selectedPlan: Le(C.updatedPlan),
                    }),
                    u.get(ee).success(
                      p.formatMessage({
                        id: `settings.usage.pricingPlanPage.subscriptionUpdate.upgradeSucceeded`,
                        defaultMessage: `Successfully upgraded plan`,
                        description: `Toast shown after a plan upgrade succeeds`,
                      }),
                    ),
                    c()),
                  await o(`accounts-check`),
                  await Promise.all([
                    m.invalidateQueries({ queryKey: [`accounts`, `check`] }),
                    m.invalidateQueries({ queryKey: [`rate-limit-status`] }),
                  ]));
                return;
              }
              (await ce({ accountId: x.id }),
                U(C.webUrl, void 0, C.pricingCheckout),
                T(null));
            } catch (e) {
              if (fe(u, p, e)) {
                (O(x?.id ?? null), T(null));
                return;
              }
              (U(C.webUrl, void 0, C.pricingCheckout), T(null));
            }
          })().finally(() => {
            de(!1);
          }));
      }),
      (r[44] = x),
      (r[45] = a),
      (r[46] = p),
      (r[47] = R),
      (r[48] = G),
      (r[49] = c),
      (r[50] = U),
      (r[51] = C),
      (r[52] = m),
      (r[53] = u),
      (r[54] = rt))
    : (rt = r[54]);
  let it = rt,
    at = C == null && !z,
    K;
  r[55] !== x?.id || r[56] !== P || r[57] !== u || r[58] !== l
    ? ((K =
        P == null
          ? void 0
          : {
              scope: P,
              onClick: (e, n) => {
                (t(u, S, { ctaAction: e, source: l, targetPlan: n }),
                  O(x?.id ?? null));
              },
            }),
      (r[55] = x?.id),
      (r[56] = P),
      (r[57] = u),
      (r[58] = l),
      (r[59] = K))
    : (K = r[59]);
  let ot = V ?? null,
    st = Ge || (Ke && V == null),
    q;
  r[60] === qe
    ? (q = r[61])
    : ((q = () => {
        qe();
      }),
      (r[60] = qe),
      (r[61] = q));
  let J;
  r[62] !== u || r[63] !== l
    ? ((J = (e, n) => {
        (n === w.SELF_SERVE_BUSINESS_USAGE_BASED &&
          he(u, {
            audience: `workspace`,
            checkoutKind: `codex_team`,
            entryPoint: `upgrade_plan_modal`,
          }),
          t(u, S, { ctaAction: e, source: l, targetPlan: n }));
      }),
      (r[62] = u),
      (r[63] = l),
      (r[64] = J))
    : (J = r[64]);
  let Y;
  r[65] !== z || r[66] !== c || r[67] !== C
    ? ((Y = (e) => {
        !e && C == null && !z && c();
      }),
      (r[65] = z),
      (r[66] = c),
      (r[67] = C),
      (r[68] = Y))
    : (Y = r[68]);
  let X;
  r[69] === et
    ? (X = r[70])
    : ((X = (e, t, n) => {
        et(e, t, n);
      }),
      (r[69] = et),
      (r[70] = X));
  let Z;
  r[71] !== a ||
  r[72] !== s ||
  r[73] !== F ||
  r[74] !== ie ||
  r[75] !== at ||
  r[76] !== K ||
  r[77] !== ot ||
  r[78] !== st ||
  r[79] !== q ||
  r[80] !== J ||
  r[81] !== Y ||
  r[82] !== X
    ? ((Z = (0, L.jsx)(Be, {
        open: at,
        blockedUpgradeAction: K,
        isSubscriptionScheduleLoading: F,
        currentPlan: a,
        defaultTab: s,
        loadingTargetPlan: ie,
        pricingInfo: ot,
        pricingUnavailable: st,
        onRetryPricing: q,
        onCtaClick: J,
        onOpenChange: Y,
        onOpenUrl: X,
      })),
      (r[71] = a),
      (r[72] = s),
      (r[73] = F),
      (r[74] = ie),
      (r[75] = at),
      (r[76] = K),
      (r[77] = ot),
      (r[78] = st),
      (r[79] = q),
      (r[80] = J),
      (r[81] = Y),
      (r[82] = X),
      (r[83] = Z))
    : (Z = r[83]);
  let Q;
  r[84] !== z || r[85] !== c
    ? ((Q = z
        ? (0, L.jsx)(Ie, {
            onBack: () => {
              (O(null), T(null));
            },
            onManage: () => {
              (O(null), T(null), c());
            },
          })
        : null),
      (r[84] = z),
      (r[85] = c),
      (r[86] = Q))
    : (Q = r[86]);
  let $;
  r[87] !== it ||
  r[88] !== R ||
  r[89] !== z ||
  r[90] !== E ||
  r[91] !== W ||
  r[92] !== G ||
  r[93] !== U ||
  r[94] !== C ||
  r[95] !== V
    ? (($ =
        !z && C != null
          ? (0, L.jsx)(ze, {
              disableConfirm: R,
              isUpdating: E,
              onShown: () => {
                C.kind === `saved_card_upgrade` &&
                  B.current == null &&
                  ((B.current = crypto.randomUUID()),
                  G(
                    me.CHATGPT_WEB_SUBSCRIPTION_UPGRADE_CONFIRMATION_ACTION_TYPE_SHOWN,
                  ));
              },
              pricingInfo: V ?? null,
              subscriptionUpdate: C,
              onCancel: () => {
                (W(`cancel`), T(null));
              },
              onConfirm: () => {
                (G(
                  me.CHATGPT_WEB_SUBSCRIPTION_UPGRADE_CONFIRMATION_ACTION_TYPE_PRIMARY_CTA_CLICKED,
                ),
                  W(
                    C.kind === `saved_card_upgrade` &&
                      C.preview.amount_due.amount > 0
                      ? `pay_now`
                      : `confirm`,
                  ),
                  it());
              },
              onGoToWeb: (e) => {
                (W(`go_to_web`), U(C.webUrl, e, C.pricingCheckout), T(null));
              },
              onOpenChange: (e) => {
                e || (W(`dismiss`), E || T(null));
              },
            })
          : null),
      (r[87] = it),
      (r[88] = R),
      (r[89] = z),
      (r[90] = E),
      (r[91] = W),
      (r[92] = G),
      (r[93] = U),
      (r[94] = C),
      (r[95] = V),
      (r[96] = $))
    : ($ = r[96]);
  let ct;
  return (
    r[97] !== Z || r[98] !== Q || r[99] !== $
      ? ((ct = (0, L.jsxs)(L.Fragment, { children: [Z, Q, $] })),
        (r[97] = Z),
        (r[98] = Q),
        (r[99] = $),
        (r[100] = ct))
      : (ct = r[100]),
    ct
  );
}
async function He(e, t, n, r) {
  try {
    t(await e());
  } catch (e) {
    n(e);
  } finally {
    r();
  }
}
var Ue, I, L;
function R() {
  return (R = e(() => {
    ((Ue = T()),
      j(),
      D(),
      c(),
      x(),
      (I = v()),
      u(),
      r(),
      d(),
      se(),
      ie(),
      A(),
      p(),
      Oe(),
      de(),
      k(),
      Me(),
      E(),
      O(),
      m(),
      s(),
      a(),
      ye(),
      C(),
      xe(),
      N(),
      Ne(),
      M(),
      F(),
      P(),
      (L = b()));
  }))();
}
R();
export { Be as UpgradePlanDialog, Ve as UpgradePlanDialogModal };
//# sourceMappingURL=upgrade-dialog-f6144335874d.js.map
