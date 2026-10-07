import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, o as f } from "./format-number-input-b026fe0339b2.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./svg-arrow-110061980a04.js";
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((b = { min: 0, max: 1.2, step: 0.1, defaultValue: 0.8 }),
      (x = { min: 0, max: 1.2, step: 0.1, defaultValue: 0.2 }),
      (S = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (C = [
        { x: 355, depth: 0.04 },
        { x: 387, depth: 0.08 },
        { x: 370, depth: 0.18 },
        { x: 394, depth: 0.26 },
        { x: 351, depth: 0.32 },
        { x: 380, depth: 0.42 },
        { x: 341, depth: 0.55 },
        { x: 362, depth: 0.64 },
        { x: 394, depth: 0.7 },
        { x: 332, depth: 0.83 },
        { x: 381, depth: 0.88 },
        { x: 350, depth: 0.96 },
      ]),
      (w = (e) => {
        let t = S(e.soluteEffect, b.min, b.max, b.defaultValue),
          n = S(e.pressure, x.min, x.max, x.defaultValue),
          r = -t,
          i = r + n,
          a = -i;
        return {
          soluteEffect: t,
          pressure: n,
          leftSolute: 0,
          leftPressure: 0,
          leftTotal: 0,
          rightSolute: r,
          rightPressure: n,
          rightTotal: Math.abs(i) < 1e-9 ? 0 : i,
          difference: Math.abs(a) < 1e-9 ? 0 : a,
          direction: Math.abs(a) < 1e-9 ? `balanced` : a > 0 ? `right` : `left`,
        };
      }),
      (T = (e) => {
        let t = Math.max(-32, Math.min(32, e.difference * 36)),
          n = 116 + t,
          r = 116 - t,
          i = Math.round((e.soluteEffect / b.max) * C.length),
          a = r + 14,
          o = Math.min(1, Math.abs(e.difference) / 1.2);
        return {
          leftLevel: n,
          rightLevel: r,
          soluteParticles: C.slice(0, i).map(({ x: e, depth: t }) => ({
            x: e,
            y: a + t * (242 - a),
          })),
          pressureArrowLength:
            e.pressure === 0 ? 0 : 22 + (e.pressure / x.max) * 44,
          flowArrowLength: e.direction === `balanced` ? 0 : 40 + o * 76,
          flowPacketCount:
            e.direction === `balanced` ? 0 : Math.max(1, Math.ceil(o * 4)),
        };
      }));
  }))();
}
var D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (d(),
      n(),
      s(),
      m(),
      g(),
      a(),
      v(),
      E(),
      (D = i()),
      (O = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (k = (e, t) => O(e, t).replaceAll(`,`, `{,}`)),
      (A = ({
        state: e,
        geometry: t,
        pressureLabel: n,
        progress: r,
        isThumbnail: i,
      }) => {
        let a = e.direction === `right` ? 198 : 322,
          o = e.direction === `right` ? 322 : 198;
        return (0, D.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 520 286`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, D.jsx)(`path`, {
              d: `M 148 56 V 176 Q 148 244 216 244 H 304 Q 372 244 372 176 V 56`,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeWidth: 104,
              strokeLinecap: `butt`,
              strokeLinejoin: `round`,
              opacity: 0.9,
            }),
            (0, D.jsx)(`path`, {
              d: `M 148 56 V 176 Q 148 244 216 244 H 304 Q 372 244 372 176 V 56`,
              fill: `none`,
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 98,
              strokeLinecap: `butt`,
              strokeLinejoin: `round`,
            }),
            (0, D.jsx)(`path`, {
              d: `M 148 ${t.leftLevel} V 176 Q 148 244 216 244 H 304 Q 372 244 372 176 V ${t.rightLevel}`,
              fill: `none`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: 90,
              strokeLinecap: `butt`,
              strokeLinejoin: `round`,
              opacity: 0.22,
            }),
            (0, D.jsx)(_, {
              from: { x: 105, y: t.leftLevel },
              to: { x: 191, y: t.leftLevel },
              variant: `solidAccent`,
              color: `var(--learning-block-color-secondary)`,
              strokeWidth: 2.5,
              opacity: 0.9,
            }),
            (0, D.jsx)(_, {
              from: { x: 329, y: t.rightLevel },
              to: { x: 415, y: t.rightLevel },
              variant: `solidAccent`,
              color: `var(--learning-block-color-secondary)`,
              strokeWidth: 2.5,
              opacity: 0.9,
            }),
            t.soluteParticles.map(({ x: e, y: t }, n) =>
              (0, D.jsx)(
                `circle`,
                {
                  cx: e,
                  cy: t,
                  r: i ? 5 : 4.5,
                  fill: `var(--learning-block-color-companion)`,
                  opacity: 0.92 - (n % 3) * 0.1,
                },
                `${e}-${n}`,
              ),
            ),
            (0, D.jsx)(_, {
              from: { x: 260, y: 208 },
              to: { x: 260, y: 280 },
              variant: `guideDashed`,
              color: `var(--learning-block-color-primary)`,
              strokeWidth: 2.5,
              opacity: 0.95,
            }),
            e.direction === `balanced`
              ? null
              : (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(y, {
                      anchor: { x: a, y: 244 },
                      toward: { x: o, y: 244 },
                      size: 1,
                      minLength: t.flowArrowLength,
                      maxLength: t.flowArrowLength,
                      strokeWidth: 3,
                      color: `var(--learning-block-color-primary)`,
                      label: i ? void 0 : `H_2O`,
                      labelFormat: `katex`,
                      labelPlacement: `below`,
                      labelOffsetPx: 18,
                      labelFontSize: 12,
                    }),
                    Array.from({ length: t.flowPacketCount }, (e, n) => {
                      let s = (r + n / t.flowPacketCount) % 1,
                        c = a + (o - a) * s;
                      return (0, D.jsx)(
                        `circle`,
                        {
                          cx: c,
                          cy: 244,
                          r: i ? 3.7 : 3.2,
                          fill: `var(--learning-block-color-primary)`,
                        },
                        `water-${n}`,
                      );
                    }),
                  ],
                }),
            t.pressureArrowLength > 0
              ? (0, D.jsx)(y, {
                  anchor: { x: 372, y: 12 },
                  toward: { x: 372, y: 150 },
                  size: 1,
                  minLength: t.pressureArrowLength,
                  maxLength: t.pressureArrowLength,
                  strokeWidth: 3,
                  color: `var(--learning-block-color-third)`,
                  label: i ? void 0 : n,
                  labelPlacement: `right`,
                  labelOffsetPx: 20,
                  labelFontSize: 12,
                })
              : null,
          ],
        });
      }),
      (j = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = w(e),
          s = T(a),
          c = n === `thumbnail`,
          l =
            a.direction === `right`
              ? i.formatMessage({
                  id: `learningBlock.waterPotential.movement.right`,
                  defaultMessage: `Net water moves right`,
                })
              : a.direction === `left`
                ? i.formatMessage({
                    id: `learningBlock.waterPotential.movement.left`,
                    defaultMessage: `Net water moves left`,
                  })
                : i.formatMessage({
                    id: `learningBlock.waterPotential.movement.balanced`,
                    defaultMessage: `No net water movement`,
                  }),
          u = i.formatMessage({
            id: `learningBlock.waterPotential.pressureArrow`,
            defaultMessage: `Pressure`,
          }),
          d = i.formatMessage(
            {
              id: `learningBlock.waterPotential.visualization.aria`,
              defaultMessage: `U-tube water-potential comparison. Left: solute potential {leftSoluteCount, plural, one {{leftSolute} megapascal} other {{leftSolute} megapascals}}, pressure potential {leftPressureCount, plural, one {{leftPressure} megapascal} other {{leftPressure} megapascals}}, total {leftTotalCount, plural, one {{leftTotal} megapascal} other {{leftTotal} megapascals}}. Right: solute potential {rightSoluteCount, plural, one {{rightSolute} megapascal} other {{rightSolute} megapascals}}, pressure potential {rightPressureCount, plural, one {{rightPressure} megapascal} other {{rightPressure} megapascals}}, total {rightTotalCount, plural, one {{rightTotal} megapascal} other {{rightTotal} megapascals}}. {movement}.`,
            },
            {
              leftSoluteCount: f(a.leftSolute, { maximumFractionDigits: 1 }),
              leftPressureCount: f(a.leftPressure, {
                maximumFractionDigits: 1,
              }),
              leftTotalCount: f(a.leftTotal, { maximumFractionDigits: 1 }),
              rightSoluteCount: f(a.rightSolute, { maximumFractionDigits: 1 }),
              rightPressureCount: f(a.rightPressure, {
                maximumFractionDigits: 1,
              }),
              rightTotalCount: f(a.rightTotal, { maximumFractionDigits: 1 }),
              leftSolute: O(i, a.leftSolute),
              leftPressure: O(i, a.leftPressure),
              leftTotal: O(i, a.leftTotal),
              rightSolute: O(i, a.rightSolute),
              rightPressure: O(i, a.rightPressure),
              rightTotal: O(i, a.rightTotal),
              movement: l,
            },
          );
        if (c)
          return (0, D.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            "aria-label": d,
            children: (0, D.jsx)(A, {
              state: a,
              geometry: s,
              pressureLabel: u,
              progress: 0.5,
              isThumbnail: !0,
            }),
          });
        let p = 2.8 - Math.min(1, Math.abs(a.difference) / 1.2) * 1.5;
        return (0, D.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 py-6`,
          role: `img`,
          "aria-label": d,
          children: (0, D.jsxs)(`div`, {
            className: `flex h-[236px] w-full max-w-[520px] min-w-0 flex-col`,
            children: [
              (0, D.jsxs)(`div`, {
                className: `grid w-full grid-cols-2 gap-4 text-center text-xs font-semibold`,
                children: [
                  (0, D.jsx)(`span`, {
                    children: (0, D.jsx)(t, {
                      id: `learningBlock.waterPotential.left.title`,
                      defaultMessage: `1 · Pure water`,
                    }),
                  }),
                  (0, D.jsx)(`span`, {
                    children: (0, D.jsx)(t, {
                      id: `learningBlock.waterPotential.right.title`,
                      defaultMessage: `2 · Solute + pressure`,
                    }),
                  }),
                ],
              }),
              (0, D.jsx)(`div`, {
                className: `min-h-0 w-full flex-1`,
                children:
                  a.direction === `balanced`
                    ? (0, D.jsx)(A, {
                        state: a,
                        geometry: s,
                        pressureLabel: u,
                        progress: 0.5,
                        isThumbnail: !1,
                      })
                    : (0, D.jsx)(o, {
                        durationSeconds: p,
                        timeStepSeconds: 0.08,
                        children: ({ progress: e }) =>
                          (0, D.jsx)(A, {
                            state: a,
                            geometry: s,
                            pressureLabel: u,
                            progress: e,
                            isThumbnail: !1,
                          }),
                      }),
              }),
              (0, D.jsxs)(`div`, {
                className: `text-token-text-secondary mt-2 flex min-h-4 w-full items-center justify-center gap-2 text-center text-xs`,
                children: [
                  (0, D.jsx)(`span`, {
                    className: `border-token-border-heavy inline-block h-3 border-s-2 border-dashed`,
                  }),
                  (0, D.jsx)(t, {
                    id: `learningBlock.waterPotential.membrane`,
                    defaultMessage: `Selectively permeable membrane`,
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = w(e),
          o = { soluteEffect: a.soluteEffect, pressure: a.pressure };
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.waterPotential.controls.description`,
            defaultMessage: `Adjust the magnitude of the negative solute potential and the positive pressure on the right. Solute lowers its total water potential; pressure raises it. Compare the totals to predict net water movement.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              p(`soluteEffect`, b, o, n, {
                variable: i.formatMessage({
                  id: `learningBlock.waterPotential.controls.solute`,
                  defaultMessage: `Solute |Ψₛ|`,
                }),
                variableFormat: `text`,
                unit: `MPa`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.waterPotential.controls.solute.aria`,
                  defaultMessage: `Magnitude of the negative solute potential on the right`,
                }),
              }),
              p(`pressure`, x, o, n, {
                variable: i.formatMessage({
                  id: `learningBlock.waterPotential.controls.pressure`,
                  defaultMessage: `Pressure Ψₚ`,
                }),
                variableFormat: `text`,
                unit: `MPa`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.waterPotential.controls.pressure.aria`,
                  defaultMessage: `Positive pressure potential on the right`,
                }),
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = w(e),
          i = String.raw`1:\ \Psi_s=${k(t, n.leftSolute)}\;\Psi_p=${k(t, n.leftPressure)}\;\Psi=${k(t, n.leftTotal)}\,\mathrm{MPa}`,
          a = String.raw`2:\ \Psi_s=${k(t, n.rightSolute)}\;\Psi_p=${k(t, n.rightPressure)}\;\Psi=${k(t, n.rightTotal)}\,\mathrm{MPa}`,
          o =
            n.direction === `right`
              ? t.formatMessage({
                  id: `learningBlock.waterPotential.caption.right`,
                  defaultMessage: `Water moves right: left is higher`,
                })
              : n.direction === `left`
                ? t.formatMessage({
                    id: `learningBlock.waterPotential.caption.left`,
                    defaultMessage: `Water moves left: right is higher`,
                  })
                : t.formatMessage({
                    id: `learningBlock.waterPotential.caption.balanced`,
                    defaultMessage: `No net flow: totals are equal`,
                  });
        return (0, D.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(c, { format: `katex`, content: i }),
            (0, D.jsx)(c, { format: `katex`, content: a }),
            (0, D.jsx)(c, { content: o }),
          ],
        });
      }));
  }))();
}
P();
export {
  N as WaterPotentialCaption,
  M as WaterPotentialControls,
  j as WaterPotentialVisualization,
};
//# sourceMappingURL=visualization-200ed7e5a61a.js.map
