const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./upgrade-dialog-f6144335874d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./chatgpt_subscription-3c17a9c54ef1.js",
      "./queries-b1b92c41449e.js",
      "./payment-upgrade-analytics-31003fc4e782.js",
      "./actions-5571d3ea0fae.js",
      "./plan-names-c0397f7cf7f2.js",
      "./tax-4921d55430da.js",
      "./pricing-889ac3693bce.js",
      "./subscription-update-plan-c4639aa28585.js",
      "./actions-b57cb2479cf7.css",
      "./subscription-update-dialog-7b26b8caeed4.js",
      "./offer-notice-493b50c42cb0.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  LE as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Qun as s,
  RE as c,
  eln as l,
  f7t as u,
  lB as d,
  na as f,
  sfn as p,
  ta as m,
  uB as h,
  y7t as g,
} from "./app-shared-122c56612a72.js";
import { C5 as _, E5 as v, T5 as y } from "./app-initial-69cd8dbddec5.js";
function b(e) {
  let t = (0, S.c)(10),
    { onClick: a } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { enabled: !1 }), (t[0] = o))
    : (o = t[0]);
  let { data: s, isLoading: c } = g(h, o),
    l = !c,
    u;
  t[1] !== s || t[2] !== l
    ? ((u = { enabled: l, rateLimitStatus: s }),
      (t[1] = s),
      (t[2] = l),
      (t[3] = u))
    : (u = t[3]);
  let d = v(u),
    p;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, C.jsx)(n, { "aria-hidden": !1, asset: f })), (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] === d
    ? (m = t[6])
    : ((m = d
        ? (0, C.jsx)(i, { ...y.rejoinPlus })
        : (0, C.jsx)(i, {
            id: `home.header.getPlus`,
            defaultMessage: `Get Plus`,
            description: `Upsell button label shown in the new thread page header for free users`,
          })),
      (t[5] = d),
      (t[6] = m));
  let _;
  return (
    t[7] !== a || t[8] !== m
      ? ((_ = (0, C.jsxs)(r, {
          color: `headerUpgrade`,
          onClick: a,
          onFocus: x,
          onPointerEnter: x,
          size: `headerUpsell`,
          children: [p, m],
        })),
        (t[7] = a),
        (t[8] = m),
        (t[9] = _))
      : (_ = t[9]),
    _
  );
}
function x() {
  s(
    () => import(`./upgrade-dialog-f6144335874d.js`),
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]),
    import.meta.url,
  ).catch(() => void 0);
}
var S, C;
function w() {
  return (w = e(() => {
    ((S = p()), m(), u(), a(), o(), c(), _(), d(), (C = l()), t());
  }))();
}
w();
export { b as GetPlusHeaderButton };
//# sourceMappingURL=get-plus-header-button-378535eaa3bb.js.map
