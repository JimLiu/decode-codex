import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  c as v,
  i as y,
  l as b,
  n as x,
  o as S,
  r as C,
  s as w,
} from "./model-6941c5713844.js";
var T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (s(),
      (T = i()),
      n(),
      c(),
      f(),
      h(),
      S(),
      (E = a()),
      (D = [
        { key: `hiHat`, mark: `×` },
        { key: `snare`, mark: `●` },
        { key: `kick`, mark: `◆` },
      ]),
      (O = {
        hiHat: t({
          id: `learningBlock.drumGridNotationV4.hiHatLabel`,
          defaultMessage: `Hi-hat`,
        }),
        snare: t({
          id: `learningBlock.drumGridNotationV4.snareLabel`,
          defaultMessage: `Snare`,
        }),
        kick: t({
          id: `learningBlock.drumGridNotationV4.kickLabel`,
          defaultMessage: `Kick`,
        }),
      }),
      (k = {
        8: t({
          id: `learningBlock.drumGridNotationV4.eighthNotes`,
          defaultMessage: `Eighth`,
        }),
        16: t({
          id: `learningBlock.drumGridNotationV4.sixteenthNotes`,
          defaultMessage: `Sixteenth`,
        }),
      }),
      (A = (e, t) => e.formatMessage(O[t])),
      (j = (e, t) => e.formatMessage(k[t])),
      (M = (e, n) =>
        e.formatMessage(
          t(
            n === 8
              ? {
                  id: `learningBlock.drumGridNotationV4.eighthResolution`,
                  defaultMessage: `eighth-note subdivisions`,
                }
              : {
                  id: `learningBlock.drumGridNotationV4.sixteenthResolution`,
                  defaultMessage: `sixteenth-note subdivisions`,
                },
          ),
        )),
      (N = (e) =>
        e === `hiHat`
          ? `var(--learning-block-color-primary)`
          : e === `snare`
            ? `var(--learning-block-color-secondary)`
            : `var(--learning-block-color-companion)`),
      (P = ({ values: e, setValues: t, presentationMode: n }) => {
        let i = r(),
          a = b(e),
          s = n === `thumbnail`,
          c = (0, T.useRef)({}),
          l = (0, T.useRef)({}),
          u = (0, T.useRef)(null),
          d = (0, T.useRef)(null);
        (0, T.useEffect)(() => {
          let e = d.current;
          if (!e) return;
          let t = l.current[`${e.voice}:${e.step}`];
          t && (t.focus(), (d.current = null));
        });
        let f = (e, n, r) => {
            t(
              (t) => v(t, e, n, r),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          },
          p = (e, t) => {
            if (s) return;
            let n = c.current[t];
            if (!n) return;
            let r = n.getBoundingClientRect(),
              i = y((e.clientX - r.left) / r.width, a.subdivision),
              o = C(a[t], i, a.subdivision);
            o != null &&
              ((u.current = {
                voice: t,
                from: o,
                left: r.left,
                width: r.width,
              }),
              e.currentTarget.setPointerCapture(e.pointerId));
          },
          m = (e) => {
            let t = u.current;
            if (((u.current = null), !t)) return;
            let n = y((e.clientX - t.left) / t.width, a.subdivision);
            f(t.voice, t.from, n);
          },
          h = (e, t, n) => {
            let r = a.subdivision === 8 ? 2 : 1,
              i =
                e.key === `ArrowLeft`
                  ? -r
                  : e.key === `ArrowRight`
                    ? r
                    : e.key === `Home`
                      ? -n
                      : e.key === `End`
                        ? (a.subdivision === 8 ? 14 : 15) - n
                        : 0;
            if (i === 0) return;
            e.preventDefault();
            let o = n + i;
            (a[t].includes(o) || (d.current = { voice: t, step: o }),
              f(t, n, o));
          },
          g = i.formatMessage(
            {
              id: `learningBlock.drumGridNotationV4.visualAria`,
              defaultMessage: `One four-beat drum grid in {resolution}. Hi-hat on {hat}; snare on {snare}; kick on {kick}.`,
            },
            {
              resolution: M(i, a.subdivision),
              hat: a.hiHat.map(x).join(`, `),
              snare: a.snare.map(x).join(`, `),
              kick: a.kick.map(x).join(`, `),
            },
          );
        return s
          ? (0, E.jsx)(`div`, {
              role: `img`,
              "aria-label": g,
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              children: (0, E.jsxs)(`div`, {
                className: `grid w-full items-center gap-y-px`,
                style: { gridTemplateColumns: `10px repeat(8,minmax(0,1fr))` },
                children: [
                  (0, E.jsx)(`span`, {}),
                  Array.from({ length: 8 }, (e, t) =>
                    (0, E.jsx)(
                      `span`,
                      {
                        className: `text-token-text-tertiary text-center text-xs leading-none font-semibold`,
                        children: t % 2 == 0 ? t / 2 + 1 : ``,
                      },
                      t,
                    ),
                  ),
                  D.map(({ key: e }) =>
                    (0, E.jsxs)(
                      `div`,
                      {
                        className: `contents`,
                        children: [
                          (0, E.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs leading-none font-semibold`,
                            children: A(i, e)[0],
                          }),
                          Array.from({ length: 8 }, (t, n) => {
                            let r = n * 2,
                              i = a[e].includes(r),
                              o = a[e].includes(r + 1);
                            return (0, E.jsxs)(
                              `span`,
                              {
                                className: `relative block h-4 border-y`,
                                style: {
                                  borderColor: `var(--border-light)`,
                                  borderInlineStart:
                                    n % 2 == 0
                                      ? `1px solid var(--border-heavy)`
                                      : `1px solid var(--border-light)`,
                                  background:
                                    n % 2 == 0
                                      ? `var(--bg-secondary)`
                                      : `transparent`,
                                },
                                children: [
                                  i
                                    ? (0, E.jsx)(`span`, {
                                        className: `absolute top-1/2 left-[28%] block h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                                        style: { background: N(e) },
                                      })
                                    : null,
                                  o
                                    ? (0, E.jsx)(`span`, {
                                        className: `absolute top-1/2 left-[74%] block h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                                        style: { background: N(e) },
                                      })
                                    : null,
                                ],
                              },
                              n,
                            );
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                ],
              }),
            })
          : (0, E.jsxs)(`div`, {
              role: `group`,
              "aria-label": g,
              "data-learning-block-wide-width": `full`,
              className: `drum-grid-visualization text-token-text-primary flex w-full flex-col px-6 pb-6`,
              children: [
                s
                  ? null
                  : (0, E.jsxs)(`div`, {
                      className: `text-token-text-secondary mb-2 flex items-center justify-between gap-3 text-xs`,
                      children: [
                        (0, E.jsx)(`span`, {
                          children: i.formatMessage({
                            id: `learningBlock.drumGridNotationV4.dragHint`,
                            defaultMessage: `Drag near a hit`,
                          }),
                        }),
                        (0, E.jsx)(`span`, {
                          className: `text-token-text-tertiary`,
                          children: i.formatMessage({
                            id: `learningBlock.drumGridNotationV4.measureLabel`,
                            defaultMessage: `4/4 · 1 bar`,
                          }),
                        }),
                      ],
                    }),
                (0, E.jsxs)(`div`, {
                  className: `grid items-stretch`,
                  style: {
                    gridTemplateColumns: `minmax(64px,max-content) minmax(0,1fr)`,
                  },
                  children: [
                    (0, E.jsx)(`div`, {
                      className: `text-token-text-tertiary flex items-end pb-1 text-xs font-semibold`,
                      children: i.formatMessage({
                        id: `learningBlock.drumGridNotationV4.beatLabel`,
                        defaultMessage: `Beat`,
                      }),
                    }),
                    (0, E.jsx)(`div`, {
                      className: `grid grid-cols-4`,
                      children: [1, 2, 3, 4].map((e) =>
                        (0, E.jsx)(
                          `div`,
                          {
                            className: `text-token-text-primary border-token-border-light border-s pb-1 text-center text-xs font-semibold`,
                            children: e,
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, E.jsx)(`div`, {}),
                    (0, E.jsx)(`div`, {
                      className: `grid grid-cols-16`,
                      style: {
                        gridTemplateColumns: `repeat(16,minmax(0,1fr))`,
                      },
                      children: Array.from({ length: 16 }, (e, t) => {
                        let n = w(t, a.subdivision),
                          r = [String(Math.floor(t / 4) + 1), `e`, `&`, `a`];
                        return (0, E.jsx)(
                          `div`,
                          {
                            className: `h-5 text-center text-xs`,
                            style: {
                              color: n
                                ? `var(--text-secondary)`
                                : `var(--text-tertiary)`,
                              opacity: n ? 1 : 0.72,
                            },
                            children: r[t % 4],
                          },
                          t,
                        );
                      }),
                    }),
                    D.map(({ key: e, mark: t }) => {
                      let n = A(i, e);
                      return (0, E.jsxs)(
                        `div`,
                        {
                          className: `contents`,
                          children: [
                            (0, E.jsx)(`div`, {
                              className: `text-token-text-primary flex min-w-0 items-center pe-2 text-xs font-semibold`,
                              children: n,
                            }),
                            (0, E.jsx)(`div`, {
                              ref: (t) => {
                                c.current[e] = t;
                              },
                              onPointerDown: (t) => p(t, e),
                              onPointerUp: m,
                              onPointerCancel: () => {
                                u.current = null;
                              },
                              className: `grid cursor-grab touch-none active:cursor-grabbing`,
                              style: {
                                gridTemplateColumns: `repeat(16,minmax(0,1fr))`,
                              },
                              children: Array.from({ length: 16 }, (r, o) => {
                                let c = a[e].includes(o),
                                  u = w(o, a.subdivision),
                                  d = o % 4 == 0,
                                  f = o % 4 == 2,
                                  p = i.formatMessage(
                                    {
                                      id: `learningBlock.drumGridNotationV4.hitLabel`,
                                      defaultMessage: `{voice} hit at {onset}`,
                                    },
                                    { voice: n, onset: x(o) },
                                  );
                                return (0, E.jsx)(
                                  `div`,
                                  {
                                    className: `relative flex h-11 items-center justify-center border-y`,
                                    style: {
                                      borderColor: `var(--border-light)`,
                                      borderInlineStart: d
                                        ? `1px solid var(--border-heavy)`
                                        : `1px solid var(--border-light)`,
                                      borderInlineEnd:
                                        o === 15
                                          ? `1px solid var(--border-heavy)`
                                          : void 0,
                                      borderBlockEndStyle: u
                                        ? `solid`
                                        : `dashed`,
                                      background: u
                                        ? d
                                          ? `var(--learning-block-accent-surface, var(--bg-secondary))`
                                          : f
                                            ? `var(--bg-secondary)`
                                            : `transparent`
                                        : `var(--bg-secondary)`,
                                    },
                                    children: c
                                      ? (0, E.jsx)(`button`, {
                                          ref: (t) => {
                                            l.current[`${e}:${o}`] = t;
                                          },
                                          type: `button`,
                                          disabled: !u || s,
                                          "aria-label": p,
                                          "aria-keyshortcuts": `ArrowLeft ArrowRight Home End`,
                                          title: u
                                            ? p
                                            : i.formatMessage(
                                                {
                                                  id: `learningBlock.drumGridNotationV4.unavailableHit`,
                                                  defaultMessage: `{voice} hit at {onset}; unavailable at eighth-note resolution`,
                                                },
                                                { voice: n, onset: x(o) },
                                              ),
                                          onKeyDown: (t) => h(t, e, o),
                                          className: `drum-grid-hit flex h-11 w-full items-center justify-center rounded-sm text-lg leading-none font-semibold outline-none`,
                                          style: {
                                            color: N(e),
                                            opacity: u ? 1 : 0.7,
                                            filter: u
                                              ? void 0
                                              : `grayscale(0.2)`,
                                          },
                                          children: t,
                                        })
                                      : null,
                                  },
                                  o,
                                );
                              }),
                            }),
                          ],
                        },
                        e,
                      );
                    }),
                  ],
                }),
              ],
            });
      }),
      (F = ({ values: e, setValues: t }) => {
        let n = r(),
          i = b(e),
          a = p([
            { value: 8, label: j(n, 8) },
            { value: 16, label: j(n, 16) },
          ]);
        return (0, E.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.drumGridNotationV4.controlsHint`,
            defaultMessage: `Choose the editing resolution. Focus a hit and use left or right arrow keys to move it; occupied positions do not change the pattern.`,
          }),
          children: (0, E.jsx)(g, {
            inputs: [
              m(`subdivision`, { min: 8, max: 16, step: 8 }, i, t, {
                options: a,
                variable: n.formatMessage({
                  id: `learningBlock.drumGridNotationV4.subdivisionLabel`,
                  defaultMessage: `Subdivision`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.drumGridNotationV4.subdivisionAria`,
                  defaultMessage: `Choose eighth-note or sixteenth-note subdivision`,
                }),
                mapValue: (e) => (e === 8 ? 8 : 16),
              }),
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i = _(n),
          a = i.map(({ voice: e, step: n }) => `${A(t, e)} ${x(n)}`).join(`, `),
          o =
            i.length > 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.drumGridNotationV4.coarseCaption`,
                    defaultMessage: `{hits}: sixteenth-only; unavailable`,
                  },
                  { hits: a },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.drumGridNotationV4.patternCaption`,
                    defaultMessage: `Snare: {snare} · Kick: {kick}`,
                  },
                  {
                    snare: n.snare.map(x).join(`, `),
                    kick: n.kick.map(x).join(`, `),
                  },
                );
        return (0, E.jsx)(d, {
          reserveLines: 1,
          children: (0, E.jsx)(l, { children: o }),
        });
      }));
  }))();
}
L();
export {
  I as DrumGridNotationCaption,
  F as DrumGridNotationControls,
  P as DrumGridNotationVisualization,
};
//# sourceMappingURL=visualization-1f2c3bde1dc4.js.map
