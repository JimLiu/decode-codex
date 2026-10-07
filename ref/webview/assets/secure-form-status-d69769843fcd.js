import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  YS as a,
  eln as o,
  jjt as s,
  kjt as c,
  qS as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import { iO as d, rO as f } from "./app-initial-69cd8dbddec5.js";
function p(e) {
  let r = (0, m.c)(15),
    { kind: i, loading: a, error: o, onRetry: s } = e;
  if (a) {
    let e;
    return (
      r[0] === i
        ? (e = r[1])
        : ((e = (0, h.jsx)(f, {
            children: (0, h.jsx)(n, {
              id: `settings.consumerBilling.secureFormLoading`,
              defaultMessage: `{kind, select, billing {Loading secure billing form…} other {Loading secure payment form…}}`,
              description: `Loading status in a secure Stripe editor. kind selects billing information or saved payment methods.`,
              values: { kind: i },
            }),
          })),
          (r[0] = i),
          (r[1] = e)),
      e
    );
  }
  let u;
  if (o instanceof c && o.status === 429) {
    let e;
    (r[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, h.jsx)(n, {
          id: `settings.consumerBilling.paymentFormRateLimit`,
          defaultMessage: `Too many payment method attempts. Please try again later.`,
          description: `Warning when initializing another payment form is rate limited`,
        })),
        (r[2] = e))
      : (e = r[2]),
      (u = e));
  } else if (o?.name === `TimeoutError`) {
    let e;
    (r[3] === i
      ? (e = r[4])
      : ((e = (0, h.jsx)(n, {
          id: `settings.consumerBilling.secureFormTimeout`,
          defaultMessage: `{kind, select, billing {The billing form took too long to load. Please try again.} other {The payment form took too long to load. Please try again.}}`,
          description: `Shown when secure form initialization times out; the nearby Retry button starts a new attempt`,
          values: { kind: i },
        })),
        (r[3] = i),
        (r[4] = e)),
      (u = e));
  } else {
    let e;
    (r[5] === i
      ? (e = r[6])
      : ((e = (0, h.jsx)(n, {
          id: `settings.consumerBilling.secureFormLoadError`,
          defaultMessage: `{kind, select, billing {Unable to load billing form. Please try again.} other {Unable to load payment form. Please try again.}}`,
          description: `Error when the secure Stripe editor cannot initialize. kind selects billing information or saved payment methods.`,
          values: { kind: i },
        })),
        (r[5] = i),
        (r[6] = e)),
      (u = e));
  }
  let d;
  r[7] === u
    ? (d = r[8])
    : ((d = (0, h.jsx)(`p`, {
        role: `alert`,
        className: `text-sm text-warning`,
        children: u,
      })),
      (r[7] = u),
      (r[8] = d));
  let p;
  r[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, h.jsx)(n, {
        id: `settings.consumerBilling.retryPaymentForm`,
        defaultMessage: `Retry`,
        description: `Retry initializing the secure billing or payment-method form`,
      })),
      (r[9] = p))
    : (p = r[9]);
  let g;
  r[10] === s
    ? (g = r[11])
    : ((g = (0, h.jsx)(`div`, {
        className: `flex`,
        children: (0, h.jsx)(t, {
          color: `secondary`,
          onClick: s,
          children: p,
        }),
      })),
      (r[10] = s),
      (r[11] = g));
  let _;
  return (
    r[12] !== d || r[13] !== g
      ? ((_ = (0, h.jsxs)(l, { children: [d, g] })),
        (r[12] = d),
        (r[13] = g),
        (r[14] = _))
      : (_ = r[14]),
    _
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = u()), r(), i(), a(), d(), s(), (h = o()));
  }))();
}
export { g as n, p as t };
//# sourceMappingURL=secure-form-status-d69769843fcd.js.map
