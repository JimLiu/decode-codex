import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
import {
  a as _,
  i as v,
  n as y,
  o as b,
  r as x,
  s as S,
  t as C,
} from "./model-aae321d23dad.js";
var w, T, E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (c(),
      (w = a()),
      r(),
      l(),
      p(),
      h(),
      b(),
      (T = o()),
      (E = t({
        water: {
          id: `learningBlock.biomagnification.level.water`,
          defaultMessage: `Water`,
        },
        plankton: {
          id: `learningBlock.biomagnification.level.plankton`,
          defaultMessage: `Plankton`,
        },
        smallFish: {
          id: `learningBlock.biomagnification.level.smallFish`,
          defaultMessage: `Small fish`,
        },
        largeFish: {
          id: `learningBlock.biomagnification.level.largeFish`,
          defaultMessage: `Large fish`,
        },
        apex: {
          id: `learningBlock.biomagnification.level.apex`,
          defaultMessage: `Fish-eating bird`,
        },
      })),
      (D = t({
        DDT: {
          id: `learningBlock.biomagnification.contaminant.ddt`,
          defaultMessage: `DDT`,
        },
        methylmercury: {
          id: `learningBlock.biomagnification.contaminant.methylmercury`,
          defaultMessage: `methylmercury`,
        },
        PCBs: {
          id: `learningBlock.biomagnification.contaminant.pcbs`,
          defaultMessage: `PCBs`,
        },
      })),
      (O = (e, t) => e(E[t.key])),
      (k = (e, t) => {
        let { value: n, unit: r } = _(t);
        return `${e.formatNumber(n, { maximumFractionDigits: 3 })} ${r}`;
      }),
      (A = (e, t) => {
        let { value: n, unit: r } = _(t),
          i = e.formatNumber(n, { maximumFractionDigits: 3 });
        return r === `ppb`
          ? e.formatMessage(
              {
                id: `learningBlock.biomagnification.partsPerBillion`,
                defaultMessage: `{value} parts per billion`,
              },
              { value: i },
            )
          : e.formatMessage(
              {
                id: `learningBlock.biomagnification.partsPerMillion`,
                defaultMessage: `{value} parts per million`,
              },
              { value: i },
            );
      }),
      (j = ({ level: e, selected: t, compact: n = !1 }) => {
        let r = t
          ? `var(--learning-block-accent)`
          : `var(--learning-block-color-primary)`;
        if (e.key === `water`)
          return (0, T.jsx)(`svg`, {
            "aria-hidden": `true`,
            viewBox: `0 0 28 28`,
            className: n ? `h-3 w-3` : `h-6 w-6`,
            children: (0, T.jsx)(`path`, {
              d: `M14 3C11 8 7 12 7 16.5a7 7 0 0 0 14 0C21 12 17 8 14 3Z`,
              fill: r,
              opacity: 0.9,
            }),
          });
        if (e.key === `plankton`)
          return (0, T.jsxs)(`svg`, {
            "aria-hidden": `true`,
            viewBox: `0 0 28 28`,
            className: n ? `h-3 w-3` : `h-6 w-6`,
            children: [
              (0, T.jsx)(`circle`, { cx: `8`, cy: `15`, r: `3`, fill: r }),
              (0, T.jsx)(`circle`, {
                cx: `16`,
                cy: `9`,
                r: `2.5`,
                fill: r,
                opacity: 0.86,
              }),
              (0, T.jsx)(`circle`, {
                cx: `20`,
                cy: `18`,
                r: `3.5`,
                fill: r,
                opacity: 0.74,
              }),
              (0, T.jsx)(`circle`, {
                cx: `11`,
                cy: `21`,
                r: `1.6`,
                fill: r,
                opacity: 0.64,
              }),
            ],
          });
        if (e.key === `apex`)
          return (0, T.jsx)(`svg`, {
            "aria-hidden": `true`,
            viewBox: `0 0 32 28`,
            className: n ? `h-3 w-4` : `h-6 w-7`,
            children: (0, T.jsx)(`path`, {
              d: `M2 8c5-4 9-2 14 3 5-5 9-7 14-3-5 0-8 4-13 9l1 7-3-5-3 5 1-7C8 12 6 8 2 8Z`,
              fill: r,
            }),
          });
        let i = e.key === `largeFish`;
        return (0, T.jsxs)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 34 24`,
          className: n ? `h-3 w-4` : i ? `h-6 w-8` : `h-5 w-7`,
          children: [
            (0, T.jsx)(`path`, {
              d: `M4 12c5-7 14-8 21 0-7 8-16 7-21 0Zm21 0 7-6v12l-7-6Z`,
              fill: r,
            }),
            (0, T.jsx)(`circle`, {
              cx: `10`,
              cy: `10`,
              r: `1.1`,
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
            }),
          ],
        });
      }),
      (M = ({ prey: e }) =>
        (0, T.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `mt-0.5 flex h-3 items-center gap-0.5`,
          children: [
            (0, T.jsx)(`svg`, {
              viewBox: `0 0 16 10`,
              className: `h-2.5 w-4 shrink-0`,
              children: (0, T.jsx)(g, {
                points: [
                  { x: 14, y: 5 },
                  { x: 2, y: 5 },
                ],
                variant: `roundedArrowAccent`,
                color: `var(--learning-block-accent)`,
                strokeWidth: 1.8,
                arrowHeadLength: 6,
                arrowHeadHalfWidth: 2.5,
              }),
            }),
            Array.from({ length: 3 }, (t, n) =>
              (0, T.jsx)(j, { level: e, selected: !0, compact: !0 }, n),
            ),
          ],
        })),
      (N = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = i(),
          { contaminant: a, stage: o } = S(e),
          s = r.formatMessage(D[a]),
          c = t === `thumbnail`,
          l = [...y].reverse(),
          u = C.maxStage,
          d = r.formatMessage(
            {
              id: `learningBlock.biomagnification.visualizationAriaLabel`,
              defaultMessage: `Aquatic food chain showing {contaminant} concentration increasing from water at {water} through plankton at {plankton}, small fish at {smallFish}, and large fish at {largeFish} to a fish-eating bird at {apex}. {selected} is highlighted. The water-to-plankton arrow shows uptake; the other arrows point from prey to predator.`,
            },
            {
              contaminant: s,
              water: A(r, y[0]),
              plankton: A(r, y[1]),
              smallFish: A(r, y[2]),
              largeFish: A(r, y[3]),
              apex: A(r, y[u]),
              selected: O(r.formatMessage, y[o]),
            },
          );
        if (c) {
          let e = r.formatMessage(
            {
              id: `learningBlock.biomagnification.thumbnailAriaLabel`,
              defaultMessage: `Water-to-apex comparison for {contaminant}: concentration rises from {water} to {apex} through the aquatic food chain.`,
            },
            { contaminant: s, water: A(r, y[0]), apex: A(r, y[u]) },
          );
          return (0, T.jsx)(`div`, {
            role: `img`,
            "aria-label": e,
            className: `text-token-text-primary flex h-full w-full items-center justify-center`,
            children: (0, T.jsx)(`div`, {
              className: `flex items-end justify-center gap-0.5`,
              children: y.map((e, t) =>
                (0, T.jsxs)(
                  `div`,
                  {
                    className: `flex w-3.5 flex-col items-center gap-0.5`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className: `block w-1.5 rounded-full`,
                        style: {
                          height: `${3 + v(e.concentrationPpm) * 0.18}px`,
                          backgroundColor:
                            t === o
                              ? `var(--learning-block-accent)`
                              : `var(--learning-block-color-primary)`,
                          opacity: t <= o ? 1 : 0.55,
                        },
                      }),
                      (0, T.jsx)(j, {
                        level: e,
                        selected: t === o,
                        compact: !0,
                      }),
                    ],
                  },
                  e.key,
                ),
              ),
            }),
          });
        }
        return (0, T.jsx)(`div`, {
          role: `img`,
          "aria-label": d,
          "data-learning-block-wide-width": `40rem`,
          className: `text-token-text-primary mx-auto flex w-full max-w-[720px] min-w-0 items-center justify-center px-6 pb-6`,
          style: { height: 326 },
          children: (0, T.jsxs)(`div`, {
            className: `flex h-full w-full max-w-[640px] flex-col`,
            children: [
              (0, T.jsxs)(`div`, {
                className: `mb-2 flex min-h-8 items-start justify-between gap-3`,
                children: [
                  (0, T.jsx)(`div`, {
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children:
                      a === `DDT`
                        ? r.formatMessage(
                            {
                              id: `learningBlock.biomagnification.concentrationHeading.ddt`,
                              defaultMessage: `{contaminant} · log scale`,
                            },
                            { contaminant: s },
                          )
                        : r.formatMessage(
                            {
                              id: `learningBlock.biomagnification.concentrationHeading.illustrative`,
                              defaultMessage: `{contaminant} · illustrative log scale`,
                            },
                            { contaminant: s },
                          ),
                  }),
                  (0, T.jsx)(`div`, {
                    className: `text-token-text-secondary text-end text-xs`,
                    children: (0, T.jsx)(n, {
                      id: `learningBlock.biomagnification.concentrationDirection`,
                      defaultMessage: `↑ Tissue concentration`,
                    }),
                  }),
                ],
              }),
              (0, T.jsxs)(`div`, {
                className: `relative min-h-0 flex-1 pe-5`,
                children: [
                  (0, T.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: `pointer-events-none absolute inset-y-0 start-0 h-full w-10`,
                    viewBox: `0 0 40 230`,
                    preserveAspectRatio: `xMidYMid meet`,
                    children: Array.from({ length: u }, (e, t) => {
                      let n = u - t,
                        r = n === o,
                        i = n === 1,
                        a = 20 + t * 47.5;
                      return (0, T.jsx)(
                        g,
                        {
                          points: [
                            { x: 20, y: a + 31 },
                            { x: 20, y: a + 20 },
                          ],
                          variant: `roundedArrowAccent`,
                          color: r
                            ? `var(--learning-block-accent)`
                            : i
                              ? `var(--learning-block-color-secondary)`
                              : `var(--text-secondary)`,
                          opacity: r ? 1 : 0.84,
                          strokeWidth: r ? 3 : 2.2,
                          dashArray: i ? `3 2` : void 0,
                          arrowHeadLength: r ? 9 : 7,
                          arrowHeadHalfWidth: r ? 5 : 4,
                        },
                        n,
                      );
                    }),
                  }),
                  (0, T.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: `pointer-events-none absolute inset-y-0 end-0 h-full w-4`,
                    viewBox: `0 0 16 230`,
                    preserveAspectRatio: `xMidYMid meet`,
                    children: (0, T.jsx)(g, {
                      points: [
                        { x: 8, y: 218 },
                        { x: 8, y: 10 },
                      ],
                      variant: `roundedArrowAccent`,
                      color: `var(--learning-block-color-primary)`,
                      opacity: 0.92,
                      strokeWidth: 2.6,
                      arrowHeadLength: 10,
                      arrowHeadHalfWidth: 4,
                    }),
                  }),
                  (0, T.jsx)(`div`, {
                    className: `relative flex h-full flex-col justify-between pe-6`,
                    children: l.map((e, t) => {
                      let n = u - t,
                        i = o === n,
                        a = n <= o,
                        s = i && n > 1,
                        c = k(r, e),
                        l = v(e.concentrationPpm);
                      return (0, T.jsxs)(
                        `div`,
                        {
                          className: `flex min-h-10 items-center gap-2 sm:gap-4`,
                          children: [
                            (0, T.jsx)(`div`, {
                              className: i
                                ? `bg-token-bg-secondary relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-2 ring-(--learning-block-accent)`
                                : `bg-token-bg-secondary relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full`,
                              "aria-hidden": `true`,
                              children: (0, T.jsx)(j, {
                                level: e,
                                selected: i,
                              }),
                            }),
                            (0, T.jsxs)(`div`, {
                              className: `min-w-0 flex-1`,
                              children: [
                                (0, T.jsx)(`div`, {
                                  className: i
                                    ? `text-token-text-primary text-xs font-semibold`
                                    : `text-token-text-secondary text-xs font-semibold`,
                                  children: O(r.formatMessage, e),
                                }),
                                s ? (0, T.jsx)(M, { prey: y[n - 1] }) : null,
                              ],
                            }),
                            (0, T.jsxs)(`div`, {
                              className: `w-24 shrink-0 sm:w-44`,
                              children: [
                                (0, T.jsx)(`div`, {
                                  className: i
                                    ? `text-token-text-primary text-end text-xs font-semibold`
                                    : `text-token-text-secondary text-end text-xs`,
                                  children: c,
                                }),
                                (0, T.jsx)(`div`, {
                                  className: `bg-token-bg-tertiary mt-1 flex h-1.5 items-center overflow-hidden rounded-full`,
                                  children: (0, T.jsx)(`div`, {
                                    className: `h-full rounded-full`,
                                    style: {
                                      width: e.key === `water` ? 6 : `${l}%`,
                                      backgroundColor: i
                                        ? `var(--learning-block-accent)`
                                        : `var(--learning-block-color-primary)`,
                                      opacity: a ? 1 : 0.48,
                                    },
                                  }),
                                }),
                              ],
                            }),
                          ],
                        },
                        e.key,
                      );
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (P = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = S(e),
          o = y[a.stage];
        return (0, T.jsx)(d, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.biomagnification.controlsDescription`,
            defaultMessage: `Move through the aquatic food chain to follow uptake from water and feeding transfers to the apex consumer.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                min: C.minStage,
                max: C.maxStage,
                step: C.step,
                value: a.stage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.biomagnification.stageSelectorAriaLabel`,
                  defaultMessage: `Food-chain stage`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.biomagnification.stageSelectorValue`,
                    defaultMessage: `{level}, {concentration}`,
                  },
                  { level: O(r.formatMessage, o), concentration: A(r, o) },
                ),
                onChange: (e) => {
                  (0, w.startTransition)(() => {
                    t(
                      S({ ...a, stage: e }),
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        "use forget";
        let t = i(),
          { contaminant: n, stage: r } = S(e),
          a = t.formatMessage(D[n]),
          o = y[r],
          s = r > 0 ? y[r - 1] : void 0,
          c = O(t.formatMessage, o),
          l = s ? O(t.formatMessage, s) : ``,
          d = k(t, o),
          p =
            r === 0
              ? t.formatMessage({
                  id: `learningBlock.biomagnification.caption.waterTitle`,
                  defaultMessage: `Trace in water`,
                })
              : r === C.maxStage
                ? c
                : t.formatMessage(
                    {
                      id: `learningBlock.biomagnification.caption.transferTitle`,
                      defaultMessage: `{prey} → {predator}`,
                    },
                    { prey: l, predator: c },
                  ),
          m =
            r === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.biomagnification.caption.waterSentence`,
                    defaultMessage: `Trace {contaminant} enters the water: {concentration}.`,
                  },
                  { concentration: d, contaminant: a },
                )
              : r === 1
                ? t.formatMessage(
                    {
                      id: `learningBlock.biomagnification.caption.planktonSentence`,
                      defaultMessage: `Uptake from water retains {concentration} of {contaminant}.`,
                    },
                    { contaminant: a, concentration: d },
                  )
                : r === C.maxStage
                  ? t.formatMessage(
                      {
                        id: `learningBlock.biomagnification.caption.apexSentence`,
                        defaultMessage: `Many prey raise {contaminant} to {concentration}, {ratio}× water.`,
                      },
                      {
                        contaminant: a,
                        concentration: d,
                        ratio: t.formatNumber(x()),
                      },
                    )
                  : t.formatMessage(
                      {
                        id: `learningBlock.biomagnification.caption.transferSentence`,
                        defaultMessage: `Many prey raise retained {contaminant} to {concentration}.`,
                      },
                      { contaminant: a, concentration: d },
                    );
        return (0, T.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(u, { variant: `title`, children: p }),
            (0, T.jsx)(u, { children: m }),
          ],
        });
      }));
  }))();
}
I();
export { F as Caption, P as Controls, N as Visualization };
//# sourceMappingURL=visualization-986c297ce485.js.map
