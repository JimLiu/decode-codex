import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Hdn as n,
  JS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Q3 as c,
  Rdn as l,
  Rin as u,
  Ry as d,
  Tdn as f,
  YS as p,
  cfn as m,
  eln as h,
  i6 as g,
  qS as _,
  sfn as v,
  udn as y,
  vtt as b,
  zy as x,
} from "./app-shared-122c56612a72.js";
import { Yln as S, qln as C } from "./app-initial-69cd8dbddec5.js";
import { Hl as w, Ul as T, Wl as E } from "./app-primary-1a9a7a89414a.js";
function D(e) {
  let t = (0, A.c)(48),
    {
      available: n,
      selected: o,
      taxId: s,
      enabled: l,
      disabled: f,
      showErrors: p,
      businessName: m,
      onEnabledChange: h,
      onChange: v,
    } = e,
    y = u(),
    b = (0, j.useId)(),
    x = (0, j.useId)(),
    S = (0, j.useId)(),
    E = (0, j.useId)(),
    D = (0, j.useId)(),
    N = (0, j.useId)(),
    P = (0, j.useId)(),
    F = (0, j.useId)(),
    [I, L] = (0, j.useState)(!1),
    [R, z] = (0, j.useState)(``),
    [B, V] = (0, j.useState)(null),
    H = n[0];
  if (H == null) return null;
  let U;
  t[0] === y
    ? (U = t[1])
    : ((U = y.formatMessage({
        id: `settings.consumerBilling.taxTypeLabel`,
        defaultMessage: `Tax type`,
        description: `Label for the tax identification scheme selector in the consumer billing-information editor`,
      })),
      (t[0] = y),
      (t[1] = U));
  let W = U,
    G;
  t[2] === y
    ? (G = t[3])
    : ((G = y.formatMessage({
        id: `settings.consumerBilling.searchTaxTypes`,
        defaultMessage: `Search tax types`,
        description: `Accessible label and placeholder for filtering supported tax identification schemes in the billing-information editor`,
      })),
      (t[2] = y),
      (t[3] = G));
  let K = G,
    q;
  if (
    t[4] !== n ||
    t[5] !== m ||
    t[6] !== N ||
    t[7] !== D ||
    t[8] !== b ||
    t[9] !== f ||
    t[10] !== l ||
    t[11] !== H ||
    t[12] !== E ||
    t[13] !== y ||
    t[14] !== S ||
    t[15] !== v ||
    t[16] !== h ||
    t[17] !== I ||
    t[18] !== B ||
    t[19] !== R ||
    t[20] !== K ||
    t[21] !== o ||
    t[22] !== p ||
    t[23] !== s?.value ||
    t[24] !== P ||
    t[25] !== x ||
    t[26] !== W ||
    t[27] !== F
  ) {
    let e = R.trim().toLocaleLowerCase(),
      u = n
        .filter((t) =>
          `${k(t.type)} ${t.description}`.toLocaleLowerCase().includes(e),
        )
        .sort(O),
      A = p && o == null,
      j;
    t[29] !== p || t[30] !== s?.value
      ? ((j = p && !s?.value.trim()),
        (t[29] = p),
        (t[30] = s?.value),
        (t[31] = j))
      : (j = t[31]);
    let U = j,
      G;
    t[32] !== m?.value || t[33] !== p
      ? ((G = p && !m?.value.trim()),
        (t[32] = m?.value),
        (t[33] = p),
        (t[34] = G))
      : (G = t[34]);
    let J = G,
      Y;
    t[35] === h
      ? (Y = t[36])
      : ((Y = (e) => h(e === !0)), (t[35] = h), (t[36] = Y));
    let X;
    t[37] !== b || t[38] !== f || t[39] !== l || t[40] !== Y
      ? ((X = (0, M.jsx)(d, {
          id: b,
          checked: l,
          disabled: f,
          onCheckedChange: Y,
        })),
        (t[37] = b),
        (t[38] = f),
        (t[39] = l),
        (t[40] = Y),
        (t[41] = X))
      : (X = t[41]);
    let Z;
    t[42] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Z = (0, M.jsx)(a, {
          id: `settings.consumerBilling.taxIdEnabled`,
          defaultMessage: `Add tax ID`,
          description: `Checkbox enabling business tax identification on personal billing invoices`,
        })),
        (t[42] = Z))
      : (Z = t[42]);
    let Q;
    t[43] === b
      ? (Q = t[44])
      : ((Q = (0, M.jsx)(`label`, {
          className: `text-sm font-medium text-default select-none`,
          htmlFor: b,
          children: Z,
        })),
        (t[43] = b),
        (t[44] = Q));
    let $;
    (t[45] !== X || t[46] !== Q
      ? (($ = (0, M.jsxs)(r, { children: [X, Q] })),
        (t[45] = X),
        (t[46] = Q),
        (t[47] = $))
      : ($ = t[47]),
      (q = (0, M.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        children: [
          $,
          l
            ? (0, M.jsxs)(M.Fragment, {
                children: [
                  m == null
                    ? null
                    : (0, M.jsxs)(_, {
                        children: [
                          (0, M.jsx)(`label`, {
                            className: `text-sm font-medium text-default select-none`,
                            htmlFor: D,
                            children: (0, M.jsx)(a, {
                              id: `settings.consumerBilling.businessName`,
                              defaultMessage: `Business name`,
                              description: `Label for the legal business name associated with a tax identification number on billing invoices`,
                            }),
                          }),
                          (0, M.jsx)(C, {
                            id: D,
                            name: `business-name`,
                            autoComplete: `organization`,
                            "aria-required": !0,
                            "aria-invalid": J,
                            "aria-describedby": J ? N : void 0,
                            disabled: f,
                            value: m.value,
                            onChange: (e) => m.onChange(e.target.value),
                          }),
                          J
                            ? (0, M.jsx)(`p`, {
                                id: N,
                                role: `alert`,
                                className: `text-sm text-danger`,
                                children: (0, M.jsx)(a, {
                                  id: `settings.consumerBilling.businessNameRequired`,
                                  defaultMessage: `Business name is required`,
                                  description: `Validation when tax identification is enabled but the legal business name for billing invoices is empty`,
                                }),
                              })
                            : null,
                        ],
                      }),
                  (0, M.jsxs)(_, {
                    children: [
                      (0, M.jsx)(`label`, {
                        className: `text-sm font-medium text-default select-none`,
                        htmlFor: x,
                        children: (0, M.jsx)(a, {
                          id: `settings.consumerBilling.taxTypeLabel`,
                          defaultMessage: `Tax type`,
                          description: `Label for the tax identification scheme selector in the consumer billing-information editor`,
                        }),
                      }),
                      (0, M.jsx)(w, {
                        portalContainer: B,
                        disabled: f,
                        open: I,
                        onOpenChange: (e) => {
                          (L(e), e && z(``));
                        },
                        contentClassName: `w-[var(--radix-popover-trigger-width)]`,
                        contentMaxHeight: `tall`,
                        triggerButton: (0, M.jsxs)(i, {
                          id: x,
                          ref: (e) =>
                            V(
                              e?.closest(`[data-stripe-checkout-dialog]`) ??
                                null,
                            ),
                          type: `button`,
                          color: `outline`,
                          size: `dialog`,
                          radius: `small`,
                          className: `w-full justify-between`,
                          role: `combobox`,
                          "aria-label": W,
                          "aria-expanded": I,
                          "aria-haspopup": `listbox`,
                          "aria-controls": I ? S : void 0,
                          "aria-invalid": A,
                          "aria-describedby": A ? P : void 0,
                          disabled: f,
                          children: [
                            (0, M.jsx)(`span`, {
                              className: `truncate`,
                              children: o == null ? W : k(o.type),
                            }),
                            (0, M.jsx)(g, {}),
                          ],
                        }),
                        children: (0, M.jsxs)(T.Root, {
                          label: W,
                          children: [
                            (0, M.jsx)(T.Input, {
                              "aria-label": K,
                              placeholder: K,
                              value: R,
                              onValueChange: z,
                            }),
                            (0, M.jsxs)(T.List, {
                              id: S,
                              children: [
                                u.map((e) =>
                                  (0, M.jsx)(
                                    T.Item,
                                    {
                                      value: e.type,
                                      rightIcon:
                                        e.type === o?.type
                                          ? (0, M.jsx)(c, {})
                                          : void 0,
                                      onSelect: () => {
                                        (v({
                                          type: e.stripe_type,
                                          country: e.country,
                                          country_specific_type: e.type,
                                          value: s?.value ?? ``,
                                        }),
                                          L(!1));
                                      },
                                      children: (0, M.jsxs)(`div`, {
                                        className: `flex flex-col gap-0.5`,
                                        children: [
                                          (0, M.jsx)(`span`, {
                                            className: `font-medium`,
                                            children: k(e.type),
                                          }),
                                          (0, M.jsx)(`span`, {
                                            className: `text-secondary`,
                                            children: e.description,
                                          }),
                                        ],
                                      }),
                                    },
                                    e.type,
                                  ),
                                ),
                                u.length === 0
                                  ? (0, M.jsx)(`p`, {
                                      role: `status`,
                                      className: `p-3 text-sm text-secondary`,
                                      children: (0, M.jsx)(a, {
                                        id: `settings.consumerBilling.noMatchingTaxTypes`,
                                        defaultMessage: `No matching tax types`,
                                        description: `Empty search result in the consumer billing editor's tax identification scheme selector`,
                                      }),
                                    })
                                  : null,
                              ],
                            }),
                          ],
                        }),
                      }),
                      A
                        ? (0, M.jsx)(`p`, {
                            id: P,
                            role: `alert`,
                            className: `text-sm text-danger`,
                            children: (0, M.jsx)(a, {
                              id: `settings.consumerBilling.taxIdTypeRequired`,
                              defaultMessage: `Please select a tax ID type`,
                              description: `Validation in the consumer billing editor when tax identification is enabled but its scheme is missing`,
                            }),
                          })
                        : null,
                    ],
                  }),
                  (0, M.jsxs)(_, {
                    children: [
                      (0, M.jsx)(`label`, {
                        className: `text-sm font-medium text-default select-none`,
                        htmlFor: E,
                        children: (0, M.jsx)(a, {
                          id: `settings.consumerBilling.taxId`,
                          defaultMessage: `Tax ID`,
                          description: `Label for the business tax identification number on consumer billing invoices`,
                        }),
                      }),
                      (0, M.jsx)(C, {
                        id: E,
                        name: `tax-id`,
                        autoComplete: `off`,
                        "aria-required": !0,
                        "aria-invalid": U,
                        "aria-describedby": U ? F : void 0,
                        disabled: f,
                        value: s?.value ?? ``,
                        placeholder:
                          o?.placeholder ??
                          y.formatMessage({
                            id: `settings.consumerBilling.taxId`,
                            defaultMessage: `Tax ID`,
                            description: `Label for the business tax identification number on consumer billing invoices`,
                          }),
                        onChange: (e) => {
                          let t = o ?? H;
                          v({
                            type: t.stripe_type,
                            country: t.country,
                            country_specific_type: t.type,
                            value: e.target.value,
                          });
                        },
                      }),
                      U
                        ? (0, M.jsx)(`p`, {
                            id: F,
                            role: `alert`,
                            className: `text-sm text-danger`,
                            children: (0, M.jsx)(a, {
                              id: `settings.consumerBilling.taxIdRequired`,
                              defaultMessage: `Tax ID is required`,
                              description: `Validation in the consumer billing editor when tax identification is enabled but its number is empty`,
                            }),
                          })
                        : null,
                    ],
                  }),
                ],
              })
            : null,
        ],
      })),
      (t[4] = n),
      (t[5] = m),
      (t[6] = N),
      (t[7] = D),
      (t[8] = b),
      (t[9] = f),
      (t[10] = l),
      (t[11] = H),
      (t[12] = E),
      (t[13] = y),
      (t[14] = S),
      (t[15] = v),
      (t[16] = h),
      (t[17] = I),
      (t[18] = B),
      (t[19] = R),
      (t[20] = K),
      (t[21] = o),
      (t[22] = p),
      (t[23] = s?.value),
      (t[24] = P),
      (t[25] = x),
      (t[26] = W),
      (t[27] = F),
      (t[28] = q));
  } else q = t[28];
  return q;
}
function O(e, t) {
  return k(e.type).localeCompare(k(t.type));
}
function k(e) {
  switch (e) {
    case `ca_gst_hst`:
      return `CA GST/HST`;
    case `ca_pst_bc`:
      return `CA PST-BC`;
    case `ca_pst_mb`:
      return `CA PST-MB`;
    case `ca_pst_sk`:
      return `CA PST-SK`;
    default:
      return e.replace(`_`, ` `).toUpperCase();
  }
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = v()), (j = m()), o(), s(), x(), E(), p(), b(), S(), (M = h()));
  }))();
}
function P(e) {
  return I.has(e);
}
function F(e, t) {
  let n = new Set(
    t.filter((t) => t.country === e && t.supported).map((e) => e.region),
  );
  return t.filter((e) => n.has(e.region) && e.supported);
}
var I;
function L() {
  return (L = e(() => {
    I = new Set(
      `AE.AM.AT.AU.AZ.BD.BE.BG.BH.CA.CH.CL.CY.CZ.DE.DK.EE.EG.ES.FI.FR.GB.GE.GR.HR.HU.ID.IE.IN.IS.IT.KE.KG.KH.KR.KZ.LI.LT.LU.LV.MA.MD.MT.NG.NL.NO.NZ.PE.PH.PL.PT.RO.SA.SE.SG.SI.SK.TH.TR.TW.TZ.UA.UG.UZ.ZA`.split(
        `.`,
      ),
    );
  }))();
}
function R(e, r) {
  let i = t(n(), B).safeParse(r);
  return !P(e) || !i.success ? [] : F(e, Object.values(i.data));
}
function z(e, t, n) {
  return (
    (t == null
      ? void 0
      : (e.find((e) => e.type === t.country_specific_type) ??
        e.find(
          (e) => e.stripe_type === t.type && e.country === (t.country ?? n),
        ))) ??
    e.find((e) => e.country === n) ??
    e[0]
  );
}
var B;
function V() {
  return (V = e(() => {
    (L(),
      y(),
      (B = l({
        type: n(),
        stripe_type: n(),
        country: n(),
        region: n(),
        supported: f(),
        description: n(),
        placeholder: n()
          .nullish()
          .transform((e) => e ?? void 0),
      })));
  }))();
}
export { N as a, D as i, R as n, V as r, z as t };
//# sourceMappingURL=tax-types-36740eb04fe5.js.map
