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
import { n as f, t as p } from "./learning-block-path-6cee608f096f.js";
import {
  a as m,
  i as h,
  n as g,
  r as _,
  t as v,
} from "./model-15af4e81d3df.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      h(),
      (y = r()),
      (b = `var(--learning-block-color-primary)`),
      (x = `var(--learning-block-color-secondary)`),
      (S = `var(--learning-block-color-companion)`),
      (C = `var(--learning-block-accent)`),
      (w = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (T = ({ path: e, active: t, color: n, end: r }) =>
        (0, y.jsx)(p, {
          path: e,
          endTangent: r,
          variant: `roundedArrowAccent`,
          color: n,
          strokeWidth: t ? 4 : 2.8,
          opacity: t ? 1 : 0.74,
        })),
      (E = ({ x: e, y: t, width: n, active: r, kind: i }) => {
        let a = r ? C : `var(--text-secondary)`;
        return (0, y.jsxs)(`g`, {
          children: [
            (0, y.jsx)(`rect`, {
              x: e,
              y: t,
              width: n,
              height: 48,
              rx: i === `primary` || i === `secondary` ? 22 : 8,
              fill: r ? `var(--learning-block-accent-surface)` : w,
              stroke: a,
              strokeOpacity: r ? 1 : 0.82,
              strokeWidth: r ? 2.4 : 1.6,
            }),
            i === `screen`
              ? [14, 24, 34, 44, 54].map((n) =>
                  (0, y.jsx)(
                    `path`,
                    {
                      d: `M ${e + n} ${t + 8} L ${e + n - 7} ${t + 40}`,
                      stroke: a,
                      strokeOpacity: r ? 0.94 : 0.72,
                      strokeWidth: 1.8,
                    },
                    n,
                  ),
                )
              : null,
            i === `grit`
              ? [15, 27, 39, 51].map((n, i) =>
                  (0, y.jsx)(
                    `rect`,
                    {
                      x: e + n,
                      y: t + 33 + (i % 2) * 4,
                      width: 4,
                      height: 4,
                      rx: 1,
                      fill: x,
                      fillOpacity: r ? 1 : 0.84,
                    },
                    n,
                  ),
                )
              : null,
            i === `primary` || i === `secondary`
              ? [18, 31, 44, 57, 70, 83].map((n, a) =>
                  (0, y.jsx)(
                    `circle`,
                    {
                      cx: e + n,
                      cy: t + 36 + (a % 2) * 4,
                      r: i === `primary` ? 2.2 : 3,
                      fill: i === `primary` ? x : S,
                      fillOpacity: r ? 0.96 : 0.78,
                    },
                    n,
                  ),
                )
              : null,
            i === `aeration`
              ? [16, 36, 56, 76, 96].map((n, i) =>
                  (0, y.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, y.jsx)(`circle`, {
                          cx: e + n,
                          cy: t + 33 - (i % 2) * 7,
                          r: 2.5,
                          fill: `none`,
                          stroke: b,
                          strokeOpacity: r ? 1 : 0.8,
                          strokeWidth: 1.5,
                        }),
                        (0, y.jsx)(`circle`, {
                          cx: e + n + 5,
                          cy: t + 17 + (i % 2) * 5,
                          r: 2.7,
                          fill: S,
                          fillOpacity: r ? 0.94 : 0.74,
                        }),
                      ],
                    },
                    n,
                  ),
                )
              : null,
            i === `final`
              ? [17, 29, 41, 53, 65].map((n) =>
                  (0, y.jsx)(
                    `path`,
                    {
                      d: `M ${e + n} ${t + 9} L ${e + n} ${t + 39}`,
                      stroke: a,
                      strokeOpacity: r ? 0.94 : 0.68,
                      strokeWidth: 1.6,
                    },
                    n,
                  ),
                )
              : null,
          ],
        });
      }),
      (D = ({ stage: e }) =>
        (0, y.jsxs)(`g`, {
          children: [
            [40, 54, 68].map((t, n) =>
              (0, y.jsx)(
                `rect`,
                {
                  x: t,
                  y: 54 + (n % 2) * 11,
                  width: 6,
                  height: 6,
                  rx: 1,
                  fill: x,
                  fillOpacity: e === 0 ? 1 : 0.82,
                },
                t,
              ),
            ),
            [285, 301, 317, 333].map((t, n) =>
              (0, y.jsx)(
                `circle`,
                {
                  cx: t,
                  cy: 58 + (n % 2) * 11,
                  r: 2.5,
                  fill: x,
                  fillOpacity: e <= 1 ? 0.92 : 0.72,
                },
                t,
              ),
            ),
            [666, 658, 647].map((t, n) =>
              (0, y.jsx)(
                `circle`,
                {
                  cx: t,
                  cy: 117 + n * 15,
                  r: 2.2,
                  fill: x,
                  fillOpacity: e === 2 ? 0.92 : 0.72,
                },
                t,
              ),
            ),
            [532, 516, 500].map((t, n) =>
              (0, y.jsx)(
                `circle`,
                {
                  cx: t,
                  cy: 183 + (n % 2) * 8,
                  r: 3.2,
                  fill: S,
                  fillOpacity: e === 2 || e === 3 ? 0.96 : 0.76,
                },
                t,
              ),
            ),
            [276, 262].map((t, n) =>
              (0, y.jsx)(
                `g`,
                {
                  opacity: e === 4 ? 1 : 0.76,
                  children: (0, y.jsx)(`path`, {
                    d: `M ${t - 3} ${186 + n * 7} L ${t + 3} ${192 + n * 7} M ${t + 3} ${186 + n * 7} L ${t - 3} ${192 + n * 7}`,
                    stroke: S,
                    strokeWidth: 1.6,
                    strokeLinecap: `round`,
                  }),
                },
                t,
              ),
            ),
          ],
        })),
      (O = ({
        left: e,
        top: t,
        width: n,
        active: r = !1,
        color: i,
        children: a,
      }) =>
        (0, y.jsx)(`div`, {
          className: `absolute text-center text-xs leading-4 break-words ${r ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
          style: {
            left: e,
            top: t,
            width: n,
            color: i,
            transform: `translateX(-50%)`,
          },
          children: a,
        })),
      (k = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.wastewaterTreatment.visualAria`,
            defaultMessage: `Wastewater-treatment flow diagram. Highlighted stage: {stage}. Water passes screens and grit removal, primary settling, aeration, secondary clarification, and final treatment. Debris, grit, and sludge leave the water line; settled biological sludge returns to aeration or leaves as waste sludge.`,
          },
          { stage: _(e, t) },
        )),
      (A = ({ stage: e, ariaLabel: t }) =>
        (0, y.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-2`,
          role: `img`,
          "aria-label": t,
          children: (0, y.jsxs)(`svg`, {
            viewBox: `0 0 160 120`,
            className: `h-full w-full`,
            "aria-hidden": `true`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, y.jsx)(T, {
                path: `M 12 34 L 29 34`,
                active: e === 0,
                color: b,
                end: { from: { x: 20, y: 34 }, to: { x: 29, y: 34 } },
              }),
              (0, y.jsx)(T, {
                path: `M 56 34 L 73 34`,
                active: e <= 1,
                color: b,
                end: { from: { x: 65, y: 34 }, to: { x: 73, y: 34 } },
              }),
              (0, y.jsx)(T, {
                path: `M 102 34 L 146 34 L 146 77 L 130 77`,
                active: e === 1 || e === 2,
                color: b,
                end: { from: { x: 138, y: 77 }, to: { x: 130, y: 77 } },
              }),
              (0, y.jsx)(T, {
                path: `M 103 77 L 81 77`,
                active: e === 2 || e === 3,
                color: b,
                end: { from: { x: 90, y: 77 }, to: { x: 81, y: 77 } },
              }),
              (0, y.jsx)(T, {
                path: `M 54 77 L 12 77`,
                active: e >= 4,
                color: b,
                end: { from: { x: 22, y: 77 }, to: { x: 12, y: 77 } },
              }),
              (0, y.jsx)(`rect`, {
                x: 29,
                y: 20,
                width: 27,
                height: 28,
                rx: 5,
                fill: e === 0 ? `var(--learning-block-accent-surface)` : w,
                stroke: e === 0 ? C : `var(--text-secondary)`,
                strokeWidth: e === 0 ? 2.5 : 1.7,
              }),
              [39, 46, 53].map((t) =>
                (0, y.jsx)(
                  `path`,
                  {
                    d: `M ${t} 24 L ${t - 4} 44`,
                    stroke: e === 0 ? C : `var(--text-secondary)`,
                    strokeWidth: 1.5,
                  },
                  t,
                ),
              ),
              [73, 103, 54].map((e, t) =>
                (0, y.jsx)(
                  `rect`,
                  {
                    x: e,
                    y: t === 0 ? 20 : 63,
                    width: 29,
                    height: 28,
                    rx: t === 0 || t === 2 ? 13 : 5,
                    fill: w,
                    stroke: `var(--text-secondary)`,
                    strokeOpacity: 0.9,
                    strokeWidth: 1.7,
                  },
                  e,
                ),
              ),
              (0, y.jsx)(T, {
                path: `M 69 91 L 69 108 L 117 108 L 117 93`,
                active: e === 3,
                color: x,
                end: { from: { x: 117, y: 101 }, to: { x: 117, y: 93 } },
              }),
              (0, y.jsx)(T, {
                path: `M 61 91 L 61 111 L 36 111`,
                active: e === 3 || e === 5,
                color: x,
                end: { from: { x: 45, y: 111 }, to: { x: 36, y: 111 } },
              }),
            ],
          }),
        })),
      (j = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          { stageIndex: i } = m(e),
          a = k(r, i);
        return t === `thumbnail`
          ? (0, y.jsx)(A, { stage: i, ariaLabel: a })
          : (0, y.jsx)(`div`, {
              "data-learning-block-wide-width": `42rem`,
              className: `flex w-full min-w-0 items-center justify-center px-6 pb-6`,
              children: (0, y.jsxs)(`div`, {
                className: `text-token-text-primary relative mx-auto w-full max-w-[720px]`,
                style: { height: 252 },
                role: `img`,
                "aria-label": a,
                children: [
                  (0, y.jsxs)(`svg`, {
                    viewBox: `0 0 720 284`,
                    className: `absolute inset-0 h-full w-full`,
                    "aria-hidden": `true`,
                    preserveAspectRatio: `none`,
                    children: [
                      (0, y.jsx)(T, {
                        path: `M 20 64 L 91 64`,
                        active: i === 0,
                        color: b,
                        end: { from: { x: 74, y: 64 }, to: { x: 91, y: 64 } },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 153 64 L 174 64`,
                        active: i === 0,
                        color: b,
                        end: { from: { x: 160, y: 64 }, to: { x: 174, y: 64 } },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 242 64 L 363 64`,
                        active: i <= 1,
                        color: b,
                        end: { from: { x: 346, y: 64 }, to: { x: 363, y: 64 } },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 469 64 L 673 64 Q 699 64 699 89 L 699 166 Q 699 188 677 188 L 619 188`,
                        active: i === 1 || i === 2,
                        color: b,
                        end: {
                          from: { x: 637, y: 188 },
                          to: { x: 619, y: 188 },
                        },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 503 188 L 469 188`,
                        active: i === 2 || i === 3,
                        color: b,
                        end: {
                          from: { x: 487, y: 188 },
                          to: { x: 469, y: 188 },
                        },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 363 188 L 242 188`,
                        active: i === 3 || i === 4,
                        color: b,
                        end: {
                          from: { x: 260, y: 188 },
                          to: { x: 242, y: 188 },
                        },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 154 188 L 20 188`,
                        active: i >= 4,
                        color: b,
                        end: { from: { x: 38, y: 188 }, to: { x: 20, y: 188 } },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 208 88 L 208 126`,
                        active: i === 0 || i === 5,
                        color: x,
                        end: {
                          from: { x: 208, y: 112 },
                          to: { x: 208, y: 126 },
                        },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 416 88 L 416 126`,
                        active: i === 1 || i === 5,
                        color: x,
                        end: {
                          from: { x: 416, y: 112 },
                          to: { x: 416, y: 126 },
                        },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 420 212 L 420 244 L 561 244 L 561 214`,
                        active: i === 3,
                        color: x,
                        end: {
                          from: { x: 561, y: 228 },
                          to: { x: 561, y: 214 },
                        },
                      }),
                      (0, y.jsx)(T, {
                        path: `M 402 212 L 402 276 L 315 276`,
                        active: i === 3 || i === 5,
                        color: x,
                        end: {
                          from: { x: 332, y: 276 },
                          to: { x: 315, y: 276 },
                        },
                      }),
                      (0, y.jsx)(D, { stage: i }),
                      (0, y.jsx)(E, {
                        x: 92,
                        y: 40,
                        width: 60,
                        active: i === 0,
                        kind: `screen`,
                      }),
                      (0, y.jsx)(E, {
                        x: 174,
                        y: 40,
                        width: 68,
                        active: i === 0,
                        kind: `grit`,
                      }),
                      (0, y.jsx)(E, {
                        x: 364,
                        y: 40,
                        width: 105,
                        active: i === 1,
                        kind: `primary`,
                      }),
                      (0, y.jsx)(E, {
                        x: 504,
                        y: 164,
                        width: 114,
                        active: i === 2,
                        kind: `aeration`,
                      }),
                      (0, y.jsx)(E, {
                        x: 364,
                        y: 164,
                        width: 105,
                        active: i === 3,
                        kind: `secondary`,
                      }),
                      (0, y.jsx)(E, {
                        x: 154,
                        y: 164,
                        width: 88,
                        active: i === 4,
                        kind: `final`,
                      }),
                    ],
                  }),
                  (0, y.jsx)(O, {
                    left: `24%`,
                    top: `0`,
                    width: `34%`,
                    active: i === 0,
                    children: r.formatMessage({
                      id: `learningBlock.wastewaterTreatment.screens`,
                      defaultMessage: `Screens + grit`,
                    }),
                  }),
                  (0, y.jsx)(O, {
                    left: `58%`,
                    top: `0`,
                    width: `30%`,
                    active: i === 1,
                    children: r.formatMessage({
                      id: `learningBlock.wastewaterTreatment.primary`,
                      defaultMessage: `Primary settling`,
                    }),
                  }),
                  i === 0 || i === 5
                    ? (0, y.jsx)(O, {
                        left: `26%`,
                        top: `37%`,
                        width: `42%`,
                        active: !0,
                        color: x,
                        children: r.formatMessage({
                          id: `learningBlock.wastewaterTreatment.screenings`,
                          defaultMessage: `Debris + grit out`,
                        }),
                      })
                    : null,
                  i === 1 || i === 5
                    ? (0, y.jsx)(O, {
                        left: `58%`,
                        top: `37%`,
                        width: `40%`,
                        active: !0,
                        color: x,
                        children: r.formatMessage({
                          id: `learningBlock.wastewaterTreatment.primarySludge`,
                          defaultMessage: `Primary sludge out`,
                        }),
                      })
                    : null,
                  i === 2
                    ? (0, y.jsx)(O, {
                        left: `80%`,
                        top: `39%`,
                        width: `38%`,
                        active: !0,
                        color: S,
                        children: r.formatMessage({
                          id: `learningBlock.wastewaterTreatment.air`,
                          defaultMessage: `Air + microbes form flocs`,
                        }),
                      })
                    : null,
                  i === 4
                    ? (0, y.jsx)(O, {
                        left: `31%`,
                        top: `41%`,
                        width: `50%`,
                        active: !0,
                        color: S,
                        children: r.formatMessage({
                          id: `learningBlock.wastewaterTreatment.finalRemoved`,
                          defaultMessage: `Fines + pathogens removed`,
                        }),
                      })
                    : null,
                  (0, y.jsx)(O, {
                    left: `24%`,
                    top: `50%`,
                    width: `29%`,
                    active: i === 4 || i === 5,
                    color: i >= 4 ? b : void 0,
                    children:
                      i >= 4
                        ? r.formatMessage({
                            id: `learningBlock.wastewaterTreatment.finalEffluent`,
                            defaultMessage: `Final → effluent`,
                          })
                        : r.formatMessage({
                            id: `learningBlock.wastewaterTreatment.final`,
                            defaultMessage: `Final`,
                          }),
                  }),
                  (0, y.jsx)(O, {
                    left: `53%`,
                    top: `50%`,
                    width: `28%`,
                    active: i === 3,
                    children: r.formatMessage({
                      id: `learningBlock.wastewaterTreatment.secondary`,
                      defaultMessage: `Clarifier`,
                    }),
                  }),
                  (0, y.jsx)(O, {
                    left: `82%`,
                    top: `50%`,
                    width: `30%`,
                    active: i === 2,
                    children: r.formatMessage({
                      id: `learningBlock.wastewaterTreatment.aeration`,
                      defaultMessage: `Aeration`,
                    }),
                  }),
                  i === 3
                    ? (0, y.jsxs)(y.Fragment, {
                        children: [
                          (0, y.jsx)(O, {
                            left: `81%`,
                            top: `39%`,
                            width: `34%`,
                            active: !0,
                            color: x,
                            children: r.formatMessage({
                              id: `learningBlock.wastewaterTreatment.ras`,
                              defaultMessage: `Return sludge ↺`,
                            }),
                          }),
                          (0, y.jsx)(O, {
                            left: `42%`,
                            top: `39%`,
                            width: `36%`,
                            active: !0,
                            color: x,
                            children: r.formatMessage({
                              id: `learningBlock.wastewaterTreatment.was`,
                              defaultMessage: `Waste sludge out`,
                            }),
                          }),
                        ],
                      })
                    : null,
                  i === 5
                    ? (0, y.jsx)(O, {
                        left: `30%`,
                        top: `88%`,
                        width: `40%`,
                        active: !0,
                        color: x,
                        children: r.formatMessage({
                          id: `learningBlock.wastewaterTreatment.outcomeSolids`,
                          defaultMessage: `Solids → treatment`,
                        }),
                      })
                    : null,
                ],
              }),
            });
      }),
      (M = ({ values: e, setValues: t }) => {
        let r = n(),
          { stageIndex: a } = m(e),
          o = _(r, a);
        return (0, y.jsx)(c, {
          children: (0, y.jsx)(d, {
            inputs: [
              {
                min: v.min + 1,
                max: v.max + 1,
                step: v.step,
                value: a + 1,
                sliderStyle: `stepped`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.wastewaterTreatment.sliderLabel`,
                  defaultMessage: `Wastewater treatment stage`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.wastewaterTreatment.sliderValue`,
                    defaultMessage: `Stage {number} of {total}: {stage}`,
                  },
                  {
                    number: r.formatNumber(a + 1, { useGrouping: !1 }),
                    total: r.formatNumber(v.max + 1, { useGrouping: !1 }),
                    stage: o,
                  },
                ),
                onChange: (e) =>
                  t(
                    m({ stageIndex: Math.round(e) - 1 }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = n(),
          { stageIndex: r } = m(e);
        return (0, y.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, y.jsx)(s, { variant: `title`, children: _(t, r) }),
            (0, y.jsx)(s, { children: g(t, r) }),
          ],
        });
      }));
  }))();
}
P();
export {
  N as WastewaterTreatmentCaption,
  M as WastewaterTreatmentControls,
  j as WastewaterTreatmentVisualization,
};
//# sourceMappingURL=visualization-45c4bb8a3ae5.js.map
