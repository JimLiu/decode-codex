import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  eln as r,
  gsn as i,
  qin as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import {
  O9 as s,
  fz as c,
  k9 as l,
  pz as u,
} from "./app-initial-69cd8dbddec5.js";
var d, f;
function p() {
  return (p = e(() => {
    ((d = r()),
      (f = (e) =>
        (0, d.jsx)(`svg`, {
          width: `1em`,
          height: `1em`,
          viewBox: `0 0 24 24`,
          fill: `currentColor`,
          ...e,
          children: (0, d.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M5.83071 5.83077C6.33839 5.32309 7.16151 5.32309 7.66919 5.83077L12 10.1615L16.3307 5.83077C16.8384 5.32309 17.6615 5.32309 18.1692 5.83077C18.6769 6.33845 18.6769 7.16157 18.1692 7.66925L13.8384 12L18.1692 16.3308C18.6769 16.8385 18.6769 17.6616 18.1692 18.1693C17.6615 18.6769 16.8384 18.6769 16.3307 18.1693L12 13.8385L7.66919 18.1693C7.16151 18.6769 6.33839 18.6769 5.83071 18.1693C5.32303 17.6616 5.32303 16.8385 5.83071 16.3308L10.1615 12L5.83071 7.66925C5.32303 7.16157 5.32303 6.33845 5.83071 5.83077Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function m(e) {
  let t = (0, _.c)(30),
    {
      open: n,
      title: r,
      message: a,
      closeLabel: o,
      onClose: s,
      retry: c,
      testId: d,
      portalClassName: p,
      isDarkMode: m,
    } = e,
    h;
  t[0] === s
    ? (h = t[1])
    : ((h = (e) => {
        e || s();
      }),
      (t[0] = s),
      (t[1] = h));
  let g = m ? `dark` : `light`,
    y;
  t[2] === r
    ? (y = t[3])
    : ((y = (0, v.jsx)(u.Title, {
        className: l.offerNoticeTitle,
        children: r,
      })),
      (t[2] = r),
      (t[3] = y));
  let b;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, v.jsx)(f, { "aria-hidden": !0 })), (t[4] = b))
    : (b = t[4]);
  let x;
  t[5] === o
    ? (x = t[6])
    : ((x = (0, v.jsx)(u.Close, {
        children: (0, v.jsx)(i, {
          color: `secondary`,
          variant: `ghost`,
          size: `lg`,
          uniform: !0,
          type: `button`,
          "aria-label": o,
          children: b,
        }),
      })),
      (t[5] = o),
      (t[6] = x));
  let S;
  t[7] !== y || t[8] !== x
    ? ((S = (0, v.jsxs)(u.Header, { children: [y, x] })),
      (t[7] = y),
      (t[8] = x),
      (t[9] = S))
    : (S = t[9]);
  let C;
  t[10] === a
    ? (C = t[11])
    : ((C = (0, v.jsx)(u.Body, {
        children: (0, v.jsx)(u.Description, { children: a }),
      })),
      (t[10] = a),
      (t[11] = C));
  let w;
  t[12] === c
    ? (w = t[13])
    : ((w =
        c == null
          ? null
          : (0, v.jsx)(i, {
              color: `primary`,
              size: `xl`,
              type: `button`,
              onClick: c.onClick,
              children: c.label,
            })),
      (t[12] = c),
      (t[13] = w));
  let T;
  t[14] === o
    ? (T = t[15])
    : ((T = (0, v.jsx)(u.Close, {
        children: (0, v.jsx)(i, {
          color: `secondary`,
          size: `xl`,
          type: `button`,
          children: o,
        }),
      })),
      (t[14] = o),
      (t[15] = T));
  let E;
  t[16] !== w || t[17] !== T
    ? ((E = (0, v.jsxs)(u.Footer, { children: [w, T] })),
      (t[16] = w),
      (t[17] = T),
      (t[18] = E))
    : (E = t[18]);
  let D;
  t[19] !== p ||
  t[20] !== E ||
  t[21] !== g ||
  t[22] !== S ||
  t[23] !== C ||
  t[24] !== d
    ? ((D = (0, v.jsxs)(u.Content, {
        className: `${l.root} ${l.offerNotice}`,
        "data-checkout-theme": g,
        "data-testid": d,
        portalClassName: p,
        backdrop: `dim`,
        children: [S, C, E],
      })),
      (t[19] = p),
      (t[20] = E),
      (t[21] = g),
      (t[22] = S),
      (t[23] = C),
      (t[24] = d),
      (t[25] = D))
    : (D = t[25]);
  let O;
  return (
    t[26] !== n || t[27] !== h || t[28] !== D
      ? ((O = (0, v.jsx)(u, { open: n, onOpenChange: h, children: D })),
        (t[26] = n),
        (t[27] = h),
        (t[28] = D),
        (t[29] = O))
      : (O = t[29]),
    O
  );
}
function h(e) {
  let n = (0, _.c)(27),
    {
      planType: r,
      renewalDateFormatted: i,
      fullPriceResumeDateFormatted: a,
      formattedDiscountedCost: o,
      billingInterval: s,
      currencySign: c,
      planCost: u,
      currentPlanType: d,
    } = e,
    f;
  n[0] !== d || n[1] !== r || n[2] !== i
    ? ((f = (0, v.jsx)(`p`, {
        className: `text-(--text-primary)`,
        children:
          d == null
            ? (0, v.jsx)(t, {
                id: `planRenewalModal.currentSubscriptionPromo`,
                defaultMessage: `After the billing cycle for your current plan ends on {renewalDateFormatted}, your promotional subscription will go into effect.`,
                values: { renewalDateFormatted: i },
              })
            : (0, v.jsx)(t, {
                id: `planDowngradeModal.currentSubscription.numberedTiers`,
                defaultMessage: `Your {currentPlanType, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {ChatGPT}} subscription will stay active until {renewalDateFormatted}, when it will change to {planType, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {ChatGPT}}.`,
                values: {
                  currentPlanType: d,
                  renewalDateFormatted: i,
                  planType: r,
                },
              }),
      })),
      (n[0] = d),
      (n[1] = r),
      (n[2] = i),
      (n[3] = f))
    : (f = n[3]);
  let p;
  n[4] === r
    ? (p = n[5])
    : ((p = (0, v.jsx)(`span`, {
        children: (0, v.jsx)(t, {
          id: `planRenewalModal.newPlan.numberedTiers`,
          defaultMessage: `{planType, select, free {ChatGPT Free} go {ChatGPT Go} plus {ChatGPT Plus} prolite {ChatGPT Pro 100} pro {ChatGPT Pro 200} promax {ChatGPT Pro 500} other {ChatGPT}}`,
          values: { planType: r },
        }),
      })),
      (n[4] = r),
      (n[5] = p));
  let m;
  n[6] === o
    ? (m = n[7])
    : ((m = (0, v.jsx)(`span`, {
        className: `text-right`,
        children: (0, v.jsx)(t, {
          id: `planRenewalModal.newPlanCostAfterPromo`,
          defaultMessage: `{promotionalCost} w/ promo`,
          values: { promotionalCost: o },
        }),
      })),
      (n[6] = o),
      (n[7] = m));
  let h;
  n[8] !== p || n[9] !== m
    ? ((h = (0, v.jsxs)(`div`, {
        className: `flex justify-between gap-4 text-[15px] text-(--text-primary)`,
        children: [p, m],
      })),
      (n[8] = p),
      (n[9] = m),
      (n[10] = h))
    : (h = n[10]);
  let g;
  n[11] !== d || n[12] !== a
    ? ((g = (0, v.jsx)(`span`, {
        children:
          d == null
            ? (0, v.jsx)(t, {
                id: `planRenewalModal.billingStartAfterPromo`,
                defaultMessage: `Billing will start on {fullPriceResumeDateFormatted}`,
                values: { fullPriceResumeDateFormatted: a },
              })
            : (0, v.jsx)(t, {
                id: `planDowngradeModal.billingResumeAfterPromo`,
                defaultMessage: `Billing will resume on {fullPriceResumeDateFormatted}`,
                values: { fullPriceResumeDateFormatted: a },
              }),
      })),
      (n[11] = d),
      (n[12] = a),
      (n[13] = g))
    : (g = n[13]);
  let y;
  n[14] !== s || n[15] !== c || n[16] !== u
    ? ((y = (0, v.jsx)(`span`, {
        className: `text-right`,
        children:
          s === `month`
            ? (0, v.jsx)(t, {
                id: `planDowngradeModal.newPlanCostAfterPromoMonth`,
                defaultMessage: `{currencySign}{planCost}/month after`,
                values: { currencySign: c, planCost: u },
              })
            : (0, v.jsx)(t, {
                id: `planDowngradeModal.newPlanCostAfterPromoYear`,
                defaultMessage: `{currencySign}{planCost}/year after`,
                values: { currencySign: c, planCost: u },
              }),
      })),
      (n[14] = s),
      (n[15] = c),
      (n[16] = u),
      (n[17] = y))
    : (y = n[17]);
  let b;
  n[18] !== g || n[19] !== y
    ? ((b = (0, v.jsxs)(`div`, {
        className: `flex items-center justify-between gap-4 text-xs text-(--text-secondary)`,
        children: [g, y],
      })),
      (n[18] = g),
      (n[19] = y),
      (n[20] = b))
    : (b = n[20]);
  let x;
  n[21] !== h || n[22] !== b
    ? ((x = (0, v.jsxs)(`div`, {
        className: `mt-4 flex flex-col gap-1 rounded-2xl border border-(--border-default) bg-(--main-surface-secondary) p-4`,
        children: [h, b],
      })),
      (n[21] = h),
      (n[22] = b),
      (n[23] = x))
    : (x = n[23]);
  let S;
  return (
    n[24] !== f || n[25] !== x
      ? ((S = (0, v.jsxs)(`div`, {
          className: l.planChangeDetails,
          children: [f, x],
        })),
        (n[24] = f),
        (n[25] = x),
        (n[26] = S))
      : (S = n[26]),
    S
  );
}
function g(e) {
  let n = (0, _.c)(25),
    {
      currentPlanType: r,
      planType: i,
      renewalDateFormatted: a,
      currencyCode: o,
      currencySign: s,
      planCost: c,
      useTreatmentContentStyle: u,
    } = e,
    d = u !== void 0 && u,
    f = d
      ? `text-base leading-[26px] tracking-[-0.32px] text-token-text-primary`
      : `text-token-text-secondary`,
    p;
  n[0] !== r || n[1] !== i || n[2] !== a
    ? ((p =
        a == null
          ? (0, v.jsx)(t, {
              id: `planDowngradeModal.currentSubscriptionWithoutDate.numberedTiers`,
              defaultMessage: `Your {currentPlanType, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {ChatGPT}} subscription will change to {planType, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {ChatGPT}} at the end of your current billing period.`,
              values: { currentPlanType: r, planType: i },
            })
          : (0, v.jsx)(t, {
              id: `planDowngradeModal.currentSubscription.numberedTiers`,
              defaultMessage: `Your {currentPlanType, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {ChatGPT}} subscription will stay active until {renewalDateFormatted}, when it will change to {planType, select, free {Free} go {Go} plus {Plus} prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {ChatGPT}}.`,
              values: {
                currentPlanType: r,
                planType: i,
                renewalDateFormatted: a,
              },
            })),
      (n[0] = r),
      (n[1] = i),
      (n[2] = a),
      (n[3] = p))
    : (p = n[3]);
  let m;
  n[4] !== f || n[5] !== p
    ? ((m = (0, v.jsx)(`p`, { className: f, children: p })),
      (n[4] = f),
      (n[5] = p),
      (n[6] = m))
    : (m = n[6]);
  let h = `flex flex-col gap-1 rounded-2xl border border-(--border-default) bg-(--main-surface-secondary) p-4 ${d ? `mt-5` : `mt-4`}`,
    g;
  n[7] === i
    ? (g = n[8])
    : ((g = (0, v.jsx)(`span`, {
        className: `font-semibold`,
        children: (0, v.jsx)(t, {
          id: `planDowngradeModal.newPlan.numberedTiers`,
          defaultMessage: `{planType, select, free {ChatGPT Free} go {ChatGPT Go} plus {ChatGPT Plus} prolite {ChatGPT Pro 100} pro {ChatGPT Pro 200} promax {ChatGPT Pro 500} other {ChatGPT}}`,
          values: { planType: i },
        }),
      })),
      (n[7] = i),
      (n[8] = g));
  let y;
  n[9] !== o || n[10] !== s || n[11] !== c
    ? ((y =
        c == null
          ? null
          : (0, v.jsx)(`span`, {
              className: `text-token-text-secondary`,
              children: (0, v.jsx)(t, {
                id: `planDowngradeModal.newPlanCost`,
                defaultMessage: `{currencyCode} {currencySign}{planCost}/month`,
                values: { currencyCode: o, currencySign: s, planCost: c },
              }),
            })),
      (n[9] = o),
      (n[10] = s),
      (n[11] = c),
      (n[12] = y))
    : (y = n[12]);
  let b;
  n[13] !== g || n[14] !== y
    ? ((b = (0, v.jsxs)(`div`, {
        className: `flex justify-between`,
        children: [g, y],
      })),
      (n[13] = g),
      (n[14] = y),
      (n[15] = b))
    : (b = n[15]);
  let x;
  n[16] === a
    ? (x = n[17])
    : ((x = (0, v.jsx)(`div`, {
        className: `text-token-text-secondary`,
        children:
          a == null
            ? (0, v.jsx)(t, {
                id: `settings.usage.pricingPlanPage.proLiteDowngrade.billingStartWithoutDate`,
                defaultMessage: `Billing will start at the end of your current billing period`,
              })
            : (0, v.jsx)(t, {
                id: `planDowngradeModal.billingStart`,
                defaultMessage: `Billing will start on {renewalDateFormatted}`,
                values: { renewalDateFormatted: a },
              }),
      })),
      (n[16] = a),
      (n[17] = x));
  let S;
  n[18] !== h || n[19] !== b || n[20] !== x
    ? ((S = (0, v.jsxs)(`div`, { className: h, children: [b, x] })),
      (n[18] = h),
      (n[19] = b),
      (n[20] = x),
      (n[21] = S))
    : (S = n[21]);
  let C;
  return (
    n[22] !== S || n[23] !== m
      ? ((C = (0, v.jsxs)(`div`, {
          className: l.planChangeDetails,
          children: [m, S],
        })),
        (n[22] = S),
        (n[23] = m),
        (n[24] = C))
      : (C = n[24]),
    C
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = o()), p(), a(), c(), n(), s(), (v = r()));
  }))();
}
export { f as a, y as i, h as n, p as o, g as r, m as t };
//# sourceMappingURL=offer-notice-493b50c42cb0.js.map
