import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  QJt as s,
  Rin as c,
  US as ee,
  WS as l,
  YS as u,
  ZJt as d,
  ZS as f,
  ajt as p,
  bE as m,
  cfn as h,
  cjt as g,
  dYt as _,
  eC as v,
  eln as y,
  f7t as b,
  iG as x,
  m7t as S,
  rG as C,
  sfn as w,
  tC as T,
  uYt as E,
  xE as D,
} from "./app-shared-122c56612a72.js";
import { n as O, r as k } from "./queries-89fe9d2a29ee.js";
import { i as A, t as j } from "./stripe-elements-appearance-56ae51c38e4d.js";
import { n as M, t as N } from "./secure-form-status-d69769843fcd.js";
import { n as P, r as F, t as I } from "./stripe-client-5b76b0755c70.js";
import { a as te, i as ne, r as re } from "./add-method-d8d938fc44f8.js";
var ie, L, R, z, B, V, ae, oe, H;
function se() {
  return (se = e(() => {
    ((ie = `_form_1cszl_1`),
      (L = `_field_1cszl_7`),
      (R = `_title_1cszl_14`),
      (z = `_label_1cszl_15`),
      (B = `_error_1cszl_16`),
      (V = `_expiration_1cszl_33`),
      (ae = `_input_1cszl_39`),
      (oe = `_action_1cszl_94`),
      (H = {
        form: ie,
        field: L,
        title: R,
        label: z,
        error: B,
        expiration: V,
        input: ae,
        action: oe,
      }));
  }))();
}
function ce(e) {
  let t = (0, U.c)(48),
    {
      expirationTitle: n,
      monthLabel: r,
      monthInput: i,
      yearLabel: a,
      yearInput: o,
      expirationError: s,
      billingAddressTitle: c,
      addressElementOptions: ee,
      onAddressReady: l,
      onAddressChange: u,
      error: d,
      action: f,
    } = e,
    p = (0, G.useId)(),
    m = (0, G.useId)(),
    h;
  t[0] !== p || t[1] !== n
    ? ((h = (0, K.jsx)(`p`, { id: p, className: H.title, children: n })),
      (t[0] = p),
      (t[1] = n),
      (t[2] = h))
    : (h = t[2]);
  let g;
  t[3] === r
    ? (g = t[4])
    : ((g = (0, K.jsx)(`span`, { className: H.label, children: r })),
      (t[3] = r),
      (t[4] = g));
  let _ = s ? m : void 0,
    v;
  t[5] !== i || t[6] !== _
    ? ((v = (0, K.jsx)(`input`, {
        ...i,
        className: H.input,
        name: `expiration-month`,
        type: `text`,
        inputMode: `numeric`,
        autoComplete: `cc-exp-month`,
        maxLength: 2,
        "aria-describedby": _,
      })),
      (t[5] = i),
      (t[6] = _),
      (t[7] = v))
    : (v = t[7]);
  let y;
  t[8] !== g || t[9] !== v
    ? ((y = (0, K.jsxs)(`label`, { className: H.field, children: [g, v] })),
      (t[8] = g),
      (t[9] = v),
      (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] === a
    ? (b = t[12])
    : ((b = (0, K.jsx)(`span`, { className: H.label, children: a })),
      (t[11] = a),
      (t[12] = b));
  let x = s ? m : void 0,
    S;
  t[13] !== x || t[14] !== o
    ? ((S = (0, K.jsx)(`input`, {
        ...o,
        className: H.input,
        name: `expiration-year`,
        type: `text`,
        inputMode: `numeric`,
        autoComplete: `cc-exp-year`,
        maxLength: 4,
        "aria-describedby": x,
      })),
      (t[13] = x),
      (t[14] = o),
      (t[15] = S))
    : (S = t[15]);
  let C;
  t[16] !== b || t[17] !== S
    ? ((C = (0, K.jsxs)(`label`, { className: H.field, children: [b, S] })),
      (t[16] = b),
      (t[17] = S),
      (t[18] = C))
    : (C = t[18]);
  let w;
  t[19] !== p || t[20] !== y || t[21] !== C
    ? ((w = (0, K.jsxs)(`div`, {
        role: `group`,
        "aria-labelledby": p,
        className: H.expiration,
        children: [y, C],
      })),
      (t[19] = p),
      (t[20] = y),
      (t[21] = C),
      (t[22] = w))
    : (w = t[22]);
  let T;
  t[23] !== s || t[24] !== m
    ? ((T = s
        ? (0, K.jsx)(`p`, {
            id: m,
            role: `alert`,
            className: H.error,
            children: s,
          })
        : null),
      (t[23] = s),
      (t[24] = m),
      (t[25] = T))
    : (T = t[25]);
  let E;
  t[26] !== h || t[27] !== w || t[28] !== T
    ? ((E = (0, K.jsxs)(`div`, { className: H.field, children: [h, w, T] })),
      (t[26] = h),
      (t[27] = w),
      (t[28] = T),
      (t[29] = E))
    : (E = t[29]);
  let D;
  t[30] === c
    ? (D = t[31])
    : ((D = (0, K.jsx)(`p`, { className: H.title, children: c })),
      (t[30] = c),
      (t[31] = D));
  let O;
  t[32] !== ee || t[33] !== u || t[34] !== l
    ? ((O = (0, K.jsx)(W.AddressElement, {
        options: ee,
        onReady: l,
        onChange: u,
      })),
      (t[32] = ee),
      (t[33] = u),
      (t[34] = l),
      (t[35] = O))
    : (O = t[35]);
  let k;
  t[36] !== D || t[37] !== O
    ? ((k = (0, K.jsxs)(`div`, { className: H.field, children: [D, O] })),
      (t[36] = D),
      (t[37] = O),
      (t[38] = k))
    : (k = t[38]);
  let A;
  t[39] === d
    ? (A = t[40])
    : ((A = d
        ? (0, K.jsx)(`p`, { role: `alert`, className: H.error, children: d })
        : null),
      (t[39] = d),
      (t[40] = A));
  let j;
  t[41] === f
    ? (j = t[42])
    : ((j = (0, K.jsx)(`div`, { className: H.action, children: f })),
      (t[41] = f),
      (t[42] = j));
  let M;
  return (
    t[43] !== E || t[44] !== k || t[45] !== A || t[46] !== j
      ? ((M = (0, K.jsxs)(`div`, {
          className: H.form,
          children: [E, k, A, j],
        })),
        (t[43] = E),
        (t[44] = k),
        (t[45] = A),
        (t[46] = j),
        (t[47] = M))
      : (M = t[47]),
    M
  );
}
var U, W, G, K;
function q() {
  return (q = e(() => {
    ((U = w()), (W = A()), (G = h()), se(), (K = y()));
  }))();
}
function le(e) {
  let t = (0, de.c)(27),
    { accountId: n, methodId: r, onCloseAutoFocus: i, onClose: a } = e,
    o;
  t[0] === n ? (o = t[1]) : ((o = F(n)), (t[0] = n), (t[1] = o));
  let { data: s, isPending: c, isError: l, refetch: u } = _(o),
    d;
  t[2] !== n || t[3] !== r
    ? ((d = {
        queryKey: [`consumer-billing`, n, `payment-method`, r],
        queryFn: (e) => {
          let { signal: t } = e;
          return p.safeGet(`/payments/payment_method/{payment_method_id}`, {
            parameters: {
              path: { payment_method_id: r },
              query: { account_id: n },
            },
            signal: t,
          });
        },
        staleTime: 0,
        retry: !1,
      }),
      (t[2] = n),
      (t[3] = r),
      (t[4] = d))
    : (d = t[4]);
  let { data: m, isPending: h, isError: g, refetch: y } = _(d),
    b = D(),
    [x, S] = (0, X.useState)(!1),
    C;
  t[5] === i
    ? (C = t[6])
    : ((C = {
        "aria-describedby": void 0,
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), i());
        },
      }),
      (t[5] = i),
      (t[6] = C));
  let w = !x,
    T;
  t[7] !== a || t[8] !== x
    ? ((T = (e) => {
        !e && !x && a();
      }),
      (t[7] = a),
      (t[8] = x),
      (t[9] = T))
    : (T = t[9]);
  let E;
  t[10] !== n ||
  t[11] !== s ||
  t[12] !== l ||
  t[13] !== c ||
  t[14] !== m ||
  t[15] !== b ||
  t[16] !== g ||
  t[17] !== h ||
  t[18] !== a ||
  t[19] !== y ||
  t[20] !== u
    ? ((E =
        s != null && m != null && !g && !l
          ? (0, Z.jsx)(Y.Elements, {
              stripe: s.stripe,
              options: { appearance: j(b === !0, I(b).variables) },
              children: (0, Z.jsx)(J, {
                accountId: n,
                method: m.payment_method,
                onSubmittingChange: S,
                onClose: a,
              }),
            })
          : (0, Z.jsx)(ee, {
              variant: `chatgpt`,
              children: (0, Z.jsx)(re, {
                title: (0, Z.jsx)(v, {
                  children: (0, Z.jsx)(ne, { children: (0, Z.jsx)(ue, {}) }),
                }),
                children: (0, Z.jsx)(N, {
                  kind: `payment`,
                  loading: h || c,
                  onRetry: () => {
                    Promise.all([y(), u()]);
                  },
                }),
              }),
            })),
      (t[10] = n),
      (t[11] = s),
      (t[12] = l),
      (t[13] = c),
      (t[14] = m),
      (t[15] = b),
      (t[16] = g),
      (t[17] = h),
      (t[18] = a),
      (t[19] = y),
      (t[20] = u),
      (t[21] = E))
    : (E = t[21]);
  let O;
  return (
    t[22] !== C || t[23] !== w || t[24] !== T || t[25] !== E
      ? ((O = (0, Z.jsx)(f, {
          open: !0,
          variant: `form`,
          widthHint: 540,
          contentOverflow: `visible`,
          contentPosition: `scrollable`,
          contentProps: C,
          showDialogClose: w,
          onOpenChange: T,
          children: E,
        })),
        (t[22] = C),
        (t[23] = w),
        (t[24] = T),
        (t[25] = E),
        (t[26] = O))
      : (O = t[26]),
    O
  );
}
function ue() {
  let e = (0, de.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(i, {
          id: `settings.consumerBilling.editPaymentMethod`,
          defaultMessage: `Edit payment method`,
          description: `Title for editing a saved card's expiration date and billing address`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function J(e) {
  let n = (0, de.c)(102),
    { accountId: a, method: o, onSubmittingChange: u, onClose: d } = e,
    f = S(t),
    m = c(),
    h;
  n[0] === o.card
    ? (h = n[1])
    : ((h = o.card == null ? `` : String(o.card.exp_month).padStart(2, `0`)),
      (n[0] = o.card),
      (n[1] = h));
  let [g, _] = (0, X.useState)(h),
    [y, b] = (0, X.useState)(String(o.card?.exp_year ?? ``)),
    [x, w] = (0, X.useState)(null),
    [T, E] = (0, X.useState)(!0),
    [D, O] = (0, X.useState)(!1),
    A,
    j,
    M;
  if (n[2] !== g || n[3] !== y) {
    let e = new Date(),
      t;
    (n[7] === g
      ? (t = n[8])
      : ((t = /^\d{1,2}$/.test(g) && Number(g) >= 1 && Number(g) <= 12),
        (n[7] = g),
        (n[8] = t)),
      (j = t));
    let r;
    (n[9] === y
      ? (r = n[10])
      : ((r = /^\d{4}$/.test(y) && Number(y) >= 2e3), (n[9] = y), (n[10] = r)),
      (M = r),
      (A =
        j &&
        M &&
        (Number(y) > e.getFullYear() ||
          (Number(y) === e.getFullYear() && Number(g) >= e.getMonth() + 1))),
      (n[2] = g),
      (n[3] = y),
      (n[4] = A),
      (n[5] = j),
      (n[6] = M));
  } else ((A = n[4]), (j = n[5]), (M = n[6]));
  let N = A,
    P;
  n[11] !== a ||
  n[12] !== x ||
  n[13] !== D ||
  n[14] !== T ||
  n[15] !== o.billing_details ||
  n[16] !== o.id ||
  n[17] !== g ||
  n[18] !== u ||
  n[19] !== N ||
  n[20] !== y
    ? ((P = async () => {
        if (!D || !T || !N) throw Error(`Incomplete card details`);
        (u(!0),
          await p.safePatch(`/payments/payment_method/{payment_method_id}`, {
            parameters: { path: { payment_method_id: o.id } },
            requestBody: {
              account_id: a,
              card: { exp_month: Number(g), exp_year: Number(y) },
              billing_details:
                x == null
                  ? void 0
                  : { ...o.billing_details, name: x.name, address: x.address },
            },
          }));
      }),
      (n[11] = a),
      (n[12] = x),
      (n[13] = D),
      (n[14] = T),
      (n[15] = o.billing_details),
      (n[16] = o.id),
      (n[17] = g),
      (n[18] = u),
      (n[19] = N),
      (n[20] = y),
      (n[21] = P))
    : (P = n[21]);
  let F;
  n[22] !== a || n[23] !== d || n[24] !== f
    ? ((F = async () => {
        (await k(f, a), d());
      }),
      (n[22] = a),
      (n[23] = d),
      (n[24] = f),
      (n[25] = F))
    : (F = n[25]);
  let I;
  n[26] === u ? (I = n[27]) : ((I = () => u(!1)), (n[26] = u), (n[27] = I));
  let te;
  n[28] !== P || n[29] !== F || n[30] !== I
    ? ((te = { mutationFn: P, onSuccess: F, onSettled: I }),
      (n[28] = P),
      (n[29] = F),
      (n[30] = I),
      (n[31] = te))
    : (te = n[31]);
  let { mutate: ie, isPending: L, isError: R, error: z, reset: B } = s(te),
    V;
  n[32] !== D || n[33] !== T || n[34] !== L || n[35] !== ie || n[36] !== N
    ? ((V = (e) => {
        (e.preventDefault(), D && T && N && !L && ie());
      }),
      (n[32] = D),
      (n[33] = T),
      (n[34] = L),
      (n[35] = ie),
      (n[36] = N),
      (n[37] = V))
    : (V = n[37]);
  let ae;
  n[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, Z.jsx)(v, {
        children: (0, Z.jsx)(ne, { children: (0, Z.jsx)(ue, {}) }),
      })),
      (n[38] = ae))
    : (ae = n[38]);
  let oe, H;
  n[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, Z.jsx)(i, {
        id: `settings.consumerBilling.expirationDate`,
        defaultMessage: `Expiration date`,
        description: `Heading for the month and year fields in the saved payment-method editor`,
      })),
      (oe = (0, Z.jsx)(i, {
        id: `settings.consumerBilling.expirationMonth`,
        defaultMessage: `Month`,
        description: `Label for the saved card's two-digit expiration month`,
      })),
      (n[39] = oe),
      (n[40] = H))
    : ((oe = n[39]), (H = n[40]));
  let se = !j,
    U;
  n[41] === m
    ? (U = n[42])
    : ((U = m.formatMessage({
        id: `settings.consumerBilling.expirationMonthPlaceholder`,
        defaultMessage: `MM`,
        description: `Placeholder indicating the two-digit card expiration month in the payment-method editor`,
      })),
      (n[41] = m),
      (n[42] = U));
  let W;
  n[43] === g
    ? (W = n[44])
    : ((W = () => {
        g.length === 1 && _(g.padStart(2, `0`));
      }),
      (n[43] = g),
      (n[44] = W));
  let G;
  n[45] !== R || n[46] !== B
    ? ((G = (e) => {
        (_(e.target.value.replace(/\D/g, ``).slice(0, 2)), R && B());
      }),
      (n[45] = R),
      (n[46] = B),
      (n[47] = G))
    : (G = n[47]);
  let K;
  n[48] !== L ||
  n[49] !== g ||
  n[50] !== se ||
  n[51] !== U ||
  n[52] !== W ||
  n[53] !== G
    ? ((K = {
        autoFocus: !0,
        required: !0,
        "aria-invalid": se,
        disabled: L,
        placeholder: U,
        value: g,
        onBlur: W,
        onChange: G,
      }),
      (n[48] = L),
      (n[49] = g),
      (n[50] = se),
      (n[51] = U),
      (n[52] = W),
      (n[53] = G),
      (n[54] = K))
    : (K = n[54]);
  let q;
  n[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, Z.jsx)(i, {
        id: `settings.consumerBilling.expirationYear`,
        defaultMessage: `Year`,
        description: `Label for the saved card's four-digit expiration year`,
      })),
      (n[55] = q))
    : (q = n[55]);
  let le = !M,
    J;
  n[56] === m
    ? (J = n[57])
    : ((J = m.formatMessage({
        id: `settings.consumerBilling.expirationYearPlaceholder`,
        defaultMessage: `YYYY`,
        description: `Placeholder indicating the four-digit card expiration year in the payment-method editor`,
      })),
      (n[56] = m),
      (n[57] = J));
  let Y;
  n[58] !== R || n[59] !== B
    ? ((Y = (e) => {
        (b(e.target.value.replace(/\D/g, ``).slice(0, 4)), R && B());
      }),
      (n[58] = R),
      (n[59] = B),
      (n[60] = Y))
    : (Y = n[60]);
  let Q;
  n[61] !== L || n[62] !== le || n[63] !== J || n[64] !== Y || n[65] !== y
    ? ((Q = {
        required: !0,
        "aria-invalid": le,
        disabled: L,
        placeholder: J,
        value: y,
        onChange: Y,
      }),
      (n[61] = L),
      (n[62] = le),
      (n[63] = J),
      (n[64] = Y),
      (n[65] = y),
      (n[66] = Q))
    : (Q = n[66]);
  let fe;
  n[67] === N
    ? (fe = n[68])
    : ((fe = N
        ? null
        : (0, Z.jsx)(i, {
            id: `settings.consumerBilling.invalidExpirationDate`,
            defaultMessage: `Enter a valid expiration date`,
            description: `Validation under the saved card's expiration fields when the month or year is invalid or the card has expired`,
          })),
      (n[67] = N),
      (n[68] = fe));
  let pe;
  n[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, Z.jsx)(i, {
        id: `settings.consumerBilling.billingAddress`,
        defaultMessage: `Billing address`,
        description: `Label for the postal address on billing invoices`,
      })),
      (n[69] = pe))
    : (pe = n[69]);
  let me = o.billing_details?.name ?? void 0,
    he = o.billing_details?.address?.line1 ?? void 0,
    ge = o.billing_details?.address?.line2 ?? void 0,
    _e = o.billing_details?.address?.city ?? void 0,
    ve = o.billing_details?.address?.state ?? void 0,
    ye = o.billing_details?.address?.postal_code ?? void 0,
    be = o.billing_details?.address?.country ?? ``,
    $;
  n[70] !== he ||
  n[71] !== ge ||
  n[72] !== _e ||
  n[73] !== ve ||
  n[74] !== ye ||
  n[75] !== be
    ? (($ = {
        line1: he,
        line2: ge,
        city: _e,
        state: ve,
        postal_code: ye,
        country: be,
      }),
      (n[70] = he),
      (n[71] = ge),
      (n[72] = _e),
      (n[73] = ve),
      (n[74] = ye),
      (n[75] = be),
      (n[76] = $))
    : ($ = n[76]);
  let xe;
  n[77] !== me || n[78] !== $
    ? ((xe = { mode: `billing`, defaultValues: { name: me, address: $ } }),
      (n[77] = me),
      (n[78] = $),
      (n[79] = xe))
    : (xe = n[79]);
  let Se;
  n[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = () => O(!0)), (n[80] = Se))
    : (Se = n[80]);
  let Ce;
  n[81] !== R || n[82] !== B
    ? ((Ce = (e) => {
        (w(e.value), E(e.complete), R && B());
      }),
      (n[81] = R),
      (n[82] = B),
      (n[83] = Ce))
    : (Ce = n[83]);
  let we;
  n[84] !== z || n[85] !== R
    ? ((we = R
        ? (z != null && C(z)?.message) ||
          (0, Z.jsx)(i, {
            id: `settings.consumerBilling.editCardError`,
            defaultMessage: `Unable to update payment method. Please try again.`,
            description: `Error when updating a card's expiration date or billing address fails`,
          })
        : null),
      (n[84] = z),
      (n[85] = R),
      (n[86] = we))
    : (we = n[86]);
  let Te = L || !D || !T || !N,
    Ee;
  n[87] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = (0, Z.jsx)(i, {
        id: `settings.consumerBilling.save`,
        defaultMessage: `Save`,
        description: `Button saving edits to consumer billing information or a saved card`,
      })),
      (n[87] = Ee))
    : (Ee = n[87]);
  let De;
  n[88] !== L || n[89] !== Te
    ? ((De = (0, Z.jsx)(l, {
        children: (0, Z.jsx)(r, {
          type: `submit`,
          color: `primary`,
          radius: `full`,
          size: `beaconAction`,
          loading: L,
          disabled: Te,
          children: Ee,
        }),
      })),
      (n[88] = L),
      (n[89] = Te),
      (n[90] = De))
    : (De = n[90]);
  let Oe;
  n[91] !== K ||
  n[92] !== Q ||
  n[93] !== fe ||
  n[94] !== xe ||
  n[95] !== Ce ||
  n[96] !== we ||
  n[97] !== De
    ? ((Oe = (0, Z.jsx)(re, {
        title: ae,
        children: (0, Z.jsx)(ce, {
          expirationTitle: H,
          monthLabel: oe,
          monthInput: K,
          yearLabel: q,
          yearInput: Q,
          expirationError: fe,
          billingAddressTitle: pe,
          addressElementOptions: xe,
          onAddressReady: Se,
          onAddressChange: Ce,
          error: we,
          action: De,
        }),
      })),
      (n[91] = K),
      (n[92] = Q),
      (n[93] = fe),
      (n[94] = xe),
      (n[95] = Ce),
      (n[96] = we),
      (n[97] = De),
      (n[98] = Oe))
    : (Oe = n[98]);
  let ke;
  return (
    n[99] !== Oe || n[100] !== V
      ? ((ke = (0, Z.jsx)(ee, {
          as: `form`,
          variant: `chatgpt`,
          onSubmit: V,
          children: Oe,
        })),
        (n[99] = Oe),
        (n[100] = V),
        (n[101] = ke))
      : (ke = n[101]),
    ke
  );
}
var de, Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((de = w()),
      q(),
      te(),
      (Y = A()),
      d(),
      E(),
      b(),
      (X = h()),
      a(),
      o(),
      T(),
      u(),
      n(),
      x(),
      g(),
      m(),
      O(),
      M(),
      P(),
      (Z = y()));
  }))();
}
export { Q as n, le as t };
//# sourceMappingURL=edit-method-d73386fef052.js.map
