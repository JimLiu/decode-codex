import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { o as p, u as m } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _, v, y;
function b() {
  return (b = e(() => {
    ((_ = [
      `G1 DNA damage`,
      `G2 incomplete replication`,
      `M spindle attachment error`,
    ]),
      (v = (e) => ({
        initial_challenge: _.includes(e.initial_challenge)
          ? e.initial_challenge
          : `G1 DNA damage`,
        checkpointState:
          e.checkpointState === `Checkpoint failed`
            ? `Checkpoint failed`
            : `Checkpoint functioning`,
      })),
      (y = (e) => {
        let t = v(e);
        return {
          challenge: t.initial_challenge,
          checkpointState: t.checkpointState,
          ...{
            "G1 DNA damage": {
              checkpoint: `G1/S`,
              gate: `bottom`,
              error: `damage`,
              parentChromatidState: `single`,
              daughterChromosomeCounts: [1, 1],
            },
            "G2 incomplete replication": {
              checkpoint: `G2/M`,
              gate: `top`,
              error: `incomplete`,
              parentChromatidState: `paired`,
              daughterChromosomeCounts: [1, 1],
            },
            "M spindle attachment error": {
              checkpoint: `Spindle`,
              gate: `spindle`,
              error: `attachment`,
              parentChromatidState: `paired`,
              daughterChromosomeCounts: [3, 1],
            },
          }[t.initial_challenge],
          proceeds: t.checkpointState === `Checkpoint failed`,
        };
      }));
  }))();
}
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      h(),
      b(),
      (x = i()),
      (S = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (C = `var(--learning-block-accent)`),
      (w = `var(--learning-block-accent-surface)`),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-secondary)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--text-tertiary)`),
      (k = t({
        challenge: {
          id: `learningBlock.cancerCellCycleFailure.challenge`,
          defaultMessage: `Issue`,
        },
        checkpoint: {
          id: `learningBlock.cancerCellCycleFailure.checkpoint`,
          defaultMessage: `Gate`,
        },
        g1Challenge: {
          id: `learningBlock.cancerCellCycleFailure.g1Challenge`,
          defaultMessage: `G1 DNA damage`,
        },
        g2Challenge: {
          id: `learningBlock.cancerCellCycleFailure.g2Challenge`,
          defaultMessage: `G2 incomplete replication`,
        },
        mChallenge: {
          id: `learningBlock.cancerCellCycleFailure.mChallenge`,
          defaultMessage: `M spindle attachment error`,
        },
        g1Choice: {
          id: `learningBlock.cancerCellCycleFailure.g1Choice`,
          defaultMessage: `G1 damage`,
        },
        g2Choice: {
          id: `learningBlock.cancerCellCycleFailure.g2Choice`,
          defaultMessage: `G2 incomplete`,
        },
        mChoice: {
          id: `learningBlock.cancerCellCycleFailure.mChoice`,
          defaultMessage: `M spindle`,
        },
        functioning: {
          id: `learningBlock.cancerCellCycleFailure.functioning`,
          defaultMessage: `Functioning`,
        },
        failed: {
          id: `learningBlock.cancerCellCycleFailure.failed`,
          defaultMessage: `Failed`,
        },
        g1: {
          id: `learningBlock.cancerCellCycleFailure.g1`,
          defaultMessage: `G1 · grow`,
        },
        s: {
          id: `learningBlock.cancerCellCycleFailure.s`,
          defaultMessage: `S · copy DNA`,
        },
        g2: {
          id: `learningBlock.cancerCellCycleFailure.g2`,
          defaultMessage: `G2 · prep`,
        },
        m: {
          id: `learningBlock.cancerCellCycleFailure.m`,
          defaultMessage: `M · divide`,
        },
        g1Gate: {
          id: `learningBlock.cancerCellCycleFailure.g1Gate`,
          defaultMessage: `G1/S`,
        },
        g2Gate: {
          id: `learningBlock.cancerCellCycleFailure.g2Gate`,
          defaultMessage: `G2/M`,
        },
        spindleGate: {
          id: `learningBlock.cancerCellCycleFailure.spindleGate`,
          defaultMessage: `Spindle`,
        },
        arrest: {
          id: `learningBlock.cancerCellCycleFailure.intact`,
          defaultMessage: `ARREST`,
        },
        bypass: {
          id: `learningBlock.cancerCellCycleFailure.bypass`,
          defaultMessage: `BYPASS`,
        },
        checksDamage: {
          id: `learningBlock.cancerCellCycleFailure.checksDamage`,
          defaultMessage: `DNA before copying`,
        },
        checksReplication: {
          id: `learningBlock.cancerCellCycleFailure.checksReplication`,
          defaultMessage: `Replication before M`,
        },
        checksSpindle: {
          id: `learningBlock.cancerCellCycleFailure.checksSpindle`,
          defaultMessage: `Attachment before anaphase`,
        },
        stops: {
          id: `learningBlock.cancerCellCycleFailure.stops`,
          defaultMessage: `Unsafe transition stops`,
        },
        spreads: {
          id: `learningBlock.cancerCellCycleFailure.spreads`,
          defaultMessage: `Errors can keep spreading`,
        },
        aria: {
          id: `learningBlock.cancerCellCycleFailure.aria`,
          defaultMessage: `Cell-cycle diagram in G1, S, G2, M order. {challenge} activates the {checkpoint} checkpoint. {outcome}`,
        },
        outcomeStops: {
          id: `learningBlock.cancerCellCycleFailure.outcomeStops`,
          defaultMessage: `The functioning checkpoint stops the unsafe transition.`,
        },
        outcomePasses: {
          id: `learningBlock.cancerCellCycleFailure.outcomePasses`,
          defaultMessage: `The failed checkpoint allows division, so the error reaches daughter cells and can continue spreading.`,
        },
        g1StopCaption: {
          id: `learningBlock.cancerCellCycleFailure.g1StopCaption`,
          defaultMessage: `G1/S stops damaged DNA before it is copied`,
        },
        g1PassCaption: {
          id: `learningBlock.cancerCellCycleFailure.g1PassCaption`,
          defaultMessage: `G1/S failure lets damaged DNA be copied and inherited`,
        },
        g2StopCaption: {
          id: `learningBlock.cancerCellCycleFailure.g2StopCaption`,
          defaultMessage: `G2/M stops incomplete replication before mitosis`,
        },
        g2PassCaption: {
          id: `learningBlock.cancerCellCycleFailure.g2PassCaption`,
          defaultMessage: `G2/M failure sends incompletely copied DNA into division`,
        },
        mStopCaption: {
          id: `learningBlock.cancerCellCycleFailure.mStopCaption`,
          defaultMessage: `The spindle checkpoint stops unattached chromatids before anaphase`,
        },
        mPassCaption: {
          id: `learningBlock.cancerCellCycleFailure.mPassCaption`,
          defaultMessage: `Spindle-checkpoint failure can give daughter cells unequal chromosomes`,
        },
      })),
      (A = (e, t, n = !1) =>
        t === `G2 incomplete replication`
          ? e.formatMessage(n ? k.g2Choice : k.g2Challenge)
          : t === `M spindle attachment error`
            ? e.formatMessage(n ? k.mChoice : k.mChallenge)
            : e.formatMessage(n ? k.g1Choice : k.g1Challenge)),
      (j = (e, t) =>
        t.checkpoint === `G2/M`
          ? e.formatMessage(k.g2Gate)
          : t.checkpoint === `Spindle`
            ? e.formatMessage(k.spindleGate)
            : e.formatMessage(k.g1Gate)),
      (M = (e, t) =>
        t.error === `incomplete`
          ? e.formatMessage(k.checksReplication)
          : t.error === `attachment`
            ? e.formatMessage(k.checksSpindle)
            : e.formatMessage(k.checksDamage)),
      (N = ({ active: e, failed: t, x: n, y: r, rotate: i = 0 }) => {
        let a = e ? C : O;
        return (0, x.jsxs)(`g`, {
          transform: `translate(${n} ${r}) rotate(${i})`,
          children: [
            (0, x.jsx)(`circle`, {
              cx: `0`,
              cy: `0`,
              r: e ? 13 : 8,
              fill: S,
              stroke: a,
              strokeWidth: e ? 2.7 : 1.7,
            }),
            (0, x.jsx)(`path`, {
              d: t && e ? `M -5 -4 L -1 -1 M 2 2 L 5 4` : `M -5 0 L 5 0`,
              fill: `none`,
              stroke: a,
              strokeLinecap: `round`,
              strokeWidth: e ? 2.8 : 1.7,
            }),
          ],
        });
      }),
      (P = ({ x: e, y: t, error: n = `none`, size: r = 11 }) => {
        let i = t - r,
          a = t + r;
        return n === `damage`
          ? (0, x.jsx)(`path`, {
              d: `M ${e} ${i} L ${e} ${t - 4} L ${e - 3} ${t - 1} L ${e + 3} ${t + 2} L ${e} ${t + 5} L ${e} ${a}`,
              fill: `none`,
              stroke: C,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `2.7`,
            })
          : n === `incomplete`
            ? (0, x.jsxs)(x.Fragment, {
                children: [
                  (0, x.jsx)(`path`, {
                    d: `M ${e} ${i} L ${e} ${t - 3} M ${e} ${t + 4} L ${e} ${a}`,
                    fill: `none`,
                    stroke: T,
                    strokeLinecap: `round`,
                    strokeWidth: `2.7`,
                  }),
                  (0, x.jsx)(`circle`, { cx: e, cy: t + 1, r: `2.2`, fill: E }),
                ],
              })
            : (0, x.jsx)(`path`, {
                d: `M ${e} ${i} L ${e} ${a}`,
                fill: `none`,
                stroke: T,
                strokeLinecap: `round`,
                strokeWidth: `2.7`,
              });
      }),
      (F = ({ x: e, y: t, incomplete: n = !1, size: r = 10 }) =>
        (0, x.jsxs)(x.Fragment, {
          children: [
            (0, x.jsx)(`path`, {
              d: `M ${e - r} ${t - r} L ${e + r} ${t + r} M ${e + r} ${t - r} L ${e - r} ${t + r}`,
              fill: `none`,
              stroke: T,
              strokeLinecap: `round`,
              strokeWidth: `2.6`,
            }),
            n
              ? (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(`path`, {
                      d: `M ${e + r - 5} ${t - r + 5} L ${e + r} ${t - r}`,
                      fill: `none`,
                      stroke: S,
                      strokeLinecap: `round`,
                      strokeWidth: `5`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: e + r - 5,
                      cy: t - r + 5,
                      r: `2.3`,
                      fill: E,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (I = ({ analysis: e }) =>
        (0, x.jsxs)(x.Fragment, {
          children: [
            (0, x.jsx)(`circle`, {
              cx: `42`,
              cy: `76`,
              r: `29`,
              fill: w,
              stroke: e.proceeds ? C : T,
              strokeWidth: `2.2`,
            }),
            e.error === `attachment`
              ? (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(F, { x: 42, y: 65, size: 7 }),
                    (0, x.jsx)(F, { x: 42, y: 87, size: 7 }),
                    (0, x.jsx)(g, {
                      path: `M 18 76 L 33 65 M 18 76 L 33 87 M 66 76 L 51 87`,
                      color: D,
                      strokeWidth: 1.8,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `51`,
                      cy: `65`,
                      r: `2.5`,
                      fill: S,
                      stroke: C,
                      strokeWidth: `1.8`,
                    }),
                  ],
                })
              : e.parentChromatidState === `paired`
                ? (0, x.jsx)(F, { x: 42, y: 76, incomplete: !0, size: 13 })
                : (0, x.jsx)(P, { x: 42, y: 76, error: `damage`, size: 15 }),
          ],
        })),
      (L = ({ count: e, error: t, x: n, y: r }) =>
        (e === 3 ? [-9, 0, 9] : e === 2 ? [-5, 5] : [0]).map((e) =>
          (0, x.jsx)(
            P,
            { x: n + e, y: r, error: t === `attachment` ? `none` : t, size: 9 },
            e,
          ),
        )),
      (R = ({ analysis: e }) => {
        if (!e.proceeds)
          return (0, x.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `h-[114px] w-full sm:h-[144px]`,
            viewBox: `0 0 220 152`,
            children: [
              (0, x.jsx)(I, { analysis: e }),
              (0, x.jsx)(g, {
                path: `M 79 76 L 145 76`,
                endTangent: { from: { x: 129, y: 76 }, to: { x: 145, y: 76 } },
                color: O,
                strokeWidth: 2.3,
              }),
              (0, x.jsx)(`path`, {
                d: `M 166 55 L 166 97 M 177 55 L 177 97`,
                fill: `none`,
                stroke: C,
                strokeLinecap: `round`,
                strokeWidth: `4.5`,
              }),
            ],
          });
        let [t, n] = e.daughterChromosomeCounts;
        return (0, x.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `h-[114px] w-full sm:h-[144px]`,
          viewBox: `0 0 220 152`,
          children: [
            (0, x.jsx)(I, { analysis: e }),
            (0, x.jsx)(g, {
              path: `M 79 76 L 106 76`,
              endTangent: { from: { x: 91, y: 76 }, to: { x: 106, y: 76 } },
              color: C,
              strokeWidth: 2.6,
            }),
            (0, x.jsx)(`circle`, {
              cx: `145`,
              cy: `45`,
              r: `25`,
              fill: w,
              stroke: C,
              strokeWidth: `2.1`,
            }),
            (0, x.jsx)(`circle`, {
              cx: `145`,
              cy: `107`,
              r: `25`,
              fill: w,
              stroke: C,
              strokeWidth: `2.1`,
            }),
            (0, x.jsx)(L, { count: t, error: e.error, x: 145, y: 45 }),
            (0, x.jsx)(L, { count: n, error: e.error, x: 145, y: 107 }),
            (0, x.jsx)(g, {
              path: `M 177 45 L 195 31 M 177 45 L 195 59 M 177 107 L 195 93 M 177 107 L 195 121`,
              color: E,
              strokeWidth: 1.8,
            }),
            [31, 59, 93, 121].map((e) =>
              (0, x.jsx)(
                `circle`,
                {
                  cx: `202`,
                  cy: e,
                  r: `6.3`,
                  fill: w,
                  stroke: E,
                  strokeWidth: `1.7`,
                },
                e,
              ),
            ),
          ],
        });
      }),
      (z = ({ children: e, className: t, style: n }) =>
        (0, x.jsx)(p, {
          pointerSide: `bottom`,
          pointerHeight: 0,
          bodyHeight: 20,
          fill: S,
          className: t,
          contentClassName: `text-token-text-secondary text-xs font-semibold`,
          style: n,
          children: e,
        })),
      (B = ({ analysis: e }) => {
        let t = r(),
          n = e.proceeds;
        return (0, x.jsxs)(`div`, {
          className: `relative mx-auto aspect-square w-full max-w-[250px]`,
          style: { maxHeight: `100%` },
          children: [
            (0, x.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `absolute inset-0 h-full w-full`,
              viewBox: `12 12 276 276`,
              children: [
                (0, x.jsx)(`path`, {
                  d: `M 150 150 L 150 38 A 112 112 0 0 1 262 150 L 150 150 Z`,
                  fill: w,
                }),
                (0, x.jsx)(`path`, {
                  d: `M 150 150 L 262 150 A 112 112 0 0 1 150 262 L 150 150 Z`,
                  fill: `color-mix(in srgb, ${E} 16%, transparent)`,
                }),
                (0, x.jsx)(`path`, {
                  d: `M 150 150 L 150 262 A 112 112 0 0 1 38 150 L 150 150 Z`,
                  fill: `color-mix(in srgb, var(--learning-block-color-third) 17%, transparent)`,
                }),
                (0, x.jsx)(`path`, {
                  d: `M 150 150 L 38 150 A 112 112 0 0 1 150 38 L 150 150 Z`,
                  fill: `color-mix(in srgb, ${D} 16%, transparent)`,
                }),
                (0, x.jsx)(`circle`, {
                  cx: `150`,
                  cy: `150`,
                  r: `112`,
                  fill: `none`,
                  stroke: O,
                  strokeWidth: `1.5`,
                }),
                (0, x.jsx)(`path`, {
                  d: `M 150 38 L 150 262 M 38 150 L 262 150`,
                  fill: `none`,
                  stroke: S,
                  strokeWidth: `3`,
                }),
                (0, x.jsx)(g, {
                  path: `M 180 42 A 112 112 0 0 1 258 122`,
                  endTangent: {
                    from: { x: 251, y: 103 },
                    to: { x: 258, y: 122 },
                  },
                  color: T,
                  strokeWidth: 2.4,
                }),
                (0, x.jsx)(g, {
                  path: `M 258 180 A 112 112 0 0 1 180 258`,
                  endTangent: {
                    from: { x: 199, y: 251 },
                    to: { x: 180, y: 258 },
                  },
                  color: T,
                  strokeWidth: 2.4,
                }),
                (0, x.jsx)(g, {
                  path: `M 120 258 A 112 112 0 0 1 42 180`,
                  endTangent: {
                    from: { x: 49, y: 199 },
                    to: { x: 42, y: 180 },
                  },
                  color: T,
                  strokeWidth: 2.4,
                }),
                (0, x.jsx)(g, {
                  path: `M 42 120 A 112 112 0 0 1 120 42`,
                  endTangent: {
                    from: { x: 101, y: 49 },
                    to: { x: 120, y: 42 },
                  },
                  color: T,
                  strokeWidth: 2.4,
                }),
                (0, x.jsx)(N, {
                  active: e.gate === `bottom`,
                  failed: n,
                  x: 150,
                  y: 262,
                }),
                (0, x.jsx)(N, {
                  active: e.gate === `top`,
                  failed: n,
                  x: 150,
                  y: 38,
                }),
                (0, x.jsx)(N, {
                  active: e.gate === `spindle`,
                  failed: n,
                  x: 231,
                  y: 72,
                  rotate: -43,
                }),
              ],
            }),
            (0, x.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-center text-xs font-semibold`,
              style: {
                top: `29%`,
                left: `27%`,
                width: `43%`,
                transform: `translateX(-50%)`,
              },
              children: t.formatMessage(k.g2),
            }),
            (0, x.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-center text-xs font-semibold`,
              style: {
                top: `30%`,
                left: `72%`,
                width: `43%`,
                transform: `translateX(-50%)`,
              },
              children: t.formatMessage(k.m),
            }),
            (0, x.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-center text-xs font-semibold`,
              style: {
                bottom: `27%`,
                left: `72%`,
                width: `43%`,
                transform: `translateX(-50%)`,
              },
              children: t.formatMessage(k.g1),
            }),
            (0, x.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-center text-xs font-semibold`,
              style: {
                bottom: `27%`,
                left: `27%`,
                width: `43%`,
                transform: `translateX(-50%)`,
              },
              children: t.formatMessage(k.s),
            }),
            (0, x.jsx)(z, {
              className: `absolute`,
              style: { top: 0, left: `53%` },
              children: t.formatMessage(k.g2Gate),
            }),
            (0, x.jsx)(z, {
              className: `absolute`,
              style: { top: `13%`, right: `-3%` },
              children: t.formatMessage(k.spindleGate),
            }),
            (0, x.jsx)(z, {
              className: `absolute`,
              style: { bottom: 0, left: `53%` },
              children: t.formatMessage(k.g1Gate),
            }),
          ],
        });
      }),
      (V = ({ analysis: e }) => {
        let t = e.proceeds;
        return (0, x.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `h-full w-full`,
          viewBox: `0 0 100 100`,
          children: [
            (0, x.jsx)(`path`, {
              d: `M 45 49 L 45 17 A 32 32 0 0 1 77 49 L 45 49 Z`,
              fill: w,
            }),
            (0, x.jsx)(`path`, {
              d: `M 45 49 L 77 49 A 32 32 0 0 1 45 81 L 45 49 Z`,
              fill: `color-mix(in srgb, ${E} 25%, transparent)`,
            }),
            (0, x.jsx)(`path`, {
              d: `M 45 49 L 45 81 A 32 32 0 0 1 13 49 L 45 49 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-third) 25%, transparent)`,
            }),
            (0, x.jsx)(`path`, {
              d: `M 45 49 L 13 49 A 32 32 0 0 1 45 17 L 45 49 Z`,
              fill: `color-mix(in srgb, ${D} 25%, transparent)`,
            }),
            (0, x.jsx)(`circle`, {
              cx: `45`,
              cy: `49`,
              r: `32`,
              fill: `none`,
              stroke: T,
              strokeWidth: `2.8`,
            }),
            (0, x.jsx)(`path`, {
              d: `M 45 17 L 45 81 M 13 49 L 77 49`,
              fill: `none`,
              stroke: S,
              strokeWidth: `2.4`,
            }),
            (0, x.jsx)(N, {
              active: e.gate === `bottom`,
              failed: t,
              x: 45,
              y: 81,
            }),
            (0, x.jsx)(N, {
              active: e.gate === `top`,
              failed: t,
              x: 45,
              y: 17,
            }),
            (0, x.jsx)(N, {
              active: e.gate === `spindle`,
              failed: t,
              x: 68,
              y: 27,
              rotate: -43,
            }),
            t
              ? (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(g, {
                      path: `M 79 65 L 89 58 M 79 65 L 89 73`,
                      color: E,
                      strokeWidth: 2.4,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `92`,
                      cy: `56`,
                      r: `4.5`,
                      fill: w,
                      stroke: E,
                      strokeWidth: `1.8`,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: `92`,
                      cy: `75`,
                      r: `4.5`,
                      fill: w,
                      stroke: E,
                      strokeWidth: `1.8`,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (H = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = y(e),
          a = j(n, i),
          o = n.formatMessage(k.aria, {
            challenge: A(n, i.challenge),
            checkpoint: a,
            outcome: n.formatMessage(
              i.proceeds ? k.outcomePasses : k.outcomeStops,
            ),
          });
        return t === `thumbnail`
          ? (0, x.jsx)(`div`, {
              role: `img`,
              "aria-label": o,
              className: `text-token-text-primary h-full w-full p-1.5`,
              children: (0, x.jsx)(V, { analysis: i }),
            })
          : (0, x.jsx)(`div`, {
              role: `img`,
              "aria-label": o,
              className: `text-token-text-primary mx-auto w-full px-6 pb-6`,
              style: { height: 290 },
              children: (0, x.jsxs)(`div`, {
                className: `grid h-full min-h-0 w-full items-center gap-3 sm:gap-6`,
                style: {
                  gridTemplateColumns: `minmax(0, 1.1fr) minmax(0, 0.9fr)`,
                },
                children: [
                  (0, x.jsx)(B, { analysis: i }),
                  (0, x.jsxs)(`div`, {
                    className: `flex h-full min-h-0 min-w-0 flex-col items-center justify-center`,
                    children: [
                      (0, x.jsxs)(`span`, {
                        className: `text-center text-xs font-semibold`,
                        style: { color: C },
                        children: [
                          n.formatMessage(i.proceeds ? k.bypass : k.arrest),
                          ` `,
                          `· `,
                          a,
                        ],
                      }),
                      (0, x.jsx)(`span`, {
                        className: `text-token-text-secondary mt-1 flex min-h-10 items-start justify-center text-center text-xs`,
                        children: M(n, i),
                      }),
                      (0, x.jsx)(R, { analysis: i }),
                      (0, x.jsx)(`span`, {
                        className: `text-token-text-secondary flex min-h-10 items-start justify-center text-center text-xs font-semibold`,
                        children: n.formatMessage(
                          i.proceeds ? k.spreads : k.stops,
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (U = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e),
          o = _.indexOf(i.initial_challenge);
        return (0, x.jsx)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.cancerCellCycleFailure.controlsHelp`,
            defaultMessage: `Choose an abnormal condition and whether its checkpoint functions or fails.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: o,
                variable: n.formatMessage(k.challenge),
                ariaLabel: n.formatMessage(k.challenge),
                ariaValueText: A(n, i.initial_challenge),
                options: _.map((e, t) => ({
                  value: t,
                  label: A(n, e, !0),
                  ariaLabel: A(n, e),
                })),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, initial_challenge: _[e] ?? _[0] }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: +(i.checkpointState === `Checkpoint failed`),
                variable: n.formatMessage(k.checkpoint),
                ariaLabel: n.formatMessage(k.checkpoint),
                ariaValueText: n.formatMessage(
                  i.checkpointState === `Checkpoint failed`
                    ? k.failed
                    : k.functioning,
                ),
                options: [
                  { value: 0, label: n.formatMessage(k.functioning) },
                  { value: 1, label: n.formatMessage(k.failed) },
                ],
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      checkpointState:
                        e === 1
                          ? `Checkpoint failed`
                          : `Checkpoint functioning`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ values: e }) => {
        let t = r(),
          n = y(e),
          i = {
            "G1 DNA damage": n.proceeds ? k.g1PassCaption : k.g1StopCaption,
            "G2 incomplete replication": n.proceeds
              ? k.g2PassCaption
              : k.g2StopCaption,
            "M spindle attachment error": n.proceeds
              ? k.mPassCaption
              : k.mStopCaption,
          }[n.challenge];
        return (0, x.jsx)(u, {
          reserveLines: 3,
          children: (0, x.jsx)(c, { children: t.formatMessage(i) }),
        });
      }));
  }))();
}
G();
export { W as Caption, U as Controls, H as Visualization };
//# sourceMappingURL=visualization-4b098f11f109.js.map
