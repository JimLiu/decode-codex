import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, n as c, t as l } from "./control-panel-8a714d48e044.js";
import { i as u, r as d } from "./learning-block-stroke-9948196f3e51.js";
import { n as f, t as p } from "./use-learning-block-drag-fe2770a378b9.js";
import {
  n as ee,
  t as m,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import {
  a as te,
  i as h,
  n as g,
  o as _,
  r as ne,
  s as re,
} from "./model-2921ad175a74.js";
var v,
  y,
  b,
  x,
  S,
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
  ie,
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
  ae,
  G;
function K() {
  return (K = e(() => {
    (o(),
      (v = r()),
      t(),
      m(),
      s(),
      p(),
      u(),
      _(),
      (y = i()),
      (b = 720),
      (x = 332),
      (S = 104),
      (C = 696),
      (w = 82),
      (T = 36),
      (E = 28),
      (D = 592 / 6),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-accent)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = `var(--text-secondary)`),
      (ie = `var(--bg-secondary)`),
      (P = (e) => S + e * D),
      (F = (e) => w + e * T),
      (I = (e) => (e / b) * 100),
      (L = (e) => (e / x) * 100),
      (R = ({
        children: e,
        height: t,
        width: n,
        x: r,
        y: i,
        align: a = `center`,
        className: o = `text-xs`,
      }) =>
        (0, y.jsx)(`div`, {
          dir: `auto`,
          className: [
            `text-token-text-primary pointer-events-none absolute flex items-center`,
            a === `start`
              ? `justify-start text-start`
              : a === `end`
                ? `justify-end text-end`
                : `justify-center text-center`,
            o,
          ].join(` `),
          style: {
            left: I(r) + `%`,
            top: L(i) + `%`,
            width: I(n) + `%`,
            height: L(t) + `%`,
          },
          children: e,
        })),
      (z = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (B = (e, t, n) => {
        switch (t) {
          case `overlap`:
            return e.formatMessage(
              {
                id: `learningBlock.pianoRollV4.relationship.overlap`,
                defaultMessage: `{beats, plural, one {overlap · # beat} other {overlap · # beats}}`,
              },
              { beats: n },
            );
          case `touching`:
            return e.formatMessage({
              id: `learningBlock.pianoRollV4.relationship.touching`,
              defaultMessage: `touching · sequence`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.pianoRollV4.relationship.separated`,
              defaultMessage: `gap · sequence`,
            });
        }
      }),
      (V = (e, t) => {
        switch (t) {
          case `retune`:
            return e.formatMessage({
              id: `learningBlock.pianoRollV4.editName.retune`,
              defaultMessage: `retuning`,
            });
          case `duration`:
            return e.formatMessage({
              id: `learningBlock.pianoRollV4.editName.duration`,
              defaultMessage: `duration editing`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.pianoRollV4.editName.shift`,
              defaultMessage: `time shifting`,
            });
        }
      }),
      (H = (e, t, n, r) => ({
        editText:
          t === `retune`
            ? e.formatMessage({
                id: `learningBlock.pianoRollV4.caption.retune`,
                defaultMessage: `Retune: pitch changes; timing stays fixed`,
              })
            : t === `duration`
              ? e.formatMessage({
                  id: `learningBlock.pianoRollV4.caption.duration`,
                  defaultMessage: `Duration: offset changes; pitch and onset stay fixed`,
                })
              : e.formatMessage({
                  id: `learningBlock.pianoRollV4.caption.shift`,
                  defaultMessage: `Shift: onset and offset move; pitch and duration stay fixed`,
                }),
        relationText:
          n === `overlap`
            ? e.formatMessage(
                {
                  id: `learningBlock.pianoRollV4.caption.overlap`,
                  defaultMessage: `{beats, plural, one {Overlap: # beat together} other {Overlap: # beats together}}`,
                },
                { beats: r },
              )
            : n === `touching`
              ? e.formatMessage({
                  id: `learningBlock.pianoRollV4.caption.touching`,
                  defaultMessage: `Touching endpoints: sequence`,
                })
              : e.formatMessage({
                  id: `learningBlock.pianoRollV4.caption.separated`,
                  defaultMessage: `Gap: sequence`,
                }),
      })),
      (U = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = te(e),
          i = H(t, r.safeValues.lastEdit, r.relationship, r.overlapBeats);
        return (0, y.jsxs)(l, {
          children: [
            (0, y.jsx)(c, { content: i.editText }),
            (0, y.jsx)(c, { content: i.relationText }),
          ],
        });
      }),
      (W = ({
        edit: e,
        afterOnsetX: t,
        afterOffsetX: n,
        afterY: r,
        beforeOnsetX: i,
        beforeOffsetX: a,
        beforeY: o,
      }) => {
        if (e === `retune`)
          return (0, y.jsx)(y.Fragment, {
            children: [i, a].map((e) =>
              (0, y.jsx)(
                d,
                {
                  from: { x: e, y: Math.min(o, r) - 15 },
                  to: { x: e, y: Math.max(o, r) + 15 },
                  color: j,
                  dashArray: `3 4`,
                  opacity: 0.8,
                  strokeWidth: 1.5,
                  variant: `guideDashed`,
                },
                e,
              ),
            ),
          });
        if (e === `duration`)
          return (0, y.jsx)(d, {
            from: { x: i, y: o - 16 },
            to: { x: t, y: r + 18 },
            color: j,
            dashArray: `3 4`,
            opacity: 0.8,
            strokeWidth: 1.5,
            variant: `guideDashed`,
          });
        let s = Math.max(o, r) + 19;
        return (0, y.jsx)(y.Fragment, {
          children: [
            { start: i, end: a },
            { start: t, end: n },
          ].map(({ start: e, end: t }, n) =>
            (0, y.jsxs)(
              `g`,
              {
                children: [
                  (0, y.jsx)(d, {
                    from: { x: e, y: s + n * 8 },
                    to: { x: t, y: s + n * 8 },
                    color: j,
                    strokeWidth: 1.5,
                    variant: `solidAccent`,
                  }),
                  [e, t].map((e) =>
                    (0, y.jsx)(
                      d,
                      {
                        from: { x: e, y: s - 3 + n * 8 },
                        to: { x: e, y: s + 3 + n * 8 },
                        color: j,
                        strokeWidth: 1.5,
                        variant: `solidAccent`,
                      },
                      e,
                    ),
                  ),
                ],
              },
              n,
            ),
          ),
        });
      }),
      (ae = ({ ariaLabel: e, state: t }) => {
        let n = (e) => 8 + e * 23,
          r = n(t.before.onsetBeats),
          i = n(t.before.offsetBeats),
          a = n(t.after.onsetBeats),
          o = n(t.after.offsetBeats),
          s = n(t.partner.onsetBeats),
          c = n(t.partner.offsetBeats),
          l = Math.max(a, s),
          u = Math.min(o, c),
          f = t.separatedGap;
        return (0, y.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-2`,
          children: (0, y.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 156 104`,
            role: `img`,
            "aria-label": e,
            preserveAspectRatio: `xMidYMid meet`,
            className: `block h-full w-full max-w-[260px]`,
            children: [
              [1, 2, 3, 4, 5, 6].map((e) =>
                (0, y.jsx)(
                  d,
                  {
                    from: { x: n(e), y: 8 },
                    to: { x: n(e), y: 88 },
                    color: N,
                    opacity: 0.24,
                    strokeWidth: 1,
                    variant: `solidAccent`,
                  },
                  e,
                ),
              ),
              (0, y.jsx)(`rect`, {
                x: r,
                y: 11,
                width: i - r,
                height: 18,
                rx: 5,
                fill: M,
                stroke: N,
                strokeDasharray: `5 4`,
                strokeWidth: 2.5,
              }),
              (0, y.jsx)(`rect`, {
                x: a,
                y: 39,
                width: o - a,
                height: 18,
                rx: 5,
                fill: O,
              }),
              (0, y.jsx)(`rect`, {
                x: s,
                y: 67,
                width: c - s,
                height: 18,
                rx: 5,
                fill: k,
              }),
              t.relationship === `overlap`
                ? (0, y.jsx)(`rect`, {
                    x: l,
                    y: 94,
                    width: u - l,
                    height: 8,
                    rx: 5,
                    fill: A,
                  })
                : t.relationship === `touching`
                  ? (0, y.jsx)(d, {
                      from: { x: l, y: 92 },
                      to: { x: l, y: 103 },
                      color: A,
                      strokeWidth: 3,
                      variant: `solidAccent`,
                    })
                  : f
                    ? (0, y.jsx)(d, {
                        from: { x: n(f.startBeats), y: 97 },
                        to: { x: n(f.endBeats), y: 97 },
                        color: A,
                        dashArray: `3 3`,
                        strokeWidth: 2.5,
                        variant: `guideDashed`,
                      })
                    : null,
            ],
          }),
        });
      }),
      (G = ({ values: e, setValues: t, presentationMode: r = `standard` }) => {
        "use forget";
        let i = n(),
          o = (0, v.useRef)(null),
          s = (0, v.useRef)(null),
          { isWideLayout: c, visualizationRef: l } = ee({
            disabled: r === `thumbnail`,
            minWidth: 640,
          }),
          u = te(e),
          p = r === `thumbnail`,
          m = F(u.before.pitchIndex),
          _ = F(u.after.pitchIndex),
          H = F(u.partner.pitchIndex),
          U = P(u.before.onsetBeats),
          G = P(u.before.offsetBeats),
          K = P(u.after.onsetBeats),
          q = P(u.after.offsetBeats),
          J = P(u.partner.onsetBeats),
          oe = P(u.partner.offsetBeats),
          Y = Math.max(K, J),
          se = Math.min(q, oe),
          X = (e, n, r) =>
            t(ne(e, n, r), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT),
          ce = (e, t, n) => (((e - t) / n) * b - S) / D,
          le = (e, t, n) => Math.round((((e - t) / n) * x - w) / T),
          Z = f({
            elementRef: o,
            disabled: p,
            shouldThrottle: () => !1,
            onDrag: ({ target: e, clientX: t, clientY: n, bounds: r }) => {
              let i = s.current?.baseline ?? h(u.safeValues, e);
              if (e === `retune`) {
                X(i, e, le(n, r.top, r.height));
                return;
              }
              let a = ce(t, r.left, r.width);
              if (e === `shift`) {
                X(i, e, re(a - (s.current?.beatOffset ?? 0)));
                return;
              }
              X(i, e, re(a - i.onsetBeats));
            },
          }),
          Q = (e) => (t) => {
            let n = o.current?.getBoundingClientRect(),
              r = n ? ce(t.clientX, n.left, n.width) : u.after.onsetBeats;
            ((s.current = {
              baseline: h(u.safeValues, e),
              beatOffset: e === `shift` ? r - u.after.onsetBeats : 0,
            }),
              Z.startDrag(e, t));
          },
          $ = (e) => (t) => {
            let n =
                t.key === `ArrowRight`
                  ? 0.25
                  : t.key === `ArrowLeft`
                    ? -0.25
                    : 0,
              r = t.key === `ArrowDown` ? 1 : t.key === `ArrowUp` ? -1 : 0,
              i = h(u.safeValues, e);
            e === `retune` && r !== 0
              ? (X(i, e, u.after.pitchIndex + r), t.preventDefault())
              : e === `shift` && n !== 0
                ? (X(i, e, u.after.onsetBeats + n), t.preventDefault())
                : e === `duration` &&
                  n !== 0 &&
                  (X(i, e, u.after.durationBeats + n), t.preventDefault());
          },
          ue = i.formatMessage({
            id: `learningBlock.pianoRollV4.before`,
            defaultMessage: `before`,
          }),
          de = i.formatMessage({
            id: `learningBlock.pianoRollV4.after`,
            defaultMessage: `after`,
          }),
          fe = i.formatMessage({
            id: `learningBlock.pianoRollV4.partner`,
            defaultMessage: `partner`,
          }),
          pe = B(i, u.relationship, u.overlapBeats),
          me = i.formatMessage(
            {
              id: `learningBlock.pianoRollV4.visualizationAria`,
              defaultMessage: `Piano roll comparison. The before reference is not sounding: {beforePitch}, onset beat {beforeOnset}, offset beat {beforeOffset}, duration {beforeDurationCount, plural, one {{beforeDuration} beat} other {{beforeDuration} beats}}. The current after-event is {afterPitch}, onset beat {afterOnset}, offset beat {afterOffset}, duration {afterDurationCount, plural, one {{afterDuration} beat} other {{afterDuration} beats}}. The fixed partner is {partnerPitch} from beat {partnerOnset} to {partnerOffset}. The last edit was {edit}; the current relationship is {relationship}.`,
            },
            {
              beforePitch: g[u.before.pitchIndex],
              beforeOnset: z(i, u.before.onsetBeats),
              beforeOffset: z(i, u.before.offsetBeats),
              beforeDuration: z(i, u.before.durationBeats),
              beforeDurationCount: u.before.durationBeats,
              afterPitch: g[u.after.pitchIndex],
              afterOnset: z(i, u.after.onsetBeats),
              afterOffset: z(i, u.after.offsetBeats),
              afterDuration: z(i, u.after.durationBeats),
              afterDurationCount: u.after.durationBeats,
              partnerPitch: g[u.partner.pitchIndex],
              partnerOnset: z(i, u.partner.onsetBeats),
              partnerOffset: z(i, u.partner.offsetBeats),
              edit: V(i, u.safeValues.lastEdit),
              relationship: pe,
            },
          );
        return p
          ? (0, y.jsx)(ae, { ariaLabel: me, state: u })
          : (0, y.jsxs)(`div`, {
              ref: l,
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-2 px-6 pb-3`,
              "data-learning-block-time-loop": ``,
              children: [
                (0, y.jsxs)(`div`, {
                  className: `flex w-full max-w-[680px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 text-xs sm:pe-16`,
                  children: [
                    (0, y.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: i.formatMessage({
                        id: `learningBlock.pianoRollV4.dragInstruction`,
                        defaultMessage: `Drag grip for pitch · bar for time · edge for duration`,
                      }),
                    }),
                    (0, y.jsxs)(`span`, {
                      className: `flex items-center gap-3 whitespace-nowrap`,
                      children: [
                        (0, y.jsxs)(`span`, {
                          className: `flex items-center gap-1`,
                          children: [
                            (0, y.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `inline-block h-2.5 w-5 rounded-sm border border-dashed`,
                              style: { borderColor: N },
                            }),
                            ue,
                          ],
                        }),
                        (0, y.jsxs)(`span`, {
                          className: `flex items-center gap-1 font-semibold`,
                          children: [
                            (0, y.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `inline-block h-2.5 w-5 rounded-sm`,
                              style: { backgroundColor: O },
                            }),
                            de,
                          ],
                        }),
                        (0, y.jsxs)(`span`, {
                          className: `flex items-center gap-1 font-semibold`,
                          children: [
                            (0, y.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `inline-block h-2.5 w-5 rounded-sm`,
                              style: { backgroundColor: k },
                            }),
                            fe,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, y.jsxs)(`div`, {
                  ref: o,
                  className: `relative w-full max-w-[680px] shrink-0`,
                  style: { aspectRatio: `720 / ` + (c ? x : 432) },
                  onPointerMove: Z.handlePointerMove,
                  onPointerUp: Z.handlePointerEnd,
                  onPointerCancel: Z.handlePointerEnd,
                  children: [
                    (0, y.jsxs)(`svg`, {
                      width: `100%`,
                      height: `100%`,
                      viewBox: `0 0 720 332`,
                      role: `img`,
                      "aria-label": me,
                      preserveAspectRatio: `none`,
                      className: `block h-full w-full`,
                      children: [
                        g.map((e, t) =>
                          (0, y.jsx)(
                            `rect`,
                            {
                              x: S,
                              y: F(t) - T / 2,
                              width: 592,
                              height: T,
                              fill: ie,
                              opacity: t % 2 == 0 ? 0.24 : 0.1,
                            },
                            e,
                          ),
                        ),
                        Array.from({ length: 12 }, (e, t) => t / 2).map((e) =>
                          (0, y.jsx)(
                            d,
                            {
                              className: `max-sm:hidden`,
                              from: { x: P(e), y: 64 },
                              to: { x: P(e), y: 280 },
                              color: N,
                              opacity: Number.isInteger(e) ? 0 : 0.13,
                              strokeWidth: 1,
                              variant: `solidAccent`,
                            },
                            e,
                          ),
                        ),
                        Array.from({ length: 7 }, (e, t) =>
                          (0, y.jsx)(
                            `g`,
                            {
                              children: (0, y.jsx)(d, {
                                from: { x: P(t), y: 64 },
                                to: { x: P(t), y: 280 },
                                color: N,
                                opacity: t === 0 || t === 6 ? 0.55 : 0.24,
                                strokeWidth: 1,
                                variant: `solidAccent`,
                              }),
                            },
                            t,
                          ),
                        ),
                        g.map((e, t) => {
                          let n = F(t);
                          return (0, y.jsx)(
                            `g`,
                            {
                              children: (0, y.jsx)(d, {
                                from: { x: S, y: n },
                                to: { x: C, y: n },
                                color: N,
                                opacity: 0.28,
                                strokeWidth: 1,
                                variant: `solidAccent`,
                              }),
                            },
                            e,
                          );
                        }),
                        (0, y.jsx)(d, {
                          from: { x: S, y: 280 },
                          to: { x: C, y: 280 },
                          color: N,
                          opacity: 0.28,
                          strokeWidth: 1,
                          variant: `solidAccent`,
                        }),
                        (0, y.jsx)(W, {
                          edit: u.safeValues.lastEdit,
                          afterOnsetX: K,
                          afterOffsetX: q,
                          afterY: _,
                          beforeOnsetX: U,
                          beforeOffsetX: G,
                          beforeY: m,
                        }),
                        (0, y.jsx)(`rect`, {
                          x: J,
                          y: H - E / 2,
                          width: oe - J,
                          height: E,
                          rx: 5,
                          fill: k,
                          opacity: 0.86,
                        }),
                        (0, y.jsx)(`rect`, {
                          x: K,
                          y: _ - E / 2,
                          width: q - K,
                          height: E,
                          rx: 5,
                          fill: O,
                        }),
                        (0, y.jsx)(`rect`, {
                          x: K,
                          y: _ - E / 2,
                          width: 28,
                          height: E,
                          rx: 5,
                          fill: j,
                          opacity: 0.82,
                        }),
                        (0, y.jsx)(`rect`, {
                          x: U,
                          y: m - E / 2,
                          width: G - U,
                          height: E,
                          rx: 5,
                          fill: `none`,
                          stroke: N,
                          strokeDasharray: `5 4`,
                          strokeWidth: 2,
                          opacity: 0.86,
                        }),
                        (0, y.jsxs)(y.Fragment, {
                          children: [
                            (0, y.jsx)(d, {
                              from: { x: K + 9, y: _ - 6 },
                              to: { x: K + 20, y: _ - 6 },
                              color: M,
                              strokeWidth: 1.5,
                              variant: `solidAccent`,
                            }),
                            (0, y.jsx)(d, {
                              from: { x: K + 9, y: _ },
                              to: { x: K + 20, y: _ },
                              color: M,
                              strokeWidth: 1.5,
                              variant: `solidAccent`,
                            }),
                            (0, y.jsx)(d, {
                              from: { x: K + 9, y: _ + 6 },
                              to: { x: K + 20, y: _ + 6 },
                              color: M,
                              strokeWidth: 1.5,
                              variant: `solidAccent`,
                            }),
                            (0, y.jsx)(`rect`, {
                              x: q - 7,
                              y: _ - E / 2 + 4,
                              width: 4,
                              height: 20,
                              rx: 2,
                              fill: M,
                            }),
                          ],
                        }),
                        u.relationship === `overlap`
                          ? (0, y.jsx)(`rect`, {
                              x: Y,
                              y: 294,
                              width: se - Y,
                              height: 8,
                              rx: 4,
                              fill: A,
                            })
                          : u.relationship === `touching`
                            ? (0, y.jsx)(d, {
                                from: { x: Y, y: 290 },
                                to: { x: Y, y: 305 },
                                color: A,
                                strokeWidth: 2.5,
                                variant: `solidAccent`,
                              })
                            : u.separatedGap
                              ? (0, y.jsx)(d, {
                                  from: {
                                    x: P(u.separatedGap.startBeats),
                                    y: 298,
                                  },
                                  to: { x: P(u.separatedGap.endBeats), y: 298 },
                                  color: A,
                                  dashArray: `4 2`,
                                  opacity: 0.9,
                                  strokeWidth: 2.5,
                                  variant: `guideDashed`,
                                })
                              : null,
                      ],
                    }),
                    (0, y.jsxs)(`div`, {
                      className: `absolute inset-0`,
                      children: [
                        Array.from({ length: 7 }, (e, t) =>
                          (0, y.jsx)(
                            R,
                            {
                              x: P(t) - 10,
                              y: 40,
                              width: 20,
                              height: 18,
                              children: z(i, t),
                            },
                            t,
                          ),
                        ),
                        (0, y.jsx)(R, {
                          x: 16,
                          y: 18,
                          width: 84,
                          height: 18,
                          align: `end`,
                          className: `text-xs font-semibold`,
                          children: i.formatMessage({
                            id: `learningBlock.pianoRollV4.beats`,
                            defaultMessage: `beats`,
                          }),
                        }),
                        g.map((e, t) =>
                          (0, y.jsx)(
                            R,
                            {
                              x: 8,
                              y: F(t) - 10,
                              width: 84,
                              height: 20,
                              align: `end`,
                              className: `text-xs font-semibold`,
                              children: e,
                            },
                            e,
                          ),
                        ),
                      ],
                    }),
                    (0, y.jsxs)(y.Fragment, {
                      children: [
                        (0, y.jsx)(`button`, {
                          type: `button`,
                          "aria-label": i.formatMessage({
                            id: `learningBlock.pianoRollV4.drag.retune`,
                            defaultMessage: `Retune current note`,
                          }),
                          className: `focus-visible:outline-token-text-primary absolute z-20 cursor-ns-resize touch-none rounded-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[-1px]`,
                          style: {
                            left: I(K + 14) + `%`,
                            top: L(_) + `%`,
                            width: `max(44px, ` + I(22) + `%)`,
                            height: `max(44px, ` + L(34) + `%)`,
                            transform: `translate(-50%, -50%)`,
                          },
                          onPointerDown: Q(`retune`),
                          onKeyDown: $(`retune`),
                        }),
                        (0, y.jsx)(`button`, {
                          type: `button`,
                          "aria-label": i.formatMessage({
                            id: `learningBlock.pianoRollV4.drag.shift`,
                            defaultMessage: `Shift current note in time`,
                          }),
                          className: `focus-visible:outline-token-text-primary absolute z-10 cursor-ew-resize touch-none rounded-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[-1px]`,
                          style: {
                            left: I((K + q) / 2) + `%`,
                            top: L(_) + `%`,
                            width:
                              `max(44px, ` + I(Math.max(q - K - 62, 24)) + `%)`,
                            height: `max(44px, ` + L(E) + `%)`,
                            transform: `translate(-50%, -50%)`,
                          },
                          onPointerDown: Q(`shift`),
                          onKeyDown: $(`shift`),
                        }),
                        (0, y.jsx)(`button`, {
                          type: `button`,
                          "aria-label": i.formatMessage({
                            id: `learningBlock.pianoRollV4.drag.duration`,
                            defaultMessage: `Change current note duration`,
                          }),
                          className: `focus-visible:outline-token-text-primary absolute z-20 cursor-ew-resize touch-none rounded-sm focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-[-1px]`,
                          style: {
                            left: I(q - 5) + `%`,
                            top: L(_) + `%`,
                            width: `max(44px, ` + I(24) + `%)`,
                            height: `max(44px, ` + L(34) + `%)`,
                            transform: `translate(-50%, -50%)`,
                          },
                          onPointerDown: Q(`duration`),
                          onKeyDown: $(`duration`),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
K();
export { U as PianoRollCaption, G as PianoRollVisualization };
//# sourceMappingURL=visualization-fc3fc379860e.js.map
