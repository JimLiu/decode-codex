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
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((_ = [`G1`, `S`, `G2`, `M`, `G0`]),
      (v = (e) => ({
        phase: _.includes(e.phase ?? `G1`) ? (e.phase ?? `G1`) : `G1`,
      })),
      (y = (e) => _.indexOf(e)),
      (b = (e) =>
        _[Math.min(Math.max(Math.round(e), 0), _.length - 1)] ?? `G1`),
      (x = (e, t) => {
        switch (t) {
          case `G1`:
            return {
              title: e.formatMessage({
                id: `learningBlock.cellCycle.caption.g1.title`,
                defaultMessage: `G1 · Growth`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.cellCycle.caption.g1.sentence`,
                defaultMessage: `G1/S checks readiness as the cell grows with unreplicated chromosomes.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.cellCycle.aria.g1`,
                defaultMessage: `G1 is selected. The cell grows with unreplicated chromosomes. The G1/S checkpoint checks readiness and DNA integrity before S phase.`,
              }),
            };
          case `S`:
            return {
              title: e.formatMessage({
                id: `learningBlock.cellCycle.caption.s.title`,
                defaultMessage: `S · DNA replication`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.cellCycle.caption.s.sentence`,
                defaultMessage: `DNA is copied into paired sister chromatids; chromosome number stays the same.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.cellCycle.aria.s`,
                defaultMessage: `S phase is selected. DNA is copied once, turning each unreplicated chromosome into paired sister chromatids without changing chromosome number.`,
              }),
            };
          case `G2`:
            return {
              title: e.formatMessage({
                id: `learningBlock.cellCycle.caption.g2.title`,
                defaultMessage: `G2 · Preparation`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.cellCycle.caption.g2.sentence`,
                defaultMessage: `G2/M checks that duplicated DNA is complete and intact before the cell divides.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.cellCycle.aria.g2`,
                defaultMessage: `G2 is selected. The cell prepares for division with duplicated DNA. The G2/M checkpoint checks that replication is complete and DNA is intact.`,
              }),
            };
          case `M`:
            return {
              title: e.formatMessage({
                id: `learningBlock.cellCycle.caption.m.title`,
                defaultMessage: `M · Division`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.cellCycle.caption.m.sentence`,
                defaultMessage: `Spindle check guards separation; cytokinesis forms two daughter cells.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.cellCycle.aria.m`,
                defaultMessage: `M phase is selected. The spindle checkpoint checks attachment before sister chromatids separate. Cytokinesis produces two daughter cells, each with a corresponding set, which can begin a new G1 or leave the cycle.`,
              }),
            };
          case `G0`:
            return {
              title: e.formatMessage({
                id: `learningBlock.cellCycle.caption.g0.title`,
                defaultMessage: `G0 · Exit from the cycle`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.cellCycle.caption.g0.sentence`,
                defaultMessage: `The cell can leave G1 for G0 instead of entering another division cycle.`,
              }),
              aria: e.formatMessage({
                id: `learningBlock.cellCycle.aria.g0`,
                defaultMessage: `G0 is selected. The G0 branch leaves G1 and is outside the repeating G1, S, G2, M sequence. A cell in G0 is not committed to another division cycle.`,
              }),
            };
        }
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      S(),
      (C = i()),
      (w = 230),
      (T = 158),
      (E = 116),
      (D = 106),
      (O = `var(--learning-block-accent, var(--learning-block-color-primary))`),
      (k = `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = f(_.map((e, t) => ({ value: t, label: e })))),
      (M = [
        {
          phase: `G1`,
          start: -58,
          end: 68,
          color: `var(--learning-block-color-primary)`,
        },
        {
          phase: `S`,
          start: 72,
          end: 184,
          color: `var(--learning-block-color-secondary)`,
        },
        {
          phase: `G2`,
          start: 188,
          end: 258,
          color: `var(--learning-block-color-companion)`,
        },
        { phase: `M`, start: 262, end: 298, color: O },
      ]),
      (N = (e, t = E, n = D) => {
        let r = (e * Math.PI) / 180;
        return { x: w + t * Math.cos(r), y: T + n * Math.sin(r) };
      }),
      (P = (e, t, n = E, r = D) => {
        let i = N(e, n, r),
          a = N(t, n, r);
        return `M ${i.x} ${i.y} A ${n} ${r} 0 ${+(t - e > 180)} 1 ${a.x} ${a.y}`;
      }),
      (F = ({ phase: e, isThumbnail: t }) => {
        let n = `var(--learning-block-color-primary)`,
          r = e === `G1` || e === `G0`,
          i = e === `S`,
          a = t ? 1.22 : 1;
        return e === `M`
          ? (0, C.jsxs)(`g`, {
              transform: `translate(${w} ${T}) scale(${a}) translate(-${w} -${T})`,
              children: [
                (0, C.jsx)(`circle`, {
                  cx: 202,
                  cy: 160,
                  r: 28,
                  fill: k,
                  stroke: O,
                  strokeWidth: 2,
                }),
                (0, C.jsx)(`circle`, {
                  cx: 258,
                  cy: 160,
                  r: 28,
                  fill: k,
                  stroke: O,
                  strokeWidth: 2,
                }),
                [195, 207, 251, 263].map((e, t) =>
                  (0, C.jsx)(
                    g,
                    {
                      points: [
                        { x: e - 4, y: t % 2 == 0 ? 151 : 156 },
                        { x: e + 4, y: t % 2 == 0 ? 169 : 164 },
                      ],
                      color: n,
                      strokeWidth: 3.5,
                    },
                    e,
                  ),
                ),
                (0, C.jsx)(g, {
                  points: [
                    { x: 218, y: 118 },
                    { x: 203, y: 128 },
                  ],
                  variant: `roundedArrowAccent`,
                  color: O,
                  strokeWidth: 2,
                }),
                (0, C.jsx)(g, {
                  points: [
                    { x: 242, y: 118 },
                    { x: 257, y: 128 },
                  ],
                  variant: `roundedArrowAccent`,
                  color: O,
                  strokeWidth: 2,
                }),
              ],
            })
          : (0, C.jsxs)(`g`, {
              transform: `translate(${w} ${T}) scale(${a}) translate(-${w} -${T})`,
              children: [
                (0, C.jsx)(`circle`, {
                  cx: w,
                  cy: T,
                  r: e === `G2` ? 43 : 39,
                  fill: k,
                  stroke: e === `G0` ? `var(--text-tertiary)` : O,
                  strokeWidth: 2,
                  strokeDasharray: e === `G0` ? `4 4` : void 0,
                }),
                [218, 238].map((e) =>
                  (0, C.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, C.jsx)(g, {
                          points: [
                            { x: e - 6, y: 146 },
                            { x: e + 6, y: 170 },
                          ],
                          color: n,
                          strokeWidth: 3.5,
                        }),
                        !r &&
                          (0, C.jsx)(g, {
                            points: [
                              { x: e + 6, y: 146 },
                              { x: e - 6, y: 170 },
                            ],
                            color: i ? O : n,
                            strokeWidth: 3.5,
                            opacity: i ? 0.75 : 1,
                          }),
                      ],
                    },
                    e,
                  ),
                ),
                e === `G1` &&
                  [
                    [
                      { x: 203, y: 129 },
                      { x: 193, y: 119 },
                    ],
                    [
                      { x: 257, y: 129 },
                      { x: 267, y: 119 },
                    ],
                  ].map((e, t) =>
                    (0, C.jsx)(
                      g,
                      {
                        points: e,
                        variant: `roundedArrowAccent`,
                        color: O,
                        strokeWidth: 2,
                        arrowHeadLength: 8,
                        arrowHeadHalfWidth: 5,
                      },
                      t,
                    ),
                  ),
                i &&
                  (0, C.jsx)(g, {
                    points: [
                      { x: 230, y: 181 },
                      { x: 230, y: 194 },
                    ],
                    variant: `roundedArrowAccent`,
                    color: O,
                    strokeWidth: 2,
                  }),
              ],
            });
      }),
      (I = ({ left: e, top: t, selected: n, children: r }) =>
        (0, C.jsx)(`span`, {
          className: n ? `text-xs font-semibold` : `text-xs`,
          style: {
            color: n ? `var(--text-primary)` : `var(--text-secondary)`,
            left: e,
            position: `absolute`,
            top: t,
            transform: `translate(-50%, -50%)`,
          },
          children: r,
        })),
      (L = ({ align: e, left: t, top: n, children: r }) =>
        (0, C.jsx)(`span`, {
          className: `text-token-text-secondary absolute text-xs`,
          style: {
            left: t,
            lineHeight: `1rem`,
            textAlign: e,
            top: n,
            width: `42%`,
          },
          children: r,
        })),
      (R = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          { phase: i } = v(e),
          a = x(n, i),
          o = t === `thumbnail`,
          s = [N(70), N(260), N(283)],
          c =
            i === `M`
              ? n.formatMessage({
                  id: `learningBlock.cellCycle.membership.m`,
                  defaultMessage: `M PHASE`,
                })
              : i === `G0`
                ? n.formatMessage({
                    id: `learningBlock.cellCycle.membership.g0`,
                    defaultMessage: `G0 EXIT`,
                  })
                : n.formatMessage({
                    id: `learningBlock.cellCycle.interphase`,
                    defaultMessage: `INTERPHASE`,
                  });
        return (0, C.jsx)(`div`, {
          className: o
            ? `text-token-text-primary flex h-full w-full items-center justify-center`
            : `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
          children: (0, C.jsxs)(`div`, {
            "aria-label": n.formatMessage(
              {
                id: `learningBlock.cellCycle.visualizationAria`,
                defaultMessage: `Directed cell-cycle diagram: G1, S, G2, and M repeat in order, with G0 branching from G1. {state}`,
              },
              { state: a.aria },
            ),
            className: `relative mx-auto w-full`,
            role: `img`,
            style: { maxWidth: o ? 360 : 450 },
            children: [
              (0, C.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: o ? `block h-full w-full` : `block h-auto w-full`,
                viewBox: o ? `70 20 370 280` : `34 0 392 326`,
                children: [
                  !o &&
                    (0, C.jsx)(g, {
                      path: P(-56, 258, 94, 84),
                      color: `var(--text-tertiary)`,
                      strokeWidth: 1.5,
                      dashArray: `3 5`,
                      opacity: 0.7,
                    }),
                  M.map(({ phase: e, start: t, end: n, color: r }) => {
                    let a = e === i;
                    return (0, C.jsx)(
                      g,
                      {
                        path: P(t, n),
                        endTangent: { from: N(n - 2), to: N(n) },
                        variant: `roundedArrowAccent`,
                        color: r,
                        strokeWidth: o ? 14 : a ? 13 : 9,
                        opacity: a ? 1 : i === `G0` ? 0.42 : 0.64,
                        arrowHeadLength: o || a ? 13 : 10,
                        arrowHeadHalfWidth: o || a ? 8 : 6,
                      },
                      e,
                    );
                  }),
                  (0, C.jsx)(g, {
                    path: `M 342 205 Q 368 222 401 240`,
                    endTangent: {
                      from: { x: 381, y: 229 },
                      to: { x: 401, y: 240 },
                    },
                    variant: `roundedArrowAccent`,
                    color: `var(--text-tertiary)`,
                    strokeWidth: o || i === `G0` ? 8 : 5,
                    opacity: i === `G0` ? 1 : 0.75,
                    arrowHeadLength: o || i === `G0` ? 13 : 10,
                    arrowHeadHalfWidth: o || i === `G0` ? 8 : 6,
                  }),
                  !o &&
                    (0, C.jsxs)(C.Fragment, {
                      children: [
                        (0, C.jsx)(g, {
                          points: [s[1], { x: 166, y: 42 }],
                          color: `var(--text-tertiary)`,
                          strokeWidth: 1.5,
                          opacity: 0.7,
                        }),
                        (0, C.jsx)(g, {
                          points: [s[2], { x: 302, y: 42 }],
                          color: `var(--text-tertiary)`,
                          strokeWidth: 1.5,
                          opacity: 0.7,
                        }),
                        (0, C.jsx)(g, {
                          points: [s[0], { x: 316, y: 294 }],
                          color: `var(--text-tertiary)`,
                          strokeWidth: 1.5,
                          opacity: 0.7,
                        }),
                        s.map((e, t) => {
                          let n =
                            (i === `G1` && t === 0) ||
                            (i === `G2` && t === 1) ||
                            (i === `M` && t === 2);
                          return (0, C.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, C.jsx)(`circle`, {
                                  cx: e.x,
                                  cy: e.y,
                                  r: n ? 8 : 5.5,
                                  fill: A,
                                  stroke: O,
                                  strokeWidth: n ? 3 : 2,
                                }),
                                (0, C.jsx)(`circle`, {
                                  cx: e.x,
                                  cy: e.y,
                                  r: n ? 2.2 : 1.5,
                                  fill: O,
                                }),
                              ],
                            },
                            t,
                          );
                        }),
                      ],
                    }),
                  (0, C.jsx)(F, { phase: i, isThumbnail: o }),
                ],
              }),
              !o &&
                (0, C.jsxs)(C.Fragment, {
                  children: [
                    (0, C.jsx)(L, {
                      left: `0`,
                      top: `0`,
                      align: `left`,
                      children: n.formatMessage({
                        id: `learningBlock.cellCycle.g2m`,
                        defaultMessage: `G2/M checkpoint`,
                      }),
                    }),
                    (0, C.jsx)(L, {
                      left: `58%`,
                      top: `0`,
                      align: `right`,
                      children: n.formatMessage({
                        id: `learningBlock.cellCycle.spindle`,
                        defaultMessage: `Spindle checkpoint`,
                      }),
                    }),
                    (0, C.jsx)(L, {
                      left: `58%`,
                      top: `88%`,
                      align: `right`,
                      children: n.formatMessage({
                        id: `learningBlock.cellCycle.g1s`,
                        defaultMessage: `G1/S checkpoint`,
                      }),
                    }),
                    (0, C.jsx)(I, {
                      left: `83%`,
                      top: `38%`,
                      selected: i === `G1`,
                      children: `G1`,
                    }),
                    (0, C.jsx)(I, {
                      left: `36%`,
                      top: `87%`,
                      selected: i === `S`,
                      children: `S`,
                    }),
                    (0, C.jsx)(I, {
                      left: `14%`,
                      top: `47%`,
                      selected: i === `G2`,
                      children: `G2`,
                    }),
                    (0, C.jsx)(I, {
                      left: `50%`,
                      top: `23%`,
                      selected: i === `M`,
                      children: `M`,
                    }),
                    (0, C.jsx)(I, {
                      left: `91%`,
                      top: `75%`,
                      selected: i === `G0`,
                      children: `G0`,
                    }),
                    (0, C.jsx)(`span`, {
                      className: `text-token-text-secondary absolute text-center text-xs font-semibold`,
                      style: {
                        backgroundColor: A,
                        left: `24%`,
                        top: `68%`,
                        width: `42%`,
                      },
                      children: c,
                    }),
                  ],
                }),
            ],
          }),
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        let i = r(),
          { phase: o } = v(e);
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.cellCycle.controlsDescription`,
            defaultMessage: `Choose a cell-cycle phase to highlight its position, DNA state, and relevant checkpoint.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.cellCycle.control.ariaLabel`,
                  defaultMessage: `Cell-cycle phase`,
                }),
                min: 0,
                max: j.length - 1,
                step: 1,
                value: y(o),
                options: j,
                onChange: (e) =>
                  n(
                    { phase: b(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        let t = r(),
          { phase: n } = v(e),
          { title: i, sentence: a } = x(t, n);
        return (0, C.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(c, { variant: `title`, children: i }),
            (0, C.jsx)(c, { children: a }),
          ],
        });
      }));
  }))();
}
V();
export {
  B as CellCycleCaption,
  z as CellCycleControls,
  R as CellCycleVisualization,
};
//# sourceMappingURL=visualization-a9fba6f2d217.js.map
