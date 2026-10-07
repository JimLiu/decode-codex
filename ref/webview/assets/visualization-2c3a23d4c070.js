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
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { o as _, u as v } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, t as S } from "./type-44fc1ec684df.js";
var C, w, T;
function E() {
  return (E = e(() => {
    (S(),
      (C = x.parameters.initial_phase.allowedValues),
      (w = x.parameters.initial_phase.defaultValue),
      (T = (e) => {
        let t = C.includes(e.initial_phase) ? e.initial_phase : w;
        return t === `La Niña`
          ? {
              phase: t,
              cloudCenter: 150,
              eastThermocline: 184,
              upwellingCount: 3,
              warmReach: 302,
              westThermocline: 236,
              windLength: 84,
            }
          : t === `El Niño`
            ? {
                phase: t,
                cloudCenter: 310,
                eastThermocline: 224,
                upwellingCount: 1,
                warmReach: 582,
                westThermocline: 228,
                windLength: 40,
              }
            : {
                phase: t,
                cloudCenter: 202,
                eastThermocline: 198,
                upwellingCount: 2,
                warmReach: 418,
                westThermocline: 232,
                windLength: 62,
              };
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      v(),
      y(),
      h(),
      E(),
      (D = i()),
      (O = `var(--orange-300)`),
      (k = `var(--blue-500)`),
      (A = `var(--blue-300)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--orange-700)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = (e, t) =>
        e === `La Niña`
          ? t.formatMessage({
              id: `learningBlock.elNinoLaNina.phase.laNina`,
              defaultMessage: `La Niña`,
            })
          : e === `El Niño`
            ? t.formatMessage({
                id: `learningBlock.elNinoLaNina.phase.elNino`,
                defaultMessage: `El Niño`,
              })
            : t.formatMessage({
                id: `learningBlock.elNinoLaNina.phase.neutral`,
                defaultMessage: `Neutral`,
              })),
      (F = (e, t) =>
        e === `La Niña`
          ? t.formatMessage({
              id: `learningBlock.elNinoLaNina.caption.laNina`,
              defaultMessage: `Stronger trades push warm water and rainfall west; eastern upwelling strengthens`,
            })
          : e === `El Niño`
            ? t.formatMessage({
                id: `learningBlock.elNinoLaNina.caption.elNino`,
                defaultMessage: `Weaker trades shift warm water and rainfall east; eastern upwelling weakens`,
              })
            : t.formatMessage({
                id: `learningBlock.elNinoLaNina.caption.neutral`,
                defaultMessage: `Westward trades hold warm water and rainfall west; cool water upwells in the east`,
              })),
      (I = ({ center: e, compact: t = !1 }) => {
        let n = t ? 34 : 42,
          r = t ? 0.78 : 1;
        return (0, D.jsx)(`path`, {
          d: `M ${e - 49 * r} ${n + 48 * r} C ${e - 65 * r} ${n + 48 * r} ${e - 66 * r} ${n + 29 * r} ${e - 50 * r} ${n + 25 * r} C ${e - 45 * r} ${n + 4 * r} ${e - 21 * r} ${n} ${e - 9 * r} ${n + 14 * r} C ${e + 5 * r} ${n - 2 * r} ${e + 28 * r} ${n + 5 * r} ${e + 31 * r} ${n + 23 * r} C ${e + 54 * r} ${n + 20 * r} ${e + 61 * r} ${n + 46 * r} ${e + 39 * r} ${n + 49 * r} Z`,
          fill: `var(--bg-secondary)`,
          stroke: `var(--border-heavy)`,
          strokeWidth: t ? 2 : 1.5,
        });
      }),
      (L = ({ ariaLabel: e, state: n }) => {
        let r = `M 42 ${n.westThermocline} C 216 ${n.westThermocline - 2} 414 ${n.eastThermocline + 3} 598 ${n.eastThermocline}`,
          i = `M 42 150 H ${n.warmReach} C ${n.warmReach - 22} 154 ${n.warmReach - 42} ${n.eastThermocline - 2} ${n.warmReach - 74} ${n.eastThermocline + 8} C 272 ${n.westThermocline + 5} 142 ${n.westThermocline - 8} 42 ${n.westThermocline} Z`,
          a =
            n.upwellingCount === 3
              ? [-30, 0, 30]
              : n.upwellingCount === 2
                ? [-18, 18]
                : [0],
          o = Math.min(n.eastThermocline + 10, 236);
        return (0, D.jsx)(`div`, {
          className: `text-token-text-primary flex h-[288px] w-full items-center justify-center px-6 pb-6`,
          style: { height: 288 },
          children: (0, D.jsxs)(`div`, {
            className: `relative h-full w-full max-w-[720px]`,
            style: { height: `100%` },
            children: [
              (0, D.jsxs)(`svg`, {
                role: `img`,
                "aria-label": e,
                viewBox: `0 0 640 280`,
                preserveAspectRatio: `none`,
                className: `absolute inset-0 h-full w-full`,
                children: [
                  (0, D.jsx)(`path`, {
                    d: `M 4 158 Q 17 141 42 152 V 240 H 4 Z`,
                    fill: M,
                    opacity: 0.78,
                  }),
                  (0, D.jsx)(`path`, {
                    d: `M 598 152 Q 623 142 636 159 V 240 H 598 Z`,
                    fill: M,
                    opacity: 0.78,
                  }),
                  (0, D.jsx)(`path`, {
                    d: `M 42 150 H 598 V 240 H 42 Z`,
                    fill: A,
                    opacity: 0.83,
                  }),
                  (0, D.jsx)(`path`, { d: i, fill: O, opacity: 0.94 }),
                  (0, D.jsx)(g, {
                    from: { x: 42, y: 150 },
                    to: { x: 598, y: 150 },
                    color: N,
                    strokeWidth: 2.5,
                  }),
                  (0, D.jsx)(b, {
                    path: r,
                    variant: `solidNeutral`,
                    color: N,
                    strokeWidth: 3,
                  }),
                  (0, D.jsx)(b, {
                    path: `M ${n.cloudCenter + 28} 38 C 355 18 560 35 568 106`,
                    endTangent: {
                      from: { x: 567, y: 94 },
                      to: { x: 568, y: 106 },
                    },
                    variant: `roundedArrowAccent`,
                    color: j,
                    opacity: 0.68,
                    dashArray: `7 7`,
                    strokeWidth: 2,
                    arrowHeadLength: 8,
                    arrowHeadHalfWidth: 6,
                  }),
                  (0, D.jsx)(g, {
                    from: { x: n.cloudCenter, y: 128 },
                    to: { x: n.cloudCenter, y: 106 },
                    variant: `roundedArrowAccent`,
                    color: j,
                    strokeWidth: 2.5,
                    arrowHeadLength: 8,
                    arrowHeadHalfWidth: 6,
                  }),
                  (0, D.jsx)(I, { center: n.cloudCenter }),
                  [-28, -14, 0, 14, 28].map((e) =>
                    (0, D.jsx)(
                      g,
                      {
                        from: { x: n.cloudCenter + e, y: 94 },
                        to: { x: n.cloudCenter + e - 4, y: 108 },
                        variant: `solidAccent`,
                        color: k,
                        strokeWidth: 2.5,
                      },
                      e,
                    ),
                  ),
                  [214, 380, 546].map((e) =>
                    (0, D.jsx)(
                      g,
                      {
                        from: { x: e, y: 138 },
                        to: { x: e - n.windLength, y: 138 },
                        variant: `roundedArrowAccent`,
                        color: j,
                        strokeWidth: 3,
                        arrowHeadLength: 9,
                        arrowHeadHalfWidth: 6,
                      },
                      e,
                    ),
                  ),
                  a.map((e) =>
                    (0, D.jsx)(
                      b,
                      {
                        path: `M ${548 + e} ${o} C ${548 + e - 5} ${n.eastThermocline - 8} ${548 + e - 4} 174 ${548 + e} 158`,
                        endTangent: {
                          from: { x: 548 + e - 2, y: 168 },
                          to: { x: 548 + e, y: 158 },
                        },
                        variant: `roundedArrowAccent`,
                        color: k,
                        strokeWidth: n.upwellingCount === 1 ? 2 : 3,
                        opacity: n.upwellingCount === 1 ? 0.72 : 1,
                        arrowHeadLength: 8,
                        arrowHeadHalfWidth: 6,
                      },
                      e,
                    ),
                  ),
                ],
              }),
              (0, D.jsx)(`span`, {
                className: `text-token-text-secondary pointer-events-none absolute top-0 right-0 max-w-[52%] text-right text-xs leading-tight font-semibold`,
                children: (0, D.jsx)(t, {
                  id: `learningBlock.elNinoLaNina.label.returnFlow`,
                  defaultMessage: `upper return →`,
                }),
              }),
              (0, D.jsx)(`span`, {
                className: `text-token-text-primary pointer-events-none absolute top-0 left-0 text-left text-xs leading-tight font-semibold`,
                style: { maxWidth: `52%` },
                children: (0, D.jsx)(t, {
                  id: `learningBlock.elNinoLaNina.label.trades`,
                  defaultMessage: `← surface trade winds`,
                }),
              }),
              (0, D.jsx)(_, {
                "aria-hidden": `true`,
                className: `pointer-events-none absolute`,
                contentClassName: `text-xs font-semibold`,
                contentStyle: { color: `var(--text-primary)` },
                fill: N,
                stroke: `var(--border-heavy)`,
                strokeWidth: 1,
                pointerSide: `bottom`,
                bodyHeight: 22,
                paddingX: 8,
                style: { left: 0, top: `55%` },
                children: (0, D.jsx)(t, {
                  id: `learningBlock.elNinoLaNina.label.thermocline`,
                  defaultMessage: `thermocline`,
                }),
              }),
              (0, D.jsx)(_, {
                "aria-hidden": `true`,
                className: `pointer-events-none absolute right-0`,
                contentClassName: `text-xs font-semibold`,
                contentStyle: { color: `var(--text-primary)` },
                fill: N,
                stroke: k,
                strokeWidth: 1,
                pointerSide: `bottom`,
                bodyHeight: 22,
                paddingX: 8,
                style: { top: `55%` },
                children: (0, D.jsx)(t, {
                  id: `learningBlock.elNinoLaNina.label.upwelling`,
                  defaultMessage: `upwelling`,
                }),
              }),
              (0, D.jsxs)(`div`, {
                className: `pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 text-xs leading-tight font-semibold`,
                children: [
                  (0, D.jsx)(`span`, {
                    className: `text-token-text-secondary max-w-[35%] text-left`,
                    children: (0, D.jsx)(t, {
                      id: `learningBlock.elNinoLaNina.label.west`,
                      defaultMessage: `West · Indonesia / Australia`,
                    }),
                  }),
                  (0, D.jsx)(`span`, {
                    className: `text-token-text-secondary max-w-[32%] text-right`,
                    children: (0, D.jsx)(t, {
                      id: `learningBlock.elNinoLaNina.label.east`,
                      defaultMessage: `East · South America`,
                    }),
                  }),
                ],
              }),
              (0, D.jsxs)(`div`, {
                className: `pointer-events-none absolute left-1/2 flex -translate-x-1/2 flex-nowrap items-center justify-center gap-x-3 rounded-full px-2 py-0.5 text-xs leading-tight font-semibold whitespace-nowrap`,
                style: { backgroundColor: N, bottom: `19%` },
                children: [
                  (0, D.jsxs)(`span`, {
                    className: `text-token-text-primary inline-flex items-center gap-1`,
                    children: [
                      (0, D.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `inline-block h-2.5 w-2.5 rounded-full`,
                        style: { backgroundColor: O },
                      }),
                      (0, D.jsx)(t, {
                        id: `learningBlock.elNinoLaNina.label.warm`,
                        defaultMessage: `warm`,
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`span`, {
                    className: `text-token-text-primary inline-flex items-center gap-1`,
                    children: [
                      (0, D.jsx)(`span`, {
                        "aria-hidden": `true`,
                        className: `inline-block h-2.5 w-2.5 rounded-full`,
                        style: { backgroundColor: A },
                      }),
                      (0, D.jsx)(t, {
                        id: `learningBlock.elNinoLaNina.label.cool`,
                        defaultMessage: `cool`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (R = ({ ariaLabel: e, state: t }) => {
        let n = 76 + ((t.westThermocline - 150) * 40) / 90,
          r = 76 + ((t.eastThermocline - 150) * 40) / 90,
          i = 14 + (t.warmReach / 640) * 212,
          a = 14 + (t.cloudCenter / 640) * 212,
          o =
            t.upwellingCount === 3
              ? [-9, 0, 9]
              : t.upwellingCount === 2
                ? [-5, 5]
                : [0];
        return (0, D.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center`,
          children: (0, D.jsxs)(`svg`, {
            role: `img`,
            "aria-label": e,
            viewBox: `0 0 240 122`,
            preserveAspectRatio: `xMidYMid meet`,
            className: `h-full w-full`,
            children: [
              (0, D.jsx)(`path`, {
                d: `M 2 78 Q 7 73 14 76 V 116 H 2 Z`,
                fill: M,
                opacity: 0.8,
              }),
              (0, D.jsx)(`path`, {
                d: `M 226 76 Q 233 73 238 78 V 116 H 226 Z`,
                fill: M,
                opacity: 0.8,
              }),
              (0, D.jsx)(`path`, {
                d: `M 14 74 H 226 V 116 H 14 Z`,
                fill: A,
                opacity: 0.9,
              }),
              (0, D.jsx)(`path`, {
                d: `M 14 74 H ${i} C ${i - 8} 76 ${i - 20} ${r - 1} ${i - 28} ${r + 2} C 112 ${n + 2} 52 ${n - 3} 14 ${n} Z`,
                fill: O,
                opacity: 0.96,
              }),
              (0, D.jsx)(b, {
                path: `M 14 ${n} C 78 ${n - 1} 160 ${r + 1} 226 ${r}`,
                variant: `solidNeutral`,
                color: N,
                strokeWidth: 2.5,
              }),
              (0, D.jsx)(b, {
                path: `M ${a + 20} 22 C 136 13 216 20 219 56`,
                endTangent: { from: { x: 218, y: 48 }, to: { x: 219, y: 56 } },
                variant: `roundedArrowAccent`,
                color: j,
                opacity: 0.7,
                dashArray: `5 4`,
                strokeWidth: 2,
                arrowHeadLength: 6,
                arrowHeadHalfWidth: 4,
              }),
              (0, D.jsx)(I, { center: a, compact: !0 }),
              [-16, -8, 0, 8, 16].map((e) =>
                (0, D.jsx)(
                  g,
                  {
                    from: { x: a + e, y: 73 },
                    to: { x: a + e - 2, y: 80 },
                    color: k,
                    strokeWidth: 2,
                  },
                  e,
                ),
              ),
              [88, 152, 216].map((e) =>
                (0, D.jsx)(
                  g,
                  {
                    from: { x: e, y: 65 },
                    to: { x: e - t.windLength * 0.4, y: 65 },
                    variant: `roundedArrowAccent`,
                    color: j,
                    strokeWidth: 3,
                    arrowHeadLength: 7,
                    arrowHeadHalfWidth: 5,
                  },
                  e,
                ),
              ),
              o.map((e) =>
                (0, D.jsx)(
                  b,
                  {
                    path: `M ${205 + e} ${Math.min(r + 4, 114)} C ${202 + e} ${r - 6} ${203 + e} 87 ${205 + e} 78`,
                    endTangent: {
                      from: { x: 203 + e, y: 85 },
                      to: { x: 205 + e, y: 78 },
                    },
                    variant: `roundedArrowAccent`,
                    color: k,
                    strokeWidth: t.upwellingCount === 1 ? 1.8 : 2.5,
                    opacity: t.upwellingCount === 1 ? 0.72 : 1,
                    arrowHeadLength: 6,
                    arrowHeadHalfWidth: 4,
                  },
                  e,
                ),
              ),
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = T(e),
          a = n.formatMessage(
            {
              id: `learningBlock.elNinoLaNina.visualizationAria`,
              defaultMessage: `{phase} equatorial Pacific cross-section. {summary}`,
            },
            { phase: P(i.phase, n), summary: F(i.phase, n) },
          );
        return t === `thumbnail`
          ? (0, D.jsx)(R, { ariaLabel: a, state: i })
          : (0, D.jsx)(L, { ariaLabel: a, state: i });
      }),
      (B = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = T(e),
          s = i.formatMessage({
            id: `learningBlock.elNinoLaNina.phaseSelector`,
            defaultMessage: `ENSO phase`,
          }),
          c = f(
            C.map((e, t) => ({ value: t, label: P(e, i), ariaLabel: P(e, i) })),
          );
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.elNinoLaNina.controlsDescription`,
            defaultMessage: `Select an ENSO phase to compare trade winds, warm surface water, eastern upwelling, and tropical rainfall across the equatorial Pacific.`,
          }),
          children: (0, D.jsx)(m, {
            inputs: [
              {
                ariaLabel: s,
                variable: s,
                variableFormat: `text`,
                min: 0,
                max: C.length - 1,
                step: 1,
                value: C.indexOf(o.phase),
                options: c,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, initial_phase: C[Math.round(e)] ?? w }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = T(e);
        return (0, D.jsx)(u, {
          children: (0, D.jsx)(c, { children: F(n.phase, t) }),
        });
      }));
  }))();
}
H();
export {
  V as ElNinoAndLaNinaCaption,
  B as ElNinoAndLaNinaControls,
  z as ElNinoAndLaNinaVisualization,
};
//# sourceMappingURL=visualization-2c3a23d4c070.js.map
