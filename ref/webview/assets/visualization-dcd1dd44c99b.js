import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, i as l, r as u } from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { n as h, t as ee } from "./type-99cca3d49ce0.js";
var g, _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (ee(),
      (g = h.parameters.donorType.allowedValues),
      (_ = h.parameters.recipientType.allowedValues),
      (v = {
        donorType: h.parameters.donorType.defaultValue,
        recipientType: h.parameters.recipientType.defaultValue,
      }),
      (y = {
        "O-": {
          abo: `O`,
          rhdPositive: !1,
          antigens: [],
          antibodies: [`anti-A`, `anti-B`],
        },
        "O+": {
          abo: `O`,
          rhdPositive: !0,
          antigens: [`D`],
          antibodies: [`anti-A`, `anti-B`],
        },
        "A-": {
          abo: `A`,
          rhdPositive: !1,
          antigens: [`A`],
          antibodies: [`anti-B`],
        },
        "A+": {
          abo: `A`,
          rhdPositive: !0,
          antigens: [`A`, `D`],
          antibodies: [`anti-B`],
        },
        "B-": {
          abo: `B`,
          rhdPositive: !1,
          antigens: [`B`],
          antibodies: [`anti-A`],
        },
        "B+": {
          abo: `B`,
          rhdPositive: !0,
          antigens: [`B`, `D`],
          antibodies: [`anti-A`],
        },
        "AB-": {
          abo: `AB`,
          rhdPositive: !1,
          antigens: [`A`, `B`],
          antibodies: [],
        },
        "AB+": {
          abo: `AB`,
          rhdPositive: !0,
          antigens: [`A`, `B`, `D`],
          antibodies: [],
        },
      }),
      (b = (e, t) => typeof e == `string` && t.includes(e)),
      (x = (e) => ({
        donorType: b(e.donorType, g) ? e.donorType : v.donorType,
        recipientType: b(e.recipientType, _)
          ? e.recipientType
          : v.recipientType,
      })),
      (S = (e) => y[e]),
      (C = (e, t) => {
        let n = [];
        return (
          e.antigens.includes(`A`) &&
            t.antibodies.includes(`anti-A`) &&
            n.push(`A`),
          e.antigens.includes(`B`) &&
            t.antibodies.includes(`anti-B`) &&
            n.push(`B`),
          n
        );
      }),
      (w = (e, t) => {
        let n = S(e),
          r = S(t);
        return C(n, r).length === 0 && !(n.rhdPositive && !r.rhdPositive);
      }),
      (T = (e, t) =>
        e && t
          ? `abo-incompatible-rhd-mismatch`
          : e
            ? `abo-incompatible`
            : t
              ? `rhd-mismatch`
              : `compatible`),
      (E = (e) => {
        let t = x(e),
          n = S(t.donorType),
          r = S(t.recipientType),
          i = C(n, r),
          a = n.rhdPositive && !r.rhdPositive,
          o = T(i.length > 0, a);
        return {
          values: t,
          donor: n,
          recipient: r,
          aboConflicts: i,
          rhdMismatch: a,
          result: o,
          compatible: o === `compatible`,
          compatibleRecipientTypes: _.filter((e) => w(t.donorType, e)),
        };
      }));
  }))();
}
var O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $;
function te() {
  return (te = e(() => {
    (s(),
      (O = i()),
      n(),
      c(),
      d(),
      p(),
      D(),
      (k = a()),
      (A = `var(--text-primary, #0d0d0d)`),
      (j = `var(--text-secondary, #5d5d5d)`),
      (M = `var(--red-500, #e02e2a)`),
      (N = `var(--red-700, #a51d1a)`),
      (P = `var(--blue-500, #0077d9)`),
      (F = `var(--purple-500, #7b5cff)`),
      (I = `var(--orange-500, #e86e00)`),
      (L = [`O`, `A`, `B`, `AB`]),
      (R = [
        { value: 0, label: `−` },
        { value: 1, label: `+` },
      ]),
      (z = (e) => e),
      (B = (e, t) =>
        t === `anti-A`
          ? e.formatMessage({
              id: `learningBlock.aboRhTransfusion.antibody.antiA`,
              defaultMessage: `anti-A`,
            })
          : e.formatMessage({
              id: `learningBlock.aboRhTransfusion.antibody.antiB`,
              defaultMessage: `anti-B`,
            })),
      (V = (e, t) =>
        new Intl.ListFormat(e.locale, {
          style: `long`,
          type: `conjunction`,
        }).format(t)),
      (H = (e, t) => `${e}${t ? `+` : `-`}`),
      (U = (e) =>
        `${e === `compatible` ? `text-green-700 dark:text-green-400` : e === `rhd-mismatch` ? `text-orange-700 dark:text-orange-400` : `text-red-700 dark:text-red-400`} transition-colors duration-200`),
      (W = (e, t) => {
        switch (t) {
          case `compatible`:
            return e.formatMessage({
              id: `learningBlock.aboRhTransfusion.result.compatible`,
              defaultMessage: `Compatible in this model`,
            });
          case `abo-incompatible`:
            return e.formatMessage({
              id: `learningBlock.aboRhTransfusion.result.incompatible`,
              defaultMessage: `ABO incompatible`,
            });
          case `rhd-mismatch`:
            return e.formatMessage({
              id: `learningBlock.aboRhTransfusion.result.rhdMismatch`,
              defaultMessage: `RhD mismatch`,
            });
          case `abo-incompatible-rhd-mismatch`:
            return e.formatMessage({
              id: `learningBlock.aboRhTransfusion.result.aboAndRhdMismatch`,
              defaultMessage: `ABO incompatible; RhD mismatch`,
            });
          default:
            return t;
        }
      }),
      (G = (e, t) =>
        t.compatible
          ? t.donor.antigens.length === 0
            ? e.formatMessage({
                id: `learningBlock.aboRhTransfusion.explanation.compatibleNoAntigens`,
                defaultMessage: `Within this model, these donor cells carry no A, B, or D antigens.`,
              })
            : e.formatMessage(
                {
                  id: `learningBlock.aboRhTransfusion.explanation.compatible`,
                  defaultMessage: `The recipient has no modeled antibodies that target the donor's {antigens} antigens, and there is no RhD-positive to RhD-negative mismatch.`,
                },
                { antigens: V(e, t.donor.antigens.map(z)) },
              )
          : [
              t.aboConflicts.length > 0
                ? e.formatMessage(
                    {
                      id: `learningBlock.aboRhTransfusion.explanation.aboConflict`,
                      defaultMessage: `Recipient {antibodies} can bind donor {antigens} antigens, causing red-cell agglutination and hemolysis.`,
                    },
                    {
                      antibodies: V(
                        e,
                        t.aboConflicts.map((t) =>
                          B(e, t === `A` ? `anti-A` : `anti-B`),
                        ),
                      ),
                      antigens: V(e, t.aboConflicts),
                    },
                  )
                : ``,
              t.rhdMismatch
                ? e.formatMessage({
                    id: `learningBlock.aboRhTransfusion.explanation.rhdMismatch`,
                    defaultMessage: `RhD-positive donor cells can stimulate anti-D formation in an RhD-negative recipient or react with existing anti-D.`,
                  })
                : ``,
            ]
              .filter(Boolean)
              .join(` `)),
      (K = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = x(e),
          s = E(a),
          c = i.formatMessage({
            id: `learningBlock.aboRhTransfusion.controls.donorAbo`,
            defaultMessage: `Donor ABO`,
          }),
          d = i.formatMessage({
            id: `learningBlock.aboRhTransfusion.controls.donorRh`,
            defaultMessage: `Donor RhD`,
          }),
          p = i.formatMessage({
            id: `learningBlock.aboRhTransfusion.controls.recipientAbo`,
            defaultMessage: `Recipient ABO`,
          }),
          m = i.formatMessage({
            id: `learningBlock.aboRhTransfusion.controls.recipientRh`,
            defaultMessage: `Recipient RhD`,
          }),
          h = (e) => {
            (0, O.startTransition)(() => {
              n(
                (t) => x({ ...t, ...e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.aboRhTransfusion.controls.description`,
            defaultMessage: `Choose donor and recipient ABO groups and RhD signs. The diagram compares donor A, B, and D antigens with recipient anti-A and anti-B antibodies and identifies an RhD mismatch.`,
          }),
          children: (0, k.jsxs)(`div`, {
            className: `grid gap-4`,
            children: [
              (0, k.jsx)(`section`, {
                children: (0, k.jsx)(f, {
                  inputs: [
                    {
                      variable: c,
                      ariaLabel: c,
                      min: 0,
                      max: L.length - 1,
                      step: 1,
                      value: L.indexOf(s.donor.abo),
                      options: L.map((e, t) => ({ value: t, label: e })),
                      onChange: (e) =>
                        h({
                          donorType: H(
                            L[e] ?? s.donor.abo,
                            s.donor.rhdPositive,
                          ),
                        }),
                    },
                    {
                      variable: d,
                      ariaLabel: d,
                      min: 0,
                      max: 1,
                      step: 1,
                      value: +!!s.donor.rhdPositive,
                      options: R,
                      onChange: (e) =>
                        h({ donorType: H(s.donor.abo, e === 1) }),
                    },
                  ],
                }),
              }),
              (0, k.jsx)(l, {}),
              (0, k.jsx)(`section`, {
                children: (0, k.jsx)(f, {
                  inputs: [
                    {
                      variable: p,
                      ariaLabel: p,
                      min: 0,
                      max: L.length - 1,
                      step: 1,
                      value: L.indexOf(s.recipient.abo),
                      options: L.map((e, t) => ({ value: t, label: e })),
                      onChange: (e) =>
                        h({
                          recipientType: H(
                            L[e] ?? s.recipient.abo,
                            s.recipient.rhdPositive,
                          ),
                        }),
                    },
                    {
                      variable: m,
                      ariaLabel: m,
                      min: 0,
                      max: 1,
                      step: 1,
                      value: +!!s.recipient.rhdPositive,
                      options: R,
                      onChange: (e) =>
                        h({ recipientType: H(s.recipient.abo, e === 1) }),
                    },
                  ],
                }),
              }),
            ],
          }),
        });
      }),
      (q = ({ antigen: e, x: t, y: n }) => {
        let r = e === `A` ? P : e === `B` ? F : I,
          i = e === `D` ? `D` : e;
        return (0, k.jsxs)(`g`, {
          transform: `translate(${t} ${n})`,
          "aria-hidden": `true`,
          children: [
            e === `A`
              ? (0, k.jsx)(`path`, { d: `M0 -9 L8 6 L-8 6 Z`, fill: r })
              : e === `B`
                ? (0, k.jsx)(`rect`, {
                    x: `-7`,
                    y: `-7`,
                    width: `14`,
                    height: `14`,
                    rx: `2`,
                    transform: `rotate(45)`,
                    fill: r,
                  })
                : (0, k.jsx)(`circle`, { r: `8`, fill: r }),
            (0, k.jsx)(`text`, {
              x: `0`,
              y: `4`,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: e === `D` ? `#2b1200` : `#ffffff`,
              children: i,
            }),
          ],
        });
      }),
      (J = ({ antibody: e, x: t, y: n }) => {
        let i = r(),
          a = e === `anti-A` ? P : F;
        return (0, k.jsxs)(`g`, {
          transform: `translate(${t} ${n})`,
          "data-antibody": e,
          children: [
            (0, k.jsx)(m, {
              from: { x: 0, y: 18 },
              to: { x: 0, y: 4 },
              color: a,
              strokeWidth: 4,
            }),
            (0, k.jsx)(m, {
              from: { x: 0, y: 7 },
              to: { x: -9, y: -2 },
              color: a,
              strokeWidth: 4,
            }),
            (0, k.jsx)(m, {
              from: { x: 0, y: 7 },
              to: { x: 9, y: -2 },
              color: a,
              strokeWidth: 4,
            }),
            (0, k.jsx)(`text`, {
              x: `0`,
              y: `32`,
              textAnchor: `middle`,
              className: `text-xs font-semibold`,
              fill: A,
              children: B(i, e),
            }),
          ],
        });
      }),
      (Y = ({
        centerX: e,
        y: t,
        width: n,
        height: r,
        color: i,
        emphasized: a = !1,
        className: o,
        children: s,
        testId: c,
      }) =>
        (0, k.jsx)(`foreignObject`, {
          x: e - n / 2,
          y: t,
          width: n,
          height: r,
          className: o,
          "data-localized-svg-label": c,
          children: (0, k.jsx)(`div`, {
            dir: `auto`,
            className: `flex h-full w-full items-center justify-center text-center leading-tight [overflow-wrap:anywhere] break-words`,
            style: { color: i || void 0 },
            children: (0, k.jsx)(`span`, {
              className: a ? `text-xs font-semibold` : `text-xs`,
              children: s,
            }),
          }),
        })),
      (X = ({ antigens: e, cx: t, cy: n }) =>
        (0, k.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, k.jsx)(`circle`, { cx: t, cy: n, r: `36`, fill: M }),
            (0, k.jsx)(`ellipse`, {
              cx: t,
              cy: n,
              rx: `20`,
              ry: `12`,
              fill: N,
              opacity: `0.55`,
            }),
            e.includes(`A`)
              ? (0, k.jsx)(q, { antigen: `A`, x: t - 24, y: n - 28 })
              : null,
            e.includes(`B`)
              ? (0, k.jsx)(q, { antigen: `B`, x: t + 24, y: n - 28 })
              : null,
            e.includes(`D`)
              ? (0, k.jsx)(q, { antigen: `D`, x: t, y: n + 40 })
              : null,
          ],
        })),
      (Z = ({ result: e }) => {
        let t = e === `compatible`,
          n = e === `abo-incompatible` || e === `abo-incompatible-rhd-mismatch`;
        return (0, k.jsxs)(`g`, {
          "aria-hidden": `true`,
          className: U(e),
          children: [
            (0, k.jsx)(m, {
              from: { x: 132, y: 144 },
              to: { x: t ? 276 : 238, y: 144 },
              variant: t ? `roundedArrowAccent` : `solidAccent`,
              color: `currentColor`,
              strokeWidth: 5,
              arrowHeadLength: 16,
              arrowHeadHalfWidth: 12,
            }),
            t
              ? (0, k.jsx)(k.Fragment, {
                  children: [168, 200, 232].map((e) =>
                    (0, k.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, k.jsx)(`circle`, {
                            cx: e,
                            cy: `144`,
                            r: `7`,
                            fill: M,
                          }),
                          (0, k.jsx)(`ellipse`, {
                            cx: e,
                            cy: `144`,
                            rx: `3.5`,
                            ry: `2.2`,
                            fill: N,
                            opacity: `0.6`,
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                })
              : n
                ? (0, k.jsxs)(k.Fragment, {
                    children: [
                      (0, k.jsx)(`circle`, {
                        cx: `184`,
                        cy: `136`,
                        r: `10`,
                        fill: M,
                      }),
                      (0, k.jsx)(`circle`, {
                        cx: `200`,
                        cy: `148`,
                        r: `10`,
                        fill: M,
                      }),
                      (0, k.jsx)(`circle`, {
                        cx: `216`,
                        cy: `136`,
                        r: `10`,
                        fill: M,
                      }),
                      (0, k.jsx)(m, {
                        from: { x: 240, y: 130 },
                        to: { x: 256, y: 158 },
                        color: `currentColor`,
                        strokeWidth: 5,
                      }),
                      (0, k.jsx)(m, {
                        from: { x: 256, y: 130 },
                        to: { x: 240, y: 158 },
                        color: `currentColor`,
                        strokeWidth: 5,
                      }),
                    ],
                  })
                : (0, k.jsxs)(k.Fragment, {
                    children: [
                      [184, 216].map((e) =>
                        (0, k.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, k.jsx)(`circle`, {
                                cx: e,
                                cy: `144`,
                                r: `8`,
                                fill: M,
                              }),
                              (0, k.jsx)(`ellipse`, {
                                cx: e,
                                cy: `144`,
                                rx: `4`,
                                ry: `2.5`,
                                fill: N,
                                opacity: `0.6`,
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                      (0, k.jsx)(m, {
                        from: { x: 240, y: 130 },
                        to: { x: 256, y: 158 },
                        color: `currentColor`,
                        strokeWidth: 5,
                      }),
                      (0, k.jsx)(m, {
                        from: { x: 256, y: 130 },
                        to: { x: 240, y: 158 },
                        color: `currentColor`,
                        strokeWidth: 5,
                      }),
                    ],
                  }),
          ],
        });
      }),
      (Q = ({ analysis: e, ariaLabel: t }) =>
        (0, k.jsxs)(`svg`, {
          viewBox: `0 0 320 180`,
          className: `h-full w-full ${U(e.result)}`,
          role: `img`,
          "aria-label": t,
          children: [
            (0, k.jsx)(`circle`, { cx: `80`, cy: `88`, r: `36`, fill: M }),
            (0, k.jsx)(`ellipse`, {
              cx: `80`,
              cy: `88`,
              rx: `20`,
              ry: `12`,
              fill: N,
              opacity: `0.55`,
            }),
            (0, k.jsx)(m, {
              from: { x: 120, y: 88 },
              to: { x: 192, y: 88 },
              color: `currentColor`,
              strokeWidth: 5,
            }),
          ],
        })),
      ($ = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, O.useDeferredValue)(e),
          a = E(i),
          o = W(n, a.result),
          s = G(n, a),
          c = n.formatMessage({
            id: `learningBlock.aboRhTransfusion.visualization.donor`,
            defaultMessage: `Donor red cells`,
          }),
          l = n.formatMessage({
            id: `learningBlock.aboRhTransfusion.visualization.recipient`,
            defaultMessage: `Recipient antibodies`,
          }),
          u =
            a.donor.antigens.length > 0
              ? V(n, a.donor.antigens.map(z))
              : n.formatMessage({
                  id: `learningBlock.aboRhTransfusion.antigens.none`,
                  defaultMessage: `no A, B, or D`,
                }),
          d =
            a.recipient.antibodies.length > 0
              ? V(
                  n,
                  a.recipient.antibodies.map((e) => B(n, e)),
                )
              : n.formatMessage({
                  id: `learningBlock.aboRhTransfusion.antibodies.none`,
                  defaultMessage: `no anti-A or anti-B antibodies`,
                }),
          f = n.formatMessage(
            {
              id: `learningBlock.aboRhTransfusion.visualization.description`,
              defaultMessage: `{donorType} donor red cells have {donorAntigens} antigens. The {recipientType} recipient has {recipientAntibodies}. Result: {resultLabel}. {explanation} Other red-cell antigens and crossmatch results are not shown.`,
            },
            {
              donorType: a.values.donorType,
              donorAntigens: u,
              recipientType: a.values.recipientType,
              recipientAntibodies: d,
              resultLabel: o,
              explanation: s,
            },
          );
        if (t === `thumbnail`)
          return (0, k.jsx)(Q, { analysis: a, ariaLabel: f });
        let p = U(a.result),
          m = n.formatMessage({
            id: `learningBlock.aboRhTransfusion.visualization.noAntigens`,
            defaultMessage: `No A, B, or D antigens`,
          }),
          h = n.formatMessage({
            id: `learningBlock.aboRhTransfusion.visualization.noAboAntibodies`,
            defaultMessage: `No anti-A or anti-B`,
          });
        return (0, k.jsx)(`div`, {
          className: `learning-block-wide-safe-spacing flex h-full w-full min-w-0 flex-col justify-center px-6 pt-6 pb-6`,
          children: (0, k.jsxs)(`svg`, {
            viewBox: `0 0 416 232`,
            className: `mx-auto block w-full max-w-[576px]`,
            role: `img`,
            "aria-label": f,
            children: [
              (0, k.jsxs)(Y, {
                centerX: 208,
                y: 2,
                width: 320,
                height: 42,
                emphasized: !0,
                className: p,
                testId: `result`,
                children: [a.compatible ? `✓` : `×`, ` `, o],
              }),
              (0, k.jsx)(Y, {
                centerX: 88,
                y: 48,
                width: 120,
                height: 36,
                color: j,
                testId: `donor-heading`,
                children: c,
              }),
              (0, k.jsx)(`text`, {
                x: `88`,
                y: `96`,
                textAnchor: `middle`,
                className: `text-xs font-semibold`,
                fill: A,
                children: a.values.donorType,
              }),
              (0, k.jsx)(X, { antigens: a.donor.antigens, cx: 88, cy: 152 }),
              a.donor.antigens.length === 0
                ? (0, k.jsx)(Y, {
                    centerX: 88,
                    y: 196,
                    width: 136,
                    height: 34,
                    color: j,
                    testId: `no-antigens`,
                    children: m,
                  })
                : null,
              (0, k.jsx)(`g`, {
                transform: `translate(0 8)`,
                children: (0, k.jsx)(Z, { result: a.result }),
              }),
              (0, k.jsx)(Y, {
                centerX: 328,
                y: 48,
                width: 120,
                height: 36,
                color: j,
                testId: `recipient-heading`,
                children: l,
              }),
              (0, k.jsx)(`text`, {
                x: `328`,
                y: `96`,
                textAnchor: `middle`,
                className: `text-xs font-semibold`,
                fill: A,
                children: a.values.recipientType,
              }),
              a.recipient.antibodies.length === 0
                ? (0, k.jsx)(Y, {
                    centerX: 328,
                    y: 196,
                    width: 136,
                    height: 34,
                    color: j,
                    testId: `no-antibodies`,
                    children: h,
                  })
                : a.recipient.antibodies.map((e) =>
                    (0, k.jsx)(
                      J,
                      { antibody: e, x: e === `anti-A` ? 304 : 352, y: 128 },
                      e,
                    ),
                  ),
            ],
          }),
        });
      }));
  }))();
}
te();
export { K as AboRhTransfusionControls, $ as AboRhTransfusionVisualization };
//# sourceMappingURL=visualization-dcd1dd44c99b.js.map
