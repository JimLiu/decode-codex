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
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
var v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((v = `_diagram_wfpf1_1`),
      (y = `_wideDiagram_wfpf1_5`),
      (b = `_anodeLabel_wfpf1_9`),
      (x = `_cathodeLabel_wfpf1_13`),
      (S = `_compactDiagram_wfpf1_23`),
      (C = {
        diagram: v,
        wideDiagram: y,
        anodeLabel: b,
        cathodeLabel: x,
        compactDiagram: S,
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (s(),
      (T = i()),
      n(),
      c(),
      m(),
      f(),
      g(),
      w(),
      (E = a()),
      (D = (e) =>
        Math.min(3, Math.max(0, Math.round(Number.isFinite(e) ? e : 3)))),
      (O = `var(--learning-block-color-blue)`),
      (k = `var(--learning-block-color-orange)`),
      (A = `var(--learning-block-color-green)`),
      (j = `var(--learning-block-color-purple)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = 0.25),
      (P = 0.78),
      (F = 1),
      (I = `absolute text-xs font-semibold text-token-text-primary whitespace-nowrap`),
      (L = `absolute text-xs text-token-text-secondary whitespace-nowrap`),
      (R = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.hydrogenFuelCell.stage.oxidation`,
            defaultMessage: `Hydrogen oxidizes at anode`,
          }),
          e.formatMessage({
            id: `learningBlock.hydrogenFuelCell.stage.paths`,
            defaultMessage: `Charges take separate paths`,
          }),
          e.formatMessage({
            id: `learningBlock.hydrogenFuelCell.stage.reduction`,
            defaultMessage: `Oxygen reduces at cathode`,
          }),
          e.formatMessage({
            id: `learningBlock.hydrogenFuelCell.stage.complete`,
            defaultMessage: `Complete operating cycle`,
          }),
        ][t]),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = D(e.stage);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.hydrogenFuelCell.controlsDescription`,
            defaultMessage: `Step through hydrogen oxidation, the separate charge paths, oxygen reduction, and the complete fuel-cell cycle.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: a,
                sliderStyle: `stepped`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.hydrogenFuelCell.selectorAriaLabel`,
                  defaultMessage: `Fuel-cell process stage`,
                }),
                ariaValueText: R(i, a),
                onChange: (e) => {
                  (0, T.startTransition)(() => {
                    n(
                      { stage: D(e) },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = D(e.stage),
          i = [
            `\\mathrm{H_2 \\rightarrow 2H^+ + 2e^-}`,
            null,
            `\\mathrm{O_2 + 4H^+ + 4e^- \\rightarrow 2H_2O}`,
            `\\mathrm{2H_2 + O_2 \\rightarrow 2H_2O}`,
          ][n],
          a = [
            t.formatMessage({
              id: `learningBlock.hydrogenFuelCell.caption.oxidation`,
              defaultMessage: `The anode releases protons into the membrane and electrons into the circuit.`,
            }),
            t.formatMessage({
              id: `learningBlock.hydrogenFuelCell.caption.paths`,
              defaultMessage: `Protons cross the PEM; electrons detour through the external load.`,
            }),
            t.formatMessage({
              id: `learningBlock.hydrogenFuelCell.caption.reduction`,
              defaultMessage: `Oxygen, protons, and electrons meet at the cathode to form water.`,
            }),
            t.formatMessage({
              id: `learningBlock.hydrogenFuelCell.caption.complete`,
              defaultMessage: `Both feeds and the closed circuit sustain current, water, and heat.`,
            }),
          ][n];
        return (0, E.jsxs)(d, {
          children: [
            i ? (0, E.jsx)(l, { format: `katex`, children: i }) : null,
            (0, E.jsx)(l, { variant: `title`, children: R(t, n) }),
            (0, E.jsx)(l, { children: a }),
          ],
        });
      }),
      (V = () =>
        (0, E.jsxs)(`svg`, {
          viewBox: `0 0 120 100`,
          className: `h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          "aria-hidden": `true`,
          children: [
            (0, E.jsx)(`rect`, {
              x: `24`,
              y: `36`,
              width: `28`,
              height: `52`,
              rx: `5`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`rect`, {
              x: `68`,
              y: `36`,
              width: `28`,
              height: `52`,
              rx: `5`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`rect`, {
              x: `52`,
              y: `36`,
              width: `16`,
              height: `52`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: k,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: 38, y: 36 },
                { x: 38, y: 17 },
                { x: 51, y: 17 },
              ],
              variant: `roundedArrowAccent`,
              color: O,
              strokeWidth: 4,
              arrowHeadLength: 5,
              arrowHeadHalfWidth: 3,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: 69, y: 17 },
                { x: 82, y: 17 },
                { x: 82, y: 36 },
              ],
              variant: `roundedArrowAccent`,
              color: O,
              strokeWidth: 4,
              arrowHeadLength: 5,
              arrowHeadHalfWidth: 3,
            }),
            (0, E.jsx)(`circle`, {
              cx: `60`,
              cy: `17`,
              r: `9`,
              fill: M,
              stroke: O,
              strokeWidth: `2`,
            }),
            (0, E.jsx)(`path`, {
              d: `M54 17 L57 14 L60 20 L63 14 L66 17`,
              fill: `none`,
              stroke: O,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `1.5`,
            }),
            [50, 67].map((e) =>
              (0, E.jsx)(
                _,
                {
                  points: [
                    { x: 45, y: e },
                    { x: 60, y: e },
                    { x: 75, y: e },
                  ],
                  variant: `roundedArrowAccent`,
                  color: k,
                  strokeWidth: 3.5,
                  arrowHeadLength: 5,
                  arrowHeadHalfWidth: 3,
                },
                e,
              ),
            ),
            (0, E.jsx)(_, {
              points: [
                { x: 6, y: 77 },
                { x: 19, y: 77 },
                { x: 30, y: 70 },
              ],
              variant: `roundedArrowAccent`,
              color: A,
              strokeWidth: 4,
              arrowHeadLength: 5,
              arrowHeadHalfWidth: 3,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: 114, y: 77 },
                { x: 101, y: 77 },
                { x: 90, y: 70 },
              ],
              variant: `roundedArrowAccent`,
              color: j,
              strokeWidth: 4,
              arrowHeadLength: 5,
              arrowHeadHalfWidth: 3,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: 89, y: 53 },
                { x: 101, y: 48 },
                { x: 114, y: 48 },
              ],
              variant: `roundedArrowAccent`,
              color: j,
              strokeWidth: 4,
              arrowHeadLength: 5,
              arrowHeadHalfWidth: 3,
            }),
          ],
        })),
      (H = ({
        chargeOpacity: e,
        oxidation: t,
        paths: n,
        reduction: r,
        wide: i,
      }) => {
        let a = i ? 640 : 380,
          o = i ? 180 : 90,
          s = i ? 110 : 74,
          c = o + s,
          l = i ? 60 : 52,
          u = c + l,
          d = s,
          f = u + d,
          p = a / 2,
          m = o + s / 2,
          h = u + d / 2,
          g = i ? 4.8 : 4.5,
          v = i ? 4.5 : 4;
        return (0, E.jsxs)(`svg`, {
          viewBox: `0 0 ${a} 252`,
          preserveAspectRatio: `xMidYMid meet`,
          className: `${i ? C.wideDiagram : C.compactDiagram} absolute inset-0 h-full w-full`,
          "aria-hidden": `true`,
          children: [
            (0, E.jsx)(`rect`, {
              x: o,
              y: `88`,
              width: s,
              height: `126`,
              rx: `8`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-light)`,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`rect`, {
              x: u,
              y: `88`,
              width: d,
              height: `126`,
              rx: `8`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-light)`,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`rect`, {
              x: c,
              y: `88`,
              width: l,
              height: `126`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: k,
              strokeWidth: `1.5`,
            }),
            (0, E.jsx)(`path`, {
              d: `M${c - 8} 96 V206 M${c} 96 V206 M${u} 96 V206 M${u + 8} 96 V206`,
              stroke: M,
              strokeWidth: `2`,
              strokeDasharray: `3 5`,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: m, y: 88 },
                { x: m, y: 42 },
                { x: p - 28, y: 42 },
              ],
              variant: `roundedArrowAccent`,
              color: O,
              opacity: e,
              strokeWidth: n ? v : 3.5,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: p + 28, y: 42 },
                { x: h, y: 42 },
                { x: h, y: 88 },
              ],
              variant: `roundedArrowAccent`,
              color: O,
              opacity: e,
              strokeWidth: n ? v : 3.5,
            }),
            (0, E.jsx)(`circle`, {
              cx: p,
              cy: `42`,
              r: `22`,
              fill: M,
              stroke: O,
              strokeWidth: `2`,
              opacity: e,
            }),
            (0, E.jsx)(`path`, {
              d: `M${p - 13} 43 L${p - 8} 37 L${p - 3} 46 L${p + 2} 37 L${p + 7} 46 L${p + 13} 40`,
              fill: `none`,
              stroke: O,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `2`,
              opacity: e,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: 12, y: 184 },
                { x: o - 16, y: 184 },
                { x: o + 22, y: 168 },
              ],
              variant: `roundedArrowAccent`,
              color: A,
              opacity: t ? F : N,
              strokeWidth: t ? g : 3,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: a - 12, y: 184 },
                { x: f + 16, y: 184 },
                { x: f - 22, y: 168 },
              ],
              variant: `roundedArrowAccent`,
              color: j,
              opacity: r ? F : N,
              strokeWidth: r ? g : 3,
            }),
            (0, E.jsx)(_, {
              points: [
                { x: f - 20, y: 134 },
                { x: f + 19, y: 118 },
                { x: a - 12, y: 118 },
              ],
              variant: `roundedArrowAccent`,
              color: j,
              opacity: r ? F : N,
              strokeWidth: r ? g : 3,
            }),
            [130, 156, 182].map((t) =>
              (0, E.jsx)(
                _,
                {
                  points: [
                    { x: c - 16, y: t },
                    { x: p, y: t },
                    { x: u + 16, y: t },
                  ],
                  variant: `roundedArrowAccent`,
                  color: k,
                  opacity: e,
                  strokeWidth: n ? v : 3.5,
                },
                t,
              ),
            ),
            (0, E.jsx)(`circle`, {
              cx: c - 27,
              cy: `145`,
              r: `6`,
              fill: A,
              opacity: P,
            }),
            (0, E.jsx)(`circle`, {
              cx: c - 26,
              cy: `166`,
              r: `4`,
              fill: O,
              opacity: P,
            }),
            (0, E.jsx)(`circle`, {
              cx: u + 27,
              cy: `145`,
              r: `6`,
              fill: j,
              opacity: P,
            }),
            (0, E.jsx)(`circle`, {
              cx: u + 26,
              cy: `166`,
              r: `4`,
              fill: k,
              opacity: P,
            }),
          ],
        });
      }),
      (U = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = D(e.stage),
          o = n === `thumbnail`,
          s = a === 0 || a === 3,
          c = a === 1 || a === 3,
          l = a === 2 || a === 3,
          u = c ? F : P,
          d = i.formatMessage(
            {
              id: `learningBlock.hydrogenFuelCell.visualizationAriaLabel`,
              defaultMessage: `PEM hydrogen fuel cell. Current stage: {stage}. Hydrogen enters the anode and is oxidized. Protons travel from anode to cathode through the membrane; electrons cannot cross it and travel through the closed external load. Oxygen enters the cathode, is reduced, and water and heat leave. The overall reaction is two hydrogen molecules plus one oxygen molecule producing two water molecules.`,
            },
            { stage: R(i, a) },
          );
        return o
          ? (0, E.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              "aria-label": d,
              children: (0, E.jsx)(V, {}),
            })
          : (0, E.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-3`,
              role: `img`,
              "aria-label": d,
              style: { minHeight: 268 },
              children: (0, E.jsxs)(`div`, {
                className: `${C.diagram} relative w-full max-w-[520px]`,
                children: [
                  (0, E.jsx)(H, {
                    wide: !1,
                    chargeOpacity: u,
                    oxidation: s,
                    paths: c,
                    reduction: l,
                  }),
                  (0, E.jsx)(H, {
                    wide: !0,
                    chargeOpacity: u,
                    oxidation: s,
                    paths: c,
                    reduction: l,
                  }),
                  (0, E.jsx)(`span`, {
                    className: L,
                    style: {
                      left: `50%`,
                      top: `1%`,
                      transform: `translateX(-50%)`,
                    },
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.hydrogenFuelCell.label.externalLoad`,
                      defaultMessage: `External load`,
                    }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: L,
                    style: { left: `30%`, top: `11%`, color: O },
                    children: (0, E.jsx)(p, { latex: `e^-` }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: L,
                    style: { right: `30%`, top: `11%`, color: O },
                    children: (0, E.jsx)(p, { latex: `e^-` }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: I,
                    style: { left: `2%`, top: `77%`, color: A },
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.hydrogenFuelCell.label.hydrogenIn`,
                      defaultMessage: `{species} in`,
                      values: {
                        species: (0, E.jsx)(p, { latex: `\\mathrm{H_2}` }),
                      },
                    }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: I,
                    style: { right: `2%`, top: `77%`, color: j },
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.hydrogenFuelCell.label.oxygenIn`,
                      defaultMessage: `{species} in`,
                      values: {
                        species: (0, E.jsx)(p, { latex: `\\mathrm{O_2}` }),
                      },
                    }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: I,
                    style: { right: `2%`, top: `38%`, color: j },
                    children: (0, E.jsx)(t, {
                      id: `learningBlock.hydrogenFuelCell.label.waterHeatOut`,
                      defaultMessage: `{water} + heat out`,
                      values: {
                        water: (0, E.jsx)(p, { latex: `\\mathrm{H_2O}` }),
                      },
                    }),
                  }),
                  (0, E.jsx)(`span`, {
                    className: I,
                    style: {
                      left: `50%`,
                      top: `55%`,
                      transform: `translateX(-50%)`,
                      color: k,
                    },
                    children: (0, E.jsx)(p, { latex: `\\mathrm{H^+}` }),
                  }),
                  (0, E.jsxs)(`div`, {
                    className: `text-token-text-primary absolute inset-x-0 bottom-0 h-4 text-center text-xs font-semibold`,
                    children: [
                      (0, E.jsx)(`span`, {
                        className: `${C.anodeLabel} absolute -translate-x-1/2 whitespace-nowrap`,
                        children: (0, E.jsx)(t, {
                          id: `learningBlock.hydrogenFuelCell.label.anode`,
                          defaultMessage: `Anode`,
                        }),
                      }),
                      (0, E.jsx)(`span`, {
                        className: `text-token-text-secondary absolute left-1/2 -translate-x-1/2 whitespace-nowrap`,
                        children: (0, E.jsx)(t, {
                          id: `learningBlock.hydrogenFuelCell.label.membrane`,
                          defaultMessage: `PEM`,
                        }),
                      }),
                      (0, E.jsx)(`span`, {
                        className: `${C.cathodeLabel} absolute -translate-x-1/2 whitespace-nowrap`,
                        children: (0, E.jsx)(t, {
                          id: `learningBlock.hydrogenFuelCell.label.cathode`,
                          defaultMessage: `Cathode`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
W();
export {
  B as HydrogenFuelCellCaption,
  z as HydrogenFuelCellControls,
  U as HydrogenFuelCellVisualization,
};
//# sourceMappingURL=visualization-13657f9ce4d2.js.map
