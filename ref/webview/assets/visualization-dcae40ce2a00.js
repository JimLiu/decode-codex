import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { i as u, o as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { i as b, n as x, r as S } from "./model-715993df7e45.js";
var C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (t(),
      i(),
      m(),
      v(),
      u(),
      c(),
      g(),
      b(),
      (C = r()),
      (w = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 3,
          useGrouping: !1,
        })),
      (T = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (E = (e, t) => Math.round(e * 10 ** t) / 10 ** t),
      (D = (e, t, n) =>
        Math.abs(e - E(e, 3)) < 1e-9 &&
        Math.abs(t - E(t, 2)) < 1e-9 &&
        Math.abs(n - E(n, 2)) < 1e-9
          ? `=`
          : `\\approx`),
      (O = ({ values: e, presentationMode: t }) => {
        let r = n(),
          {
            loweringKpa: i,
            purePressureKpa: a,
            soluteFraction: o,
            solutionPressureKpa: s,
            solventFraction: c,
          } = S(e),
          u = t === `thumbnail`,
          f = r.formatMessage(
            {
              id: `learningBlock.vaporPressureLowering.graphAria`,
              defaultMessage: `Ideal Raoult's-law plot at fixed temperature. Solvent mole fraction {solvent}, nonvolatile-solute mole fraction {solute}, solution vapor pressure {solutionCount, plural, one {{solution} kilopascal} other {{solution} kilopascals}}, pure-solvent vapor pressure {pureCount, plural, one {{pure} kilopascal} other {{pure} kilopascals}}, lowering {loweringCount, plural, one {{lowering} kilopascal} other {{lowering} kilopascals}}. Only the solvent contributes vapor pressure; the full composition line is an ideal extrapolation.`,
            },
            {
              solutionCount: d(s, { maximumFractionDigits: 2 }),
              pureCount: d(a, { maximumFractionDigits: 2 }),
              loweringCount: d(i, { maximumFractionDigits: 2 }),
              solvent: w(r, c),
              solute: w(r, o),
              solution: T(r, s),
              pure: T(r, a),
              lowering: T(r, i),
            },
          );
        return (0, C.jsxs)(`div`, {
          className: `text-token-text-primary w-full min-w-0`,
          children: [
            u
              ? null
              : (0, C.jsxs)(`div`, {
                  className: `text-token-text-secondary mx-6 mt-2 flex flex-wrap items-center gap-x-3 text-xs`,
                  children: [
                    (0, C.jsx)(`span`, {
                      children: r.formatMessage({
                        id: `learningBlock.vaporPressureLowering.fixedTemperature`,
                        defaultMessage: `Solvent vapor pressure (kPa) · fixed T · ideal extrapolation`,
                      }),
                    }),
                    (0, C.jsxs)(`span`, {
                      className: `text-token-text-primary inline-flex items-center gap-1`,
                      children: [
                        (0, C.jsx)(`span`, {
                          className: `inline-block h-0.5 w-3 rounded-full`,
                          style: {
                            background: `var(--learning-block-color-companion)`,
                          },
                        }),
                        (0, C.jsx)(l, {
                          latex: `P^\\circ_{\\mathrm{solvent}}`,
                        }),
                      ],
                    }),
                  ],
                }),
            (0, C.jsx)(_, {
              presentationMode: t,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: 1, yMin: 0, yMax: a * 1.14 },
                equalScale: !1,
                paddingUnits: 0,
              },
              showCoordinateTooltip: !1,
              series: [
                {
                  kind: `line-segment`,
                  from: { x: 0, y: a },
                  to: { x: 1, y: a },
                  stroke: `var(--learning-block-color-companion)`,
                  strokeWidth: u ? 3 : 1.5,
                  strokeDasharray: u ? `3 2` : `4 4`,
                },
                {
                  kind: `line-segment`,
                  from: { x: 0, y: 0 },
                  to: { x: 1, y: a },
                  stroke: `var(--learning-block-color-primary)`,
                  strokeWidth: u ? 4 : 3,
                },
                {
                  kind: `line-segment`,
                  from: { x: 0, y: s },
                  to: { x: c, y: s },
                  stroke: `var(--learning-block-color-secondary)`,
                  strokeWidth: u ? 2 : 1.5,
                  strokeDasharray: `3 3`,
                },
                {
                  kind: `line-segment`,
                  from: { x: c, y: 0 },
                  to: { x: c, y: s },
                  stroke: `var(--learning-block-color-secondary)`,
                  strokeWidth: u ? 2 : 1.5,
                  strokeDasharray: `3 3`,
                },
                {
                  kind: `line-segment`,
                  from: { x: c, y: s },
                  to: { x: c, y: a },
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: u ? 4.5 : 3,
                },
              ],
              points: [
                {
                  x: c,
                  y: s,
                  appearance: {
                    fill: `var(--learning-block-accent)`,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    strokeWidth: 1.5,
                    radius: 5,
                  },
                },
              ],
              ariaLabel: f,
              xAxisLabel: u
                ? void 0
                : `X_{\\mathrm{solute}}\\;\\leftarrow\\qquad\\rightarrow\\;X_{\\mathrm{solvent}}`,
              xAxisLabelFormat: `katex`,
            }),
          ],
        });
      }),
      (k = ({ values: e, setValues: t }) => {
        let r = n(),
          { soluteFraction: i } = S(e);
        return (0, C.jsx)(o, {
          children: (0, C.jsx)(h, {
            inputs: [
              p(
                `soluteMoleFraction`,
                {
                  ...x,
                  variable: `X_{\\mathrm{solute}}`,
                  variableFormat: `katex`,
                },
                e,
                t,
                {
                  value: i,
                  ...f(r),
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.vaporPressureLowering.soluteControl`,
                    defaultMessage: `Nonvolatile-solute mole fraction`,
                  }),
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.vaporPressureLowering.soluteValue`,
                      defaultMessage: `{value} nonvolatile-solute mole fraction`,
                    },
                    { value: w(r, i) },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = n(),
          {
            loweringKpa: r,
            purePressureKpa: i,
            soluteFraction: o,
            solutionPressureKpa: c,
            solventFraction: l,
          } = S(e),
          u = y(T(t, i)),
          d = y(w(t, l)),
          f = y(w(t, o)),
          p = y(T(t, c)),
          m = y(T(t, r));
        return (0, C.jsxs)(s, {
          children: [
            (0, C.jsx)(a, {
              format: `katex`,
              content: `P_{\\mathrm{solution}}=${d}(${u}\\,\\mathrm{kPa})${D(l, i, c)}${p}\\,\\mathrm{kPa}`,
            }),
            (0, C.jsx)(a, {
              format: `katex`,
              content: `\\Delta P=${f}(${u}\\,\\mathrm{kPa})${D(o, i, r)}${m}\\,\\mathrm{kPa}`,
            }),
          ],
        });
      }));
  }))();
}
j();
export {
  A as VaporPressureLoweringCaption,
  k as VaporPressureLoweringControls,
  O as VaporPressureLoweringVisualization,
};
//# sourceMappingURL=visualization-dcae40ce2a00.js.map
