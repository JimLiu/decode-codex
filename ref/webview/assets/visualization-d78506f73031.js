import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { a as v, i as y, n as b, r as x } from "./model-35b78974597f.js";
var S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (s(),
      r(),
      c(),
      m(),
      f(),
      g(),
      y(),
      (S = a()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-companion)`),
      (T = `var(--text-secondary)`),
      (E = `var(--text-tertiary)`),
      (D = `var(--red-500)`),
      (O = t({
        unemployment: {
          id: `learningBlock.minimumWage.unemployment`,
          defaultMessage: `Unemployment`,
        },
        wageAxis: {
          id: `learningBlock.minimumWage.wageAxis`,
          defaultMessage: `Wage`,
        },
        laborAxis: {
          id: `learningBlock.minimumWage.laborAxis`,
          defaultMessage: `Quantity of labor`,
        },
        wageFloorControl: {
          id: `learningBlock.minimumWage.wageFloorControl`,
          defaultMessage: `Wage floor`,
        },
        bindingCaption: {
          id: `learningBlock.minimumWage.bindingCaption`,
          defaultMessage: `Binding floor: employment is {employment}; unemployment is {gap}`,
        },
        nonbindingCaption: {
          id: `learningBlock.minimumWage.nonbindingCaption`,
          defaultMessage: `Nonbinding floor: employment stays at {employment}`,
        },
        equilibriumCaption: {
          id: `learningBlock.minimumWage.equilibriumCaption`,
          defaultMessage: `At equilibrium: employment stays at {employment}`,
        },
        graphAria: {
          id: `learningBlock.minimumWage.graphAria`,
          defaultMessage: `Labor market graph with a {status} minimum wage at {floor}. Equilibrium wage is {equilibriumWage}, employment is {employment}, and unemployment gap is {gap}.`,
        },
        bindingStatus: {
          id: `learningBlock.minimumWage.bindingStatus`,
          defaultMessage: `binding`,
        },
        nonbindingStatus: {
          id: `learningBlock.minimumWage.nonbindingStatus`,
          defaultMessage: `nonbinding`,
        },
        equilibriumStatus: {
          id: `learningBlock.minimumWage.equilibriumStatus`,
          defaultMessage: `at-equilibrium`,
        },
        wageFloorDescription: {
          id: `learningBlock.minimumWage.wageFloorDescription`,
          defaultMessage: `Change the wage floor to compare the legal wage with equilibrium and see the employment gap.`,
        },
      })),
      (k = (e) => (Number.isInteger(e) ? String(e) : e.toFixed(1))),
      (A = ({ values: e }) => {
        let t = i(),
          n = x(e),
          r =
            n.status === `binding`
              ? O.bindingCaption
              : n.status === `equilibrium`
                ? O.equilibriumCaption
                : O.nonbindingCaption;
        return (0, S.jsx)(d, {
          children: (0, S.jsx)(l, {
            content: t.formatMessage(r, {
              employment: k(n.employment),
              gap: k(n.unemploymentGap),
            }),
          }),
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let r = i(),
          a = v(e),
          s = p(r);
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(n, { ...O.wageFloorDescription }),
          children: (0, S.jsx)(h, {
            inputs: [
              {
                variable: r.formatMessage(O.wageFloorControl),
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.wageFloor,
                ...s,
                onChange: (e) =>
                  t(
                    (t) => v({ ...t, wageFloor: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = v(e),
          a = x(r),
          o = (e) => a.equilibriumWage + (a.equilibriumEmployment - e) * 1.25,
          s = (e) => a.equilibriumWage + (e - a.equilibriumEmployment) * 1.25,
          c = n.formatMessage(
            a.status === `binding`
              ? O.bindingStatus
              : a.status === `equilibrium`
                ? O.equilibriumStatus
                : O.nonbindingStatus,
          ),
          l = [
            {
              x: a.equilibriumEmployment,
              y: a.equilibriumWage,
              variant: `reference`,
              appearance: { fill: E },
            },
          ];
        return (
          a.status === `binding` &&
            l.push(
              { x: a.laborDemanded, y: r.wageFloor, appearance: { fill: T } },
              { x: a.laborSupplied, y: r.wageFloor, appearance: { fill: T } },
            ),
          (0, S.jsx)(_, {
            presentationMode: t,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 12, yMin: 0, yMax: 13 },
              equalScale: !1,
              paddingUnits: 0,
            },
            xAxisLabel: n.formatMessage(O.laborAxis),
            yAxisLabel: n.formatMessage(O.wageAxis),
            showCoordinateTooltip: !1,
            series: [
              {
                kind: `line-segment`,
                from: { x: 1, y: o(1) },
                to: { x: 10, y: o(10) },
                label: `Labor demand`,
                stroke: C,
              },
              {
                kind: `line-segment`,
                from: { x: 1, y: s(1) },
                to: { x: 10, y: s(10) },
                label: `Labor supply`,
                stroke: w,
              },
              {
                kind: `line-segment`,
                from: { x: 0, y: r.wageFloor },
                to: { x: 10, y: r.wageFloor },
                label: `Minimum wage`,
                stroke: T,
              },
            ],
            segments: [
              {
                from: { x: a.equilibriumEmployment, y: 0 },
                to: { x: a.equilibriumEmployment, y: a.equilibriumWage },
                kind: `guide`,
                variant: a.status === `binding` ? `reference` : void 0,
                stroke: E,
              },
              {
                from: { x: 0, y: a.equilibriumWage },
                to: { x: a.equilibriumEmployment, y: a.equilibriumWage },
                kind: `guide`,
                variant: a.status === `binding` ? `reference` : void 0,
                stroke: E,
              },
              ...(a.status === `binding`
                ? [
                    {
                      from: { x: a.laborDemanded, y: 0 },
                      to: { x: a.laborDemanded, y: r.wageFloor },
                      kind: `guide`,
                      stroke: E,
                    },
                    {
                      from: { x: a.laborSupplied, y: 0 },
                      to: { x: a.laborSupplied, y: r.wageFloor },
                      kind: `guide`,
                      stroke: E,
                    },
                    {
                      from: { x: a.laborDemanded, y: r.wageFloor + 0.35 },
                      to: { x: a.laborSupplied, y: r.wageFloor + 0.35 },
                      kind: `measurement`,
                      stroke: D,
                    },
                  ]
                : []),
            ],
            points: l,
            legend: !0,
            ariaLabel: n.formatMessage(O.graphAria, {
              status: c,
              floor: k(r.wageFloor),
              equilibriumWage: k(a.equilibriumWage),
              employment: k(a.employment),
              gap: k(a.unemploymentGap),
            }),
          })
        );
      }));
  }))();
}
N();
export {
  A as MinimumWageCaption,
  j as MinimumWageControls,
  M as MinimumWageVisualization,
};
//# sourceMappingURL=visualization-d78506f73031.js.map
