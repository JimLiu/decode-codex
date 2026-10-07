const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./pending-image-download-b81938819ff9.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  B5t as r,
  Bvt as i,
  FG as a,
  GJt as o,
  Gvt as s,
  HMt as c,
  Hdn as l,
  KJt as u,
  LG as d,
  Ldn as f,
  ME as p,
  MKt as m,
  Nin as h,
  Oin as g,
  PE as _,
  PG as v,
  Pkt as y,
  QJt as b,
  Qun as x,
  Rdn as S,
  Rin as ee,
  UBt as C,
  UPt as w,
  Y5t as T,
  YPt as te,
  YS as E,
  ZJt as D,
  ZRt as O,
  _Yt as k,
  _dn as A,
  cfn as j,
  d7t as M,
  dYt as ne,
  eln as N,
  f7t as re,
  gYt as P,
  jjt as F,
  kjt as ie,
  lA as ae,
  m7t as oe,
  n7t as I,
  nzt as se,
  qMt as ce,
  qS as le,
  sA as ue,
  sfn as de,
  t7t as fe,
  uYt as pe,
  udn as me,
} from "./app-shared-122c56612a72.js";
import {
  $Ct as L,
  Dw as R,
  GPt as he,
  Ow as z,
  SPt as ge,
  SWt as _e,
  W4t as ve,
  Wwt as ye,
  _9 as be,
  dTt as B,
  p8t as V,
  q4t as xe,
  sTt as Se,
  swt as H,
  v9 as Ce,
  xPt as we,
  xWt as Te,
} from "./app-initial-69cd8dbddec5.js";
import {
  Sv as Ee,
  Tv as De,
  io as Oe,
  to as ke,
} from "./app-primary-1a9a7a89414a.js";
import { r as Ae, t as je } from "./document-title-bf42f134362c.js";
import { i as U, n as W } from "./queries-b1b92c41449e.js";
import { i as Me, r as Ne, t as Pe } from "./shell-c29543a27c93.js";
import { i as Fe, l as Ie, r as Le } from "./receipt-9e710275efeb.js";
import {
  i as Re,
  n as ze,
  r as Be,
  t as G,
} from "./student-checkout-recovery-65be3cb43c82.js";
import {
  a as Ve,
  c as He,
  n as Ue,
  r as We,
  s as Ge,
  t as Ke,
} from "./return-d30332168b79.js";
import {
  c as qe,
  n as Je,
  r as K,
  s as Ye,
} from "./promo-funnel-context-6478ac82d3fa.js";
import { i as Xe, s as q } from "./session-3d8f3afe963f.js";
import { i as J, n as Y, r as Ze, t as Qe } from "./page-c8d080f09ed8.js";
import {
  i as X,
  n as $e,
  o as Z,
  r as et,
} from "./rate-limit-reset-checkout-60098665b80a.js";
import { o as tt, t as nt } from "./subscription-onboarding-84678c4c34c0.js";
function rt(e, t) {
  e[t.level](t.title, { duration: 5 });
}
function it() {
  return (it = e(() => {
    (me(),
      y(),
      S({
        accountId: l(),
        userId: l(),
        createdAt: f(),
        level: A([`success`, `warning`]),
        title: l(),
      }));
  }))();
}
function at(e) {
  try {
    let t = window.localStorage.getItem(e);
    return t == null ? null : JSON.parse(t);
  } catch {
    return null;
  }
}
function ot() {
  try {
    (window.localStorage.removeItem(dt), window.localStorage.removeItem(ft));
  } catch {}
}
function st(e) {
  return e === `plus` && at(dt) === `students`;
}
function ct() {
  let e = at(ft);
  if (
    typeof e != `object` ||
    !e ||
    !(`expiresAt` in e) ||
    typeof e.expiresAt != `number` ||
    !Number.isFinite(e.expiresAt) ||
    e.expiresAt <= Date.now() ||
    !(`value` in e)
  )
    return null;
  if (typeof e.value == `string` && mt.has(e.value))
    return { upsellContextId: e.value, threadId: null };
  let t = e.value;
  return typeof t != `object` ||
    !t ||
    !(`upsellContextId` in t) ||
    typeof t.upsellContextId != `string` ||
    !mt.has(t.upsellContextId) ||
    !(`threadId` in t) ||
    !(
      t.threadId == null ||
      (typeof t.threadId == `string` && t.threadId.length > 0)
    )
    ? null
    : { upsellContextId: t.upsellContextId, threadId: t.threadId ?? null };
}
function lt({ homeHref: e, plan: t, standard: n, confirmed: r, statsig: i }) {
  let a = at(dt),
    o = ct(),
    s = (t, n = !1) => ({
      destination: `${e.replace(/\/$/, ``)}${t}`,
      notify: n,
      documentNavigation: !1,
    });
  if (a === `codex`) return s(`/?refresh_account=true`);
  if (a === `students`)
    return s(`/?studentsPromotion=true&refresh_account=true`);
  if (a === `oiw216z`)
    return {
      destination: `/sora/subscription`,
      notify: !1,
      documentNavigation: !0,
    };
  if (n && t != null && pt.has(t)) {
    if (o?.upsellContextId === `work`)
      return r && o.threadId != null
        ? s(`/c/${encodeURIComponent(o.threadId)}?refresh_account=true`)
        : s(`/?surface=work&refresh_account=true`);
    if (
      o?.threadId != null &&
      i
        .getDynamicConfig(`548821362`)
        .get(`eligible_upsell_context_ids`, [])
        .includes(o.upsellContextId) &&
      i.getLayer(`1549629729`).get(`return_to_thread_enabled`, !1)
    )
      return s(`/c/${encodeURIComponent(o.threadId)}?refresh_account=true`);
  }
  if (
    r &&
    n &&
    o == null &&
    (t === `plus` || t === `prolite` || t === `pro` || t === `promax`) &&
    i.getLayer(`3507623755`).get(`drop_into_work_after_upgrade`, !1)
  )
    return s(`/?surface=work&refresh_account=true`);
  let c = ``;
  return (
    r && n && t === `plus`
      ? (c = `#plus_onboarding`)
      : r &&
        n &&
        (t === `pro` || t === `prolite` || t === `promax`) &&
        (c = `#pro_onboarding`),
    s(`/?refresh_account=true${c}`, !0)
  );
}
function ut(e, t) {
  return e != null &&
    pt.has(e) &&
    t
      .getLayer(`2160290604`)
      .get(`personal_checkout_failure_plan_recovery_enabled`, !1)
    ? `/?cta_tab=personal&highlight_plan=${encodeURIComponent(e)}#pricing`
    : `/#pricing`;
}
var dt, ft, pt, mt;
function ht() {
  return (ht = e(() => {
    ((dt = `oai/apps/checkout_from`),
      (ft = `oai/apps/contextualUpsellId`),
      (pt = new Set([`go`, `plus`, `prolite`, `pro`, `promax`])),
      (mt = new Set([
        `codex`,
        `file_upload`,
        `image_gen`,
        `personal_finance`,
        `tasks`,
        `thinking`,
        `work`,
      ])));
  }))();
}
function gt(
  e,
  n,
  { checkoutSessionId: r, processorEntity: i, plan: a, outcome: o },
) {
  let s = { checkoutId: r, processorEntity: i, checkoutPlanType: a ?? void 0 };
  if (o !== `success`) {
    t(e, ve, { ...s, outcome: o });
    return;
  }
  t(e, xe, s, void 0, (e) => {
    (z(
      n,
      `chatgpt_plan_payment_success_page`,
      { plan_type: a ?? `unknown` },
      void 0,
      { eventId: e },
    ),
      a === `plus` && n.logEvent(`chatgpt_plus_payment_success_page`));
  });
}
function _t() {
  return (_t = e(() => {
    (V(), O(), R());
  }))();
}
function vt() {
  let e = (0, yt.c)(53),
    t = oe(o),
    n = ee(),
    r = k(),
    { accountId: s, userId: c } = a(),
    [l] = M(),
    u = fe(`/`),
    d = (0, bt.useRef)(!1),
    f,
    p;
  e[0] === l
    ? ((f = e[1]), (p = e[2]))
    : ((f = Xe.safeParse({
        processorEntity: l.get(`processor_entity`),
        checkoutSessionId: l.get(`stripe_session_id`),
      })),
      (p = f.success ? Ke(f.data.checkoutSessionId) : null),
      (e[0] = l),
      (e[1] = f),
      (e[2] = p));
  let m = p,
    h = m != null && (m.accountId !== s || m.userId !== c),
    g = f.data?.processorEntity,
    _ = f.data?.checkoutSessionId,
    v;
  e[3] !== s || e[4] !== g || e[5] !== _ || e[6] !== c
    ? ((v = [`reset-checkout-fulfillment`, s, c, g, _]),
      (e[3] = s),
      (e[4] = g),
      (e[5] = _),
      (e[6] = c),
      (e[7] = v))
    : (v = e[7]);
  let y = f.success && s != null && c != null && !h,
    b;
  e[8] !== f.data || e[9] !== f.success
    ? ((b = (e) => {
        let { signal: t } = e;
        if (!f.success) throw Error(`Invalid reset checkout return`);
        return i.safePost(`/payments/checkout_session`, {
          requestBody: {
            stripe_checkout_session_id: f.data.checkoutSessionId,
            processor_entity: f.data.processorEntity,
          },
          signal: t,
        });
      }),
      (e[8] = f.data),
      (e[9] = f.success),
      (e[10] = b))
    : (b = e[10]);
  let x;
  e[11] !== v || e[12] !== y || e[13] !== b
    ? ((x = {
        queryKey: v,
        enabled: y,
        queryFn: b,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (e[11] = v),
      (e[12] = y),
      (e[13] = b),
      (e[14] = x))
    : (x = e[14]);
  let { data: S, error: C, isPending: w, refetch: T } = ne(x),
    E;
  e[15] !== h ||
  e[16] !== s ||
  e[17] !== S ||
  e[18] !== C ||
  e[19] !== u ||
  e[20] !== n ||
  e[21] !== w ||
  e[22] !== l ||
  e[23] !== f.data ||
  e[24] !== f.success ||
  e[25] !== r ||
  e[26] !== t ||
  e[27] !== c
    ? ((E = () => {
        if (d.current || h || s == null || c == null || (f.success && w))
          return;
        d.current = !0;
        let e = et(
            S,
            C instanceof ie
              ? X(C.errorKind === `network` ? null : C.status, `unconfirmed`)
              : `other_error`,
          ),
          i = Ue(f.success ? f.data.checkoutSessionId : ``, s, c, l, u);
        $e({
          outcome: e,
          pendingMessage: `pendingForCodex`,
          invalidateUsage: () =>
            r.invalidateQueries({ queryKey: [`rate-limit-status`] }),
          notify: (e) => {
            let { level: r, message: i } = e;
            return rt(t.get(te), {
              accountId: s,
              userId: c,
              level: r,
              title: n.formatMessage(i),
            });
          },
          returnToOrigin: () => Ve(i),
        });
      }),
      (e[15] = h),
      (e[16] = s),
      (e[17] = S),
      (e[18] = C),
      (e[19] = u),
      (e[20] = n),
      (e[21] = w),
      (e[22] = l),
      (e[23] = f.data),
      (e[24] = f.success),
      (e[25] = r),
      (e[26] = t),
      (e[27] = c),
      (e[28] = E))
    : (E = e[28]);
  let D;
  (e[29] !== h ||
  e[30] !== s ||
  e[31] !== S ||
  e[32] !== C ||
  e[33] !== u ||
  e[34] !== n ||
  e[35] !== w ||
  e[36] !== l ||
  e[37] !== f ||
  e[38] !== r ||
  e[39] !== t ||
  e[40] !== c
    ? ((D = [s, h, S, C, u, n, w, l, f, r, t, c]),
      (e[29] = h),
      (e[30] = s),
      (e[31] = S),
      (e[32] = C),
      (e[33] = u),
      (e[34] = n),
      (e[35] = w),
      (e[36] = l),
      (e[37] = f),
      (e[38] = r),
      (e[39] = t),
      (e[40] = c),
      (e[41] = D))
    : (D = e[41]),
    (0, bt.useEffect)(E, D));
  let O = !h && (w || s == null || c == null),
    A;
  e[42] !== h || e[43] !== C
    ? ((A = h ? Error(`This checkout belongs to another account`) : C),
      (e[42] = h),
      (e[43] = C),
      (e[44] = A))
    : (A = e[44]);
  let j;
  e[45] !== h || e[46] !== T
    ? ((j = () => {
        h || T();
      }),
      (e[45] = h),
      (e[46] = T),
      (e[47] = j))
    : (j = e[47]);
  let N;
  return (
    e[48] !== u || e[49] !== A || e[50] !== j || e[51] !== O
      ? ((N = (0, xt.jsx)(Ge, {
          loading: O,
          error: A,
          returnPath: u,
          onRetry: j,
        })),
        (e[48] = u),
        (e[49] = A),
        (e[50] = j),
        (e[51] = O),
        (e[52] = N))
      : (N = e[52]),
    N
  );
}
var yt, bt, xt;
function St() {
  return (St = e(() => {
    ((yt = de()),
      Z(),
      pe(),
      P(),
      re(),
      (bt = j()),
      g(),
      T(),
      v(),
      it(),
      s(),
      w(),
      u(),
      F(),
      He(),
      q(),
      We(),
      (xt = N()));
  }))();
}
function Ct() {
  let e = (0, It.c)(7),
    t = I(),
    [n] = M();
  if (t.pathname.endsWith(`/payments/success-rate-limit-reset`)) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(vt, {})), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  if (
    t.pathname.endsWith(`/payments/success-team`) ||
    n.get(`durable_business_checkout`) === `true`
  ) {
    let t;
    return (
      e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(Qe, {})), (e[1] = t))
        : (t = e[1]),
      t
    );
  }
  let r;
  e[2] !== t.pathname || e[3] !== n
    ? ((r =
        t.pathname.endsWith(`/payments/success-credit-purchase`) ||
        n.get(`checkout_kind`) === ye.StandaloneCredit),
      (e[2] = t.pathname),
      (e[3] = n),
      (e[4] = r))
    : (r = e[4]);
  let i;
  return (
    e[5] === r
      ? (i = e[6])
      : ((i = (0, $.jsx)(wt, { creditReturn: r })), (e[5] = r), (e[6] = i)),
    i
  );
}
function wt(e) {
  let n = (0, It.c)(127),
    { creditReturn: s } = e,
    c = oe(o),
    [l] = M(),
    u = fe(`/`),
    f;
  if (n[0] !== u || n[1] !== l) {
    let e = new URL(u, window.location.origin);
    ((f = Ee(l, e)), (n[0] = u), (n[1] = l), (n[2] = f));
  } else f = n[2];
  let m = f,
    g = fe(m ?? `/`),
    _ = m == null ? null : g,
    { accountId: v } = a(),
    y = d(),
    x = ce(),
    S = (0, Q.useRef)(null),
    ee = (0, Q.useRef)(!1),
    w = (0, Q.useRef)(null),
    T = (0, Q.useRef)(null),
    te = (0, Q.useRef)(!1),
    E,
    D;
  (n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = () => () => {
        (S.current?.abort(), T.current?.controller.abort());
      }),
      (D = []),
      (n[3] = E),
      (n[4] = D))
    : ((E = n[3]), (D = n[4])),
    (0, Q.useEffect)(E, D));
  let O = Xe.safeParse({
      processorEntity: l.get(`processor_entity`),
      checkoutSessionId: l.get(`stripe_session_id`),
    }),
    k;
  n[5] === l
    ? (k = n[6])
    : ((k = l.get(`wallet_covered`)), (n[5] = l), (n[6] = k));
  let A = k === `true`,
    {
      data: j,
      error: N,
      isPending: re,
      refetch: P,
    } = ne({
      queryKey: [
        `checkout-fulfillment`,
        v,
        O.data?.processorEntity,
        O.data?.checkoutSessionId,
        A,
      ],
      enabled: O.success && v != null,
      queryFn: async (e) => {
        let { signal: t } = e;
        if (!O.success) throw Error(`Invalid checkout return`);
        return i.safePost(`/payments/checkout_session`, {
          requestBody: {
            stripe_checkout_session_id: O.data.checkoutSessionId,
            processor_entity: O.data.processorEntity,
            payment_method_behavior: A ? `skip_if_wallet_covered` : void 0,
          },
          signal: t,
        });
      },
      staleTime: 1 / 0,
      gcTime: 0,
      retry: !1,
      refetchOnWindowFocus: !1,
      refetchOnReconnect: !1,
    }),
    F =
      j != null &&
      `workspace_provisioning` in j &&
      j.workspace_provisioning === !0,
    {
      data: I,
      error: ue,
      refetch: de,
      isFetching: pe,
    } = ne({
      queryKey: [
        `checkout-workspace-provisioning`,
        v,
        O.data?.checkoutSessionId,
      ],
      enabled: F,
      queryFn: (e) => {
        let { signal: t } = e;
        if (!O.success) throw Error(`Invalid checkout return`);
        return i.safeGet(`/accounts/business_workspace_provisioning`, {
          parameters: {
            query: {
              checkout_session_id: O.data.checkoutSessionId,
              wait_ms: 25e3,
            },
          },
          signal: t,
        });
      },
      staleTime: 1 / 0,
      gcTime: 0,
      retry: !1,
      refetchInterval: Dt,
      refetchOnWindowFocus: !1,
      refetchOnReconnect: !1,
    }),
    me;
  n[7] !== j || n[8] !== l || n[9] !== I?.workspace_id
    ? ((me =
        j != null && `kind` in j && j.kind === `codex_team`
          ? j.workspace_id
          : (I?.workspace_id ?? l.get(`account_id`))),
      (n[7] = j),
      (n[8] = l),
      (n[9] = I?.workspace_id),
      (n[10] = me))
    : (me = n[10]);
  let L = me,
    R = !F || (I?.status === `succeeded` && L != null),
    he =
      O.success &&
      N != null &&
      L == null &&
      ([`go`, `plus`, `prolite`, `pro`, `promax`, `sci`].includes(
        l.get(`plan_type`) ?? ``,
      ) ||
        Be(O.data.checkoutSessionId, !1)),
    z =
      N instanceof ie &&
      N.status === 403 &&
      N.errorCode === `checkout_user_mismatch`,
    _e =
      z ||
      (s &&
        N != null &&
        !he &&
        !F &&
        l.get(`checkout_kind`) !== ye.RateLimitReset &&
        !(N instanceof ie && N.errorCode === `credit_payment_incomplete`)),
    B = `other_error`;
  z
    ? (B = `user_mismatch`)
    : N instanceof ie && N.status === 422 && (B = `payment_failed`);
  let V = O.data?.checkoutSessionId,
    H = O.data?.processorEntity,
    Ce = z ? (l.get(`plan_type`) ?? void 0) : void 0,
    De = (0, Q.useRef)(null);
  (0, Q.useEffect)(() => {
    if (!_e || V == null || H == null) return;
    let e = JSON.stringify([v, H, V, B]);
    De.current !== e &&
      ((De.current = e),
      t(c, ve, {
        checkoutId: V,
        processorEntity: H,
        checkoutPlanType: Ce,
        outcome: B,
      }),
      ae(c).count(`payments`, `checkout.return_page_failure`, {
        ...ke(
          {
            checkoutSessionId: V,
            processorEntity: H,
            checkoutPlanType: Ce,
            sourceSearchParams: l,
          },
          `unknown`,
        ),
        return_page: s
          ? `payments_success_credit_purchase`
          : `payments_success`,
        failure_reason: B,
      }),
      z &&
        Ye({
          checkoutSessionId: V,
          processorEntity: H,
          checkoutPlanType: Ce ?? `unknown`,
          resultType: `user_mismatch`,
        }));
  }, [v, Ce, V, s, B, l, H, c, _e, z]);
  let Oe, Ae;
  (n[11] !== v || n[12] !== j || n[13] !== F || n[14] !== c
    ? ((Oe = () => {
        if (
          j == null ||
          F ||
          (`checkout_kind` in j && j.checkout_kind === ye.StandaloneCredit) ||
          ee.current
        )
          return;
        ee.current = !0;
        let e = Je();
        e == null ||
          (e.accountId != null && e.accountId !== v) ||
          t(c, we, {
            accountId: e.accountId,
            eventType:
              ge.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_CHECKOUT_COMPLETED,
            location: e.location,
            organizationId: e.organizationId,
            promoCampaignId: e.promoCampaignId,
            promoCode: e.promoCode,
            referralCode: e.referralCode,
          });
      }),
      (Ae = [v, j, c, F]),
      (n[11] = v),
      (n[12] = j),
      (n[13] = F),
      (n[14] = c),
      (n[15] = Oe),
      (n[16] = Ae))
    : ((Oe = n[15]), (Ae = n[16])),
    (0, Q.useEffect)(Oe, Ae));
  let je;
  (n[17] !== v || n[18] !== V || n[19] !== j || n[20] !== H || n[21] !== c
    ? ((je = [v, V, j, H, c]),
      (n[17] = v),
      (n[18] = V),
      (n[19] = j),
      (n[20] = H),
      (n[21] = c),
      (n[22] = je))
    : (je = n[22]),
    (0, Q.useEffect)(() => {
      if (
        j == null ||
        !(`checkout_kind` in j) ||
        j.checkout_kind !== ye.StandaloneCredit ||
        !(`auto_top_up_enabled_after_checkout` in j) ||
        j.auto_top_up_enabled_after_checkout !== !0
      )
        return;
      let e = JSON.stringify([v, H, V]);
      if (w.current !== e) {
        w.current = e;
        try {
          t(c, C, {
            action: `enable`,
            entryPoint: j.entry_point ?? void 0,
            source: `standalone_credit_checkout`,
          });
        } catch {}
      }
    }, je));
  let U =
      j != null &&
      `auto_top_up_enabled_after_checkout` in j &&
      j.auto_top_up_enabled_after_checkout === !1,
    W =
      j != null &&
      `checkout_kind` in j &&
      j.checkout_kind === ye.StandaloneCredit &&
      O.success
        ? Le(O.data.checkoutSessionId, l, Se(j.entry_point), U)
        : null,
    Me;
  n[23] !== U ||
  n[24] !== W ||
  n[25] !== j ||
  n[26] !== N ||
  n[27] !== O.data ||
  n[28] !== O.success ||
  n[29] !== F ||
  n[30] !== c
    ? ((Me = () => {
        if (
          O.success &&
          j != null &&
          N == null &&
          !F &&
          `checkout_kind` in j &&
          j.checkout_kind === ye.StandaloneCredit &&
          !te.current
        ) {
          te.current = !0;
          try {
            t(c, xe, {
              checkoutId: O.data.checkoutSessionId,
              processorEntity: O.data.processorEntity,
              checkoutKind: j.checkout_kind,
              entryPoint: j.entry_point ?? void 0,
            });
          } catch {}
        }
        let e = T.current;
        if (e != null) {
          (e.path !== W || e.scope !== c || U) && e.controller.abort();
          return;
        }
        if (W == null || U) return;
        let n = new AbortController();
        ((T.current = { scope: c, path: W, controller: n }),
          c
            .get(se)
            .flush(1e3)
            .catch(Et)
            .then(() => {
              n.signal.aborted || Ie(W);
            }));
      }),
      (n[23] = U),
      (n[24] = W),
      (n[25] = j),
      (n[26] = N),
      (n[27] = O.data),
      (n[28] = O.success),
      (n[29] = F),
      (n[30] = c),
      (n[31] = Me))
    : (Me = n[31]);
  let Fe = O.data?.checkoutSessionId,
    Re = O.data?.processorEntity,
    ze;
  (n[32] !== U ||
  n[33] !== W ||
  n[34] !== j ||
  n[35] !== N ||
  n[36] !== O.success ||
  n[37] !== F ||
  n[38] !== c ||
  n[39] !== Fe ||
  n[40] !== Re
    ? ((ze = [U, W, j, N, Fe, Re, O.success, F, c]),
      (n[32] = U),
      (n[33] = W),
      (n[34] = j),
      (n[35] = N),
      (n[36] = O.success),
      (n[37] = F),
      (n[38] = c),
      (n[39] = Fe),
      (n[40] = Re),
      (n[41] = ze))
    : (ze = n[41]),
    (0, Q.useEffect)(Me, ze));
  let G;
  n[42] !== v ||
  n[43] !== W ||
  n[44] !== u ||
  n[45] !== R ||
  n[46] !== c ||
  n[47] !== x ||
  n[48] !== y ||
  n[49] !== L
    ? ((G = async () => {
        if (!R || v == null || S.current != null) return;
        let e = new AbortController();
        if (((S.current = e), W != null)) {
          (await c.get(se).flush(1e3).catch(Tt),
            e.signal.throwIfAborted(),
            Ie(W));
          return;
        }
        await Nt(c, v, L, x, e.signal, y, u);
      }),
      (n[42] = v),
      (n[43] = W),
      (n[44] = u),
      (n[45] = R),
      (n[46] = c),
      (n[47] = x),
      (n[48] = y),
      (n[49] = L),
      (n[50] = G))
    : (G = n[50]);
  let Ve;
  n[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = () => {
        S.current = null;
      }),
      (n[51] = Ve))
    : (Ve = n[51]);
  let He;
  n[52] === G
    ? (He = n[53])
    : ((He = { mutationFn: G, onSettled: Ve }), (n[52] = G), (n[53] = He));
  let { mutate: Ue, isPending: We, error: Ke } = b(He);
  if (F) {
    let e;
    n[54] === l
      ? (e = n[55])
      : ((e = new URLSearchParams(l)),
        e.set(`durable_business_checkout`, `true`),
        (n[54] = l),
        (n[55] = e));
    let t = `/payments/success-team?${e}`,
      i;
    return (
      n[56] === t
        ? (i = n[57])
        : ((i = (0, $.jsx)(r, { to: t, replace: !0 })),
          (n[56] = t),
          (n[57] = i)),
      i
    );
  }
  if (!O.success) {
    let e;
    return (
      n[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(r, { to: Te(), replace: !0 })), (n[58] = e))
        : (e = n[58]),
      e
    );
  }
  if (z) {
    let e;
    return (
      n[59] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(Ze, {})), (n[59] = e))
        : (e = n[59]),
      e
    );
  }
  if (he) {
    let e = O.data.checkoutSessionId,
      t;
    n[60] === l
      ? (t = n[61])
      : ((t = l.get(`plan_type`)), (n[60] = l), (n[61] = t));
    let r;
    n[62] !== l || n[63] !== O.data.checkoutSessionId
      ? ((r = Be(O.data.checkoutSessionId, !1) || st(l.get(`plan_type`))),
        (n[62] = l),
        (n[63] = O.data.checkoutSessionId),
        (n[64] = r))
      : (r = n[64]);
    let i;
    return (
      n[65] !== _ ||
      n[66] !== N ||
      n[67] !== O.data.checkoutSessionId ||
      n[68] !== O.data.processorEntity ||
      n[69] !== t ||
      n[70] !== r
        ? ((i = (0, $.jsx)(Ot, {
            beaconReturnHref: _,
            checkoutSessionId: e,
            error: N,
            plan: t,
            processorEntity: O.data.processorEntity,
            studentCheckout: r,
          })),
          (n[65] = _),
          (n[66] = N),
          (n[67] = O.data.checkoutSessionId),
          (n[68] = O.data.processorEntity),
          (n[69] = t),
          (n[70] = r),
          (n[71] = i))
        : (i = n[71]),
      i
    );
  }
  if (j == null || N != null) {
    let e;
    n[72] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(be, {})), (n[72] = e))
      : (e = n[72]);
    let t;
    n[73] === P
      ? (t = n[74])
      : ((t = () => {
          P();
        }),
        (n[73] = P),
        (n[74] = t));
    let r;
    return (
      n[75] !== N || n[76] !== re || n[77] !== t
        ? ((r = (0, $.jsx)(Ge, {
            loading: re,
            loadingContent: e,
            error: N,
            onRetry: t,
          })),
          (n[75] = N),
          (n[76] = re),
          (n[77] = t),
          (n[78] = r))
        : (r = n[78]),
      r
    );
  }
  if (W != null && !U) {
    let e = m ?? void 0,
      t;
    n[79] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`p`, {
          role: `status`,
          children: (0, $.jsx)(h, {
            id: `checkout.success`,
            defaultMessage: `Your purchase is complete`,
            description: `Confirmation shown only after the backend fulfills checkout`,
          }),
        })),
        (n[79] = t))
      : (t = n[79]);
    let r;
    return (
      n[80] === e
        ? (r = n[81])
        : ((r = (0, $.jsx)(Ne, { returnPath: e, children: t })),
          (n[80] = e),
          (n[81] = r)),
      r
    );
  }
  if (L == null && !F && W == null && !U && !(`kind` in j)) {
    let e = O.data.checkoutSessionId,
      t;
    n[82] === l
      ? (t = n[83])
      : ((t = l.get(`plan_type`)), (n[82] = l), (n[83] = t));
    let r = O.data.processorEntity,
      i = j.checkout_kind == null || j.checkout_kind === `standard`,
      a;
    n[84] !== j.checkout_kind ||
    n[85] !== j.entry_point ||
    n[86] !== l ||
    n[87] !== O.data.checkoutSessionId
      ? ((a =
          (j.checkout_kind == null || j.checkout_kind === `standard`) &&
          (j.entry_point === `students_2026` ||
            Be(O.data.checkoutSessionId, !1) ||
            (j.entry_point == null && st(l.get(`plan_type`))))),
        (n[84] = j.checkout_kind),
        (n[85] = j.entry_point),
        (n[86] = l),
        (n[87] = O.data.checkoutSessionId),
        (n[88] = a))
      : (a = n[88]);
    let o;
    n[89] === l
      ? (o = n[90])
      : ((o = l.get(`campaign`)), (n[89] = l), (n[90] = o));
    let s = o === `students_2026`,
      c;
    return (
      n[91] !== _ ||
      n[92] !== O.data.checkoutSessionId ||
      n[93] !== O.data.processorEntity ||
      n[94] !== t ||
      n[95] !== i ||
      n[96] !== a ||
      n[97] !== s
        ? ((c = (0, $.jsx)(jt, {
            beaconReturnHref: _,
            checkoutSessionId: e,
            plan: t,
            processorEntity: r,
            standard: i,
            confirmed: !0,
            studentCheckout: a,
            studentCampaign: s,
          })),
          (n[91] = _),
          (n[92] = O.data.checkoutSessionId),
          (n[93] = O.data.processorEntity),
          (n[94] = t),
          (n[95] = i),
          (n[96] = a),
          (n[97] = s),
          (n[98] = c))
        : (c = n[98]),
      c
    );
  }
  let qe = m ?? void 0,
    K;
  n[99] === R
    ? (K = n[100])
    : ((K = (0, $.jsx)(`p`, {
        role: `status`,
        children: R
          ? (0, $.jsx)(h, {
              id: `checkout.success`,
              defaultMessage: `Your purchase is complete`,
              description: `Confirmation shown only after the backend fulfills checkout`,
            })
          : (0, $.jsx)(h, {
              id: `checkout.provisioning`,
              defaultMessage: `Your payment was received. Your workspace is being prepared.`,
              description: `Successful checkout waiting for server-side Business workspace provisioning`,
            }),
      })),
      (n[99] = R),
      (n[100] = K));
  let q;
  n[101] !== pe ||
  n[102] !== I?.retryable ||
  n[103] !== I?.status ||
  n[104] !== ue ||
  n[105] !== P ||
  n[106] !== de
    ? ((q =
        ue != null || I?.status === `failed`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`p`, {
                  role: `alert`,
                  children: (0, $.jsx)(h, {
                    id: `checkout.workspacePreparationFailed`,
                    defaultMessage: `Your payment was received, but we couldn’t finish setting up your workspace`,
                    description: `Shown after a successful Business payment when workspace provisioning fails; retrying setup does not submit another purchase`,
                  }),
                }),
                I?.retryable === !1
                  ? null
                  : (0, $.jsx)(p, {
                      disabled: pe,
                      onClick: () => {
                        (async () => {
                          (I?.status === `failed` && (await P()), await de());
                        })();
                      },
                      children: (0, $.jsx)(h, {
                        id: `checkout.retryWorkspacePreparation`,
                        defaultMessage: `Retry workspace setup`,
                        description: `Retry fulfillment of an already-paid checkout after Business workspace provisioning failed`,
                      }),
                    }),
              ],
            })
          : null),
      (n[101] = pe),
      (n[102] = I?.retryable),
      (n[103] = I?.status),
      (n[104] = ue),
      (n[105] = P),
      (n[106] = de),
      (n[107] = q))
    : (q = n[107]);
  let J;
  n[108] === U
    ? (J = n[109])
    : ((J = U
        ? (0, $.jsx)(`p`, {
            role: `alert`,
            children: (0, $.jsx)(h, {
              id: `checkout.autoTopUpFailed`,
              defaultMessage: `Your credits were purchased, but automatic top-ups could not be enabled. Review automatic top-ups in Settings.`,
              description: `Payment succeeded but the backend could not enable the automatic credit purchases requested during checkout`,
            }),
          })
        : null),
      (n[108] = U),
      (n[109] = J));
  let Y;
  n[110] === Ke
    ? (Y = n[111])
    : ((Y = Ke == null ? null : (0, $.jsx)(Pe, { error: Ke })),
      (n[110] = Ke),
      (n[111] = Y));
  let Qe = !R || We,
    X;
  n[112] === Ue
    ? (X = n[113])
    : ((X = () => {
        Ue();
      }),
      (n[112] = Ue),
      (n[113] = X));
  let $e;
  n[114] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($e = (0, $.jsx)(h, {
        id: `checkout.return`,
        defaultMessage: `Continue to ChatGPT`,
        description: `Reload the application after checkout to refresh the account and subscription`,
      })),
      (n[114] = $e))
    : ($e = n[114]);
  let Z;
  n[115] !== Qe || n[116] !== X
    ? ((Z = (0, $.jsx)(p, {
        color: `primary`,
        disabled: Qe,
        onClick: X,
        children: $e,
      })),
      (n[115] = Qe),
      (n[116] = X),
      (n[117] = Z))
    : (Z = n[117]);
  let et;
  n[118] !== K || n[119] !== q || n[120] !== J || n[121] !== Y || n[122] !== Z
    ? ((et = (0, $.jsxs)(le, { children: [K, q, J, Y, Z] })),
      (n[118] = K),
      (n[119] = q),
      (n[120] = J),
      (n[121] = Y),
      (n[122] = Z),
      (n[123] = et))
    : (et = n[123]);
  let tt;
  return (
    n[124] !== qe || n[125] !== et
      ? ((tt = (0, $.jsx)(Ne, { returnPath: qe, children: et })),
        (n[124] = qe),
        (n[125] = et),
        (n[126] = tt))
      : (tt = n[126]),
    tt
  );
}
function Tt() {}
function Et() {}
function Dt(e) {
  return e.state.error == null && e.state.data?.status === `pending` && 1e3;
}
function Ot(e) {
  let t = (0, It.c)(30),
    {
      beaconReturnHref: n,
      checkoutSessionId: r,
      error: i,
      plan: s,
      processorEntity: c,
      studentCheckout: l,
    } = e,
    u = oe(o),
    f = ee(),
    p = fe(`/`),
    { accountId: m, userId: h } = a(),
    g = ce(),
    _ = d(),
    v;
  t[0] !== m || t[1] !== n || t[2] !== r
    ? ((v = [`personal-checkout-error-recovery`, n, m, r]),
      (t[0] = m),
      (t[1] = n),
      (t[2] = r),
      (t[3] = v))
    : (v = t[3]);
  let y = m != null && h != null,
    b;
  t[4] !== m ||
  t[5] !== n ||
  t[6] !== r ||
  t[7] !== i ||
  t[8] !== p ||
  t[9] !== f ||
  t[10] !== s ||
  t[11] !== c ||
  t[12] !== u ||
  t[13] !== g ||
  t[14] !== l ||
  t[15] !== _ ||
  t[16] !== h
    ? ((b = async (e) => {
        let { signal: t } = e;
        if (m == null || h == null) throw Error(`Checkout account missing`);
        let a = i instanceof ie && i.status === 422,
          o = l || Be(r, !1);
        if (
          (gt(u, g, {
            checkoutSessionId: r,
            processorEntity: c,
            plan: s,
            outcome: a ? `payment_failed` : `other_error`,
          }),
          Ye({
            checkoutSessionId: r,
            processorEntity: c,
            checkoutPlanType: s ?? `unknown`,
            resultType: a ? `payment_failed` : `other_error`,
          }),
          !a && !o)
        ) {
          let e = await u.queryClient.fetchQuery(W(m)).catch(At);
          t.throwIfAborted();
          let n = e?.accounts[m];
          if (
            n?.account.structure === `personal` &&
            n.account.plan_type !== `free`
          )
            return !0;
        }
        let d = G({
          allowPreview: !1,
          checkoutSessionId: r,
          accountId: m,
          accountUserId: h,
          status: `failure`,
        });
        return (
          rt(u.get(te), {
            accountId: m,
            userId: h,
            level: `warning`,
            title: a
              ? f.formatMessage({
                  id: `Payments.success.paymentFailedToastMessage`,
                  defaultMessage: `Payment failed. Please try again.`,
                  description: `The message shown to the user when their checkout payment fails after returning to the app.`,
                })
              : f.formatMessage({
                  id: `checkout.returnFailed`,
                  defaultMessage: `Something went wrong. Please try again.`,
                  description: `Warning after checkout fulfillment could not be confirmed; the user returns to the plan picker or their student claim.`,
                }),
          }),
          await u.get(se).flush(1e3).catch(kt),
          t.throwIfAborted(),
          d == null
            ? (window.history.replaceState(
                null,
                ``,
                n ?? `${p.replace(/\/$/, ``)}${ut(s, g)}`,
              ),
              _())
            : (ot(), window.location.assign(d)),
          !1
        );
      }),
      (t[4] = m),
      (t[5] = n),
      (t[6] = r),
      (t[7] = i),
      (t[8] = p),
      (t[9] = f),
      (t[10] = s),
      (t[11] = c),
      (t[12] = u),
      (t[13] = g),
      (t[14] = l),
      (t[15] = _),
      (t[16] = h),
      (t[17] = b))
    : (b = t[17]);
  let x;
  t[18] !== v || t[19] !== y || t[20] !== b
    ? ((x = {
        queryKey: v,
        enabled: y,
        queryFn: b,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (t[18] = v),
      (t[19] = y),
      (t[20] = b),
      (t[21] = x))
    : (x = t[21]);
  let { data: S, error: C, refetch: w } = ne(x),
    T;
  return (
    t[22] !== n ||
    t[23] !== r ||
    t[24] !== s ||
    t[25] !== c ||
    t[26] !== S ||
    t[27] !== C ||
    t[28] !== w
      ? ((T =
          S === !0
            ? (0, $.jsx)(jt, {
                beaconReturnHref: n,
                checkoutSessionId: r,
                plan: s,
                processorEntity: c,
                standard: !0,
                confirmed: !1,
                studentCheckout: !1,
                studentCampaign: !1,
              })
            : (0, $.jsx)(Ge, {
                loading: C == null,
                loadingContent: (0, $.jsx)(be, {}),
                error: C,
                onRetry: () => {
                  w();
                },
              })),
        (t[22] = n),
        (t[23] = r),
        (t[24] = s),
        (t[25] = c),
        (t[26] = S),
        (t[27] = C),
        (t[28] = w),
        (t[29] = T))
      : (T = t[29]),
    T
  );
}
function kt() {}
function At() {
  return null;
}
function jt(e) {
  let t = (0, It.c)(49),
    {
      beaconReturnHref: n,
      checkoutSessionId: r,
      plan: i,
      processorEntity: s,
      standard: c,
      confirmed: l,
      studentCheckout: u,
      studentCampaign: f,
    } = e,
    p = oe(o),
    m = ee(),
    h = fe(`/`),
    { accountId: g, userId: _ } = a(),
    v = ce(),
    y = d(),
    b;
  t[0] !== g ||
  t[1] !== n ||
  t[2] !== r ||
  t[3] !== l ||
  t[4] !== i ||
  t[5] !== c ||
  t[6] !== f ||
  t[7] !== u
    ? ((b = [`personal-checkout-completion`, n, g, r, i, c, l, u, f]),
      (t[0] = g),
      (t[1] = n),
      (t[2] = r),
      (t[3] = l),
      (t[4] = i),
      (t[5] = c),
      (t[6] = f),
      (t[7] = u),
      (t[8] = b))
    : (b = t[8]);
  let x = g != null && _ != null,
    S;
  t[9] !== g ||
  t[10] !== n ||
  t[11] !== r ||
  t[12] !== l ||
  t[13] !== h ||
  t[14] !== m ||
  t[15] !== i ||
  t[16] !== s ||
  t[17] !== p ||
  t[18] !== c ||
  t[19] !== v ||
  t[20] !== f ||
  t[21] !== u ||
  t[22] !== y ||
  t[23] !== _
    ? ((S = async (e) => {
        let { signal: t } = e;
        if (g == null || _ == null) throw Error(`Checkout account missing`);
        Ye({
          checkoutSessionId: r,
          processorEntity: s,
          checkoutPlanType: i ?? `unknown`,
          resultType: l ? `success` : `other_error`,
        });
        let a = u || f,
          o = await p.queryClient.fetchQuery(W(g)).catch((e) => {
            if (a || t.aborted) throw e;
            return null;
          });
        t.throwIfAborted();
        let d = o?.accounts[g];
        if (a) {
          for (let e of [50, 100, 200, 400, 800, 1600, 3200, 3650]) {
            if (
              d?.account.structure === `personal` &&
              d.account.plan_type === `plus` &&
              d.entitlement.has_active_subscription === !0
            )
              break;
            (await new Promise((t) => {
              window.setTimeout(t, e);
            }),
              t.throwIfAborted(),
              (o = await p.queryClient.fetchQuery(W(g))),
              t.throwIfAborted(),
              (d = o.accounts[g]));
          }
          if (
            d?.account.structure !== `personal` ||
            d.account.plan_type !== `plus` ||
            d.entitlement.has_active_subscription !== !0
          )
            throw Error(`The purchased student plan is still being prepared`);
        }
        if (
          u &&
          ze({
            allowPreview: !1,
            checkoutSessionId: r,
            accountId: g,
            accountUserId: _,
          }) == null
        )
          throw Error(
            `Student checkout recovery is unavailable for this account`,
          );
        if (
          (await Pt(p, g, null, v, t, h),
          t.throwIfAborted(),
          d?.entitlement.has_active_subscription === !0)
        ) {
          let { resumePendingCheckoutImageDownload: e } = await Ft();
          (await e({ hasPaidSubscription: !0, intl: m, signal: t }),
            t.throwIfAborted());
        }
        let b;
        b = a
          ? { destination: h, notify: !1, documentNavigation: !1 }
          : n == null
            ? lt({
                homeHref: h,
                plan: i,
                standard: c,
                confirmed: l,
                statsig: v,
              })
            : { destination: n, notify: !0, documentNavigation: !1 };
        let x = b.destination,
          S = b.documentNavigation;
        if (u) {
          let e = G({
            allowPreview: !1,
            checkoutSessionId: r,
            accountId: g,
            accountUserId: _,
            status: `success`,
          });
          if (e == null)
            throw Error(`Student checkout recovery could not be saved`);
          let t = new URL(e, window.location.origin);
          (t.searchParams.set(`refresh_account`, `true`),
            (x = `${t.pathname}${t.search}`),
            (S = !0));
        } else if (f)
          (tt({
            id: g,
            accountUserId: _,
            isPaidPlus: !0,
            discount: d?.entitlement.discount,
          }),
            (x = `${h}?refresh_account=true&campaign=students_2026#plus_onboarding`));
        else if (b.notify) {
          let e = i ?? d?.account.plan_type;
          e === `sci`
            ? rt(p.get(te), {
                accountId: g,
                userId: _,
                level: `success`,
                title: m.formatMessage({
                  id: `Payments.success.sciToast`,
                  defaultMessage: `You're now subscribed to ChatGPT for Academic Researchers`,
                  description: `Confirmation toast after checkout for the ChatGPT for Academic Researchers plan.`,
                }),
              })
            : e != null &&
              rt(p.get(te), {
                accountId: g,
                userId: _,
                level: `success`,
                title: m.formatMessage(
                  {
                    id: `Payments.success.toast.numberedTiers`,
                    defaultMessage: `You're now subscribed to ChatGPT {planType, select, prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {{planName}}}`,
                    description: `Brief celebratory toast after a user completes subscription checkout. planType is the purchased plan identifier: prolite is Pro 100, pro is Pro 200, and promax is Pro 500. These are fixed plan names, not prices; preserve the digits without a currency symbol or colon. planName is the capitalized name for other plans, such as Plus or Go. ChatGPT is the product name. No markup; keep the confirmation concise.`,
                  },
                  {
                    planType: e,
                    planName: e.charAt(0).toUpperCase() + e.slice(1),
                  },
                ),
              });
        }
        return (
          gt(p, v, {
            checkoutSessionId: r,
            processorEntity: s,
            plan: i,
            outcome: `success`,
          }),
          L(),
          ot(),
          await p.get(se).flush(1e3).catch(Mt),
          t.throwIfAborted(),
          S
            ? window.location.assign(x)
            : (window.history.replaceState(null, ``, x), y()),
          !0
        );
      }),
      (t[9] = g),
      (t[10] = n),
      (t[11] = r),
      (t[12] = l),
      (t[13] = h),
      (t[14] = m),
      (t[15] = i),
      (t[16] = s),
      (t[17] = p),
      (t[18] = c),
      (t[19] = v),
      (t[20] = f),
      (t[21] = u),
      (t[22] = y),
      (t[23] = _),
      (t[24] = S))
    : (S = t[24]);
  let C;
  t[25] !== b || t[26] !== x || t[27] !== S
    ? ((C = {
        queryKey: b,
        enabled: x,
        queryFn: S,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (t[25] = b),
      (t[26] = x),
      (t[27] = S),
      (t[28] = C))
    : (C = t[28]);
  let { error: w, isPending: T, refetch: E } = ne(C);
  if (u && w != null) {
    let e;
    return (
      t[29] !== n || t[30] !== r || t[31] !== w || t[32] !== i || t[33] !== s
        ? ((e = (0, $.jsx)(Ot, {
            beaconReturnHref: n,
            checkoutSessionId: r,
            processorEntity: s,
            plan: i,
            error: w,
            studentCheckout: !0,
          })),
          (t[29] = n),
          (t[30] = r),
          (t[31] = w),
          (t[32] = i),
          (t[33] = s),
          (t[34] = e))
        : (e = t[34]),
      e
    );
  }
  let D;
  t[35] === m
    ? (D = t[36])
    : ((D = m.formatMessage({
        id: `PaymentsSuccess.pageTitle`,
        defaultMessage: `Account - Payment success`,
        description: `The browser page title after a checkout payment has completed successfully.`,
      })),
      (t[35] = m),
      (t[36] = D));
  let O;
  t[37] === D
    ? (O = t[38])
    : ((O = (0, $.jsx)(je, { title: D })), (t[37] = D), (t[38] = O));
  let k = T || w == null,
    A;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, $.jsx)(be, {})), (t[39] = A))
    : (A = t[39]);
  let j;
  t[40] === E
    ? (j = t[41])
    : ((j = () => {
        E();
      }),
      (t[40] = E),
      (t[41] = j));
  let M;
  t[42] !== w || t[43] !== k || t[44] !== j
    ? ((M = (0, $.jsx)(Ge, {
        loading: k,
        loadingContent: A,
        error: w,
        onRetry: j,
      })),
      (t[42] = w),
      (t[43] = k),
      (t[44] = j),
      (t[45] = M))
    : (M = t[45]);
  let N;
  return (
    t[46] !== M || t[47] !== O
      ? ((N = (0, $.jsxs)($.Fragment, { children: [O, M] })),
        (t[46] = M),
        (t[47] = O),
        (t[48] = N))
      : (N = t[48]),
    N
  );
}
function Mt() {}
async function Nt(e, t, n, r, i, a, o) {
  (await Pt(e, t, n, r, i, o),
    i.throwIfAborted(),
    window.history.replaceState(null, ``, o),
    a());
}
async function Pt(e, t, n, r, i, a) {
  i.throwIfAborted();
}
function Ft() {
  return x(
    () => import(`./pending-image-download-b81938819ff9.js`),
    __vite__mapDeps([0, 1, 2, 3, 4, 5]),
    import.meta.url,
  );
}
var It, Q, $;
function Lt() {
  return (Lt = e(() => {
    ((It = de()),
      B(),
      Oe(),
      H(),
      Re(),
      nt(),
      V(),
      he(),
      m(),
      D(),
      pe(),
      re(),
      (Q = j()),
      g(),
      T(),
      ue(),
      v(),
      it(),
      s(),
      _(),
      E(),
      w(),
      Ae(),
      U(),
      De(),
      _e(),
      Ce(),
      O(),
      u(),
      c(),
      F(),
      Y(),
      qe(),
      Fe(),
      He(),
      ht(),
      _t(),
      K(),
      St(),
      q(),
      Me(),
      J(),
      ($ = N()),
      n());
  }))();
}
Lt();
export { Ct as CheckoutSuccessPage };
//# sourceMappingURL=success-page-7c99476dd22d.js.map
