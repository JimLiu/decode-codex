import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as ee,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as te, t as ne } from "./input-selector-group-55b516b8b3e2.js";
import { i as re, r as d } from "./learning-block-stroke-9948196f3e51.js";
import { n as f, t as p } from "./learning-block-path-6cee608f096f.js";
var m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    ((m = { min: 0, max: 4, step: 1 }),
      (h = {
        atrialSystole: 0.18,
        mitralCloses: 0.3,
        aorticOpens: 0.38,
        aorticCloses: 0.72,
        mitralOpens: 0.82,
      }),
      (g = {
        aorta: [
          [0, 90],
          [h.mitralCloses, 80],
          [h.aorticOpens, 80],
          [0.5, 118],
          [0.64, 108],
          [h.aorticCloses, 96],
          [0.735, 88],
          [0.755, 94],
          [h.mitralOpens, 91],
          [1, 90],
        ],
        ventricle: [
          [0, 5],
          [h.atrialSystole, 6],
          [0.25, 9],
          [h.mitralCloses, 12],
          [h.aorticOpens, 80],
          [0.5, 122],
          [0.64, 110],
          [h.aorticCloses, 96],
          [0.735, 78],
          [0.76, 48],
          [h.mitralOpens, 12],
          [0.9, 6],
          [1, 5],
        ],
        atrium: [
          [0, 9],
          [h.atrialSystole, 9],
          [0.25, 15],
          [h.mitralCloses, 12],
          [0.36, 7],
          [0.56, 9],
          [h.aorticCloses, 15],
          [h.mitralOpens, 12],
          [0.9, 8],
          [1, 9],
        ],
      }),
      (_ = [
        [0, 86],
        [h.atrialSystole, 108],
        [h.mitralCloses, 130],
        [h.aorticOpens, 130],
        [h.aorticCloses, 58],
        [h.mitralOpens, 58],
        [1, 86],
      ]),
      (v = (e, t) => {
        let n = e[0],
          r = e.at(-1);
        if (!n || !r) return 0;
        if (t <= n[0]) return n[1];
        if (t >= r[0]) return r[1];
        for (let n = 1; n < e.length; n += 1) {
          let r = e[n - 1],
            i = e[n];
          if (!r || !i || t > i[0]) continue;
          let a = (t - r[0]) / (i[0] - r[0]),
            o = a * a * (3 - 2 * a);
          return r[1] + (i[1] - r[1]) * o;
        }
        return r[1];
      }),
      (y = (e, t = 200) =>
        Array.from({ length: t + 1 }, (n, r) => {
          let i = r / t;
          return { time: i, value: v(e, i) };
        })),
      (b = [
        {
          key: `filling`,
          intervals: [
            [0, h.atrialSystole],
            [h.mitralOpens, 1],
          ],
          sample: 0.91,
          mitralOpen: !0,
          aorticOpen: !1,
          volume: `rising`,
          pressureRelation: `la-lv-ao`,
        },
        {
          key: `atrial`,
          intervals: [[h.atrialSystole, h.mitralCloses]],
          sample: 0.24,
          mitralOpen: !0,
          aorticOpen: !1,
          volume: `rising`,
          pressureRelation: `la-lv-ao`,
        },
        {
          key: `contraction`,
          intervals: [[h.mitralCloses, h.aorticOpens]],
          sample: 0.34,
          mitralOpen: !1,
          aorticOpen: !1,
          volume: `constant`,
          pressureRelation: `lv-la-ao`,
        },
        {
          key: `ejection`,
          intervals: [[h.aorticOpens, h.aorticCloses]],
          sample: 0.52,
          mitralOpen: !1,
          aorticOpen: !0,
          volume: `falling`,
          pressureRelation: `lv-ao-la`,
        },
        {
          key: `relaxation`,
          intervals: [[h.aorticCloses, h.mitralOpens]],
          sample: 0.78,
          mitralOpen: !1,
          aorticOpen: !1,
          volume: `constant`,
          pressureRelation: `ao-lv-la`,
        },
      ]),
      (x = (e) => ({
        phaseIndex: Number.isFinite(e.phaseIndex)
          ? Math.min(m.max, Math.max(m.min, Math.round(e.phaseIndex)))
          : m.min,
      })),
      (S = (e) => b[x(e).phaseIndex] ?? b[0]));
  }))();
}
var w,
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
    (s(),
      r(),
      c(),
      te(),
      f(),
      re(),
      C(),
      (w = a()),
      (T = `var(--learning-block-color-secondary)`),
      (E = `var(--learning-block-color-primary)`),
      (D = `color-mix(in srgb, var(--learning-block-color-third) 68%, var(--text-secondary))`),
      (O = `var(--learning-block-accent)`),
      (k = `color-mix(in srgb, var(--learning-block-color-fourth) 38%, var(--text-secondary))`),
      (A = `var(--border-light)`),
      (j = 8),
      (M = 704),
      (N = (e, t, n, r) =>
        y(e).map(({ time: e, value: i }) => ({ x: n + t * e, y: r(i) }))),
      (P = (e) => 138 - (e / 140) * 108),
      (F = (e) => 205 - ((e - 40) / 100) * 55),
      (I = {
        aorta: N(g.aorta, M, j, P),
        ventricle: N(g.ventricle, M, j, P),
        atrium: N(g.atrium, M, j, P),
      }),
      (L = N(_, M, j, F)),
      (R = (e) => 52 - (e / 140) * 42),
      (z = (e) => 86 - ((e - 40) / 100) * 21),
      (B = {
        aorta: N(g.aorta, 116, 2, R),
        ventricle: N(g.ventricle, 116, 2, R),
        atrium: N(g.atrium, 116, 2, R),
      }),
      (V = N(_, 116, 2, z)),
      (H = (e, n) => {
        let r = {
          filling: t({
            id: `learningBlock.cardiacCycle.phase.filling`,
            defaultMessage: `Ventricular filling`,
          }),
          atrial: t({
            id: `learningBlock.cardiacCycle.phase.atrial`,
            defaultMessage: `Atrial systole`,
          }),
          contraction: t({
            id: `learningBlock.cardiacCycle.phase.contraction`,
            defaultMessage: `Isovolumetric contraction`,
          }),
          ejection: t({
            id: `learningBlock.cardiacCycle.phase.ejection`,
            defaultMessage: `Ventricular ejection`,
          }),
          relaxation: t({
            id: `learningBlock.cardiacCycle.phase.relaxation`,
            defaultMessage: `Isovolumetric relaxation`,
          }),
        };
        return e.formatMessage(r[n.key]);
      }),
      (U = (e, n) => {
        let r = {
          "la-lv-ao": t({
            id: `learningBlock.cardiacCycle.relation.laLvAo`,
            defaultMessage: `Aorta > atrium > ventricle`,
          }),
          "lv-la-ao": t({
            id: `learningBlock.cardiacCycle.relation.lvLaAo`,
            defaultMessage: `Aorta > ventricle > atrium`,
          }),
          "lv-ao-la": t({
            id: `learningBlock.cardiacCycle.relation.lvAoLa`,
            defaultMessage: `Ventricle > aorta > atrium`,
          }),
          "ao-lv-la": t({
            id: `learningBlock.cardiacCycle.relation.aoLvLa`,
            defaultMessage: `Aorta > ventricle > atrium`,
          }),
        };
        return e.formatMessage(r[n.pressureRelation]);
      }),
      (W = (e, n) => {
        let r = {
          rising: t({
            id: `learningBlock.cardiacCycle.volume.rising`,
            defaultMessage: `Ventricular volume rises`,
          }),
          falling: t({
            id: `learningBlock.cardiacCycle.volume.falling`,
            defaultMessage: `Ventricular volume falls`,
          }),
          constant: t({
            id: `learningBlock.cardiacCycle.volume.constant`,
            defaultMessage: `Ventricular volume stays constant`,
          }),
        };
        return e.formatMessage(r[n.volume]);
      }),
      (G = (e, n) =>
        e.formatMessage(
          t(
            n
              ? {
                  id: `learningBlock.cardiacCycle.valve.open`,
                  defaultMessage: `open`,
                }
              : {
                  id: `learningBlock.cardiacCycle.valve.closed`,
                  defaultMessage: `closed`,
                },
          ),
        )),
      (K = (e, n) => {
        let r = {
          filling: t({
            id: `learningBlock.cardiacCycle.caption.filling`,
            defaultMessage: `Atrial pressure is above ventricular pressure: the mitral valve is open, the aortic valve is closed, and volume rises.`,
          }),
          atrial: t({
            id: `learningBlock.cardiacCycle.caption.atrial`,
            defaultMessage: `After the P wave, atrial contraction completes filling through the open mitral valve, bringing ventricular volume to EDV.`,
          }),
          contraction: t({
            id: `learningBlock.cardiacCycle.caption.contraction`,
            defaultMessage: `After QRS, mitral closure produces S1; both valves are closed, so pressure rises below aortic pressure at constant EDV.`,
          }),
          ejection: t({
            id: `learningBlock.cardiacCycle.caption.ejection`,
            defaultMessage: `Ventricular pressure exceeds aortic pressure: the aortic valve opens, volume falls toward ESV, and the T wave precedes relaxation.`,
          }),
          relaxation: t({
            id: `learningBlock.cardiacCycle.caption.relaxation`,
            defaultMessage: `Aortic closure produces S2 and the notch; both valves stay closed as pressure falls, until mitral opening restarts filling.`,
          }),
        };
        return e.formatMessage(r[n.key]);
      }),
      (q = ({ color: e, children: t }) =>
        (0, w.jsxs)(`span`, {
          className: `text-token-text-secondary inline-flex items-center gap-1 text-xs whitespace-nowrap`,
          children: [
            (0, w.jsx)(`span`, {
              className: `inline-block h-0.5 w-3 rounded-full`,
              style: { background: e },
            }),
            t,
          ],
        })),
      (J = (e, t) =>
        (0, w.jsxs)(`div`, {
          className: `text-token-text-secondary flex min-h-0 flex-col justify-center text-xs font-semibold`,
          children: [
            (0, w.jsx)(`span`, { children: e }),
            t
              ? (0, w.jsx)(`span`, {
                  className: `text-token-text-tertiary font-normal`,
                  children: t,
                })
              : null,
          ],
        })),
      (Y = ({ phase: e }) =>
        (0, w.jsxs)(`svg`, {
          viewBox: `0 0 120 90`,
          className: `block h-20 w-full`,
          preserveAspectRatio: `none`,
          "aria-hidden": `true`,
          children: [
            e.intervals.map(([e, t]) =>
              (0, w.jsx)(
                `rect`,
                {
                  x: 2 + 116 * e,
                  y: 3,
                  width: 116 * (t - e),
                  height: 84,
                  fill: `var(--learning-block-accent-surface)`,
                },
                `${e}-${t}`,
              ),
            ),
            (0, w.jsx)(d, {
              from: { x: 2, y: 59 },
              to: { x: 118, y: 59 },
              variant: `solidNeutral`,
              color: A,
              strokeWidth: 1,
            }),
            [h.mitralCloses, h.aorticCloses].map((e) =>
              (0, w.jsx)(
                d,
                {
                  from: { x: 2 + 116 * e, y: 4 },
                  to: { x: 2 + 116 * e, y: 86 },
                  variant: `guideDashed`,
                  color: `var(--text-tertiary)`,
                  strokeWidth: 1,
                  opacity: 0.72,
                },
                e,
              ),
            ),
            (0, w.jsx)(p, { points: B.aorta, color: T, strokeWidth: 1.8 }),
            (0, w.jsx)(p, { points: B.ventricle, color: E, strokeWidth: 2.2 }),
            (0, w.jsx)(p, {
              points: B.atrium,
              color: D,
              strokeWidth: 1.7,
              dashArray: `2 2`,
            }),
            (0, w.jsx)(p, { points: V, color: E, strokeWidth: 2 }),
            (0, w.jsx)(`circle`, {
              cx: 2 + 116 * h.mitralCloses,
              cy: 59,
              r: 2.3,
              fill: k,
            }),
            (0, w.jsx)(`circle`, {
              cx: 2 + 116 * h.aorticCloses,
              cy: 59,
              r: 2.3,
              fill: k,
            }),
          ],
        })),
      (X = ({ values: e, presentationMode: t }) => {
        let r = i(),
          a = S(e),
          o = t === `thumbnail`,
          s = H(r, a),
          c = [
            {
              at: h.mitralCloses,
              align: `right`,
              label: r.formatMessage({
                id: `learningBlock.cardiacCycle.event.mitralCloses`,
                defaultMessage: `M closes`,
              }),
            },
            {
              at: h.aorticOpens,
              align: `right`,
              label: r.formatMessage({
                id: `learningBlock.cardiacCycle.event.aorticOpens`,
                defaultMessage: `Ao opens`,
              }),
            },
            {
              at: h.aorticCloses,
              align: `right`,
              label: r.formatMessage({
                id: `learningBlock.cardiacCycle.event.aorticCloses`,
                defaultMessage: `Ao closes`,
              }),
            },
            {
              at: h.mitralOpens,
              align: `right`,
              label: r.formatMessage({
                id: `learningBlock.cardiacCycle.event.mitralOpens`,
                defaultMessage: `M opens`,
              }),
            },
          ];
        return (0, w.jsx)(`div`, {
          role: `img`,
          "aria-label": r.formatMessage(
            {
              id: `learningBlock.cardiacCycle.visualization.aria`,
              defaultMessage: `Wiggers diagram, {phase}. {relation}. Mitral valve {mitral}; aortic valve {aortic}. {volume}. The aligned traces show aortic, ventricular, and atrial pressures, ventricular volume, ECG, and the first and second heart sounds.`,
            },
            {
              phase: s,
              relation: U(r, a),
              mitral: G(r, a.mitralOpen),
              aortic: G(r, a.aorticOpen),
              volume: W(r, a),
            },
          ),
          "data-learning-block-wide-width": `44rem`,
          className: o
            ? `text-token-text-primary w-full px-1 py-1`
            : `text-token-text-primary mx-auto flex w-full flex-col gap-1 px-6 pb-6`,
          children: o
            ? (0, w.jsx)(Y, { phase: a })
            : (0, w.jsxs)(w.Fragment, {
                children: [
                  (0, w.jsxs)(`div`, {
                    className: `flex flex-wrap items-center justify-between gap-x-3 gap-y-1`,
                    children: [
                      (0, w.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, w.jsx)(n, {
                          id: `learningBlock.cardiacCycle.title`,
                          defaultMessage: `Wiggers diagram · one heartbeat`,
                        }),
                      }),
                      (0, w.jsxs)(`div`, {
                        className: `flex flex-wrap gap-x-3 gap-y-0.5`,
                        children: [
                          (0, w.jsx)(q, {
                            color: T,
                            children: (0, w.jsx)(n, {
                              id: `learningBlock.cardiacCycle.legend.aorta`,
                              defaultMessage: `Aorta`,
                            }),
                          }),
                          (0, w.jsx)(q, {
                            color: E,
                            children: (0, w.jsx)(n, {
                              id: `learningBlock.cardiacCycle.legend.ventricle`,
                              defaultMessage: `LV`,
                            }),
                          }),
                          (0, w.jsx)(q, {
                            color: D,
                            children: (0, w.jsx)(n, {
                              id: `learningBlock.cardiacCycle.legend.atrium`,
                              defaultMessage: `LA`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, w.jsxs)(`div`, {
                    className: `grid gap-x-1`,
                    style: { gridTemplateColumns: `3.8rem minmax(0, 1fr)` },
                    children: [
                      (0, w.jsxs)(`div`, {
                        className: `grid pr-1`,
                        style: { gridTemplateRows: `44% 23% 17% 16%` },
                        children: [
                          J(
                            r.formatMessage({
                              id: `learningBlock.cardiacCycle.lane.pressure`,
                              defaultMessage: `Pressure`,
                            }),
                            `mmHg`,
                          ),
                          J(
                            r.formatMessage({
                              id: `learningBlock.cardiacCycle.lane.volume`,
                              defaultMessage: `Volume`,
                            }),
                            `mL`,
                          ),
                          J(`ECG`),
                          J(
                            r.formatMessage({
                              id: `learningBlock.cardiacCycle.lane.sounds`,
                              defaultMessage: `Sounds`,
                            }),
                          ),
                        ],
                      }),
                      (0, w.jsxs)(`div`, {
                        className: `relative min-w-0 pt-7`,
                        children: [
                          (0, w.jsx)(`div`, {
                            className: `text-token-text-tertiary pointer-events-none absolute inset-x-0 top-0 z-10 h-6 text-xs`,
                            children: c.map(
                              ({ align: e, at: t, label: n }, r) =>
                                (0, w.jsx)(
                                  `span`,
                                  {
                                    className: `absolute whitespace-nowrap`,
                                    style: {
                                      left: `${t * 100}%`,
                                      top: r % 2 == 0 ? 0 : 12,
                                      transform:
                                        e === `right`
                                          ? `translateX(-100%)`
                                          : void 0,
                                    },
                                    children: n,
                                  },
                                  n,
                                ),
                            ),
                          }),
                          (0, w.jsxs)(`svg`, {
                            viewBox: `0 0 720 294`,
                            className: `block w-full`,
                            style: { height: `12rem` },
                            preserveAspectRatio: `none`,
                            "aria-hidden": `true`,
                            children: [
                              a.intervals.map(([e, t]) =>
                                (0, w.jsx)(
                                  `rect`,
                                  {
                                    x: j + M * e,
                                    y: 12,
                                    width: M * (t - e),
                                    height: 278,
                                    fill: `var(--learning-block-accent-surface)`,
                                    opacity: 0.82,
                                  },
                                  `${e}-${t}`,
                                ),
                              ),
                              [12, 144, 210, 258, 290].map((e) =>
                                (0, w.jsx)(
                                  d,
                                  {
                                    from: { x: j, y: e },
                                    to: { x: 712, y: e },
                                    variant: `solidNeutral`,
                                    color: A,
                                    strokeWidth: 1,
                                  },
                                  e,
                                ),
                              ),
                              c.map(({ at: e, label: t }) =>
                                (0, w.jsx)(
                                  d,
                                  {
                                    from: { x: j + M * e, y: 12 },
                                    to: { x: j + M * e, y: 290 },
                                    variant: `guideDashed`,
                                    color: `var(--text-tertiary)`,
                                    strokeWidth: 1,
                                    opacity: 0.68,
                                  },
                                  t,
                                ),
                              ),
                              (0, w.jsx)(p, {
                                points: I.aorta,
                                color: T,
                                strokeWidth: 2.5,
                              }),
                              (0, w.jsx)(p, {
                                points: I.ventricle,
                                color: E,
                                strokeWidth: 2.7,
                              }),
                              (0, w.jsx)(p, {
                                points: I.atrium,
                                color: D,
                                strokeWidth: 2.2,
                                dashArray: `5 3`,
                              }),
                              (0, w.jsx)(p, {
                                points: L,
                                color: E,
                                strokeWidth: 2.7,
                              }),
                              (0, w.jsx)(p, {
                                path: `M 8 242 L 76 242 C 87 242, 94 236, 104 234 C 113 232, 120 240, 129 242 L 186 242 L 194 231 L 201 251 L 208 224 L 214 246 L 220 242 L 393 242 C 408 242, 420 233, 438 232 C 458 230, 466 240, 481 242 L 712 242`,
                                color: O,
                                strokeWidth: 2.4,
                              }),
                              (0, w.jsx)(p, {
                                path: `M 8 277 L 219 277 L 224 267 L 229 287 L 234 272 L 239 280 L 247 277 L 515 277 L 520 267 L 525 287 L 530 272 L 535 280 L 543 277 L 712 277`,
                                color: k,
                                strokeWidth: 2.4,
                              }),
                            ],
                          }),
                          (0, w.jsx)(`span`, {
                            className: `text-token-text-secondary pointer-events-none absolute text-xs font-semibold`,
                            style: { left: `30.5%`, top: `59%` },
                            children: `EDV`,
                          }),
                          (0, w.jsx)(`span`, {
                            className: `text-token-text-secondary pointer-events-none absolute text-xs font-semibold`,
                            style: { left: `74%`, top: `70%` },
                            children: `ESV`,
                          }),
                          (0, w.jsx)(`span`, {
                            className: `pointer-events-none absolute text-xs font-semibold`,
                            style: { color: O, left: `12%`, top: `83%` },
                            children: `P`,
                          }),
                          (0, w.jsx)(`span`, {
                            className: `pointer-events-none absolute text-xs font-semibold`,
                            style: { color: O, left: `31.5%`, top: `78%` },
                            children: `QRS`,
                          }),
                          (0, w.jsx)(`span`, {
                            className: `pointer-events-none absolute text-xs font-semibold`,
                            style: { color: O, left: `61%`, top: `82%` },
                            children: `T`,
                          }),
                          (0, w.jsx)(`span`, {
                            className: `pointer-events-none absolute text-xs font-semibold`,
                            style: { color: k, left: `35%`, bottom: `0.15rem` },
                            children: `S1`,
                          }),
                          (0, w.jsx)(`span`, {
                            className: `pointer-events-none absolute text-xs font-semibold`,
                            style: { color: k, left: `76%`, bottom: `0.15rem` },
                            children: `S2`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, w.jsxs)(`div`, {
                    className: `text-token-text-tertiary grid text-center text-xs font-semibold`,
                    style: {
                      gridTemplateColumns: `30fr 42fr 28fr`,
                      marginLeft: `4.05rem`,
                    },
                    children: [
                      (0, w.jsx)(`span`, {
                        children: (0, w.jsx)(n, {
                          id: `learningBlock.cardiacCycle.interval.diastoleOne`,
                          defaultMessage: `Diastole`,
                        }),
                      }),
                      (0, w.jsx)(`span`, {
                        className: `text-token-text-secondary`,
                        children: (0, w.jsx)(n, {
                          id: `learningBlock.cardiacCycle.interval.systole`,
                          defaultMessage: `Systole`,
                        }),
                      }),
                      (0, w.jsx)(`span`, {
                        children: (0, w.jsx)(n, {
                          id: `learningBlock.cardiacCycle.interval.diastoleTwo`,
                          defaultMessage: `Diastole`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
        });
      }),
      (Z = ({ values: e }) => {
        let t = i(),
          n = S(e);
        return (0, w.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(l, { variant: `title`, children: H(t, n) }),
            (0, w.jsx)(l, { children: K(t, n) }),
          ],
        });
      }),
      (Q = ({ values: e, setValues: t }) => {
        let r = i(),
          a = x(e),
          s = S(a);
        return (0, w.jsx)(ee, {
          screenReaderContent: (0, w.jsx)(n, {
            id: `learningBlock.cardiacCycle.controls.description`,
            defaultMessage: `Step through one normal left-heart cycle. The highlighted interval, pressures, valve states, ventricular volume, ECG, and heart sounds update together.`,
          }),
          children: (0, w.jsx)(ne, {
            inputs: [
              {
                min: m.min,
                max: m.max,
                step: m.step,
                value: a.phaseIndex,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cardiacCycle.controls.phase`,
                  defaultMessage: `Cardiac-cycle phase`,
                }),
                ariaValueText: H(r, s),
                onChange: (e) =>
                  t(
                    x({ phaseIndex: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
$();
export { Z as Caption, Q as Controls, X as Visualization };
//# sourceMappingURL=visualization-38940895f3cd.js.map
