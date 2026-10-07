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
import { r as ee, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { n as h, t as g } from "./type-7d87631529a2.js";
var _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (g(),
      (_ = 0.008314),
      (v = {
        min: h.parameters.deltaGKilojoulesPerMole.min,
        max: h.parameters.deltaGKilojoulesPerMole.max,
        step: 1,
        defaultValue: h.parameters.deltaGKilojoulesPerMole.defaultValue,
      }),
      (y = (e, t, n) => Math.min(Math.max(e, t), n)),
      (b = (e) => {
        let t =
          typeof e.deltaGKilojoulesPerMole == `number` &&
          Number.isFinite(e.deltaGKilojoulesPerMole)
            ? e.deltaGKilojoulesPerMole
            : v.defaultValue;
        return { deltaGKilojoulesPerMole: y(t, v.min, v.max) };
      }),
      (x = (e) => (e < 0 ? `forward` : e > 0 ? `reverse` : `equilibrium`)),
      (S = (e) => Math.exp(-e / (_ * 298))),
      (C = (e) => (e.includes(`.`) ? e.replace(/\.?0+$/, ``) : e)),
      (w = (e) => {
        let t = Math.floor(Math.log10(e)),
          n = e / 10 ** t;
        return { coefficient: C(n.toFixed(2)), exponent: t };
      }),
      (T = (e) =>
        String(e).replace(
          /[-0-9]/g,
          (e) =>
            ({
              "-": `⁻`,
              0: `⁰`,
              1: `¹`,
              2: `²`,
              3: `³`,
              4: `⁴`,
              5: `⁵`,
              6: `⁶`,
              7: `⁷`,
              8: `⁸`,
              9: `⁹`,
            })[e] ?? e,
        )),
      (E = (e, t) => {
        if (e >= 0.01 && e < 1e3) return t?.(e) ?? C(e.toPrecision(3));
        let { coefficient: n, exponent: r } = w(e);
        return `${t?.(Number(n)) ?? n}×10${T(r)}`;
      }));
  }))();
}
var O,
  k,
  te,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  ne,
  re,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  ie,
  G,
  K,
  q,
  ae,
  J,
  oe,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (O = i()),
      n(),
      c(),
      ee(),
      p(),
      D(),
      (k = a()),
      (te = 400),
      (A = 252),
      (j = 232),
      (M = 200),
      (N = 48),
      (P = 352),
      (F = 40),
      (I = 216),
      (L = 144),
      (ne = 56),
      (re = -20),
      (R = 56),
      (z = 104),
      (B = 296),
      (V = 328),
      (H = 344),
      (U = 6),
      (W = 4),
      (ie = 14),
      (G = 1.8),
      (K = `var(--learning-block-color-primary)`),
      (q = `var(--text-secondary)`),
      (ae = (e) => (e === `equilibrium` ? `var(--text-secondary)` : K)),
      (J = (e, t, n, r, i) =>
        Array.from({ length: i }, (a, o) => {
          let s = (o + 1) / i,
            c = 1 - s;
          return {
            x:
              c ** 3 * e.x +
              3 * c ** 2 * s * t.x +
              3 * c * s ** 2 * n.x +
              s ** 3 * r.x,
            y:
              c ** 3 * e.y +
              3 * c ** 2 * s * t.y +
              3 * c * s ** 2 * n.y +
              s ** 3 * r.y,
          };
        })),
      (oe = ({
        children: e,
        x: t,
        y: n,
        fill: r = `var(--text-primary)`,
        className: i = `text-xs`,
        textAnchor: a = `middle`,
      }) =>
        (0, k.jsx)(`text`, {
          className: i,
          x: t,
          y: n,
          fill: r,
          textAnchor: a,
          dominantBaseline: `middle`,
          children: e,
        })),
      (Y = ({
        children: e,
        x: t,
        y: n,
        width: r,
        height: i,
        fill: a = `var(--text-primary)`,
        className: o = `text-xs`,
        transform: s,
      }) =>
        (0, k.jsx)(`foreignObject`, {
          x: t - r / 2,
          y: n - i / 2,
          width: r,
          height: i,
          transform: s,
          children: (0, k.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center text-center`,
            children: (0, k.jsx)(`span`, {
              className: o,
              style: { color: a, overflowWrap: `anywhere` },
              children: e,
            }),
          }),
        })),
      (X = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = (e) =>
            n.formatNumber(Object.is(e, -0) ? 0 : e, {
              maximumFractionDigits: 15,
              signDisplay: `exceptZero`,
              useGrouping: !1,
            }),
          a = (e) =>
            E(e, (e) =>
              n.formatNumber(e, {
                maximumSignificantDigits: 3,
                useGrouping: !1,
              }),
            ),
          o = b(e),
          s = S(o.deltaGKilojoulesPerMole),
          c = x(o.deltaGKilojoulesPerMole),
          u =
            c === `forward`
              ? (0, k.jsx)(t, {
                  id: `learningBlock.gibbsFreeEnergyDiagram.productsFavoredCaption`,
                  defaultMessage: `ΔG° {deltaGKilojoulesPerMole}: products favored (K {equilibriumConstant}).`,
                  values: {
                    deltaGKilojoulesPerMole: i(o.deltaGKilojoulesPerMole),
                    equilibriumConstant: a(s),
                  },
                })
              : c === `reverse`
                ? (0, k.jsx)(t, {
                    id: `learningBlock.gibbsFreeEnergyDiagram.reactantsFavoredCaption`,
                    defaultMessage: `ΔG° {deltaGKilojoulesPerMole}: reactants favored (K {equilibriumConstant}).`,
                    values: {
                      deltaGKilojoulesPerMole: i(o.deltaGKilojoulesPerMole),
                      equilibriumConstant: a(s),
                    },
                  })
                : (0, k.jsx)(t, {
                    id: `learningBlock.gibbsFreeEnergyDiagram.equilibriumCaption`,
                    defaultMessage: `ΔG° {deltaGKilojoulesPerMole}: neither side favored (K {equilibriumConstant}).`,
                    values: {
                      deltaGKilojoulesPerMole: i(o.deltaGKilojoulesPerMole),
                      equilibriumConstant: a(s),
                    },
                  });
        return (0, k.jsx)(d, { children: (0, k.jsx)(l, { children: u }) });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = (e) =>
            i.formatNumber(Object.is(e, -0) ? 0 : e, {
              maximumFractionDigits: 15,
              signDisplay: `exceptZero`,
              useGrouping: !1,
            }),
          s = b(e),
          c = i.formatMessage({
            id: `learningBlock.gibbsFreeEnergyDiagram.deltaGInputLabel`,
            defaultMessage: `Standard reaction Gibbs energy change`,
          }),
          l = i.formatMessage(
            {
              id: `learningBlock.gibbsFreeEnergyDiagram.deltaGInputValue`,
              defaultMessage: `{valueCount, plural, one {{value} kilojoule per mole} other {{value} kilojoules per mole}}`,
            },
            {
              valueCount: s.deltaGKilojoulesPerMole,
              value: a(s.deltaGKilojoulesPerMole),
            },
          );
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.gibbsFreeEnergyDiagram.controlsDescription`,
            defaultMessage: `Adjust the standard Gibbs energy change in kilojoules per mole. The reaction coordinate diagram, spontaneous direction under standard-state conditions, and equilibrium constant at 298 kelvin update together.`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                variable: `\\Delta G^\\circ`,
                variableFormat: `katex`,
                unit: `kJ/mol`,
                min: v.min,
                max: v.max,
                step: v.step,
                value: s.deltaGKilojoulesPerMole,
                ariaLabel: c,
                ariaValueText: l,
                onChange: (e) => {
                  (0, O.startTransition)(() => {
                    n(
                      b({ deltaGKilojoulesPerMole: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (e) =>
            n.formatNumber(Object.is(e, -0) ? 0 : e, {
              maximumFractionDigits: 15,
              signDisplay: `exceptZero`,
              useGrouping: !1,
            }),
          a = (e) =>
            E(e, (e) =>
              n.formatNumber(e, {
                maximumSignificantDigits: 3,
                useGrouping: !1,
              }),
            ),
          o = (0, O.useDeferredValue)(e),
          s = b(o),
          c = x(s.deltaGKilojoulesPerMole),
          l = ae(c),
          u = a(S(s.deltaGKilojoulesPerMole)),
          d = t === `thumbnail`,
          ee = s.deltaGKilojoulesPerMole / v.max,
          f = L - ee * ne,
          p = s.deltaGKilojoulesPerMole !== 0,
          h = Math.min(L, f),
          g = Math.max(L, f),
          _ = g - h >= ie,
          y = (h + g) / 2,
          C = d ? j : A,
          w = n.formatMessage({
            id: `learningBlock.gibbsFreeEnergyDiagram.reactantsLabel`,
            defaultMessage: `Reactants`,
          }),
          T = n.formatMessage({
            id: `learningBlock.gibbsFreeEnergyDiagram.productsLabel`,
            defaultMessage: `Products`,
          }),
          D = n.formatMessage({
            id: `learningBlock.gibbsFreeEnergyDiagram.transitionStateLabel`,
            defaultMessage: `Transition state`,
          }),
          X = n.formatMessage({
            id: `learningBlock.gibbsFreeEnergyDiagram.reactionProgressLabel`,
            defaultMessage: `Reaction progress`,
          }),
          Z = n.formatMessage(
            {
              id: `learningBlock.gibbsFreeEnergyDiagram.gibbsEnergyLabel`,
              defaultMessage: `Gibbs energy, {symbol}`,
            },
            { symbol: `G` },
          ),
          Q =
            c === `forward`
              ? n.formatMessage({
                  id: `learningBlock.gibbsFreeEnergyDiagram.forwardDescription`,
                  defaultMessage: `Under standard-state conditions, the forward reaction is spontaneous.`,
                })
              : c === `reverse`
                ? n.formatMessage({
                    id: `learningBlock.gibbsFreeEnergyDiagram.reverseDescription`,
                    defaultMessage: `Under standard-state conditions, the reverse reaction is spontaneous.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.gibbsFreeEnergyDiagram.noDirectionDescription`,
                    defaultMessage: `Under standard-state conditions, the system is at equilibrium.`,
                  }),
          $ = n.formatMessage(
            {
              id: `learningBlock.gibbsFreeEnergyDiagram.visualizationDescription`,
              defaultMessage: `Reaction coordinate diagram. Standard reaction Gibbs energy change is {deltaGKilojoulesPerMoleCount, plural, one {{deltaGKilojoulesPerMole} kilojoule per mole} other {{deltaGKilojoulesPerMole} kilojoules per mole}}. {endpointDescription} {directionDescription} At {temperature} kelvin, the equilibrium constant is {equilibriumConstant}.`,
            },
            {
              deltaGKilojoulesPerMoleCount: s.deltaGKilojoulesPerMole,
              deltaGKilojoulesPerMole: i(s.deltaGKilojoulesPerMole),
              endpointDescription:
                c === `forward`
                  ? n.formatMessage({
                      id: `learningBlock.gibbsFreeEnergyDiagram.productsLowerDescription`,
                      defaultMessage: `Products are lower in Gibbs energy.`,
                    })
                  : c === `reverse`
                    ? n.formatMessage({
                        id: `learningBlock.gibbsFreeEnergyDiagram.productsHigherDescription`,
                        defaultMessage: `Products are higher in Gibbs energy.`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.gibbsFreeEnergyDiagram.endpointsLevelDescription`,
                        defaultMessage: `Reactants and products are at the same Gibbs energy.`,
                      }),
              directionDescription: Q,
              temperature: 298,
              equilibriumConstant: u,
            },
          ),
          se = { x: 128, y: L },
          ce = { x: M, y: R },
          le = [
            { x: 72, y: L },
            se,
            ...J(se, { x: 152, y: L }, { x: 160, y: R }, ce, 12),
            ...J(ce, { x: 240, y: R }, { x: 248, y: f }, { x: 272, y: f }, 12),
            { x: 328, y: f },
          ];
        return (0, k.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, k.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${te} ${C}`,
            role: `img`,
            "aria-label": $,
            className: `h-full w-full max-w-[520px]`,
            children: [
              (0, k.jsx)(m, {
                from: { x: N, y: I },
                to: { x: P, y: I },
                variant: `solidNeutral`,
                color: `var(--border-heavy)`,
                strokeWidth: 1.4,
              }),
              (0, k.jsx)(m, {
                from: { x: N, y: I },
                to: { x: N, y: F },
                variant: `solidNeutral`,
                color: `var(--border-heavy)`,
                strokeWidth: 1.4,
              }),
              (0, k.jsx)(`g`, {
                "data-reaction-curve": ``,
                children: le.slice(1).map((e, t) =>
                  (0, k.jsx)(
                    m,
                    {
                      "data-reaction-curve-segment": ``,
                      from: le[t],
                      to: e,
                      variant: `solidAccent`,
                      color: K,
                      strokeWidth: d ? 3 : 3.5,
                    },
                    t,
                  ),
                ),
              }),
              (0, k.jsx)(`circle`, { cx: M, cy: R, r: `4`, fill: K }),
              (0, k.jsx)(`circle`, { cx: z, cy: L, r: `4`, fill: K }),
              (0, k.jsx)(`circle`, { cx: B, cy: f, r: `4`, fill: K }),
              p
                ? (0, k.jsxs)(`g`, {
                    "data-energy-measurement": `difference`,
                    children: [
                      (0, k.jsx)(m, {
                        from: { x: V, y: L },
                        to: { x: H, y: L },
                        variant: `guideDashed`,
                        color: l,
                        dashArray: `3 4`,
                        strokeWidth: 1.1,
                        opacity: 0.7,
                      }),
                      (0, k.jsx)(m, {
                        from: { x: V, y: f },
                        to: { x: H, y: f },
                        variant: `guideDashed`,
                        color: l,
                        dashArray: `3 4`,
                        strokeWidth: 1.1,
                        opacity: 0.7,
                      }),
                      _
                        ? (0, k.jsxs)(k.Fragment, {
                            children: [
                              (0, k.jsx)(m, {
                                "data-energy-tip": `upper`,
                                from: { x: H, y },
                                to: { x: H, y: h },
                                variant: `roundedArrowAccent`,
                                color: l,
                                strokeWidth: G,
                                arrowHeadLength: U,
                                arrowHeadHalfWidth: W,
                              }),
                              (0, k.jsx)(m, {
                                "data-energy-tip": `lower`,
                                from: { x: H, y },
                                to: { x: H, y: g },
                                variant: `roundedArrowAccent`,
                                color: l,
                                strokeWidth: G,
                                arrowHeadLength: U,
                                arrowHeadHalfWidth: W,
                              }),
                            ],
                          })
                        : (0, k.jsx)(m, {
                            "data-energy-tip": `upper-lower`,
                            from: { x: H, y: h },
                            to: { x: H, y: g },
                            variant: `cappedNeutral`,
                            color: l,
                            strokeWidth: G,
                            capLength: 8,
                          }),
                    ],
                  })
                : (0, k.jsxs)(`g`, {
                    "data-energy-measurement": `zero`,
                    children: [
                      (0, k.jsx)(m, {
                        from: { x: V, y: L },
                        to: { x: 340, y: L },
                        variant: `guideDashed`,
                        color: l,
                        dashArray: `3 4`,
                        strokeWidth: 1.1,
                        opacity: 0.7,
                      }),
                      (0, k.jsx)(m, {
                        from: { x: 340, y: 140 },
                        to: { x: 348, y: 140 },
                        variant: `solidNeutral`,
                        color: l,
                        strokeWidth: G,
                      }),
                      (0, k.jsx)(m, {
                        from: { x: 340, y: 148 },
                        to: { x: 348, y: 148 },
                        variant: `solidNeutral`,
                        color: l,
                        strokeWidth: G,
                      }),
                    ],
                  }),
              Y({ children: w, x: z, y: 164, width: 88, height: 36, fill: q }),
              Y({
                children: T,
                x: B,
                y: f + re,
                width: 88,
                height: 36,
                fill: q,
              }),
              d
                ? null
                : Y({
                    children: D,
                    x: M,
                    y: 20,
                    width: 128,
                    height: 36,
                    fill: q,
                  }),
              d
                ? null
                : oe({
                    children: `ΔG°`,
                    x: 360,
                    y: (L + f) / 2,
                    fill: l,
                    className: `text-xs font-semibold`,
                    textAnchor: `start`,
                  }),
              d
                ? null
                : (0, k.jsxs)(k.Fragment, {
                    children: [
                      Y({
                        children: X,
                        x: M,
                        y: 232,
                        width: 160,
                        height: 28,
                        fill: q,
                      }),
                      Y({
                        children: Z,
                        x: 20,
                        y: 128,
                        width: 144,
                        height: 28,
                        fill: q,
                        transform: `rotate(-90 20 128)`,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  X as GibbsFreeEnergyCaption,
  Z as GibbsFreeEnergyControls,
  Q as GibbsFreeEnergyVisualization,
};
//# sourceMappingURL=visualization-7da9d38cbd67.js.map
