const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./animated-icon-svg-8386a7335666.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./index.umd-4cc76b117d45.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./circle-checkbox-complete-a4bb85bed4d5.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $E as t,
  $Rt as n,
  $un as r,
  BT as i,
  Bdn as a,
  Bvt as o,
  Edn as s,
  FG as c,
  G8 as l,
  Gdn as u,
  Gvt as d,
  Hdn as f,
  I1t as p,
  IKt as m,
  Kdn as h,
  LKt as g,
  Ldn as _,
  ME as v,
  Nin as y,
  O2 as b,
  Oin as x,
  P4 as S,
  PE as C,
  PG as w,
  PKt as T,
  Pdn as E,
  Qun as D,
  RKt as O,
  Rdn as k,
  Rin as ee,
  Sdn as A,
  TE as te,
  Tdn as ne,
  US as re,
  WS as ie,
  Wdn as ae,
  Y3 as oe,
  YS as j,
  ZE as se,
  ZRt as M,
  ZS as ce,
  Zjt as le,
  _7t as ue,
  _dn as N,
  bE as de,
  cfn as P,
  dYt as fe,
  eC as F,
  eln as pe,
  f7t as me,
  jjt as he,
  k6 as ge,
  kjt as I,
  l6 as _e,
  qjt as ve,
  sfn as ye,
  tC as be,
  uYt as L,
  udn as R,
  vYt as xe,
  vdn as Se,
  vtt as z,
  wE as Ce,
  xE as B,
  zT as we,
  zdn as Te,
} from "./app-shared-122c56612a72.js";
import {
  ALt as Ee,
  Ajn as V,
  Akn as H,
  Br as De,
  Bwt as U,
  Cpt as Oe,
  Djn as ke,
  JOn as W,
  Lpt as Ae,
  Npt as G,
  Ojn as K,
  Q7 as je,
  Spt as q,
  Uln as J,
  Vjn as Me,
  Vln as Ne,
  Vwt as Pe,
  Wxn as Y,
  XFt as Fe,
  XOn as Ie,
  YFt as Le,
  Yln as Re,
  _xt as ze,
  eyn as Be,
  gxt as Ve,
  jLt as He,
  kjn as Ue,
  nyn as We,
  qln as Ge,
  t9 as Ke,
  zr as qe,
  zwt as Je,
} from "./app-initial-69cd8dbddec5.js";
import { i as Ye, n as Xe } from "./stripe-elements-appearance-56ae51c38e4d.js";
import { r as Ze, t as Qe } from "./pure-98fbcd3a7769.js";
import { o as $e, t as et } from "./amount-787342348265.js";
import { a as tt, r as nt } from "./elements-options-f94fc1a5c921.js";
var rt;
function it() {
  return (it = e(() => {
    rt = { $type: `protobuf_analytics_events.v1.ChatgptProductCheckout` };
  }))();
}
async function at(e) {
  let t;
  try {
    let n = await Promise.race([
      Ze(e, {
        betas: [
          `payment_element_change_preview_beta_1`,
          `prepare_payment_method_beta_1`,
          `elements_icon_style_beta_1`,
          `elements_address_element_sync_checkbox_beta_1`,
          `link_forest_beta_1`,
          `ece_prefer_plain_single_row_beta_1`,
          `relax_spm_address_validation_beta_1`,
          `change_event_improvements_beta_1`,
        ],
      }),
      new Promise((e, n) => {
        t = setTimeout(() => n(Error(`Payment form timed out`)), 15e3);
      }),
    ]);
    if (n == null) throw Error(`Payment form unavailable`);
    return n;
  } finally {
    clearTimeout(t);
  }
}
async function ot(e, t, n, r, i) {
  if (!i) {
    let { error: e } = await t.submit();
    if (e != null) return { error: e.message ?? null };
  }
  let a = s((e) => typeof e == `function`).safeParse(
    `preparePaymentMethod` in e ? e.preparePaymentMethod : void 0,
  );
  if (!a.success) return { error: null };
  let o = k({
    error: k({ message: f().optional() }).optional(),
    paymentMethod: k({
      id: f().min(1),
      type: st,
      billing_details: k({
        name: f().nullish(),
        phone: f().nullish(),
        address: k({
          line1: f().nullish(),
          line2: f().nullish(),
          city: f().nullish(),
          state: f().nullish(),
          country: f().nullish(),
          postal_code: f().nullish(),
        }).nullish(),
      }).optional(),
    }).optional(),
  }).parse(
    await a.data.call(e, {
      elements: t,
      params: {
        allow_redisplay: `always`,
        billing_details: { name: r.name ?? ``, email: n },
      },
    }),
  );
  if (o.error != null || o.paymentMethod == null)
    return { error: o.error?.message ?? null };
  let c = o.paymentMethod,
    l = c.billing_details?.address;
  return {
    paymentMethod: {
      id: c.id,
      type: c.type,
      managed_by: `agentic_platform_psp`,
      billing_address:
        l == null
          ? r
          : {
              name: c.billing_details?.name ?? r.name,
              line_one: l.line1 ?? ``,
              line_two: l.line2,
              city: l.city ?? ``,
              state: l.state ?? ``,
              country:
                l.country != null && Pe(l.country) ? l.country : r.country,
              postal_code: l.postal_code ?? ``,
              phone_number: c.billing_details?.phone,
            },
    },
  };
}
var st;
function ct() {
  return (ct = e(() => {
    (U(),
      Qe(),
      R(),
      (st = N([
        `card`,
        `link`,
        `apple_pay`,
        `google_pay`,
        `shop_pay`,
        `us_bank_account`,
        `unknown`,
        `card_link`,
        `bank_payment_link`,
      ])));
  }))();
}
function lt(e) {
  let t = (0, ut.c)(10),
    { onComplete: n } = e,
    r = i(),
    a,
    o;
  (t[0] !== n || t[1] !== r
    ? ((a = () => {
        let e = setTimeout(n, r ? 1e3 : 5e3);
        return () => clearTimeout(e);
      }),
      (o = [n, r]),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = o))
    : ((a = t[2]), (o = t[3])),
    (0, dt.useEffect)(a, o));
  let s;
  t[4] !== n || t[5] !== r
    ? ((s = r ? (0, X.jsx)(oe, {}) : (0, X.jsx)(ft, { onComplete: n })),
      (t[4] = n),
      (t[5] = r),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsx)(`span`, {
        className: `sr-only`,
        children: (0, X.jsx)(y, {
          id: `shopping.checkout.success`,
          defaultMessage: `Checkout confirmed`,
          description: `Screen-reader announcement after the merchant confirms a successful checkout. A checkmark animation plays, then the dialog closes automatically.`,
        }),
      })),
      (t[7] = c))
    : (c = t[7]);
  let l;
  return (
    t[8] === s
      ? (l = t[9])
      : ((l = (0, X.jsxs)(`div`, {
          className: `absolute inset-0 flex items-center justify-center bg-surface text-success`,
          role: `status`,
          children: [s, c],
        })),
        (t[8] = s),
        (t[9] = l)),
    l
  );
}
var ut, dt, X, ft;
function pt() {
  return (pt = e(() => {
    ((ut = ye()),
      (dt = P()),
      x(),
      z(),
      Ce(),
      we(),
      (X = pe()),
      r(),
      (ft = te(
        async () => {
          let [{ SvgLottie: e }, { default: t }] = await Promise.all([
            D(
              () => import(`./animated-icon-svg-8386a7335666.js`),
              __vite__mapDeps([0, 1, 2, 3, 4]),
              import.meta.url,
            ),
            D(
              () => import(`./circle-checkbox-complete-a4bb85bed4d5.js`),
              __vite__mapDeps([5, 1]),
              import.meta.url,
            ),
          ]);
          return function ({ onComplete: n }) {
            return (0, X.jsx)(e, {
              className: `size-44`,
              animationData: structuredClone(t),
              autoplay: !0,
              loop: !1,
              onComplete: n,
            });
          };
        },
        { errorFallback: () => (0, X.jsx)(oe, {}) },
      )));
  }))();
}
function mt(e) {
  let t = (0, Z.c)(42),
    [n, r] = (0, Q.useState)(!1),
    [i, a] = (0, Q.useState)(!1),
    o = ee(),
    s = B() ? (e.merchantLogoUrlDark ?? e.merchantLogoUrl) : e.merchantLogoUrl,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, $.jsx)(kt, {})), (t[0] = c))
    : (c = t[0]);
  let u = c;
  if (e.loadError) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(At, {})), (t[1] = e))
      : (e = t[1]),
      (u = e));
  } else if (e.data != null) {
    let o;
    (t[2] !== n || t[3] !== i || t[4] !== e
      ? ((o = (0, $.jsx)(ht, {
          ...e,
          data: e.data,
          busy: n,
          setBusy: r,
          choosing: i,
          setChoosing: a,
        })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = e),
        (t[5] = o))
      : (o = t[5]),
      (u = o));
  }
  let d = !n && !e.complete,
    f;
  t[6] !== n || t[7] !== e
    ? ((f = (t) => {
        !t && !n && !e.complete && e.onCancel();
      }),
      (t[6] = n),
      (t[7] = e),
      (t[8] = f))
    : (f = t[8]);
  let p;
  t[9] !== n || t[10] !== i || t[11] !== o
    ? ((p = i
        ? (0, $.jsx)(v, {
            type: `button`,
            color: `ghost`,
            disabled: n,
            "aria-label": o.formatMessage({
              id: `shopping.checkout.payment.back`,
              defaultMessage: `Back to order review`,
              description: `Accessible label for the back arrow on the payment-method screen of merchant checkout. Returns to the order summary without canceling checkout.`,
            }),
            onClick: () => a(!1),
            children: (0, $.jsx)(S, {}),
          })
        : null),
      (t[9] = n),
      (t[10] = i),
      (t[11] = o),
      (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] !== i || t[14] !== s
    ? ((m =
        !i &&
        (s
          ? (0, $.jsx)(
              Ee,
              {
                className: `size-5 shrink-0 rounded-full`,
                alt: ``,
                src: s,
                fallback: (0, $.jsx)(l, {}),
              },
              s,
            )
          : (0, $.jsx)(l, {}))),
      (t[13] = i),
      (t[14] = s),
      (t[15] = m))
    : (m = t[15]);
  let h = i
      ? e.data?.payment_method_selection_screen_config.title
      : e.merchantName,
    g;
  t[16] === h
    ? (g = t[17])
    : ((g = (0, $.jsx)(F, { className: `text-base font-medium`, children: h })),
      (t[16] = h),
      (t[17] = g));
  let _;
  t[18] !== p || t[19] !== m || t[20] !== g
    ? ((_ = (0, $.jsx)(`div`, {
        className: `border-b border-default p-6`,
        children: (0, $.jsxs)(`div`, {
          className: `flex items-center gap-3 pe-8`,
          children: [p, m, g],
        }),
      })),
      (t[18] = p),
      (t[19] = m),
      (t[20] = g),
      (t[21] = _))
    : (_ = t[21]);
  let y;
  t[22] === u
    ? (y = t[23])
    : ((y = (0, $.jsx)(`div`, { className: `p-6`, children: u })),
      (t[22] = u),
      (t[23] = y));
  let b;
  t[24] !== i || t[25] !== e.data
    ? ((b =
        !i && e.data?.cart.footer_level_message
          ? (0, $.jsx)(`div`, {
              className: `border-t border-default bg-secondary-soft p-6 text-xs text-tertiary`,
              children: (0, $.jsx)(Dt, {
                textStyle: { kind: `inherit`, tone: `inherit` },
                children: e.data.cart.footer_level_message,
              }),
            })
          : null),
      (t[24] = i),
      (t[25] = e.data),
      (t[26] = b))
    : (b = t[26]);
  let x;
  t[27] !== e.complete || t[28] !== _ || t[29] !== y || t[30] !== b
    ? ((x = (0, $.jsxs)(`div`, {
        inert: e.complete,
        "aria-hidden": e.complete,
        children: [_, y, b],
      })),
      (t[27] = e.complete),
      (t[28] = _),
      (t[29] = y),
      (t[30] = b),
      (t[31] = x))
    : (x = t[31]);
  let C;
  t[32] !== e.complete || t[33] !== e.onSuccessAnimationComplete
    ? ((C = e.complete
        ? (0, $.jsx)(lt, { onComplete: e.onSuccessAnimationComplete })
        : null),
      (t[32] = e.complete),
      (t[33] = e.onSuccessAnimationComplete),
      (t[34] = C))
    : (C = t[34]);
  let w;
  t[35] !== x || t[36] !== C
    ? ((w = (0, $.jsxs)(re, {
        className: `relative`,
        size: `viewport`,
        variant: `chatgpt`,
        children: [x, C],
      })),
      (t[35] = x),
      (t[36] = C),
      (t[37] = w))
    : (w = t[37]);
  let T;
  return (
    t[38] !== d || t[39] !== w || t[40] !== f
      ? ((T = (0, $.jsx)(ce, {
          open: !0,
          size: `default`,
          variant: `chatgpt`,
          showDialogClose: d,
          shouldIgnoreClickOutside: !0,
          onOpenChange: f,
          children: w,
        })),
        (t[38] = d),
        (t[39] = w),
        (t[40] = f),
        (t[41] = T))
      : (T = t[41]),
    T
  );
}
function ht(e) {
  let n = (0, Z.c)(55),
    r = B(),
    i;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = {
        layer: `2160290604`,
        parameter: `saved_payment_methods_enabled`,
      }),
      (n[0] = i))
    : (i = n[0]);
  let a = ue(t, i),
    o;
  n[1] === e.data.id
    ? (o = n[2])
    : ((o = [`widget-checkout-stripe`, e.data.id]),
      (n[1] = e.data.id),
      (n[2] = o));
  let s;
  n[3] === e.data.publishable_key
    ? (s = n[4])
    : ((s = () => at(e.data.publishable_key)),
      (n[3] = e.data.publishable_key),
      (n[4] = s));
  let c;
  n[5] !== o || n[6] !== s
    ? ((c = {
        queryKey: o,
        queryFn: s,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (n[5] = o),
      (n[6] = s),
      (n[7] = c))
    : (c = n[7]);
  let { data: l, isError: u } = fe(c);
  if (u) {
    let e;
    return (
      n[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(At, {})), (n[8] = e))
        : (e = n[8]),
      e
    );
  }
  if (l == null) {
    let e;
    return (
      n[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(kt, {})), (n[9] = e))
        : (e = n[9]),
      e
    );
  }
  let d, f, p, m, h, g, _, v, y;
  n[10] !== e.data.cart.grand_total.value_minor ||
  n[11] !== e.data.customer_session_client_secret ||
  n[12] !== e.data.payment_surfaces_and_types ||
  n[13] !== e.data.seller_details.external_id ||
  n[14] !== e.data.seller_details.network_id ||
  n[15] !== e.merchantName ||
  n[16] !== e.session.currency
    ? ((d = e.data.payment_surfaces_and_types.filter(vt).flatMap(_t)),
      n[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = { mode: `shipping`, formBehavior: `editable` }), (n[26] = m))
        : (m = n[26]),
      (h = `payment`),
      n[27] === e.session.currency
        ? (g = n[28])
        : ((g = e.session.currency.toLowerCase()),
          (n[27] = e.session.currency),
          (n[28] = g)),
      (_ = e.data.cart.grand_total.value_minor),
      (v = e.data.customer_session_client_secret),
      (y = d.filter(gt)),
      n[29] !== e.data.seller_details.external_id ||
      n[30] !== e.data.seller_details.network_id ||
      n[31] !== e.merchantName
        ? ((f = {
            networkId: e.data.seller_details.network_id,
            externalId: e.data.seller_details.external_id,
            businessName: e.merchantName,
          }),
          (n[29] = e.data.seller_details.external_id),
          (n[30] = e.data.seller_details.network_id),
          (n[31] = e.merchantName),
          (n[32] = f))
        : (f = n[32]),
      (p = d.includes(`shop_pay`)
        ? { shop_pay: { shop_id: e.data.seller_details.external_id } }
        : void 0),
      (n[10] = e.data.cart.grand_total.value_minor),
      (n[11] = e.data.customer_session_client_secret),
      (n[12] = e.data.payment_surfaces_and_types),
      (n[13] = e.data.seller_details.external_id),
      (n[14] = e.data.seller_details.network_id),
      (n[15] = e.merchantName),
      (n[16] = e.session.currency),
      (n[17] = d),
      (n[18] = f),
      (n[19] = p),
      (n[20] = m),
      (n[21] = h),
      (n[22] = g),
      (n[23] = _),
      (n[24] = v),
      (n[25] = y))
    : ((d = n[17]),
      (f = n[18]),
      (p = n[19]),
      (m = n[20]),
      (h = n[21]),
      (g = n[22]),
      (_ = n[23]),
      (v = n[24]),
      (y = n[25]));
  let b;
  n[33] === a
    ? (b = n[34])
    : ((b = nt(void 0, void 0, a)), (n[33] = a), (n[34] = b));
  let x = !!r,
    S;
  n[35] === x
    ? (S = n[36])
    : ((S = Xe({ isDarkMode: x })), (n[35] = x), (n[36] = S));
  let C;
  n[37] !== f ||
  n[38] !== p ||
  n[39] !== b ||
  n[40] !== S ||
  n[41] !== m ||
  n[42] !== h ||
  n[43] !== g ||
  n[44] !== _ ||
  n[45] !== v ||
  n[46] !== y
    ? ((C = {
        syncAddressCheckbox: m,
        mode: h,
        currency: g,
        amount: _,
        customerSessionClientSecret: v,
        paymentMethodTypes: y,
        sellerDetails: f,
        paymentMethodOptions: p,
        savedPaymentMethod: b,
        appearance: S,
      }),
      (n[37] = f),
      (n[38] = p),
      (n[39] = b),
      (n[40] = S),
      (n[41] = m),
      (n[42] = h),
      (n[43] = g),
      (n[44] = _),
      (n[45] = v),
      (n[46] = y),
      (n[47] = C))
    : (C = n[47]);
  let w = C,
    T;
  n[48] !== d || n[49] !== e
    ? ((T = (0, $.jsx)(yt, { ...e, paymentTypes: d })),
      (n[48] = d),
      (n[49] = e),
      (n[50] = T))
    : (T = n[50]);
  let E;
  return (
    n[51] !== w || n[52] !== l || n[53] !== T
      ? ((E = (0, $.jsx)(Mt.Elements, { stripe: l, options: w, children: T })),
        (n[51] = w),
        (n[52] = l),
        (n[53] = T),
        (n[54] = E))
      : (E = n[54]),
    E
  );
}
function gt(e) {
  return [`card`, `shop_pay`, `us_bank_account`].includes(e);
}
function _t(e) {
  return e.types;
}
function vt(e) {
  return e.surface === `payment_sheet`;
}
function yt(e) {
  let t = (0, Z.c)(127),
    {
      session: n,
      data: r,
      merchantName: i,
      paymentTypes: a,
      busy: o,
      setBusy: s,
      choosing: l,
      setChoosing: u,
      assertActive: d,
      log: p,
      submit: m,
    } = e,
    h = (0, Q.useId)(),
    g = (0, Mt.useStripe)(),
    _ = (0, Mt.useElements)(),
    x = ee(),
    S = c(),
    [C, w] = (0, Q.useState)(S.email ?? ``),
    T;
  t[0] !== r.default_to_managed_payment_method_detail ||
  t[1] !== r.managed_payment_method_details?.[0] ||
  t[2] !== r.saved_payment_method_details?.[0]
    ? ((T = () =>
        r.default_to_managed_payment_method_detail
          ? (r.managed_payment_method_details?.[0] ?? null)
          : (r.saved_payment_method_details?.[0] ?? null)),
      (t[0] = r.default_to_managed_payment_method_detail),
      (t[1] = r.managed_payment_method_details?.[0]),
      (t[2] = r.saved_payment_method_details?.[0]),
      (t[3] = T))
    : (T = t[3]);
  let [E, D] = (0, Q.useState)(T),
    [O, A] = (0, Q.useState)(null),
    [te, ne] = (0, Q.useState)(null),
    [re, ae] = (0, Q.useState)(null),
    oe;
  t[4] !== r.managed_payment_method_details?.length ||
  t[5] !== r.saved_payment_method_details?.length
    ? ((oe = () =>
        !r.managed_payment_method_details?.length &&
        !r.saved_payment_method_details?.length),
      (t[4] = r.managed_payment_method_details?.length),
      (t[5] = r.saved_payment_method_details?.length),
      (t[6] = oe))
    : (oe = t[6]);
  let [j, se] = (0, Q.useState)(oe),
    [M, ce] = (0, Q.useState)(n.fulfillment_address ?? null),
    [le, ue] = (0, Q.useState)(!1),
    [N, de] = (0, Q.useState)(!1),
    [P, fe] = (0, Q.useState)(!1),
    [F, pe] = (0, Q.useState)(j),
    me = (0, Q.useRef)(!0),
    [he, I] = (0, Q.useState)(null),
    ve;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = []), (t[7] = ve))
    : (ve = t[7]);
  let [ye, be] = (0, Q.useState)(ve),
    L = (0, Q.useRef)(!1),
    R = (0, Q.useRef)(null),
    xe;
  t[8] !== O || t[9] !== E
    ? ((xe =
        E == null
          ? O
          : {
              id: E.payment_method_id,
              type: E.payment_method_type,
              managed_by: E.managed_by,
              billing_address: E.billing_address,
            }),
      (t[8] = O),
      (t[9] = E),
      (t[10] = xe))
    : (xe = t[10]);
  let z = xe,
    Ce;
  t[11] !== E || t[12] !== z
    ? ((Ce = () =>
        z == null
          ? null
          : {
              method: z,
              preview:
                E == null
                  ? null
                  : {
                      label: E.label,
                      sublabel: E.sublabel,
                      iconUrl: E.icon_url,
                      badge: E.badge,
                    },
            }),
      (t[11] = E),
      (t[12] = z),
      (t[13] = Ce))
    : (Ce = t[13]);
  let [B, we] = (0, Q.useState)(Ce),
    Te,
    Ee;
  (t[14] === F
    ? ((Te = t[15]), (Ee = t[16]))
    : ((Te = () => {
        if (!F) return;
        let e = setTimeout(() => {
          ((me.current = !1), pe(!1), fe(!0));
        }, 1e4);
        return () => clearTimeout(e);
      }),
      (Ee = [F]),
      (t[14] = F),
      (t[15] = Te),
      (t[16] = Ee)),
    (0, Q.useEffect)(Te, Ee));
  let V;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (e) => I(e || (0, $.jsx)(jt, {}))), (t[17] = V))
    : (V = t[17]);
  let H = V,
    De;
  t[18] !== d ||
  t[19] !== _ ||
  t[20] !== C ||
  t[21] !== B ||
  t[22] !== s ||
  t[23] !== g ||
  t[24] !== m
    ? ((De = (e) =>
        L.current
          ? (e?.paymentFailed(), Promise.resolve())
          : ((L.current = !0),
            s(!0),
            I(null),
            (async () => {
              try {
                d();
                let t = B?.method;
                if (e != null) {
                  let n = e.billingDetails,
                    r = n?.address;
                  if (
                    g == null ||
                    _ == null ||
                    r?.country == null ||
                    !Pe(r.country) ||
                    !(n?.email ?? C)
                  ) {
                    (e.paymentFailed(), H());
                    return;
                  }
                  let i = await ot(
                    g,
                    _,
                    n?.email ?? C,
                    {
                      name: n?.name,
                      line_one: r.line1,
                      line_two: r.line2,
                      city: r.city ?? ``,
                      state: r.state ?? ``,
                      country: r.country,
                      postal_code: r.postal_code ?? ``,
                      phone_number: n?.phone,
                    },
                    !0,
                  );
                  if ((d(), `error` in i)) {
                    (e.paymentFailed(), H(i.error));
                    return;
                  }
                  t = i.paymentMethod;
                }
                if (t == null) return;
                let n = await m(t, R.current ?? crypto.randomUUID(), e != null);
                (n.kind !== `closed` &&
                  n.kind !== `success` &&
                  e?.paymentFailed(),
                  n.kind === `retry`
                    ? I(
                        n.messages.length
                          ? n.messages.map(Tt)
                          : (0, $.jsx)(jt, {}),
                      )
                    : n.kind === `invalid-verification`
                      ? I(
                          (0, $.jsx)(y, {
                            id: `shopping.checkout.verification.invalid`,
                            defaultMessage: `The merchant returned an invalid verification link. Please try again.`,
                            description: `Error in the merchant checkout dialog after payment requires verification but the merchant's URL is not a valid HTTPS link. No link is opened; the user can retry or cancel.`,
                          }),
                        )
                      : n.kind === `verification` &&
                        I(
                          (0, $.jsx)(y, {
                            id: `shopping.checkout.verification.pending`,
                            defaultMessage: `Complete verification in the new tab, then try your payment again. <link>Open verification</link>`,
                            description: `Status in the merchant checkout dialog after a payment requires verification on the merchant's site. The link reopens that HTTPS page if the browser blocked the new tab. The user must explicitly retry payment after verification.`,
                            values: {
                              link: (e) =>
                                (0, $.jsx)(Ne, {
                                  href: n.href,
                                  initiator: `mcp_app_resource`,
                                  openTarget: `external-browser`,
                                  children: e,
                                }),
                            },
                          }),
                        ));
              } catch {
                (e?.paymentFailed(), H());
              }
            })().finally(() => {
              ((R.current = null), (L.current = !1), s(!1));
            }))),
      (t[18] = d),
      (t[19] = _),
      (t[20] = C),
      (t[21] = B),
      (t[22] = s),
      (t[23] = g),
      (t[24] = m),
      (t[25] = De))
    : (De = t[25]);
  let U = De,
    Oe;
  t[26] !== d ||
  t[27] !== M ||
  t[28] !== _ ||
  t[29] !== C ||
  t[30] !== p ||
  t[31] !== j ||
  t[32] !== te ||
  t[33] !== O ||
  t[34] !== E ||
  t[35] !== z ||
  t[36] !== s ||
  t[37] !== u ||
  t[38] !== g
    ? ((Oe = () =>
        L.current
          ? Promise.resolve()
          : !j || O != null
            ? z == null
              ? Promise.resolve()
              : (we({
                  method: z,
                  preview:
                    E == null
                      ? te
                      : {
                          label: E.label,
                          sublabel: E.sublabel,
                          iconUrl: E.icon_url,
                          badge: E.badge,
                        },
                }),
                u(!1),
                Promise.resolve())
            : g == null || _ == null || M == null || !C
              ? Promise.resolve()
              : ((L.current = !0),
                s(!0),
                I(null),
                (async () => {
                  try {
                    d();
                    let e = await ot(g, _, C, M, !1);
                    if ((d(), `error` in e)) {
                      H(e.error);
                      return;
                    }
                    (A(e.paymentMethod),
                      we({ method: e.paymentMethod, preview: te }),
                      D(null),
                      u(!1),
                      p(
                        z == null
                          ? `payment_method_added`
                          : `payment_method_updated`,
                        {
                          paymentMethod: e.paymentMethod.type,
                          creditCardType: te?.label,
                          prefill: !1,
                        },
                      ));
                  } catch {
                    H();
                  }
                })().finally(() => {
                  ((L.current = !1), s(!1));
                }))),
      (t[26] = d),
      (t[27] = M),
      (t[28] = _),
      (t[29] = C),
      (t[30] = p),
      (t[31] = j),
      (t[32] = te),
      (t[33] = O),
      (t[34] = E),
      (t[35] = z),
      (t[36] = s),
      (t[37] = u),
      (t[38] = g),
      (t[39] = Oe))
    : (Oe = t[39]);
  let ke = Oe,
    W = null;
  if (B?.preview != null) {
    let e;
    t[40] === B.preview.iconUrl
      ? (e = t[41])
      : ((e = (0, $.jsx)(Et, { src: B.preview.iconUrl })),
        (t[40] = B.preview.iconUrl),
        (t[41] = e));
    let n;
    t[42] === B.preview.label
      ? (n = t[43])
      : ((n = (0, $.jsx)(`div`, { children: B.preview.label })),
        (t[42] = B.preview.label),
        (t[43] = n));
    let r;
    t[44] === B.preview.sublabel
      ? (r = t[45])
      : ((r = (0, $.jsx)(`div`, {
          className: `text-secondary`,
          children: B.preview.sublabel,
        })),
        (t[44] = B.preview.sublabel),
        (t[45] = r));
    let i;
    t[46] !== n || t[47] !== r
      ? ((i = (0, $.jsxs)(`div`, { children: [n, r] })),
        (t[46] = n),
        (t[47] = r),
        (t[48] = i))
      : (i = t[48]);
    let a;
    (t[49] !== e || t[50] !== i
      ? ((a = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-3`,
          children: [e, i],
        })),
        (t[49] = e),
        (t[50] = i),
        (t[51] = a))
      : (a = t[51]),
      (W = a));
  } else if (B != null) {
    let e;
    (t[52] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(y, {
          id: `shopping.checkout.payment.ready`,
          defaultMessage: `Payment method ready`,
          description: `Summary shown in the merchant checkout review screen after a new payment method was prepared securely. No payment has been submitted yet.`,
        })),
        (t[52] = e))
      : (e = t[52]),
      (W = e));
  }
  let Ae;
  t[53] === i
    ? (Ae = t[54])
    : ((Ae = (0, $.jsx)(y, {
        id: `shopping.checkout.pay`,
        defaultMessage: `Pay {merchant}`,
        description: `Final purchase button in the app widget's merchant checkout review screen. Clicking submits payment. {merchant} is the host-verified merchant name.`,
        values: { merchant: i },
      })),
      (t[53] = i),
      (t[54] = Ae));
  let G = Ae;
  if (B == null) {
    let e;
    (t[55] === r.payment_sheet_button_cta
      ? (e = t[56])
      : ((e =
          r.payment_sheet_button_cta ||
          (0, $.jsx)(y, {
            id: `shopping.checkout.payment.choose`,
            defaultMessage: `Pay another way`,
            description: `Button on the merchant checkout overview when no payment method is selected. Opens payment method selection without submitting payment.`,
          })),
        (t[55] = r.payment_sheet_button_cta),
        (t[56] = e)),
      (G = e));
  }
  let K;
  if (
    t[57] !== le ||
    t[58] !== l ||
    t[59] !== C ||
    t[60] !== P ||
    t[61] !== j ||
    t[62] !== N ||
    t[63] !== F ||
    t[64] !== O ||
    t[65] !== E
  ) {
    if (((K = F), l)) {
      let e;
      (t[68] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(y, {
            id: `shopping.checkout.review`,
            defaultMessage: `Continue`,
            description: `Primary button on the payment-method screen of merchant checkout. Prepares the chosen payment method and opens order review; it does not yet pay.`,
          })),
          (t[68] = e))
        : (e = t[68]),
        (G = e),
        (K = F || (j ? P || !N || (O == null && (!le || !C)) : E == null)));
    }
    ((t[57] = le),
      (t[58] = l),
      (t[59] = C),
      (t[60] = P),
      (t[61] = j),
      (t[62] = N),
      (t[63] = F),
      (t[64] = O),
      (t[65] = E),
      (t[66] = K),
      (t[67] = G));
  } else ((K = t[66]), (G = t[67]));
  if (o) {
    let e;
    (t[69] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(y, {
          id: `shopping.checkout.processing`,
          defaultMessage: `Processing…`,
          description: `Disabled primary button label while the merchant checkout is preparing or submitting the user's chosen payment method. Ask the user to wait.`,
        })),
        (t[69] = e))
      : (e = t[69]),
      (G = e));
  }
  let q;
  t[70] !== o ||
  t[71] !== l ||
  t[72] !== U ||
  t[73] !== K ||
  t[74] !== ke ||
  t[75] !== B ||
  t[76] !== u
    ? ((q = (e) => {
        (e.preventDefault(), !o && !K && (l ? ke() : B == null ? u(!0) : U()));
      }),
      (t[70] = o),
      (t[71] = l),
      (t[72] = U),
      (t[73] = K),
      (t[74] = ke),
      (t[75] = B),
      (t[76] = u),
      (t[77] = q))
    : (q = t[77]);
  let J;
  t[78] !== d ||
  t[79] !== o ||
  t[80] !== l ||
  t[81] !== r.allowed_countries ||
  t[82] !== r.managed_payment_method_details ||
  t[83] !== r.payment_method_selection_screen_config ||
  t[84] !== r.saved_payment_method_details ||
  t[85] !== re ||
  t[86] !== x ||
  t[87] !== p ||
  t[88] !== i ||
  t[89] !== j ||
  t[90] !== U ||
  t[91] !== F ||
  t[92] !== W ||
  t[93] !== h ||
  t[94] !== a ||
  t[95] !== ye ||
  t[96] !== B ||
  t[97] !== E?.payment_method_id ||
  t[98] !== n.currency ||
  t[99] !== n.totals ||
  t[100] !== u
    ? ((J = l
        ? (0, $.jsxs)($.Fragment, {
            children: [
              [
                {
                  title:
                    r.payment_method_selection_screen_config
                      .managed_payment_methods_label,
                  methods: r.managed_payment_method_details,
                  group: `merchant`,
                },
                {
                  title:
                    r.payment_method_selection_screen_config
                      .saved_payment_methods_label,
                  methods: r.saved_payment_method_details,
                  group: `saved`,
                },
              ].map((e) => {
                let { title: t, methods: n, group: r } = e,
                  i = n?.filter((e) => !ye.includes(e.payment_method_id));
                if (!i?.length) return null;
                let a =
                  i.find((e) => e.payment_method_id === E?.payment_method_id) ??
                  i[0];
                return (0, $.jsxs)(
                  `fieldset`,
                  {
                    className: `flex flex-col gap-2`,
                    disabled: o,
                    children: [
                      (0, $.jsx)(`legend`, {
                        className: `mb-2 text-sm font-medium`,
                        children: t,
                      }),
                      (re === r ? i : [a]).map((e) =>
                        (0, $.jsx)(
                          je,
                          {
                            surface: `raised`,
                            density: `compact`,
                            isDisabled: o,
                            isSelected:
                              !j &&
                              E?.payment_method_id === e.payment_method_id,
                            hasInteractiveContent: !0,
                            ariaLabel: `${e.label} ${e.sublabel ?? ``}`,
                            icon: (0, $.jsx)(Et, { src: e.icon_url }),
                            title: e.label,
                            secondLine: e.sublabel,
                            rightText:
                              re !== r && i.length > 1
                                ? (0, $.jsx)(v, {
                                    className: `pointer-events-auto`,
                                    type: `button`,
                                    color: `ghostActive`,
                                    disabled: o,
                                    "aria-expanded": !1,
                                    onClick: () => ae(r),
                                    children: (0, $.jsx)(y, {
                                      id: `shopping.checkout.payment.seeMore`,
                                      defaultMessage: `See more`,
                                      description: `Button beside the selected saved payment card in merchant checkout. Expands the list of other saved cards in the same group.`,
                                    }),
                                  })
                                : null,
                            buttonProps: {
                              "aria-pressed":
                                !j &&
                                E?.payment_method_id === e.payment_method_id,
                              onClick: () => {
                                (D(e),
                                  A(null),
                                  se(!1),
                                  ae(null),
                                  pe(!1),
                                  fe(!1),
                                  I(null),
                                  we({
                                    method: {
                                      id: e.payment_method_id,
                                      type: e.payment_method_type,
                                      managed_by: e.managed_by,
                                      billing_address: e.billing_address,
                                    },
                                    preview: {
                                      label: e.label,
                                      sublabel: e.sublabel,
                                      iconUrl: e.icon_url,
                                      badge: e.badge,
                                    },
                                  }));
                              },
                            },
                          },
                          e.payment_method_id,
                        ),
                      ),
                    ],
                  },
                  r,
                );
              }),
              (0, $.jsxs)(`div`, {
                className: `flex flex-col gap-2`,
                children: [
                  (0, $.jsx)(`h3`, {
                    className: `text-sm font-medium`,
                    children:
                      r.payment_method_selection_screen_config
                        .new_payment_method_label,
                  }),
                  (0, $.jsx)(je, {
                    surface: `raised`,
                    density: `compact`,
                    isDisabled: o,
                    isSelected: j,
                    hasInteractiveContent: !0,
                    ariaLabel: x.formatMessage({
                      id: `shopping.checkout.payment.newCard`,
                      defaultMessage: `New card`,
                      description: `Tile in the merchant checkout payment picker that opens the secure card-entry form. Selecting this tile does not submit a payment.`,
                    }),
                    icon: (0, $.jsx)(ge, {}),
                    title: (0, $.jsx)(y, {
                      id: `shopping.checkout.payment.newCard`,
                      defaultMessage: `New card`,
                      description: `Tile in the merchant checkout payment picker that opens the secure card-entry form. Selecting this tile does not submit a payment.`,
                    }),
                    buttonProps: {
                      "aria-pressed": j,
                      onClick: () => {
                        j ||
                          (se(!0),
                          ae(null),
                          pe(!0),
                          fe(!1),
                          D(null),
                          A(null),
                          I(null));
                      },
                    },
                  }),
                ],
              }),
            ],
          })
        : (0, $.jsxs)($.Fragment, {
            children: [
              F ? (0, $.jsx)(kt, {}) : null,
              W == null
                ? null
                : (0, $.jsx)(je, {
                    isSelected: !1,
                    isDisabled: o,
                    ariaLabel: x.formatMessage({
                      id: `shopping.checkout.payment.change`,
                      defaultMessage: `Change`,
                      description: `Accessible label for the payment summary row in merchant checkout. Returns to payment method selection without submitting a payment.`,
                    }),
                    ariaDescribedBy: h,
                    title: (0, $.jsx)(`div`, { id: h, children: W }),
                    rightText: (0, $.jsxs)(`span`, {
                      className: `flex items-center gap-2`,
                      children: [
                        B?.preview?.badge
                          ? (0, $.jsx)(Le, {
                              variant: `warning`,
                              children: B.preview.badge,
                            })
                          : null,
                        (0, $.jsx)(_e, {}),
                      ],
                    }),
                    onSelect: () => {
                      (u(!0), ae(null), I(null));
                    },
                  }),
              (0, $.jsxs)(`dl`, {
                className: `flex flex-col gap-1 text-sm text-secondary`,
                children: [
                  n.totals.filter(wt).map((e, t) =>
                    (0, $.jsxs)(
                      `div`,
                      {
                        className: `flex justify-between gap-3`,
                        children: [
                          (0, $.jsx)(`dt`, {
                            className: `font-medium`,
                            children: e.display_text,
                          }),
                          (0, $.jsx)(`dd`, {
                            children: et({
                              amountMinorUnits: e.amount,
                              currency: n.currency,
                              locale: x.locale,
                            }),
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                  n.totals.filter(Ct).map((e, t) =>
                    (0, $.jsxs)(
                      `div`,
                      {
                        className: `flex items-center justify-between gap-3 pt-4 text-default`,
                        children: [
                          (0, $.jsx)(`dt`, {
                            className: `text-lg font-medium`,
                            children: e.display_text,
                          }),
                          (0, $.jsx)(`dd`, {
                            className: `text-xl font-medium`,
                            children: et({
                              amountMinorUnits: e.amount,
                              currency: n.currency,
                              locale: x.locale,
                            }),
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                ],
              }),
              a.some(St)
                ? (0, $.jsx)(Mt.ExpressCheckoutElement, {
                    options: {
                      buttonHeight: 40,
                      billingAddressRequired: !0,
                      emailRequired: !0,
                      business: { name: i },
                      phoneNumberRequired: !0,
                      allowedShippingCountries: r.allowed_countries,
                      paymentMethods: {
                        applePay: a.includes(`apple_pay`) ? `always` : `never`,
                        googlePay: a.includes(`google_pay`)
                          ? `always`
                          : `never`,
                        link: a.includes(`link`) ? `auto` : `never`,
                        shopPay: a.includes(`shop_pay`) ? `auto` : `never`,
                        amazonPay: `never`,
                        paypal: `never`,
                        klarna: `never`,
                      },
                      paymentMethodOrder: [
                        `apple_pay`,
                        `google_pay`,
                        `shop_pay`,
                        `link`,
                      ],
                      layout: { maxColumns: 1, maxRows: 4 },
                    },
                    onClick: (e) => {
                      if (o) {
                        e.reject();
                        return;
                      }
                      (d(),
                        (R.current = crypto.randomUUID()),
                        p(`express_checkout_button_clicked`, {
                          attemptId: R.current,
                          paymentMethod: e.expressPaymentType,
                        }),
                        e.resolve());
                    },
                    onConfirm: (e) => {
                      U(e);
                    },
                    onCancel: () => {
                      R.current = null;
                    },
                    onShippingAddressChange: xt,
                    onShippingRateChange: bt,
                  })
                : null,
            ],
          })),
      (t[78] = d),
      (t[79] = o),
      (t[80] = l),
      (t[81] = r.allowed_countries),
      (t[82] = r.managed_payment_method_details),
      (t[83] = r.payment_method_selection_screen_config),
      (t[84] = r.saved_payment_method_details),
      (t[85] = re),
      (t[86] = x),
      (t[87] = p),
      (t[88] = i),
      (t[89] = j),
      (t[90] = U),
      (t[91] = F),
      (t[92] = W),
      (t[93] = h),
      (t[94] = a),
      (t[95] = ye),
      (t[96] = B),
      (t[97] = E?.payment_method_id),
      (t[98] = n.currency),
      (t[99] = n.totals),
      (t[100] = u),
      (t[101] = J))
    : (J = t[101]);
  let Me;
  t[102] !== M?.country ||
  t[103] !== o ||
  t[104] !== l ||
  t[105] !== r.allowed_countries ||
  t[106] !== C ||
  t[107] !== p ||
  t[108] !== j ||
  t[109] !== O?.id ||
  t[110] !== n.fulfillment_address
    ? ((Me = j
        ? (0, $.jsxs)(`div`, {
            className: l
              ? `flex flex-col gap-4`
              : `pointer-events-none invisible absolute inset-x-0 top-0 overflow-hidden`,
            "aria-hidden": !l,
            inert: !l,
            children: [
              (0, $.jsxs)(`label`, {
                className: `flex flex-col gap-2`,
                children: [
                  (0, $.jsx)(y, {
                    id: `shopping.checkout.email.label`,
                    defaultMessage: `Email`,
                    description: `Label for the billing email field when adding a payment method in an app's merchant checkout dialog. This email is sent to the payment provider.`,
                  }),
                  (0, $.jsx)(Ge, {
                    type: `email`,
                    autoComplete: `email`,
                    value: C,
                    required: l,
                    disabled: o || !l,
                    onChange: (e) => w(e.target.value),
                  }),
                ],
              }),
              (0, $.jsx)(Mt.PaymentElement, {
                options: {
                  fields: {
                    billingDetails: { email: `never`, phone: `never` },
                  },
                  wallets: { applePay: `never`, googlePay: `never` },
                  layout: { type: `accordion`, defaultCollapsed: !1 },
                  defaultValues: { billingDetails: { email: C } },
                },
                onLoadError: () => {
                  ((me.current = !1), pe(!1), fe(!0));
                },
                onChange: (e) => {
                  let t = me.current;
                  ((me.current = !1), pe(!1), fe(!1), de(e.complete));
                  let n = k({
                      preview: k({
                        label: f(),
                        sublabel: f().optional(),
                        icon: Se(SVGElement).nullish(),
                      }),
                    }).safeParse(e).data?.preview,
                    r =
                      n == null
                        ? null
                        : {
                            label: n.label,
                            sublabel: n.sublabel,
                            iconUrl:
                              n.icon == null ? void 0 : b(n.icon.outerHTML),
                          };
                  ne(r);
                  let i = e.value.payment_method,
                    a = st.safeParse(i?.type);
                  if (i != null && a.success) {
                    let n = i.billing_details.address,
                      o = {
                        id: i.id,
                        type: a.data,
                        managed_by: `agentic_platform_psp`,
                        billing_address: {
                          name: i.billing_details.name ?? void 0,
                          line_one: n.line1 ?? void 0,
                          line_two: n.line2,
                          city: n.city ?? ``,
                          state: n.state ?? ``,
                          country:
                            n.country != null && Pe(n.country)
                              ? n.country
                              : (M?.country ?? `US`),
                          postal_code: n.postal_code ?? ``,
                          phone_number: i.billing_details.phone ?? void 0,
                        },
                      };
                    (A(o),
                      t &&
                        !l &&
                        e.complete &&
                        we((e) => e ?? { method: o, preview: r }));
                  } else A(null);
                },
                onSavedPaymentMethodRemove: (e) => {
                  let t = e.payment_method;
                  e.success &&
                    t != null &&
                    (be((e) => [...e, t.id]),
                    A((e) => (e?.id === t.id ? null : e)),
                    D((e) => (e?.payment_method_id === t.id ? null : e)),
                    we((e) => (e?.method.id === t.id ? null : e)),
                    O?.id === t.id && de(!1),
                    p(`payment_method_removed`));
                },
              }),
              (0, $.jsx)(Mt.AddressElement, {
                options: {
                  mode: `billing`,
                  allowedCountries: r.allowed_countries,
                  fields: { phone: `always` },
                  validation: { phone: { required: `always` } },
                  defaultValues:
                    n.fulfillment_address == null
                      ? void 0
                      : {
                          name: n.fulfillment_address.name,
                          address: {
                            line1: n.fulfillment_address.line_one,
                            line2: n.fulfillment_address.line_two ?? void 0,
                            city: n.fulfillment_address.city,
                            state: n.fulfillment_address.state,
                            country: n.fulfillment_address.country,
                            postal_code: n.fulfillment_address.postal_code,
                          },
                          phone: n.fulfillment_address.phone_number ?? void 0,
                        },
                },
                onChange: (e) => {
                  ue(e.complete);
                  let t = e.value;
                  Pe(t.address.country) &&
                    ce({
                      name: t.name,
                      line_one: t.address.line1,
                      line_two: t.address.line2,
                      city: t.address.city,
                      state: t.address.state,
                      country: t.address.country,
                      postal_code: t.address.postal_code,
                      phone_number: t.phone,
                    });
                },
              }),
            ],
          })
        : null),
      (t[102] = M?.country),
      (t[103] = o),
      (t[104] = l),
      (t[105] = r.allowed_countries),
      (t[106] = C),
      (t[107] = p),
      (t[108] = j),
      (t[109] = O?.id),
      (t[110] = n.fulfillment_address),
      (t[111] = Me))
    : (Me = t[111]);
  let Y;
  t[112] === P
    ? (Y = t[113])
    : ((Y = P ? (0, $.jsx)(At, {}) : null), (t[112] = P), (t[113] = Y));
  let Fe;
  t[114] === he
    ? (Fe = t[115])
    : ((Fe = he ? (0, $.jsx)(`div`, { role: `alert`, children: he }) : null),
      (t[114] = he),
      (t[115] = Fe));
  let Ie = l || B != null ? `primary` : `outlineSurface`,
    Re = o || K,
    ze;
  t[116] !== G || t[117] !== Ie || t[118] !== Re
    ? ((ze = (0, $.jsx)(ie, {
        className: `mt-2`,
        children: (0, $.jsx)(v, {
          type: `submit`,
          color: Ie,
          radius: `full`,
          size: `detailAction`,
          disabled: Re,
          children: G,
        }),
      })),
      (t[116] = G),
      (t[117] = Ie),
      (t[118] = Re),
      (t[119] = ze))
    : (ze = t[119]);
  let Be;
  return (
    t[120] !== q ||
    t[121] !== J ||
    t[122] !== Me ||
    t[123] !== Y ||
    t[124] !== Fe ||
    t[125] !== ze
      ? ((Be = (0, $.jsxs)(`form`, {
          className: `relative flex flex-col gap-4`,
          onSubmit: q,
          children: [J, Me, Y, Fe, ze],
        })),
        (t[120] = q),
        (t[121] = J),
        (t[122] = Me),
        (t[123] = Y),
        (t[124] = Fe),
        (t[125] = ze),
        (t[126] = Be))
      : (Be = t[126]),
    Be
  );
}
function bt(e) {
  return e.resolve();
}
function xt(e) {
  return e.resolve();
}
function St(e) {
  return [`apple_pay`, `google_pay`, `shop_pay`, `link`].includes(e);
}
function Ct(e) {
  return e.type === `total`;
}
function wt(e) {
  return e.type !== `total`;
}
function Tt(e, t) {
  return (0, $.jsx)(
    `div`,
    {
      children:
        e.content_type === `markdown`
          ? (0, $.jsx)(Dt, { children: e.content })
          : e.content,
    },
    t,
  );
}
function Et(e) {
  let t = (0, Z.c)(2),
    { src: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = n
          ? (0, $.jsx)(
              Ee,
              {
                className: `size-5 shrink-0`,
                alt: ``,
                src: n,
                fallback: (0, $.jsx)(ge, {}),
              },
              n,
            )
          : (0, $.jsx)(ge, {})),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Dt(e) {
  let t = (0, Z.c)(6),
    { children: n, textStyle: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r === void 0 ? { kind: `base` } : r), (t[0] = r), (t[1] = i));
  let a = i,
    o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { a: Ot }), (t[2] = o))
    : (o = t[2]);
  let s;
  return (
    t[3] !== n || t[4] !== a
      ? ((s = (0, $.jsx)(qe, {
          allowBasicHtml: !1,
          components: o,
          externalResourcePolicy: `restricted`,
          textStyle: a,
          children: n,
        })),
        (t[3] = n),
        (t[4] = a),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function Ot(e) {
  let t = (0, Z.c)(3),
    { href: n, children: r } = e,
    i;
  if (t[0] !== r || t[1] !== n) {
    let e = n == null ? null : W(n);
    ((i =
      e != null && /^https?:\/\//i.test(e)
        ? (0, $.jsx)(Ne, {
            className: `cursor-interaction text-info underline underline-offset-2`,
            href: e,
            initiator: `mcp_app_resource`,
            openTarget: `external-browser`,
            underline: `always`,
            children: r,
          })
        : (0, $.jsx)(`span`, { children: r })),
      (t[0] = r),
      (t[1] = n),
      (t[2] = i));
  } else i = t[2];
  return i;
}
function kt() {
  let e = (0, Z.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`div`, {
          role: `status`,
          children: (0, $.jsx)(y, {
            id: `shopping.checkout.loading`,
            defaultMessage: `Loading checkout…`,
            description: `Status in the merchant checkout dialog while the host loads the merchant cart and secure payment form. No payment has been submitted.`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function At() {
  let e = (0, Z.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`div`, {
          role: `alert`,
          children: (0, $.jsx)(y, {
            id: `shopping.checkout.loadError`,
            defaultMessage: `Couldn’t load checkout. Close this dialog and try again.`,
            description: `Error in an app widget's merchant checkout dialog when the cart or secure payment form fails to load. The user can close the dialog and reopen checkout from the app.`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function jt() {
  let e = (0, Z.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(y, {
          id: `shopping.checkout.paymentError`,
          defaultMessage: `Payment couldn’t be completed. Check your payment details and try again.`,
          description: `Recoverable error in the merchant checkout dialog when payment preparation or merchant submission fails without a specific displayable error. The user can change payment details or retry.`,
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var Z, Mt, Q, $;
function Nt() {
  return (Nt = e(() => {
    ((Z = ye()),
      $e(),
      U(),
      tt(),
      (Mt = Ye()),
      L(),
      me(),
      (Q = P()),
      x(),
      R(),
      w(),
      Fe(),
      C(),
      be(),
      j(),
      J(),
      z(),
      He(),
      Ke(),
      Re(),
      Ie(),
      De(),
      se(),
      de(),
      ct(),
      pt(),
      ($ = pe()));
  }))();
}
function Pt(e) {
  return {
    id: e.id,
    buyer: { email: `` },
    status: `canceled`,
    currency: e.currency,
    line_items: e.line_items,
    totals: e.totals,
    fulfillment_options: e.fulfillment_options,
    fulfillment_address: e.fulfillment_address ?? null,
    fulfillment_option_id: e.fulfillment_option_id,
    messages: e.messages,
    links: e.links,
    order: null,
    continue_url: null,
  };
}
function Ft(e) {
  let t = A(E({ should_display: ne().optional() })).safeParse(e),
    n = t.success
      ? t.data.find((e) => e.should_display === !1 && `original_error` in e)
      : void 0;
  return n == null ? null : (n.original_error ?? n);
}
function It(e) {
  let t = e == null ? null : URL.parse(e);
  return t?.protocol === `https:` && t.hostname && !t.username && !t.password
    ? t.href
    : null;
}
var Lt, Rt, zt, Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    (U(),
      R(),
      (Lt = k({
        name: f().optional(),
        line_one: f().optional(),
        line_two: f().nullish(),
        city: f(),
        state: f(),
        country: N(Je),
        postal_code: f(),
        phone_number: f().nullish(),
      })),
      (Rt = f()
        .toLowerCase()
        .pipe(N([`card`, `link`, `apple_pay`, `google_pay`]))),
      (zt = f()
        .toLowerCase()
        .pipe(
          N([
            `amex`,
            `cartes_bancaires`,
            `diners`,
            `discover`,
            `eftpos_au`,
            `jcb`,
            `link`,
            `mastercard`,
            `unionpay`,
            `visa`,
            `unknown`,
          ]).catch(`unknown`),
        )),
      (Bt = Te(
        (e) => {
          if (typeof e != `string`) return e;
          try {
            return JSON.parse(e);
          } catch {
            return [e];
          }
        },
        A(
          ae([
            Rt.transform((e) => ({ type: e })),
            k({ type: Rt, allowed_card_brands: A(zt).optional() }),
          ]),
        ).default([]),
      )),
      (Vt = k({
        id: f().min(1),
        status: N([
          `not_ready_for_payment`,
          `ready_for_payment`,
          `completed`,
          `canceled`,
          `requires_escalation`,
        ]),
        currency: f()
          .toUpperCase()
          .pipe(
            N(
              `USD.AUD.CAD.GBP.EUR.CLP.JPY.INR.IDR.PKR.THB.MYR.TWD.VND.PHP.NGN.ZAR.KZT.TZS.EGP.BRL.SEK.CZK.PLN.DKK.NOK.KRW.COP.MXN.PEN.HUF.QAR.RON.ILS.AED.SGD.NZD.CHF.SAR.DZD.LBP.MAD.YER`.split(
                `.`,
              ),
            ),
          ),
        payment_mode: N([`test`, `live`]).default(`live`),
        payment_provider: k({
          provider: N([
            `stripe`,
            `paypal`,
            `adyen`,
            `braintree`,
            `fiserv`,
            `worldpay`,
            `jpmorgan`,
            `checkout`,
            `merchant`,
          ]),
          merchant_id: f().nullish(),
          supported_payment_methods: Bt,
          managed_payment_methods: A(
            k({
              id: f(),
              type: Rt,
              display_name: f(),
              display_last4: f(),
              display_brand: zt,
            }),
          ).default([]),
        }),
        line_items: A(
          k({
            id: f(),
            item: k({ id: f(), quantity: _().int().positive() }),
            name: f().default(``),
            description: f().default(``),
            images: A(f()).default([]),
            base_amount: _().int(),
            discount: _().int().default(0),
            subtotal: _().int(),
            tax: _().int(),
            total: _().int(),
          }),
        ).default([]),
        totals: A(
          k({
            type: N([
              `items_base_amount`,
              `items_discount`,
              `subtotal`,
              `discount`,
              `fulfillment`,
              `tax`,
              `fee`,
              `tip`,
              `total`,
            ]),
            display_text: f(),
            amount: _().int(),
          }),
        ).default([]),
        fulfillment_address: Lt.nullish(),
        fulfillment_option_id: f().nullish(),
        fulfillment_options: A(
          k({
            type: N([`shipping`, `digital`]),
            id: f(),
            title: f(),
            subtitle: f().nullish(),
            carrier: f().nullish(),
            earliest_delivery_time: f().nullish(),
            latest_delivery_time: f().nullish(),
            subtotal: _().int(),
            tax: _().int(),
            total: _().int(),
          }),
        ).default([]),
        messages: A(
          k({
            type: N([`info`, `error`]),
            content_type: N([`plain`, `markdown`]),
            content: f(),
            path: f().nullish(),
            code: N([
              `missing`,
              `invalid`,
              `out_of_stock`,
              `payment_declined`,
              `requires_sign_in`,
              `requires_3ds`,
              `price_change`,
            ]).nullish(),
          }),
        ).default([]),
        links: A(
          k({
            type: N([
              `terms_of_use`,
              `terms_of_service`,
              `privacy_policy`,
              `seller_shop_policies`,
              `product_link`,
              `support_url`,
              `return_policy`,
              `collection_notice`,
            ]).transform((e) =>
              e === `terms_of_service` ? `terms_of_use` : e,
            ),
            url: h({ protocol: /^https?$/ }),
          }),
        ).default([]),
        metadata: a(f(), u())
          .transform((e) =>
            Object.fromEntries(
              Object.entries(e).filter((e) => typeof e[1] == `string`),
            ),
          )
          .optional(),
      }).refine(
        (e) =>
          !e.fulfillment_option_id ||
          e.fulfillment_options.some((t) => t.id === e.fulfillment_option_id),
        {
          message: `Unknown fulfillment option`,
          path: [`fulfillment_option_id`],
        },
      )));
  }))();
}
function Ut(e, t, r, i, a) {
  (i.throwIfAborted(), a());
  let s = Vt.parse(r);
  if (g(e, mt)) throw Error(`A checkout is already open`);
  let c =
      t.resourceIdentity.identity.kind === `connector`
        ? t.resourceIdentity.identity.connectorId
        : void 0,
    l = t.widget.name,
    d = t.widget.logo_url,
    f = t.widget.logo_url_dark,
    m = (r, i = {}) => {
      n(e, rt, {
        conversationId: e.get(H, t.request.chatGptThreadId) ?? void 0,
        messageId: t.request.sourceMessageId,
        connectorId: c,
        checkoutId: s.id,
        merchantPlatform: `ecosystem`,
        merchantName: l,
        merchantUrl: t.widget.domain ?? void 0,
        action: r,
        ...i,
      });
    };
  return (
    n(e, K, {
      actionType:
        Ue.CHATGPT_ECOSYSTEM_WIDGET_ACTION_TYPE_CHECKOUT_SESSION_INITIATED,
      attributionId: t.attributionId ?? c ?? t.request.appUri,
      conversationId: e.get(H, t.request.chatGptThreadId) ?? void 0,
      messageId: t.request.sourceMessageId,
      host: `chatgpt`,
    }),
    new Promise((r, h) => {
      let _ = !1,
        v = !1,
        y = null,
        b,
        x = new AbortController(),
        S = (t, n) => {
          _ ||
            ((_ = !0),
            i.removeEventListener(`abort`, C),
            b?.(),
            x.abort(),
            T(e, mt),
            t == null ? h(n) : r(t));
        },
        C = () =>
          S(y, new DOMException(`Widget checkout closed`, `AbortError`)),
        w = () => {
          v || y != null || (m(`canceled`), S(Pt(s)));
        },
        E = () => {
          try {
            (x.signal.throwIfAborted(), i.throwIfAborted(), a());
          } catch (e) {
            throw (S(y, e), e);
          }
        },
        D = (t, n = !1) => {
          (E(),
            O(e, mt, {
              session: s,
              merchantName: l,
              merchantLogoUrl: d,
              merchantLogoUrlDark: f,
              complete: y != null,
              onSuccessAnimationComplete: () => {
                y != null && S(y);
              },
              data: t,
              loadError: n,
              log: m,
              assertActive: E,
              onCancel: w,
              submit: async (e, n, r) => {
                if ((E(), v || y != null || t == null))
                  return { kind: `closed` };
                ((v = !0),
                  m(`pay_button_clicked`, {
                    paymentMethod: e.type,
                    attemptId: n,
                    isExpressCheckout: r,
                  }));
                try {
                  let r = await o.safePost(
                    `/shopping/ecosystem/checkout_v2/{checkout_session_id}/complete`,
                    {
                      parameters: { path: { checkout_session_id: t.id } },
                      requestBody: { payment_attempt_id: n, payment_method: e },
                      signal: x.signal,
                    },
                  );
                  E();
                  let i = r.mcp_server_complete_checkout_data?.response;
                  if (i?.status === `requires_escalation`) {
                    let e = It(i.continue_url);
                    return (
                      m(`payment_failed`, {
                        attemptId: n,
                        reason:
                          e == null
                            ? `requires_escalation_invalid_continue_url`
                            : `requires_escalation`,
                      }),
                      e == null
                        ? { kind: `invalid-verification` }
                        : (We({
                            href: e,
                            initiator: `mcp_app_resource`,
                            openTarget: `external-browser`,
                          }),
                          { kind: `verification`, href: e })
                    );
                  }
                  if (r.order != null || i?.order != null)
                    return (
                      m(`payment_succeeded`, { attemptId: n }),
                      (y = i ?? {
                        ...Pt(s),
                        status: `completed`,
                        order: r.order,
                      }),
                      D(t),
                      { kind: `success` }
                    );
                  m(`payment_failed`, {
                    attemptId: n,
                    reason: `openai_complete_shopping_cart_failed`,
                  });
                  let a = Ft(r.cart?.errors);
                  return a == null
                    ? {
                        kind: `retry`,
                        messages:
                          r.cart?.errors
                            .filter((e) => e.should_display === !0)
                            .flatMap((e) =>
                              e.original_error == null
                                ? []
                                : [e.original_error],
                            ) ?? [],
                      }
                    : (S(null, a), { kind: `closed` });
                } catch (e) {
                  if (!_) {
                    m(`payment_failed`, {
                      attemptId: n,
                      reason:
                        e instanceof I && e.errorKind === `network`
                          ? `payment_failed_network_error`
                          : `openai_complete_shopping_cart_failed`,
                    });
                    let t = e instanceof I ? e.diagnosticError : e,
                      r =
                        t instanceof ve
                          ? (t.json.errors ??
                            k({ errors: u() }).safeParse(t.detail).data?.errors)
                          : void 0;
                    S(
                      null,
                      Ft(r) ?? {
                        type: `error`,
                        code: `invalid`,
                        content_type: `plain`,
                        content: `Checkout failed`,
                      },
                    );
                  }
                  return { kind: `closed` };
                } finally {
                  v = !1;
                }
              },
            }));
        };
      (D(),
        i.addEventListener(`abort`, C, { once: !0 }),
        (b = e.watch((e) => {
          (!g(e, mt) || e.get(Ae, t.resourceIdentity) !== `current`) && C();
        })),
        (async () => {
          if (c != null) {
            let n = await e.queryClient
              .fetchQuery(
                Ve({
                  scope: e,
                  appIds: [c],
                  browserAccountId:
                    t.resourceIdentity.identity.accountId ?? void 0,
                  hostId: p,
                  queryClient: e.queryClient,
                  supportsAppRead: !1,
                }),
              )
              .catch(() => void 0);
            if (_) return;
            (E(),
              (l = n?.[0]?.name?.trim() || t.widget.name),
              (d = t.widget.logo_url ?? n?.[0]?.iconUrl ?? null),
              (f =
                t.widget.logo_url_dark ??
                t.widget.logo_url ??
                n?.[0]?.iconUrlDark ??
                d),
              D());
          }
          let n = await Oe(e, t.request.chatGptThreadId, x.signal);
          return (
            E(),
            o.safePost(`/shopping/ecosystem/checkout_v2`, {
              requestBody: {
                ...s,
                ecosystem_app_uri: t.request.appUri,
                connector_id: c,
                conversation_id: n,
                logo_url: d,
                merchant: { name: l },
                shared_conversation_url: window.location.pathname.startsWith(
                  `/share/`,
                )
                  ? window.location.href
                  : void 0,
              },
              signal: x.signal,
            })
          );
        })()
          .then((r) => {
            if (_ || r == null) return;
            E();
            let i = Ft(r.cart.errors),
              a = s.totals.filter((e) => e.type === `total`);
            i == null
              ? a.length !== 1 ||
                a[0]?.amount !== r.cart.grand_total.value_minor ||
                s.currency !== r.cart.currency
                ? (m(`cart_load_failed`, { reason: `cart_total_mismatch` }),
                  D(void 0, !0))
                : !r.customer_session_client_secret || !r.publishable_key
                  ? (m(`cart_load_failed`, {
                      reason: `missing_payment_session`,
                    }),
                    D(void 0, !0))
                  : (n(e, ke, {
                      conversationId:
                        e.get(H, t.request.chatGptThreadId) ?? void 0,
                      messageId: t.request.sourceMessageId,
                      attributionId: t.attributionId ?? c ?? t.request.appUri,
                      suggestionMessageId: t.suggestionMessageId,
                      distributionChannel: {
                        only_me:
                          V.CHATGPT_ECOSYSTEM_WIDGET_DISTRIBUTION_CHANNEL_ONLY_ME,
                        openai:
                          V.CHATGPT_ECOSYSTEM_WIDGET_DISTRIBUTION_CHANNEL_OPENAI,
                        external:
                          V.CHATGPT_ECOSYSTEM_WIDGET_DISTRIBUTION_CHANNEL_EXTERNAL,
                      }[
                        t.distributionChannel ??
                          (t.widget.is_verified_first_party === !0
                            ? `openai`
                            : `external`)
                      ],
                      host: `chatgpt`,
                      merchantPlatform: `ecosystem`,
                    }),
                    m(`shown`, {
                      hadSavedPaymentMethod:
                        !!r.saved_payment_method_details?.length ||
                        !!r.managed_payment_method_details?.length,
                    }),
                    D(r))
              : (m(`cart_load_failed`, { reason: `merchant_error` }),
                S(null, i));
          })
          .catch(() => {
            _ ||
              (m(`cart_load_failed`, { reason: `create_checkout_failed` }),
              D(void 0, !0));
          }));
    })
  );
}
function Wt() {
  return (Wt = e(() => {
    (Me(),
      it(),
      xe(),
      R(),
      G(),
      ze(),
      d(),
      q(),
      Y(),
      le(),
      Be(),
      m(),
      M(),
      he(),
      Nt(),
      Ht());
  }))();
}
Wt();
export { Ut as openWidgetCheckout };
//# sourceMappingURL=open-6bd0a77abf27.js.map
