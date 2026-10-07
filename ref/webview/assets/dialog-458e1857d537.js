import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as n,
  Ein as r,
  FG as i,
  GS as a,
  Gvt as o,
  KS as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  PG as f,
  Rin as p,
  US as m,
  WS as h,
  YS as g,
  ZS as _,
  cfn as v,
  eC as y,
  eln as b,
  kAt as x,
  sfn as S,
  tC as C,
  wH as w,
} from "./app-shared-122c56612a72.js";
import { Uln as T, Vln as E } from "./app-initial-69cd8dbddec5.js";
import { n as D, t as O } from "./report-dialog-4e05cdbf5f1f.js";
import { t as k } from "./merchant-5871a20420c8.js";
function A(e, t) {
  let n = e.formatMessage(t.label);
  return {
    id: t.id,
    cta: n,
    details_placeholder: t.subcategories == null ? e.formatMessage(N) : null,
    sub_reasons: t.subcategories?.map((t) => A(e, t)),
  };
}
function j(e) {
  return M.map((t) => A(e, t));
}
var M, N;
function P() {
  return (P = e(() => {
    (u(),
      (M = [
        {
          id: `scam_or_fraud`,
          label: r({
            id: `report.seller.category.scamOrFraud`,
            defaultMessage: `Scam, fraud, or suspicious activity`,
            description: `Top-level seller report category for scam or fraud concerns`,
          }),
          subcategories: [
            {
              id: `unauthorized_charges`,
              label: r({
                id: `report.seller.subcategory.unauthorizedCharges`,
                defaultMessage: `Unauthorized charges`,
                description: `Seller report subcategory for unauthorized charges`,
              }),
            },
            {
              id: `pay_outside_platform`,
              label: r({
                id: `report.seller.subcategory.payOutsidePlatform`,
                defaultMessage: `Asked to pay outside the platform`,
                description: `Seller report subcategory for being asked to pay outside the platform`,
              }),
            },
            {
              id: `pretending_brand_or_seller`,
              label: r({
                id: `report.seller.subcategory.pretendingBrandOrSeller`,
                defaultMessage: `Pretending to be a real brand or seller`,
                description: `Seller report subcategory for impersonating a real brand or seller`,
              }),
            },
            {
              id: `suspicious_pricing_or_branding`,
              label: r({
                id: `report.seller.subcategory.suspiciousPricingOrBranding`,
                defaultMessage: `Suspicious pricing or branding`,
                description: `Seller report subcategory for suspicious pricing or branding`,
              }),
            },
            {
              id: `scam_other`,
              label: r({
                id: `report.seller.subcategory.scamOther`,
                defaultMessage: `Something else`,
                description: `Catch-all seller report subcategory for other scam or fraud concerns`,
              }),
            },
          ],
        },
        {
          id: `order_or_service_problem`,
          label: r({
            id: `report.seller.category.orderOrServiceProblem`,
            defaultMessage: `Problem with an order or service`,
            description: `Top-level seller report category for order or service problems`,
          }),
          subcategories: [
            {
              id: `item_not_received`,
              label: r({
                id: `report.seller.subcategory.itemNotReceived`,
                defaultMessage: `Item never received or very delayed`,
                description: `Seller report subcategory for an item never received or very delayed`,
              }),
            },
            {
              id: `wrong_item_received`,
              label: r({
                id: `report.seller.subcategory.wrongItemReceived`,
                defaultMessage: `Wrong item received`,
                description: `Seller report subcategory for receiving the wrong item`,
              }),
            },
            {
              id: `refund_delayed`,
              label: r({
                id: `report.seller.subcategory.refundDelayed`,
                defaultMessage: `Refund delayed or no refund`,
                description: `Seller report subcategory for delayed or missing refunds`,
              }),
            },
            {
              id: `poor_customer_support`,
              label: r({
                id: `report.seller.subcategory.poorCustomerSupport`,
                defaultMessage: `Poor customer support`,
                description: `Seller report subcategory for poor customer support`,
              }),
            },
            {
              id: `order_other`,
              label: r({
                id: `report.seller.subcategory.orderOther`,
                defaultMessage: `Something else`,
                description: `Catch-all seller report subcategory for other order or service problems`,
              }),
            },
          ],
        },
        {
          id: `illegal_or_unsafe_products`,
          label: r({
            id: `report.seller.category.illegalOrUnsafeProducts`,
            defaultMessage: `Seller is offering illegal or unsafe products`,
            description: `Top-level seller report category for illegal or unsafe product concerns`,
          }),
          subcategories: [
            {
              id: `prohibited_or_illegal_products`,
              label: r({
                id: `report.seller.subcategory.prohibitedOrIllegalProducts`,
                defaultMessage: `Selling prohibited or illegal products`,
                description: `Seller report subcategory for selling prohibited or illegal products`,
              }),
            },
            {
              id: `counterfeit_products`,
              label: r({
                id: `report.seller.subcategory.counterfeitProducts`,
                defaultMessage: `Selling counterfeit products`,
                description: `Seller report subcategory for selling counterfeit products`,
              }),
            },
            {
              id: `product_caused_harm`,
              label: r({
                id: `report.seller.subcategory.productCausedHarm`,
                defaultMessage: `Product caused physical harm`,
                description: `Seller report subcategory for products that caused physical harm`,
              }),
            },
            {
              id: `missing_safety_warnings`,
              label: r({
                id: `report.seller.subcategory.missingSafetyWarnings`,
                defaultMessage: `Missing required safety warnings or disclosures`,
                description: `Seller report subcategory for missing safety warnings or disclosures`,
              }),
            },
            {
              id: `unsafe_other`,
              label: r({
                id: `report.seller.subcategory.unsafeOther`,
                defaultMessage: `Something else`,
                description: `Catch-all seller report subcategory for other illegal or unsafe product concerns`,
              }),
            },
          ],
        },
        {
          id: `seller_other`,
          label: r({
            id: `report.seller.category.other`,
            defaultMessage: `Something else`,
            description: `Top-level catch-all seller report category for other concerns`,
          }),
        },
      ]),
      (N = r({
        id: `report.seller.detailsPlaceholder`,
        defaultMessage: `Please provide more details`,
        description: `Placeholder text for seller report additional details`,
      })));
  }))();
}
function F(e) {
  return (0, L.default)(
    (e.offers ?? []).flatMap((e) => {
      let t = k(e),
        n = e.url?.trim();
      if (!t || !n) return [];
      let r = e.shop_id?.trim() || void 0;
      return [{ name: t, url: n, shopId: r, key: I(t, n, r) }];
    }),
    `key`,
  );
}
function I(e, t, n) {
  let r = e.trim().toLowerCase();
  try {
    let e;
    try {
      e = new URL(t);
    } catch {
      if (t.startsWith(`//`)) return `raw:${t}:${r}`;
      e = new URL(`https://${t}`);
    }
    let i = e.host.toLowerCase();
    return i ? (n ? `${i}:${n}:${r}` : `${i}:${r}`) : `raw:${t}:${r}`;
  } catch {
    return `raw:${t}:${r}`;
  }
}
var L;
function R() {
  return (R = e(() => {
    L = t(x(), 1);
  }))();
}
function z(e) {
  let t = (0, H.c)(76),
    { product: r, onClose: o } = e,
    u = p(),
    d = i(),
    [f, g] = (0, W.useState)(`issue`),
    [v, b] = (0, W.useState)(null),
    [x, S] = (0, W.useState)(null),
    C,
    w,
    T,
    D,
    k,
    A,
    M,
    N,
    P,
    I,
    L,
    R,
    z,
    K,
    q;
  if (
    t[0] !== d ||
    t[1] !== u ||
    t[2] !== v ||
    t[3] !== o ||
    t[4] !== r ||
    t[5] !== x ||
    t[6] !== f
  ) {
    q = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = F(r),
        i;
      (t[22] === x
        ? (i = t[23])
        : ((i = (e) => e.key === x), (t[22] = x), (t[23] = i)),
        (A = e.find(i)));
      let c;
      (t[24] === f
        ? (c = t[25])
        : ((c = () => g(f === `seller-report` ? `seller` : `issue`)),
          (t[24] = f),
          (t[25] = c)),
        (k = c),
        (D = f === `product-report` || f === `seller-report`));
      let p = f === `seller-report` ? (A?.name ?? ``) : r.title,
        h = D
          ? (0, G.jsx)(l, {
              id: `shopping.report.entityTitle`,
              defaultMessage: `Report {name}`,
              description: `Shopping report dialog title; name is a product or seller name, truncated if long`,
              values: { name: p.length <= 30 ? p : `${p.slice(0, 27)}…` },
            })
          : (0, G.jsx)(l, {
              id: `shopping.report.title`,
              defaultMessage: `Report`,
              description: `Title of the dialog for choosing whether to report a shopping product or seller`,
            }),
        E;
      t[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, G.jsx)(l, {
            id: `shopping.report.successBody`,
            defaultMessage: `Our team will review the content to determine if it violates our policies. <learn>Learn how reports are handled</learn>`,
            description: `Confirmation after submitting a shopping report, with a link explaining content moderation`,
            values: { learn: ee },
          })),
          (t[26] = E))
        : (E = t[26]);
      let H = E;
      if (
        D &&
        (d.authMethod === `chatgpt` || d.authMethod === `chatgptAuthTokens`)
      ) {
        if (f === `product-report`) {
          let e;
          t[27] === u.locale
            ? (e = t[28])
            : ((e = [`shopping-product-report-reasons`, u.locale]),
              (t[27] = u.locale),
              (t[28] = e));
          let i;
          t[29] !== r.id ||
          t[30] !== r.offers ||
          t[31] !== r.title ||
          t[32] !== r.url
            ? ((i = async (e) => {
                let { reason: t, details: i } = e,
                  a = (0, U.default)(r.offers?.flatMap(B) ?? []);
                await n.safePost(`/report_flow/report`, {
                  requestBody: {
                    entity_id: r.id ?? ``,
                    entity_type: `commerce_product`,
                    product_area: `commerce`,
                    reason: i ? { id: t.id, details: i } : { id: t.id },
                    additional_fields_values: {
                      entity_name: r.title,
                      entity_url: r.url ?? ``,
                      ...(a.length ? { offer_urls: JSON.stringify(a) } : {}),
                    },
                  },
                });
              }),
              (t[29] = r.id),
              (t[30] = r.offers),
              (t[31] = r.title),
              (t[32] = r.url),
              (t[33] = i))
            : (i = t[33]);
          let a;
          (t[34] !== k ||
          t[35] !== o ||
          t[36] !== e ||
          t[37] !== i ||
          t[38] !== h
            ? ((a = (0, G.jsx)(
                O,
                {
                  onBack: k,
                  onClose: o,
                  title: h,
                  successBody: H,
                  queryKey: e,
                  loadReasons: V,
                  submitReport: i,
                },
                `product`,
              )),
              (t[34] = k),
              (t[35] = o),
              (t[36] = e),
              (t[37] = i),
              (t[38] = h),
              (t[39] = a))
            : (a = t[39]),
            (q = a));
          break bb0;
        }
        if (A != null) {
          let e;
          t[40] === u.locale
            ? (e = t[41])
            : ((e = [`shopping-seller-report-reasons`, u.locale]),
              (t[40] = u.locale),
              (t[41] = e));
          let r;
          (t[42] === u
            ? (r = t[43])
            : ((r = async () => ({
                reasons: j(u),
                header: u.formatMessage({
                  id: `shopping.report.seller.header`,
                  defaultMessage: `Please tell us why you are reporting`,
                  description: `Prompt above the list of reasons for reporting a shopping seller`,
                }),
              })),
              (t[42] = u),
              (t[43] = r)),
            (q = (0, G.jsx)(
              O,
              {
                onBack: k,
                onClose: o,
                title: h,
                successBody: H,
                queryKey: e,
                loadReasons: r,
                submitReport: async (e) => {
                  let { details: t, path: r } = e,
                    i = { entity_name: A.name, entity_url: A.url };
                  (A.shopId && (i.shop_id = A.shopId),
                    r[0] &&
                      ((i.seller_report_reason_category_id = r[0].id),
                      (i.seller_report_reason_category_label = r[0].cta)),
                    r[1] &&
                      ((i.seller_report_reason_subcategory_id = r[1].id),
                      (i.seller_report_reason_subcategory_label = r[1].cta)),
                    await n.safePost(`/report_flow/report`, {
                      requestBody: {
                        entity_id: A.url,
                        entity_type: `commerce_seller`,
                        product_area: `commerce`,
                        reason: t
                          ? { id: `other`, details: t }
                          : { id: `other` },
                        additional_fields_values: i,
                      },
                    }));
                },
              },
              A.key,
            )));
          break bb0;
        }
      }
      ((T = _),
        (R = !0),
        t[44] === o
          ? (z = t[45])
          : ((z = (e) => {
              e || o();
            }),
            (t[44] = o),
            (t[45] = z)),
        (K = `wide`),
        (w = m),
        (N = `form`),
        (P = `gap-4`),
        (I = (e) => {
          (e.preventDefault(),
            f === `issue` &&
              v != null &&
              g(v === `product` ? `product-report` : `seller`),
            f === `seller` && A != null && g(`seller-report`));
        }),
        t[46] === h
          ? (L = t[47])
          : ((L = (0, G.jsx)(s, {
              children: (0, G.jsx)(a, {
                title: (0, G.jsx)(y, { children: h }),
                titleSize: `dialog`,
              }),
            })),
            (t[46] = h),
            (t[47] = L)),
        (C = s),
        (M = D
          ? (0, G.jsx)(`p`, {
              children: (0, G.jsx)(l, {
                id: `shopping.report.externalInstruction`,
                defaultMessage: `Please use this form to report the issue`,
                description: `Instruction for a signed-out user reporting a shopping product or seller`,
              }),
            })
          : (0, G.jsx)(`div`, {
              className: `flex flex-col gap-3 text-sm select-none`,
              children:
                f === `issue`
                  ? (0, G.jsxs)(G.Fragment, {
                      children: [
                        (0, G.jsxs)(`label`, {
                          className: `flex cursor-interaction items-center gap-2`,
                          children: [
                            (0, G.jsx)(`input`, {
                              className: `size-4 shrink-0 appearance-auto accent-current`,
                              type: `radio`,
                              name: `issue`,
                              checked: v === `product`,
                              onChange: () => b(`product`),
                            }),
                            (0, G.jsx)(l, {
                              id: `shopping.report.productIssue`,
                              defaultMessage: `Issue with product`,
                              description: `Option to report the product itself in the shopping reporting dialog`,
                            }),
                          ],
                        }),
                        (0, G.jsxs)(`label`, {
                          className: `flex cursor-interaction items-center gap-2 has-disabled:cursor-default has-disabled:opacity-50`,
                          children: [
                            (0, G.jsx)(`input`, {
                              className: `size-4 shrink-0 appearance-auto accent-current`,
                              type: `radio`,
                              name: `issue`,
                              checked: v === `seller`,
                              disabled: e.length === 0,
                              onChange: () => b(`seller`),
                            }),
                            (0, G.jsx)(l, {
                              id: `shopping.report.sellerIssue`,
                              defaultMessage: `Issue with seller`,
                              description: `Option to report a merchant offering a shopping product`,
                            }),
                          ],
                        }),
                      ],
                    })
                  : (0, G.jsxs)(G.Fragment, {
                      children: [
                        (0, G.jsx)(`p`, {
                          children: (0, G.jsx)(l, {
                            id: `shopping.report.selectSeller`,
                            defaultMessage: `Which seller are you reporting?`,
                            description: `Prompt for choosing a merchant to report from a shopping product's offers`,
                          }),
                        }),
                        e.map((e) =>
                          (0, G.jsxs)(
                            `label`,
                            {
                              className: `flex cursor-interaction items-center gap-2`,
                              children: [
                                (0, G.jsx)(`input`, {
                                  className: `size-4 shrink-0 appearance-auto accent-current`,
                                  type: `radio`,
                                  name: `seller`,
                                  checked: e.key === x,
                                  onChange: () => S(e.key),
                                }),
                                e.name,
                              ],
                            },
                            e.key,
                          ),
                        ),
                      ],
                    }),
            })));
    }
    ((t[0] = d),
      (t[1] = u),
      (t[2] = v),
      (t[3] = o),
      (t[4] = r),
      (t[5] = x),
      (t[6] = f),
      (t[7] = C),
      (t[8] = w),
      (t[9] = T),
      (t[10] = D),
      (t[11] = k),
      (t[12] = A),
      (t[13] = M),
      (t[14] = N),
      (t[15] = P),
      (t[16] = I),
      (t[17] = L),
      (t[18] = R),
      (t[19] = z),
      (t[20] = K),
      (t[21] = q));
  } else
    ((C = t[7]),
      (w = t[8]),
      (T = t[9]),
      (D = t[10]),
      (k = t[11]),
      (A = t[12]),
      (M = t[13]),
      (N = t[14]),
      (P = t[15]),
      (I = t[16]),
      (L = t[17]),
      (R = t[18]),
      (z = t[19]),
      (K = t[20]),
      (q = t[21]));
  if (q !== Symbol.for(`react.early_return_sentinel`)) return q;
  let J;
  t[48] !== C || t[49] !== M
    ? ((J = (0, G.jsx)(C, { children: M })),
      (t[48] = C),
      (t[49] = M),
      (t[50] = J))
    : (J = t[50]);
  let Y;
  t[51] !== k || t[52] !== f
    ? ((Y =
        f === `issue`
          ? null
          : (0, G.jsx)(c, {
              type: `button`,
              color: `secondary`,
              onClick: k,
              children: (0, G.jsx)(l, {
                id: `shopping.report.back`,
                defaultMessage: `Back`,
                description: `Return to the previous step in shopping reporting`,
              }),
            })),
      (t[51] = k),
      (t[52] = f),
      (t[53] = Y))
    : (Y = t[53]);
  let X;
  t[54] !== D || t[55] !== v || t[56] !== A || t[57] !== f
    ? ((X = D
        ? (0, G.jsx)(E, {
            initiator: `open_in_browser_bridge`,
            href: `https://openai.com/form/report-content`,
            openTarget: `external-browser`,
            children: (0, G.jsx)(l, {
              id: `shopping.report.externalForm`,
              defaultMessage: `Go to Form`,
              description: `Open the external content reporting form for a signed-out shopping user`,
            }),
          })
        : (0, G.jsx)(c, {
            type: `submit`,
            color: `primary`,
            disabled: f === `issue` ? v == null : A == null,
            children: (0, G.jsx)(l, {
              id: `shopping.report.next`,
              defaultMessage: `Next`,
              description: `Continue to the next step in shopping reporting`,
            }),
          })),
      (t[54] = D),
      (t[55] = v),
      (t[56] = A),
      (t[57] = f),
      (t[58] = X))
    : (X = t[58]);
  let Z;
  t[59] !== Y || t[60] !== X
    ? ((Z = (0, G.jsx)(s, {
        children: (0, G.jsxs)(h, { expandSingleButton: !1, children: [Y, X] }),
      })),
      (t[59] = Y),
      (t[60] = X),
      (t[61] = Z))
    : (Z = t[61]);
  let Q;
  t[62] !== w ||
  t[63] !== J ||
  t[64] !== Z ||
  t[65] !== N ||
  t[66] !== P ||
  t[67] !== I ||
  t[68] !== L
    ? ((Q = (0, G.jsxs)(w, {
        as: N,
        className: P,
        onSubmit: I,
        children: [L, J, Z],
      })),
      (t[62] = w),
      (t[63] = J),
      (t[64] = Z),
      (t[65] = N),
      (t[66] = P),
      (t[67] = I),
      (t[68] = L),
      (t[69] = Q))
    : (Q = t[69]);
  let $;
  return (
    t[70] !== T || t[71] !== Q || t[72] !== R || t[73] !== z || t[74] !== K
      ? (($ = (0, G.jsx)(T, {
          open: R,
          onOpenChange: z,
          size: K,
          children: Q,
        })),
        (t[70] = T),
        (t[71] = Q),
        (t[72] = R),
        (t[73] = z),
        (t[74] = K),
        (t[75] = $))
      : ($ = t[75]),
    $
  );
}
function B(e) {
  return e.url?.trim() ? [e.url.trim()] : [];
}
function V() {
  return n.safeGet(`/report_flow/reasons/{entity_type}`, {
    parameters: { path: { entity_type: `commerce_product` } },
  });
}
function ee(e) {
  return (0, G.jsx)(E, {
    initiator: `open_in_browser_bridge`,
    href: `https://openai.com/transparency-and-content-moderation/`,
    openTarget: `external-browser`,
    children: e,
  });
}
var H, U, W, G;
function K() {
  return (K = e(() => {
    ((H = S()),
      (U = t(w(), 1)),
      (W = v()),
      u(),
      f(),
      o(),
      d(),
      C(),
      g(),
      T(),
      D(),
      P(),
      R(),
      (G = b()));
  }))();
}
K();
export { z as ProductReportDialog };
//# sourceMappingURL=dialog-458e1857d537.js.map
