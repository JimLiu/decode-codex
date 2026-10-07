import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as m,
  i as h,
  n as g,
  o as _,
  r as v,
  t as y,
} from "./model-ee630e26d3f1.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      m(),
      (b = r()),
      (x = `var(--learning-block-color-primary)`),
      (S = `var(--learning-block-color-secondary)`),
      (C = `var(--text-primary)`),
      (w = `var(--text-secondary)`),
      (T = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (E = 384),
      (D = 232),
      (O = 104),
      (k = [54, 100, 146, 192, 238]),
      (A = ({
        color: e,
        dataId: t,
        height: n,
        text: r,
        width: i,
        x: a,
        y: o,
      }) =>
        (0, b.jsx)(`foreignObject`, {
          "data-localized-text": t,
          x: a,
          y: o,
          width: i,
          height: n,
          children: (0, b.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center text-center text-xs font-semibold`,
            style: { color: e, overflowWrap: `anywhere`, wordBreak: `normal` },
            children: r,
          }),
        })),
      (j = ({ carbonNumber: e, role: t, x: n, y: r }) =>
        (0, b.jsxs)(`g`, {
          "data-original-carbon": e,
          children: [
            (0, b.jsx)(`circle`, {
              cx: n,
              cy: r,
              r: 11,
              fill: T,
              stroke: t === `beta` ? x : C,
              strokeWidth: 2,
            }),
            (0, b.jsx)(`text`, {
              x: n,
              y: r + 4,
              textAnchor: `middle`,
              fill: t === `beta` ? x : C,
              className: `text-xs font-semibold`,
              children: `C`,
            }),
            (0, b.jsx)(`text`, {
              x: n,
              y: r + 29,
              textAnchor: `middle`,
              fill: t ? x : w,
              className: `text-xs font-semibold`,
              children:
                t === `alpha`
                  ? `C${e} · α`
                  : t === `beta`
                    ? `C${e} · β`
                    : `C${e}`,
            }),
          ],
        })),
      (M = ({ double: e = !1, x1: t, x2: n, y: r }) =>
        (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(p, {
              from: { x: t, y: e ? r - 3 : r },
              to: { x: n, y: e ? r - 3 : r },
              variant: `solidNeutral`,
              color: C,
              strokeWidth: 2,
            }),
            e
              ? (0, b.jsx)(p, {
                  from: { x: t, y: r + 3 },
                  to: { x: n, y: r + 3 },
                  variant: `solidNeutral`,
                  color: C,
                  strokeWidth: 2,
                })
              : null,
          ],
        })),
      (N = ({ color: e = C, x: t, y: n }) =>
        (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(p, {
              from: { x: t - 4, y: n - 11 },
              to: { x: t - 4, y: n - 34 },
              variant: `solidNeutral`,
              color: e,
              strokeWidth: 2,
            }),
            (0, b.jsx)(p, {
              from: { x: t + 4, y: n - 11 },
              to: { x: t + 4, y: n - 34 },
              variant: `solidNeutral`,
              color: e,
              strokeWidth: 2,
            }),
            (0, b.jsx)(`text`, {
              x: t,
              y: n - 41,
              textAnchor: `middle`,
              fill: e,
              className: `text-xs font-semibold`,
              children: `O`,
            }),
          ],
        })),
      (P = ({ x: e, y: t }) =>
        (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(p, {
              from: { x: e + 11, y: t },
              to: { x: e + 43, y: t },
              variant: `solidNeutral`,
              color: C,
              strokeWidth: 2,
            }),
            (0, b.jsx)(`text`, {
              x: e + 49,
              y: t + 4,
              textAnchor: `start`,
              fill: w,
              className: `text-xs font-semibold`,
              children: `S-CoA`,
            }),
          ],
        })),
      (F = ({ x: e, y: t }) =>
        (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(p, {
              from: { x: e - 11, y: t },
              to: { x: e - 29, y: t - 12 },
              variant: `solidNeutral`,
              color: C,
              strokeWidth: 2,
            }),
            (0, b.jsx)(p, {
              from: { x: e - 11, y: t },
              to: { x: e - 29, y: t + 12 },
              variant: `solidNeutral`,
              color: C,
              strokeWidth: 2,
            }),
          ],
        })),
      (I = ({ stepIndex: e }) => {
        let t =
          e === 1
            ? `FAD  →  FADH₂`
            : e === 2
              ? `H₂O`
              : e === 3
                ? `NAD⁺  →  NADH + H⁺`
                : e === 4
                  ? `CoA-SH`
                  : null;
        return t
          ? (0, b.jsxs)(`g`, {
              "data-layout-region": `reaction-cue`,
              children: [
                (0, b.jsx)(`rect`, {
                  x: 108,
                  y: 188,
                  width: 168,
                  height: 30,
                  rx: 15,
                  fill: `var(--learning-block-accent-surface)`,
                }),
                (0, b.jsx)(`text`, {
                  x: 192,
                  y: 207,
                  textAnchor: `middle`,
                  fill: x,
                  className: `text-xs font-semibold`,
                  children: t,
                }),
              ],
            })
          : null;
      }),
      (L = ({ stepIndex: e }) => {
        let t = e === 1,
          n = e === 2,
          r = e === 3;
        return (0, b.jsxs)(`g`, {
          "data-layout-region": `reaction-stage`,
          children: [
            (0, b.jsx)(F, { x: k[0], y: O }),
            k
              .slice(0, -1)
              .map((e, n) =>
                (0, b.jsx)(
                  M,
                  { x1: e + 11, x2: k[n + 1] - 11, y: O, double: n === 2 && t },
                  `bond-${e}`,
                ),
              ),
            k.map((e, t) => {
              let n = 5 - t;
              return (0, b.jsx)(
                j,
                {
                  x: e,
                  y: O,
                  carbonNumber: n,
                  role: n === 3 ? `beta` : n === 2 ? `alpha` : void 0,
                },
                e,
              );
            }),
            (0, b.jsx)(N, { x: k[4], y: O }),
            (0, b.jsx)(P, { x: k[4], y: O }),
            n
              ? (0, b.jsxs)(`g`, {
                  children: [
                    (0, b.jsx)(p, {
                      from: { x: k[2], y: 93 },
                      to: { x: k[2], y: 70 },
                      variant: `solidAccent`,
                      color: x,
                      strokeWidth: 2,
                    }),
                    (0, b.jsx)(`text`, {
                      x: k[2],
                      y: 63,
                      textAnchor: `middle`,
                      fill: x,
                      className: `text-xs font-semibold`,
                      children: `OH`,
                    }),
                  ],
                })
              : null,
            r ? (0, b.jsx)(N, { x: k[2], y: O, color: x }) : null,
          ],
        });
      }),
      (R = ({ acetylLabel: e, shortenedLabel: t }) =>
        (0, b.jsxs)(`g`, {
          "data-layout-region": `reaction-stage`,
          children: [
            (0, b.jsx)(A, {
              x: 16,
              y: 8,
              width: 205,
              height: 30,
              color: S,
              dataId: `shortened-acyl-coa`,
              text: t,
            }),
            (0, b.jsx)(F, { x: k[0], y: 84 }),
            (0, b.jsx)(M, { x1: k[0] + 11, x2: k[1] - 11, y: 84 }),
            (0, b.jsx)(M, { x1: k[1] + 11, x2: k[2] - 11, y: 84 }),
            (0, b.jsx)(j, { x: k[0], y: 84, carbonNumber: 5, role: `beta` }),
            (0, b.jsx)(j, { x: k[1], y: 84, carbonNumber: 4, role: `alpha` }),
            (0, b.jsx)(j, { x: k[2], y: 84, carbonNumber: 3 }),
            (0, b.jsx)(N, { x: k[2], y: 84, color: x }),
            (0, b.jsx)(P, { x: k[2], y: 84 }),
            (0, b.jsx)(A, {
              x: 16,
              y: 143,
              width: 140,
              height: 30,
              color: S,
              dataId: `acetyl-coa`,
              text: e,
            }),
            (0, b.jsx)(j, { x: k[3], y: 158, carbonNumber: 2 }),
            (0, b.jsx)(M, { x1: k[3] + 11, x2: k[4] - 11, y: 158 }),
            (0, b.jsx)(j, { x: k[4], y: 158, carbonNumber: 1 }),
            (0, b.jsx)(N, { x: k[4], y: 158 }),
            (0, b.jsx)(P, { x: k[4], y: 158 }),
            (0, b.jsx)(p, {
              from: { x: 169, y: 119 },
              to: { x: 169, y: 143 },
              variant: `guideDashed`,
              color: x,
              strokeWidth: 1.5,
            }),
          ],
        })),
      (z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = g(e),
          o = r.formatMessage({
            id: `learningBlock.betaOxidationCycle.control.step`,
            defaultMessage: `Beta-oxidation stage`,
          });
        return (0, b.jsx)(c, {
          children: (0, b.jsx)(d, {
            inputs: [
              {
                ariaLabel: o,
                ariaValueText: h(a.activeStep, r),
                min: y.min,
                max: y.max,
                step: y.step,
                sliderStyle: `stepped`,
                value: a.safeValues.stepIndex,
                onChange: (e) =>
                  t(
                    _({ stepIndex: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = g(e);
        return (0, b.jsxs)(l, {
          children: [
            (0, b.jsx)(s, { variant: `title`, children: h(r.activeStep, t) }),
            (0, b.jsx)(s, { children: v(e, t) }),
          ],
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = g(e),
          a = t === `thumbnail`,
          o = i.activeStep.key === `thiolysis`,
          s = r.formatMessage({
            id: `learningBlock.betaOxidationCycle.diagram.shortenedAcylCoa`,
            defaultMessage: `Fatty acyl-CoA (two carbons shorter)`,
          }),
          c = r.formatMessage({
            id: `learningBlock.betaOxidationCycle.diagram.acetylCoa`,
            defaultMessage: `Acetyl-CoA`,
          }),
          l = r.formatMessage(
            {
              id: `learningBlock.betaOxidationCycle.visualizationSummary`,
              defaultMessage: `Beta oxidation: {step}. {description}`,
            },
            { step: h(i.activeStep, r), description: v(e, r) },
          );
        return a
          ? (0, b.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-5`,
              children: (0, b.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 100 100`,
                role: `img`,
                "aria-label": l,
                className: `h-full max-h-none w-full max-w-none`,
                children: [
                  (0, b.jsx)(p, {
                    from: { x: 8, y: 28 },
                    to: { x: 92, y: 28 },
                    variant: `solidNeutral`,
                    color: C,
                    strokeWidth: 2,
                  }),
                  [18, 34, 50, 66, 82].map((e, t) =>
                    (0, b.jsx)(
                      `circle`,
                      {
                        cx: e,
                        cy: 28,
                        r: 6,
                        fill: T,
                        stroke: t === 2 ? x : C,
                        strokeWidth: 2,
                      },
                      e,
                    ),
                  ),
                  (0, b.jsx)(p, {
                    from: { x: 50, y: 42 },
                    to: { x: 50, y: 56 },
                    variant: `roundedArrowAccent`,
                    color: x,
                    strokeWidth: 2,
                    arrowHeadLength: 5,
                    arrowHeadHalfWidth: 4,
                  }),
                  (0, b.jsx)(p, {
                    from: { x: 8, y: 72 },
                    to: { x: 45, y: 72 },
                    variant: `solidNeutral`,
                    color: C,
                    strokeWidth: 2,
                  }),
                  (0, b.jsx)(p, {
                    from: { x: 59, y: 72 },
                    to: { x: 92, y: 72 },
                    variant: `solidNeutral`,
                    color: C,
                    strokeWidth: 2,
                  }),
                  (0, b.jsx)(`circle`, {
                    cx: 25,
                    cy: 72,
                    r: 6,
                    fill: T,
                    stroke: x,
                  }),
                  (0, b.jsx)(`circle`, {
                    cx: 75,
                    cy: 72,
                    r: 6,
                    fill: T,
                    stroke: C,
                  }),
                ],
              }),
            })
          : (0, b.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center px-4 pt-4 pb-4`,
              children: (0, b.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${E} ${D}`,
                role: `img`,
                "aria-label": l,
                className: `max-h-[232px] max-w-[500px]`,
                children: [
                  o
                    ? (0, b.jsx)(R, { shortenedLabel: s, acetylLabel: c })
                    : (0, b.jsx)(L, { stepIndex: i.safeValues.stepIndex }),
                  (0, b.jsx)(I, { stepIndex: i.safeValues.stepIndex }),
                ],
              }),
            });
      }));
  }))();
}
H();
export {
  B as BetaOxidationCaption,
  z as BetaOxidationControls,
  V as BetaOxidationVisualization,
};
//# sourceMappingURL=visualization-6614f0e744ce.js.map
