import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = (e, t, n) =>
      Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : n),
      (y = (e) => ({
        dynamic: v(e.dynamic, 3, 2),
        articulation: v(e.articulation, 2, 0),
      })),
      (b = (e, t) => (e === 1 ? Math.round(t * 0.38) : t)));
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (n(),
      a(),
      l(),
      f(),
      g(),
      m(),
      x(),
      (S = i()),
      (C = [
        {
          value: 0,
          message: t({
            id: `learningBlock.dynamicsAndArticulation.pianoOption`,
            defaultMessage: `piano`,
          }),
        },
        {
          value: 1,
          message: t({
            id: `learningBlock.dynamicsAndArticulation.forteOption`,
            defaultMessage: `forte`,
          }),
        },
        {
          value: 2,
          message: t({
            id: `learningBlock.dynamicsAndArticulation.crescendoOption`,
            defaultMessage: `crescendo`,
          }),
        },
        {
          value: 3,
          message: t({
            id: `learningBlock.dynamicsAndArticulation.diminuendoOption`,
            defaultMessage: `diminuendo`,
          }),
        },
      ]),
      (w = [
        {
          value: 0,
          message: t({
            id: `learningBlock.dynamicsAndArticulation.legatoOption`,
            defaultMessage: `legato`,
          }),
        },
        {
          value: 1,
          message: t({
            id: `learningBlock.dynamicsAndArticulation.staccatoOption`,
            defaultMessage: `staccato`,
          }),
        },
        {
          value: 2,
          message: t({
            id: `learningBlock.dynamicsAndArticulation.tenutoOption`,
            defaultMessage: `tenuto`,
          }),
        },
      ]),
      (T = [4, 3, 2, 1, 2, 3, 4, 3]),
      (E = [`pp`, `p`, `mp`, `mf`, `f`, `ff`]),
      (D = 42),
      (O = 40),
      (k = (e) => ({
        dynamics: C.map(({ message: t }) => e.formatMessage(t)),
        articulations: w.map(({ message: t }) => e.formatMessage(t)),
      })),
      (A = ({ dynamic: e, thumbnail: t = !1 }) => {
        if (e < 2) return null;
        let n = t ? 12 : 54,
          r = t ? 88 : 306,
          i = t ? 12 : 14,
          a = t ? 5 : 9,
          o = e === 2;
        return (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(h, {
              from: { x: n, y: o ? i : i - a },
              to: { x: r, y: o ? i - a : i },
              strokeWidth: t ? 2 : 2.5,
            }),
            (0, S.jsx)(h, {
              from: { x: n, y: o ? i : i + a },
              to: { x: r, y: o ? i + a : i },
              strokeWidth: t ? 2 : 2.5,
            }),
          ],
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        let n = r(),
          { dynamic: i, articulation: a } = y(e),
          { dynamics: o, articulations: s } = k(n),
          c = t === `thumbnail`,
          l = i === 0 ? 1 : i === 1 ? 4 : -1,
          u = n.formatMessage(
            {
              id: `learningBlock.dynamicsAndArticulation.visualAria`,
              defaultMessage: `The same eight written notes use {dynamic} dynamics and {articulation} articulation. Pitch, rhythm, and beat spacing stay the same.`,
            },
            { dynamic: o[i], articulation: s[a] },
          );
        return c
          ? (0, S.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary flex h-full w-full items-center justify-center`,
              children: (0, S.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 100 84`,
                className: `h-full w-full`,
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, S.jsx)(A, { dynamic: i, thumbnail: !0 }),
                  [30, 37, 44, 51, 58].map((e) =>
                    (0, S.jsx)(
                      `path`,
                      {
                        d: `M 8 ${e} L 92 ${e}`,
                        fill: `none`,
                        stroke: `var(--text-tertiary)`,
                        strokeWidth: `0.8`,
                      },
                      e,
                    ),
                  ),
                  a === 0
                    ? (0, S.jsx)(_, {
                        path: `M 13 27 C 30 20, 70 20, 87 27`,
                        strokeWidth: 1.8,
                      })
                    : null,
                  T.map((e, t) => {
                    let n = 14 + t * 10.3,
                      r = 30 + e * 3.5;
                    return (0, S.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, S.jsx)(`ellipse`, {
                            cx: n,
                            cy: r,
                            rx: `3.1`,
                            ry: `2.4`,
                            fill: `var(--learning-block-color-primary)`,
                          }),
                          (0, S.jsx)(`path`, {
                            d: `M ${n + 2.5} ${r} L ${n + 2.5} ${r - 10}`,
                            fill: `none`,
                            stroke: `var(--learning-block-color-primary)`,
                            strokeWidth: `1`,
                          }),
                          a === 1
                            ? (0, S.jsx)(`circle`, {
                                cx: n,
                                cy: `66`,
                                r: `1.6`,
                                fill: `var(--learning-block-accent)`,
                              })
                            : null,
                          a === 2
                            ? (0, S.jsx)(h, {
                                from: { x: n - 2.8, y: 66 },
                                to: { x: n + 2.8, y: 66 },
                                strokeWidth: 1.6,
                              })
                            : null,
                        ],
                      },
                      `${n}-${e}`,
                    );
                  }),
                ],
              }),
            })
          : (0, S.jsxs)(`div`, {
              role: `img`,
              "aria-label": u,
              "data-learning-block-wide-width": `full`,
              "data-dynamics-and-articulation-visualization": !0,
              className: `text-token-text-primary mx-auto flex w-full max-w-[720px] flex-col px-6 pb-4`,
              children: [
                (0, S.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-3`,
                  children: [
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: n.formatMessage({
                        id: `learningBlock.dynamicsAndArticulation.dynamicsRow`,
                        defaultMessage: `DYNAMICS`,
                      }),
                    }),
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-tertiary text-xs`,
                      children: n.formatMessage({
                        id: `learningBlock.dynamicsAndArticulation.softToLoud`,
                        defaultMessage: `soft → loud`,
                      }),
                    }),
                  ],
                }),
                (0, S.jsxs)(`div`, {
                  className: `relative mt-1 flex h-10 items-center justify-between px-1`,
                  children: [
                    (0, S.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: `bg-token-border-light absolute right-2 left-2 h-px`,
                    }),
                    E.map((e, t) =>
                      (0, S.jsx)(
                        `span`,
                        {
                          className: `relative flex h-8 min-w-8 items-center justify-center rounded-full text-lg italic ${l === t ? `font-semibold` : `font-medium`}`,
                          style: {
                            color:
                              l === t
                                ? `var(--learning-block-accent)`
                                : `var(--text-secondary)`,
                            backgroundColor:
                              l === t
                                ? `var(--learning-block-accent-surface)`
                                : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          },
                          children: e,
                        },
                        e,
                      ),
                    ),
                  ],
                }),
                (0, S.jsx)(`div`, {
                  className: `flex h-8 items-center justify-center`,
                  children:
                    i < 2
                      ? (0, S.jsx)(`span`, {
                          className: `text-lg font-semibold italic`,
                          style: { color: `var(--learning-block-accent)` },
                          children: i === 0 ? `p` : `f`,
                        })
                      : (0, S.jsx)(`svg`, {
                          "aria-hidden": `true`,
                          viewBox: `0 0 360 28`,
                          className: `h-7 w-full`,
                          preserveAspectRatio: `none`,
                          children: (0, S.jsx)(A, { dynamic: i }),
                        }),
                }),
                (0, S.jsxs)(`div`, {
                  className: `mt-1 flex items-center justify-between gap-3`,
                  children: [
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: n.formatMessage({
                        id: `learningBlock.dynamicsAndArticulation.articulationRow`,
                        defaultMessage: `ARTICULATION`,
                      }),
                    }),
                    (0, S.jsx)(`span`, {
                      className: `text-token-text-tertiary text-xs`,
                      children: n.formatMessage({
                        id: `learningBlock.dynamicsAndArticulation.sameNotes`,
                        defaultMessage: `same notes`,
                      }),
                    }),
                  ],
                }),
                (0, S.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  "data-dynamics-and-articulation-staff": !0,
                  viewBox: `0 0 360 128`,
                  className: `mt-1 h-[112px] w-full`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    [42, 54, 66, 78, 90].map((e) =>
                      (0, S.jsx)(
                        `path`,
                        {
                          d: `M 18 ${e} L 342 ${e}`,
                          fill: `none`,
                          stroke: `var(--text-tertiary)`,
                          strokeWidth: `1.2`,
                          opacity: `0.7`,
                        },
                        e,
                      ),
                    ),
                    (0, S.jsx)(`path`, {
                      d: `M 18 41 L 18 91 M 182 41 L 182 91 M 342 41 L 342 91`,
                      fill: `none`,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: `1.5`,
                    }),
                    a === 0
                      ? (0, S.jsx)(_, {
                          path: `M 36 33 C 114 5, 250 5, 328 33`,
                          strokeWidth: 2.8,
                        })
                      : null,
                    T.map((e, t) => {
                      let n = D + t * O,
                        r = 42 + e * 6;
                      return (0, S.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, S.jsx)(`ellipse`, {
                              cx: n,
                              cy: r,
                              rx: `8.5`,
                              ry: `6.5`,
                              transform: `rotate(-16 ${n} ${r})`,
                              fill: `var(--learning-block-color-primary)`,
                            }),
                            (0, S.jsx)(`path`, {
                              d: `M ${n + 7.5} ${r - 1} L ${n + 7.5} ${r - 31}`,
                              fill: `none`,
                              stroke: `var(--learning-block-color-primary)`,
                              strokeWidth: `2`,
                              strokeLinecap: `round`,
                            }),
                            a === 1
                              ? (0, S.jsx)(`circle`, {
                                  cx: n,
                                  cy: `106`,
                                  r: `3.4`,
                                  fill: `var(--learning-block-accent)`,
                                })
                              : null,
                            a === 2
                              ? (0, S.jsx)(h, {
                                  from: { x: n - 7.5, y: 106 },
                                  to: { x: n + 7.5, y: 106 },
                                  strokeWidth: 2.8,
                                })
                              : null,
                          ],
                        },
                        `${n}-${e}`,
                      );
                    }),
                    (0, S.jsx)(h, {
                      from: { x: 22, y: 119 },
                      to: { x: 342, y: 119 },
                      variant: `solidNeutral`,
                      color: `var(--border-light)`,
                      strokeWidth: 1,
                    }),
                    T.map((e, t) => {
                      let n = D + t * O,
                        r = n - O / 2;
                      return (0, S.jsx)(
                        h,
                        {
                          from: { x: r, y: 119 },
                          to: { x: r + b(a, O), y: 119 },
                          color: `var(--learning-block-color-companion)`,
                          strokeWidth: 3,
                        },
                        `duration-${n}`,
                      );
                    }),
                  ],
                }),
              ],
            });
      }),
      (M = ({ values: e, setValues: t }) => {
        let n = r(),
          i = y(e),
          { dynamics: a, articulations: o } = k(n),
          c = n.formatMessage({
            id: `learningBlock.dynamicsAndArticulation.dynamicControl`,
            defaultMessage: `Dynamics`,
          }),
          l = n.formatMessage({
            id: `learningBlock.dynamicsAndArticulation.articulationControl`,
            defaultMessage: `Articulation`,
          }),
          f = n.formatMessage({
            id: `learningBlock.dynamicsAndArticulation.articulationControlCompact`,
            defaultMessage: `Artic.`,
          }),
          m = u(C.map(({ value: e }, t) => ({ value: e, label: a[t] }))),
          h = u(w.map(({ value: e }, t) => ({ value: e, label: o[t] })));
        return (0, S.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.dynamicsAndArticulation.controlHelp`,
            defaultMessage: `Choose a dynamic treatment and an articulation treatment. The written pitches and rhythm do not change.`,
          }),
          children: (0, S.jsx)(p, {
            inputs: [
              d(`dynamic`, { min: 0, max: 3, step: 1, variable: c }, i, t, {
                options: m,
                optionLabelFormat: `text`,
                ariaLabel: c,
              }),
              d(
                `articulation`,
                { min: 0, max: 2, step: 1, variable: f },
                i,
                t,
                { options: h, optionLabelFormat: `text`, ariaLabel: l },
              ),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = r(),
          { dynamic: n, articulation: i } = y(e),
          a = [
            t.formatMessage({
              id: `learningBlock.dynamicsAndArticulation.captionPiano`,
              defaultMessage: `soft throughout`,
            }),
            t.formatMessage({
              id: `learningBlock.dynamicsAndArticulation.captionForte`,
              defaultMessage: `loud throughout`,
            }),
            t.formatMessage({
              id: `learningBlock.dynamicsAndArticulation.captionCrescendo`,
              defaultMessage: `gradually louder`,
            }),
            t.formatMessage({
              id: `learningBlock.dynamicsAndArticulation.captionDiminuendo`,
              defaultMessage: `gradually softer`,
            }),
          ][n],
          s = [
            t.formatMessage({
              id: `learningBlock.dynamicsAndArticulation.captionLegato`,
              defaultMessage: `connected notes`,
            }),
            t.formatMessage({
              id: `learningBlock.dynamicsAndArticulation.captionStaccato`,
              defaultMessage: `short, detached notes`,
            }),
            t.formatMessage({
              id: `learningBlock.dynamicsAndArticulation.captionTenuto`,
              defaultMessage: `notes held through their value`,
            }),
          ][i];
        return (0, S.jsx)(c, {
          children: (0, S.jsx)(o, {
            children: t.formatMessage(
              {
                id: `learningBlock.dynamicsAndArticulation.caption`,
                defaultMessage: `{dynamics} · {articulation}`,
              },
              { dynamics: a, articulation: s },
            ),
          }),
        });
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-4f9419688244.js.map
