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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as g,
  i as _,
  n as v,
  r as y,
  t as b,
} from "./model-94e102697f8c.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      (x = i()),
      n(),
      c(),
      f(),
      m(),
      _(),
      (S = a()),
      (C = 384),
      (w = 304),
      (T = `88 112 208 176`),
      (E = C / 2),
      (D = 264),
      (O = `var(--learning-block-color-blue, var(--blue-500, #0077d9))`),
      (k = `var(--learning-block-color-pink, var(--pink-500, #d93477))`),
      (A = 2.4),
      (j = `var(--learning-block-color-orange, var(--orange-500, #d97706))`),
      (M = `var(--text-secondary, #5d5d5d)`),
      (N = [
        -90, -45, -135, 0, 180, -68, -112, -20, -160, 22, 158, 48, 132, 70, 110,
        90,
      ]),
      (P = [
        { x: 80, y: 152, angle: 0 },
        { x: 304, y: 152, angle: 180 },
        { x: 104, y: 112, angle: -24 },
        { x: 280, y: 112, angle: 204 },
      ]),
      (F = (e) => (e * Math.PI) / 180),
      (I = (e, t, n) => {
        let r = Math.cos(e),
          i = Math.sin(e);
        return 1 / Math.sqrt((r * r) / t ** 2 + (i * i) / n ** 2);
      }),
      (L = (e, t, n, r, i) =>
        Array.from({ length: 8 }, (a, o) => {
          let s = o / 7,
            c = i + (r - i) * s,
            l = o === 0 || o === 7 ? 0 : o % 2 ? 2.2 : -2.2;
          return {
            x: e + Math.cos(n) * c + Math.cos(n + Math.PI / 2) * l,
            y: t + Math.sin(n) * c + Math.sin(n + Math.PI / 2) * l,
          };
        })),
      (R = ({ points: e }) =>
        (0, S.jsx)(`g`, {
          "data-detergent-tail": `true`,
          children: e.slice(1).map((t, n) =>
            (0, S.jsx)(
              h,
              {
                from: e[n],
                to: t,
                variant: `solidAccent`,
                color: k,
                strokeWidth: A,
              },
              n,
            ),
          ),
        })),
      (z = ({
        centerX: e,
        centerY: t,
        angleDegrees: n,
        radiusX: r,
        radiusY: i,
      }) => {
        let a = F(n),
          o = I(a, r, i),
          s = o + 24,
          c = e + Math.cos(a) * s,
          l = t + Math.sin(a) * s;
        return (0, S.jsxs)(`g`, {
          children: [
            (0, S.jsx)(R, { points: L(e, t, a, o * 0.42, s - 4) }),
            (0, S.jsx)(`circle`, { cx: c, cy: l, r: 5, fill: O }),
          ],
        });
      }),
      (B = ({ x: e, y: t, angle: n, opacity: r }) => {
        let i = F(n),
          a = e - Math.cos(i) * 24,
          o = t - Math.sin(i) * 24;
        return (0, S.jsxs)(`g`, {
          opacity: r,
          children: [
            (0, S.jsx)(R, { points: L(a, o, i, 0, 22) }),
            (0, S.jsx)(`circle`, { cx: e, cy: t, r: 4, fill: O }),
          ],
        });
      }),
      (V = ({ x: e, y: t, width: n, height: r, locale: i, children: a }) =>
        (0, S.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, S.jsx)(`div`, {
            dir: `auto`,
            lang: i,
            className: `text-token-text-primary flex h-full w-full items-center justify-center px-1 text-center [overflow-wrap:anywhere] break-words`,
            children: (0, S.jsx)(`span`, { className: `text-xs`, children: a }),
          }),
        })),
      (H = ({ scene: e, isThumbnail: t }) => {
        let n = r(),
          i = y(e.stage, n),
          a = n.formatMessage({
            id: `learningBlock.detergentMicelleGrease.waterLabel`,
            defaultMessage: `Water`,
          }),
          o = n.formatMessage({
            id: `learningBlock.detergentMicelleGrease.headLabel`,
            defaultMessage: `Hydrophilic head`,
          }),
          s = n.formatMessage({
            id: `learningBlock.detergentMicelleGrease.tailLabel`,
            defaultMessage: `Hydrophobic tail`,
          }),
          c = n.formatMessage(
            {
              id: `learningBlock.detergentMicelleGrease.visualizationAriaLabel`,
              defaultMessage: `{stage}. At {concentration, plural, one {# percent} other {# percent}} of the modeled detergent range, hydrophobic tails point into the grease while hydrophilic heads face the water.`,
            },
            { stage: i, concentration: Math.round(e.concentration) },
          );
        return (0, S.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: t ? T : `0 0 ${C} ${w}`,
          role: `img`,
          "aria-label": c,
          className: t
            ? `h-full max-h-none w-full max-w-none`
            : `max-h-[288px] max-w-[416px]`,
          children: [
            (0, S.jsx)(`path`, {
              d: `M 48 ${D} Q ${E} 260 336 ${D} L 336 272 L 48 272 Z`,
              fill: M,
              fillOpacity: 0.12,
            }),
            e.liftProgress < 1
              ? (0, S.jsx)(`ellipse`, {
                  cx: E,
                  cy: 265,
                  rx: 48 * (1 - e.liftProgress),
                  ry: 4,
                  fill: j,
                  opacity: 0.22 * (1 - e.liftProgress),
                })
              : null,
            (0, S.jsx)(`ellipse`, {
              cx: E,
              cy: e.centerY,
              rx: e.greaseRadiusX,
              ry: e.greaseRadiusY,
              fill: j,
            }),
            N.slice(0, e.moleculeCount).map((t) =>
              (0, S.jsx)(
                z,
                {
                  centerX: E,
                  centerY: e.centerY,
                  angleDegrees: t,
                  radiusX: e.greaseRadiusX,
                  radiusY: e.greaseRadiusY,
                },
                t,
              ),
            ),
            e.dispersionProgress < 1
              ? P.slice(0, e.freeMoleculeCount).map((t, n) =>
                  (0, S.jsx)(
                    B,
                    { ...t, opacity: 0.55 * (1 - e.dispersionProgress) },
                    n,
                  ),
                )
              : null,
            t
              ? null
              : (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(V, {
                      x: 96,
                      y: 0,
                      width: 192,
                      height: 32,
                      locale: n.locale,
                      children: a,
                    }),
                    (0, S.jsx)(`g`, {
                      transform: `translate(104 40)`,
                      children: (0, S.jsx)(`circle`, {
                        cx: 0,
                        cy: 0,
                        r: 5,
                        fill: O,
                      }),
                    }),
                    (0, S.jsx)(V, {
                      x: 32,
                      y: 48,
                      width: 144,
                      height: 48,
                      locale: n.locale,
                      children: o,
                    }),
                    (0, S.jsx)(`g`, {
                      transform: `translate(280 40)`,
                      children: (0, S.jsx)(R, {
                        points: [
                          { x: -8, y: 0 },
                          { x: -4, y: -4 },
                          { x: 0, y: 4 },
                          { x: 4, y: -4 },
                          { x: 8, y: 0 },
                        ],
                      }),
                    }),
                    (0, S.jsx)(V, {
                      x: 208,
                      y: 48,
                      width: 144,
                      height: 48,
                      locale: n.locale,
                      children: s,
                    }),
                  ],
                }),
          ],
        });
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = g(e),
          s = i.formatMessage({
            id: `learningBlock.detergentMicelleGrease.concentrationLabel`,
            defaultMessage: `Relative detergent`,
          });
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.detergentMicelleGrease.controlsDescription`,
            defaultMessage: `Increase the relative detergent amount to see surfactant molecules surround and suspend grease in water.`,
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              {
                variable: s,
                unit: `%`,
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.relativeDetergentAmountPercent,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.detergentMicelleGrease.concentrationAriaLabel`,
                  defaultMessage: `Relative detergent amount`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.detergentMicelleGrease.concentrationAriaValue`,
                    defaultMessage: `{concentration, plural, one {# percent} other {# percent}} of the modeled detergent range`,
                  },
                  {
                    concentration: Math.round(a.relativeDetergentAmountPercent),
                  },
                ),
                onChange: (e) => {
                  (0, x.startTransition)(() => {
                    n(
                      g({ relativeDetergentAmountPercent: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = v(e);
        return (0, S.jsx)(d, {
          children: (0, S.jsx)(l, { children: y(n.stage, t) }),
        });
      }),
      (G = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = (0, x.useDeferredValue)(e),
          r = v(n),
          i = t === `thumbnail`;
        return (0, S.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `` : `learning-block-wide-safe-spacing px-6 pt-6 pb-6`}`,
          children: (0, S.jsx)(H, { scene: r, isThumbnail: i }),
        });
      }));
  }))();
}
K();
export {
  W as DetergentMicelleGreaseCaption,
  U as DetergentMicelleGreaseControls,
  G as DetergentMicelleGreaseVisualization,
};
//# sourceMappingURL=visualization-27f07692d2bb.js.map
