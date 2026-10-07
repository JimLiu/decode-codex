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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { a as b, t as x } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as S,
  i as C,
  n as w,
  r as T,
  t as E,
} from "./model-a414c3bf04d3.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      p(),
      g(),
      d(),
      b(),
      v(),
      S(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-accent)`),
      (j = `var(--border-heavy)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = { xMin: 0, xMax: 200, yMin: 0, yMax: 235 }),
      (P = 224),
      (F = 54),
      (I = m([
        { value: 0, label: `\\mathrm{Ag^+ + e^- \\rightarrow Ag}` },
        { value: 1, label: `\\mathrm{Cu^{2+} + 2e^- \\rightarrow Cu}` },
      ])),
      (L = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (R = (e, t) => e.formatNumber(t, { maximumFractionDigits: 3 })),
      (z = (e, t) =>
        t === `silver nitrate`
          ? e.formatMessage({
              id: `learningBlock.faradaysLawElectrolysis.silverNitrate`,
              defaultMessage: `Silver nitrate`,
            })
          : e.formatMessage({
              id: `learningBlock.faradaysLawElectrolysis.copperSulfate`,
              defaultMessage: `Copper(II) sulfate`,
            })),
      (B = ({ values: e }) => {
        let t = r(),
          n = w(e);
        return (0, D.jsx)(u, {
          children: (0, D.jsx)(c, {
            content: t.formatMessage(
              {
                id: `learningBlock.faradaysLawElectrolysis.caption`,
                defaultMessage: `{charge} kC → {electrons} mol e⁻ → {metalMoles} mol {metal} · Ag {silver} g · Cu {copper} g`,
              },
              {
                charge: L(t, n.charge_kc),
                electrons: R(t, n.electronMoles),
                metalMoles: R(t, n.selectedMetalMoles),
                metal: n.electrolyte === `silver nitrate` ? `Ag` : `Cu`,
                silver: L(t, n.silverMassG),
                copper: L(t, n.copperMassG),
              },
            ),
          }),
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        let i = r(),
          o = w(e);
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.faradaysLawElectrolysis.controls.instructions`,
            defaultMessage: `Change the total charge to compare the deposited masses, then choose the cathode half-reaction to highlight silver or copper.`,
          }),
          children: (0, D.jsx)(_, {
            inputs: [
              h(`charge_kc`, E, o, n, {
                variable: `Q`,
                variableFormat: `katex`,
                unit: `kC`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.faradaysLawElectrolysis.controls.charge`,
                  defaultMessage: `Total charge passed`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.faradaysLawElectrolysis.controls.chargeValue`,
                    defaultMessage: `{charge} kilocoulombs`,
                  },
                  { charge: L(i, o.charge_kc) },
                ),
              }),
              {
                min: 0,
                max: 1,
                step: 1,
                value: C(o.electrolyte),
                variable: i.formatMessage({
                  id: `learningBlock.faradaysLawElectrolysis.controls.reaction`,
                  defaultMessage: `Cathode`,
                }),
                options: I,
                optionLabelFormat: `katex`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.faradaysLawElectrolysis.controls.halfReaction`,
                  defaultMessage: `Cathode half-reaction`,
                }),
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, electrolyte: T(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (H = ({ electrolyte: e, silverMassG: n, copperMassG: r }) => {
        let i = e === `silver nitrate`,
          a = (n / P) * F,
          o = (r / P) * F;
        return (0, D.jsxs)(`div`, {
          className: `flex h-full w-full flex-col`,
          children: [
            (0, D.jsxs)(`svg`, {
              viewBox: `0 0 420 132`,
              width: `100%`,
              height: `100%`,
              "aria-hidden": `true`,
              className: `min-h-0 w-full flex-1`,
              children: [
                (0, D.jsx)(`path`, {
                  d: `M192 20 H78 Q68 20 68 30 V53 M164 53 V38 Q164 31 172 31 H248 Q256 31 256 38 V53 M352 53 V30 Q352 20 342 20 H228`,
                  fill: `none`,
                  stroke: j,
                  strokeWidth: 2.4,
                  strokeLinecap: `round`,
                }),
                (0, D.jsx)(`rect`, {
                  x: 192,
                  y: 4,
                  width: 36,
                  height: 27,
                  rx: 6,
                  fill: M,
                  stroke: A,
                  strokeWidth: 1.8,
                }),
                (0, D.jsx)(`foreignObject`, {
                  x: 191,
                  y: 7,
                  width: 38,
                  height: 18,
                  overflow: `visible`,
                  children: (0, D.jsx)(`div`, {
                    className: `flex h-full w-full items-center justify-center text-xs font-semibold`,
                    children: (0, D.jsx)(f, {
                      latex: `\\mathrm{DC}`,
                      style: { color: A },
                    }),
                  }),
                }),
                (0, D.jsx)(y, {
                  from: { x: 68, y: 48 },
                  to: { x: 68, y: 32 },
                  color: A,
                  strokeWidth: 1.8,
                  variant: `roundedArrowAccent`,
                }),
                (0, D.jsx)(y, {
                  from: { x: 247, y: 31 },
                  to: { x: 174, y: 31 },
                  color: A,
                  strokeWidth: 1.8,
                  variant: `roundedArrowAccent`,
                }),
                (0, D.jsx)(y, {
                  from: { x: 352, y: 32 },
                  to: { x: 352, y: 48 },
                  color: A,
                  strokeWidth: 1.8,
                  variant: `roundedArrowAccent`,
                }),
                (0, D.jsx)(`path`, {
                  d: `M30 58 V116 Q30 128 43 128 H185 Q198 128 198 116 V58 M222 58 V116 Q222 128 235 128 H377 Q390 128 390 116 V58`,
                  fill: `none`,
                  stroke: j,
                  strokeWidth: 1.6,
                }),
                (0, D.jsx)(`path`, {
                  d: `M31 80 H197 V116 Q197 127 185 127 H43 Q31 127 31 116 Z M223 80 H389 V116 Q389 127 377 127 H235 Q223 127 223 116 Z`,
                  fill: `var(--learning-block-accent-surface)`,
                }),
                (0, D.jsx)(`path`, {
                  d: `M34 80 H194 M226 80 H386`,
                  fill: `none`,
                  stroke: M,
                  strokeWidth: 1.5,
                }),
                [68, 164, 256, 352].map((e) =>
                  (0, D.jsx)(
                    `rect`,
                    { x: e - 7, y: 50, width: 14, height: 68, rx: 3, fill: j },
                    e,
                  ),
                ),
                a > 0
                  ? (0, D.jsx)(`rect`, {
                      x: 171,
                      y: 118 - a,
                      width: 10,
                      height: a,
                      rx: 2,
                      fill: O,
                    })
                  : null,
                o > 0
                  ? (0, D.jsx)(`rect`, {
                      x: 359,
                      y: 118 - o,
                      width: 10,
                      height: o,
                      rx: 2,
                      fill: k,
                    })
                  : null,
                (0, D.jsx)(`foreignObject`, {
                  x: 44,
                  y: 33,
                  width: 44,
                  height: 18,
                  overflow: `visible`,
                  children: (0, D.jsx)(`div`, {
                    className: `flex h-full w-full items-center justify-center text-xs`,
                    children: (0, D.jsx)(f, {
                      latex: `e^-`,
                      style: { color: A },
                    }),
                  }),
                }),
                (0, D.jsx)(`foreignObject`, {
                  x: 331,
                  y: 33,
                  width: 44,
                  height: 18,
                  overflow: `visible`,
                  children: (0, D.jsx)(`div`, {
                    className: `flex h-full w-full items-center justify-center text-xs`,
                    children: (0, D.jsx)(f, {
                      latex: `e^-`,
                      style: { color: A },
                    }),
                  }),
                }),
                [68, 164, 256, 352].map((e, t) =>
                  (0, D.jsx)(
                    `foreignObject`,
                    {
                      x: e - 14,
                      y: 54,
                      width: 28,
                      height: 18,
                      overflow: `visible`,
                      children: (0, D.jsx)(`div`, {
                        className: `flex h-full w-full items-center justify-center text-xs font-semibold`,
                        children: (0, D.jsx)(f, {
                          latex: t % 2 == 0 ? `+` : `-`,
                          style: {
                            color:
                              t % 2 == 0
                                ? `var(--text-secondary)`
                                : t === 1
                                  ? O
                                  : k,
                          },
                        }),
                      }),
                    },
                    e,
                  ),
                ),
              ],
            }),
            (0, D.jsxs)(`div`, {
              className: `grid w-full grid-cols-2 text-center text-xs font-semibold`,
              children: [
                (0, D.jsx)(f, {
                  latex: `\\mathrm{AgNO_3}`,
                  style: { color: i ? O : `var(--text-secondary)` },
                }),
                (0, D.jsx)(f, {
                  latex: `\\mathrm{CuSO_4}`,
                  style: { color: i ? `var(--text-secondary)` : k },
                }),
              ],
            }),
            (0, D.jsx)(`div`, {
              className: `text-token-text-secondary flex w-full items-center justify-center text-xs`,
              children: (0, D.jsx)(t, {
                id: `learningBlock.faradaysLawElectrolysis.electrodeRoles`,
                defaultMessage: `Anode (+) · Cathode (−)`,
              }),
            }),
          ],
        });
      }),
      (U = ({ silverMassG: e, copperMassG: t }) => {
        let n = (e / P) * 22,
          r = (t / P) * 22;
        return (0, D.jsxs)(`svg`, {
          viewBox: `0 0 100 72`,
          width: `100%`,
          height: `100%`,
          "aria-hidden": `true`,
          className: `h-full w-full`,
          children: [
            (0, D.jsx)(`path`, {
              d: `M44 13 H18 Q15 13 15 16 V27 M38 27 V21 Q38 18 41 18 H59 Q62 18 62 21 V27 M85 27 V16 Q85 13 82 13 H56`,
              fill: `none`,
              stroke: j,
              strokeWidth: 2,
              strokeLinecap: `round`,
            }),
            (0, D.jsx)(`rect`, {
              x: 43,
              y: 5,
              width: 14,
              height: 14,
              rx: 4,
              fill: M,
              stroke: A,
              strokeWidth: 1.5,
            }),
            (0, D.jsx)(`path`, {
              d: `M6 31 V58 Q6 66 14 66 H39 Q46 66 46 58 V31 M54 31 V58 Q54 66 62 66 H87 Q94 66 94 58 V31`,
              fill: `none`,
              stroke: j,
              strokeWidth: 1.6,
            }),
            (0, D.jsx)(`path`, {
              d: `M7 41 H45 V58 Q45 65 39 65 H14 Q7 65 7 58 Z M55 41 H93 V58 Q93 65 87 65 H62 Q55 65 55 58 Z`,
              fill: `var(--learning-block-accent-surface)`,
            }),
            [15, 38, 62, 85].map((e) =>
              (0, D.jsx)(
                `rect`,
                { x: e - 2.5, y: 26, width: 5, height: 33, rx: 1.5, fill: j },
                e,
              ),
            ),
            n > 0
              ? (0, D.jsx)(`rect`, {
                  x: 41,
                  y: 59 - n,
                  width: 4,
                  height: n,
                  rx: 1.5,
                  fill: O,
                })
              : null,
            r > 0
              ? (0, D.jsx)(`rect`, {
                  x: 88,
                  y: 59 - r,
                  width: 4,
                  height: r,
                  rx: 1.5,
                  fill: k,
                })
              : null,
          ],
        });
      }),
      (W = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = w(e),
          a = t === `thumbnail`,
          o = i.electrolyte === `silver nitrate`,
          s = o ? O : k;
        if (a)
          return (0, D.jsx)(`div`, {
            className: `flex h-full min-h-0 w-full items-center justify-center`,
            role: `img`,
            "aria-label": n.formatMessage(
              {
                id: `learningBlock.faradaysLawElectrolysis.thumbnail`,
                defaultMessage: `Two electrolytic cells in series receive {charge} kilocoulombs. The silver and copper deposits have different masses at the negative cathodes.`,
              },
              { charge: L(n, i.charge_kc) },
            ),
            children: (0, D.jsx)(U, {
              silverMassG: i.silverMassG,
              copperMassG: i.copperMassG,
            }),
          });
        let c =
            i.charge_kc === 0
              ? []
              : [
                  {
                    from: { x: i.charge_kc, y: 0 },
                    to: { x: i.charge_kc, y: i.selectedMassG },
                    kind: `guide`,
                    stroke: s,
                    strokeWidth: 1.3,
                    strokeDasharray: `4 3`,
                  },
                  {
                    from: { x: 0, y: i.selectedMassG },
                    to: { x: i.charge_kc, y: i.selectedMassG },
                    kind: `guide`,
                    stroke: s,
                    strokeWidth: 1.3,
                    strokeDasharray: `4 3`,
                  },
                ],
          l = {
            x: i.charge_kc,
            y: i.silverMassG,
            active: o,
            appearance: {
              fill: O,
              stroke: M,
              strokeWidth: 1.2,
              radius: o ? 4.5 : 3.4,
            },
          },
          u = {
            x: i.charge_kc,
            y: i.copperMassG,
            active: !o,
            appearance: {
              fill: k,
              stroke: M,
              strokeWidth: 1.2,
              radius: o ? 3.4 : 4.5,
            },
          };
        return (0, D.jsxs)(`div`, {
          className: `text-token-text-primary flex w-full flex-col`,
          children: [
            (0, D.jsx)(`div`, {
              className: `h-[128px]`,
              children: (0, D.jsx)(H, {
                electrolyte: i.electrolyte,
                silverMassG: i.silverMassG,
                copperMassG: i.copperMassG,
              }),
            }),
            (0, D.jsx)(x, {
              canvasSize: { width: 360, height: 220, padding: 0 },
              viewport: {
                mode: `bounds`,
                bounds: N,
                equalScale: !1,
                paddingUnits: 0,
                refreshOnDataChange: !1,
              },
              series: [
                {
                  id: `silver-mass`,
                  kind: `line-segment`,
                  from: { x: 0, y: 0 },
                  to: { x: 200, y: i.silverSlopeGPerKc * 200 },
                  stroke: O,
                  strokeWidth: o ? 2.6 : 2,
                  opacity: o ? 1 : 0.68,
                },
                {
                  id: `copper-mass`,
                  kind: `line-segment`,
                  from: { x: 0, y: 0 },
                  to: { x: 200, y: i.copperSlopeGPerKc * 200 },
                  stroke: k,
                  strokeWidth: o ? 2 : 2.6,
                  opacity: o ? 0.68 : 1,
                },
              ],
              segments: c,
              points: i.charge_kc === 0 ? [o ? l : u] : o ? [u, l] : [l, u],
              legend: [
                { label: `Ag`, stroke: O, strokeWidth: 2.5 },
                { label: `Cu`, stroke: k, strokeWidth: 2.5 },
              ],
              ariaLabel: n.formatMessage(
                {
                  id: `learningBlock.faradaysLawElectrolysis.visualization`,
                  defaultMessage: `Two electrolytic cells in series receive the same {charge} kilocoulombs. Electrons enter each negative cathode and metal is deposited there. The selected {electrolyte} cathode needs {electronCount, plural, one {# electron} other {# electrons}} per metal ion and deposits {selectedMassCount, plural, one {{selectedMass} gram} other {{selectedMass} grams}}. Silver deposits {silverMassCount, plural, one {{silverMass} gram} other {{silverMass} grams}} and copper deposits {copperMassCount, plural, one {{copperMass} gram} other {{copperMass} grams}} at the selected charge; their mass-versus-charge lines pass through the origin and have different slopes because their molar masses per electron differ.`,
                },
                {
                  charge: L(n, i.charge_kc),
                  electrolyte: z(n, i.electrolyte),
                  electronCount: i.selectedElectronCount,
                  selectedMass: L(n, i.selectedMassG),
                  selectedMassCount: i.selectedMassG,
                  silverMass: L(n, i.silverMassG),
                  silverMassCount: i.silverMassG,
                  copperMass: L(n, i.copperMassG),
                  copperMassCount: i.copperMassG,
                },
              ),
              showCoordinateTooltip: !1,
              formatCoordinateValue: (e) =>
                n.formatNumber(e, { maximumFractionDigits: 0 }),
              xAxisLabel: n.formatMessage({
                id: `learningBlock.faradaysLawElectrolysis.axis.charge`,
                defaultMessage: `Charge (kC)`,
              }),
              xAxisLabelFormat: `text`,
              yAxisLabel: n.formatMessage({
                id: `learningBlock.faradaysLawElectrolysis.axis.mass`,
                defaultMessage: `Mass (g)`,
              }),
              yAxisLabelFormat: `text`,
              yAxisLabelRotation: -90,
              presentationMode: t,
            }),
          ],
        });
      }));
  }))();
}
G();
export { B as Caption, V as Controls, W as Visualization };
//# sourceMappingURL=visualization-e45c0c7e4bbd.js.map
