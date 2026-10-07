import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Ucn as i,
  cfn as a,
  eln as o,
  sfn as s,
} from "./app-shared-122c56612a72.js";
import {
  Cwt as c,
  GSt as l,
  Yln as u,
  eCt as d,
  lCt as f,
  nCt as p,
  qSt as m,
  qln as h,
  uCt as g,
} from "./app-initial-69cd8dbddec5.js";
function _({ intl: e, creditQuantity: t, pricingInfo: n }) {
  return Number.isFinite(t)
    ? c({
        intl: e,
        amount: t * n.amountPerCredit,
        currencyCode: n.currencyCode,
        currencyFractionDigits: n.minorUnitExponent,
      })
    : null;
}
function v({ intl: e, creditQuantity: t, pricingInfo: n }) {
  let r = S({ intl: e, amount: t * n.amountPerCredit, pricingInfo: n });
  return r == null
    ? null
    : r
        .filter((e) => e.type !== `currency`)
        .map((e) => e.value)
        .join(``)
        .trim();
}
function y({ intl: e, pricingInfo: t }) {
  return (
    S({ intl: e, amount: 0, pricingInfo: t })?.find(
      (e) => e.type === `currency`,
    )?.value ?? null
  );
}
function b({ intl: e, creditQuantity: t, pricingInfo: n }) {
  if (!Number.isFinite(t)) return null;
  let r = t * n.amountPerCredit;
  return c({
    intl: e,
    amount: r,
    currencyCode: n.currencyCode,
    currencyFractionDigits: Number.isInteger(r) ? 0 : n.minorUnitExponent,
  });
}
function x({ intl: e, creditBalance: t, rechargeTarget: n, pricingInfo: r }) {
  let i = Number.parseInt(g(n), 10);
  if (!Number.isFinite(i)) return null;
  let a = Math.max(0, Math.floor(Number(t ?? 0))),
    o = Math.max(0, i - a);
  return o === 0 ? null : _({ intl: e, creditQuantity: o, pricingInfo: r });
}
function S({ intl: e, amount: t, pricingInfo: n }) {
  return Number.isFinite(t)
    ? e.formatters
        .getNumberFormat(e.locale, {
          style: `currency`,
          currency: n.currencyCode,
          minimumFractionDigits: n.minorUnitExponent ?? void 0,
          maximumFractionDigits: n.minorUnitExponent ?? void 0,
        })
        .formatToParts(t)
    : null;
}
function C() {
  return (C = e(() => {
    f();
  }))();
}
function w(e) {
  let r = (0, F.c)(42),
    {
      intl: i,
      value: a,
      selection: o,
      pricingInfo: s,
      error: c,
      minimumQuantity: u,
      maximumQuantity: d,
      quantityStep: f,
      onChange: p,
      onSelectionChange: h,
      onInvalidCurrencyDraftChange: _,
      onBlur: y,
    } = e,
    b = d === void 0 ? l : d,
    x;
  r[0] === a ? (x = r[1]) : ((x = g(a)), (r[0] = a), (r[1] = x));
  let S = x,
    C = o === `preset`,
    w;
  r[2] !== i ||
  r[3] !== C ||
  r[4] !== p ||
  r[5] !== h ||
  r[6] !== s ||
  r[7] !== S
    ? ((w = m.map((e) =>
        (0, L.jsx)(
          A,
          {
            creditQuantity: e,
            pricingInfo: s,
            isSelected: C && String(e) === S,
            intl: i,
            onClick: () => {
              (h(`preset`), p(String(e)));
            },
          },
          e,
        ),
      )),
      (r[2] = i),
      (r[3] = C),
      (r[4] = p),
      (r[5] = h),
      (r[6] = s),
      (r[7] = S),
      (r[8] = w))
    : (w = r[8]);
  let E = !C,
    D = C ? `border border-default` : `border-2 border-text`,
    O;
  r[9] === D
    ? (O = r[10])
    : ((O = t(
        `cursor-interaction flex h-[72px] items-center justify-center rounded-xl px-4 text-base`,
        D,
      )),
      (r[9] = D),
      (r[10] = O));
  let j;
  r[11] !== C || r[12] !== p || r[13] !== h
    ? ((j = () => {
        C && (h(`custom`), p(``));
      }),
      (r[11] = C),
      (r[12] = p),
      (r[13] = h),
      (r[14] = j))
    : (j = r[14]);
  let M;
  r[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, L.jsx)(n, {
        id: `settings.usage.creditReload.amount.other`,
        defaultMessage: `Other`,
        description: `Option label for entering a custom reload amount`,
      })),
      (r[15] = M))
    : (M = r[15]);
  let N;
  r[16] !== E || r[17] !== O || r[18] !== j
    ? ((N = (0, L.jsx)(`button`, {
        type: `button`,
        "aria-pressed": E,
        className: O,
        onClick: j,
        children: M,
      })),
      (r[16] = E),
      (r[17] = O),
      (r[18] = j),
      (r[19] = N))
    : (N = r[19]);
  let P;
  r[20] !== w || r[21] !== N
    ? ((P = (0, L.jsxs)(`div`, {
        className: `grid grid-cols-4 gap-2`,
        children: [w, N],
      })),
      (r[20] = w),
      (r[21] = N),
      (r[22] = P))
    : (P = r[22]);
  let I;
  r[23] !== c ||
  r[24] !== i ||
  r[25] !== C ||
  r[26] !== u ||
  r[27] !== y ||
  r[28] !== p ||
  r[29] !== _ ||
  r[30] !== s ||
  r[31] !== a
    ? ((I = C
        ? null
        : (0, L.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [
              (0, L.jsx)(`span`, {
                className: `text-sm text-default`,
                children: (0, L.jsx)(n, {
                  id: `settings.usage.creditReload.amount.other`,
                  defaultMessage: `Other`,
                  description: `Option label for entering a custom reload amount`,
                }),
              }),
              (0, L.jsx)(T, {
                intl: i,
                value: a,
                pricingInfo: s,
                placeholder:
                  v({ intl: i, creditQuantity: u, pricingInfo: s }) ?? ``,
                hasError: c != null,
                ariaLabel: i.formatMessage({
                  id: `settings.usage.creditReload.amount.other.ariaLabel`,
                  defaultMessage: `Custom reload amount`,
                  description: `Accessible label for the custom reload amount input`,
                }),
                showCreditQuantity: !0,
                onInvalidCurrencyDraftChange: _,
                onBlur: y,
                onChange: p,
              }),
            ],
          })),
      (r[23] = c),
      (r[24] = i),
      (r[25] = C),
      (r[26] = u),
      (r[27] = y),
      (r[28] = p),
      (r[29] = _),
      (r[30] = s),
      (r[31] = a),
      (r[32] = I))
    : (I = r[32]);
  let R;
  r[33] !== c || r[34] !== b || r[35] !== u || r[36] !== f
    ? ((R =
        c == null
          ? null
          : (0, L.jsx)(k, {
              fieldError: c,
              minimumQuantity: u,
              maximumQuantity: b,
              quantityStep: f,
            })),
      (r[33] = c),
      (r[34] = b),
      (r[35] = u),
      (r[36] = f),
      (r[37] = R))
    : (R = r[37]);
  let z;
  return (
    r[38] !== P || r[39] !== I || r[40] !== R
      ? ((z = (0, L.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [P, I, R],
        })),
        (r[38] = P),
        (r[39] = I),
        (r[40] = R),
        (r[41] = z))
      : (z = r[41]),
    z
  );
}
function T(e) {
  let t = (0, F.c)(46),
    {
      id: r,
      intl: i,
      value: a,
      pricingInfo: o,
      placeholder: s,
      hasError: c,
      ariaLabel: l,
      disabled: u,
      errorDescriptionId: d,
      showCreditQuantity: f,
      showCurrencyPrefixWhenEmpty: p,
      discountPercent: m,
      onChange: _,
      onInvalidCurrencyDraftChange: x,
      onBlur: S,
    } = e,
    C = u !== void 0 && u,
    w = f !== void 0 && f,
    T = p !== void 0 && p,
    O = m === void 0 ? null : m,
    k = (0, I.useId)(),
    [A, N] = (0, I.useState)(null),
    R,
    z,
    B,
    V;
  if (
    t[0] !== A ||
    t[1] !== i ||
    t[2] !== o ||
    t[3] !== w ||
    t[4] !== T ||
    t[5] !== a
  ) {
    let e =
      w || T
        ? v({
            intl: i,
            creditQuantity: Number.parseInt(g(a), 10),
            pricingInfo: o,
          })
        : b({
            intl: i,
            creditQuantity: Number.parseInt(g(a), 10),
            pricingInfo: o,
          });
    ((B = A ?? e ?? a),
      (z =
        (w || T) && (T || B.length > 0)
          ? y({ intl: i, pricingInfo: o })
          : null),
      (R = j({ intl: i, value: B, pricingInfo: o })),
      (V = M({ intl: i, value: B, pricingInfo: o })),
      (t[0] = A),
      (t[1] = i),
      (t[2] = o),
      (t[3] = w),
      (t[4] = T),
      (t[5] = a),
      (t[6] = R),
      (t[7] = z),
      (t[8] = B),
      (t[9] = V));
  } else ((R = t[6]), (z = t[7]), (B = t[8]), (V = t[9]));
  let H = V,
    U;
  t[10] !== k || t[11] !== d || t[12] !== H || t[13] !== w
    ? ((U = [d, w && H != null ? k : void 0].filter(E).join(` `) || void 0),
      (t[10] = k),
      (t[11] = d),
      (t[12] = H),
      (t[13] = w),
      (t[14] = U))
    : (U = t[14]);
  let W;
  t[15] !== R || t[16] !== A || t[17] !== S || t[18] !== x
    ? ((W = () => {
        ((A == null || R != null) && N(null),
          x?.(A != null && A.length > 0 && R == null),
          S());
      }),
      (t[15] = R),
      (t[16] = A),
      (t[17] = S),
      (t[18] = x),
      (t[19] = W))
    : (W = t[19]);
  let G;
  t[20] !== i || t[21] !== _ || t[22] !== x || t[23] !== o
    ? ((G = (e) => {
        let t = e.currentTarget.value;
        if (!P({ intl: i, value: t, pricingInfo: o })) return;
        N(t);
        let n = j({ intl: i, value: t, pricingInfo: o });
        (x?.(t.length > 0 && n == null), _(n ?? ``));
      }),
      (t[20] = i),
      (t[21] = _),
      (t[22] = x),
      (t[23] = o),
      (t[24] = G))
    : (G = t[24]);
  let K;
  t[25] === z
    ? (K = t[26])
    : ((K =
        z == null
          ? void 0
          : (0, L.jsx)(`span`, {
              className: `pointer-events-none shrink-0 text-sm font-normal text-secondary`,
              children: z,
            })),
      (t[25] = z),
      (t[26] = K));
  let q;
  t[27] !== k || t[28] !== O || t[29] !== H || t[30] !== w
    ? ((q =
        w && H != null
          ? (0, L.jsxs)(`span`, {
              id: k,
              className: `pointer-events-none flex shrink-0 items-center gap-2 text-sm font-normal text-secondary`,
              children: [
                (0, L.jsx)(n, {
                  id: `settings.usage.creditReload.amount.credits`,
                  defaultMessage: `{creditQuantity, number} credits`,
                  description: `Credit count shown below a reload amount price`,
                  values: { creditQuantity: H },
                }),
                O == null
                  ? null
                  : (0, L.jsxs)(L.Fragment, {
                      children: [` `, (0, L.jsx)(D, { discountPercent: O })],
                    }),
              ],
            })
          : null),
      (t[27] = k),
      (t[28] = O),
      (t[29] = H),
      (t[30] = w),
      (t[31] = q))
    : (q = t[31]);
  let J;
  t[32] === q
    ? (J = t[33])
    : ((J = (0, L.jsx)(L.Fragment, { children: q })), (t[32] = q), (t[33] = J));
  let Y;
  return (
    t[34] !== l ||
    t[35] !== C ||
    t[36] !== B ||
    t[37] !== c ||
    t[38] !== r ||
    t[39] !== s ||
    t[40] !== J ||
    t[41] !== U ||
    t[42] !== W ||
    t[43] !== G ||
    t[44] !== K
      ? ((Y = (0, L.jsx)(`div`, {
          className: `relative`,
          children: (0, L.jsx)(h, {
            id: r,
            variant: `amount`,
            value: B,
            placeholder: s,
            inputMode: `decimal`,
            "aria-label": l,
            "aria-describedby": U,
            "aria-invalid": c,
            disabled: C,
            onBlur: W,
            onChange: G,
            leadingControl: K,
            trailingControl: J,
          }),
        })),
        (t[34] = l),
        (t[35] = C),
        (t[36] = B),
        (t[37] = c),
        (t[38] = r),
        (t[39] = s),
        (t[40] = J),
        (t[41] = U),
        (t[42] = W),
        (t[43] = G),
        (t[44] = K),
        (t[45] = Y))
      : (Y = t[45]),
    Y
  );
}
function E(e) {
  return e != null;
}
function D(e) {
  let t = (0, F.c)(2),
    { discountPercent: r } = e,
    i;
  return (
    t[0] === r
      ? (i = t[1])
      : ((i = (0, L.jsx)(`span`, {
          className: `inline-flex min-h-5 items-center rounded-full bg-success-solid px-2 text-xs font-medium text-success-solid tabular-nums`,
          children: (0, L.jsx)(n, {
            id: `settings.usage.creditReload.amount.discount`,
            defaultMessage: `{discountPercent, number}% off`,
            description: `Effective total discount shown for an auto-reload amount`,
            values: { discountPercent: r },
          }),
        })),
        (t[0] = r),
        (t[1] = i)),
    i
  );
}
function O(e) {
  let n = (0, F.c)(10),
    {
      ariaLabel: r,
      children: i,
      disabled: a,
      isSelected: o,
      variant: s,
      onClick: c,
    } = e,
    l = a !== void 0 && a,
    u =
      (s === void 0 ? `default` : s) === `discount`
        ? `min-h-24 gap-1 py-3 outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-60`
        : `h-[72px]`,
    d = o ? `border-2 border-text` : `border border-default`,
    f;
  n[0] !== u || n[1] !== d
    ? ((f = t(
        `cursor-interaction flex flex-col items-center justify-center rounded-xl px-3 text-center`,
        u,
        d,
      )),
      (n[0] = u),
      (n[1] = d),
      (n[2] = f))
    : (f = n[2]);
  let p;
  return (
    n[3] !== r ||
    n[4] !== i ||
    n[5] !== l ||
    n[6] !== o ||
    n[7] !== c ||
    n[8] !== f
      ? ((p = (0, L.jsx)(`button`, {
          type: `button`,
          "aria-pressed": o,
          "aria-label": r,
          disabled: l,
          className: f,
          onClick: c,
          children: i,
        })),
        (n[3] = r),
        (n[4] = i),
        (n[5] = l),
        (n[6] = o),
        (n[7] = c),
        (n[8] = f),
        (n[9] = p))
      : (p = n[9]),
    p
  );
}
function k(e) {
  let t = (0, F.c)(44),
    {
      id: r,
      fieldError: i,
      minimumQuantity: a,
      maximumQuantity: o,
      minimumCurrencyAmount: s,
      maximumCurrencyAmount: c,
      quantityStep: u,
    } = e,
    d = a === void 0 ? 125 : a,
    f = o === void 0 ? l : o,
    p = u === void 0 ? null : u;
  if (i == null) return null;
  if (i === `missing` && s != null) {
    let e;
    t[0] === s
      ? (e = t[1])
      : ((e = (0, L.jsx)(n, {
          id: `settings.usage.creditReload.error.missingMinimumCurrency`,
          defaultMessage: `Enter a minimum balance (at least {minimumAmount}).`,
          description: `Validation message when the minimum balance in the discounted auto-reload modal is empty, including the configured minimum in the customer's localized currency`,
          values: { minimumAmount: s },
        })),
        (t[0] = s),
        (t[1] = e));
    let i;
    return (
      t[2] !== r || t[3] !== e
        ? ((i = (0, L.jsx)(`p`, {
            id: r,
            className: `text-sm text-danger`,
            children: e,
          })),
          (t[2] = r),
          (t[3] = e),
          (t[4] = i))
        : (i = t[4]),
      i
    );
  }
  if (i === `below-minimum` && s != null) {
    let e;
    t[5] === s
      ? (e = t[6])
      : ((e = (0, L.jsx)(n, {
          id: `settings.usage.creditReload.error.minimumCurrency`,
          defaultMessage: `Set the minimum balance to at least {minimumAmount}.`,
          description: `Validation message when the minimum balance in the discounted auto-reload modal is below the minimum permitted amount in the customer's localized currency`,
          values: { minimumAmount: s },
        })),
        (t[5] = s),
        (t[6] = e));
    let i;
    return (
      t[7] !== r || t[8] !== e
        ? ((i = (0, L.jsx)(`p`, {
            id: r,
            className: `text-sm text-danger`,
            children: e,
          })),
          (t[7] = r),
          (t[8] = e),
          (t[9] = i))
        : (i = t[9]),
      i
    );
  }
  if (i === `above-maximum` && c != null) {
    let e;
    t[10] === c
      ? (e = t[11])
      : ((e = (0, L.jsx)(n, {
          id: `settings.usage.creditReload.error.maximumCurrency`,
          defaultMessage: `Target balance must be at most {maximumAmount}.`,
          description: `Validation message when the target balance in the discounted auto-reload modal exceeds the configured maximum permitted amount in the customer's localized currency`,
          values: { maximumAmount: c },
        })),
        (t[10] = c),
        (t[11] = e));
    let i;
    return (
      t[12] !== r || t[13] !== e
        ? ((i = (0, L.jsx)(`p`, {
            id: r,
            className: `text-sm text-danger`,
            children: e,
          })),
          (t[12] = r),
          (t[13] = e),
          (t[14] = i))
        : (i = t[14]),
      i
    );
  }
  let m;
  t[15] === i
    ? (m = t[16])
    : ((m =
        i === `missing`
          ? (0, L.jsx)(n, {
              id: `settings.usage.creditReload.error.missing`,
              defaultMessage: `Enter an amount`,
              description: `Validation message when a credit reload amount is missing`,
            })
          : null),
      (t[15] = i),
      (t[16] = m));
  let h;
  t[17] === i
    ? (h = t[18])
    : ((h =
        i === `not-whole-number`
          ? (0, L.jsx)(n, {
              id: `settings.usage.creditReload.error.wholeNumber`,
              defaultMessage: `Enter a whole number of credits`,
              description: `Validation message when a credit reload amount is not a whole number`,
            })
          : null),
      (t[17] = i),
      (t[18] = h));
  let g;
  t[19] === i
    ? (g = t[20])
    : ((g =
        i === `invalid-currency-amount`
          ? (0, L.jsx)(n, {
              id: `settings.usage.creditReload.error.invalidCurrencyAmount`,
              defaultMessage: `Enter an amount that converts to a whole number of credits`,
              description: `Validation message when a typed currency amount does not convert to a whole number of credits`,
            })
          : null),
      (t[19] = i),
      (t[20] = g));
  let _;
  t[21] !== i || t[22] !== d
    ? ((_ =
        i === `below-minimum`
          ? (0, L.jsx)(n, {
              id: `settings.usage.creditReload.error.minimum`,
              defaultMessage: `Enter at least {minimumQuantity, number} credits`,
              description: `Validation message when a credit reload amount is below the minimum`,
              values: { minimumQuantity: d },
            })
          : null),
      (t[21] = i),
      (t[22] = d),
      (t[23] = _))
    : (_ = t[23]);
  let v;
  t[24] !== i || t[25] !== f
    ? ((v =
        i === `above-maximum`
          ? (0, L.jsx)(n, {
              id: `settings.usage.creditReload.error.maximum`,
              defaultMessage: `Enter no more than {maximumQuantity, number} credits`,
              description: `Validation message when an automatic credit reload target exceeds the maximum credits allowed in one invoice`,
              values: { maximumQuantity: f },
            })
          : null),
      (t[24] = i),
      (t[25] = f),
      (t[26] = v))
    : (v = t[26]);
  let y;
  t[27] !== i || t[28] !== p
    ? ((y =
        i === `invalid-increment`
          ? (0, L.jsx)(n, {
              id: `settings.usage.creditReload.error.increment`,
              defaultMessage: `Enter credits in increments of {quantityStep, number}`,
              description: `Validation message when a one-time reload amount is outside the allowed increment`,
              values: { quantityStep: p },
            })
          : null),
      (t[27] = i),
      (t[28] = p),
      (t[29] = y))
    : (y = t[29]);
  let b;
  t[30] === i
    ? (b = t[31])
    : ((b =
        i === `monthly-limit-below-target`
          ? (0, L.jsx)(n, {
              id: `settings.usage.creditReload.error.monthlyLimit`,
              defaultMessage: `Set the monthly limit high enough to cover one reload`,
              description: `Validation message when the monthly limit cannot cover one reload`,
            })
          : null),
      (t[30] = i),
      (t[31] = b));
  let x;
  t[32] === i
    ? (x = t[33])
    : ((x =
        i === `target-balance-below-minimum`
          ? (0, L.jsx)(n, {
              id: `settings.usage.creditReload.error.targetBalance`,
              defaultMessage: `Set the target balance at least {minimumQuantity, number} credits above the minimum balance`,
              description: `Validation message when the auto reload target balance is not above the minimum balance`,
              values: { minimumQuantity: 125 },
            })
          : null),
      (t[32] = i),
      (t[33] = x));
  let S;
  return (
    t[34] !== r ||
    t[35] !== b ||
    t[36] !== x ||
    t[37] !== m ||
    t[38] !== h ||
    t[39] !== g ||
    t[40] !== _ ||
    t[41] !== v ||
    t[42] !== y
      ? ((S = (0, L.jsxs)(`p`, {
          id: r,
          className: `text-sm text-danger`,
          children: [m, h, g, _, v, y, b, x],
        })),
        (t[34] = r),
        (t[35] = b),
        (t[36] = x),
        (t[37] = m),
        (t[38] = h),
        (t[39] = g),
        (t[40] = _),
        (t[41] = v),
        (t[42] = y),
        (t[43] = S))
      : (S = t[43]),
    S
  );
}
function A(e) {
  let t = (0, F.c)(15),
    {
      creditQuantity: r,
      pricingInfo: i,
      isSelected: a,
      intl: o,
      onClick: s,
    } = e,
    c;
  t[0] !== r || t[1] !== o || t[2] !== i
    ? ((c = b({ intl: o, creditQuantity: r, pricingInfo: i })),
      (t[0] = r),
      (t[1] = o),
      (t[2] = i),
      (t[3] = c))
    : (c = t[3]);
  let l = c,
    u;
  t[4] === l
    ? (u = t[5])
    : ((u =
        l ??
        (0, L.jsx)(n, {
          id: `settings.usage.creditReload.amount.pending`,
          defaultMessage: `—`,
          description: `Placeholder shown while a reload amount price is loading`,
        })),
      (t[4] = l),
      (t[5] = u));
  let d;
  t[6] === u
    ? (d = t[7])
    : ((d = (0, L.jsx)(`span`, {
        className: `text-base font-medium text-default`,
        children: u,
      })),
      (t[6] = u),
      (t[7] = d));
  let f;
  t[8] === r
    ? (f = t[9])
    : ((f = (0, L.jsx)(`span`, {
        className: `text-xs text-secondary`,
        children: (0, L.jsx)(n, {
          id: `settings.usage.creditReload.amount.credits`,
          defaultMessage: `{creditQuantity, number} credits`,
          description: `Credit count shown below a reload amount price`,
          values: { creditQuantity: r },
        }),
      })),
      (t[8] = r),
      (t[9] = f));
  let p;
  return (
    t[10] !== a || t[11] !== s || t[12] !== d || t[13] !== f
      ? ((p = (0, L.jsxs)(O, { isSelected: a, onClick: s, children: [d, f] })),
        (t[10] = a),
        (t[11] = s),
        (t[12] = d),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function j({ intl: e, value: t, pricingInfo: n }) {
  let r = t.trim();
  if (r.length === 0) return ``;
  let {
    groupSeparator: i,
    decimalSeparator: a,
    digitMap: o,
  } = N({ intl: e, pricingInfo: n });
  return d({
    value: Array.from(r, (e) => o.get(e) ?? e).join(``),
    pricingInfo: n,
    groupSeparator: i,
    decimalSeparator: a,
  });
}
function M({ intl: e, value: t, pricingInfo: n }) {
  let r = t.trim();
  if (r.length === 0) return null;
  let {
    groupSeparator: i,
    decimalSeparator: a,
    digitMap: o,
  } = N({ intl: e, pricingInfo: n });
  return p({
    value: Array.from(r, (e) => o.get(e) ?? e).join(``),
    pricingInfo: n,
    groupSeparator: i,
    decimalSeparator: a,
  });
}
function N({ intl: e, pricingInfo: t }) {
  let n = e.formatters
    .getNumberFormat(e.locale, {
      style: `currency`,
      currency: t.currencyCode,
      minimumFractionDigits: t.minorUnitExponent ?? void 0,
      maximumFractionDigits: t.minorUnitExponent ?? void 0,
    })
    .formatToParts(12345.6);
  return {
    groupSeparator: n.find((e) => e.type === `group`)?.value ?? `,`,
    decimalSeparator: n.find((e) => e.type === `decimal`)?.value ?? `.`,
    digitMap: new Map(
      Array.from({ length: 10 }, (t, n) => [
        e.formatNumber(n, { useGrouping: !1 }),
        String(n),
      ]),
    ),
  };
}
function P({ intl: e, value: t, pricingInfo: n }) {
  let {
      groupSeparator: r,
      decimalSeparator: i,
      digitMap: a,
    } = N({ intl: e, pricingInfo: n }),
    o = y({ intl: e, pricingInfo: n }),
    s = 0;
  for (let e of t)
    if (
      !(
        /^\d$/.test(e) ||
        a.has(e) ||
        e === r ||
        e.trim().length === 0 ||
        (o != null && o.includes(e))
      ) &&
      !(e === i && ((s += 1), s <= 1))
    )
      return !1;
  return !0;
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = s()), i(), (I = a()), r(), u(), C(), f(), (L = o()));
  }))();
}
export {
  w as a,
  x as c,
  k as i,
  C as l,
  O as n,
  R as o,
  T as r,
  b as s,
  D as t,
};
//# sourceMappingURL=dialog-fields-7d55714b8957.js.map
