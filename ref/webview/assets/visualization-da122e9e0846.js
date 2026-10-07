import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import {
  i as c,
  o as l,
  r as u,
  t as d,
} from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { i as y, n as b, r as x, t as S } from "./model-e104bfbc6342.js";
var C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((C = `_visualization_15fym_1`),
      (w = `_widePlot_15fym_5`),
      (T = `_solidMarks_15fym_9`),
      (E = `_narrowPlot_15fym_19`),
      (D = { visualization: C, widePlot: w, solidMarks: T, narrowPlot: E }));
  }))();
}
var k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (t(),
      i(),
      p(),
      _(),
      c(),
      h(),
      x(),
      O(),
      (k = r()),
      (A = 96),
      (j = (e, t) =>
        d(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (M = (e, t) =>
        d(e, t * 100, { maximumFractionDigits: +(t < 0.1), useGrouping: !1 })),
      (N = (e, t) => {
        let n = t * 1e3,
          r = n < 0.01,
          i = r ? t * 1e6 : n,
          a = d(e, i, {
            minimumFractionDigits: i < 1 ? 2 : +(i < 10),
            maximumFractionDigits: i < 1 ? 2 : +(i < 10),
            useGrouping: !1,
          });
        return `${v(a)}\\,${r ? `\\mu\\mathrm{M}` : `\\mathrm{mM}`}`;
      }),
      (P = ({ presentationMode: e, values: t }) => {
        let r = n(),
          i = b(t),
          a = e === `thumbnail`,
          o = i.addedCommonIonMilliMolar === 0,
          s = Array.from({ length: 97 }, (e, t) => {
            let n = (t / A) * S.max;
            return {
              x: n,
              y: y(i.salt_example, n / 1e3) / i.pureWaterSolubility,
            };
          }),
          c = r.formatMessage({
            id: `learningBlock.commonIonEffect.pureWater`,
            defaultMessage: `Pure-water solubility · 100%`,
          }),
          u = r.formatMessage({
            id: `learningBlock.commonIonEffect.yAxis`,
            defaultMessage: `Relative molar solubility`,
          }),
          f = r.formatMessage(
            {
              id: `learningBlock.commonIonEffect.undissolvedSolid`,
              defaultMessage: `Undissolved {solid}(s)`,
            },
            { solid: i.salt.solid },
          ),
          p = r.formatMessage(
            {
              id: `learningBlock.commonIonEffect.plotAria`,
              defaultMessage: `Common-ion solubility plot for {solid}. With {addedCount, plural, one {{added} millimolar} other {{added} millimolar}} added {commonIon}, molar solubility is {percentCount, plural, one {{percent} percent} other {{percent} percent}} of its pure-water value. {state}`,
            },
            {
              addedCount: l(i.addedCommonIonMilliMolar, {
                maximumFractionDigits: 2,
              }),
              percentCount: l(i.relativeSolubility * 100, {
                maximumFractionDigits: +(i.relativeSolubility < 0.1),
              }),
              solid: i.salt.solid,
              added: j(r, i.addedCommonIonMilliMolar),
              commonIon: i.salt.commonIon,
              percent: M(r, i.relativeSolubility),
              state: o
                ? r.formatMessage({
                    id: `learningBlock.commonIonEffect.plotPureWaterAria`,
                    defaultMessage: `The solution is at its pure-water equilibrium.`,
                  })
                : r.formatMessage({
                    id: `learningBlock.commonIonEffect.plotShiftedAria`,
                    defaultMessage: `The equilibrium shifts toward undissolved solid.`,
                  }),
            },
          ),
          m = Math.max(2, Math.round(2 + (1 - i.relativeSolubility) * 12)),
          h = {
            ariaLabel: p,
            presentationMode: e,
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 1.04, yMin: 0, yMax: 1.24 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            showCoordinateTooltip: !1,
            xAxisLabel: r.formatMessage({
              id: `learningBlock.commonIonEffect.xAxis`,
              defaultMessage: `Added common ion (mM)`,
            }),
            xAxisLabelStyle: `foreground_text`,
            yAxisLabel: a ? void 0 : u,
            formatCoordinateValue: (e) =>
              d(r, e, {
                maximumFractionDigits: e >= 1 ? 1 : 2,
                useGrouping: !1,
              }),
            annotations: [
              {
                kind: `horizontalLineWithLabel`,
                y: 1,
                line: `dashed`,
                anchor: `center`,
                offsetPx: a ? -12 : 16,
                label: a ? `100%` : c,
                labelStyle: `foreground_text`,
              },
            ],
            series: [
              {
                kind: `polyline`,
                points: s,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: a ? 3 : 3.5,
              },
              {
                kind: `line-segment`,
                from: { x: i.addedCommonIonMilliMolar, y: 0 },
                to: { x: i.addedCommonIonMilliMolar, y: i.relativeSolubility },
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 2,
                strokeDasharray: `4 4`,
              },
            ],
            points: [
              {
                x: i.addedCommonIonMilliMolar,
                y: i.relativeSolubility,
                style: `dot`,
                appearance: {
                  fill: `var(--learning-block-accent)`,
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: 2,
                  radius: a ? 5 : 6,
                },
              },
            ],
          };
        return (0, k.jsxs)(`div`, {
          className: `${D.visualization} text-token-text-primary flex w-full min-w-0 flex-col`,
          children: [
            (0, k.jsx)(g, {
              ...h,
              className: a ? void 0 : `mx-auto max-w-[32rem]`,
              canvasSize: { width: 360, height: 216, padding: 0 },
            }),
            a
              ? null
              : (0, k.jsxs)(`div`, {
                  className: `flex min-h-12 items-center justify-between gap-3 px-6 pb-6`,
                  children: [
                    (0, k.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: f,
                    }),
                    (0, k.jsx)(`span`, {
                      className: `${D.solidMarks} shrink-0 gap-1 p-0.5`,
                      "aria-hidden": `true`,
                      children: Array.from({ length: 14 }, (e, t) =>
                        (0, k.jsx)(
                          `span`,
                          {
                            className: `h-2 w-2 rotate-45 rounded-xs`,
                            style: {
                              backgroundColor:
                                t < m
                                  ? `var(--learning-block-color-secondary)`
                                  : `var(--learning-block-accent-surface)`,
                            },
                          },
                          t,
                        ),
                      ),
                    }),
                  ],
                }),
          ],
        });
      }),
      (F = ({ setValues: e, values: t }) => {
        let r = n(),
          i = b(t),
          a = r.formatMessage(
            {
              id: `learningBlock.commonIonEffect.controlLabel`,
              defaultMessage: `Added {source}`,
            },
            { source: i.salt.source },
          );
        return (0, k.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.commonIonEffect.controlHelp`,
            defaultMessage: `Change the added common-ion concentration to compare the new equilibrium with the pure-water state.`,
          }),
          children: (0, k.jsx)(m, {
            inputs: [
              f(
                `addedCommonIonMilliMolar`,
                { ...S, variable: a, unit: `mM` },
                t,
                e,
                {
                  ...u(r),
                  value: i.addedCommonIonMilliMolar,
                  ariaLabel: a,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.commonIonEffect.controlValue`,
                      defaultMessage: `{value} millimolar added {source}`,
                    },
                    {
                      value: j(r, i.addedCommonIonMilliMolar),
                      source: i.salt.source,
                    },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        let t = n(),
          r = b(e),
          i = r.addedCommonIonMilliMolar === 0,
          o = `[${r.salt.commonIonLatex}]=${N(t, r.commonIonMolar)},\\quad [${r.salt.otherIonLatex}]=${N(t, r.otherIonMolar)},\\quad s/s_0=${v(M(t, r.relativeSolubility))}\\%`,
          c = i
            ? t.formatMessage({
                id: `learningBlock.commonIonEffect.pureWaterState`,
                defaultMessage: `Pure-water equilibrium; no common ion is added`,
              })
            : t.formatMessage(
                {
                  id: `learningBlock.commonIonEffect.shiftedState`,
                  defaultMessage: `Equilibrium shifts toward the solid as {source} is added`,
                },
                { source: r.salt.source },
              );
        return (0, k.jsxs)(s, {
          children: [
            (0, k.jsx)(a, {
              format: `katex`,
              content: `${r.salt.equilibriumLatex},\\quad ${r.salt.kspLatex}`,
            }),
            (0, k.jsx)(a, { format: `katex`, content: o }),
            (0, k.jsx)(a, { content: c }),
          ],
        });
      }));
  }))();
}
L();
export {
  I as CommonIonEffectCaption,
  F as CommonIonEffectControls,
  P as CommonIonEffectVisualization,
};
//# sourceMappingURL=visualization-da122e9e0846.js.map
