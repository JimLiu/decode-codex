import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B5t as n,
  BJt as r,
  Bvt as i,
  FG as a,
  GDt as o,
  GJt as s,
  Gvt as c,
  HMt as l,
  JDt as u,
  JT as d,
  KJt as f,
  KT as p,
  MKt as m,
  Nin as h,
  Oin as g,
  PG as _,
  Rin as ee,
  S0t as te,
  TE as v,
  UPt as ne,
  WMt as re,
  Y5t as ie,
  YPt as y,
  YT as ae,
  ZRt as b,
  _7t as x,
  bUt as oe,
  cfn as se,
  eOt as ce,
  eln as S,
  f7t as le,
  i7t as C,
  iOt as w,
  ikt as ue,
  lOt as de,
  lkt as fe,
  m7t as T,
  mkt as E,
  n7t as pe,
  nOt as me,
  qMt as he,
  qT as ge,
  rOt as _e,
  sMt as D,
  sfn as O,
  t7t as ve,
  tOt as ye,
  vYt as k,
  wE as A,
  xUt as be,
} from "./app-shared-122c56612a72.js";
import {
  $Ct as xe,
  $T as Se,
  ACt as Ce,
  ASt as we,
  Awt as Te,
  B0t as j,
  BWt as Ee,
  CCt as De,
  CWt as Oe,
  Cjt as ke,
  D9 as Ae,
  DCt as je,
  Dwt as Me,
  Ewt as Ne,
  GCt as M,
  GPt as Pe,
  IWt as Fe,
  KCt as Ie,
  LCt as Le,
  M9 as Re,
  MPt as ze,
  RSt as Be,
  S9 as N,
  SPt as Ve,
  SWt as He,
  Sjt as P,
  T9 as Ue,
  TCt as We,
  VSt as Ge,
  WCt as Ke,
  aGt as F,
  aWt as qe,
  ajt as I,
  cjt as Je,
  eE as Ye,
  eyn as L,
  fwt as Xe,
  gjt as Ze,
  jPt as Qe,
  jSt as $e,
  jX as et,
  kCt as tt,
  kX as nt,
  lWt as rt,
  lwt as it,
  nyn as at,
  oWt as ot,
  ojt as st,
  pwt as ct,
  q0t as lt,
  swt as R,
  tE as ut,
  tyn as dt,
  uWt as ft,
  wWt as pt,
  wjt as mt,
  x9 as ht,
  xPt as gt,
  xWt as _t,
  xjt as vt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Dv as yt,
  Ov as bt,
  Tv as xt,
  bv as St,
  io as z,
  kv as Ct,
  wv as wt,
  xv as Tt,
} from "./app-primary-1a9a7a89414a.js";
import { _ as Et, c as Dt } from "./business-checkout-a788e1236aa6.js";
import { t as Ot } from "./pricing-page-defaults-6209cf1c5c44.js";
import {
  f as kt,
  i as At,
  n as jt,
  o as Mt,
  p as Nt,
  r as Pt,
  s as Ft,
} from "./types-1360f01f5925.js";
import {
  S as B,
  d as It,
  f as Lt,
  g as Rt,
  h as zt,
  i as Bt,
  m as Vt,
  v as Ht,
  x as Ut,
  y as Wt,
} from "./plan-names-c0397f7cf7f2.js";
import {
  d as Gt,
  l as Kt,
  u as qt,
} from "./chatgpt_subscription-3c17a9c54ef1.js";
import { i as Jt, t as Yt } from "./queries-b1b92c41449e.js";
import { n as Xt, t as Zt } from "./beacon-renewal-eligibility-6ea1ac57b06e.js";
import {
  n as Qt,
  r as $t,
  t as en,
} from "./payment-upgrade-analytics-31003fc4e782.js";
import {
  a as tn,
  i as nn,
  n as rn,
  o as an,
  r as on,
  s as sn,
  t as cn,
} from "./actions-5571d3ea0fae.js";
import {
  n as ln,
  r as un,
  t as dn,
} from "./subscription-update-plan-c4639aa28585.js";
function V() {
  return (V = e(() => {
    Re({
      buyNow: {
        id: `chatgpt.pricing.paidPlanCta.button.buyNow`,
        defaultMessage: `Buy now`,
      },
      startNow: {
        id: `chatgpt.pricing.paidPlanCta.button.startNow`,
        defaultMessage: `Start now`,
      },
      getStarted: {
        id: `chatgpt.pricing.paidPlanCta.button.getStarted`,
        defaultMessage: `Get started`,
      },
    });
  }))();
}
function fn(e) {
  if (!(typeof window > `u`))
    try {
      let t = `oai/apps/contextualUpsellId`;
      if (e.upsellContextId == null) {
        window.localStorage.removeItem(t);
        return;
      }
      window.localStorage.setItem(
        t,
        JSON.stringify({
          value: {
            upsellContextId: e.upsellContextId,
            threadId: e.sourceThreadId,
          },
          expiresAt: Date.now() + 18e5,
        }),
      );
    } catch {}
}
var pn;
function mn() {
  return (mn = e(() => {
    (Pt(),
      z(),
      Mt({
        codex_upgrade_location: jt(
          `finances blank slate.sidebar profile.tiny bar.Upper right settings menu.thread_header_generic_upgrade_pill_button.thread_header_generic_free_trial_upgrade_pill_button.File upload drag-and-drop rate limit modal.Rate limited file upload menu item.file_attachment_size_limit_eyebrow.projects file upsell banner.Prompt textarea rate limit banner.Library storage limit modal.Library storage limit toast.library_storage_limit_banner.library_storage_usage_settings.Delayed image generation card.memory_settings_upgrade_link.chatgpt_memories_upgrade_button.Voice Rate Limit Markdown Pricing Link.Voice Mode Upgrade To Plus Modal.Voice Mode Upgrade To Pro Modal.tpp work toggle upsell.fullscreen-workspace-switcher.ads-about-modal.ads-onboarding.ads_controls_change_plan`.split(
            `.`,
          ),
        ),
        codex_checkout_origin: At(`work`).optional(),
        codex_upsell_context: jt([`file_upload`, `work`]).optional(),
        codex_source_thread: Ft().uuid().optional(),
        codex_promo_handoff: At(`plus-1-month-free-for-go`).optional(),
      }),
      (pn = [
        `codex_upgrade_location`,
        `codex_checkout_origin`,
        `codex_upsell_context`,
        `codex_source_thread`,
        `codex_promo_handoff`,
      ]));
  }))();
}
function hn(e) {
  let t = (0, Cn.c)(16),
    { modal: r, returnPath: i } = e,
    o = r !== void 0 && r,
    s = pe(),
    c = C(),
    { accountId: l, userId: u } = a(),
    { data: d, isLoading: f } = lt(`always`),
    p;
  t[0] === s ? (p = t[1]) : ((p = null), (t[0] = s), (t[1] = p));
  let m = p,
    h,
    g;
  if (
    (t[2] !== l || t[3] !== m || t[4] !== s || t[5] !== c || t[6] !== u
      ? ((h = () => {
          if (m == null || l == null || u == null) return;
          fn(m);
          let e = new URLSearchParams(s.search);
          for (let t of pn) e.delete(t);
          c(
            { pathname: s.pathname, search: e.toString(), hash: s.hash },
            {
              replace: !0,
              state: {
                ...s.state,
                upgradeContext: {
                  accountId: l,
                  userId: u,
                  context: m,
                  search: s.search,
                },
              },
            },
          );
        }),
        (g = [l, m, s, c, u]),
        (t[2] = l),
        (t[3] = m),
        (t[4] = s),
        (t[5] = c),
        (t[6] = u),
        (t[7] = h),
        (t[8] = g))
      : ((h = t[7]), (g = t[8])),
    (0, H.useEffect)(h, g),
    m != null)
  )
    return null;
  if (d == null) {
    let e;
    return (
      t[9] === f
        ? (e = t[10])
        : ((e = f
            ? (0, U.jsx)(`main`, { className: `h-full bg-surface` })
            : (0, U.jsx)(n, { to: `/`, replace: !0 })),
          (t[9] = f),
          (t[10] = e)),
      e
    );
  }
  let _ = `${l ?? ``}:${d.id}:${u ?? ``}`,
    ee;
  return (
    t[11] !== d || t[12] !== o || t[13] !== i || t[14] !== _
      ? ((ee = (0, U.jsx)(
          gn,
          { currentAccount: d, modal: o, returnPath: i },
          _,
        )),
        (t[11] = d),
        (t[12] = o),
        (t[13] = i),
        (t[14] = _),
        (t[15] = ee))
      : (ee = t[15]),
    ee
  );
}
function gn(e) {
  let o = (0, Cn.c)(231),
    { currentAccount: c, modal: l, returnPath: d } = e,
    f = l !== void 0 && l,
    p = T(s),
    m = ee(),
    [g] = (0, H.useState)(Sn),
    _ = pe(),
    v = C(),
    ne = ve(`/`),
    ie = Me(),
    b = p.queryClient,
    se = a(),
    { accountId: S, email: le, userId: w } = se,
    E = he();
  ae();
  let _e = re(`2437304967`),
    O = _.state ?? null,
    k = O?.subscriptionRenewalEntry,
    [A, Te] = (0, H.useState)(!1),
    [j, Ne] = (0, H.useState)(null),
    M = k?.accountId === S && k.userId === w && S === c.id,
    Pe = k != null && !M,
    Re,
    Be;
  (o[0] !== S ||
  o[1] !== _.hash ||
  o[2] !== _.pathname ||
  o[3] !== _.search ||
  o[4] !== v ||
  o[5] !== k ||
  o[6] !== O ||
  o[7] !== w
    ? ((Re = () => {
        if (
          O == null ||
          k == null ||
          S == null ||
          w == null ||
          (k.accountId === S && k.userId === w)
        )
          return;
        let e = { ...O };
        (delete e.subscriptionRenewalEntry,
          v(
            { pathname: _.pathname, search: _.search, hash: _.hash },
            { replace: !0, state: e },
          ));
      }),
      (Be = [S, _.hash, _.pathname, _.search, v, k, O, w]),
      (o[0] = S),
      (o[1] = _.hash),
      (o[2] = _.pathname),
      (o[3] = _.search),
      (o[4] = v),
      (o[5] = k),
      (o[6] = O),
      (o[7] = w),
      (o[8] = Re),
      (o[9] = Be))
    : ((Re = o[8]), (Be = o[9])),
    (0, H.useEffect)(Re, Be));
  let N = c.id,
    He = bt({ accountId: N, search: _.search, state: _.state }),
    P = He == null ? null : { ...He, accountId: N },
    Ue = P == null && (wt(_.search) || (O != null && `beaconUpgrade` in O)),
    We = Ue && (wt(_.search) || yt(_.state) == null),
    F = P?.returnPath ?? (Ue ? `/` : (d ?? O?.returnPath ?? `/`)),
    I =
      S != null &&
      w != null &&
      O?.upgradeContext?.accountId === S &&
      O.upgradeContext.userId === w
        ? O.upgradeContext.context
        : null,
    L = O?.source ?? I?.openModalLocation ?? `direct_navigation`;
  P == null ? Ue && (L = `direct_navigation`) : (L = St);
  let $e = I == null ? _.search : (O?.upgradeContext?.search ?? _.search),
    et = f ? _.pathname : `/`,
    rt = f ? $e : ``,
    st;
  o[10] !== et || o[11] !== rt
    ? ((st = _t({ pathname: et, search: rt })),
      (o[10] = et),
      (o[11] = rt),
      (o[12] = st))
    : (st = o[12]);
  let lt = ve(st),
    R =
      c.plan_type === `free_workspace`
        ? D.FREE_WORKSPACE
        : (ot(c.plan_type)?.pricePlan ?? null),
    ut;
  o[13] === _.search
    ? (ut = o[14])
    : ((ut = Oe(_.search)), (o[13] = _.search), (o[14] = ut));
  let pt = ut,
    mt = O?.defaultTab ?? pt.defaultTab;
  P != null &&
    (mt = P.targetPlan === D.SELF_SERVE_BUSINESS ? `business` : `personal`);
  let vt = S != null && R != null,
    xt;
  o[15] === vt
    ? (xt = o[16])
    : ((xt = { enabled: vt }), (o[15] = vt), (o[16] = xt));
  let {
      data: z,
      isLoading: Et,
      isFetching: Ot,
      isError: At,
      refetch: jt,
    } = x(ce, S, xt),
    Mt,
    Nt;
  (o[17] !== S || o[18] !== M || o[19] !== _.key || o[20] !== b
    ? ((Mt = () => {
        if (!M || S == null) return;
        let e = !0;
        return (
          b
            .fetchQuery({ queryKey: me(S), queryFn: ye, staleTime: 0 })
            .then(() => {
              e && Ne(_.key);
            })
            .catch(xn),
          () => {
            e = !1;
          }
        );
      }),
      (Nt = [S, M, _.key, b]),
      (o[17] = S),
      (o[18] = M),
      (o[19] = _.key),
      (o[20] = b),
      (o[21] = Mt),
      (o[22] = Nt))
    : ((Mt = o[21]), (Nt = o[22])),
    (0, H.useEffect)(Mt, Nt));
  let Pt = S == null ? null : z?.accounts[S],
    Ft;
  o[23] !== Ot ||
  o[24] !== c.plan_type ||
  o[25] !== _.key ||
  o[26] !== Pt ||
  o[27] !== j
    ? ((Ft =
        j === _.key &&
        !Ot &&
        Pt != null &&
        Pt.account.plan_type === c.plan_type &&
        Zt(Pt)),
      (o[23] = Ot),
      (o[24] = c.plan_type),
      (o[25] = _.key),
      (o[26] = Pt),
      (o[27] = j),
      (o[28] = Ft))
    : (Ft = o[28]);
  let Ut = Ft,
    Wt = M && Ut,
    Gt,
    Jt;
  (o[29] !== z ||
  o[30] !== Ot ||
  o[31] !== Ut ||
  o[32] !== M ||
  o[33] !== _.hash ||
  o[34] !== _.key ||
  o[35] !== _.pathname ||
  o[36] !== _.search ||
  o[37] !== v ||
  o[38] !== O ||
  o[39] !== j
    ? ((Gt = () => {
        if (!M || j !== _.key || Ot || Ut || z == null || O == null) return;
        let e = { ...O };
        (delete e.subscriptionRenewalEntry,
          v(
            { pathname: _.pathname, search: _.search, hash: _.hash },
            { replace: !0, state: e },
          ));
      }),
      (Jt = [z, Ot, Ut, M, _.hash, _.key, _.pathname, _.search, v, O, j]),
      (o[29] = z),
      (o[30] = Ot),
      (o[31] = Ut),
      (o[32] = M),
      (o[33] = _.hash),
      (o[34] = _.key),
      (o[35] = _.pathname),
      (o[36] = _.search),
      (o[37] = v),
      (o[38] = O),
      (o[39] = j),
      (o[40] = Gt),
      (o[41] = Jt))
    : ((Gt = o[40]), (Jt = o[41])),
    (0, H.useEffect)(Gt, Jt));
  let Xt = S == null ? null : z?.accounts[S]?.eligible_promo_campaigns,
    en = Lt(`plus`, R, Xt?.plus),
    nn = Lt(`go`, R, Xt?.go),
    rn = new URLSearchParams(_.search),
    sn;
  o[42] === _.search
    ? (sn = o[43])
    : ((sn = Dt(_.search)), (o[42] = _.search), (o[43] = sn));
  let un = sn,
    V =
      (R === D.FREE || R === D.FREE_WORKSPACE) &&
      Xt?.team?.metadata.plan_name === `chatgptteamplan` &&
      Xt.team.id === un.promoCampaign
        ? Xt.team
        : void 0;
  rn.get(`from_webview`) === `ios` &&
    (/iPad|iPhone|iPod/.test(r()) ||
      (globalThis.navigator?.platform === `MacIntel` &&
        navigator.maxTouchPoints));
  let fn;
  o[44] === !1
    ? (fn = o[45])
    : ((fn = () => void 0), (o[44] = !1), (o[45] = fn));
  let [pn] = (0, H.useState)(fn),
    mn = It({
      requestedPromoCampaignId: rn.get(`promo_campaign`) ?? void 0,
      eligiblePlusPromoCampaignId: en?.id,
      eligibleGoPromoCampaignId: nn?.id,
      promoCampaignHandoffId: I?.promoCampaignHandoffId ?? void 0,
      shouldAutoApplyPlusOneMonthFreePromo: !_e,
    }),
    hn = {};
  for (let e of [D.PLUS, D.GO]) {
    let t = e === D.PLUS ? en : nn,
      n =
        (P?.targetPlan === e ? P.promoCampaignId : null) ??
        zt({
          plan: e,
          promoCampaignId: mn,
          eligiblePromoCampaignId: t?.id,
          suppressGoFallback: rn.get(`promoCode`) === `plus-1-month-free`,
        });
    if (n == null) continue;
    let r = Vt(e, n, m);
    (n.startsWith(`resurrection-discount-v1-`) &&
      (r = t?.id === n ? { ...t.metadata, promotion_type_label: null } : null),
      r != null && (hn[e] = { plan: e, metadata: r, campaignId: n }));
  }
  if (V != null) {
    let e;
    (o[46] !== V.id || o[47] !== V.metadata
      ? ((e = {
          plan: D.SELF_SERVE_BUSINESS,
          metadata: V.metadata,
          campaignId: V.id,
        }),
        (o[46] = V.id),
        (o[47] = V.metadata),
        (o[48] = e))
      : (e = o[48]),
      (hn[D.SELF_SERVE_BUSINESS] = e));
  }
  O?.offer != null && (hn[O.offer.plan] = O.offer);
  let gn =
      S != null &&
      z?.accounts[S]?.entitlement.has_active_subscription === !0 &&
      z.accounts[S]?.last_active_subscription.purchase_origin_platform ===
        `chatgpt_no_payment_trial`,
    kn = S == null ? null : z?.accounts[S]?.entitlement.renews_at,
    An,
    jn;
  o[49] !== g || o[50] !== kn
    ? ((An = kn == null ? NaN : Date.parse(kn)),
      (jn = Number.isFinite(An) ? Math.ceil((An - g * 1e3) / 864e5) : null),
      (o[49] = g),
      (o[50] = kn),
      (o[51] = An),
      (o[52] = jn))
    : ((An = o[51]), (jn = o[52]));
  let Mn = jn,
    Nn;
  o[53] !== S || o[54] !== w
    ? ((Nn = { accountId: S, userId: w }),
      (o[53] = S),
      (o[54] = w),
      (o[55] = Nn))
    : (Nn = o[55]);
  let Pn;
  o[56] === !1
    ? (Pn = o[57])
    : ((Pn = { enabled: !1 }), (o[56] = !1), (o[57] = Pn));
  let { data: Fn, isLoading: In } = x(nt, Nn, Pn),
    Ln = z == null && At,
    W = Et || !1,
    Rn;
  o[58] !== S ||
  o[59] !== z?.accounts ||
  o[60] !== W ||
  o[61] !== !1 ||
  o[62] !== E ||
  o[63] !== Fn?.email_domain_type
    ? ((Rn = void 0),
      (o[58] = S),
      (o[59] = z?.accounts),
      (o[60] = W),
      (o[61] = !1),
      (o[62] = E),
      (o[63] = Fn?.email_domain_type),
      (o[64] = Rn))
    : (Rn = o[64]);
  let zn = Rn,
    Bn = mt ?? zn?.defaultTab ?? `personal`,
    [G, K] = (0, H.useState)(null),
    [Vn, Hn] = (0, H.useState)(null),
    [Un, q] = (0, H.useState)(null),
    [Wn, Gn] = (0, H.useState)(!1),
    [Kn, qn] = (0, H.useState)(null),
    Jn = c?.id ?? ``,
    Yn;
  o[65] === R ? (Yn = o[66]) : ((Yn = ft(R)), (o[65] = R), (o[66] = Yn));
  let Xn = Yn,
    Zn = Xn && Jn !== ``,
    Qn;
  o[67] === Zn
    ? (Qn = o[68])
    : ((Qn = { enabled: Zn }), (o[67] = Zn), (o[68] = Qn));
  let { data: $n, isLoading: er } = x(Yt, Jn, Qn),
    tr = Xn && Jn !== ``,
    nr;
  o[69] === tr
    ? (nr = o[70])
    : ((nr = { enabled: tr }), (o[69] = tr), (o[70] = nr));
  let { data: rr, isLoading: ir } = x(je, Jn, nr),
    ar;
  o[71] !== c?.id || o[72] !== $n || o[73] !== Kn || o[74] !== rr
    ? ((ar =
        Kn != null && Kn === c?.id ? `upgrades_and_promotions` : Ke($n, rr)),
      (o[71] = c?.id),
      (o[72] = $n),
      (o[73] = Kn),
      (o[74] = rr),
      (o[75] = ar))
    : (ar = o[75]);
  let or = ar,
    sr = Xn && Jn !== `` && (er || ir),
    cr =
      G != null &&
      (G.owner == null || (G.owner.accountId === c.id && G.owner.userId === w)),
    lr =
      cr &&
      G.kind !== `scheduled_downgrade` &&
      or != null &&
      (or === `upgrades_and_promotions` ||
        G.upgrade?.promoCode != null ||
        G.upgrade?.promoCampaign != null),
    ur = lr || (G != null && G.kind !== `scheduled_downgrade` && sr),
    J = (Kn != null && Kn === c?.id) || lr,
    [dr, fr] = (0, H.useState)(!1),
    [pr, mr] = (0, H.useState)(null),
    [hr, gr] = (0, H.useState)(null),
    [Y, _r] = (0, H.useState)(null),
    vr = (0, H.useRef)(null),
    yr = (0, H.useRef)(0),
    X = (0, H.useRef)(null),
    br = Ae(),
    xr = ge(`(prefers-reduced-motion: reduce)`),
    [Z, Sr] = (0, H.useState)(null),
    Cr = R != null,
    wr = O?.offer?.metadata,
    Tr;
  o[76] === wr ? (Tr = o[77]) : ((Tr = tn(wr)), (o[76] = wr), (o[77] = Tr));
  let Er;
  o[78] !== Cr || o[79] !== Tr
    ? ((Er = { enabled: Cr, personalPricingCurrency: Tr }),
      (o[78] = Cr),
      (o[79] = Tr),
      (o[80] = Er))
    : (Er = o[80]);
  let { data: Q, isError: Dr, isSuccess: Or, refetch: kr } = Le(Er),
    Ar,
    jr;
  (o[81] !== N ||
  o[82] !== _.hash ||
  o[83] !== _.pathname ||
  o[84] !== _.search ||
  o[85] !== _.state ||
  o[86] !== v ||
  o[87] !== O
    ? ((Ar = () => {
        let e = bt({ accountId: N, search: _.search, state: _.state }),
          t = wt(_.search);
        if (e == null && (t || yt(_.state) == null)) return;
        let n = O?.beaconUpgrade != null,
          r = e != null && e.accountId !== N;
        if (!t && !r && !(n && e == null)) return;
        let i = O;
        (e == null
          ? O != null &&
            ((i = {
              ...O,
              ...(O.source === `beacon_upsell`
                ? { returnPath: `/`, source: `direct_navigation` }
                : {}),
            }),
            delete i.beaconUpgrade)
          : (i = {
              defaultTab:
                e.targetPlan === D.SELF_SERVE_BUSINESS
                  ? `business`
                  : (O?.defaultTab ?? `personal`),
              ...O,
              beaconUpgrade: { ...e, accountId: N },
              returnPath: e.returnPath,
              source: St,
            }),
          v(
            { hash: _.hash, pathname: _.pathname, search: Ct(_.search) },
            { replace: !0, state: i },
          ));
      }),
      (jr = [N, _.hash, _.pathname, _.search, _.state, v, O]),
      (o[81] = N),
      (o[82] = _.hash),
      (o[83] = _.pathname),
      (o[84] = _.search),
      (o[85] = _.state),
      (o[86] = v),
      (o[87] = O),
      (o[88] = Ar),
      (o[89] = jr))
    : ((Ar = o[88]), (jr = o[89])),
    (0, H.useEffect)(Ar, jr));
  let Mr;
  o[90] !== W || o[91] !== R || o[92] !== Bn || o[93] !== p || o[94] !== L
    ? ((Mr = () => {
        R == null || W || t(p, be, { defaultTab: Bn, source: L });
      }),
      (o[90] = W),
      (o[91] = R),
      (o[92] = Bn),
      (o[93] = p),
      (o[94] = L),
      (o[95] = Mr))
    : (Mr = o[95]);
  let Nr;
  (o[96] !== W || o[97] !== R || o[98] !== Bn || o[99] !== p || o[100] !== L
    ? ((Nr = [W, R, Bn, p, L]),
      (o[96] = W),
      (o[97] = R),
      (o[98] = Bn),
      (o[99] = p),
      (o[100] = L),
      (o[101] = Nr))
    : (Nr = o[101]),
    (0, H.useEffect)(Mr, Nr));
  let Pr;
  o[102] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pr = () => () => X.current?.abort()), (o[102] = Pr))
    : (Pr = o[102]);
  let Fr;
  (o[103] === _.key
    ? (Fr = o[104])
    : ((Fr = [_.key]), (o[103] = _.key), (o[104] = Fr)),
    (0, H.useEffect)(Pr, Fr));
  let Ir, Lr;
  if (
    (o[105] !== cr || o[106] !== J
      ? ((Ir = () => {
          if (J || !cr) return;
          let e = X.current;
          return () => {
            e != null &&
              Ye(e.signal)?.record(`modal_lifecycle_ended`, {
                lifecycleReason: `unmounted`,
              });
          };
        }),
        (Lr = [cr, J]),
        (o[105] = cr),
        (o[106] = J),
        (o[107] = Ir),
        (o[108] = Lr))
      : ((Ir = o[107]), (Lr = o[108])),
    (0, H.useEffect)(Ir, Lr),
    We)
  ) {
    let e;
    return (
      o[109] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, U.jsx)(n, { to: `/`, replace: !0 })), (o[109] = e))
        : (e = o[109]),
      e
    );
  }
  if (R == null) {
    let e;
    return (
      o[110] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, U.jsx)(n, { to: `/`, replace: !0 })), (o[110] = e))
        : (e = o[110]),
      e
    );
  }
  if (W) {
    let e;
    return (
      o[111] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, U.jsx)(`main`, { className: `h-full bg-surface` })),
          (o[111] = e))
        : (e = o[111]),
      e
    );
  }
  let Rr;
  o[112] !== c.id ||
  o[113] !== le ||
  o[114] !== ne ||
  o[115] !== _ ||
  o[116] !== v ||
  o[117] !== ie ||
  o[118] !== xr ||
  o[119] !== F ||
  o[120] !== O ||
  o[121] !== p ||
  o[122] !== E ||
  o[123] !== br ||
  o[124] !== w
    ? ((Rr = (e, t, n, r) => {
        if (ie(e, t, n, r)) return;
        let i = we({ loginHint: le, statsigClient: E, url: e });
        if (t != null) {
          dt({ event: t, href: i, initiator: `open_in_browser_bridge` });
          return;
        }
        at({ href: i, initiator: `open_in_browser_bridge` });
      }),
      (o[112] = c.id),
      (o[113] = le),
      (o[114] = ne),
      (o[115] = _),
      (o[116] = v),
      (o[117] = ie),
      (o[118] = xr),
      (o[119] = F),
      (o[120] = O),
      (o[121] = p),
      (o[122] = E),
      (o[123] = br),
      (o[124] = w),
      (o[125] = Rr))
    : (Rr = o[125]);
  let $ = Rr,
    zr;
  o[126] !== m || o[127] !== p
    ? ((zr = () => {
        p.get(y).danger(
          m.formatMessage({
            id: `settings.usage.pricingPlanPage.paidPromotionUnavailable`,
            defaultMessage: `This offer isn’t available right now. Please try again later.`,
            description: `Error shown when a promotional subscription upgrade cannot be completed safely`,
          }),
          {
            errorAnalytics: {
              toastId: `pricingPlanPage.paidPromotionUnavailable`,
            },
          },
        );
      }),
      (o[126] = m),
      (o[127] = p),
      (o[128] = zr))
    : (zr = o[128]);
  let Br = zr,
    Vr = async (e, n, r, a, o) => {
      if (Vn != null || Ue || Pe) return;
      let s = O?.offer?.plan === n ? O.offer : void 0,
        l = s?.promoCode ?? void 0,
        d = s?.metadata,
        f =
          l != null &&
          Xe({ promoCode: l, referralCode: s?.referralCode, promoMetadata: d }),
        h = l != null && d?.plan_type_change === `equal` && !gn,
        _ =
          an(gn ? D.FREE : R, n, a) ??
          (s == null
            ? null
            : new URL(s.returnPath, `https://chatgpt.com`).href);
      if (_ == null) return;
      let ee = de(n),
        ne = ee ? void 0 : Q?.personalBillingDetails;
      if (!ee && ne == null && !f) return;
      let re =
          w == null
            ? void 0
            : {
                accountId: c.id,
                userId: w,
                selectedPlan: n,
                billingDetails: ne,
                location: L,
                startedAtMs: performance.timeOrigin + performance.now(),
              },
        ie = r.currentTarget,
        ae =
          P?.targetPlan === n || (P?.targetPlan === D.PRO && n === D.PROLITE);
      t(p, oe, { ctaAction: e, source: L, targetPlan: n });
      let x = P;
      if (
        ae &&
        R === D.FREE &&
        n === D.GO &&
        P.accountId === N &&
        P.promoCampaignId == null
      ) {
        X.current?.abort();
        let e = new AbortController();
        X.current = e;
        let t = () => !e.signal.aborted && p.get(ue) === N && p.get(fe) === w;
        q(n);
        let r = await p.query.getOrFetch(ce, N).catch(bn);
        if (!t()) return;
        q(null);
        let i = r?.accounts[N];
        if (i?.account.account_id !== N) {
          Br();
          return;
        }
        i.eligible_promo_campaigns?.go?.id === `go-1-month-free` &&
          (x = { ...P, promoCampaignId: Bt });
      }
      let S = _,
        C =
          (ae ? x?.promoCampaignId : null) ??
          (s == null && (n !== D.SELF_SERVE_BUSINESS || a === `month`)
            ? hn[n]?.campaignId
            : void 0);
      if (C != null) {
        let e = new URL(_);
        (e.searchParams.set(`promo_campaign`, C), (S = e.href));
      }
      if (O?.offer?.plan === n) {
        let e = new URL(_);
        (O.offer.promoCode != null &&
          e.searchParams.set(`promoCode`, O.offer.promoCode),
          O.offer.referralCode != null &&
            e.searchParams.set(`referralCode`, O.offer.referralCode),
          O.offer.checkoutSource != null &&
            e.searchParams.set(`source`, O.offer.checkoutSource),
          e.searchParams.set(`offer_return_path`, O.offer.returnPath),
          (S = e.href));
      }
      ae && x != null && (S = Tt(S, x));
      let T = S;
      if (
        (n === D.SELF_SERVE_BUSINESS_USAGE_BASED &&
          Ge(p, {
            audience: `workspace`,
            checkoutKind: `codex_team`,
            entryPoint: `pricing_plan_page`,
          }),
        f)
      ) {
        if (!le) {
          p.get(y).danger(m.formatMessage(B.promotionEmailRequired), {
            errorAnalytics: {
              toastId: `pricingPlanPage.promotionEmailRequired`,
            },
          });
          return;
        }
        X.current?.abort();
        let e = new AbortController();
        ((X.current = e), Gn(!1), K(null));
        let r = () =>
            !e.signal.aborted && p.get(ue) === c.id && p.get(fe) === w,
          a = p.query.getData(ce, c.id)?.accounts[c.id],
          o = (e, n) => {
            let r = n === void 0 ? d : n;
            t(p, gt, {
              accountId: c.id,
              organizationId: a?.account.organization_id ?? void 0,
              subscriptionId:
                a?.last_active_subscription.subscription_id ?? void 0,
              eventType: e,
              location: `PricingColumnPrimaryCtaButton`,
              promoCode: l,
              planName: r?.plan_name,
            });
          };
        (q(n),
          o(Ve.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_CODE_SUBMITTED),
          await (async () => {
            let t = await i
              .safePost(`/promotions/{promo_code}/claim`, {
                parameters: { path: { promo_code: l } },
                additionalHeaders: { [te]: c.id },
                signal: e.signal,
              })
              .catch((e) => {
                throw (
                  r() &&
                    o(Ve.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_REDEMPTION_FAILED),
                  e
                );
              });
            if (r()) {
              if (!t.is_eligible || t.metadata == null) {
                (o(Ve.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_REDEMPTION_FAILED),
                  p
                    .get(y)
                    .danger(
                      t.ineligible_reason?.message ??
                        m.formatMessage(B.promotionClaimError),
                      {
                        errorAnalytics: {
                          toastId: `pricingPlanPage.promotionClaimError`,
                        },
                      },
                    ));
                return;
              }
              (o(
                Ve.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_REDEMPTION_SUCCEEDED,
                t.metadata,
              ),
                xe(),
                p.get(y).success(m.formatMessage(B.promotionClaimSuccess)),
                await u(`accounts-check`),
                r() && v(F, { replace: !0 }));
            }
          })()
            .catch(() => {
              r() &&
                p.get(y).danger(m.formatMessage(B.promotionClaimError), {
                  errorAnalytics: {
                    toastId: `pricingPlanPage.promotionClaimError`,
                  },
                });
            })
            .finally(() => {
              r() && q(null);
            }));
        return;
      }
      if (
        R === D.FREE ||
        gn ||
        (n !== D.GO &&
          n !== D.PLUS &&
          n !== D.PROLITE &&
          n !== D.PRO &&
          n !== D.PROMAX)
      ) {
        let e =
          O?.offer?.plan === n
            ? p.query.getData(ce, c.id)?.accounts[c.id]
            : void 0;
        (Qt(p, se, n, L, new URL(T).searchParams.get(`source`)),
          $(
            T,
            r,
            re == null
              ? void 0
              : {
                  ...re,
                  promo:
                    R === D.FREE && O?.offer?.plan === n
                      ? {
                          promoCode: O.offer.promoCode,
                          referralCode: O.offer.referralCode,
                          planName: O.offer.metadata.plan_name,
                          subscriptionId:
                            e?.last_active_subscription.subscription_id ??
                            void 0,
                          organizationId: e?.account.organization_id ?? void 0,
                        }
                      : void 0,
                },
            o,
          ));
        return;
      }
      if (!ft(R)) return;
      if (
        l == null &&
        C == null &&
        n !== D.PROMAX &&
        qe({ currentPlan: R, targetPlan: n }) === `downgrade`
      ) {
        if (w == null || z?.accounts[c.id] == null) {
          p.get(y).danger(m.formatMessage(B.subscriptionUpdateUnavailable), {
            errorAnalytics: {
              toastId: `pricingPlanPage.subscriptionUpdateUnavailable`,
            },
          });
          return;
        }
        ($t(p, se, n, L),
          X.current?.abort(),
          K(null),
          _r({ accountId: c.id, userId: w, targetPlan: n }));
        return;
      }
      if (
        ae &&
        x?.promoCampaignId != null &&
        (R !== D.GO ||
          n !== D.PLUS ||
          x.promoCampaignId !== `plus-1-month-free-for-go`)
      ) {
        Br();
        return;
      }
      let pe = dn(n),
        me = R === D.GO,
        he = R === D.PLUS && (n === D.PROLITE || n === D.PRO || n === D.PROMAX),
        ge =
          (R === D.PRO && n === D.PROLITE) ||
          (R === D.PROMAX && (n === D.PROLITE || n === D.PRO)),
        _e =
          (R === D.PROLITE && n === D.PRO) ||
          ((R === D.PROLITE || R === D.PRO) && n === D.PROMAX);
      if (l == null && !h && !me && !he && !ge && !_e) {
        (Qt(p, se, n, L, new URL(T).searchParams.get(`source`)),
          $(T, r, re, o));
        return;
      }
      X.current?.abort();
      let ve = new AbortController();
      ((X.current = ve), Gn(!1), K(null));
      let { signal: ye } = ve,
        k = () => !ye.aborted && p.get(ue) === c.id && p.get(fe) === w;
      (q(n), fr(!1), mr(null));
      let A = () => {
        p.get(y).danger(m.formatMessage(B.subscriptionUpdateUnavailable), {
          errorAnalytics: {
            toastId: `pricingPlanPage.subscriptionUpdateUnavailable`,
          },
        });
      };
      if (w == null) {
        (A(), q(null));
        return;
      }
      $t(p, se, n, L);
      let be =
          h && z?.accounts[c.id]?.entitlement.billing_period === `yearly`
            ? `year`
            : `month`,
        Se = null;
      if (d != null && l != null && Q?.monthlyAmounts[n] != null) {
        let e = Q.monthlyAmounts[n],
          t =
            h && z?.accounts[c.id]?.entitlement.billing_period === `yearly`
              ? Q.yearlyAmounts[n]
              : e;
        if (t == null) {
          (A(), q(null));
          return;
        }
        let r = m.formatNumber(
            h && z?.accounts[c.id]?.entitlement.billing_period === `yearly`
              ? t * 12
              : t,
            {
              style: `currency`,
              currency: Q.currencyCode,
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            },
          ),
          i = m.formatNumber(
            Math.max(0, ct(e * (d.duration?.num_periods ?? 1), d.discount)),
            {
              style: `currency`,
              currency: Q.currencyCode,
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            },
          );
        Se = {
          copy: Rt({
            intl: m,
            planName: n,
            promoMetadata: d,
            formattedCost: r,
            formattedDiscountedCost: i,
            daysUntilPlanRenews: Mn,
          }),
          formattedCost: r,
          formattedDiscountedCost: i,
        };
      }
      let Ce = Number.isFinite(An) ? new Date(An) : null;
      if (h) {
        let e = z?.accounts[c.id]?.entitlement.cancels_at,
          t = e == null ? NaN : Date.parse(e);
        Ce = Ht({
          daysUntilPlanRenews: Mn,
          daysUntilSubscriptionCancelAt: Number.isFinite(t)
            ? Math.ceil((t - g * 1e3) / 864e5)
            : null,
        });
      }
      let we =
        Se != null && Ce != null
          ? {
              planType: n,
              currentPlanType: d?.plan_type_change === `downgrade` ? R : void 0,
              renewalDateFormatted: m.formatDate(Ce, {
                year: `numeric`,
                month: `long`,
                day: `numeric`,
              }),
              fullPriceResumeDateFormatted: m.formatDate(
                Se.copy.fullPriceResumeDateTimestamp,
                { year: `numeric`, month: `long`, day: `numeric` },
              ),
              formattedDiscountedCost: Se.formattedDiscountedCost,
              billingInterval: be,
              currencySign: ``,
              planCost: Se.formattedCost,
            }
          : null;
      if (h) {
        if (we == null) {
          (A(), q(null));
          return;
        }
        (K({
          kind: `promotional_renewal`,
          pricingCheckout: re,
          owner: { accountId: c.id, userId: w },
          upgrade: { accountId: c.id, userId: w, initialPlan: R, promoCode: l },
          updatedPlan: pe,
          webUrl: T,
          renewal: we,
        }),
          q(null));
        return;
      }
      let Te = async (e) => {
        let t = async (e) => {
          if (ge || w == null || Q?.minorUnitExponent == null || !k())
            return !1;
          let t = await Ze().catch(yn);
          if (t == null || !k()) return !1;
          let n = await t
            .prepareDelinquentUpgrade({
              scope: p,
              accountId: c.id,
              userId: w,
              initialPlan: R,
              updatedPlan: pe,
              statsigClient: E,
              signal: ye,
              previewError: e,
              pricingInfo: Q,
              hasPromotion: C != null || l != null,
            })
            .catch(vn);
          return n == null || !k() ? !1 : (Hn({ recovery: n, signal: ye }), !0);
        };
        try {
          if ((await t()) || !k()) return;
          let r = await b.fetchQuery(
            tt({
              accountId: c.id,
              updatedPlan: pe,
              promoCampaign: C,
              promoCode: l,
            }),
          );
          if (!k()) return;
          if (l != null && d?.plan_type_change === `downgrade`) {
            if (
              we == null ||
              r.renewal_date == null ||
              Number.isNaN(Date.parse(r.renewal_date))
            ) {
              A();
              return;
            }
            K({
              kind: `promotional_downgrade`,
              pricingCheckout: re,
              owner: { accountId: c.id, userId: w },
              upgrade: {
                accountId: c.id,
                userId: w,
                initialPlan: R,
                promoCode: l,
              },
              updatedPlan: pe,
              webUrl: T,
              renewal: {
                ...we,
                renewalDateFormatted: m.formatDate(r.renewal_date, {
                  year: `numeric`,
                  month: `long`,
                  day: `numeric`,
                }),
              },
            });
            return;
          }
          if (ge && l == null) {
            K({
              kind: `scheduled_downgrade`,
              pricingCheckout: re,
              owner: { accountId: c.id, userId: w },
              preview: r,
              updatedPlan: `chatgptprolite`,
              webUrl: T,
            });
            return;
          }
          if (
            C === `plus-1-month-free-for-go` &&
            (r.renewal_date == null ||
              Q?.monthlyAmounts.plus == null ||
              Number.isNaN(Date.parse(r.renewal_date)))
          ) {
            A();
            return;
          }
          if (
            Q?.minorUnitExponent == null ||
            Q.currencyCode.toUpperCase() !== r.currency.toUpperCase()
          ) {
            A();
            return;
          }
          let i =
              e?.card == null
                ? r.default_payment_method
                : { card_brand: e.card.brand, card_last4: e.card.last4 },
            a =
              E.checkGate(`200883286`) &&
              (!E.getLayer(`225453312`).get(
                `redemption_country_restrictions_enabled`,
                !1,
              ) ||
                r.currency.toLowerCase() === `usd`) &&
              it(r),
            o;
          if (
            i == null &&
            !a &&
            E.getLayer(`2797915223`).get(`payment_method_recovery_enabled`, !1)
          ) {
            let { getPricingPlanDefaultPaymentMethod: e } = await ke();
            if (((o = await e(p, c.id)), !k())) return;
          }
          if (
            i == null &&
            o == null &&
            !a &&
            !E.getLayer(`2797915223`).get(`payment_method_recovery_enabled`, !1)
          ) {
            gr({
              accountId: c.id,
              userId: w,
              restoreFocus: () => {
                ie instanceof HTMLElement && ie.isConnected && ie.focus();
              },
              resume: async (e) => {
                k() &&
                  (q(n),
                  await (async () => {
                    let { getPricingPlanPaymentMethod: t } = await ke(),
                      n = await t(p, c.id, e);
                    if (k()) {
                      if (n == null) {
                        (A(), q(null));
                        return;
                      }
                      (await b.invalidateQueries({
                        queryKey: tt({
                          accountId: c.id,
                          updatedPlan: pe,
                          promoCampaign: C,
                          promoCode: l,
                        }).queryKey,
                      }),
                        await Te(n));
                    }
                  })()
                    .catch(() => {
                      k() && A();
                    })
                    .finally(() => {
                      k() && q(null);
                    }));
              },
            });
            return;
          }
          ((vr.current = null),
            K({
              kind: `saved_card_upgrade`,
              currentPlan: R,
              pricingCheckout: re,
              owner: { accountId: c.id, userId: w },
              promotionDisclaimer: Se?.copy.disclaimer.defaultMessage,
              upgrade: {
                promoCampaign: C,
                promoCode: l,
                paymentMethodId: e?.id,
                accountId: c.id,
                userId: w,
                initialPlan: R,
              },
              minorUnitExponent: Q.minorUnitExponent,
              paymentMethod: i,
              paymentMethodLabel: o,
              fullyCoveredByWallet: a,
              preview: r,
              updatedPlan: pe,
              webUrl: T,
            }));
        } catch (e) {
          let n = e;
          if (!k()) return;
          if (Ie(p, m, n)) {
            qn(c?.id ?? null);
            return;
          }
          if (n instanceof Error && (await t(n))) return;
          k() && A();
        }
      };
      await Te().finally(() => {
        k() && q(null);
      });
    },
    Hr;
  o[129] !== G || o[130] !== p || o[131] !== L
    ? ((Hr = (e) => {
        G != null &&
          t(p, oe, {
            ctaAction: e,
            modalType: G.kind,
            source: L,
            targetPlan: ln(G.updatedPlan),
          });
      }),
      (o[129] = G),
      (o[130] = p),
      (o[131] = L),
      (o[132] = Hr))
    : (Hr = o[132]);
  let Ur = Hr,
    Wr,
    Gr;
  o[133] !== c ||
  o[134] !== R ||
  o[135] !== dr ||
  o[136] !== m ||
  o[137] !== ur ||
  o[138] !== Wn ||
  o[139] !== f ||
  o[140] !== v ||
  o[141] !== $ ||
  o[142] !== G ||
  o[143] !== F ||
  o[144] !== b ||
  o[145] !== p ||
  o[146] !== E
    ? ((Wr = async (e) => {
        if (G == null || Wn || dr || ur) return;
        let n = G.kind === `scheduled_downgrade` ? void 0 : G.upgrade,
          r = X.current,
          i = G.owner,
          a = () =>
            r != null &&
            X.current === r &&
            !r.signal.aborted &&
            (i == null ||
              (p.get(ue) === i.accountId && p.get(fe) === i.userId));
        if (!a()) return;
        let o =
          n != null && r != null
            ? Se(p, r.signal, {
                accountId: n.accountId,
                userId: n.userId,
                modalAttemptId: vr.current ?? void 0,
                submissionNumber: (yr.current += 1),
                targetPlan: ln(G.updatedPlan),
              })
            : void 0;
        (Gn(!0),
          await (async () => {
            let i;
            try {
              Gr(
                ze.CHATGPT_WEB_SUBSCRIPTION_UPGRADE_CONFIRMATION_ACTION_TYPE_SUBSCRIPTION_UPDATE_REQUEST_STARTED,
              );
              let s =
                n == null
                  ? await Ce({ accountId: c.id, updatedPlan: G.updatedPlan })
                  : await (async () => {
                      if (r == null || !a()) return { status: `closed` };
                      let { confirmPricingPlanUpgrade: t } = await ke();
                      return t({
                        scope: p,
                        ...n,
                        paymentMethodId: e ?? n.paymentMethodId,
                        updatedPlan: G.updatedPlan,
                        statsigClient: E,
                        signal: r.signal,
                        isActive: a,
                      });
                    })();
              if (
                (o?.record(`update_result_resolved`, {
                  outcome: s.status ?? `complete`,
                  modalOpen: a(),
                }),
                !a())
              )
                return;
              if (s.status === `request_failed` && Ie(p, m, s.error)) {
                (qn(c?.id ?? null), K(null));
                return;
              }
              if (s.status === `closed`) {
                (o?.record(`modal_close_requested`, { outcome: `closed` }),
                  K(null));
                return;
              }
              if (
                s.status == null ||
                s.status === `complete` ||
                s.status === `pending`
              ) {
                if (
                  (o?.record(`modal_close_requested`, {
                    outcome: s.status ?? `complete`,
                  }),
                  K(null),
                  n?.promoCode != null && xe(),
                  (s.status == null || s.status === `complete`) &&
                    G.kind !== `scheduled_downgrade`)
                ) {
                  let e;
                  (G.kind === `promotional_renewal`
                    ? (e = m.formatMessage(B.promotionalRenewalSucceeded, {
                        promotionalCost: G.renewal.formattedDiscountedCost,
                        renewalDate: G.renewal.renewalDateFormatted,
                      }))
                    : G.kind === `promotional_downgrade`
                      ? (e = m.formatMessage(B.promotionalDowngradeSucceeded, {
                          planType: G.renewal.planType,
                          renewalDateFormatted: G.renewal.renewalDateFormatted,
                        }))
                      : (t(p, qt, {
                          changeType:
                            Kt.CHATGPT_SUBSCRIPTION_PLAN_CHANGE_TYPE_UPGRADE,
                          previousPlan: R,
                          selectedPlan: ln(G.updatedPlan),
                        }),
                        (e = m.formatMessage({
                          id: `settings.usage.pricingPlanPage.subscriptionUpdate.upgradeSucceeded`,
                          defaultMessage: `Successfully upgraded plan`,
                          description: `Toast shown after a plan upgrade succeeds`,
                        }))),
                    p.get(y).success(e),
                    o?.record(`success_redirect_requested`, {
                      flow: `client_navigation`,
                    }),
                    v(F, { replace: f }));
                }
                ((i = o?.startPhase(`account_refresh`)),
                  await u(`accounts-check`),
                  await Promise.all([
                    b.invalidateQueries({ queryKey: [`accounts`, `check`] }),
                    b.invalidateQueries({ queryKey: [`rate-limit-status`] }),
                  ]),
                  i?.settle(`returned`));
                return;
              }
              if (
                n != null &&
                s.status === `payment_method_failed` &&
                `reason` in s
              )
                mr((e) => ({
                  failure: s,
                  restrictToCardOrLink:
                    e?.restrictToCardOrLink === !0 ||
                    s.detail === `mandate_amount_exceeded` ||
                    s.detail === `unsupported_payment_method`,
                  failureCount: (e?.failureCount ?? 0) + 1,
                }));
              else if (n != null) fr(!0);
              else {
                if ((await De({ accountId: c.id }), !a())) return;
                ($(G.webUrl, void 0, G.pricingCheckout), K(null));
              }
            } catch (e) {
              let t = e;
              if ((i?.settle(`rejected`), !a())) return;
              if (Ie(p, m, t)) {
                (qn(c?.id ?? null), K(null));
                return;
              }
              if (n != null) fr(!0);
              else {
                if (!a()) return;
                ($(G.webUrl, void 0, G.pricingCheckout), K(null));
              }
            }
          })().finally(() => {
            a() && Gn(!1);
          }));
      }),
      (Gr = (e) => {
        G?.kind === `saved_card_upgrade` &&
          vr.current != null &&
          t(p, Qe, { actionType: e, upgradeAttemptId: vr.current });
      }),
      (o[133] = c),
      (o[134] = R),
      (o[135] = dr),
      (o[136] = m),
      (o[137] = ur),
      (o[138] = Wn),
      (o[139] = f),
      (o[140] = v),
      (o[141] = $),
      (o[142] = G),
      (o[143] = F),
      (o[144] = b),
      (o[145] = p),
      (o[146] = E),
      (o[147] = Wr),
      (o[148] = Gr))
    : ((Wr = o[147]), (Gr = o[148]));
  let Kr = null;
  if (dr) {
    let e;
    (o[149] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, U.jsx)(`div`, {
          role: `alert`,
          children: (0, U.jsx)(h, { ...B.subscriptionUpdateUnavailable }),
        })),
        (o[149] = e))
      : (e = o[149]),
      (Kr = e));
  }
  let qr;
  o[150] !== Z?.loadingValueProps || o[151] !== Z?.skipLoading || o[152] !== br
    ? ((qr = Z?.skipLoading
        ? (0, U.jsx)(U.Fragment, {})
        : (0, U.jsx)(ht, {
            context: `pricing-to-checkout`,
            valuePropMessages: Z?.loadingValueProps,
            exitRequested: br.exitRequested,
            onExitReady: br.onExitReady,
          })),
      (o[150] = Z?.loadingValueProps),
      (o[151] = Z?.skipLoading),
      (o[152] = br),
      (o[153] = qr))
    : (qr = o[153]);
  let Jr = qr,
    Yr;
  o[154] !== z ||
  o[155] !== c.id ||
  o[156] !== Y ||
  o[157] !== f ||
  o[158] !== v ||
  o[159] !== F ||
  o[160] !== w
    ? ((Yr =
        Y != null &&
        Y.accountId === c.id &&
        Y.userId === w &&
        z?.accounts[c.id] != null
          ? (0, U.jsx)(
              Dn,
              {
                account: z.accounts[c.id],
                accountId: Y.accountId,
                targetPlan: Y.targetPlan,
                onClose: () => _r(null),
                onSuccess: () => {
                  (_r(null), v(F, { replace: f }));
                },
              },
              `${Y.accountId}:${Y.userId}:${Y.targetPlan}`,
            )
          : null),
      (o[154] = z),
      (o[155] = c.id),
      (o[156] = Y),
      (o[157] = f),
      (o[158] = v),
      (o[159] = F),
      (o[160] = w),
      (o[161] = Yr))
    : (Yr = o[161]);
  let Xr;
  o[162] !== hr || o[163] !== c.id || o[164] !== w
    ? ((Xr =
        hr != null && hr.accountId === c.id && hr.userId === w
          ? (0, U.jsx)(Tn, {
              accountId: hr.accountId,
              onCloseAutoFocus: hr.restoreFocus,
              onClose: () => gr(null),
              onSuccess: (e) => {
                let { canonical_payment_method_id: t } = e;
                hr.resume(t);
              },
            })
          : null),
      (o[162] = hr),
      (o[163] = c.id),
      (o[164] = w),
      (o[165] = Xr))
    : (Xr = o[165]);
  let Zr;
  o[166] !== Vn ||
  o[167] !== m ||
  o[168] !== f ||
  o[169] !== v ||
  o[170] !== F ||
  o[171] !== p
    ? ((Zr =
        Vn == null
          ? null
          : (0, U.jsx)(wn, {
              recovery: Vn.recovery,
              signal: Vn.signal,
              onClose: () => Hn(null),
              onSuccess: () => {
                (t(p, qt, {
                  changeType: Kt.CHATGPT_SUBSCRIPTION_PLAN_CHANGE_TYPE_UPGRADE,
                  previousPlan: Vn.recovery.initialPlan,
                  selectedPlan: ln(Vn.recovery.updatedPlan),
                }),
                  Hn(null),
                  p.get(y).success(
                    m.formatMessage({
                      id: `settings.usage.pricingPlanPage.subscriptionUpdate.upgradeSucceeded`,
                      defaultMessage: `Successfully upgraded plan`,
                      description: `Toast shown after a plan upgrade succeeds`,
                    }),
                  ),
                  u(`accounts-check`),
                  v(F, { replace: f }));
              },
            })),
      (o[166] = Vn),
      (o[167] = m),
      (o[168] = f),
      (o[169] = v),
      (o[170] = F),
      (o[171] = p),
      (o[172] = Zr))
    : (Zr = o[172]);
  let Qr;
  o[173] !== c.id || o[174] !== or || o[175] !== p || o[176] !== L
    ? ((Qr =
        or == null
          ? void 0
          : {
              scope: or,
              onClick: (e, n) => {
                (t(p, oe, { ctaAction: e, source: L, targetPlan: n }),
                  qn(c?.id ?? null));
              },
            }),
      (o[173] = c.id),
      (o[174] = or),
      (o[175] = p),
      (o[176] = L),
      (o[177] = Qr))
    : (Qr = o[177]);
  let $r;
  o[178] !== c.id ||
  o[179] !== R ||
  o[180] !== A ||
  o[181] !== m ||
  o[182] !== Wt ||
  o[183] !== p ||
  o[184] !== L ||
  o[185] !== w
    ? (($r =
        Wt && !A && w != null
          ? () => {
              try {
                t(p, oe, { ctaAction: `renew`, source: L, targetPlan: R });
              } catch {}
              X.current?.abort();
              let e = new AbortController();
              ((X.current = e),
                Je()
                  .then((t) =>
                    t(
                      p,
                      c.id,
                      w,
                      () => Te(!0),
                      () => !e.signal.aborted,
                      (t) =>
                        e.signal.aborted
                          ? (t(), _n)
                          : (e.signal.addEventListener(`abort`, t, {
                              once: !0,
                            }),
                            () => e.signal.removeEventListener(`abort`, t)),
                    ),
                  )
                  .catch(() => {
                    e.signal.aborted ||
                      p.get(ue) !== c.id ||
                      p.get(fe) !== w ||
                      p
                        .get(y)
                        .danger(
                          m.formatMessage(B.subscriptionUpdateUnavailable),
                          {
                            errorAnalytics: {
                              toastId: `pricingPlanPage.subscriptionUpdateUnavailable`,
                            },
                          },
                        );
                  }));
            }
          : void 0),
      (o[178] = c.id),
      (o[179] = R),
      (o[180] = A),
      (o[181] = m),
      (o[182] = Wt),
      (o[183] = p),
      (o[184] = L),
      (o[185] = w),
      (o[186] = $r))
    : ($r = o[186]);
  let ei;
  o[187] === _.state
    ? (ei = o[188])
    : ((ei = kt(_.state)), (o[187] = _.state), (o[188] = ei));
  let ti;
  o[189] !== Ln || o[190] !== jt || o[191] !== kr
    ? ((ti = () => {
        (Ln && jt(), kr());
      }),
      (o[189] = Ln),
      (o[190] = jt),
      (o[191] = kr),
      (o[192] = ti))
    : (ti = o[192]);
  let ni;
  o[193] !== f || o[194] !== v || o[195] !== F
    ? ((ni = () => {
        v(F, { replace: f });
      }),
      (o[193] = f),
      (o[194] = v),
      (o[195] = F),
      (o[196] = ni))
    : (ni = o[196]);
  let ri;
  o[197] !== c.account_user_role || o[198] !== f || o[199] !== v || o[200] !== F
    ? ((ri = (e) => {
        (v(F, { replace: f }),
          dt({
            event: e,
            href:
              c.account_user_role === `account-owner` ? Fe : `${Ee}/members`,
            initiator: `open_in_browser_bridge`,
          }));
      }),
      (o[197] = c.account_user_role),
      (o[198] = f),
      (o[199] = v),
      (o[200] = F),
      (o[201] = ri))
    : (ri = o[201]);
  let ii;
  o[202] === Vr
    ? (ii = o[203])
    : ((ii = (e, t, n, r, i) => {
        Vr(e, t, n, r, i);
      }),
      (o[202] = Vr),
      (o[203] = ii));
  let ai;
  o[204] !== Jr ||
  o[205] !== c.id ||
  o[206] !== _.key ||
  o[207] !== lt ||
  o[208] !== Z ||
  o[209] !== O?.offer?.returnPath ||
  o[210] !== L ||
  o[211] !== I?.checkoutEntryPoint ||
  o[212] !== I?.upsellContextId ||
  o[213] !== w
    ? ((ai =
        Z != null &&
        !Z.signal.aborted &&
        Z.locationKey === _.key &&
        Z.accountId === c.id &&
        Z.userId === w
          ? (0, U.jsx)(
              `div`,
              {
                className: `fixed inset-0 z-50 empty:hidden`,
                children: (0, U.jsx)(H.Suspense, {
                  fallback: Jr,
                  children: (0, U.jsx)(
                    On,
                    {
                      route: Z.route,
                      pricingCheckoutId: Z.pricingCheckoutId,
                      pricingLocation: L,
                      cancelHref: O?.offer?.returnPath ?? lt,
                      onPrepared: Z.onPrepared,
                      upsellContextId: I?.upsellContextId,
                      checkoutEntryPoint: I?.checkoutEntryPoint,
                      loadingContent: Jr,
                    },
                    Z.attemptId,
                  ),
                }),
              },
              Z.attemptId,
            )
          : null),
      (o[204] = Jr),
      (o[205] = c.id),
      (o[206] = _.key),
      (o[207] = lt),
      (o[208] = Z),
      (o[209] = O?.offer?.returnPath),
      (o[210] = L),
      (o[211] = I?.checkoutEntryPoint),
      (o[212] = I?.upsellContextId),
      (o[213] = w),
      (o[214] = ai))
    : (ai = o[214]);
  let oi;
  o[215] === J
    ? (oi = o[216])
    : ((oi = J
        ? (0, U.jsx)(cn, {
            onBack: () => {
              (X.current?.abort(), qn(null), K(null));
            },
            onManage: () => {
              (X.current?.abort(), qn(null), K(null));
            },
          })
        : null),
      (o[215] = J),
      (o[216] = oi));
  let si;
  return (
    o[217] !== Wr ||
    o[218] !== dr ||
    o[219] !== ur ||
    o[220] !== cr ||
    o[221] !== J ||
    o[222] !== Wn ||
    o[223] !== Ur ||
    o[224] !== Gr ||
    o[225] !== $ ||
    o[226] !== pr ||
    o[227] !== G ||
    o[228] !== Q ||
    o[229] !== Kr
      ? ((si =
          !J && cr
            ? (0, U.jsx)(En, {
                paymentMethodRecovery: pr,
                disableConfirm: dr || ur,
                error: Kr,
                isUpdating: Wn,
                onShown: () => {
                  G.kind === `saved_card_upgrade` &&
                    vr.current == null &&
                    ((vr.current = crypto.randomUUID()),
                    Gr(
                      ze.CHATGPT_WEB_SUBSCRIPTION_UPGRADE_CONFIRMATION_ACTION_TYPE_SHOWN,
                    ));
                },
                pricingInfo: Q ?? null,
                subscriptionUpdate: G,
                onCancel: () => {
                  (Ur(`cancel`),
                    X.current != null &&
                      Ye(X.current.signal)?.record(`modal_close_requested`, {
                        outcome: `closed`,
                      }),
                    X.current?.abort(),
                    K(null));
                },
                onConfirm: (e) => {
                  (Gr(
                    ze.CHATGPT_WEB_SUBSCRIPTION_UPGRADE_CONFIRMATION_ACTION_TYPE_PRIMARY_CTA_CLICKED,
                  ),
                    Ur(
                      G.kind === `saved_card_upgrade` &&
                        G.preview.amount_due.amount > 0
                        ? `pay_now`
                        : `confirm`,
                    ),
                    Wr(e));
                },
                onGoToWeb: (e) => {
                  (Ur(`go_to_web`), $(G.webUrl, e, G.pricingCheckout), K(null));
                },
                onOpenChange: (e) => {
                  e ||
                    (Ur(`dismiss`),
                    Wn ||
                      (X.current != null &&
                        Ye(X.current.signal)?.record(`modal_close_requested`, {
                          outcome: `closed`,
                        }),
                      X.current?.abort(),
                      K(null)));
                },
              })
            : null),
        (o[217] = Wr),
        (o[218] = dr),
        (o[219] = ur),
        (o[220] = cr),
        (o[221] = J),
        (o[222] = Wn),
        (o[223] = Ur),
        (o[224] = Gr),
        (o[225] = $),
        (o[226] = pr),
        (o[227] = G),
        (o[228] = Q),
        (o[229] = Kr),
        (o[230] = si))
      : (si = o[230]),
    (0, U.jsxs)(U.Fragment, {
      children: [
        Yr,
        Xr,
        Zr,
        (0, U.jsx)(
          on,
          {
            pricingSessionId: void 0,
            paidPlanCtaMessage: void 0,
            modal: f,
            disabled: Ln || Pe,
            blockedUpgradeAction: Qr,
            isSubscriptionScheduleLoading: sr,
            onRenewCurrentPlan: $r,
            currentPlan: R,
            showStaticRejoinPlusCta: ei === `direct_checkout_once`,
            defaultTab: Bn,
            highlightPlan:
              P?.targetPlan === D.SELF_SERVE_BUSINESS
                ? `team`
                : (P?.targetPlan ?? pt.highlightPlan ?? zn?.highlightPlan),
            defaultProPlan:
              Wt && (R === D.PRO || R === D.PROLITE) ? R : pt.defaultProPlan,
            defaultBillingPeriod: V == null ? void 0 : un.priceInterval,
            offers: hn,
            explicitOfferPlan: O?.offer?.plan,
            daysUntilPlanRenews: Mn,
            loadingTargetPlan:
              Z?.skipLoading &&
              Z.locationKey === _.key &&
              Z.accountId === c.id &&
              Z.userId === w
                ? D.PLUS
                : Un,
            pricingInfo: Ln ? null : (Q ?? null),
            pricingUnavailable: Ln || Dr || (Or && Q == null),
            onRetryPricing: ti,
            onBack: ni,
            onOpenExistingWorkspace: ri,
            onCtaClick: ii,
          },
          `${c.id}:${R}:${P?.targetPlan ?? _.key}`,
        ),
        ai,
        oi,
        si,
      ],
    })
  );
}
function _n() {}
function vn() {
  return null;
}
function yn() {
  return null;
}
function bn() {
  return null;
}
function xn() {}
function Sn() {
  return Math.floor(Date.now() / 1e3);
}
var Cn, H, U, wn, Tn, En, Dn, On;
function kn() {
  return (kn = e(() => {
    ((Cn = O()),
      Et(),
      Ue(),
      Nt(),
      R(),
      V(),
      Ut(),
      Wt(),
      mn(),
      I(),
      Gt(),
      Pe(),
      m(),
      le(),
      k(),
      (H = se()),
      g(),
      ie(),
      o(),
      _e(),
      E(),
      _(),
      et(),
      c(),
      j(),
      F(),
      L(),
      A(),
      ne(),
      Jt(),
      Xt(),
      M(),
      We(),
      N(),
      en(),
      Te(),
      Ne(),
      Be(),
      p(),
      b(),
      f(),
      l(),
      $e(),
      w(),
      d(),
      xt(),
      rt(),
      Ot(),
      pt(),
      sn(),
      He(),
      nn(),
      rn(),
      ut(),
      un(),
      (U = S()),
      (wn = v(async () => (await Ze()).DelinquentUpgradeDialog)),
      (Tn = v(st)),
      (En = v(mt)),
      (Dn = v(vt)),
      (On = v(P, { suspendToParent: !0, propagateLoadError: !0 })));
  }))();
}
kn();
export { hn as PricingPlanPage };
//# sourceMappingURL=pricing-page-85a7a476d35b.js.map
