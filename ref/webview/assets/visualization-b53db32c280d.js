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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((x = [
      [
        { source: `E1`, time: 1.6, amplitude: 8 },
        { source: `E1`, time: 5.2, amplitude: 8 },
      ],
      [
        { source: `E1`, time: 1.6, amplitude: 8 },
        { source: `E1`, time: 2.2, amplitude: 8 },
        { source: `E1`, time: 2.8, amplitude: 8 },
      ],
      [
        { source: `E1`, time: 2.4, amplitude: 8 },
        { source: `E2`, time: 2.4, amplitude: 8 },
      ],
      [
        { source: `E1`, time: 2.4, amplitude: 8 },
        { source: `E2`, time: 2.4, amplitude: 8 },
        { source: `I`, time: 2.4, amplitude: -8 },
      ],
    ]),
      (S = (e) => ({
        inputPattern: Number.isFinite(e.inputPattern)
          ? Math.min(x.length - 1, Math.max(0, Math.round(e.inputPattern)))
          : 0,
      })),
      (C = (e, t) => {
        let n = e - t.time;
        if (n <= 0) return 0;
        let r = 0.58;
        return t.amplitude * (n / r) * Math.exp(1 - n / r);
      }),
      (w = (e) =>
        e < 0.18
          ? -55 + (e / 0.18) * 85
          : e < 0.38
            ? 30 - ((e - 0.18) / 0.2) * 8
            : e < 1.05
              ? 22 - ((e - 0.38) / 0.67) * 102
              : e < 1.9
                ? -80 + ((e - 1.05) / 0.85) * 10
                : -70),
      (T = (e) => {
        let t = Array.from({ length: 201 }, (t, n) => {
            let r = n * 0.05;
            return { x: r, y: -70 + e.reduce((e, t) => e + C(r, t), 0) };
          }),
          n = t.find((e) => e.y >= -55)?.x;
        return {
          trace: t.map((e) => ({
            x: e.x,
            y: n != null && e.x >= n ? w(e.x - n) : e.y,
          })),
          fired: n != null,
          spikeTime: n,
          peakGradedPotential: Math.max(...t.map((e) => e.y)),
        };
      }),
      (E = (e) => {
        let t = S(e),
          n = x[t.inputPattern],
          r = T(n),
          i = n.some((e) => e.amplitude < 0)
            ? T(n.filter((e) => e.amplitude > 0))
            : void 0;
        return { safeValues: t, events: n, ...r, excitationOnly: i };
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      y(),
      _(),
      D(),
      (O = i()),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-accent)`),
      (M = `color-mix(in srgb, var(--text-secondary) 70%, transparent)`),
      (N = `var(--learning-block-color-companion)`),
      (P = (e, t) => {
        if (t.amplitude < 0) return 0;
        let n = e.filter((e) => e.time === t.time && e.amplitude > 0);
        return (n.indexOf(t) - (n.length - 1) / 2) * 0.7;
      }),
      (F = (e, t) => {
        switch (e) {
          case 1:
            return t.formatMessage({
              id: `learningBlock.epspIpspSummation.option.rapid`,
              defaultMessage: `Rapid EPSPs`,
            });
          case 2:
            return t.formatMessage({
              id: `learningBlock.epspIpspSummation.option.spatial`,
              defaultMessage: `Two synapses`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.epspIpspSummation.option.inhibited`,
              defaultMessage: `EPSPs + IPSP`,
            });
          default:
            return t.formatMessage({
              id: `learningBlock.epspIpspSummation.option.separated`,
              defaultMessage: `Separated EPSPs`,
            });
        }
      }),
      (I = (e, t) => {
        switch (e) {
          case 1:
            return t.formatMessage({
              id: `learningBlock.epspIpspSummation.caption.rapid`,
              defaultMessage: `Temporal summation: E1's EPSPs overlap and reach threshold · action potential`,
            });
          case 2:
            return t.formatMessage({
              id: `learningBlock.epspIpspSummation.caption.spatial`,
              defaultMessage: `Spatial summation: E1 and E2 sum to threshold · action potential`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.epspIpspSummation.caption.inhibited`,
              defaultMessage: `Dashed EPSPs alone would fire; the IPSP keeps the solid net response subthreshold`,
            });
          default:
            return t.formatMessage({
              id: `learningBlock.epspIpspSummation.caption.separated`,
              defaultMessage: `Separated EPSPs decay between inputs; no action potential fires`,
            });
        }
      }),
      (L = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValues: n } = E(e);
        return (0, O.jsx)(u, {
          reserveLines: 2,
          children: (0, O.jsx)(c, { children: I(n.inputPattern, t) }),
        });
      }),
      (R = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = S(e),
          s = i.formatMessage({
            id: `learningBlock.epspIpspSummation.control.inputPattern`,
            defaultMessage: `Synaptic input pattern`,
          }),
          c = f([
            { value: 0, label: F(0, i) },
            { value: 1, label: F(1, i) },
            { value: 2, label: F(2, i) },
            { value: 3, label: F(3, i) },
          ]);
        return (0, O.jsx)(l, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.epspIpspSummation.control.description`,
            defaultMessage: `Choose a synaptic input pattern. The active synapses, event timing, membrane-voltage trace, and firing outcome update together.`,
          }),
          children: (0, O.jsx)(m, {
            inputs: [
              {
                ariaLabel: s,
                ariaValueText: F(o.inputPattern, i),
                min: 0,
                max: 3,
                step: 1,
                value: o.inputPattern,
                options: c,
                onChange: (e) =>
                  n(
                    S({ inputPattern: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (z = ({ events: e, isThumbnail: n }) => {
        "use forget";
        let r = e.filter((e) => e.source === `E1`).length,
          i = e.some((e) => e.source === `E2`),
          a = e.some((e) => e.source === `I`);
        return (0, O.jsxs)(`div`, {
          className: n
            ? `flex h-8 w-full min-w-0 items-center`
            : `text-token-text-primary flex w-full min-w-0 flex-col`,
          children: [
            (0, O.jsxs)(`div`, {
              className: `flex w-full min-w-0 items-center gap-2`,
              children: [
                n
                  ? null
                  : (0, O.jsxs)(`div`, {
                      className: `flex w-24 shrink-0 flex-col gap-1 text-xs font-semibold whitespace-nowrap`,
                      children: [
                        (0, O.jsx)(`span`, {
                          style: { color: k },
                          children: (0, O.jsx)(t, {
                            id: `learningBlock.epspIpspSummation.schematic.e1`,
                            defaultMessage: `E1 · EPSP`,
                          }),
                        }),
                        i
                          ? (0, O.jsx)(`span`, {
                              style: { color: k },
                              children: (0, O.jsx)(t, {
                                id: `learningBlock.epspIpspSummation.schematic.e2`,
                                defaultMessage: `E2 · EPSP`,
                              }),
                            })
                          : null,
                        a
                          ? (0, O.jsx)(`span`, {
                              style: { color: A },
                              children: (0, O.jsx)(t, {
                                id: `learningBlock.epspIpspSummation.schematic.i`,
                                defaultMessage: `I · IPSP`,
                              }),
                            })
                          : null,
                      ],
                    }),
                (0, O.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: n ? `h-7 w-full` : `h-[72px] min-w-0 flex-1`,
                  viewBox: `0 0 250 72`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    (0, O.jsx)(v, {
                      path: `M 10 16 C 34 16, 51 23, 79 30`,
                      color: k,
                      strokeWidth: 3.5,
                      endTangent: {
                        from: { x: 68, y: 27 },
                        to: { x: 79, y: 30 },
                      },
                      variant: `roundedArrowAccent`,
                    }),
                    Array.from({ length: r }, (e, t) =>
                      (0, O.jsx)(
                        `circle`,
                        { cx: 15 + t * 12, cy: 16, r: 3.2, fill: k },
                        `e1-${t}`,
                      ),
                    ),
                    i
                      ? (0, O.jsxs)(O.Fragment, {
                          children: [
                            (0, O.jsx)(v, {
                              path: `M 10 53 C 38 53, 53 47, 80 42`,
                              color: k,
                              strokeWidth: 3.5,
                              endTangent: {
                                from: { x: 67, y: 44 },
                                to: { x: 80, y: 42 },
                              },
                              variant: `roundedArrowAccent`,
                            }),
                            (0, O.jsx)(`circle`, {
                              cx: 16,
                              cy: 53,
                              r: 3.2,
                              fill: k,
                            }),
                          ],
                        })
                      : null,
                    a
                      ? (0, O.jsxs)(O.Fragment, {
                          children: [
                            (0, O.jsx)(v, {
                              path: `M 35 67 C 53 62, 70 58, 91 50`,
                              color: A,
                              strokeWidth: 3.5,
                              endTangent: {
                                from: { x: 78, y: 55 },
                                to: { x: 91, y: 50 },
                              },
                              variant: `roundedArrowAccent`,
                            }),
                            (0, O.jsx)(`rect`, {
                              x: 30,
                              y: 64,
                              width: 9,
                              height: 6,
                              rx: 3,
                              fill: A,
                            }),
                          ],
                        })
                      : null,
                    (0, O.jsx)(v, {
                      path: `M 81 29 C 93 22, 104 24, 112 29 M 81 42 C 91 49, 103 47, 112 42 M 81 35 C 91 35, 101 35, 111 35`,
                      color: N,
                      strokeWidth: 2.6,
                      variant: `solidAccent`,
                    }),
                    (0, O.jsx)(`ellipse`, {
                      cx: 130,
                      cy: 36,
                      rx: 22,
                      ry: 18,
                      fill: `var(--learning-block-accent-surface)`,
                      stroke: N,
                      strokeWidth: 2.6,
                    }),
                    (0, O.jsx)(`circle`, {
                      cx: 130,
                      cy: 36,
                      r: 4.5,
                      fill: N,
                      opacity: 0.7,
                    }),
                    (0, O.jsx)(v, {
                      path: `M 152 36 C 179 36, 194 36, 232 36`,
                      color: N,
                      strokeWidth: 3.2,
                      endTangent: {
                        from: { x: 220, y: 36 },
                        to: { x: 232, y: 36 },
                      },
                      variant: `roundedArrowAccent`,
                    }),
                  ],
                }),
              ],
            }),
            n
              ? null
              : (0, O.jsx)(`span`, {
                  className: `text-token-text-secondary self-end text-xs`,
                  children: (0, O.jsx)(t, {
                    id: `learningBlock.epspIpspSummation.schematic.triggerZone`,
                    defaultMessage: `axon initial segment`,
                  }),
                }),
          ],
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          {
            safeValues: a,
            events: o,
            trace: s,
            fired: c,
            excitationOnly: l,
          } = E(e),
          u = n.formatMessage(
            {
              id: `learningBlock.epspIpspSummation.graph.ariaLabel`,
              defaultMessage: `Axon-initial-segment membrane-potential trace for {pattern}. {outcome}`,
            },
            {
              pattern: F(a.inputPattern, n),
              outcome: c
                ? n.formatMessage({
                    id: `learningBlock.epspIpspSummation.graph.fires`,
                    defaultMessage: `The summed depolarization reaches threshold and an action potential occurs.`,
                  })
                : l
                  ? n.formatMessage({
                      id: `learningBlock.epspIpspSummation.graph.inhibited`,
                      defaultMessage: `The excitatory inputs alone would reach threshold, but the IPSP keeps the net response below threshold and no action potential occurs.`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.epspIpspSummation.graph.silent`,
                      defaultMessage: `The response stays below threshold and no action potential occurs.`,
                    }),
            },
          );
        return (0, O.jsxs)(`div`, {
          "data-learning-block-wide-width": `34rem`,
          className: i
            ? `text-token-text-primary flex h-full w-full min-w-0 flex-col`
            : `text-token-text-primary w-full min-w-0`,
          children: [
            (0, O.jsx)(z, { events: o, isThumbnail: i }),
            (0, O.jsx)(g, {
              ...b(t),
              className: i ? `min-h-0 flex-1` : void 0,
              canvasSize: { width: 360, height: i ? 104 : 180, padding: 0 },
              viewport: {
                mode: `bounds`,
                bounds: {
                  xMin: -0.2,
                  xMax: 10.2,
                  yMin: -92,
                  yMax: i ? -40 : 42,
                },
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: [
                ...(l
                  ? [
                      {
                        id: `excitatory-inputs-alone`,
                        kind: `polyline`,
                        points: l.trace,
                        stroke: k,
                        strokeWidth: i ? 2.6 : 2.2,
                        strokeDasharray: `5 4`,
                        opacity: 0.8,
                      },
                    ]
                  : []),
                {
                  id: `postsynaptic-membrane-potential`,
                  kind: `polyline`,
                  points: s,
                  stroke: j,
                  strokeWidth: i ? 3.8 : 3,
                },
              ],
              segments: [
                {
                  from: { x: 0, y: -70 },
                  to: { x: 10, y: -70 },
                  kind: `guide`,
                  stroke: M,
                  strokeWidth: 1.2,
                  strokeDasharray: `5 4`,
                },
                {
                  from: { x: 0, y: -55 },
                  to: { x: 10, y: -55 },
                  kind: `guide`,
                  stroke: M,
                  strokeWidth: 1.2,
                  strokeDasharray: `4 3`,
                },
                ...o.map((e, t) => ({
                  id: `synaptic-event-${e.source}-${t}`,
                  from: { x: e.time + P(o, e), y: e.amplitude > 0 ? -87 : -72 },
                  to: { x: e.time + P(o, e), y: e.amplitude > 0 ? -72 : -88 },
                  kind: `guide`,
                  stroke: e.amplitude > 0 ? k : A,
                  strokeWidth: i ? 1.7 : 2,
                  endMarker: `arrow`,
                })),
              ],
              annotations: i
                ? void 0
                : [
                    {
                      kind: `horizontalLineWithLabel`,
                      y: -70,
                      label: n.formatMessage(
                        {
                          id: `learningBlock.epspIpspSummation.graph.rest`,
                          defaultMessage: `Rest {voltage, number} mV`,
                        },
                        { voltage: -70 },
                      ),
                      labelStyle: `background_text`,
                      line: `none`,
                      offsetPx: 12,
                    },
                    {
                      kind: `horizontalLineWithLabel`,
                      y: -55,
                      label: n.formatMessage(
                        {
                          id: `learningBlock.epspIpspSummation.graph.threshold`,
                          defaultMessage: `Threshold {voltage, number} mV`,
                        },
                        { voltage: -55 },
                      ),
                      labelStyle: `background_text`,
                      line: `none`,
                      offsetPx: -12,
                    },
                  ],
              ariaLabel: u,
              showCoordinateTooltip: !1,
              xAxisLabel: i
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.epspIpspSummation.graph.time`,
                    defaultMessage: `Time (ms)`,
                  }),
              xAxisLabelPlacement: `frame`,
              yAxisLabel: i
                ? void 0
                : n.formatMessage({
                    id: `learningBlock.epspIpspSummation.graph.voltage`,
                    defaultMessage: `Membrane potential (mV)`,
                  }),
            }),
          ],
        });
      }));
  }))();
}
V();
export {
  L as EpspIpspSummationCaption,
  R as EpspIpspSummationControls,
  B as EpspIpspSummationVisualization,
};
//# sourceMappingURL=visualization-b53db32c280d.js.map
