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
} from "./model-d2117f3b9ac5.js";
var D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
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
      (O = `var(--learning-block-accent)`),
      (k = `var(--learning-block-color-secondary)`),
      (A = `color-mix(in srgb, var(--text-secondary) 82%, transparent)`),
      (j = (e, t) =>
        e > 0 && e < 0.1
          ? { relation: `less`, value: 0.1 }
          : e < t && t - e < 0.1
            ? { relation: `more`, value: t - 0.1 }
            : {
                relation: `exact`,
                value:
                  e < 1 || t - e < 1 ? Math.round(e * 10) / 10 : Math.round(e),
              }),
      (M = (e, t, n) => {
        let r = j(t, n);
        return `${r.relation === `less` ? `<` : r.relation === `more` ? `>` : ``}${e.formatNumber(r.value, { maximumFractionDigits: +!Number.isInteger(r.value), useGrouping: !1 })}\\%`;
      }),
      (N = (e, t, n) => {
        let r = j(t, n),
          i = e.formatNumber(r.value / 100, {
            style: `percent`,
            maximumFractionDigits: +!Number.isInteger(r.value),
          });
        return r.relation === `less`
          ? e.formatMessage(
              {
                id: `learningBlock.doseResponseCurve.response.lessThan`,
                defaultMessage: `less than {value}`,
              },
              { value: i },
            )
          : r.relation === `more`
            ? e.formatMessage(
                {
                  id: `learningBlock.doseResponseCurve.response.moreThan`,
                  defaultMessage: `more than {value}`,
                },
                { value: i },
              )
            : i;
      }),
      (P = (e, t) =>
        e.formatNumber(Math.round(t * 10) / 10, {
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (F = ({ values: e }) => {
        let t = r(),
          n = T(e),
          i =
            n.comparison === 0
              ? t.formatMessage({
                  id: `learningBlock.doseResponseCurve.caption.potency`,
                  defaultMessage: `Drug A is more potent; both reach the same maximum`,
                })
              : n.comparison === 1
                ? t.formatMessage({
                    id: `learningBlock.doseResponseCurve.caption.efficacy`,
                    defaultMessage: `Both are equally potent; Drug A has greater efficacy`,
                  })
                : t.formatMessage({
                    id: `learningBlock.doseResponseCurve.caption.crossed`,
                    defaultMessage: `Drug B is more potent; Drug A has greater efficacy`,
                  });
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, {
              content: `C=10^{${P(t, n.logConcentration)}}\\,\\mathrm{M}:\\quad A\\ ${M(t, n.drugA.response, n.drugA.emax)},\\quad B\\ ${M(t, n.drugB.response, n.drugB.emax)}`,
              format: `katex`,
            }),
            (0, D.jsx)(c, { content: i }),
          ],
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        let i = r(),
          o = w(e),
          s = m([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.doseResponseCurve.controls.potencyShort`,
                defaultMessage: `Potency`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.doseResponseCurve.controls.potencyAria`,
                defaultMessage: `Potency shift: same efficacy, different potency`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.doseResponseCurve.controls.efficacyShort`,
                defaultMessage: `Efficacy`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.doseResponseCurve.controls.efficacyAria`,
                defaultMessage: `Efficacy ceiling: same potency, different efficacy`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.doseResponseCurve.controls.crossedShort`,
                defaultMessage: `Both`,
              }),
              ariaLabel: i.formatMessage({
                id: `learningBlock.doseResponseCurve.controls.crossedAria`,
                defaultMessage: `Crossed comparison: more potent, lower efficacy`,
              }),
            },
          ]);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.doseResponseCurve.controls.description`,
            defaultMessage: `The concentration slider moves the response markers along two graded dose-response curves. The comparison options isolate potency, maximal efficacy, or a crossed case. EC50 is the concentration that produces half of each drug's own maximum, not the fraction of a population responding.`,
          }),
          children: (0, D.jsx)(g, {
            inputs: [
              {
                ...C,
                ...f(i),
                value: o.logConcentration,
                variable: `\\log_{10}(C/\\mathrm{M})`,
                variableFormat: `katex`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.doseResponseCurve.controls.concentrationAria`,
                  defaultMessage: `Log ten drug concentration in molar`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.doseResponseCurve.controls.concentrationValue`,
                    defaultMessage: `10 to the {exponent} molar`,
                  },
                  {
                    exponent: i.formatNumber(o.logConcentration, {
                      maximumFractionDigits: 1,
                      useGrouping: !1,
                    }),
                  },
                ),
                onChange: (e) =>
                  n(
                    { ...o, logConcentration: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ...E,
                value: o.comparison,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.doseResponseCurve.controls.comparisonAria`,
                  defaultMessage: `Dose-response comparison`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, comparison: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = T(e),
          o = a.drugA.ec50Log !== a.drugB.ec50Log,
          s = a.drugA.emax !== a.drugB.emax,
          c = n.formatMessage({
            id: `learningBlock.doseResponseCurve.visualization.halfMaxA`,
            defaultMessage: `EC50 A`,
          }),
          l = n.formatMessage({
            id: `learningBlock.doseResponseCurve.visualization.halfMaxB`,
            defaultMessage: `EC50 B`,
          }),
          u = n.formatMessage({
            id: `learningBlock.doseResponseCurve.visualization.emaxA`,
            defaultMessage: `Emax A`,
          }),
          d = n.formatMessage({
            id: `learningBlock.doseResponseCurve.visualization.emaxB`,
            defaultMessage: `Emax B`,
          }),
          f = n.formatMessage({
            id: `learningBlock.doseResponseCurve.visualization.sharedEmax`,
            defaultMessage: `Emax A + B`,
          }),
          p = [
            {
              from: { x: a.logConcentration, y: 0 },
              to: { x: a.logConcentration, y: 105 },
              kind: `guide`,
              stroke: A,
              strokeWidth: i ? 2 : 1,
              strokeDasharray: i ? `7 5` : `3 4`,
            },
            {
              from: { x: C.min, y: a.drugA.halfMax },
              to: { x: a.drugA.ec50Log, y: a.drugA.halfMax },
              kind: `guide`,
              stroke: O,
              strokeWidth: i ? 2.4 : 1.2,
              strokeDasharray: i ? `7 5` : `4 3`,
            },
            {
              from: { x: a.drugA.ec50Log, y: 0 },
              to: { x: a.drugA.ec50Log, y: a.drugA.halfMax },
              kind: `guide`,
              stroke: O,
              strokeWidth: i ? 2.4 : 1.2,
              strokeDasharray: i ? `7 5` : `4 3`,
            },
            {
              from: { x: a.drugA.ec50Log, y: 5 },
              to: { x: a.drugA.ec50Log, y: 15 },
              stroke: `transparent`,
              strokeWidth: 0,
              label: i ? void 0 : c,
              labelStyle: `foreground_text`,
              labelPlacement:
                a.drugA.ec50Log <= a.drugB.ec50Log ? `left` : `right`,
              labelOffsetPx: 5,
            },
            {
              from: { x: a.drugA.ec50Log + 1.2, y: a.drugA.emax },
              to: { x: C.max, y: a.drugA.emax },
              kind: `guide`,
              stroke: O,
              strokeWidth: i ? 2.4 : 1.1,
              strokeDasharray: i ? `11 5` : `7 4`,
              label: i ? void 0 : s ? u : f,
              labelStyle: `foreground_text`,
              labelPlacement: `above`,
              labelOffsetPx: 4,
            },
            ...(s || o
              ? [
                  {
                    from: { x: C.min, y: a.drugB.halfMax },
                    to: { x: a.drugB.ec50Log, y: a.drugB.halfMax },
                    kind: `guide`,
                    stroke: k,
                    strokeWidth: i ? 2.4 : 1.2,
                    strokeDasharray: i ? `5 4` : `2 3`,
                  },
                  {
                    from: { x: a.drugB.ec50Log, y: 0 },
                    to: { x: a.drugB.ec50Log, y: a.drugB.halfMax },
                    kind: `guide`,
                    stroke: k,
                    strokeWidth: i ? 2.4 : 1.2,
                    strokeDasharray: i ? `5 4` : `2 3`,
                  },
                  {
                    from: { x: a.drugB.ec50Log, y: 5 },
                    to: { x: a.drugB.ec50Log, y: 15 },
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: i ? void 0 : l,
                    labelStyle: `foreground_text`,
                    labelPlacement:
                      a.drugB.ec50Log < a.drugA.ec50Log ? `left` : `right`,
                    labelOffsetPx: 5,
                  },
                ]
              : []),
            ...(s
              ? [
                  {
                    from: { x: a.drugB.ec50Log + 1.2, y: a.drugB.emax },
                    to: { x: C.max, y: a.drugB.emax },
                    kind: `guide`,
                    stroke: k,
                    strokeWidth: i ? 2.4 : 1.1,
                    strokeDasharray: i ? `11 5` : `7 4`,
                    label: i ? void 0 : d,
                    labelStyle: `foreground_text`,
                    labelPlacement: `above`,
                    labelOffsetPx: 4,
                  },
                ]
              : []),
          ];
        return (0, D.jsx)(v, {
          ...b(t),
          wideLayoutWidth: i ? void 0 : `44rem`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: C.min, xMax: C.max, yMin: 0, yMax: 114 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `drug-a`,
              kind: `polyline`,
              points: S(a.drugA.ec50Log, a.drugA.emax),
              stroke: O,
              strokeWidth: i ? 7 : 2.6,
            },
            {
              id: `drug-b`,
              kind: `polyline`,
              points: S(a.drugB.ec50Log, a.drugB.emax),
              stroke: k,
              strokeWidth: i ? 6.5 : 2.4,
            },
          ],
          segments: p,
          points: [
            {
              x: a.logConcentration,
              y: a.drugA.response,
              appearance: {
                fill: O,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 2 : 1.5,
                radius: i ? 7 : 4,
              },
            },
            {
              x: a.logConcentration,
              y: a.drugB.response,
              appearance: {
                fill: k,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 2 : 1.5,
                radius: i ? 7 : 4,
              },
            },
          ],
          ariaLabel: n.formatMessage(
            {
              id: `learningBlock.doseResponseCurve.visualization.description`,
              defaultMessage: `Graded concentration-response plot at 10 to the {concentration} molar. Drug A has {responseA} response, a maximum of {emaxA}, and EC50 10 to the {ec50A} molar. Drug B has {responseB} response, a maximum of {emaxB}, and EC50 10 to the {ec50B} molar. Dashed guides connect half of each drug's own maximum to its EC50.`,
            },
            {
              concentration: n.formatNumber(a.logConcentration, {
                maximumFractionDigits: 1,
                useGrouping: !1,
              }),
              responseA: N(n, a.drugA.response, a.drugA.emax),
              emaxA: n.formatNumber(a.drugA.emax / 100, {
                style: `percent`,
                maximumFractionDigits: 0,
              }),
              ec50A: n.formatNumber(a.drugA.ec50Log, {
                maximumFractionDigits: 0,
                useGrouping: !1,
              }),
              responseB: N(n, a.drugB.response, a.drugB.emax),
              emaxB: n.formatNumber(a.drugB.emax / 100, {
                style: `percent`,
                maximumFractionDigits: 0,
              }),
              ec50B: n.formatNumber(a.drugB.ec50Log, {
                maximumFractionDigits: 0,
                useGrouping: !1,
              }),
            },
          ),
          showCoordinateTooltip: !1,
          xAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.doseResponseCurve.visualization.xAxis`,
                defaultMessage: `Log concentration (M)`,
              }),
          xAxisLabelFormat: `text`,
          xAxisLabelStyle: `foreground_text`,
          yAxisLabel: i
            ? void 0
            : n.formatMessage({
                id: `learningBlock.doseResponseCurve.visualization.yAxis`,
                defaultMessage: `Effect (%)`,
              }),
          yAxisLabelStyle: `foreground_text`,
        });
      }));
  }))();
}
R();
export {
  F as DoseResponseCaption,
  I as DoseResponseControls,
  L as DoseResponseVisualization,
};
//# sourceMappingURL=visualization-21231bb42ad5.js.map
