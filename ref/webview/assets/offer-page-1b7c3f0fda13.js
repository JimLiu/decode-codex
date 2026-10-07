import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  B5t as r,
  Bvt as i,
  Din as a,
  FG as o,
  GJt as s,
  GS as c,
  Gvt as l,
  KJt as u,
  KS as d,
  ME as f,
  Nin as p,
  Oin as m,
  PE as h,
  PG as g,
  Rin as _,
  S0t as v,
  UPt as y,
  US as b,
  WS as x,
  Y5t as S,
  YPt as C,
  YS as w,
  ZRt as T,
  ZS as E,
  bE as D,
  cdn as O,
  cfn as k,
  dYt as A,
  eC as j,
  eOt as M,
  eln as N,
  f7t as P,
  gsn as F,
  i7t as I,
  iOt as ee,
  ikt as te,
  ldn as ne,
  lkt as re,
  m7t as ie,
  mkt as ae,
  n7t as oe,
  qin as se,
  rOt as ce,
  sMt as L,
  sfn as R,
  t7t as le,
  tC as ue,
  uYt as de,
  vYt as fe,
  xE as z,
} from "./app-shared-122c56612a72.js";
import {
  $Ct as pe,
  $qt as me,
  B0t as he,
  FD as ge,
  GPt as _e,
  O9 as ve,
  Qqt as B,
  SPt as V,
  SWt as ye,
  dwt as be,
  ewt as xe,
  fwt as Se,
  fz as Ce,
  k9 as H,
  pz as U,
  q0t as we,
  rwt as Te,
  swt as W,
  twt as Ee,
  uwt as De,
  xPt as Oe,
  xWt as ke,
} from "./app-initial-69cd8dbddec5.js";
import { n as Ae, t as je } from "./session-e9f705bab8a2.js";
import {
  a as Me,
  i as Ne,
  o as Pe,
  t as Fe,
} from "./offer-notice-493b50c42cb0.js";
import { n as Ie, r as Le } from "./offer-queries-5d3eb5771e3d.js";
function Re(e) {
  let t = (0, G.c)(39),
    {
      open: n,
      isDarkMode: r,
      portalClassName: i,
      creditAmount: a,
      pending: o,
      onConfirm: s,
      onClose: c,
    } = e,
    l = _(),
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = l.formatMessage(q.cancel)), (t[0] = l), (t[1] = u));
  let d = u,
    f;
  t[2] !== a || t[3] !== l
    ? ((f = l.formatNumber(a, { maximumFractionDigits: 2 })),
      (t[2] = a),
      (t[3] = l),
      (t[4] = f))
    : (f = t[4]);
  let m = f,
    h;
  t[5] === c
    ? (h = t[6])
    : ((h = (e) => {
        e || c();
      }),
      (t[5] = c),
      (t[6] = h));
  let g = r ? `dark` : `light`,
    v;
  t[7] !== s || t[8] !== o
    ? ((v = (e) => {
        (e.preventDefault(), o || s());
      }),
      (t[7] = s),
      (t[8] = o),
      (t[9] = v))
    : (v = t[9]);
  let y;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, K.jsx)(U.Title, {
        className: H.offerNoticeTitle,
        children: (0, K.jsx)(p, {
          id: `chatgpt.promotion.credit_grant_redemption.modal.title.v2`,
          defaultMessage: `Redeem credits`,
          description: `Modal title shown before usage credits for Codex are added. Use 'credits' as the product term without adding a qualifier. Use an action or imperative tone, not a noun phrase.`,
        }),
      })),
      (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] === l
    ? (b = t[12])
    : ((b = l.formatMessage({
        id: `Px7S/2`,
        defaultMessage: `Close`,
        description: `Close button`,
      })),
      (t[11] = l),
      (t[12] = b));
  let x;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, K.jsx)(Me, { "aria-hidden": !0 })), (t[13] = x))
    : (x = t[13]);
  let S;
  t[14] === b
    ? (S = t[15])
    : ((S = (0, K.jsxs)(U.Header, {
        children: [
          y,
          (0, K.jsx)(U.Close, {
            children: (0, K.jsx)(F, {
              color: `secondary`,
              variant: `ghost`,
              size: `lg`,
              uniform: !0,
              type: `button`,
              "aria-label": b,
              children: x,
            }),
          }),
        ],
      })),
      (t[14] = b),
      (t[15] = S));
  let C;
  t[16] === m
    ? (C = t[17])
    : ((C = (0, K.jsx)(U.Body, {
        children: (0, K.jsx)(U.Description, {
          children: (0, K.jsx)(p, {
            id: `chatgpt.promotion.credit_grant_redemption.modal.description.account.v2`,
            defaultMessage: `{creditAmount} credits will be added to your account.`,
            description: `Body text in the credit grant redemption modal for Codex. 'credits' means usage credits, not money. Use 'credits' as the product term without adding a qualifier. Placeholder {creditAmount} is the localized number only, without the unit.`,
            values: { creditAmount: m },
          }),
        }),
      })),
      (t[16] = m),
      (t[17] = C));
  let w;
  t[18] === d
    ? (w = t[19])
    : ((w = (0, K.jsx)(U.Close, {
        children: (0, K.jsx)(F, {
          color: `secondary`,
          size: `xl`,
          type: `button`,
          children: d,
        }),
      })),
      (t[18] = d),
      (t[19] = w));
  let T;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, K.jsx)(p, {
        id: `chatgpt.promotion.credit_grant_redemption.modal.button.confirm.v2`,
        defaultMessage: `Redeem credits`,
        description: `Primary button in the credit grant redemption modal for Codex. Action label; 'credits' means usage credits. Use 'credits' as the product term without adding a qualifier.`,
      })),
      (t[20] = T))
    : (T = t[20]);
  let E;
  t[21] === o
    ? (E = t[22])
    : ((E = (0, K.jsx)(F, {
        color: `primary`,
        size: `xl`,
        type: `submit`,
        disabled: o,
        loading: o,
        children: T,
      })),
      (t[21] = o),
      (t[22] = E));
  let D;
  t[23] !== w || t[24] !== E
    ? ((D = (0, K.jsxs)(U.Footer, { children: [w, E] })),
      (t[23] = w),
      (t[24] = E),
      (t[25] = D))
    : (D = t[25]);
  let O;
  t[26] !== C || t[27] !== D || t[28] !== v || t[29] !== S
    ? ((O = (0, K.jsxs)(U.Form, { onSubmit: v, children: [S, C, D] })),
      (t[26] = C),
      (t[27] = D),
      (t[28] = v),
      (t[29] = S),
      (t[30] = O))
    : (O = t[30]);
  let k;
  t[31] !== i || t[32] !== O || t[33] !== g
    ? ((k = (0, K.jsx)(U.Content, {
        className: `${H.root} ${H.offerNotice} font-sans`,
        "data-checkout-theme": g,
        "data-testid": `modal-credit-grant-promo-eligible`,
        portalClassName: i,
        backdrop: `dim`,
        children: O,
      })),
      (t[31] = i),
      (t[32] = O),
      (t[33] = g),
      (t[34] = k))
    : (k = t[34]);
  let A;
  return (
    t[35] !== n || t[36] !== k || t[37] !== h
      ? ((A = (0, K.jsx)(U, { open: n, onOpenChange: h, children: k })),
        (t[35] = n),
        (t[36] = k),
        (t[37] = h),
        (t[38] = A))
      : (A = t[38]),
    A
  );
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = R()),
      Pe(),
      se(),
      Ce(),
      m(),
      ve(),
      (K = N()),
      (q = a({
        ineligible: {
          id: `chatgpt.promotion.credit_grant_redemption.toast.ineligible`,
          defaultMessage: `Unable to redeem this promo code.`,
          description: `Warning toast shown when the credit grant promotion redemption modal receives an ineligible response after the user clicks the redeem button.`,
        },
        success: {
          id: `chatgpt.promotion.credit_grant_redemption.toast.success.v2`,
          defaultMessage: `You have successfully redeemed {creditAmount} credits.`,
          description: `Success toast after redeeming a credit grant for Codex. 'credits' means usage credits, not money. Use 'credits' as the product term without adding a qualifier. Placeholder {creditAmount} is the localized number only, without the unit.`,
        },
        error: {
          id: `chatgpt.promotion.credit_grant_redemption.toast.error`,
          defaultMessage: `Unable to redeem this promo code.`,
          description: `Error toast shown when the credit grant promotion redemption request fails after the user clicks the redeem button.`,
        },
        cancel: {
          id: `chatgpt.promotion.credit_grant_redemption.modal.button.cancel`,
          defaultMessage: `Cancel`,
          description: `Secondary button label in the credit grant promotion redemption modal. Clicking it closes the modal without redeeming the promo.`,
        },
      })));
  }))();
}
function ze(e) {
  let t = (0, He.c)(31),
    { accountId: n, userId: r, promoCode: a, promoMetadata: o } = e,
    c = ie(s),
    l = _(),
    u = I(),
    d = z(),
    f = (0, Y.useRef)(null),
    p = (0, Y.useRef)(!1),
    [m, h] = (0, Y.useState)(!1),
    g;
  t[0] === o ? (g = t[1]) : ((g = Ee(o)), (t[0] = o), (t[1] = g));
  let y = g,
    b,
    x;
  (t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = () => () => {
        p.current || f.current?.abort();
      }),
      (x = []),
      (t[2] = b),
      (t[3] = x))
    : ((b = t[2]), (x = t[3])),
    (0, Y.useLayoutEffect)(b, x));
  let S, w;
  (t[4] !== n || t[5] !== a || t[6] !== o || t[7] !== c
    ? ((S = () => {
        Ve(c, V.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_SURFACE_VIEWED, n, a, o);
      }),
      (w = [c, n, a, o]),
      (t[4] = n),
      (t[5] = a),
      (t[6] = o),
      (t[7] = c),
      (t[8] = S),
      (t[9] = w))
    : ((S = t[8]), (w = t[9])),
    (0, Y.useEffect)(S, w));
  let T;
  t[10] !== n ||
  t[11] !== y ||
  t[12] !== l ||
  t[13] !== u ||
  t[14] !== a ||
  t[15] !== o ||
  t[16] !== c ||
  t[17] !== r
    ? ((T = async () => {
        let e = () => c.get(te) === n && c.get(re) === r;
        if (p.current || f.current != null || !e()) return;
        let t = new AbortController();
        ((f.current = t), h(!0));
        let s = () => !t.signal.aborted && e(),
          d = (e) => Ve(c, e, n, a, o);
        d(V.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_CODE_SUBMITTED);
        let m;
        try {
          m = await i.safePost(`/promotions/{promo_code}/claim`, {
            parameters: { path: { promo_code: a } },
            additionalHeaders: { "ChatGPT-Account-ID": n, [v]: n },
            signal: t.signal,
          });
        } catch {
          s() &&
            (d(V.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_REDEMPTION_FAILED),
            c.get(C).danger(l.formatMessage(q.error), {
              hasCloseButton: !0,
              errorAnalytics: {
                toastId: `creditGrantRedemption.claimFailed`,
              },
            }),
            (f.current = null),
            p.current || h(!1));
          return;
        }
        if (s()) {
          if (!m.is_eligible) {
            (d(V.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_REDEMPTION_FAILED),
              c
                .get(C)
                .warning(
                  m.ineligible_reason?.message ?? l.formatMessage(q.ineligible),
                  { hasCloseButton: !0 },
                ),
              (f.current = null),
              p.current || h(!1));
            return;
          }
          d(V.CHATGPT_WEB_PROMO_FUNNEL_EVENT_TYPE_REDEMPTION_SUCCEEDED);
          try {
            (!p.current ||
              (sessionStorage.getItem(`oai/apps/closedPromoCode`) === a &&
                sessionStorage.getItem(`oai/apps/closedReferralCode`) ==
                  null)) &&
              pe();
          } catch {}
          (c.get(C).success(
            l.formatMessage(q.success, {
              creditAmount: l.formatNumber(y, { maximumFractionDigits: 2 }),
            }),
            { hasCloseButton: !0 },
          ),
            c.queryClient
              .invalidateQueries({ queryKey: [`rate-limit-status`] })
              .catch(Be),
            p.current || u(`/`, { replace: !0 }));
        }
      }),
      (t[10] = n),
      (t[11] = y),
      (t[12] = l),
      (t[13] = u),
      (t[14] = a),
      (t[15] = o),
      (t[16] = c),
      (t[17] = r),
      (t[18] = T))
    : (T = t[18]);
  let E = T,
    D = d === !0,
    O;
  t[19] === E ? (O = t[20]) : ((O = () => void E()), (t[19] = E), (t[20] = O));
  let k;
  t[21] !== u || t[22] !== a || t[23] !== o
    ? ((k = () => {
        ((p.current = !0),
          De({ promoCode: a, promoMetadata: o }),
          u(`/`, { replace: !0 }));
      }),
      (t[21] = u),
      (t[22] = a),
      (t[23] = o),
      (t[24] = k))
    : (k = t[24]);
  let A;
  return (
    t[25] !== y || t[26] !== m || t[27] !== D || t[28] !== O || t[29] !== k
      ? ((A = (0, Ue.jsx)(Re, {
          open: !0,
          isDarkMode: D,
          portalClassName: `zoom-adjusted-viewport`,
          creditAmount: y,
          pending: m,
          onConfirm: O,
          onClose: k,
        })),
        (t[25] = y),
        (t[26] = m),
        (t[27] = D),
        (t[28] = O),
        (t[29] = k),
        (t[30] = A))
      : (A = t[30]),
    A
  );
}
function Be() {
  ne.warning(`Failed to refresh usage after credit grant`, {
    safe: {},
    sensitive: {},
  });
}
function Ve(e, n, r, i, a) {
  let o = e.query.getData(M, r)?.accounts[r];
  t(e, Oe, {
    accountId: r,
    organizationId: o?.account.organization_id ?? void 0,
    subscriptionId: o?.last_active_subscription.subscription_id ?? void 0,
    eventType: n,
    location: `CreditGrantPromoEligibleModal`,
    promoCode: i,
    planName: a.plan_name,
  });
}
var He, Y, Ue;
function We() {
  return (We = e(() => {
    ((He = R()),
      J(),
      W(),
      _e(),
      P(),
      fe(),
      (Y = k()),
      m(),
      S(),
      ce(),
      ae(),
      l(),
      y(),
      T(),
      u(),
      O(),
      D(),
      (Ue = N()));
  }))();
}
function Ge(e) {
  let t = (0, X.c)(23),
    { creditGrantModal: n } = e,
    i = n !== void 0 && n,
    a = oe(),
    s = o(),
    c;
  t[0] === a ? (c = t[1]) : ((c = xe(a)), (t[0] = a), (t[1] = c));
  let l = c,
    u;
  t[2] !== l.hash || t[3] !== l.pathname || t[4] !== l.search
    ? ((u = { pathname: l.pathname, search: l.search, hash: l.hash }),
      (t[2] = l.hash),
      (t[3] = l.pathname),
      (t[4] = l.search),
      (t[5] = u))
    : (u = t[5]);
  let d = le(u);
  if (
    !i &&
    (a.pathname !== l.pathname || a.search.replace(/^\?/, ``) !== l.search)
  ) {
    let e;
    t[6] !== l.hash || t[7] !== l.pathname || t[8] !== l.search
      ? ((e = { pathname: l.pathname, search: l.search, hash: l.hash }),
        (t[6] = l.hash),
        (t[7] = l.pathname),
        (t[8] = l.search),
        (t[9] = e))
      : (e = t[9]);
    let n;
    return (
      t[10] !== a.state || t[11] !== e
        ? ((n = (0, Q.jsx)(r, { to: e, state: a.state, replace: !0 })),
          (t[10] = a.state),
          (t[11] = e),
          (t[12] = n))
        : (n = t[12]),
      n
    );
  }
  if (l.code == null || l.kind == null) {
    let e;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(r, { to: `/`, replace: !0 })), (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  if (s.isLoading) {
    let e;
    return (
      t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(B, { fillParent: !0 })), (t[14] = e))
        : (e = t[14]),
      e
    );
  }
  if (s.authMethod !== `chatgpt`) {
    let e;
    return (
      t[15] === d
        ? (e = t[16])
        : ((e = (0, Q.jsx)(qe, { callback: d })), (t[15] = d), (t[16] = e)),
      e
    );
  }
  if (s.accountId == null || s.userId == null) {
    let e;
    return (
      t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(B, { fillParent: !0 })), (t[17] = e))
        : (e = t[17]),
      e
    );
  }
  let f;
  return (
    t[18] !== s.accountId || t[19] !== s.userId || t[20] !== i || t[21] !== l
      ? ((f = (0, Q.jsx)(Ke, {
          accountId: s.accountId,
          userId: s.userId,
          offer: l,
          creditGrantModal: i,
        })),
        (t[18] = s.accountId),
        (t[19] = s.userId),
        (t[20] = i),
        (t[21] = l),
        (t[22] = f))
      : (f = t[22]),
    f
  );
}
function Ke(e) {
  let t = (0, X.c)(94),
    { accountId: n, userId: i, offer: a, creditGrantModal: o } = e,
    s = I(),
    c = _(),
    l = z(),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { preview: !1 }), (t[0] = u))
    : (u = t[0]);
  let { data: d, isLoading: f } = we(void 0, u),
    m;
  t[1] !== n || t[2] !== a.code || t[3] !== a.kind || t[4] !== i
    ? ((m = [`checkout-offer`, n, i, a.kind, a.code]),
      (t[1] = n),
      (t[2] = a.code),
      (t[3] = a.kind),
      (t[4] = i),
      (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] !== n || t[7] !== a.code || t[8] !== a.kind
    ? ((h = (e) => {
        let { signal: t } = e;
        return Ie({
          accountId: n,
          code: a.code ?? ``,
          kind: a.kind ?? `promo`,
          signal: t,
        });
      }),
      (t[6] = n),
      (t[7] = a.code),
      (t[8] = a.kind),
      (t[9] = h))
    : (h = t[9]);
  let g;
  t[10] !== m || t[11] !== h
    ? ((g = { queryKey: m, queryFn: h, retry: !1, staleTime: 0 }),
      (t[10] = m),
      (t[11] = h),
      (t[12] = g))
    : (g = t[12]);
  let { data: v, error: y, isPending: b, refetch: x } = A(g);
  if (f || b) {
    let e;
    return (
      t[13] === o
        ? (e = t[14])
        : ((e = o
            ? (0, Q.jsx)(Q.Fragment, {})
            : (0, Q.jsx)(B, { fillParent: !0 })),
          (t[13] = o),
          (t[14] = e)),
      e
    );
  }
  let S = v?.metadata,
    C;
  t[15] !== a.hash || t[16] !== a.pathname || t[17] !== a.search
    ? ((C = [a.pathname, `?`, a.search, a.hash]),
      (t[15] = a.hash),
      (t[16] = a.pathname),
      (t[17] = a.search),
      (t[18] = C))
    : (C = t[18]);
  let w = C.join(``);
  if (
    y == null &&
    d?.id === n &&
    v?.is_eligible === !0 &&
    a.kind === `promo` &&
    a.code != null &&
    S != null &&
    be({
      promoCode: a.code,
      referralCode: new URLSearchParams(a.search).get(`referralCode`),
      promoMetadata: S,
    })
  ) {
    if (!o) {
      let e, n, i;
      if (t[19] !== a.search) {
        let o = new URLSearchParams(a.search);
        (o.set(`credit_grant`, `true`),
          (e = r),
          (n = `/`),
          (i = o.toString()),
          (t[19] = a.search),
          (t[20] = e),
          (t[21] = n),
          (t[22] = i));
      } else ((e = t[20]), (n = t[21]), (i = t[22]));
      let o;
      t[23] !== a.hash || t[24] !== n || t[25] !== i
        ? ((o = { pathname: n, search: i, hash: a.hash }),
          (t[23] = a.hash),
          (t[24] = n),
          (t[25] = i),
          (t[26] = o))
        : (o = t[26]);
      let s;
      return (
        t[27] !== e || t[28] !== o
          ? ((s = (0, Q.jsx)(e, { to: o, replace: !0 })),
            (t[27] = e),
            (t[28] = o),
            (t[29] = s))
          : (s = t[29]),
        s
      );
    }
    let e;
    t[30] !== n || t[31] !== a.code || t[32] !== i
      ? ((e = JSON.stringify([n, i, a.code])),
        (t[30] = n),
        (t[31] = a.code),
        (t[32] = i),
        (t[33] = e))
      : (e = t[33]);
    let s;
    return (
      t[34] !== n ||
      t[35] !== S ||
      t[36] !== a.code ||
      t[37] !== e ||
      t[38] !== i
        ? ((s = (0, Q.jsx)(
            ze,
            { accountId: n, userId: i, promoCode: a.code, promoMetadata: S },
            e,
          )),
          (t[34] = n),
          (t[35] = S),
          (t[36] = a.code),
          (t[37] = e),
          (t[38] = i),
          (t[39] = s))
        : (s = t[39]),
      s
    );
  }
  if (o) {
    let e, n, i;
    if (t[40] !== a.pathname || t[41] !== a.search) {
      let o = new URLSearchParams(a.search);
      (o.delete(`credit_grant`),
        (e = r),
        (n = a.pathname),
        (i = o.toString()),
        (t[40] = a.pathname),
        (t[41] = a.search),
        (t[42] = e),
        (t[43] = n),
        (t[44] = i));
    } else ((e = t[42]), (n = t[43]), (i = t[44]));
    let o;
    t[45] !== a.hash || t[46] !== n || t[47] !== i
      ? ((o = { pathname: n, search: i, hash: a.hash }),
        (t[45] = a.hash),
        (t[46] = n),
        (t[47] = i),
        (t[48] = o))
      : (o = t[48]);
    let s;
    return (
      t[49] !== e || t[50] !== o
        ? ((s = (0, Q.jsx)(e, { to: o, replace: !0 })),
          (t[49] = e),
          (t[50] = o),
          (t[51] = s))
        : (s = t[51]),
      s
    );
  }
  if (
    y == null &&
    d?.id === n &&
    v?.is_eligible === !0 &&
    a.kind === `promo` &&
    S?.plan_name === `chatgptteamplan` &&
    S.promotion_type !== `credit_grant` &&
    S.promotion_type !== `cbp_credit_purchase_discount`
  ) {
    let e, n, i;
    if (t[52] !== a.search || t[53] !== w) {
      let o = new URLSearchParams(a.search);
      (o.set(`offer_return_path`, w),
        (e = r),
        (n = `/purchase/team`),
        (i = o.toString()),
        (t[52] = a.search),
        (t[53] = w),
        (t[54] = e),
        (t[55] = n),
        (t[56] = i));
    } else ((e = t[54]), (n = t[55]), (i = t[56]));
    let o;
    t[57] !== a.hash || t[58] !== n || t[59] !== i
      ? ((o = { pathname: n, search: i, hash: a.hash }),
        (t[57] = a.hash),
        (t[58] = n),
        (t[59] = i),
        (t[60] = o))
      : (o = t[60]);
    let s;
    return (
      t[61] !== e || t[62] !== o
        ? ((s = (0, Q.jsx)(e, { to: o, replace: !0 })),
          (t[61] = e),
          (t[62] = o),
          (t[63] = s))
        : (s = t[63]),
      s
    );
  }
  let T = v?.is_eligible === !0 && S != null ? Te(S) : null;
  if (
    y == null &&
    d?.id === n &&
    d.structure === `personal` &&
    S != null &&
    T != null &&
    (d.plan_type === `free` ||
      Se({ promoCode: a.kind === `promo` ? a.code : null, promoMetadata: S }) ||
      (a.kind === `promo` &&
        S.processor === `stripe` &&
        S.price_period === `recurring`))
  ) {
    let e = Je[T],
      n = a.kind === `promo` ? a.code : null,
      i = a.kind === `referral` ? a.code : null,
      o;
    t[64] !== S ||
    t[65] !== a.checkoutSource ||
    t[66] !== w ||
    t[67] !== e ||
    t[68] !== n ||
    t[69] !== i
      ? ((o = {
          defaultTab: `personal`,
          returnPath: `/`,
          source: `promotion_offer`,
          offer: {
            returnPath: w,
            checkoutSource: a.checkoutSource,
            metadata: S,
            plan: e,
            promoCode: n,
            referralCode: i,
          },
        }),
        (t[64] = S),
        (t[65] = a.checkoutSource),
        (t[66] = w),
        (t[67] = e),
        (t[68] = n),
        (t[69] = i),
        (t[70] = o))
      : (o = t[70]);
    let s = o,
      c;
    t[71] === a.search
      ? (c = t[72])
      : ((c = ke({ search: a.search })), (t[71] = a.search), (t[72] = c));
    let l;
    return (
      t[73] !== s || t[74] !== c
        ? ((l = (0, Q.jsx)(r, { to: c, state: s, replace: !0 })),
          (t[73] = s),
          (t[74] = c),
          (t[75] = l))
        : (l = t[75]),
      l
    );
  }
  let E = l === !0,
    D;
  t[76] === s
    ? (D = t[77])
    : ((D = () => void s(`/`, { replace: !0 })), (t[76] = s), (t[77] = D));
  let O;
  t[78] === v?.ineligible_reason?.title
    ? (O = t[79])
    : ((O =
        v?.ineligible_reason?.title ??
        (0, Q.jsx)(p, {
          id: `checkout.offers.unavailableTitle`,
          defaultMessage: `Promotion unavailable`,
          description: `Heading when a personal checkout offer cannot be used`,
        })),
      (t[78] = v?.ineligible_reason?.title),
      (t[79] = O));
  let k;
  t[80] === v?.ineligible_reason?.message
    ? (k = t[81])
    : ((k =
        v?.ineligible_reason?.message ??
        (0, Q.jsx)(p, {
          id: `checkout.offers.unavailable`,
          defaultMessage: `We couldn’t prepare this promotion`,
          description: `Shown when a promotion cannot enter personal checkout`,
        })),
      (t[80] = v?.ineligible_reason?.message),
      (t[81] = k));
  let j;
  t[82] === c
    ? (j = t[83])
    : ((j = c.formatMessage({
        id: `promoIneligibleModal.close`,
        defaultMessage: `Close`,
        description: `Close button for promo ineligible modal`,
      })),
      (t[82] = c),
      (t[83] = j));
  let M;
  t[84] !== y || t[85] !== x
    ? ((M =
        y == null
          ? void 0
          : {
              label: (0, Q.jsx)(p, {
                id: `checkout.offers.retry`,
                defaultMessage: `Try again`,
                description: `Retries offer eligibility without creating checkout`,
              }),
              onClick: () => void x(),
            }),
      (t[84] = y),
      (t[85] = x),
      (t[86] = M))
    : (M = t[86]);
  let N;
  return (
    t[87] !== j ||
    t[88] !== M ||
    t[89] !== E ||
    t[90] !== D ||
    t[91] !== O ||
    t[92] !== k
      ? ((N = (0, Q.jsx)(Fe, {
          open: !0,
          isDarkMode: E,
          portalClassName: `zoom-adjusted-viewport`,
          onClose: D,
          title: O,
          message: k,
          closeLabel: j,
          retry: M,
        })),
        (t[87] = j),
        (t[88] = M),
        (t[89] = E),
        (t[90] = D),
        (t[91] = O),
        (t[92] = k),
        (t[93] = N))
      : (N = t[93]),
    N
  );
}
function qe(e) {
  let t = (0, X.c)(33),
    { callback: r } = e,
    i = I(),
    a = (0, Z.useRef)(null),
    [o, s] = (0, Z.useState)(!1),
    [l, u] = (0, Z.useState)(!1),
    m,
    h;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = () => () => a.current?.abort()), (h = []), (t[0] = m), (t[1] = h))
    : ((m = t[0]), (h = t[1])),
    (0, Z.useEffect)(m, h));
  let g;
  t[2] === r
    ? (g = t[3])
    : ((g = async (e) => {
        if (a.current != null) return;
        let t = new AbortController();
        ((a.current = t), s(!0), u(!1));
        try {
          let n = await Ae(ge(r), { screen_hint: e }, t.signal);
          if (!t.signal.aborted && n.ok) {
            window.location.assign(n.url);
            return;
          }
        } catch {}
        t.signal.aborted || ((a.current = null), s(!1), u(!0));
      }),
      (t[2] = r),
      (t[3] = g));
  let _ = g,
    v;
  t[4] === i
    ? (v = t[5])
    : ((v = (e) => {
        e || i(`/`, { replace: !0 });
      }),
      (t[4] = i),
      (t[5] = v));
  let y;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, Q.jsx)(d, {
        children: (0, Q.jsx)(c, {
          title: (0, Q.jsx)(j, {
            children: (0, Q.jsx)(p, {
              id: `NoAuthPromoRedemptionModal.title`,
              defaultMessage: `Log in or sign up to redeem your promotion`,
              description: `Heading before a logged-out visitor returns to an offer`,
            }),
          }),
        }),
      })),
      (t[6] = y))
    : (y = t[6]);
  let S;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Q.jsx)(n, {
        asChild: !0,
        children: (0, Q.jsx)(`p`, {
          children: (0, Q.jsx)(p, {
            id: `checkout.offers.signInDescription`,
            defaultMessage: `Sign in to continue to this offer`,
            description: `Description below the logged-out promotion dialog title`,
          }),
        }),
      })),
      (t[7] = S))
    : (S = t[7]);
  let C;
  t[8] === l
    ? (C = t[9])
    : ((C = l
        ? (0, Q.jsx)(`p`, {
            role: `alert`,
            children: (0, Q.jsx)(p, {
              id: `browser.auth.login.failed`,
              defaultMessage: `We couldn’t sign you in. Please try again`,
              description: `Inline authentication retry message`,
            }),
          })
        : null),
      (t[8] = l),
      (t[9] = C));
  let w;
  t[10] === C
    ? (w = t[11])
    : ((w = (0, Q.jsxs)(d, { children: [S, C] })), (t[10] = C), (t[11] = w));
  let T;
  t[12] === _
    ? (T = t[13])
    : ((T = () => void _(`signup`)), (t[12] = _), (t[13] = T));
  let D;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Q.jsx)(p, {
        id: `checkout.offers.signUp`,
        defaultMessage: `Sign up for free`,
        description: `Starts signup and returns to the offer`,
      })),
      (t[14] = D))
    : (D = t[14]);
  let O;
  t[15] !== o || t[16] !== T
    ? ((O = (0, Q.jsx)(f, { disabled: o, onClick: T, children: D })),
      (t[15] = o),
      (t[16] = T),
      (t[17] = O))
    : (O = t[17]);
  let k;
  t[18] === _
    ? (k = t[19])
    : ((k = () => void _(`login`)), (t[18] = _), (t[19] = k));
  let A;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Q.jsx)(p, {
        id: `checkout.offers.logIn`,
        defaultMessage: `Log in`,
        description: `Starts login and returns to the offer`,
      })),
      (t[20] = A))
    : (A = t[20]);
  let M;
  t[21] !== o || t[22] !== k
    ? ((M = (0, Q.jsx)(f, { disabled: o, onClick: k, children: A })),
      (t[21] = o),
      (t[22] = k),
      (t[23] = M))
    : (M = t[23]);
  let N;
  t[24] !== O || t[25] !== M
    ? ((N = (0, Q.jsx)(d, { children: (0, Q.jsxs)(x, { children: [O, M] }) })),
      (t[24] = O),
      (t[25] = M),
      (t[26] = N))
    : (N = t[26]);
  let P;
  t[27] !== N || t[28] !== w
    ? ((P = (0, Q.jsxs)(b, { children: [y, w, N] })),
      (t[27] = N),
      (t[28] = w),
      (t[29] = P))
    : (P = t[29]);
  let F;
  return (
    t[30] !== P || t[31] !== v
      ? ((F = (0, Q.jsx)(E, {
          open: !0,
          shouldIgnoreClickOutside: !0,
          onOpenChange: v,
          children: P,
        })),
        (t[30] = P),
        (t[31] = v),
        (t[32] = F))
      : (F = t[32]),
    F
  );
}
var X, Z, Q, Je;
function $() {
  return ($ = e(() => {
    ((X = R()),
      W(),
      Ne(),
      de(),
      (Z = k()),
      m(),
      S(),
      g(),
      he(),
      h(),
      ue(),
      w(),
      ye(),
      me(),
      je(),
      ee(),
      D(),
      We(),
      Le(),
      (Q = N()),
      (Je = {
        chatgptgoplan: L.GO,
        chatgptplusplan: L.PLUS,
        chatgptprolite: L.PROLITE,
        chatgptpro: L.PRO,
      }));
  }))();
}
$();
export { Ge as OfferPage };
//# sourceMappingURL=offer-page-1b7c3f0fda13.js.map
