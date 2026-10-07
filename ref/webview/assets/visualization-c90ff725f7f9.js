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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./learning-block-path-6cee608f096f.js";
import { n as h, r as g, t as _ } from "./button-a9047f567576.js";
var v, y, b, x, S;
function C() {
  return (C = e(() => {
    ((v = (e, t) =>
      typeof e == `number` && Number.isFinite(e)
        ? Math.min(t, Math.max(0, Math.round(e)))
        : 0),
      (y = (e) => ({ stage: v(e.stage, 4), cycle: v(e.cycle, 2) })),
      (b = [
        [
          { susceptible: 10, resistant: 1, enemies: 3, secondary: 1 },
          { susceptible: 3, resistant: 1, enemies: 1, secondary: 1 },
          { susceptible: 2, resistant: 2, enemies: 0, secondary: 1 },
          { susceptible: 4, resistant: 4, enemies: 0, secondary: 3 },
          { susceptible: 4, resistant: 4, enemies: 0, secondary: 3 },
        ],
        [
          { susceptible: 4, resistant: 4, enemies: 0, secondary: 3 },
          { susceptible: 2, resistant: 4, enemies: 0, secondary: 3 },
          { susceptible: 1, resistant: 5, enemies: 0, secondary: 3 },
          { susceptible: 3, resistant: 7, enemies: 0, secondary: 4 },
          { susceptible: 3, resistant: 7, enemies: 0, secondary: 4 },
        ],
        [
          { susceptible: 3, resistant: 7, enemies: 0, secondary: 4 },
          { susceptible: 2, resistant: 7, enemies: 0, secondary: 4 },
          { susceptible: 1, resistant: 8, enemies: 0, secondary: 4 },
          { susceptible: 2, resistant: 10, enemies: 0, secondary: 5 },
          { susceptible: 2, resistant: 10, enemies: 0, secondary: 5 },
        ],
      ]),
      (x = ({ cycle: e, stage: t }) => b[e]?.[t] ?? b[0][0]),
      (S = (e) =>
        e.stage < 4
          ? { ...e, stage: e.stage + 1 }
          : e.cycle < 2
            ? { stage: 0, cycle: e.cycle + 1 }
            : { stage: 0, cycle: 0 }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      g(),
      s(),
      d(),
      p(),
      C(),
      (w = i()),
      (T = [
        {
          kind: `susceptible`,
          color: `var(--learning-block-color-primary)`,
          shape: `circle`,
        },
        {
          kind: `resistant`,
          color: `var(--learning-block-color-third)`,
          shape: `diamond`,
        },
        {
          kind: `enemies`,
          color: `var(--learning-block-color-companion)`,
          shape: `triangle`,
        },
        {
          kind: `secondary`,
          color: `var(--learning-block-color-secondary)`,
          shape: `square`,
        },
      ]),
      (E = (e, t) =>
        t.stage === 1 && t.cycle > 0
          ? e.formatMessage({
              id: `learningBlock.pesticideTreadmill.stage.laterSuppression`,
              defaultMessage: `Weaker later suppression`,
            })
          : [
              e.formatMessage({
                id: `learningBlock.pesticideTreadmill.stage.before`,
                defaultMessage: `Before application`,
              }),
              e.formatMessage({
                id: `learningBlock.pesticideTreadmill.stage.suppression`,
                defaultMessage: `Initial suppression`,
              }),
              e.formatMessage({
                id: `learningBlock.pesticideTreadmill.stage.survival`,
                defaultMessage: `Resistance and enemy loss`,
              }),
              e.formatMessage({
                id: `learningBlock.pesticideTreadmill.stage.outbreak`,
                defaultMessage: `Renewed outbreak`,
              }),
              e.formatMessage({
                id: `learningBlock.pesticideTreadmill.stage.escalation`,
                defaultMessage: `Increased or new pesticide use`,
              }),
            ][t.stage]),
      (D = (e, t) =>
        ({
          susceptible: e.formatMessage({
            id: `learningBlock.pesticideTreadmill.legend.susceptible`,
            defaultMessage: `Susceptible pests`,
          }),
          resistant: e.formatMessage({
            id: `learningBlock.pesticideTreadmill.legend.resistant`,
            defaultMessage: `Resistant pests`,
          }),
          enemies: e.formatMessage({
            id: `learningBlock.pesticideTreadmill.legend.enemies`,
            defaultMessage: `Natural enemies`,
          }),
          secondary: e.formatMessage({
            id: `learningBlock.pesticideTreadmill.legend.secondary`,
            defaultMessage: `Secondary pest`,
          }),
        })[t]),
      (O = (e) =>
        `absolute z-10 flex min-h-9 items-center justify-center rounded-2xl border px-2 py-1 text-center text-xs leading-4 font-semibold transition-colors ${e ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)] text-token-text-primary` : `border-token-border-light bg-token-bg-primary text-token-text-secondary`}`),
      (k = ({ count: e, color: t, shape: n }) =>
        (0, w.jsx)(`span`, {
          className: `flex min-h-3 items-center gap-0.5`,
          "aria-hidden": `true`,
          children: Array.from({ length: e }, (e, r) =>
            (0, w.jsx)(
              `span`,
              {
                className:
                  n === `circle`
                    ? `block size-2 rounded-full`
                    : n === `diamond`
                      ? `block size-2 rotate-45 rounded-[1px]`
                      : n === `triangle`
                        ? `block size-2.5`
                        : `block size-2 rounded-[1px]`,
                style:
                  n === `triangle`
                    ? {
                        backgroundColor: t,
                        clipPath: `polygon(50% 0, 100% 100%, 0 100%)`,
                      }
                    : { backgroundColor: t },
              },
              `${n}-${r}`,
            ),
          ),
        })),
      (A = ({ population: e }) => {
        let t = T.flatMap(({ kind: t, color: n, shape: r }) =>
          Array.from({ length: e[t] }, () => ({ color: n, shape: r })),
        );
        return (0, w.jsx)(`g`, {
          "aria-hidden": `true`,
          children: t.map(({ color: e, shape: t }, n) => {
            let r = 30 + (n % 6) * 8,
              i = 29 + Math.floor(n / 6) * 8;
            return t === `circle`
              ? (0, w.jsx)(`circle`, { cx: r, cy: i, r: `2.6`, fill: e }, n)
              : t === `diamond`
                ? (0, w.jsx)(
                    `rect`,
                    {
                      x: r - 2.4,
                      y: i - 2.4,
                      width: `4.8`,
                      height: `4.8`,
                      rx: `0.5`,
                      transform: `rotate(45 ${r} ${i})`,
                      fill: e,
                    },
                    n,
                  )
                : t === `triangle`
                  ? (0, w.jsx)(
                      `path`,
                      {
                        d: `M ${r} ${i - 3} L ${r + 3} ${i + 2.5} L ${r - 3} ${i + 2.5} Z`,
                        fill: e,
                      },
                      n,
                    )
                  : (0, w.jsx)(
                      `rect`,
                      {
                        x: r - 2.5,
                        y: i - 2.5,
                        width: `5`,
                        height: `5`,
                        rx: `0.5`,
                        fill: e,
                      },
                      n,
                    );
          }),
        });
      }),
      (j = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = y(e),
          o = x(a),
          s = n === `thumbnail`,
          c = a.stage === 1 || a.stage === 4,
          l = a.stage === 2,
          u = a.stage === 3,
          d = `var(--learning-block-accent)`,
          f = `var(--learning-block-color-companion)`,
          p = i.formatMessage(
            {
              id: `learningBlock.pesticideTreadmill.visualizationAria`,
              defaultMessage: `Pesticide treadmill, application round {round}, {stage}. The field shows {susceptible} susceptible pests, {resistant} resistant pests, {enemies} natural enemies, and {secondary} secondary pests. Pesticide use leads to resistant survival and natural-enemy loss, then renewed outbreak and more pesticide use.`,
            },
            {
              round: i.formatNumber(a.cycle + 1),
              stage: E(i, a),
              susceptible: i.formatNumber(o.susceptible),
              resistant: i.formatNumber(o.resistant),
              enemies: i.formatNumber(o.enemies),
              secondary: i.formatNumber(o.secondary),
            },
          );
        return s
          ? (0, w.jsx)(`div`, {
              role: `img`,
              "aria-label": p,
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, w.jsxs)(`svg`, {
                viewBox: `0 0 100 80`,
                className: `h-full w-full`,
                "aria-hidden": `true`,
                children: [
                  (0, w.jsx)(m, {
                    path: `M 43 13 C 27 15, 17 21, 17 31`,
                    endTangent: {
                      from: { x: 18, y: 25 },
                      to: { x: 17, y: 31 },
                    },
                    variant: `roundedArrowAccent`,
                    color: c ? d : f,
                    strokeWidth: c ? 3 : 2,
                  }),
                  (0, w.jsx)(m, {
                    path: `M 57 13 C 73 15, 83 21, 83 31`,
                    endTangent: {
                      from: { x: 82, y: 25 },
                      to: { x: 83, y: 31 },
                    },
                    variant: `roundedArrowAccent`,
                    color: c ? d : f,
                    strokeWidth: c ? 3 : 2,
                  }),
                  (0, w.jsx)(m, {
                    path: `M 18 43 C 20 58, 30 63, 43 65`,
                    endTangent: {
                      from: { x: 36, y: 63 },
                      to: { x: 43, y: 65 },
                    },
                    variant: `roundedArrowAccent`,
                    color: l ? d : f,
                    strokeWidth: l ? 3 : 2,
                  }),
                  (0, w.jsx)(m, {
                    path: `M 82 43 C 80 58, 70 63, 57 65`,
                    endTangent: {
                      from: { x: 64, y: 63 },
                      to: { x: 57, y: 65 },
                    },
                    variant: `roundedArrowAccent`,
                    color: l ? d : f,
                    strokeWidth: l ? 3 : 2,
                  }),
                  (0, w.jsx)(m, {
                    path: `M 40 70 C 9 75, 5 59, 5 40 C 5 20, 16 8, 39 10`,
                    endTangent: { from: { x: 31, y: 9 }, to: { x: 39, y: 10 } },
                    variant: `roundedArrowAccent`,
                    color: u || a.stage === 4 ? d : f,
                    strokeWidth: u || a.stage === 4 ? 3 : 2,
                  }),
                  (0, w.jsx)(A, { population: o }),
                ],
              }),
            })
          : (0, w.jsx)(`div`, {
              role: `img`,
              "aria-label": p,
              "data-learning-block-time-loop": !0,
              className: `text-token-text-primary flex h-full min-h-[276px] w-full items-center justify-center px-6 pb-6`,
              children: (0, w.jsxs)(`div`, {
                className: `flex w-full max-w-[640px] flex-col gap-2`,
                children: [
                  (0, w.jsxs)(`div`, {
                    className: `relative h-[154px] w-full`,
                    children: [
                      (0, w.jsxs)(`svg`, {
                        viewBox: `0 0 600 154`,
                        className: `absolute inset-0 h-full w-full`,
                        "aria-hidden": `true`,
                        preserveAspectRatio: `none`,
                        children: [
                          (0, w.jsx)(m, {
                            path: `M 253 36 C 169 40, 103 46, 81 60`,
                            endTangent: {
                              from: { x: 96, y: 50 },
                              to: { x: 81, y: 60 },
                            },
                            variant: `roundedArrowAccent`,
                            color: c ? d : f,
                            strokeWidth: c ? 3.5 : 2.5,
                          }),
                          (0, w.jsx)(m, {
                            path: `M 347 36 C 431 40, 497 46, 519 60`,
                            endTangent: {
                              from: { x: 504, y: 50 },
                              to: { x: 519, y: 60 },
                            },
                            variant: `roundedArrowAccent`,
                            color: c ? d : f,
                            strokeWidth: c ? 3.5 : 2.5,
                          }),
                          (0, w.jsxs)(`g`, {
                            className: `@md:hidden`,
                            children: [
                              (0, w.jsx)(m, {
                                path: `M 81 102 C 91 121, 132 134, 174 138`,
                                endTangent: {
                                  from: { x: 151, y: 136 },
                                  to: { x: 174, y: 138 },
                                },
                                variant: `roundedArrowAccent`,
                                color: l ? d : f,
                                strokeWidth: l ? 3.5 : 2.5,
                              }),
                              (0, w.jsx)(m, {
                                path: `M 519 102 C 509 121, 468 134, 426 138`,
                                endTangent: {
                                  from: { x: 449, y: 136 },
                                  to: { x: 426, y: 138 },
                                },
                                variant: `roundedArrowAccent`,
                                color: l ? d : f,
                                strokeWidth: l ? 3.5 : 2.5,
                              }),
                              (0, w.jsx)(m, {
                                path: `M 174 148 C 57 149, 12 133, 12 79 C 12 26, 60 14, 174 18`,
                                endTangent: {
                                  from: { x: 146, y: 16 },
                                  to: { x: 174, y: 18 },
                                },
                                variant: `roundedArrowAccent`,
                                color: u || a.stage === 4 ? d : f,
                                strokeWidth: u || a.stage === 4 ? 3.5 : 2.5,
                              }),
                            ],
                          }),
                          (0, w.jsxs)(`g`, {
                            className: `hidden @md:block`,
                            children: [
                              (0, w.jsx)(m, {
                                path: `M 81 102 C 91 121, 144 134, 197 138`,
                                endTangent: {
                                  from: { x: 174, y: 136 },
                                  to: { x: 197, y: 138 },
                                },
                                variant: `roundedArrowAccent`,
                                color: l ? d : f,
                                strokeWidth: l ? 3.5 : 2.5,
                              }),
                              (0, w.jsx)(m, {
                                path: `M 519 102 C 509 121, 456 134, 403 138`,
                                endTangent: {
                                  from: { x: 426, y: 136 },
                                  to: { x: 403, y: 138 },
                                },
                                variant: `roundedArrowAccent`,
                                color: l ? d : f,
                                strokeWidth: l ? 3.5 : 2.5,
                              }),
                              (0, w.jsx)(m, {
                                path: `M 197 148 C 57 149, 12 133, 12 79 C 12 26, 60 14, 211 18`,
                                endTangent: {
                                  from: { x: 185, y: 16 },
                                  to: { x: 211, y: 18 },
                                },
                                variant: `roundedArrowAccent`,
                                color: u || a.stage === 4 ? d : f,
                                strokeWidth: u || a.stage === 4 ? 3.5 : 2.5,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, w.jsx)(`div`, {
                        className: `${O(c)} top-0 left-1/2 w-[42%] max-w-[190px] -translate-x-1/2`,
                        children: (0, w.jsx)(t, {
                          id: `learningBlock.pesticideTreadmill.node.application`,
                          defaultMessage: `Pesticide use`,
                        }),
                      }),
                      (0, w.jsx)(`div`, {
                        className: `${O(l)} left-0 w-[34%] max-w-[190px]`,
                        style: { top: `38%` },
                        children: (0, w.jsx)(t, {
                          id: `learningBlock.pesticideTreadmill.node.resistant`,
                          defaultMessage: `Resistant survivors`,
                        }),
                      }),
                      (0, w.jsx)(`div`, {
                        className: `${O(l)} right-0 w-[34%] max-w-[190px]`,
                        style: { top: `38%` },
                        children: (0, w.jsx)(t, {
                          id: `learningBlock.pesticideTreadmill.node.enemies`,
                          defaultMessage: `Natural-enemy loss`,
                        }),
                      }),
                      (0, w.jsx)(`div`, {
                        className: `${O(u)} bottom-0 left-1/2 w-[42%] max-w-[220px] -translate-x-1/2`,
                        children: (0, w.jsx)(t, {
                          id: `learningBlock.pesticideTreadmill.node.outbreak`,
                          defaultMessage: `Renewed outbreak`,
                        }),
                      }),
                    ],
                  }),
                  (0, w.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-1`,
                    children: [
                      (0, w.jsx)(`div`, {
                        className: `text-token-text-secondary text-center text-xs leading-4 font-semibold`,
                        children: i.formatMessage(
                          {
                            id: `learningBlock.pesticideTreadmill.fieldRound`,
                            defaultMessage: `Field population · round {round}`,
                          },
                          { round: i.formatNumber(a.cycle + 1) },
                        ),
                      }),
                      (0, w.jsx)(`div`, {
                        className: `grid min-w-0 grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-4 sm:gap-x-6`,
                        children: T.map(({ kind: e, color: t, shape: n }) =>
                          (0, w.jsxs)(
                            `div`,
                            {
                              className: `flex min-w-0 flex-col gap-0.5`,
                              children: [
                                (0, w.jsx)(`span`, {
                                  className: `text-token-text-secondary text-xs leading-4`,
                                  children: D(i, e),
                                }),
                                (0, w.jsx)(k, {
                                  count: o[e],
                                  color: t,
                                  shape: n,
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (M = ({ values: e, setValues: n }) => {
        let i = r(),
          o = y(e);
        return (0, w.jsxs)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.pesticideTreadmill.controlsHelp`,
            defaultMessage: `Move through the five pesticide-treadmill stages, or use the button to follow each stage and compare later applications.`,
          }),
          children: [
            (0, w.jsx)(f, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.pesticideTreadmill.stageControl`,
                    defaultMessage: `Pesticide treadmill stage`,
                  }),
                  ariaValueText: E(i, o),
                  min: 0,
                  max: 4,
                  step: 1,
                  value: o.stage,
                  showValueInput: !1,
                  sliderStyle: `stepped`,
                  onChange: (e) =>
                    n(
                      (t) => ({ ...t, stage: Math.round(e) }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, w.jsx)(h, {
              children: (0, w.jsx)(_, {
                onClick: () =>
                  n((e) => S(y(e)), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED),
                children:
                  o.stage < 4
                    ? (0, w.jsx)(t, {
                        id: `learningBlock.pesticideTreadmill.nextStage`,
                        defaultMessage: `Next stage`,
                      })
                    : o.cycle < 2
                      ? (0, w.jsx)(t, {
                          id: `learningBlock.pesticideTreadmill.advance`,
                          defaultMessage: `Advance one cycle`,
                        })
                      : (0, w.jsx)(t, {
                          id: `learningBlock.pesticideTreadmill.restart`,
                          defaultMessage: `Restart comparison`,
                        }),
              }),
            }),
          ],
        });
      }),
      (N = ({ values: e }) => {
        let t = r(),
          n = y(e),
          i = [
            n.cycle === 0
              ? t.formatMessage({
                  id: `learningBlock.pesticideTreadmill.caption.before`,
                  defaultMessage: `Most pests are susceptible; a few are resistant, and natural enemies limit minor pests.`,
                })
              : t.formatMessage({
                  id: `learningBlock.pesticideTreadmill.caption.laterBefore`,
                  defaultMessage: `The resistant share grows; enemies stay scarce and the secondary pest persists.`,
                }),
            n.cycle === 0
              ? t.formatMessage({
                  id: `learningBlock.pesticideTreadmill.caption.initialSuppression`,
                  defaultMessage: `The first spray removes many susceptible pests and enemies; resistant and minor pests remain.`,
                })
              : t.formatMessage({
                  id: `learningBlock.pesticideTreadmill.caption.laterSuppression`,
                  defaultMessage: `Later sprays remove fewer pests as the resistant share grows.`,
                }),
            t.formatMessage({
              id: `learningBlock.pesticideTreadmill.caption.survival`,
              defaultMessage: `Survivors reproduce as enemies are lost; spraying selects, not creates, resistance.`,
            }),
            t.formatMessage({
              id: `learningBlock.pesticideTreadmill.caption.outbreak`,
              defaultMessage: `Resistant pests rebound; lost enemies let a minor pest become an outbreak.`,
            }),
            t.formatMessage({
              id: `learningBlock.pesticideTreadmill.caption.escalation`,
              defaultMessage: `Renewed pressure prompts more or new pesticide use, strengthening the treadmill.`,
            }),
          ];
        return (0, w.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(c, { variant: `title`, children: E(t, n) }),
            (0, w.jsx)(c, { children: i[n.stage] }),
          ],
        });
      }));
  }))();
}
P();
export {
  N as PesticideTreadmillCaption,
  M as PesticideTreadmillControls,
  j as PesticideTreadmillVisualization,
};
//# sourceMappingURL=visualization-c90ff725f7f9.js.map
