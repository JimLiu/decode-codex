import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { o as g, u as _ } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
var b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((b = (e) => {
      if (!Number.isFinite(e)) return 2;
      let t = Math.round(e);
      return t <= 0 ? 0 : t === 1 ? 1 : 2;
    }),
      (x = (e) => {
        let t = b(e.view);
        return { view: t, showReal: t !== 1, showMoney: t !== 0 };
      }),
      (S = (e, t, n) => ({
        x: e.x + (t.x - e.x) * n,
        y: e.y + (t.y - e.y) * n,
      })),
      (C = (e, t, n, r) => S(S(e, t, r), S(t, n, r), r)),
      (w = (e, t) => {
        let n = Number.isFinite(e) ? e - Math.floor(e) : 0;
        return n < 0.4
          ? C(t.start, t.firstControl, t.firstEnd, n / 0.4)
          : n < 0.6
            ? S(t.firstEnd, t.secondStart, (n - 0.4) / 0.2)
            : C(t.secondStart, t.secondControl, t.end, (n - 0.6) / 0.4);
      }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (n(),
      s(),
      d(),
      m(),
      _(),
      v(),
      a(),
      T(),
      (E = i()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = [
        {
          start: { x: 522, y: 105 },
          firstControl: { x: 464, y: 75 },
          firstEnd: { x: 366, y: 62 },
          secondStart: { x: 234, y: 62 },
          secondControl: { x: 136, y: 75 },
          end: { x: 78, y: 105 },
        },
        {
          start: { x: 78, y: 175 },
          firstControl: { x: 136, y: 205 },
          firstEnd: { x: 234, y: 218 },
          secondStart: { x: 366, y: 218 },
          secondControl: { x: 464, y: 205 },
          end: { x: 522, y: 175 },
        },
      ]),
      (j = [
        {
          start: { x: 58, y: 99 },
          firstControl: { x: 116, y: 28 },
          firstEnd: { x: 228, y: 48 },
          secondStart: { x: 372, y: 48 },
          secondControl: { x: 484, y: 28 },
          end: { x: 542, y: 99 },
        },
        {
          start: { x: 542, y: 181 },
          firstControl: { x: 484, y: 252 },
          firstEnd: { x: 372, y: 232 },
          secondStart: { x: 228, y: 232 },
          secondControl: { x: 116, y: 252 },
          end: { x: 58, y: 181 },
        },
      ]),
      (M = t({
        households: {
          id: `learningBlock.circularFlowModelV5.households`,
          defaultMessage: `Households`,
        },
        firms: {
          id: `learningBlock.circularFlowModelV5.firms`,
          defaultMessage: `Firms`,
        },
        productMarket: {
          id: `learningBlock.circularFlowModelV5.productMarket`,
          defaultMessage: `Product market`,
        },
        factorMarket: {
          id: `learningBlock.circularFlowModelV5.factorMarket`,
          defaultMessage: `Factor market`,
        },
        ariaReal: {
          id: `learningBlock.circularFlowModelV5.ariaReal`,
          defaultMessage: `Circular-flow diagram showing real exchanges: firms supply goods and services to households through the product market, and households supply land, labor, capital, and entrepreneurship to firms through the factor market.`,
        },
        ariaMoney: {
          id: `learningBlock.circularFlowModelV5.ariaMoney`,
          defaultMessage: `Circular-flow diagram showing monetary exchanges: household spending becomes firm revenue in the product market, and firms' factor payments become household income in the factor market.`,
        },
        ariaBoth: {
          id: `learningBlock.circularFlowModelV5.ariaBoth`,
          defaultMessage: `Circular-flow diagram showing both exchanges: goods, services, and productive resources move one way while spending, revenue, and factor income move the opposite way between households and firms.`,
        },
        productDetail: {
          id: `learningBlock.circularFlowModelV5.productDetail`,
          defaultMessage: `goods & services`,
        },
        householdRoles: {
          id: `learningBlock.circularFlowModelV5.householdRoles`,
          defaultMessage: `buy products · sell factors`,
        },
        firmRoles: {
          id: `learningBlock.circularFlowModelV5.firmRoles`,
          defaultMessage: `sell products · buy factors`,
        },
        factorDetail: {
          id: `learningBlock.circularFlowModelV5.factorDetail`,
          defaultMessage: `land · labor · capital · enterprise`,
        },
        products: {
          id: `learningBlock.circularFlowModelV5.products`,
          defaultMessage: `Goods & services`,
        },
        spending: {
          id: `learningBlock.circularFlowModelV5.spending`,
          defaultMessage: `Spending → revenue`,
        },
        factorIncome: {
          id: `learningBlock.circularFlowModelV5.factorIncome`,
          defaultMessage: `Factor payments → income`,
        },
        factors: {
          id: `learningBlock.circularFlowModelV5.factors`,
          defaultMessage: `Factors of production`,
        },
        realOption: {
          id: `learningBlock.circularFlowModelV5.realOption`,
          defaultMessage: `Real exchanges`,
        },
        moneyOption: {
          id: `learningBlock.circularFlowModelV5.moneyOption`,
          defaultMessage: `Monetary exchanges`,
        },
        bothOption: {
          id: `learningBlock.circularFlowModelV5.bothOption`,
          defaultMessage: `Both together`,
        },
        flowSelector: {
          id: `learningBlock.circularFlowModelV5.flowSelector`,
          defaultMessage: `Choose which circular flows to show`,
        },
        captionReal: {
          id: `learningBlock.circularFlowModelV5.captionReal`,
          defaultMessage: `Two-sector model: firms sell products; households sell factors`,
        },
        captionMoney: {
          id: `learningBlock.circularFlowModelV5.captionMoney`,
          defaultMessage: `Two-sector model: spending becomes revenue; factor payments become income`,
        },
        captionBoth: {
          id: `learningBlock.circularFlowModelV5.captionBoth`,
          defaultMessage: `Two-sector model: real flows and payments move in opposite directions`,
        },
      })),
      (N = ({ color: e, title: t }) =>
        (0, E.jsx)(g, {
          className: `pointer-events-none max-w-full`,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: e },
          fill: k,
          pointerHeight: 0,
          pointerSide: `bottom`,
          children: t,
        })),
      (P = ({
        path: e,
        endTangent: t,
        dashArray: n,
        strokeWidth: r,
        arrowHeadLength: i,
        arrowHeadHalfWidth: a,
      }) =>
        (0, E.jsxs)(E.Fragment, {
          children: [
            (0, E.jsx)(y, {
              path: e,
              variant: `guideDashed`,
              color: O,
              opacity: 1,
              strokeWidth: r,
              dashArray: n,
            }),
            (0, E.jsx)(y, {
              path: `M ${t.from.x} ${t.from.y} L ${t.to.x} ${t.to.y}`,
              endTangent: t,
              variant: `roundedArrowAccent`,
              color: O,
              strokeWidth: r,
              arrowHeadLength: i,
              arrowHeadHalfWidth: a,
            }),
          ],
        })),
      (F = ({ color: e, progress: t, routes: n }) =>
        (0, E.jsx)(E.Fragment, {
          children: n.flatMap((n, r) =>
            [0.2, 0.7].map((i, a) => {
              let o = w(t + i, n);
              return (0, E.jsx)(
                `circle`,
                {
                  cx: o.x,
                  cy: o.y,
                  r: 4,
                  fill: e,
                  stroke: k,
                  strokeWidth: 1.5,
                },
                `${r}-${a}`,
              );
            }),
          ),
        })),
      (I = ({ title: e, detail: t, placement: n }) => {
        let r =
            n === `top`
              ? `left-1/2 top-0 w-[78%] max-w-[220px] -translate-x-1/2`
              : n === `bottom`
                ? `bottom-0 left-1/2 w-[82%] max-w-[240px] -translate-x-1/2`
                : n === `left`
                  ? `left-0 top-1/2 -translate-y-1/2`
                  : `right-0 top-1/2 -translate-y-1/2`,
          i =
            n === `left` || n === `right`
              ? { width: `min(42%, 184px)` }
              : void 0;
        return (0, E.jsxs)(`div`, {
          className: `bg-token-bg-primary border-token-border-light pointer-events-none absolute z-20 flex min-w-0 flex-col items-center justify-center rounded-xl border px-2 py-1.5 text-center ${r}`,
          style: i,
          children: [
            (0, E.jsx)(`span`, {
              className: `text-token-text-primary text-xs font-semibold`,
              children: e,
            }),
            (0, E.jsx)(`span`, {
              className: `text-token-text-secondary text-xs`,
              children: t,
            }),
          ],
        });
      }),
      (L = ({ aria: e, showReal: t, showMoney: n }) =>
        (0, E.jsx)(`div`, {
          role: `img`,
          "aria-label": e,
          className: `text-token-text-primary relative h-20 w-20`,
          children: (0, E.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 80 80`,
            children: [
              t
                ? (0, E.jsxs)(E.Fragment, {
                    children: [
                      (0, E.jsx)(y, {
                        path: `M 62 31 Q 58 21 47 17`,
                        endTangent: {
                          from: { x: 51, y: 19 },
                          to: { x: 47, y: 17 },
                        },
                        variant: `roundedArrowAccent`,
                        color: D,
                        strokeWidth: 2.5,
                        arrowHeadLength: 4,
                        arrowHeadHalfWidth: 3,
                      }),
                      (0, E.jsx)(y, {
                        path: `M 33 17 Q 22 21 18 31`,
                        endTangent: {
                          from: { x: 20, y: 27 },
                          to: { x: 18, y: 31 },
                        },
                        variant: `roundedArrowAccent`,
                        color: D,
                        strokeWidth: 2.5,
                        arrowHeadLength: 4,
                        arrowHeadHalfWidth: 3,
                      }),
                      (0, E.jsx)(y, {
                        path: `M 18 49 Q 22 59 33 63`,
                        endTangent: {
                          from: { x: 29, y: 61 },
                          to: { x: 33, y: 63 },
                        },
                        variant: `roundedArrowAccent`,
                        color: D,
                        strokeWidth: 2.5,
                        arrowHeadLength: 4,
                        arrowHeadHalfWidth: 3,
                      }),
                      (0, E.jsx)(y, {
                        path: `M 47 63 Q 58 59 62 49`,
                        endTangent: {
                          from: { x: 60, y: 53 },
                          to: { x: 62, y: 49 },
                        },
                        variant: `roundedArrowAccent`,
                        color: D,
                        strokeWidth: 2.5,
                        arrowHeadLength: 4,
                        arrowHeadHalfWidth: 3,
                      }),
                    ],
                  })
                : null,
              n
                ? (0, E.jsxs)(E.Fragment, {
                    children: [
                      (0, E.jsx)(P, {
                        path: `M 11 29 Q 15 10 31 9`,
                        endTangent: {
                          from: { x: 27, y: 10 },
                          to: { x: 31, y: 9 },
                        },
                        strokeWidth: 2.5,
                        dashArray: `4 3`,
                        arrowHeadLength: 4,
                        arrowHeadHalfWidth: 3,
                      }),
                      (0, E.jsx)(P, {
                        path: `M 49 9 Q 65 10 69 29`,
                        endTangent: {
                          from: { x: 67, y: 25 },
                          to: { x: 69, y: 29 },
                        },
                        strokeWidth: 2.5,
                        dashArray: `4 3`,
                        arrowHeadLength: 4,
                        arrowHeadHalfWidth: 3,
                      }),
                      (0, E.jsx)(P, {
                        path: `M 69 51 Q 65 70 49 71`,
                        endTangent: {
                          from: { x: 53, y: 70 },
                          to: { x: 49, y: 71 },
                        },
                        strokeWidth: 2.5,
                        dashArray: `4 3`,
                        arrowHeadLength: 4,
                        arrowHeadHalfWidth: 3,
                      }),
                      (0, E.jsx)(P, {
                        path: `M 31 71 Q 15 70 11 51`,
                        endTangent: {
                          from: { x: 13, y: 55 },
                          to: { x: 11, y: 51 },
                        },
                        strokeWidth: 2.5,
                        dashArray: `4 3`,
                        arrowHeadLength: 4,
                        arrowHeadHalfWidth: 3,
                      }),
                    ],
                  })
                : null,
              (0, E.jsx)(`rect`, {
                x: `31`,
                y: `3`,
                width: `18`,
                height: `12`,
                rx: `5`,
                fill: k,
                stroke: `var(--border-heavy)`,
                strokeWidth: `1.5`,
              }),
              (0, E.jsx)(`rect`, {
                x: `31`,
                y: `65`,
                width: `18`,
                height: `12`,
                rx: `5`,
                fill: k,
                stroke: `var(--border-heavy)`,
                strokeWidth: `1.5`,
              }),
              (0, E.jsx)(`path`, {
                d: `M 4 38 L 14 30 L 24 38 M 7 36.5 V 49 H 21 V 36.5 M 13 49 V 42 H 16 V 49`,
                fill: k,
                stroke: `var(--text-primary)`,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `1.5`,
              }),
              (0, E.jsx)(`path`, {
                d: `M 56 35 H 76 L 74 31 H 58 Z M 58 35 V 49 H 74 V 35 M 62 39 H 65 M 69 39 H 72 M 62 43 H 65 M 69 43 H 72`,
                fill: k,
                stroke: `var(--text-primary)`,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                strokeWidth: `1.5`,
              }),
            ],
          }),
        })),
      (R = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          { showReal: i, showMoney: a, view: s } = x(e),
          c = t === `thumbnail`,
          l = n.formatMessage(M.households),
          u = n.formatMessage(M.firms),
          d = n.formatMessage(M.productMarket),
          f = n.formatMessage(M.factorMarket),
          p =
            s === 0
              ? n.formatMessage(M.ariaReal)
              : s === 1
                ? n.formatMessage(M.ariaMoney)
                : n.formatMessage(M.ariaBoth);
        return c
          ? (0, E.jsx)(L, { aria: p, showReal: i, showMoney: a })
          : (0, E.jsx)(`div`, {
              className: `text-token-text-primary w-full`,
              style: { height: `min(320px, 82vw)` },
              children: (0, E.jsx)(o, {
                durationSeconds: 7,
                timeStepSeconds: 0.08,
                children: ({ progress: e }) =>
                  (0, E.jsxs)(`div`, {
                    role: `img`,
                    "aria-label": p,
                    className: `relative left-1/2 h-full min-h-0 max-w-[760px] -translate-x-1/2 px-6 py-6`,
                    style: { width: `min(100cqw, 760px)` },
                    children: [
                      (0, E.jsxs)(`svg`, {
                        "aria-hidden": `true`,
                        className: `absolute inset-0 h-full w-full`,
                        viewBox: `0 0 600 280`,
                        preserveAspectRatio: `none`,
                        children: [
                          i
                            ? (0, E.jsxs)(E.Fragment, {
                                children: [
                                  (0, E.jsx)(y, {
                                    path: `M 522 105 Q 464 75 366 62`,
                                    endTangent: {
                                      from: { x: 389, y: 65 },
                                      to: { x: 366, y: 62 },
                                    },
                                    variant: `roundedArrowAccent`,
                                    color: D,
                                    strokeWidth: 3,
                                    arrowHeadLength: 9,
                                    arrowHeadHalfWidth: 6,
                                  }),
                                  (0, E.jsx)(y, {
                                    path: `M 234 62 Q 136 75 78 105`,
                                    endTangent: {
                                      from: { x: 97, y: 95 },
                                      to: { x: 78, y: 105 },
                                    },
                                    variant: `roundedArrowAccent`,
                                    color: D,
                                    strokeWidth: 3,
                                    arrowHeadLength: 9,
                                    arrowHeadHalfWidth: 6,
                                  }),
                                  (0, E.jsx)(y, {
                                    path: `M 366 62 L 234 62`,
                                    variant: `solidAccent`,
                                    color: D,
                                    strokeWidth: 3,
                                  }),
                                  (0, E.jsx)(y, {
                                    path: `M 78 175 Q 136 205 234 218`,
                                    endTangent: {
                                      from: { x: 211, y: 215 },
                                      to: { x: 234, y: 218 },
                                    },
                                    variant: `roundedArrowAccent`,
                                    color: D,
                                    strokeWidth: 3,
                                    arrowHeadLength: 9,
                                    arrowHeadHalfWidth: 6,
                                  }),
                                  (0, E.jsx)(y, {
                                    path: `M 366 218 Q 464 205 522 175`,
                                    endTangent: {
                                      from: { x: 503, y: 185 },
                                      to: { x: 522, y: 175 },
                                    },
                                    variant: `roundedArrowAccent`,
                                    color: D,
                                    strokeWidth: 3,
                                    arrowHeadLength: 9,
                                    arrowHeadHalfWidth: 6,
                                  }),
                                  (0, E.jsx)(y, {
                                    path: `M 234 218 L 366 218`,
                                    variant: `solidAccent`,
                                    color: D,
                                    strokeWidth: 3,
                                  }),
                                ],
                              })
                            : null,
                          a
                            ? (0, E.jsxs)(E.Fragment, {
                                children: [
                                  (0, E.jsx)(P, {
                                    path: `M 58 99 Q 116 28 228 48`,
                                    endTangent: {
                                      from: { x: 204, y: 43 },
                                      to: { x: 228, y: 48 },
                                    },
                                    strokeWidth: 3,
                                    dashArray: `8 5`,
                                    arrowHeadLength: 9,
                                    arrowHeadHalfWidth: 6,
                                  }),
                                  (0, E.jsx)(P, {
                                    path: `M 372 48 Q 484 28 542 99`,
                                    endTangent: {
                                      from: { x: 526, y: 79 },
                                      to: { x: 542, y: 99 },
                                    },
                                    strokeWidth: 3,
                                    dashArray: `8 5`,
                                    arrowHeadLength: 9,
                                    arrowHeadHalfWidth: 6,
                                  }),
                                  (0, E.jsx)(y, {
                                    path: `M 228 48 L 372 48`,
                                    variant: `guideDashed`,
                                    color: O,
                                    opacity: 1,
                                    strokeWidth: 3,
                                    dashArray: `8 5`,
                                  }),
                                  (0, E.jsx)(P, {
                                    path: `M 542 181 Q 484 252 372 232`,
                                    endTangent: {
                                      from: { x: 396, y: 237 },
                                      to: { x: 372, y: 232 },
                                    },
                                    strokeWidth: 3,
                                    dashArray: `8 5`,
                                    arrowHeadLength: 9,
                                    arrowHeadHalfWidth: 6,
                                  }),
                                  (0, E.jsx)(P, {
                                    path: `M 228 232 Q 116 252 58 181`,
                                    endTangent: {
                                      from: { x: 74, y: 201 },
                                      to: { x: 58, y: 181 },
                                    },
                                    strokeWidth: 3,
                                    dashArray: `8 5`,
                                    arrowHeadLength: 9,
                                    arrowHeadHalfWidth: 6,
                                  }),
                                  (0, E.jsx)(y, {
                                    path: `M 372 232 L 228 232`,
                                    variant: `guideDashed`,
                                    color: O,
                                    opacity: 1,
                                    strokeWidth: 3,
                                    dashArray: `8 5`,
                                  }),
                                ],
                              })
                            : null,
                          i
                            ? (0, E.jsx)(F, {
                                color: D,
                                progress: e,
                                routes: A,
                              })
                            : null,
                          a
                            ? (0, E.jsx)(F, {
                                color: O,
                                progress: e,
                                routes: j,
                              })
                            : null,
                        ],
                      }),
                      (0, E.jsx)(I, {
                        title: d,
                        detail: n.formatMessage(M.productDetail),
                        placement: `top`,
                      }),
                      (0, E.jsx)(I, {
                        title: l,
                        detail: n.formatMessage(M.householdRoles),
                        placement: `left`,
                      }),
                      (0, E.jsx)(I, {
                        title: u,
                        detail: n.formatMessage(M.firmRoles),
                        placement: `right`,
                      }),
                      (0, E.jsx)(I, {
                        title: f,
                        detail: n.formatMessage(M.factorDetail),
                        placement: `bottom`,
                      }),
                      (0, E.jsxs)(`div`, {
                        className: `pointer-events-none absolute left-1/2 z-30 flex w-full max-w-full -translate-x-1/2 flex-col items-center justify-center gap-0.5`,
                        style: { top: `22%` },
                        children: [
                          i
                            ? (0, E.jsx)(N, {
                                color: D,
                                title: n.formatMessage(M.products),
                              })
                            : null,
                          a
                            ? (0, E.jsx)(N, {
                                color: O,
                                title: n.formatMessage(M.spending),
                              })
                            : null,
                        ],
                      }),
                      (0, E.jsxs)(`div`, {
                        className: `pointer-events-none absolute left-1/2 z-30 flex w-full max-w-full -translate-x-1/2 flex-col items-center justify-center gap-0.5`,
                        style: { bottom: `22%` },
                        children: [
                          a
                            ? (0, E.jsx)(N, {
                                color: O,
                                title: n.formatMessage(M.factorIncome),
                              })
                            : null,
                          i
                            ? (0, E.jsx)(N, {
                                color: D,
                                title: n.formatMessage(M.factors),
                              })
                            : null,
                        ],
                      }),
                    ],
                  }),
              }),
            });
      }),
      (z = ({ values: e, setValues: t }) => {
        let n = r(),
          { view: i } = x(e),
          a = f([
            { value: 0, label: n.formatMessage(M.realOption) },
            { value: 1, label: n.formatMessage(M.moneyOption) },
            { value: 2, label: n.formatMessage(M.bothOption) },
          ]);
        return (0, E.jsx)(l, {
          children: (0, E.jsx)(h, {
            inputs: [
              p(`view`, { min: 0, max: 2, step: 1 }, e, t, {
                value: i,
                variable: ``,
                options: a,
                ariaLabel: n.formatMessage(M.flowSelector),
              }),
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        let t = r(),
          { view: n } = x(e),
          i =
            n === 0
              ? t.formatMessage(M.captionReal)
              : n === 1
                ? t.formatMessage(M.captionMoney)
                : t.formatMessage(M.captionBoth);
        return (0, E.jsx)(u, { children: (0, E.jsx)(c, { children: i }) });
      }));
  }))();
}
V();
export { B as Caption, z as Controls, R as Visualization };
//# sourceMappingURL=visualization-6eca60d7a186.js.map
