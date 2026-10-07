import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as g,
  i as _,
  n as v,
  r as y,
  t as b,
} from "./model-9f7763fa34f6.js";
var x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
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
  Y;
function X() {
  return (X = e(() => {
    (s(),
      (x = i()),
      n(),
      c(),
      f(),
      m(),
      _(),
      (S = a()),
      (C = 432),
      (w = 400),
      (T = 160),
      (E = 224),
      (D = 280),
      (O = 2),
      (k = 352),
      (A = [88, 208, 328]),
      (j = `var(--text-primary)`),
      (M = `var(--text-secondary)`),
      (N = `light-dark(var(--red-500), var(--red-300))`),
      (P = ({ x1: e, y1: t, x2: n, y2: r, secondary: i = !1 }) =>
        (0, S.jsx)(h, {
          from: { x: e, y: t },
          to: { x: n, y: r },
          variant: `solidNeutral`,
          strokeWidth: i ? 1.2 : 1.6,
        })),
      (F = ({
        x: e,
        y: t,
        children: n,
        oxygen: r = !1,
        anchor: i = `middle`,
      }) =>
        (0, S.jsx)(`text`, {
          x: e,
          y: t,
          textAnchor: i,
          fill: r ? N : j,
          className: `text-xs`,
          children: n,
        })),
      (I = ({ x: e, y: t }) =>
        (0, S.jsxs)(`g`, {
          "data-chemistry": !0,
          children: [
            (0, S.jsx)(P, { x1: e - 40, y1: t, x2: e - 12, y2: t }),
            (0, S.jsx)(P, { x1: e + 12, y1: t, x2: e + 36, y2: t }),
            (0, S.jsx)(P, { x1: e, y1: t - 12, x2: e, y2: t - 28 }),
            (0, S.jsx)(P, { x1: e, y1: t + 8, x2: e, y2: t + 24 }),
            (0, S.jsx)(F, {
              x: e - 44,
              y: t + 4,
              anchor: `end`,
              children: `CH₃`,
            }),
            (0, S.jsx)(F, { x: e, y: t + 4, children: `C` }),
            (0, S.jsx)(F, {
              x: e + 40,
              y: t + 4,
              oxygen: !0,
              anchor: `start`,
              children: `OH`,
            }),
            (0, S.jsx)(F, { x: e, y: t - 32, children: `H` }),
            (0, S.jsx)(F, { x: e, y: t + 40, children: `H` }),
          ],
        })),
      (L = ({ x: e, y: t }) =>
        (0, S.jsxs)(`g`, {
          "data-chemistry": !0,
          children: [
            (0, S.jsx)(P, { x1: e - 40, y1: t, x2: e - 12, y2: t }),
            (0, S.jsx)(P, { x1: e + 12, y1: t, x2: e + 36, y2: t }),
            (0, S.jsx)(P, { x1: e, y1: t - 12, x2: e, y2: t - 28 }),
            (0, S.jsx)(P, { x1: e, y1: t + 8, x2: e, y2: t + 24 }),
            (0, S.jsx)(F, {
              x: e - 44,
              y: t + 4,
              anchor: `end`,
              children: `CH₃`,
            }),
            (0, S.jsx)(F, { x: e, y: t + 4, children: `C` }),
            (0, S.jsx)(F, {
              x: e + 40,
              y: t + 4,
              oxygen: !0,
              anchor: `start`,
              children: `OH`,
            }),
            (0, S.jsx)(F, { x: e, y: t - 32, children: `CH₃` }),
            (0, S.jsx)(F, { x: e, y: t + 40, children: `H` }),
          ],
        })),
      (R = ({ x: e, y: t }) =>
        (0, S.jsxs)(`g`, {
          "data-chemistry": !0,
          children: [
            (0, S.jsx)(P, { x1: e - 40, y1: t, x2: e - 12, y2: t }),
            (0, S.jsx)(P, { x1: e + 12, y1: t, x2: e + 36, y2: t }),
            (0, S.jsx)(P, { x1: e, y1: t - 12, x2: e, y2: t - 28 }),
            (0, S.jsx)(P, { x1: e, y1: t + 8, x2: e, y2: t + 24 }),
            (0, S.jsx)(F, {
              x: e - 44,
              y: t + 4,
              anchor: `end`,
              children: `CH₃`,
            }),
            (0, S.jsx)(F, { x: e, y: t + 4, children: `C` }),
            (0, S.jsx)(F, {
              x: e + 40,
              y: t + 4,
              oxygen: !0,
              anchor: `start`,
              children: `OH`,
            }),
            (0, S.jsx)(F, { x: e, y: t - 32, children: `CH₃` }),
            (0, S.jsx)(F, { x: e, y: t + 40, children: `CH₃` }),
          ],
        })),
      (z = ({ x: e, y: t, kind: n }) =>
        (0, S.jsxs)(`g`, {
          "data-chemistry": !0,
          children: [
            (0, S.jsx)(P, { x1: e - 40, y1: t + 8, x2: e - 12, y2: t }),
            (0, S.jsx)(P, { x1: e - 4, y1: t - 12, x2: e - 4, y2: t - 28 }),
            (0, S.jsx)(P, {
              x1: e + 4,
              y1: t - 12,
              x2: e + 4,
              y2: t - 28,
              secondary: !0,
            }),
            (0, S.jsx)(P, { x1: e + 12, y1: t, x2: e + 36, y2: t + 8 }),
            (0, S.jsx)(F, {
              x: e - 44,
              y: t + 16,
              anchor: `end`,
              children: `CH₃`,
            }),
            (0, S.jsx)(F, { x: e, y: t + 4, children: `C` }),
            (0, S.jsx)(F, { x: e, y: t - 32, oxygen: !0, children: `O` }),
            (0, S.jsx)(F, {
              x: e + 40,
              y: t + 16,
              anchor: `start`,
              children: n === `aldehyde` ? `H` : `CH₃`,
            }),
          ],
        })),
      (B = ({ x: e, y: t }) =>
        (0, S.jsxs)(`g`, {
          "data-chemistry": !0,
          children: [
            (0, S.jsx)(P, { x1: e - 40, y1: t + 8, x2: e - 12, y2: t }),
            (0, S.jsx)(P, { x1: e - 4, y1: t - 12, x2: e - 4, y2: t - 28 }),
            (0, S.jsx)(P, {
              x1: e + 4,
              y1: t - 12,
              x2: e + 4,
              y2: t - 28,
              secondary: !0,
            }),
            (0, S.jsx)(P, { x1: e + 12, y1: t, x2: e + 36, y2: t + 8 }),
            (0, S.jsx)(F, {
              x: e - 44,
              y: t + 16,
              anchor: `end`,
              children: `CH₃`,
            }),
            (0, S.jsx)(F, { x: e, y: t + 4, children: `C` }),
            (0, S.jsx)(F, { x: e, y: t - 32, oxygen: !0, children: `O` }),
            (0, S.jsx)(F, {
              x: e + 40,
              y: t + 16,
              oxygen: !0,
              anchor: `start`,
              children: `OH`,
            }),
          ],
        })),
      (V = ({
        x: e,
        y: t,
        width: n,
        height: r,
        text: i,
        color: a,
        emphasized: o = !1,
        region: s,
      }) =>
        (0, S.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, S.jsx)(`div`, {
            "data-i18n-region": s,
            className: `flex h-full w-full items-center justify-center overflow-hidden text-center leading-tight`,
            style: { color: a, overflowWrap: `anywhere` },
            children: (0, S.jsx)(`span`, {
              className: o ? `text-xs font-semibold` : `text-xs`,
              children: i,
            }),
          }),
        })),
      (H = ({ y: e, label: t }) =>
        (0, S.jsx)(V, {
          x: 4,
          y: e - 24,
          width: 80,
          height: 48,
          text: t,
          color: M,
          region: `alcohol-class`,
        })),
      (U = ({ y: e, label: t, centered: n = !1 }) =>
        (0, S.jsx)(V, {
          x: 288,
          y: n ? e - 20 : e + 28,
          width: 128,
          height: n ? 40 : 32,
          text: t,
          color: j,
          emphasized: !0,
          region: `oxidation-product`,
        })),
      (W = ({ y: e, blocked: t = !1 }) =>
        (0, S.jsxs)(`g`, {
          "data-chemistry": !0,
          children: [
            (0, S.jsx)(h, {
              from: { x: E, y: e },
              to: { x: D, y: e },
              variant: t ? `solidNeutral` : `roundedArrowAccent`,
              strokeWidth: O,
              opacity: t ? 0.55 : 1,
            }),
            t
              ? (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(h, {
                      from: { x: 244, y: e - 8 },
                      to: { x: 260, y: e + 8 },
                      variant: `solidNeutral`,
                      color: N,
                      strokeWidth: O,
                    }),
                    (0, S.jsx)(h, {
                      from: { x: 260, y: e - 8 },
                      to: { x: 244, y: e + 8 },
                      variant: `solidNeutral`,
                      color: N,
                      strokeWidth: O,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (G = (e) => (e === `dess_martin` ? `DMP` : `Jones`)),
      (K = (e, t) =>
        t === `dess_martin`
          ? e.formatMessage({
              id: `learningBlock.alcoholOxidationProducts.conditions.dessMartinAria`,
              defaultMessage: `Dess-Martin periodinane`,
            })
          : e.formatMessage({
              id: `learningBlock.alcoholOxidationProducts.conditions.jonesReagentAria`,
              defaultMessage: `Jones reagent`,
            })),
      (q = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = g(e),
          a = v.indexOf(i.oxidationConditions),
          s = n.formatMessage({
            id: `learningBlock.alcoholOxidationProducts.controls.conditionsLabel`,
            defaultMessage: `Conditions`,
          });
        return (0, S.jsx)(u, {
          children: (0, S.jsx)(p, {
            inputs: [
              {
                ariaLabel: s,
                min: 0,
                max: v.length - 1,
                step: 1,
                value: a,
                options: v.map((e, t) => ({
                  value: t,
                  label: G(e),
                  ariaLabel: K(n, e),
                })),
                onChange: (e) => {
                  let n = v[Math.round(e)] ?? b;
                  (0, x.startTransition)(() => {
                    t(
                      (e) => g({ ...e, oxidationConditions: n }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (J = ({ values: e }) => {
        "use forget";
        let n = g(e);
        return (0, S.jsx)(d, {
          children: (0, S.jsx)(l, {
            children:
              n.oxidationConditions === `dess_martin`
                ? (0, S.jsx)(t, {
                    id: `learningBlock.alcoholOxidationProducts.caption.dessMartin`,
                    defaultMessage: `With Dess–Martin periodinane, a primary alcohol forms an aldehyde, a secondary alcohol forms a ketone, and a tertiary alcohol does not react.`,
                  })
                : (0, S.jsx)(t, {
                    id: `learningBlock.alcoholOxidationProducts.caption.jonesReagent`,
                    defaultMessage: `With Jones reagent, a primary alcohol forms a carboxylic acid, a secondary alcohol forms a ketone, and a tertiary alcohol does not react.`,
                  }),
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = g((0, x.useDeferredValue)(e)),
          a = y(i),
          o = t === `thumbnail`,
          s = n.formatMessage({
            id: `learningBlock.alcoholOxidationProducts.class.primary`,
            defaultMessage: `Primary alcohol`,
          }),
          c = n.formatMessage({
            id: `learningBlock.alcoholOxidationProducts.class.secondary`,
            defaultMessage: `Secondary alcohol`,
          }),
          l = n.formatMessage({
            id: `learningBlock.alcoholOxidationProducts.class.tertiary`,
            defaultMessage: `Tertiary alcohol`,
          }),
          u = n.formatMessage({
            id: `learningBlock.alcoholOxidationProducts.product.aldehyde`,
            defaultMessage: `Aldehyde`,
          }),
          d = n.formatMessage({
            id: `learningBlock.alcoholOxidationProducts.product.carboxylicAcid`,
            defaultMessage: `Carboxylic acid`,
          }),
          f = n.formatMessage({
            id: `learningBlock.alcoholOxidationProducts.product.ketone`,
            defaultMessage: `Ketone`,
          }),
          p = n.formatMessage({
            id: `learningBlock.alcoholOxidationProducts.product.noOxidation`,
            defaultMessage: `No reaction`,
          }),
          m = n.formatMessage(
            {
              id: `learningBlock.alcoholOxidationProducts.visualizationAriaLabel`,
              defaultMessage: `{conditions} oxidation comparison. Primary alcohol forms {primaryProduct}. Secondary alcohol forms a ketone. Tertiary alcohol does not react under these conditions.`,
            },
            {
              conditions: K(n, i.oxidationConditions),
              primaryProduct: a.primary === `aldehyde` ? u : d,
            },
          );
        return (0, S.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, S.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${C} ${w}`,
            role: `img`,
            "aria-label": m,
            className: o
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[440px] max-w-[480px]`,
            children: [
              o ? null : (0, S.jsx)(H, { y: A[0], label: s }),
              (0, S.jsx)(I, { x: T, y: A[0] }),
              (0, S.jsx)(W, { y: A[0] }),
              a.primary === `aldehyde`
                ? (0, S.jsx)(z, { x: k, y: A[0], kind: `aldehyde` })
                : (0, S.jsx)(B, { x: k, y: A[0] }),
              o
                ? null
                : (0, S.jsx)(U, {
                    y: A[0],
                    label: a.primary === `aldehyde` ? u : d,
                  }),
              o ? null : (0, S.jsx)(H, { y: A[1], label: c }),
              (0, S.jsx)(L, { x: T, y: A[1] }),
              (0, S.jsx)(W, { y: A[1] }),
              (0, S.jsx)(z, { x: k, y: A[1], kind: `ketone` }),
              o ? null : (0, S.jsx)(U, { y: A[1], label: f }),
              o ? null : (0, S.jsx)(H, { y: A[2], label: l }),
              (0, S.jsx)(R, { x: T, y: A[2] }),
              (0, S.jsx)(W, { y: A[2], blocked: !0 }),
              o ? null : (0, S.jsx)(U, { y: A[2], label: p, centered: !0 }),
            ],
          }),
        });
      }));
  }))();
}
X();
export {
  J as AlcoholOxidationProductsCaption,
  q as AlcoholOxidationProductsControls,
  Y as AlcoholOxidationProductsVisualization,
};
//# sourceMappingURL=visualization-ab851ca49ed5.js.map
