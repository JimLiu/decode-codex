import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { o as h, r as g } from "./input-selector-0899bf1ff342.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, r as S, t as C } from "./button-a9047f567576.js";
var w, T, E, D;
function O() {
  return (O = e(() => {
    ((w = (e, t) =>
      Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : 0),
      (T = (e) => {
        let t = w(e.lfoRoute, 3),
          n = w(e.notePhase, 3),
          r = [`none`, `pitch`, `cutoff`, `level`][t],
          i = [`none`, `pitch`, `timbre`, `loudness`][t];
        return {
          lfoRoute: t,
          notePhase: n,
          envelopeLevel: [0, 1, 0.72, 0][n],
          routeTarget: r,
          soundAttribute: i,
        };
      }),
      (E = (e) => (e === 1 ? 2 : 1)),
      (D = () => 3));
  }))();
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = `_root_1qi02_1`),
      (A = `_legend_1qi02_6`),
      (j = { root: k, legend: A }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (u(),
      a(),
      r(),
      S(),
      d(),
      h(),
      _(),
      y(),
      s(),
      O(),
      M(),
      (N = o()),
      (P = g([
        { value: 0, label: `Off` },
        { value: 1, label: `Pitch` },
        { value: 2, label: `Cutoff` },
        { value: 3, label: `Level` },
      ])),
      (F = (e) => e.map(([e, t]) => ({ x: e, y: t }))),
      (I = ({
        left: e,
        right: t,
        baseline: n,
        amplitude: r,
        cycles: i,
        phase: a,
        harmonics: o,
        pitchDepth: s = 0,
        tremoloDepth: c = 0,
      }) => {
        let l = Math.sin(a * Math.PI * 2);
        return Array.from({ length: 57 }, (u, d) => {
          let f = d / 56,
            p = Math.sin((f + a) * Math.PI * 2),
            m = f * i + a + s * (p - l),
            h = (m - Math.floor(m)) * 2 - 1,
            g = Math.sin(m * Math.PI * 2),
            _ = c === 0 ? 1 : 1 - c * 0.5 + c * 0.5 * p;
          return { x: e + f * (t - e), y: n + r * _ * (o * h + (1 - o) * g) };
        });
      }),
      (L = (e, t) => {
        let n = [
            e.formatMessage({
              id: `learningBlock.synthSignalFlowV4.noteReady`,
              defaultMessage: `ready`,
            }),
            e.formatMessage({
              id: `learningBlock.synthSignalFlowV4.noteOn`,
              defaultMessage: `note on`,
            }),
            e.formatMessage({
              id: `learningBlock.synthSignalFlowV4.noteHeld`,
              defaultMessage: `held`,
            }),
            e.formatMessage({
              id: `learningBlock.synthSignalFlowV4.noteOff`,
              defaultMessage: `note off`,
            }),
          ][t.notePhase],
          r = [
            e.formatMessage({
              id: `learningBlock.synthSignalFlowV4.routingOffAria`,
              defaultMessage: `The LFO is not routed.`,
            }),
            e.formatMessage({
              id: `learningBlock.synthSignalFlowV4.routingPitchAria`,
              defaultMessage: `The LFO controls oscillator pitch, so pitch varies.`,
            }),
            e.formatMessage({
              id: `learningBlock.synthSignalFlowV4.routingCutoffAria`,
              defaultMessage: `The LFO controls filter cutoff, so timbre varies.`,
            }),
            e.formatMessage({
              id: `learningBlock.synthSignalFlowV4.routingLevelAria`,
              defaultMessage: `The LFO controls amplifier level, so loudness varies.`,
            }),
          ][t.lfoRoute];
        return {
          aria: e.formatMessage(
            {
              id: `learningBlock.synthSignalFlowV4.visualAria`,
              defaultMessage: `Subtractive synthesizer signal flow. The note is {note}. Audio runs from oscillator through filter and amplifier to output. The amplitude envelope controls loudness. {routing}`,
            },
            { note: n, routing: r },
          ),
          audio: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.audioLegend`,
            defaultMessage: `Audio signal`,
          }),
          control: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.controlLegend`,
            defaultMessage: `Control / modulation`,
          }),
          note: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.note`,
            defaultMessage: `Note`,
          }),
          noteState: n,
          oscillator: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.oscillator`,
            defaultMessage: `OSC`,
          }),
          pitch: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.pitch`,
            defaultMessage: `pitch`,
          }),
          filter: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.filter`,
            defaultMessage: `Filter`,
          }),
          timbre: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.timbre`,
            defaultMessage: `timbre`,
          }),
          amplifier: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.amplifier`,
            defaultMessage: `AMP`,
          }),
          level: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.loudness`,
            defaultMessage: `level`,
          }),
          output: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.output`,
            defaultMessage: `Output`,
          }),
          envelope: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.envelope`,
            defaultMessage: `ENV`,
          }),
          lfo: e.formatMessage({
            id: `learningBlock.synthSignalFlowV4.lfo`,
            defaultMessage: `LFO`,
          }),
        };
      }),
      (R = ({ title: e, subtitle: n, active: r, children: i }) =>
        (0, N.jsxs)(`div`, {
          className: t(
            `relative flex h-full min-w-0 flex-col rounded-xl border px-1.5 py-1 sm:px-3 sm:py-2`,
            r
              ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
              : `border-token-border-default bg-token-bg-primary`,
          ),
          children: [
            (0, N.jsx)(`span`, {
              className: `text-token-text-primary text-xs leading-tight font-semibold break-words`,
              children: e,
            }),
            (0, N.jsx)(`span`, {
              className: `text-token-text-secondary text-xs leading-tight break-words`,
              children: n,
            }),
            (0, N.jsx)(`div`, {
              className: `mt-1 min-h-0 flex-1`,
              children: i,
            }),
          ],
        })),
      (z = ({ state: e, aria: t }) => {
        let n = [0, 12, 39, 66][e.lfoRoute];
        return (0, N.jsx)(`div`, {
          className: `mx-auto h-[78px] w-[78px]`,
          role: `img`,
          "aria-label": t,
          children: (0, N.jsxs)(`svg`, {
            className: `h-full w-full`,
            viewBox: `0 0 78 78`,
            "aria-hidden": `true`,
            children: [
              [2, 29, 56].map((t, n) =>
                (0, N.jsx)(
                  `rect`,
                  {
                    x: t,
                    y: 15,
                    width: 20,
                    height: 24,
                    rx: 5,
                    fill:
                      e.lfoRoute === n + 1
                        ? `var(--learning-block-accent-surface)`
                        : `var(--bg-primary)`,
                    stroke:
                      e.lfoRoute === n + 1
                        ? `var(--learning-block-accent)`
                        : `var(--learning-block-color-primary)`,
                  },
                  t,
                ),
              ),
              (0, N.jsx)(b, {
                points: I({
                  left: 5,
                  right: 19,
                  baseline: 28,
                  amplitude: 6,
                  cycles: 2,
                  phase: 0,
                  harmonics: 1,
                }),
                variant: `solidAccent`,
                color: `var(--learning-block-color-primary)`,
                strokeWidth: 1.5,
              }),
              (0, N.jsx)(b, {
                points: I({
                  left: 32,
                  right: 46,
                  baseline: 28,
                  amplitude: 5,
                  cycles: 2,
                  phase: 0,
                  harmonics: 0.25,
                }),
                variant: `solidAccent`,
                color: `var(--learning-block-color-primary)`,
                strokeWidth: 1.5,
              }),
              (0, N.jsx)(b, {
                points: I({
                  left: 59,
                  right: 73,
                  baseline: 28,
                  amplitude: e.envelopeLevel * 5,
                  cycles: 2,
                  phase: 0,
                  harmonics: 0.25,
                }),
                variant: `solidAccent`,
                color: `var(--learning-block-color-primary)`,
                strokeWidth: 1.5,
              }),
              (0, N.jsx)(b, {
                points: F([
                  [22, 27],
                  [29, 27],
                ]),
                variant: `roundedArrowAccent`,
                color: `var(--learning-block-color-primary)`,
              }),
              (0, N.jsx)(b, {
                points: F([
                  [49, 27],
                  [56, 27],
                ]),
                variant: `roundedArrowAccent`,
                color: `var(--learning-block-color-primary)`,
              }),
              (0, N.jsx)(b, {
                points: I({
                  left: 40,
                  right: 66,
                  baseline: 65,
                  amplitude: 4,
                  cycles: 1,
                  phase: 0,
                  harmonics: 0,
                }),
                variant: `solidAccent`,
                color: `var(--learning-block-color-secondary)`,
                strokeWidth: 1.5,
              }),
              e.lfoRoute === 0
                ? null
                : (0, N.jsx)(b, {
                    points: F([
                      [66, 60],
                      [66, 50],
                      [n, 50],
                      [n, 39],
                    ]),
                    variant: `roundedArrowAccent`,
                    color: `var(--learning-block-color-secondary)`,
                    dashArray: `3 3`,
                  }),
            ],
          }),
        });
      }),
      (B = ({ state: e, labels: n, progress: r }) => {
        let i = e.envelopeLevel > 0,
          a = Math.sin(r * Math.PI * 2),
          o = e.lfoRoute === 1 ? 0.3 : 0,
          s = e.lfoRoute === 2 ? 0.45 + a * 0.3 : 0.32,
          c = 28 + s * 42,
          l = e.lfoRoute === 3 ? 0.72 : 0,
          u = [0, 120, 390, 660][e.lfoRoute];
        return (0, N.jsxs)(`div`, {
          className: `text-token-text-primary mx-auto flex h-full w-full max-w-[720px] flex-col px-6 pb-6`,
          role: `img`,
          "aria-label": n.aria,
          children: [
            (0, N.jsxs)(`div`, {
              className: t(
                `mb-2 flex min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs sm:justify-start sm:gap-x-8 sm:pr-16`,
                j.legend,
              ),
              children: [
                (0, N.jsxs)(`span`, {
                  className: `text-token-text-secondary inline-flex min-w-0 items-center gap-1.5`,
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `h-[2px] w-5 shrink-0 rounded-full bg-[var(--learning-block-color-primary)]`,
                    }),
                    (0, N.jsx)(`span`, {
                      className: `break-words`,
                      children: n.audio,
                    }),
                  ],
                }),
                (0, N.jsxs)(`span`, {
                  className: `text-token-text-secondary inline-flex min-w-0 items-center gap-1.5`,
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `w-5 shrink-0 border-t-2 border-dashed`,
                      style: {
                        borderColor: `var(--learning-block-color-secondary)`,
                      },
                    }),
                    (0, N.jsx)(`span`, {
                      className: `break-words`,
                      children: n.control,
                    }),
                  ],
                }),
              ],
            }),
            (0, N.jsxs)(`div`, {
              className: `relative min-h-0 flex-1`,
              children: [
                (0, N.jsxs)(`svg`, {
                  className: `pointer-events-none absolute inset-0 h-full w-full`,
                  viewBox: `0 0 1000 230`,
                  preserveAspectRatio: `none`,
                  "aria-hidden": `true`,
                  children: [
                    (0, N.jsx)(b, {
                      points: F([
                        [120, 43],
                        [120, 62],
                        [120, 62],
                        [120, 81],
                      ]),
                      variant: `roundedArrowAccent`,
                      dashArray: `11 8`,
                      color: `var(--learning-block-color-secondary)`,
                    }),
                    (0, N.jsx)(b, {
                      points: F([
                        [120, 43],
                        [45, 43],
                        [45, 170],
                        [600, 170],
                        [600, 177],
                      ]),
                      variant: `roundedArrowAccent`,
                      dashArray: `11 8`,
                      color: `var(--learning-block-color-secondary)`,
                    }),
                    (0, N.jsx)(b, {
                      points: F([
                        [660, 177],
                        [660, 159],
                      ]),
                      variant: `roundedArrowAccent`,
                      dashArray: `11 8`,
                      color: `var(--learning-block-color-secondary)`,
                    }),
                    e.lfoRoute === 0
                      ? null
                      : (0, N.jsx)(b, {
                          points: F([
                            [120, 177],
                            [120, 163],
                            [u, 163],
                            [u, 159],
                          ]),
                          variant: `roundedArrowAccent`,
                          dashArray: `11 8`,
                          color: `var(--learning-block-color-secondary)`,
                        }),
                    (0, N.jsx)(b, {
                      points: F([
                        [240, 126],
                        [270, 126],
                      ]),
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: 3,
                    }),
                    (0, N.jsx)(b, {
                      points: F([
                        [510, 126],
                        [540, 126],
                      ]),
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: 3,
                    }),
                    (0, N.jsx)(b, {
                      points: F([
                        [780, 126],
                        [820, 126],
                      ]),
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: 3,
                    }),
                  ],
                }),
                (0, N.jsxs)(`div`, {
                  className: `absolute flex min-w-0 items-center gap-2`,
                  style: { top: 0, left: 0, width: `40%` },
                  children: [
                    (0, N.jsxs)(`div`, {
                      className: t(
                        `flex h-10 min-w-0 items-center justify-center gap-1 rounded-lg border px-2`,
                        i
                          ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
                          : `border-token-border-default bg-token-bg-primary`,
                      ),
                      style: { width: `62%` },
                      children: [
                        (0, N.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `text-lg leading-none`,
                          children: `♫`,
                        }),
                        (0, N.jsx)(`span`, {
                          className: `text-token-text-primary text-center text-xs leading-tight font-semibold break-words`,
                          children: n.note,
                        }),
                      ],
                    }),
                    (0, N.jsx)(`span`, {
                      className: `text-token-text-secondary hidden min-w-0 text-xs break-words sm:inline`,
                      children: n.noteState,
                    }),
                  ],
                }),
                (0, N.jsx)(`div`, {
                  className: `absolute`,
                  style: { top: `35%`, left: 0, height: `35%`, width: `24%` },
                  children: (0, N.jsx)(R, {
                    title: n.oscillator,
                    subtitle: n.pitch,
                    active: e.lfoRoute === 1,
                    children: (0, N.jsx)(`svg`, {
                      className: `h-full w-full`,
                      viewBox: `0 0 100 50`,
                      "aria-hidden": `true`,
                      children: (0, N.jsx)(b, {
                        points: I({
                          left: 3,
                          right: 97,
                          baseline: 26,
                          amplitude: 17,
                          cycles: 4,
                          phase: r,
                          harmonics: 1,
                          pitchDepth: o,
                        }),
                        variant: `solidAccent`,
                        color: `var(--learning-block-color-primary)`,
                        strokeWidth: 2,
                      }),
                    }),
                  }),
                }),
                (0, N.jsx)(`div`, {
                  className: `absolute`,
                  style: {
                    top: `35%`,
                    left: `27%`,
                    height: `35%`,
                    width: `24%`,
                  },
                  children: (0, N.jsx)(R, {
                    title: n.filter,
                    subtitle: n.timbre,
                    active: e.lfoRoute === 2,
                    children: (0, N.jsxs)(`svg`, {
                      className: `h-full w-full`,
                      viewBox: `0 0 100 50`,
                      "aria-hidden": `true`,
                      children: [
                        (0, N.jsx)(b, {
                          path: `M 4 6 L ${c} 6 Q ${c + 10} 6 ${c + 18} 20 L 96 20`,
                          variant: `guideDashed`,
                          color: `var(--learning-block-color-secondary)`,
                          opacity: 0.9,
                        }),
                        (0, N.jsx)(b, {
                          points: I({
                            left: 3,
                            right: 97,
                            baseline: 36,
                            amplitude: 13,
                            cycles: 4,
                            phase: r,
                            harmonics: s,
                            pitchDepth: o,
                          }),
                          variant: `solidAccent`,
                          color: `var(--learning-block-color-primary)`,
                          strokeWidth: 2,
                        }),
                      ],
                    }),
                  }),
                }),
                (0, N.jsx)(`div`, {
                  className: `absolute`,
                  style: {
                    top: `35%`,
                    left: `54%`,
                    height: `35%`,
                    width: `24%`,
                  },
                  children: (0, N.jsx)(R, {
                    title: n.amplifier,
                    subtitle: n.level,
                    active: e.lfoRoute === 3,
                    children: (0, N.jsx)(`svg`, {
                      className: `h-full w-full`,
                      viewBox: `0 0 100 50`,
                      "aria-hidden": `true`,
                      children: (0, N.jsx)(b, {
                        points: I({
                          left: 3,
                          right: 97,
                          baseline: 26,
                          amplitude: e.envelopeLevel * 18,
                          cycles: 4,
                          phase: r,
                          harmonics: s,
                          pitchDepth: o,
                          tremoloDepth: l,
                        }),
                        variant: `solidAccent`,
                        color: `var(--learning-block-color-primary)`,
                        strokeWidth: 2,
                      }),
                    }),
                  }),
                }),
                (0, N.jsxs)(`div`, {
                  className: `text-token-text-primary absolute flex min-w-0 flex-col items-center justify-center text-center`,
                  style: { top: `36%`, right: 0, height: `40%`, width: `18%` },
                  children: [
                    (0, N.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `text-lg leading-none`,
                      children: i ? `◖)))` : `◖`,
                    }),
                    (0, N.jsx)(`span`, {
                      className: `mt-1 max-w-full text-xs leading-tight font-semibold break-words`,
                      children: n.output,
                    }),
                  ],
                }),
                (0, N.jsxs)(`div`, {
                  className: `border-token-border-default bg-token-bg-primary absolute flex min-w-0 flex-col rounded-lg border px-2 py-1`,
                  style: {
                    bottom: 0,
                    left: `54%`,
                    height: `23%`,
                    width: `24%`,
                  },
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `text-token-text-primary text-xs leading-tight font-semibold break-words`,
                      children: n.envelope,
                    }),
                    (0, N.jsxs)(`svg`, {
                      className: `min-h-0 w-full flex-1`,
                      viewBox: `0 0 100 30`,
                      "aria-hidden": `true`,
                      children: [
                        (0, N.jsx)(b, {
                          points: F([
                            [1, 28],
                            [20, 5],
                            [40, 12],
                            [74, 12],
                            [96, 28],
                          ]),
                          variant: `solidAccent`,
                          color: `var(--learning-block-color-secondary)`,
                          strokeWidth: 2,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: [1, 20, 58, 96][e.notePhase],
                          cy: [28, 5, 12, 28][e.notePhase],
                          r: 3,
                          fill: `var(--learning-block-color-secondary)`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, N.jsxs)(`div`, {
                  className: `border-token-border-default bg-token-bg-primary absolute flex min-w-0 flex-col rounded-lg border px-2 py-1`,
                  style: { bottom: 0, left: 0, height: `23%`, width: `24%` },
                  children: [
                    (0, N.jsx)(`span`, {
                      className: `text-token-text-primary text-xs leading-tight font-semibold break-words`,
                      children: n.lfo,
                    }),
                    (0, N.jsxs)(`svg`, {
                      className: `min-h-0 w-full flex-1`,
                      viewBox: `0 0 100 30`,
                      "aria-hidden": `true`,
                      children: [
                        (0, N.jsx)(b, {
                          points: I({
                            left: 2,
                            right: 98,
                            baseline: 15,
                            amplitude: 10,
                            cycles: 1,
                            phase: r,
                            harmonics: 0,
                          }),
                          variant: `solidAccent`,
                          color: `var(--learning-block-color-secondary)`,
                          strokeWidth: 2,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: 2 + r * 96,
                          cy: 15 + 10 * Math.sin(r * Math.PI * 2),
                          r: 2.5,
                          fill: `var(--learning-block-color-secondary)`,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (V = ({ values: e, presentationMode: n }) => {
        let r = i(),
          a = T(e),
          o = L(r, a);
        return n === `thumbnail`
          ? (0, N.jsx)(z, { state: a, aria: o.aria })
          : a.lfoRoute === 0
            ? (0, N.jsx)(`div`, {
                className: t(`w-full`, j.root),
                "data-learning-block-wide-width": `full`,
                style: { height: 292 },
                children: (0, N.jsx)(B, { state: a, labels: o, progress: 0.2 }),
              })
            : (0, N.jsx)(`div`, {
                className: t(`w-full`, j.root),
                "data-learning-block-wide-width": `full`,
                style: { height: 292 },
                children: (0, N.jsx)(c, {
                  durationSeconds: 3,
                  timeStepSeconds: 0.12,
                  children: ({ progress: e }) =>
                    (0, N.jsx)(B, { state: a, labels: o, progress: e }),
                }),
              });
      }),
      (H = ({ values: e, setValues: t }) => {
        let r = i(),
          a = T(e),
          o = [
            r.formatMessage({
              id: `learningBlock.synthSignalFlowV4.routeOff`,
              defaultMessage: `Off`,
            }),
            r.formatMessage({
              id: `learningBlock.synthSignalFlowV4.routePitch`,
              defaultMessage: `Pitch`,
            }),
            r.formatMessage({
              id: `learningBlock.synthSignalFlowV4.routeCutoff`,
              defaultMessage: `Cutoff`,
            }),
            r.formatMessage({
              id: `learningBlock.synthSignalFlowV4.routeLevel`,
              defaultMessage: `Level`,
            }),
          ],
          s = P.map((e, t) => ({ ...e, label: o[t] }));
        return (0, N.jsxs)(p, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.synthSignalFlowV4.controlHelp`,
            defaultMessage: `Choose an LFO destination, then press and release the note to compare pitch, timbre, and loudness changes.`,
          }),
          children: [
            (0, N.jsx)(v, {
              inputs: [
                {
                  min: 0,
                  max: 3,
                  step: 1,
                  value: a.lfoRoute,
                  options: s,
                  optionLabelFormat: `text`,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.synthSignalFlowV4.routeAria`,
                    defaultMessage: `LFO destination`,
                  }),
                  ariaValueText: s[a.lfoRoute].label,
                  onChange: (e) =>
                    t(
                      (t) => ({ ...t, lfoRoute: e }),
                      l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, N.jsxs)(x, {
              columns: 2,
              children: [
                (0, N.jsx)(C, {
                  "aria-label": r.formatMessage({
                    id: `learningBlock.synthSignalFlowV4.pressAria`,
                    defaultMessage: `Press or hold the note`,
                  }),
                  onClick: () =>
                    t(
                      (e) => ({ ...e, notePhase: E(T(e).notePhase) }),
                      l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  children: (0, N.jsx)(n, {
                    id: `learningBlock.synthSignalFlowV4.press`,
                    defaultMessage: `Press / hold`,
                  }),
                }),
                (0, N.jsx)(C, {
                  "aria-label": r.formatMessage({
                    id: `learningBlock.synthSignalFlowV4.releaseAria`,
                    defaultMessage: `Release the note`,
                  }),
                  onClick: () =>
                    t(
                      (e) => ({ ...e, notePhase: D() }),
                      l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                  children: (0, N.jsx)(n, {
                    id: `learningBlock.synthSignalFlowV4.release`,
                    defaultMessage: `Release`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (U = ({ values: e }) => {
        let t = i(),
          n = T(e),
          r = [
            t.formatMessage({
              id: `learningBlock.synthSignalFlowV4.captionReady`,
              defaultMessage: `ready`,
            }),
            t.formatMessage({
              id: `learningBlock.synthSignalFlowV4.captionNoteOn`,
              defaultMessage: `note on`,
            }),
            t.formatMessage({
              id: `learningBlock.synthSignalFlowV4.captionHeld`,
              defaultMessage: `held`,
            }),
            t.formatMessage({
              id: `learningBlock.synthSignalFlowV4.captionNoteOff`,
              defaultMessage: `note off`,
            }),
          ][n.notePhase],
          a = [
            t.formatMessage(
              {
                id: `learningBlock.synthSignalFlowV4.captionOff`,
                defaultMessage: `{note} · LFO is not routed`,
              },
              { note: r },
            ),
            t.formatMessage(
              {
                id: `learningBlock.synthSignalFlowV4.captionPitch`,
                defaultMessage: `{note} · LFO → oscillator pitch: vibrato`,
              },
              { note: r },
            ),
            t.formatMessage(
              {
                id: `learningBlock.synthSignalFlowV4.captionCutoff`,
                defaultMessage: `{note} · LFO → filter cutoff: timbre sweeps`,
              },
              { note: r },
            ),
            t.formatMessage(
              {
                id: `learningBlock.synthSignalFlowV4.captionLevel`,
                defaultMessage: `{note} · LFO → amplifier level: tremolo`,
              },
              { note: r },
            ),
          ][n.lfoRoute];
        return (0, N.jsx)(m, {
          reserveLines: 1,
          children: (0, N.jsx)(f, { children: a }),
        });
      }));
  }))();
}
W();
export { U as Caption, H as Controls, V as Visualization };
//# sourceMappingURL=visualization-b85b6434e9f1.js.map
