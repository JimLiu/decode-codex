import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bvt as n,
  FG as r,
  GJt as i,
  Gvt as a,
  KJt as o,
  ME as s,
  MKt as c,
  Nin as l,
  Oin as u,
  PE as d,
  PG as f,
  Rin as ee,
  S0t as te,
  UBt as ne,
  UPt as p,
  Y5t as m,
  YPt as re,
  YS as ie,
  ZRt as h,
  _Yt as ae,
  cfn as g,
  eln as _,
  f7t as v,
  gYt as oe,
  i7t as se,
  lB as y,
  m7t as ce,
  qS as le,
  sfn as b,
  uB as ue,
  vYt as x,
} from "./app-shared-122c56612a72.js";
import { dTt as S, nTt as de } from "./app-initial-69cd8dbddec5.js";
import {
  Ba as fe,
  Ga as pe,
  Ka as me,
  Ma as he,
  Wa as ge,
  _o as C,
  bo as w,
  za as _e,
} from "./app-primary-1a9a7a89414a.js";
import { a as ve, o as ye } from "./checkout-page-c9dde35a8486.js";
import { i as be, n as xe, o as Se } from "./receipt-9e710275efeb.js";
import { r as Ce, s as T } from "./session-3d8f3afe963f.js";
import { n as E, t as we } from "./purchase-page-a678917fa774.js";
function D(e) {
  let a = (0, Te.c)(69),
    {
      onClose: o,
      accountId: c,
      userId: u,
      search: d,
      onPurchased: f,
      continuationTask: p,
      creditCheckoutAnalytics: m,
      openedAt: ie,
      workHomeBeacon: h,
      onCheckoutPresented: g,
    } = e,
    _ = d === void 0 ? `` : d,
    v = ce(i),
    oe = r(),
    y = ee(),
    b = se(),
    x = ae(),
    [S, he] = (0, O.useState)(0),
    w = (0, O.useRef)(0),
    [ye, be] = (0, O.useState)(!1),
    [T, E] = (0, O.useState)(null),
    D = (0, O.useRef)(!1),
    A = (0, O.useRef)(!1),
    j = (0, O.useRef)(!1),
    M = (0, O.useRef)(null),
    Ee = (0, O.useRef)(!1),
    N = () => {
      j.current &&
        M.current != null &&
        !Ee.current &&
        m != null &&
        (W(), (Ee.current = !0), ge(v, m, M.current), me(v, m, ie, _));
    },
    P;
  a[0] !== m || a[1] !== v
    ? ((P = (e, t) => {
        A.current || ((A.current = !0), _e(v, m, e, t));
      }),
      (a[0] = m),
      (a[1] = v),
      (a[2] = P))
    : (P = a[2]);
  let F = P,
    I;
  a[3] !== o || a[4] !== F
    ? ((I = () => {
        (F(
          j.current
            ? C.CHATGPT_CREDIT_CHECKOUT_MODAL_OUTCOME_TYPE_DISMISSED_AFTER_PRESENTATION
            : C.CHATGPT_CREDIT_CHECKOUT_MODAL_OUTCOME_TYPE_DISMISSED_BEFORE_PRESENTATION,
        ),
          o());
      }),
      (a[3] = o),
      (a[4] = F),
      (a[5] = I))
    : (I = a[5]);
  let L = I,
    R = (0, O.useRef)(null),
    z = (0, O.useRef)(null),
    B = oe.accountId === c && oe.userId === u,
    V = (0, O.useRef)(B),
    H,
    U;
  (a[6] === B
    ? ((H = a[7]), (U = a[8]))
    : ((H = () => {
        V.current = B;
        let e = new AbortController();
        return (
          (R.current = e),
          B || e.abort(),
          () => {
            ((V.current = !1), e.abort());
          }
        );
      }),
      (U = [B]),
      (a[6] = B),
      (a[7] = H),
      (a[8] = U)),
    (0, O.useLayoutEffect)(H, U));
  let W = () => {
      if (R.current == null) throw Error(`Checkout is not mounted`);
      if ((R.current.signal.throwIfAborted(), w.current !== S))
        throw Error(`Checkout was restarted`);
      if (!V.current) throw Error(`Checkout account changed`);
    },
    [De, Oe] = (0, O.useState)(null),
    [ke, Ae] = (0, O.useState)(!0),
    G;
  a[9] !== m || a[10] !== N || a[11] !== g || a[12] !== v
    ? ((G = (e) => {
        j.current ||
          ((j.current = !0), g?.(), m != null && (pe(v, m), fe(v, m, e), N()));
      }),
      (a[9] = m),
      (a[10] = N),
      (a[11] = g),
      (a[12] = v),
      (a[13] = G))
    : (G = a[13]);
  let K;
  a[14] === N
    ? (K = a[15])
    : ((K = (e) => {
        ((M.current = e), N());
      }),
      (a[14] = N),
      (a[15] = K));
  let q;
  a[16] === S
    ? (q = a[17])
    : ((q = (e) => {
        w.current === S && be(e);
      }),
      (a[16] = S),
      (a[17] = q));
  let J;
  a[18] === W
    ? (J = a[19])
    : ((J = () => {
        (W(),
          (w.current += 1),
          (j.current = !1),
          (M.current = null),
          he(w.current));
      }),
      (a[18] = W),
      (a[19] = J));
  let Y;
  a[20] !== c ||
  a[21] !== W ||
  a[22] !== y ||
  a[23] !== b ||
  a[24] !== o ||
  a[25] !== F ||
  a[26] !== f ||
  a[27] !== x ||
  a[28] !== v ||
  a[29] !== _
    ? ((Y = async (e, r, i) => {
        let a = i !== void 0 && i;
        if ((W(), D.current)) return;
        ((D.current = !0),
          (z.current = [e, r, a]),
          E(`pending`),
          Se(e.checkout_session_id, r));
        let s = !1,
          l = R.current;
        if (l == null) throw Error(`Checkout is not mounted`);
        let u = {
          additionalHeaders: { "ChatGPT-Account-ID": c, [te]: c },
          signal: AbortSignal.any([l.signal, AbortSignal.timeout(3e4)]),
        };
        try {
          let r = await n.safeGet(
            `/payments/checkout/{processor_entity}/{checkout_session_id}`,
            {
              ...u,
              parameters: {
                path: {
                  processor_entity: e.processor_entity,
                  checkout_session_id: e.checkout_session_id,
                },
              },
            },
          );
          W();
          let i =
            r.tag === `custom_checkout_session` &&
            r.credit_payment_state != null
              ? de(r.credit_payment_state)
              : null;
          if (
            r.tag !== `custom_checkout_session` ||
            r.status === `expired` ||
            (r.status !== `complete` &&
              (r.checkout_provider !== `open_ai` || i !== `succeeded`)) ||
            (i != null && i !== `succeeded`)
          ) {
            o();
            let t = Ce(e, _);
            await b(a ? `${t}&pending=true` : t);
            return;
          }
          s = !0;
          let c = await n.safePost(`/payments/checkout_session`, {
            ...u,
            requestBody: {
              stripe_checkout_session_id: e.checkout_session_id,
              processor_entity: e.processor_entity,
            },
          });
          if (
            (W(),
            xe(e.checkout_session_id),
            F(
              C.CHATGPT_CREDIT_CHECKOUT_MODAL_OUTCOME_TYPE_CHECKOUT_COMPLETED,
              e.checkout_session_id,
            ),
            c.checkout_kind === `standalone_credit` &&
              `auto_top_up_enabled_after_checkout` in c &&
              c.auto_top_up_enabled_after_checkout === !0)
          )
            try {
              t(v, ne, {
                action: `enable`,
                entryPoint: c.entry_point ?? void 0,
                source: `standalone_credit_checkout`,
              });
            } catch {}
          (await Promise.allSettled([
            v.query.invalidate(ue),
            x.invalidateQueries({ queryKey: [`usage-settings`] }),
            x.invalidateQueries({ queryKey: [`work-credit-purchase-task`] }),
            x.invalidateQueries({ queryKey: [`accounts`, `check`] }),
            Promise.resolve().then(() => (W(), f?.())),
          ]),
            W(),
            `auto_top_up_enabled_after_checkout` in c &&
            c.auto_top_up_enabled_after_checkout === !1
              ? v.get(re).warning(
                  y.formatMessage({
                    id: `checkout.creditModal.autoReloadFailed`,
                    defaultMessage: `Credits added, but auto-reload couldn’t be enabled. Review auto-reload in Settings.`,
                    description: `Warning after a credit payment succeeds but automatic reload setup fails; do not suggest paying again`,
                  }),
                )
              : v.get(re).success(
                  y.formatMessage({
                    id: `checkout.creditPurchase.success`,
                    defaultMessage: `Credits added`,
                    description: `Toast after a personal credit purchase completes`,
                  }),
                ),
            o());
        } catch {
          if (l.signal.aborted) return;
          ((D.current = !1),
            E(s ? `fulfillment-unknown` : `verification-unknown`));
        }
      }),
      (a[20] = c),
      (a[21] = W),
      (a[22] = y),
      (a[23] = b),
      (a[24] = o),
      (a[25] = F),
      (a[26] = f),
      (a[27] = x),
      (a[28] = v),
      (a[29] = _),
      (a[30] = Y))
    : (Y = a[30]);
  let X;
  a[31] !== W ||
  a[32] !== L ||
  a[33] !== p ||
  a[34] !== m ||
  a[35] !== De ||
  a[36] !== _ ||
  a[37] !== Y ||
  a[38] !== G ||
  a[39] !== K ||
  a[40] !== q ||
  a[41] !== J ||
  a[42] !== h
    ? ((X = {
        workHomeBeacon: h,
        footerTarget: De,
        onNewCardSelected: Ae,
        search: _,
        continuationTask: p,
        creditCheckoutAnalytics: m,
        assertCurrent: W,
        onClose: L,
        onPresented: G,
        onReady: K,
        onPendingChange: q,
        onRestart: J,
        onCompleted: Y,
      }),
      (a[31] = W),
      (a[32] = L),
      (a[33] = p),
      (a[34] = m),
      (a[35] = De),
      (a[36] = _),
      (a[37] = Y),
      (a[38] = G),
      (a[39] = K),
      (a[40] = q),
      (a[41] = J),
      (a[42] = h),
      (a[43] = X))
    : (X = a[43]);
  let Z = X,
    je = B && (ye || T === `pending`),
    Q;
  if (!B) {
    let e;
    (a[44] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, k.jsx)(`p`, {
          role: `alert`,
          children: (0, k.jsx)(l, {
            id: `checkout.creditModal.accountChanged`,
            defaultMessage: `Your account changed. Close checkout and start again.`,
            description: `Checkout stops after the signed-in account changes, preventing payment for the previous account`,
          }),
        })),
        (a[44] = e))
      : (e = a[44]),
      (Q = e));
  } else if (T == null) {
    let e;
    (a[45] !== S || a[46] !== Z
      ? ((e = (0, k.jsx)(we, { presentation: Z }, S)),
        (a[45] = S),
        (a[46] = Z),
        (a[47] = e))
      : (e = a[47]),
      (Q = e));
  } else {
    let e;
    a[48] === T
      ? (e = a[49])
      : ((e =
          T === `pending`
            ? (0, k.jsx)(l, {
                id: `checkout.creditModal.completing`,
                defaultMessage: `Checking your payment…`,
                description: `Status while an existing credit payment is verified and fulfilled`,
              })
            : null),
        (a[48] = T),
        (a[49] = e));
    let t;
    a[50] === T
      ? (t = a[51])
      : ((t =
          T === `verification-unknown`
            ? (0, k.jsx)(l, {
                id: `checkout.creditModal.verificationPending`,
                defaultMessage: `We couldn’t confirm your payment status. Check again before starting another purchase.`,
                description: `Payment was submitted but verification is unavailable; checking again never charges again`,
              })
            : null),
        (a[50] = T),
        (a[51] = t));
    let n;
    a[52] === T
      ? (n = a[53])
      : ((n =
          T === `fulfillment-unknown`
            ? (0, k.jsx)(l, {
                id: `checkout.creditModal.fulfillmentPending`,
                defaultMessage: `Your payment is complete, but your credits may take a moment to appear`,
                description: `Credit payment succeeded but fulfillment is temporarily unavailable`,
              })
            : null),
        (a[52] = T),
        (a[53] = n));
    let r;
    a[54] !== e || a[55] !== t || a[56] !== n
      ? ((r = (0, k.jsxs)(`p`, { role: `status`, children: [e, t, n] })),
        (a[54] = e),
        (a[55] = t),
        (a[56] = n),
        (a[57] = r))
      : (r = a[57]);
    let i;
    a[58] !== T || a[59] !== Z
      ? ((i =
          T === `pending`
            ? null
            : (0, k.jsx)(s, {
                onClick: () => {
                  z.current != null && Z.onCompleted(...z.current);
                },
                children: (0, k.jsx)(l, {
                  id: `checkout.creditModal.checkPayment`,
                  defaultMessage: `Check payment status`,
                  description: `Recheck and fulfill the existing checkout without submitting another payment`,
                }),
              })),
        (a[58] = T),
        (a[59] = Z),
        (a[60] = i))
      : (i = a[60]);
    let o;
    (a[61] !== r || a[62] !== i
      ? ((o = (0, k.jsxs)(le, { children: [r, i] })),
        (a[61] = r),
        (a[62] = i),
        (a[63] = o))
      : (o = a[63]),
      (Q = o));
  }
  let $;
  return (
    a[64] !== je || a[65] !== L || a[66] !== Q || a[67] !== ke
      ? (($ = (0, k.jsx)(ve, {
          busy: je,
          onClose: L,
          footerRef: Oe,
          isNewCardSelected: ke,
          children: Q,
        })),
        (a[64] = je),
        (a[65] = L),
        (a[66] = Q),
        (a[67] = ke),
        (a[68] = $))
      : ($ = a[68]),
    $
  );
}
var Te, O, k;
function A() {
  return (A = e(() => {
    ((Te = b()),
      S(),
      w(),
      c(),
      oe(),
      v(),
      x(),
      (O = g()),
      u(),
      m(),
      f(),
      a(),
      d(),
      ie(),
      p(),
      he(),
      y(),
      h(),
      o(),
      T(),
      ye(),
      E(),
      be(),
      (k = _()));
  }))();
}
A();
export { D as CreditCheckoutDialog };
//# sourceMappingURL=dialog-523bd47ca264.js.map
