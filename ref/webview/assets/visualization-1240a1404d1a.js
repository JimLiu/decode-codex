import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, r as c } from "./visualization-animations-af8398eaaec2.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { i as p, o as m } from "./format-number-input-b026fe0339b2.js";
import { o as h, r as g } from "./input-selector-0899bf1ff342.js";
import {
  n as _,
  r as ee,
  t as v,
} from "./input-selector-group-55b516b8b3e2.js";
import {
  o as y,
  s as te,
  u as ne,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as re, t as b } from "./learning-block-path-6cee608f096f.js";
import { a as ie, i as x, n as ae, r as oe } from "./model-7164ede642a6.js";
var S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (p(),
      n(),
      l(),
      h(),
      ee(),
      ne(),
      re(),
      a(),
      s(),
      ie(),
      (S = i()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-color-secondary)`),
      (T = `var(--learning-block-color-third)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (O = 4),
      (k = 0.05),
      (A = [
        {
          from: { x: 536, y: 54 },
          control: { x: 524, y: 122 },
          to: { x: 320, y: 126 },
        },
        {
          from: { x: 320, y: 126 },
          control: { x: 116, y: 122 },
          to: { x: 104, y: 54 },
        },
      ]),
      (j = [
        {
          from: { x: 522, y: 180 },
          control: { x: 510, y: 128 },
          to: { x: 320, y: 126 },
        },
        {
          from: { x: 320, y: 126 },
          control: { x: 130, y: 128 },
          to: { x: 118, y: 180 },
        },
      ]),
      (M = [
        {
          from: { x: 118, y: 198 },
          control: { x: 130, y: 246 },
          to: { x: 320, y: 246 },
        },
        {
          from: { x: 320, y: 246 },
          control: { x: 510, y: 246 },
          to: { x: 522, y: 198 },
        },
      ]),
      (N = [
        {
          from: { x: 104, y: 316 },
          control: { x: 116, y: 248 },
          to: { x: 320, y: 246 },
        },
        {
          from: { x: 320, y: 246 },
          control: { x: 524, y: 248 },
          to: { x: 536, y: 316 },
        },
      ]),
      (P = (e, t, n) => ({
        x: e.x + (t.x - e.x) * n,
        y: e.y + (t.y - e.y) * n,
      })),
      (F = (e, t) => P(P(e.from, e.control, t), P(e.control, e.to, t), t)),
      (I = (e, t) => ({
        from: e.from,
        control: P(e.from, e.control, t),
        to: F(e, t),
      })),
      (L = (e, t) => {
        let n = Math.min(Math.max(t, 0), 1) * e.length,
          r = Math.floor(n),
          i = n - r,
          a = e.slice(0, r);
        return i > 0 && e[r] ? [...a, I(e[r], i)] : a;
      }),
      (R = (e) =>
        e
          .map(
            (e, t) =>
              `${t === 0 ? `M ${e.from.x} ${e.from.y} ` : ``}Q ${e.control.x} ${e.control.y} ${e.to.x} ${e.to.y}`,
          )
          .join(` `)),
      (z = (e, t) => {
        let n = Math.min(Math.max(t, 0), 1) * e.length,
          r = Math.min(Math.floor(n), e.length - 1),
          i = e[r];
        return i ? F(i, n - r) : { x: 320, y: 180 };
      }),
      (B = (e) => {
        let t = e[e.length - 1];
        return t ? { from: t.control, to: t.to } : void 0;
      }),
      (V = (e, t, n = !0) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 6,
          signDisplay: n ? `always` : `auto`,
          useGrouping: !1,
        })),
      (H = (e, t) => V(e, t).replaceAll(`,`, `{,}`)),
      (U = (e, t) => {
        let n =
            e.formatNumberToParts(1.1).find((e) => e.type === `decimal`)
              ?.value ?? `.`,
          r = t.replaceAll(/\s|\u00a0|\u202f/g, ``),
          i = Number(r.replace(n, `.`));
        return Number.isFinite(i) ? i : NaN;
      }),
      (W = ({ children: e, left: t, top: n }) =>
        (0, S.jsx)(`div`, {
          className: `pointer-events-none absolute -translate-x-1/2 text-center text-xs font-semibold`,
          style: { left: t, top: n, width: `38%` },
          children: e,
        })),
      (G = ({ children: e, top: t, strong: n = !1 }) =>
        (0, S.jsx)(y, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute left-1/2 -translate-x-1/2`,
          contentClassName: n
            ? `text-xs font-semibold text-token-text-primary`
            : `text-xs text-token-text-secondary`,
          bodyHeight: 18,
          fill: D,
          paddingX: 4,
          pointerHeight: 0,
          pointerSide: `top`,
          pointerWidth: 0,
          style: { top: t },
          children: e,
        })),
      (K = ({
        count: e,
        route: t,
        color: n,
        excessAfter: r = 1 / 0,
        opacity: i,
      }) =>
        Array.from({ length: Math.ceil(e) }, (a, o) => {
          let s = z(t, (o + 0.5) / Math.ceil(e)),
            c = Math.min(Math.max(e - o, 0), 1);
          return (0, S.jsx)(
            `circle`,
            {
              cx: s.x,
              cy: s.y,
              r: 2.2 + c * 2.4,
              fill: o >= r ? T : n,
              opacity: i,
              stroke: D,
              strokeWidth: 1.5,
            },
            o,
          );
        })),
      (q = ({ ariaLabel: e, route: t, color: n }) => {
        let { animationTargetRef: r, animationsEnabled: i } = c(),
          a = (e) => {
            let r = z(t, e);
            return (0, S.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center px-6 pb-10`,
              children: (0, S.jsxs)(`svg`, {
                className: `pointer-events-none h-full w-full max-w-[640px]`,
                viewBox: `0 0 640 360`,
                preserveAspectRatio: `none`,
                "aria-hidden": `true`,
                children: [
                  (0, S.jsx)(`circle`, { cx: r.x, cy: r.y, r: 8, fill: D }),
                  (0, S.jsx)(`circle`, { cx: r.x, cy: r.y, r: 5, fill: n }),
                ],
              }),
            });
          };
        return (0, S.jsx)(`div`, {
          ref: r,
          className: `absolute inset-0`,
          children: i
            ? (0, S.jsx)(o, {
                durationSeconds: O,
                timeStepSeconds: k,
                ariaLabel: e,
                children: ({ progress: e }) => a(e),
              })
            : a(1),
        });
      }),
      (J = (e, t) =>
        t.isFavorable
          ? e.formatMessage({
              id: `learningBlock.energyCoupling.outcome.favorable`,
              defaultMessage: `ATP-powered work is favorable`,
            })
          : t.isAtThreshold
            ? e.formatMessage({
                id: `learningBlock.energyCoupling.outcome.threshold`,
                defaultMessage: `ATP-powered work has no net driving force`,
              })
            : e.formatMessage({
                id: `learningBlock.energyCoupling.outcome.insufficient`,
                defaultMessage: `ATP-powered work remains unfavorable`,
              })),
      (Y = (e, t) =>
        t.isWorkFocused
          ? e.formatMessage({
              id: `learningBlock.energyCoupling.focus.work`,
              defaultMessage: `ATP-powered work`,
            })
          : e.formatMessage({
              id: `learningBlock.energyCoupling.focus.regeneration`,
              defaultMessage: `ATP regeneration`,
            })),
      (X = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = x(e),
          o = g([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.energyCoupling.trace.regeneration`,
                defaultMessage: `ATP regeneration`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.energyCoupling.trace.work`,
                defaultMessage: `ATP-powered work`,
              }),
            },
          ]);
        return (0, S.jsx)(d, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.energyCoupling.controlsDescription`,
            defaultMessage: `Choose a direction through the ATP cycle and change the standard free-energy cost of cellular work.`,
          }),
          children: (0, S.jsx)(v, {
            inputs: [
              _(`trace`, ae, a, n, {
                options: o,
                variable: ``,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.energyCoupling.trace.ariaLabel`,
                  defaultMessage: `ATP cycle path`,
                }),
              }),
              _(`workCost`, oe, a, n, {
                variable: i.formatMessage({
                  id: `learningBlock.energyCoupling.workCost.label`,
                  defaultMessage: `Work cost`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.energyCoupling.workCost.ariaLabel`,
                  defaultMessage: `Standard free-energy cost of cellular work`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.energyCoupling.workCost.ariaValue`,
                    defaultMessage: `{costCount, plural, one {{cost} kilojoule per mole} other {{cost} kilojoules per mole}}; ATP-powered work has coupled standard free-energy change {netCount, plural, one {{net} kilojoule per mole} other {{net} kilojoules per mole}}`,
                  },
                  {
                    costCount: m(a.workCost, { maximumFractionDigits: 6 }),
                    netCount: m(a.netDeltaG, { maximumFractionDigits: 6 }),
                    cost: V(i, a.workCost),
                    net: V(i, a.netDeltaG),
                  },
                ),
                formatValueForInput: (e) => V(i, e, !1),
                parseInputValue: (e) => U(i, e),
              }),
            ],
          }),
        });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = x(e),
          i = `\\Delta G^{\\circ\\prime}_{\\mathrm{net}}=(${H(t, n.workCost)})+(${H(t, -30)})=${H(t, n.netDeltaG)}\\;\\mathrm{kJ/mol}`,
          a = n.isFavorable
            ? t.formatMessage({
                id: `learningBlock.energyCoupling.caption.favorable`,
                defaultMessage: `Work: favorable coupling`,
              })
            : n.isAtThreshold
              ? t.formatMessage({
                  id: `learningBlock.energyCoupling.caption.threshold`,
                  defaultMessage: `Work: no net driving force`,
                })
              : t.formatMessage({
                  id: `learningBlock.energyCoupling.caption.insufficient`,
                  defaultMessage: `Work: unfavorable coupling`,
                });
        return (0, S.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, S.jsx)(u, { format: `katex`, content: i }),
            (0, S.jsx)(u, { children: a }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = x(e),
          o = n === `thumbnail`,
          s = a.isWorkFocused ? 1 : 0.72,
          c = a.isWorkFocused ? 0.76 : 1,
          l = a.isWorkFocused ? 5.5 : 3.5,
          u = a.isWorkFocused ? 4 : 6,
          d = i.formatMessage(
            {
              id: `learningBlock.energyCoupling.visualization.ariaLabel`,
              defaultMessage: `ATP cycle under standard biochemical conditions. Catabolism converts nutrients to lower-energy products and drives ADP plus inorganic phosphate to ATP. ATP hydrolysis returns ATP to ADP plus inorganic phosphate and can supply cellular work. The work costs {costCount, plural, one {{cost} kilojoule per mole} other {{cost} kilojoules per mole}}, ATP hydrolysis contributes minus 30, and the coupled standard free-energy change is {netCount, plural, one {{net} kilojoule per mole} other {{net} kilojoules per mole}}; {outcome}. Energy marks show the relative work demand and ATP contribution. {focus} is highlighted.`,
            },
            {
              costCount: m(a.workCost, { maximumFractionDigits: 6 }),
              netCount: m(a.netDeltaG, { maximumFractionDigits: 6 }),
              cost: V(i, a.workCost),
              net: V(i, a.netDeltaG),
              outcome: J(i, a),
              focus: Y(i, a),
            },
          );
        if (o) {
          let e = L(
            [
              {
                from: { x: 82, y: 30 },
                control: { x: 50, y: 6 },
                to: { x: 18, y: 30 },
              },
            ],
            a.workCompletion,
          );
          return (0, S.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            "aria-label": d,
            children: (0, S.jsx)(`div`, {
              className: `relative h-[70px] w-[70px]`,
              children: (0, S.jsxs)(`svg`, {
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 100 100`,
                "aria-hidden": `true`,
                children: [
                  a.isFavorable
                    ? null
                    : (0, S.jsx)(b, {
                        path: `M 82 30 Q 50 6 18 30`,
                        variant: `solidAccent`,
                        color: E,
                        strokeWidth: 2,
                        opacity: 0.32,
                        dashArray: `4 5`,
                      }),
                  (0, S.jsx)(b, {
                    path: R(e),
                    endTangent: B(e),
                    variant: `roundedArrowAccent`,
                    color: E,
                    strokeWidth: a.isWorkFocused ? 6 : 4,
                    opacity: s,
                  }),
                  !a.isFavorable && e[0]
                    ? (0, S.jsx)(b, {
                        path: `M ${e[0].to.x - 5} ${e[0].to.y - 5} L ${e[0].to.x + 5} ${e[0].to.y + 5}`,
                        variant: `solidAccent`,
                        color: T,
                        strokeWidth: 3,
                      })
                    : null,
                  (0, S.jsx)(b, {
                    path: `M 18 72 Q 50 96 82 72`,
                    endTangent: {
                      from: { x: 72, y: 78 },
                      to: { x: 82, y: 72 },
                    },
                    variant: `roundedArrowAccent`,
                    color: w,
                    strokeWidth: a.isWorkFocused ? 4 : 6,
                    opacity: c,
                  }),
                  (0, S.jsx)(b, {
                    path: `M 9 51 L 24 51`,
                    variant: `solidAccent`,
                    color: C,
                    strokeWidth: 2,
                  }),
                  (0, S.jsx)(b, {
                    path: `M 61 51 L 91 51`,
                    variant: `solidAccent`,
                    color: C,
                    strokeWidth: 2,
                  }),
                  [9, 24].map((e) =>
                    (0, S.jsx)(
                      `circle`,
                      {
                        cx: e,
                        cy: 51,
                        r: 5.5,
                        fill: C,
                        stroke: D,
                        strokeWidth: 1.5,
                      },
                      `adp-${e}`,
                    ),
                  ),
                  (0, S.jsx)(`circle`, {
                    cx: 42,
                    cy: 51,
                    r: 5,
                    fill: D,
                    stroke: C,
                    strokeWidth: 2,
                  }),
                  [61, 76, 91].map((e) =>
                    (0, S.jsx)(
                      `circle`,
                      {
                        cx: e,
                        cy: 51,
                        r: 5.5,
                        fill: C,
                        stroke: D,
                        strokeWidth: 1.5,
                      },
                      `atp-${e}`,
                    ),
                  ),
                ],
              }),
            }),
          });
        }
        let f = L(A, a.workCompletion),
          p = f[f.length - 1]?.to,
          h = [j[0], ...L([A[1]], Math.max(0, a.workCompletion * 2 - 1))],
          g = [N[0], M[1]],
          _ = i.formatMessage({
            id: `learningBlock.energyCoupling.animation.ariaLabel`,
            defaultMessage: `Animated ATP energy-transfer path`,
          });
        return (0, S.jsxs)(`div`, {
          className: `text-token-text-primary relative h-[320px] w-full`,
          children: [
            (0, S.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center px-6 pb-10`,
              children: (0, S.jsxs)(`div`, {
                className: `relative h-full w-full max-w-[640px]`,
                role: `img`,
                "aria-label": d,
                children: [
                  (0, S.jsxs)(`svg`, {
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 640 360`,
                    preserveAspectRatio: `none`,
                    "aria-hidden": `true`,
                    children: [
                      a.isFavorable
                        ? null
                        : (0, S.jsx)(b, {
                            path: R(A),
                            variant: `solidAccent`,
                            color: E,
                            strokeWidth: 3,
                            opacity: 0.3,
                            dashArray: `8 8`,
                          }),
                      (0, S.jsx)(b, {
                        path: R(f),
                        endTangent: B(f),
                        variant: `roundedArrowAccent`,
                        color: E,
                        strokeWidth: l,
                        opacity: s,
                      }),
                      !a.isFavorable && p
                        ? (0, S.jsx)(b, {
                            path: `M ${p.x - 8} ${p.y - 12} L ${p.x + 8} ${p.y + 12}`,
                            variant: `solidAccent`,
                            color: T,
                            strokeWidth: 4,
                            opacity: s,
                          })
                        : null,
                      (0, S.jsx)(b, {
                        path: R(j),
                        endTangent: B(j),
                        variant: `roundedArrowAccent`,
                        color: C,
                        strokeWidth: l,
                        opacity: s,
                      }),
                      (0, S.jsx)(b, {
                        path: R(M),
                        endTangent: B(M),
                        variant: `roundedArrowAccent`,
                        color: w,
                        strokeWidth: u,
                        opacity: c,
                      }),
                      (0, S.jsx)(b, {
                        path: R(N),
                        endTangent: B(N),
                        variant: `roundedArrowAccent`,
                        color: w,
                        strokeWidth: u,
                        opacity: c,
                      }),
                      (0, S.jsx)(K, {
                        count: a.workEnergyMarks,
                        route: A,
                        color: E,
                        excessAfter: a.hydrolysisEnergyMarks,
                        opacity: s,
                      }),
                      (0, S.jsx)(K, {
                        count: a.hydrolysisEnergyMarks,
                        route: j,
                        color: C,
                        opacity: s,
                      }),
                    ],
                  }),
                  (0, S.jsx)(W, {
                    left: `18%`,
                    top: `0`,
                    children: (0, S.jsx)(t, {
                      id: `learningBlock.energyCoupling.label.complexMolecules`,
                      defaultMessage: `Complex molecules`,
                    }),
                  }),
                  (0, S.jsx)(W, {
                    left: `82%`,
                    top: `0`,
                    children: (0, S.jsx)(t, {
                      id: `learningBlock.energyCoupling.label.buildingBlocks`,
                      defaultMessage: `Building blocks`,
                    }),
                  }),
                  (0, S.jsx)(G, {
                    top: `13%`,
                    strong: !0,
                    children: (0, S.jsx)(t, {
                      id: `learningBlock.energyCoupling.label.cellularWork`,
                      defaultMessage: `Endergonic work`,
                    }),
                  }),
                  (0, S.jsx)(te, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute left-1/2 -translate-x-1/2`,
                    contentClassName: `text-token-text-secondary`,
                    contentVariant: `compact_math`,
                    fill: D,
                    latex: `\\Delta G^{\\circ\\prime}=${H(i, a.workCost)}\\;\\mathrm{kJ/mol}`,
                    paddingX: 4,
                    pointerHeight: 0,
                    pointerSide: `top`,
                    pointerWidth: 0,
                    style: { top: `19%` },
                  }),
                  (0, S.jsx)(G, {
                    top: `35%`,
                    children: (0, S.jsx)(t, {
                      id: `learningBlock.energyCoupling.label.hydrolysis`,
                      defaultMessage: `ATP hydrolysis`,
                    }),
                  }),
                  (0, S.jsxs)(y, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
                    contentClassName: `text-xs font-semibold text-token-text-primary`,
                    bodyHeight: 18,
                    fill: D,
                    paddingX: 3,
                    pointerHeight: 0,
                    pointerSide: `top`,
                    pointerWidth: 0,
                    style: { left: `18%`, top: `52%` },
                    children: [`ADP + P`, (0, S.jsx)(`sub`, { children: `i` })],
                  }),
                  (0, S.jsx)(y, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
                    contentClassName: `text-xs font-semibold text-token-text-primary`,
                    bodyHeight: 18,
                    fill: D,
                    paddingX: 3,
                    pointerHeight: 0,
                    pointerSide: `top`,
                    pointerWidth: 0,
                    style: { left: `82%`, top: `52%` },
                    children: `ATP`,
                  }),
                  (0, S.jsx)(G, {
                    top: `59%`,
                    children: (0, S.jsx)(t, {
                      id: `learningBlock.energyCoupling.label.regeneration`,
                      defaultMessage: `ATP regeneration`,
                    }),
                  }),
                  (0, S.jsx)(G, {
                    top: `76%`,
                    strong: !0,
                    children: (0, S.jsx)(t, {
                      id: `learningBlock.energyCoupling.label.catabolism`,
                      defaultMessage: `Exergonic catabolism`,
                    }),
                  }),
                  (0, S.jsx)(W, {
                    left: `18%`,
                    top: `92%`,
                    children: (0, S.jsx)(t, {
                      id: `learningBlock.energyCoupling.label.nutrients`,
                      defaultMessage: `Nutrients`,
                    }),
                  }),
                  (0, S.jsx)(W, {
                    left: `82%`,
                    top: `92%`,
                    children: (0, S.jsx)(t, {
                      id: `learningBlock.energyCoupling.label.products`,
                      defaultMessage: `Products`,
                    }),
                  }),
                ],
              }),
            }),
            (0, S.jsx)(q, {
              ariaLabel: _,
              route: a.isWorkFocused ? h : g,
              color: a.isWorkFocused ? E : w,
            }),
          ],
        });
      }));
  }))();
}
$();
export {
  Z as EnergyCouplingCaption,
  X as EnergyCouplingControls,
  Q as EnergyCouplingVisualization,
};
//# sourceMappingURL=visualization-1240a1404d1a.js.map
