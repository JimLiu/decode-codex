import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  t as E,
} from "./model-ebe02413f5a3.js";
var D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (o(),
      n(),
      s(),
      p(),
      h(),
      d(),
      _(),
      y(),
      x(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-accent)`),
      (j = m([
        { value: 1, label: `i = 1` },
        { value: 2, label: `i = 2` },
        { value: 3, label: `i = 3` },
      ])),
      (M = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (N = {
        fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        text: `var(--text-secondary)`,
        divider: `transparent`,
      }),
      (P = (e, t, n = 2) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (F = (e, t) => {
        switch (t) {
          case `benzene`:
            return e.formatMessage({
              id: `learningBlock.freezingPointDepression.solvent.benzene`,
              defaultMessage: `Benzene`,
            });
          case `cyclohexane`:
            return e.formatMessage({
              id: `learningBlock.freezingPointDepression.solvent.cyclohexane`,
              defaultMessage: `Cyclohexane`,
            });
          case `water`:
            return e.formatMessage({
              id: `learningBlock.freezingPointDepression.solvent.water`,
              defaultMessage: `Water`,
            });
        }
      }),
      (I = ({ values: e }) => {
        let n = r(),
          i = T(e),
          a = `im=(${i.particles})(${P(n, i.molality)})=${P(n, i.particleMolality)},\\quad \\Delta T_f=${P(n, i.depressionC)}\\,^\\circ\\mathrm{C},\\quad T_{f,\\mathrm{soln}}=${P(n, i.solutionFreezingC)}\\,^\\circ\\mathrm{C}`;
        return (0, D.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(c, { content: a, format: `katex` }),
            (0, D.jsx)(c, {
              children: (0, D.jsx)(t, {
                id: `learningBlock.freezingPointDepression.caption.context`,
                defaultMessage: `{solvent} · Kf = {constant} °C·kg/mol · {particles, plural, one {# particle/formula unit} other {# particles/formula unit}}`,
                values: {
                  solvent: F(n, i.solvent),
                  constant: P(n, i.cryoscopicConstant),
                  particles: i.particles,
                },
              }),
            }),
          ],
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        let i = r(),
          o = w(e),
          s = f(i);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.freezingPointDepression.controls.description`,
            defaultMessage: `Adjust solute molality and the number of dissolved particles per formula unit. The pure-solvent freezing point stays fixed while the solution freezing point moves lower.`,
          }),
          children: (0, D.jsx)(g, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.freezingPointDepression.controls.molality`,
                  defaultMessage: `Molality · mol/kg solvent`,
                }),
                min: E.min,
                max: E.max,
                step: E.step,
                value: o.molality,
                displayValue: o.molality,
                ...s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.freezingPointDepression.controls.molalityAria`,
                  defaultMessage: `Solute molality in moles per kilogram of solvent`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.freezingPointDepression.controls.molalityValue`,
                    defaultMessage: `{valueCount, plural, one {{value} mole} other {{value} moles}} of solute per kilogram of solvent`,
                  },
                  { value: P(i, o.molality), valueCount: o.molality },
                ),
                onChange: (e) =>
                  n(
                    { ...o, molality: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: C.min,
                max: C.max,
                step: C.step,
                value: o.particles,
                options: j.map((e) => ({
                  ...e,
                  ariaLabel: i.formatMessage(
                    {
                      id: `learningBlock.freezingPointDepression.controls.particleOption`,
                      defaultMessage: `i equals {count}: {count, plural, one {# dissolved particle} other {# dissolved particles}} per solute formula unit`,
                    },
                    { count: e.value },
                  ),
                })),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.freezingPointDepression.controls.particlesAria`,
                  defaultMessage: `Dissolved particles per solute formula unit`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, particles: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = T(e),
          o = S(a),
          s = o.pureVapor.at(-7) ?? o.pureTriple,
          c = o.solutionVapor.at(-7) ?? o.solutionTriple,
          l = a.depressionC > 0,
          u = [
            {
              points: [
                { x: o.xMin, y: o.pressureMax },
                { x: o.solutionTopX, y: o.pressureMax },
                o.solutionTriple,
                ...o.solidBoundary.slice(0, -1).reverse(),
              ],
              fill: `var(--learning-block-color-secondary)`,
              opacity: i ? 0.12 : 0.08,
            },
            {
              points: [
                { x: o.solutionTopX, y: o.pressureMax },
                { x: o.xMax, y: o.pressureMax },
                ...o.solutionVapor.slice().reverse(),
                o.solutionTriple,
              ],
              fill: k,
              opacity: i ? 0.12 : 0.07,
            },
          ],
          d = [
            ...(i
              ? [
                  {
                    from: { x: o.xMin, y: o.fixedPressure },
                    to: { x: o.xMax, y: o.fixedPressure },
                    kind: `guide`,
                    stroke: `var(--text-tertiary)`,
                    strokeDasharray: `3 3`,
                    strokeWidth: 1.2,
                  },
                ]
              : []),
            {
              from: { x: a.solutionFreezingC, y: o.pressureMin },
              to: { x: a.solutionFreezingC, y: o.fixedPressure },
              kind: `guide`,
              stroke: k,
              strokeDasharray: `4 4`,
              strokeWidth: i ? 1.4 : 1.2,
            },
            {
              from: { x: a.pureFreezingC, y: o.pressureMin },
              to: { x: a.pureFreezingC, y: o.fixedPressure },
              kind: `guide`,
              stroke: O,
              strokeDasharray: `4 4`,
              strokeWidth: i ? 1.4 : 1.2,
            },
            ...(l && !i
              ? [
                  {
                    from: { x: a.solutionFreezingC, y: o.fixedPressure + 0.1 },
                    to: { x: a.pureFreezingC, y: o.fixedPressure + 0.1 },
                    kind: `measurement`,
                    stroke: A,
                    strokeWidth: 1.5,
                    label: n.formatMessage(
                      {
                        id: `learningBlock.freezingPointDepression.visual.depression`,
                        defaultMessage: `ΔTf = {value} °C`,
                      },
                      { value: P(n, a.depressionC) },
                    ),
                    labelStyle: `background_text`,
                    labelPlacement: `above`,
                    endMarker: `arrow`,
                  },
                ]
              : []),
          ],
          f = [
            {
              x: a.solutionFreezingC,
              y: o.fixedPressure,
              appearance: {
                fill: k,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.4,
                radius: i ? 3.2 : 4,
              },
            },
            {
              x: a.pureFreezingC,
              y: o.fixedPressure,
              appearance: {
                fill: O,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.4,
                radius: i ? 3.2 : 4,
              },
            },
            ...(i
              ? []
              : [
                  {
                    x: o.xMin + (o.solutionTopX - o.xMin) * 0.42,
                    y: o.fixedPressure - 0.16,
                    label: n.formatMessage({
                      id: `learningBlock.freezingPointDepression.visual.solid`,
                      defaultMessage: `Solid solvent`,
                    }),
                    appearance: M,
                    labelStyle: `background_text`,
                    labelPillColorOverride: N,
                  },
                  {
                    x: o.solutionTopX + (o.xMax - o.solutionTopX) * 0.6,
                    y: o.fixedPressure - 0.13,
                    label: n.formatMessage({
                      id: `learningBlock.freezingPointDepression.visual.liquid`,
                      defaultMessage: `Liquid solution`,
                    }),
                    appearance: M,
                    labelStyle: `background_text`,
                    labelPillColorOverride: N,
                  },
                  {
                    x:
                      o.solutionTriple.x + (o.xMax - o.solutionTriple.x) * 0.83,
                    y: o.pressureMin + 0.08,
                    label: n.formatMessage({
                      id: `learningBlock.freezingPointDepression.visual.gas`,
                      defaultMessage: `Gas`,
                    }),
                    appearance: M,
                    labelStyle: `background_text`,
                    labelPillColorOverride: N,
                  },
                  {
                    x: s.x,
                    y: s.y,
                    label: n.formatMessage({
                      id: `learningBlock.freezingPointDepression.visual.pureBoundary`,
                      defaultMessage: `Pure`,
                    }),
                    labelPosition: `above`,
                    appearance: M,
                    labelStyle: `background_text`,
                    labelPillColorOverride: N,
                  },
                  ...(l
                    ? [
                        {
                          x: c.x,
                          y: c.y,
                          label: n.formatMessage({
                            id: `learningBlock.freezingPointDepression.visual.solutionBoundary`,
                            defaultMessage: `Solution`,
                          }),
                          labelPosition: `below`,
                          appearance: M,
                          labelStyle: `background_text`,
                          labelPillColorOverride: N,
                        },
                      ]
                    : []),
                ]),
          ],
          p = n.formatMessage(
            {
              id: `learningBlock.freezingPointDepression.visual.aria`,
              defaultMessage: `Qualitative pressure-temperature phase diagram for {solvent}. At 1 atmosphere, pure solvent freezes at {pureCount, plural, one {{pure} degree Celsius} other {{pure} degrees Celsius}} and the solution freezes at {solutionCount, plural, one {{solution} degree Celsius} other {{solution} degrees Celsius}}. With {particles} dissolved particles per formula unit and {molalityCount, plural, one {{molality} mole} other {{molality} moles}} of solute per kilogram of solvent, the freezing-point depression is {depressionCount, plural, one {{depression} degree Celsius} other {{depression} degrees Celsius}}; the first solid is solvent.`,
            },
            {
              solvent: F(n, a.solvent),
              pure: P(n, a.pureFreezingC),
              pureCount: a.pureFreezingC,
              solution: P(n, a.solutionFreezingC),
              solutionCount: a.solutionFreezingC,
              particles: a.particles,
              molality: P(n, a.molality),
              molalityCount: a.molality,
              depression: P(n, a.depressionC),
              depressionCount: a.depressionC,
            },
          );
        return (0, D.jsx)(v, {
          ...b(t),
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: o.xMin,
              xMax: o.xMax,
              yMin: o.pressureMin,
              yMax: o.pressureMax,
            },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `solid-gas`,
              kind: `polyline`,
              points: o.sublimation,
              stroke: O,
              strokeWidth: 2.2,
            },
            {
              id: `pure-solid-liquid`,
              kind: `line-segment`,
              from: o.pureTriple,
              to: { x: o.pureTopX, y: o.pressureMax },
              stroke: O,
              strokeWidth: 2.2,
            },
            {
              id: `pure-liquid-vapor`,
              kind: `polyline`,
              points: o.pureVapor,
              stroke: O,
              strokeWidth: 2.2,
            },
            {
              id: `solution-solid-liquid`,
              kind: `line-segment`,
              from: o.solutionTriple,
              to: { x: o.solutionTopX, y: o.pressureMax },
              stroke: k,
              strokeWidth: 2.2,
              strokeDasharray: `6 4`,
            },
            {
              id: `solution-liquid-vapor`,
              kind: `polyline`,
              points: o.solutionVapor,
              stroke: k,
              strokeWidth: 2.2,
              strokeDasharray: `6 4`,
            },
          ],
          polygons: u,
          points: f,
          segments: d,
          annotations: i
            ? []
            : [
                {
                  kind: `horizontalLineWithLabel`,
                  y: o.fixedPressure,
                  line: `dashed`,
                  anchor: `left`,
                  labelStyle: `background_text`,
                  label: n.formatMessage({
                    id: `learningBlock.freezingPointDepression.visual.fixedPressure`,
                    defaultMessage: `1 atm`,
                  }),
                },
                {
                  kind: `frameLabel`,
                  anchor: `left-center`,
                  labelStyle: `background_text`,
                  label: n.formatMessage({
                    id: `learningBlock.freezingPointDepression.visual.pressureAxis`,
                    defaultMessage: `Pressure`,
                  }),
                  rotation: -90,
                },
                {
                  kind: `frameLabel`,
                  anchor: `bottom-center`,
                  labelStyle: `background_text`,
                  label: n.formatMessage({
                    id: `learningBlock.freezingPointDepression.visual.temperatureAxis`,
                    defaultMessage: `Temperature`,
                  }),
                },
              ],
          ariaLabel: p,
          showAxisLabels: !1,
          showCoordinateTooltip: !1,
          seriesStrokeWidthScale: i ? 1.45 : 1,
        });
      }));
  }))();
}
z();
export {
  I as FreezingPointDepressionCaption,
  L as FreezingPointDepressionControls,
  R as FreezingPointDepressionVisualization,
};
//# sourceMappingURL=visualization-44e23bf968f2.js.map
