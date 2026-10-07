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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (r(),
      (v = [
        { x: -40, y: -90 },
        { x: -24, y: -90 },
        { x: -8, y: -90 },
        { x: 0, y: -88 },
        { x: 2, y: -72 },
        { x: 4, y: -40 },
        { x: 6, y: -6 },
        { x: 8, y: 28 },
        { x: 11, y: 25 },
        { x: 15, y: 19 },
        { x: 21, y: 14 },
        { x: 30, y: 12 },
        { x: 52, y: 11 },
        { x: 78, y: 10 },
        { x: 106, y: 9 },
        { x: 134, y: 7 },
        { x: 158, y: 5 },
        { x: 179, y: 2 },
        { x: 193, y: -3 },
        { x: 207, y: -14 },
        { x: 221, y: -31 },
        { x: 235, y: -51 },
        { x: 249, y: -72 },
        { x: 261, y: -85 },
        { x: 274, y: -90 },
        { x: 292, y: -90 },
        { x: 320, y: -90 },
      ]),
      (y = { start: 0, effectiveEnd: 235, relativeEnd: 274 }),
      (b = t({
        restLabel: {
          id: `learningBlock.cardiacActionPotential.phase.rest`,
          defaultMessage: `Phase 4 · resting`,
        },
        upstrokeLabel: {
          id: `learningBlock.cardiacActionPotential.phase.upstroke`,
          defaultMessage: `Phase 0 · upstroke`,
        },
        notchLabel: {
          id: `learningBlock.cardiacActionPotential.phase.notch`,
          defaultMessage: `Phase 1 · notch`,
        },
        plateauLabel: {
          id: `learningBlock.cardiacActionPotential.phase.plateau`,
          defaultMessage: `Phase 2 · plateau`,
        },
        repolarizationLabel: {
          id: `learningBlock.cardiacActionPotential.phase.repolarization`,
          defaultMessage: `Phase 3 · repolarization`,
        },
        returnLabel: {
          id: `learningBlock.cardiacActionPotential.phase.return`,
          defaultMessage: `Phase 4 · recovered`,
        },
        restCaption: {
          id: `learningBlock.cardiacActionPotential.caption.rest`,
          defaultMessage: `K⁺ conductance holds the cell near −90 mV until a neighboring cell triggers it.`,
        },
        upstrokeCaption: {
          id: `learningBlock.cardiacActionPotential.caption.upstroke`,
          defaultMessage: `Fast Na⁺ channels open: Na⁺ enters, voltage rises, and the cell is absolutely refractory.`,
        },
        notchCaption: {
          id: `learningBlock.cardiacActionPotential.caption.notch`,
          defaultMessage: `Na⁺ channels inactivate; transient K⁺ efflux creates the brief, refractory notch.`,
        },
        plateauCaption: {
          id: `learningBlock.cardiacActionPotential.caption.plateau`,
          defaultMessage: `L-type Ca²⁺ in balances K⁺ out, triggering calcium-induced calcium release for contraction.`,
        },
        repolarizationCaption: {
          id: `learningBlock.cardiacActionPotential.caption.repolarization`,
          defaultMessage: `Ca²⁺ channels inactivate; K⁺ efflux repolarizes the cell as excitability recovers.`,
        },
        returnCaption: {
          id: `learningBlock.cardiacActionPotential.caption.return`,
          defaultMessage: `K⁺ conductance stabilizes rest; the long refractory period prevents tetanic re-excitation.`,
        },
        stableStatus: {
          id: `learningBlock.cardiacActionPotential.status.stable`,
          defaultMessage: `stable near minus 90 millivolts`,
        },
        risingStatus: {
          id: `learningBlock.cardiacActionPotential.status.rising`,
          defaultMessage: `rising rapidly`,
        },
        notchStatus: {
          id: `learningBlock.cardiacActionPotential.status.notch`,
          defaultMessage: `falling briefly`,
        },
        plateauStatus: {
          id: `learningBlock.cardiacActionPotential.status.plateau`,
          defaultMessage: `changing slowly during the prolonged plateau`,
        },
        fallingStatus: {
          id: `learningBlock.cardiacActionPotential.status.falling`,
          defaultMessage: `falling back toward rest`,
        },
        potassiumOut: {
          id: `learningBlock.cardiacActionPotential.current.potassiumOut`,
          defaultMessage: `K⁺ out`,
        },
        sodiumIn: {
          id: `learningBlock.cardiacActionPotential.current.sodiumIn`,
          defaultMessage: `Na⁺ in`,
        },
        balanced: {
          id: `learningBlock.cardiacActionPotential.current.balanced`,
          defaultMessage: `Ca²⁺ in ⇄ K⁺ out`,
        },
      })),
      (x = [
        {
          phaseNumber: `4`,
          label: b.restLabel,
          caption: b.restCaption,
          status: b.stableStatus,
          current: b.potassiumOut,
          point: { x: -24, y: -90 },
          traceStartIndex: 0,
          traceEndIndex: 4,
        },
        {
          phaseNumber: `0`,
          label: b.upstrokeLabel,
          caption: b.upstrokeCaption,
          status: b.risingStatus,
          current: b.sodiumIn,
          point: { x: 4, y: -40 },
          traceStartIndex: 3,
          traceEndIndex: 8,
        },
        {
          phaseNumber: `1`,
          label: b.notchLabel,
          caption: b.notchCaption,
          status: b.notchStatus,
          current: b.potassiumOut,
          point: { x: 15, y: 19 },
          traceStartIndex: 7,
          traceEndIndex: 12,
        },
        {
          phaseNumber: `2`,
          label: b.plateauLabel,
          caption: b.plateauCaption,
          status: b.plateauStatus,
          current: b.balanced,
          point: { x: 106, y: 9 },
          traceStartIndex: 10,
          traceEndIndex: 19,
        },
        {
          phaseNumber: `3`,
          label: b.repolarizationLabel,
          caption: b.repolarizationCaption,
          status: b.fallingStatus,
          current: b.potassiumOut,
          point: { x: 235, y: -51 },
          traceStartIndex: 17,
          traceEndIndex: 25,
        },
        {
          phaseNumber: `4`,
          label: b.returnLabel,
          caption: b.returnCaption,
          status: b.stableStatus,
          current: b.potassiumOut,
          point: { x: 292, y: -90 },
          traceStartIndex: 24,
          traceEndIndex: 27,
        },
      ]),
      (S = { min: 0, max: x.length - 1, step: 1 }),
      (C = (e) => ({
        phase: Math.min(
          S.max,
          Math.max(
            S.min,
            Number.isFinite(e.phase) ? Math.round(Number(e.phase)) : 0,
          ),
        ),
      })),
      (w = (e) => {
        let t = C(e),
          n = x[t.phase];
        return {
          safeValues: t,
          activePhase: n,
          phases: x,
          activeTrace: v.slice(n.traceStartIndex, n.traceEndIndex),
        };
      }),
      (T = (e, t) => t.formatMessage(e.label)),
      (E = (e, t) => t.formatMessage(e.caption)),
      (D = (e, t) => t.formatMessage(e.status)),
      (O = (e, t) => t.formatMessage(e.current)));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      k(),
      (A = a()),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-accent)`),
      (N = `var(--learning-block-color-secondary)`),
      (P = `var(--learning-block-color-third)`),
      (F = `var(--text-tertiary)`),
      (I = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (L = [`above`, `right`, `right`, `below`, `left`, `above`]),
      (R = ({ values: e }) => {
        let t = i(),
          { activePhase: n } = w(e);
        return (0, A.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, A.jsx)(l, { variant: `title`, children: T(n, t) }),
            (0, A.jsx)(l, { children: E(n, t) }),
          ],
        });
      }),
      (z = ({ values: e, setValues: t }) => {
        let r = i(),
          { safeValues: a, activePhase: s } = w(e);
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(n, {
            id: `learningBlock.cardiacActionPotential.control.description`,
            defaultMessage: `Step through the phases of one ventricular contractile-cell action potential. The highlighted trace, ion-current label, and explanation update together.`,
          }),
          children: (0, A.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cardiacActionPotential.control.phase`,
                  defaultMessage: `Ventricular action-potential phase`,
                }),
                ariaValueText: T(s, r),
                min: S.min,
                max: S.max,
                step: S.step,
                sliderStyle: `stepped`,
                value: a.phase,
                onChange: (e) =>
                  t(
                    C({ phase: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = t === `thumbnail`,
          { activePhase: a, activeTrace: o, phases: s, safeValues: c } = w(e),
          l = O(a, n),
          u = T(a, n),
          d = r
            ? []
            : s.map((e, t) => ({
                ...e.point,
                label: n.formatNumber(Number(e.phaseNumber)),
                labelPosition: L[t],
                labelPillColorOverride:
                  t === c.phase
                    ? void 0
                    : {
                        fill: I,
                        stroke: `var(--border-default)`,
                        text: `var(--text-secondary)`,
                      },
                active: t === c.phase,
                appearance: {
                  fill: I,
                  stroke: t === c.phase ? M : j,
                  strokeWidth: t === c.phase ? 2.5 : 1.5,
                  radius: t === c.phase ? 4.5 : 2.6,
                },
              }));
        return (0, A.jsx)(`div`, {
          className: `text-token-text-primary w-full`,
          "data-learning-block-wide-width": `full`,
          children: (0, A.jsx)(h, {
            ..._(t),
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: r ? -32 : -40,
                xMax: r ? 306 : 320,
                yMin: r ? -140 : -164,
                yMax: r ? 42 : 64,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `cardiac-action-potential-complete-trace`,
                kind: `polyline`,
                points: v,
                stroke: j,
                strokeWidth: r ? 5 : 3,
                opacity: r ? 0.84 : 0.72,
              },
              {
                id: `cardiac-action-potential-selected-phase`,
                kind: `polyline`,
                points: o,
                stroke: M,
                strokeWidth: r ? 6.5 : 5,
              },
            ],
            segments: [
              {
                id: `cardiac-zero-guide`,
                kind: `guide`,
                from: { x: -40, y: 0 },
                to: { x: 320, y: 0 },
                stroke: F,
                strokeWidth: +!r,
                strokeDasharray: `3 5`,
                opacity: +!r,
              },
              {
                id: `cardiac-resting-guide`,
                kind: `guide`,
                from: { x: -40, y: -90 },
                to: { x: 320, y: -90 },
                stroke: F,
                strokeWidth: 1.2,
                strokeDasharray: `5 4`,
              },
              {
                id: `cardiac-absolute-refractory`,
                kind: `measurement`,
                from: { x: y.start, y: -129 },
                to: { x: y.effectiveEnd, y: -129 },
                stroke: N,
                strokeWidth: r ? 8 : 7,
                label: r
                  ? void 0
                  : n.formatMessage({
                      id: `learningBlock.cardiacActionPotential.graph.effectiveRefractory`,
                      defaultMessage: `Effective`,
                    }),
                labelStyle: `background_text`,
                labelPlacement: `above`,
                labelOffsetPx: 2,
              },
              {
                id: `cardiac-relative-refractory`,
                kind: `measurement`,
                from: { x: y.effectiveEnd, y: -129 },
                to: { x: y.relativeEnd, y: -129 },
                stroke: P,
                strokeWidth: r ? 8 : 7,
                label: r
                  ? void 0
                  : n.formatMessage({
                      id: `learningBlock.cardiacActionPotential.graph.relativeRefractory`,
                      defaultMessage: `Relative`,
                    }),
                labelStyle: `background_text`,
                labelPlacement: `above`,
                labelOffsetPx: 2,
              },
              {
                id: `cardiac-selected-current-label`,
                kind: `guide`,
                from: { x: 32, y: -110 },
                to: { x: 204, y: -110 },
                stroke: j,
                strokeWidth: 0,
                opacity: 0,
                label: r ? void 0 : l,
                labelStyle: `background_text`,
                labelPlacement: `above`,
                labelOffsetPx: 2,
              },
            ],
            points: d,
            annotations: r
              ? void 0
              : [
                  {
                    kind: `horizontalLineWithLabel`,
                    y: -90,
                    label: n.formatMessage({
                      id: `learningBlock.cardiacActionPotential.graph.restingGuide`,
                      defaultMessage: `Rest −90 mV`,
                    }),
                    labelStyle: `background_text`,
                    anchor: `left`,
                    line: `none`,
                    offsetPx: -8,
                  },
                  {
                    kind: `horizontalLineWithLabel`,
                    y: 0,
                    label: n.formatMessage({
                      id: `learningBlock.cardiacActionPotential.graph.zeroGuide`,
                      defaultMessage: `0 mV`,
                    }),
                    labelStyle: `background_text`,
                    anchor: `left`,
                    line: `none`,
                    offsetPx: -8,
                  },
                ],
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.cardiacActionPotential.graph.ariaLabel`,
                defaultMessage: `Complete ventricular contractile-cell action-potential trace with stable phase 4, rapid phase 0 upstroke, phase 1 notch, prolonged phase 2 plateau, phase 3 repolarization, and return to phase 4. {phase} is selected: {current}; voltage is {status}. The absolute or effective refractory interval spans the upstroke, plateau, and most repolarization, followed by a shorter relative interval.`,
              },
              { phase: u, current: l, status: D(a, n) },
            ),
            showCoordinateTooltip: !1,
            xAxisLabel: r
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.cardiacActionPotential.graph.timeAxis`,
                  defaultMessage: `Time (ms)`,
                }),
            xAxisLabelPlacement: `frame`,
            yAxisLabel: r
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.cardiacActionPotential.graph.voltageAxis`,
                  defaultMessage: `Membrane potential (mV)`,
                }),
          }),
        });
      }));
  }))();
}
V();
export {
  R as CardiacActionPotentialCaption,
  z as CardiacActionPotentialControls,
  B as CardiacActionPotentialVisualization,
};
//# sourceMappingURL=visualization-1ea51d2b9f95.js.map
