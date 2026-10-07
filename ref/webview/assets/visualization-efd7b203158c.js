import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, r as v, t as y } from "./button-a9047f567576.js";
var b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((b = [1, 4, 6, 4, 1]),
      (x = (e) => ({
        barrierOpen: e.barrierOpen === !0,
        distribution: Number.isFinite(e.distribution)
          ? Math.max(0, Math.min(4, Math.round(e.distribution)))
          : 2,
      })),
      (S = (e) => {
        let t = x(e);
        return { ...t, barrierOpen: !t.barrierOpen };
      }),
      (C = (e) => b[Math.max(0, Math.min(4, Math.round(e)))] ?? 1),
      (w = (e) => {
        let t = Math.max(0, Math.min(4, Math.round(e)));
        return Array.from({ length: 16 }, (e, t) => t)
          .filter(
            (e) =>
              Array.from({ length: 4 }, (t, n) => !!(e & (1 << n))).filter(
                Boolean,
              ).length === t,
          )
          .map((e) =>
            Array.from({ length: 4 }, (t, n) => (e & (1 << n) ? 1 : 0)),
          );
      }),
      (T = [0, 2, 3, 4, 5, 7, 9, 10, 11, 12]),
      (E = [1, 6, 8, 13]),
      (D = (e, t, n = 0) => {
        let r = Math.max(0, Math.min(4, Math.round(t))),
          i = Number.isFinite(n) ? n : 0;
        return Array.from({ length: 24 }, (t, n) => {
          let a = n < 4,
            o = Math.sin(i * 1.1 + n * 2.13) * 1.15,
            s = Math.cos(i * 1.35 + n * 1.41) * 2.1;
          if (!e) {
            let e = (n * 7) % 24,
              t = e % 6,
              r = Math.floor(e / 6);
            return {
              id: n,
              x: 7 + t * 7.35 + (r % 2 == 0 ? 0 : 1.4) + o,
              y: 22 + r * 20.5 + ((t % 3) - 1) * 1.6 + s,
              highlighted: a,
            };
          }
          let c = a ? n < r : n % 2 == 0,
            l = a ? E[n] : T[Math.floor((n - 4) / 2)],
            u = l % 4,
            d = Math.floor(l / 4);
          if (n === 4 || n === 5) {
            let e = Math.sin(i * 0.9) * 10;
            return {
              id: n,
              x: 50 + (n === 4 ? e : -e),
              y: n === 4 ? 44 + s : 64 + s,
              highlighted: a,
            };
          }
          return {
            id: n,
            x: (c ? 57 : 7) + u * 11.35 + o,
            y: 22 + d * 20.5 + (((u + n) % 3) - 1) * 1.5 + s,
            highlighted: a,
          };
        });
      }));
  }))();
}
var k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (c(),
      n(),
      v(),
      l(),
      p(),
      h(),
      a(),
      O(),
      (k = i()),
      (A = t({
        confined: {
          id: `learningBlock.entropyAndDispersal.confined`,
          defaultMessage: `Confined gas`,
        },
        dispersed: {
          id: `learningBlock.entropyAndDispersal.dispersed`,
          defaultMessage: `Dispersed gas`,
        },
        accessibleOne: {
          id: `learningBlock.entropyAndDispersal.accessibleOne`,
          defaultMessage: `V · 24 particles`,
        },
        accessibleTwo: {
          id: `learningBlock.entropyAndDispersal.accessibleTwo`,
          defaultMessage: `2V · 24 particles`,
        },
        inaccessible: {
          id: `learningBlock.entropyAndDispersal.inaccessible`,
          defaultMessage: `empty · inaccessible`,
        },
        microstates: {
          id: `learningBlock.entropyAndDispersal.microstates`,
          defaultMessage: `4 highlighted · {left}:{right}`,
        },
        onlyAccessible: {
          id: `learningBlock.entropyAndDispersal.onlyAccessible`,
          defaultMessage: `1 accessible arrangement`,
        },
        multiplicity: {
          id: `learningBlock.entropyAndDispersal.multiplicity`,
          defaultMessage: `{count}/16 · {likelihood}`,
        },
        mostLikely: {
          id: `learningBlock.entropyAndDispersal.mostLikely`,
          defaultMessage: `most likely`,
        },
        lessLikely: {
          id: `learningBlock.entropyAndDispersal.lessLikely`,
          defaultMessage: `less likely`,
        },
        selector: {
          id: `learningBlock.entropyAndDispersal.selector`,
          defaultMessage: `Left : right`,
        },
        selectorClosedAria: {
          id: `learningBlock.entropyAndDispersal.selectorClosedAria`,
          defaultMessage: `Four-particle distribution, available after opening the barrier`,
        },
        selectorOpenAria: {
          id: `learningBlock.entropyAndDispersal.selectorOpenAria`,
          defaultMessage: `Four-particle left-to-right distribution`,
        },
        open: {
          id: `learningBlock.entropyAndDispersal.open`,
          defaultMessage: `Open barrier`,
        },
        reset: {
          id: `learningBlock.entropyAndDispersal.reset`,
          defaultMessage: `Reset barrier`,
        },
        controlsAria: {
          id: `learningBlock.entropyAndDispersal.controlsAria`,
          defaultMessage: `Open the barrier to make both chambers accessible, then select a four-particle distribution to compare its arrangements.`,
        },
        visualizationClosedAria: {
          id: `learningBlock.entropyAndDispersal.visualizationClosedAria`,
          defaultMessage: `Confined gas. The same 24 particles occupy one chamber of volume V. The four highlighted particles are all on the left and have one accessible arrangement; the right chamber is empty and inaccessible.`,
        },
        visualizationOpenAria: {
          id: `learningBlock.entropyAndDispersal.visualizationOpenAria`,
          defaultMessage: `Freely dispersed gas. The same 24 particles occupy two chambers of total volume 2V and continue moving with no preferred direction. The four highlighted particles have a {left} to {right} distribution with {multiplicity} of 16 arrangements and are {likelihood}.`,
        },
        animationAria: {
          id: `learningBlock.entropyAndDispersal.animationAria`,
          defaultMessage: `Gas particles moving within their accessible volume`,
        },
        captionClosed: {
          id: `learningBlock.entropyAndDispersal.captionClosed`,
          defaultMessage: `One accessible chamber gives four particles just one arrangement`,
        },
        captionEven: {
          id: `learningBlock.entropyAndDispersal.captionEven`,
          defaultMessage: `Two accessible chambers favor even sharing and raise entropy`,
        },
        captionUneven: {
          id: `learningBlock.entropyAndDispersal.captionUneven`,
          defaultMessage: `Two accessible chambers raise entropy; uneven sharing is less probable`,
        },
      })),
      (j = m([
        { value: 0, label: `4:0` },
        { value: 1, label: `3:1` },
        { value: 2, label: `2:2` },
        { value: 3, label: `1:3` },
        { value: 4, label: `0:4` },
      ])),
      (M = [
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-third)`,
        `var(--learning-block-color-fourth)`,
      ]),
      (N = (e) => ({
        background: M[e],
        borderRadius: e === 0 ? `999px` : e === 3 ? `50% 0 50% 0` : `1px`,
        transform:
          e === 2
            ? `translate(-50%, -50%) rotate(45deg)`
            : `translate(-50%, -50%)`,
      })),
      (P = ({ state: e, index: t }) =>
        (0, k.jsxs)(`div`, {
          className: `relative h-8 min-w-0 rounded-md border`,
          style: {
            borderColor: `var(--border-light)`,
            background: `var(--learning-block-visualization-surface, var(--bg-primary))`,
          },
          "data-testid": `entropy-microstate-${t}`,
          children: [
            (0, k.jsx)(`div`, {
              className: `absolute inset-y-0 left-1/2 w-px`,
              style: { background: `var(--border-heavy)` },
            }),
            e.map((t, n) => {
              let r = e.slice(0, n).filter((e) => e === t).length;
              return (0, k.jsx)(
                `span`,
                {
                  className: `absolute size-2.5`,
                  style: {
                    ...N(n),
                    left: `${t === 0 ? 16 + (r % 2) * 20 : 66 + (r % 2) * 20}%`,
                    top: `${30 + Math.floor(r / 2) * 40}%`,
                  },
                },
                n,
              );
            }),
          ],
        })),
      (F = ({ barrierOpen: e, distribution: t, time: n, thumbnail: i }) => {
        let a = r(),
          o = e ? t : 0,
          s = 4 - o,
          c = e ? C(o) : 1,
          l = w(e ? o : 0),
          u = a.formatMessage(o === 2 ? A.mostLikely : A.lessLikely),
          d = D(e, o, n);
        return (0, k.jsxs)(`div`, {
          role: `img`,
          "aria-label": a.formatMessage(
            e ? A.visualizationOpenAria : A.visualizationClosedAria,
            { left: s, right: o, multiplicity: c, likelihood: u },
          ),
          className: `text-token-text-primary flex h-full min-h-0 w-full flex-col gap-2`,
          "data-testid": `entropy-and-dispersal-visualization`,
          "data-barrier-open": e,
          "data-multiplicity": c,
          children: [
            i
              ? null
              : (0, k.jsxs)(`div`, {
                  className: `flex min-h-4 items-start justify-between gap-3 text-xs`,
                  children: [
                    (0, k.jsx)(`span`, {
                      className: `min-w-0 font-semibold`,
                      children: a.formatMessage(e ? A.dispersed : A.confined),
                    }),
                    (0, k.jsx)(`span`, {
                      className: `text-token-text-secondary shrink-0 text-right`,
                      children: a.formatMessage(
                        e ? A.accessibleTwo : A.accessibleOne,
                      ),
                    }),
                  ],
                }),
            (0, k.jsxs)(`div`, {
              className: `relative w-full shrink-0 overflow-hidden rounded-xl border-2`,
              style: {
                height: i ? `100%` : 116,
                borderColor: `var(--border-heavy)`,
                background: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              },
              children: [
                (0, k.jsx)(`div`, {
                  className: `absolute inset-y-0 right-0 w-1/2 motion-safe:transition-opacity motion-safe:duration-300`,
                  style: {
                    background: `var(--learning-block-accent-surface)`,
                    opacity: e ? 0.4 : 0.12,
                  },
                }),
                (0, k.jsx)(`div`, {
                  className: `absolute top-0 left-1/2 w-0.5 motion-safe:transition-[height] motion-safe:duration-300`,
                  style: {
                    height: e ? `30%` : `100%`,
                    background: `var(--border-heavy)`,
                  },
                }),
                e
                  ? (0, k.jsx)(`div`, {
                      className: `absolute bottom-0 left-1/2 h-[30%] w-0.5`,
                      style: { background: `var(--border-heavy)` },
                    })
                  : null,
                !i && !e
                  ? (0, k.jsx)(`span`, {
                      className: `text-token-text-secondary absolute inset-y-0 right-0 flex w-1/2 items-center justify-center px-3 text-center text-xs`,
                      children: a.formatMessage(A.inaccessible),
                    })
                  : null,
                d.map((e) =>
                  (0, k.jsx)(
                    `span`,
                    {
                      className: e.highlighted
                        ? `absolute size-3 motion-safe:transition-[left,top] motion-safe:duration-200`
                        : `absolute size-2 rounded-full motion-safe:transition-[left,top] motion-safe:duration-200`,
                      style: {
                        ...(e.highlighted
                          ? N(e.id)
                          : {
                              background: `var(--learning-block-color-primary)`,
                              transform: `translate(-50%, -50%)`,
                            }),
                        left: `${e.x}%`,
                        top: `${e.y}%`,
                      },
                    },
                    e.id,
                  ),
                ),
              ],
            }),
            i
              ? null
              : (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsxs)(`div`, {
                      className: `flex min-h-4 items-start justify-between gap-3 text-xs`,
                      children: [
                        (0, k.jsx)(`span`, {
                          className: `min-w-0 font-semibold`,
                          children: a.formatMessage(A.microstates, {
                            left: s,
                            right: o,
                          }),
                        }),
                        (0, k.jsx)(`span`, {
                          className: `text-token-text-secondary min-w-0 text-right`,
                          children: a.formatMessage(
                            e ? A.multiplicity : A.onlyAccessible,
                            { count: c, likelihood: u },
                          ),
                        }),
                      ],
                    }),
                    (0, k.jsx)(`div`, {
                      className: `grid min-w-0 grid-cols-3 content-start gap-1.5 pe-12`,
                      style: { minHeight: 70 },
                      children: l.map((e, t) =>
                        (0, k.jsx)(P, { state: e, index: t }, e.join(``)),
                      ),
                    }),
                  ],
                }),
          ],
        });
      }),
      (I = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          { barrierOpen: i, distribution: a } = x(e);
        return t === `thumbnail`
          ? (0, k.jsx)(`div`, {
              className: `h-full w-full px-2 py-2`,
              children: (0, k.jsx)(F, {
                barrierOpen: i,
                distribution: a,
                time: 0,
                thumbnail: !0,
              }),
            })
          : (0, k.jsx)(`div`, {
              className: `h-full w-full px-6 py-6`,
              style: { height: 304 },
              children: (0, k.jsx)(o, {
                ariaLabel: n.formatMessage(A.animationAria),
                durationSeconds: 8,
                timeStepSeconds: 0.08,
                children: ({ time: e }) =>
                  (0, k.jsx)(F, {
                    barrierOpen: i,
                    distribution: a,
                    time: e,
                    thumbnail: !1,
                  }),
              }),
            });
      }),
      (L = ({ values: e, setValues: t }) => {
        let n = r(),
          i = x(e);
        return (0, k.jsxs)(d, {
          screenReaderContent: n.formatMessage(A.controlsAria),
          children: [
            (0, k.jsx)(g, {
              inputs: [
                {
                  min: 0,
                  max: 4,
                  step: 1,
                  value: i.barrierOpen ? i.distribution : 0,
                  variable: n.formatMessage(A.selector),
                  variableFormat: `text`,
                  options: j,
                  showValueInput: !1,
                  disabled: !i.barrierOpen,
                  ariaLabel: n.formatMessage(
                    i.barrierOpen ? A.selectorOpenAria : A.selectorClosedAria,
                  ),
                  onChange: (e) =>
                    t(
                      (t) => ({ ...x(t), distribution: e }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, k.jsx)(_, {
              children: (0, k.jsx)(y, {
                onClick: () =>
                  t((e) => S(e), s.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED),
                children: n.formatMessage(i.barrierOpen ? A.reset : A.open),
              }),
            }),
          ],
        });
      }),
      (R = ({ values: e }) => {
        let t = r(),
          { barrierOpen: n, distribution: i } = x(e);
        return (0, k.jsx)(f, {
          reserveLines: 3,
          children: (0, k.jsx)(u, {
            content: t.formatMessage(
              n ? (i === 2 ? A.captionEven : A.captionUneven) : A.captionClosed,
            ),
          }),
        });
      }));
  }))();
}
z();
export { R as Caption, L as Controls, I as Visualization };
//# sourceMappingURL=visualization-efd7b203158c.js.map
