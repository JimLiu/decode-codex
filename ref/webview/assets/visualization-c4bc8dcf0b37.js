import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as h,
  c as g,
  i as _,
  o as v,
  r as y,
  s as b,
  t as x,
} from "./model-6d9c94a4186b.js";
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
  Z;
function Q() {
  return (Q = e(() => {
    (o(),
      (S = r()),
      t(),
      s(),
      d(),
      p(),
      b(),
      (C = i()),
      (w = 400),
      (T = 336),
      (E = 24),
      (D = 376),
      (O = 352),
      (k = 144),
      (A = 96),
      (j = 208),
      (M = 304),
      (N = 328),
      (P = 2.5),
      (F = {
        lh: `var(--learning-block-color-purple)`,
        estrogen: `var(--learning-block-color-primary)`,
        progesterone: `var(--learning-block-color-orange)`,
        hcg: `var(--learning-block-color-green)`,
        lining: `var(--learning-block-color-pink)`,
        liningStrong: `var(--learning-block-color-pink)`,
        ovary: `var(--learning-block-color-yellow)`,
        ovaryStrong: `var(--learning-block-color-orange)`,
        surface: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        text: `var(--text-primary)`,
        textSecondary: `var(--text-secondary)`,
        borderHeavy: `var(--border-heavy)`,
      }),
      (I = [
        { key: `lh`, color: F.lh },
        { key: `estrogen`, color: F.estrogen },
        { key: `progesterone`, color: F.progesterone, dash: `8 3` },
        { key: `hcg`, color: F.hcg, dash: `4 3` },
      ]),
      (L = (e) => E + ((e - x.min) / (x.max - x.min)) * O),
      (R = (e) => k - (e / 100) * A),
      (z = (e) =>
        e
          .map(
            (e, t) =>
              `${t === 0 ? `M` : `L`} ${e.x.toFixed(2)} ${e.y.toFixed(2)}`,
          )
          .join(` `)),
      (B = (e, t) => {
        switch (t) {
          case `menstrual`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.phase.menstrual`,
              defaultMessage: `Menstrual phase`,
            });
          case `proliferative`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.phase.proliferative`,
              defaultMessage: `Lining rebuilds`,
            });
          case `ovulation`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.phase.ovulation`,
              defaultMessage: `Ovulation`,
            });
          case `secretory`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.phase.secretory`,
              defaultMessage: `Lining supported`,
            });
        }
      }),
      (V = (e, t) =>
        t === `follicular`
          ? e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovarianPhase.follicular`,
              defaultMessage: `Follicle grows`,
            })
          : e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovarianPhase.luteal`,
              defaultMessage: `Corpus luteum active`,
            })),
      (H = (e, t, n) => {
        switch (t) {
          case `lh`:
            return `LH`;
          case `hcg`:
            return `hCG`;
          case `estrogen`:
            return n
              ? `E`
              : e.formatMessage({
                  id: `learningBlock.menstrualCycleFertilization.hormone.estrogen`,
                  defaultMessage: `Estrogen`,
                });
          case `progesterone`:
            return n
              ? `P`
              : e.formatMessage({
                  id: `learningBlock.menstrualCycleFertilization.hormone.progesterone`,
                  defaultMessage: `Progesterone`,
                });
        }
      }),
      (U = (e, t) => {
        switch (t) {
          case `earlyFollicle`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovary.earlyFollicle`,
              defaultMessage: `Developing follicles`,
            });
          case `growingFollicle`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovary.growingFollicle`,
              defaultMessage: `Growing dominant follicle`,
            });
          case `matureFollicle`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovary.matureFollicle`,
              defaultMessage: `Mature dominant follicle`,
            });
          case `ovulation`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovary.ovulation`,
              defaultMessage: `Secondary oocyte released`,
            });
          case `corpusLuteum`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovary.corpusLuteum`,
              defaultMessage: `Corpus luteum`,
            });
          case `regressingCorpusLuteum`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovary.regressing`,
              defaultMessage: `Regressing corpus luteum`,
            });
          case `maintainedCorpusLuteum`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.ovary.maintained`,
              defaultMessage: `Maintained corpus luteum`,
            });
        }
      }),
      (W = (e, t) =>
        t.day <= 5
          ? {
              descriptor: e.formatMessage({
                id: `learningBlock.menstrualCycleFertilization.caption.phase.menstrual`,
                defaultMessage: `Menstrual phase`,
              }),
              explanation: e.formatMessage({
                id: `learningBlock.menstrualCycleFertilization.caption.menstrual`,
                defaultMessage: `Low estrogen and progesterone allow the endometrium to shed while new ovarian follicles begin developing.`,
              }),
            }
          : t.day <= 10
            ? {
                descriptor: e.formatMessage({
                  id: `learningBlock.menstrualCycleFertilization.caption.phase.proliferative`,
                  defaultMessage: `Proliferative phase`,
                }),
                explanation: e.formatMessage({
                  id: `learningBlock.menstrualCycleFertilization.caption.follicleGrowth`,
                  defaultMessage: `The growing dominant follicle releases more estrogen, which rebuilds the endometrium.`,
                }),
              }
            : t.day <= 13
              ? {
                  descriptor: e.formatMessage({
                    id: `learningBlock.menstrualCycleFertilization.caption.phase.lateFollicular`,
                    defaultMessage: `Late follicular phase`,
                  }),
                  explanation: e.formatMessage({
                    id: `learningBlock.menstrualCycleFertilization.caption.estrogenFeedback`,
                    defaultMessage: `Sustained high estrogen from the mature follicle triggers the LH surge that leads to ovulation.`,
                  }),
                }
              : t.day === 14
                ? {
                    descriptor: e.formatMessage({
                      id: `learningBlock.menstrualCycleFertilization.caption.phase.ovulation`,
                      defaultMessage: `Ovulation`,
                    }),
                    explanation: e.formatMessage({
                      id: `learningBlock.menstrualCycleFertilization.caption.ovulation`,
                      defaultMessage: `The LH surge ruptures the dominant follicle and releases a secondary oocyte; the emptied follicle begins becoming the corpus luteum.`,
                    }),
                  }
                : t.implantationSucceeded && t.day <= 21.5
                  ? {
                      descriptor: e.formatMessage({
                        id: `learningBlock.menstrualCycleFertilization.caption.phase.secretory`,
                        defaultMessage: `Secretory phase`,
                      }),
                      explanation: e.formatMessage({
                        id: `learningBlock.menstrualCycleFertilization.caption.fertilizationTravel`,
                        defaultMessage: `Progesterone makes the endometrium receptive while the fertilized oocyte divides and travels from the uterine tube toward the uterus.`,
                      }),
                    }
                  : t.implantationSucceeded
                    ? {
                        descriptor: e.formatMessage({
                          id: `learningBlock.menstrualCycleFertilization.caption.phase.implantation`,
                          defaultMessage: `Implantation`,
                        }),
                        explanation: e.formatMessage({
                          id: `learningBlock.menstrualCycleFertilization.caption.implantation`,
                          defaultMessage: `The blastocyst implants in the endometrium, and its outer cells release hCG, which maintains the corpus luteum, progesterone, and the uterine lining.`,
                        }),
                      }
                    : t.day <= 23
                      ? {
                          descriptor: e.formatMessage({
                            id: `learningBlock.menstrualCycleFertilization.caption.phase.secretory`,
                            defaultMessage: `Secretory phase`,
                          }),
                          explanation: e.formatMessage({
                            id: `learningBlock.menstrualCycleFertilization.caption.corpusLuteum`,
                            defaultMessage: `The corpus luteum releases progesterone, making the rebuilt endometrium secretory and receptive to implantation.`,
                          }),
                        }
                      : {
                          descriptor: e.formatMessage({
                            id: `learningBlock.menstrualCycleFertilization.caption.phase.lateLuteal`,
                            defaultMessage: `Late luteal phase`,
                          }),
                          explanation: e.formatMessage({
                            id: `learningBlock.menstrualCycleFertilization.caption.noImplantation`,
                            defaultMessage: `Without implantation-derived hCG, the corpus luteum regresses, estrogen and progesterone fall, and the endometrium begins breaking down.`,
                          }),
                        }),
      (G = (e, t) => {
        switch (t) {
          case `shedding`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.lining.shedding`,
              defaultMessage: `The uterine lining is shedding`,
            });
          case `rebuilding`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.lining.rebuilding`,
              defaultMessage: `Estrogen helps rebuild the lining`,
            });
          case `secretory`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.lining.secretory`,
              defaultMessage: `Progesterone supports a thick, secretory lining`,
            });
          case `breakingDown`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.lining.breakingDown`,
              defaultMessage: `Hormone withdrawal starts lining breakdown`,
            });
          case `maintained`:
            return e.formatMessage({
              id: `learningBlock.menstrualCycleFertilization.lining.maintained`,
              defaultMessage: `Pregnancy-support signaling maintains the lining`,
            });
        }
      }),
      (K = ({ text: e, y: t }) =>
        (0, C.jsx)(`foreignObject`, {
          x: 32,
          y: t,
          width: 336,
          height: `24`,
          children: (0, C.jsx)(`div`, {
            className: `flex h-full min-w-0 items-end pb-1 text-xs font-semibold break-words`,
            "data-i18n-role": `section-label`,
            children: e,
          }),
        })),
      (q = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = g(e),
          o = B(r, _(i).phase),
          s = r.formatMessage({
            id: `learningBlock.menstrualCycleFertilization.control.no`,
            defaultMessage: `No`,
          }),
          c = r.formatMessage({
            id: `learningBlock.menstrualCycleFertilization.control.yes`,
            defaultMessage: `Successful`,
          }),
          u = r.formatMessage({
            id: `learningBlock.menstrualCycleFertilization.control.day`,
            defaultMessage: `Cycle day`,
          }),
          d = r.formatMessage({
            id: `learningBlock.menstrualCycleFertilization.control.dayInputAria`,
            defaultMessage: `Cycle day value`,
          }),
          p = r.formatMessage({
            id: `learningBlock.menstrualCycleFertilization.control.scenario`,
            defaultMessage: `Implantation`,
          }),
          m = (e) => {
            (0, S.startTransition)(() => {
              t(
                (t) => g({ ...t, ...e }),
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, C.jsx)(l, {
          children: (0, C.jsx)(f, {
            inputs: [
              {
                variable: u,
                variableFormat: `text`,
                ariaLabel: d,
                min: x.min,
                max: x.max,
                step: x.step,
                value: i.day,
                onChange: (e) => m({ day: e }),
                formatValueForInput: (e) => String(Math.round(e)),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.menstrualCycleFertilization.control.dayAria`,
                    defaultMessage: `Day {day}, {phase}`,
                  },
                  { day: i.day, phase: o },
                ),
              },
              {
                variable: p,
                variableFormat: `text`,
                ariaLabel: p,
                min: 0,
                max: 1,
                step: 1,
                value: +(i.outcome === `successfulImplantation`),
                options: [
                  {
                    value: 0,
                    label: s,
                    ariaLabel: r.formatMessage({
                      id: `learningBlock.menstrualCycleFertilization.control.noFertilizationAria`,
                      defaultMessage: `No implantation`,
                    }),
                  },
                  {
                    value: 1,
                    label: c,
                    ariaLabel: r.formatMessage({
                      id: `learningBlock.menstrualCycleFertilization.control.fertilizationAria`,
                      defaultMessage: `Successful implantation`,
                    }),
                  },
                ],
                onChange: (e) =>
                  m({
                    outcome:
                      e === 1 ? `successfulImplantation` : `noImplantation`,
                  }),
              },
            ],
          }),
        });
      }),
      (J = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = _(e),
          i = W(t, r);
        return (0, C.jsxs)(u, {
          children: [
            (0, C.jsx)(c, { variant: `title`, children: i.descriptor }),
            (0, C.jsx)(c, { children: i.explanation }),
          ],
        });
      }),
      (Y = ({ x: e, state: t, active: n, clipId: r }) => {
        let i = n ? 2.5 : 1.3,
          a = n ? 1 : 0.5,
          o =
            t === `earlyFollicle`
              ? 7
              : t === `growingFollicle`
                ? 10
                : t === `matureFollicle`
                  ? 14
                  : 12;
        return t === `ovulation`
          ? (0, C.jsxs)(`g`, {
              opacity: a,
              children: [
                (0, C.jsx)(`path`, {
                  d: `M ${e - 14} 215 Q ${e - 3} 192 ${e + 8} 213`,
                  fill: `none`,
                  stroke: F.ovaryStrong,
                  strokeWidth: i,
                  strokeLinecap: `round`,
                }),
                (0, C.jsx)(`circle`, {
                  cx: e + 13,
                  cy: 199,
                  r: 6,
                  fill: F.surface,
                  stroke: F.ovaryStrong,
                  strokeWidth: i,
                }),
                (0, C.jsx)(m, {
                  from: { x: e + 5, y: 204 },
                  to: { x: e + 9, y: 201 },
                  variant: `solidAccent`,
                  color: F.ovaryStrong,
                  strokeWidth: 1.5,
                }),
              ],
            })
          : t === `corpusLuteum` ||
              t === `regressingCorpusLuteum` ||
              t === `maintainedCorpusLuteum`
            ? (0, C.jsxs)(`g`, {
                opacity: a,
                transform: `translate(${e} ${j}) scale(${t === `regressingCorpusLuteum` ? 0.65 : 1})`,
                children: [
                  (0, C.jsx)(`path`, {
                    d: `M -13 0 C -17 -10 -7 -17 1 -12 C 9 -19 18 -9 13 0 C 19 8 8 17 0 12 C -9 18 -18 9 -13 0 Z`,
                    fill:
                      t === `maintainedCorpusLuteum`
                        ? `var(--yellow-300, #fde047)`
                        : F.ovary,
                    stroke: F.ovaryStrong,
                    strokeWidth: i,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: `-4`,
                    cy: `-2`,
                    r: `2.4`,
                    fill: F.ovaryStrong,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: `5`,
                    cy: `4`,
                    r: `2`,
                    fill: F.ovaryStrong,
                  }),
                ],
              })
            : (0, C.jsxs)(`g`, {
                opacity: a,
                children: [
                  (0, C.jsx)(`circle`, {
                    cx: e,
                    cy: j,
                    r: o,
                    fill: F.ovary,
                    stroke: F.ovaryStrong,
                    strokeWidth: i,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: e,
                    cy: j,
                    r: Math.max(2.5, o * 0.36),
                    fill: F.surface,
                    stroke: F.ovaryStrong,
                    strokeWidth: 1,
                    clipPath: `url(#${r})`,
                  }),
                ],
              });
      }),
      (X = (e, t) =>
        e === 3
          ? `earlyFollicle`
          : e === 8
            ? `growingFollicle`
            : e === 12
              ? `matureFollicle`
              : e === 14
                ? `ovulation`
                : e <= 23
                  ? `corpusLuteum`
                  : t
                    ? `maintainedCorpusLuteum`
                    : `regressingCorpusLuteum`),
      (Z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = _(e),
          a = (0, S.useId)().replace(/:/g, ``),
          o = t === `thumbnail`,
          s = B(r, i.phase),
          c = U(r, i.ovarianState),
          l = G(r, i.liningState),
          u = r.formatMessage({
            id: `learningBlock.menstrualCycleFertilization.chart.hormones`,
            defaultMessage: `Relative hormone level`,
          }),
          d = r.formatMessage(
            {
              id: `learningBlock.menstrualCycleFertilization.chart.ovaryState`,
              defaultMessage: `Ovary — {state}`,
            },
            { state: c },
          ),
          f = r.formatMessage({
            id: `learningBlock.menstrualCycleFertilization.chart.lining`,
            defaultMessage: `Uterine lining`,
          }),
          p = V(r, `follicular`),
          g = V(r, `luteal`),
          b = (0, S.useMemo)(
            () =>
              I.map((e) => ({
                ...e,
                label: H(r, e.key, o),
                path: z(
                  Array.from({ length: 109 }, (t, n) => {
                    let r = 1 + n * 0.25;
                    return {
                      x: L(r),
                      y: R(v(r, i.implantationSucceeded)[e.key]),
                    };
                  }),
                ),
              })).filter((e) => e.key !== `hcg` || i.implantationSucceeded),
            [r, i.implantationSucceeded, o],
          ),
          x = (0, S.useMemo)(() => {
            let e = Array.from({ length: 109 }, (e, t) => {
              let n = 1 + t * 0.25,
                r = h(n, i.implantationSucceeded);
              return { x: L(n), y: M - (r / 12) * 32 };
            });
            return `${z(e)} L ${D} ${M} L ${E} ${M} Z`;
          }, [i.implantationSucceeded]),
          O = L(i.day),
          k = L(y),
          A = M - (i.liningThickness / 12) * 32,
          j = [3, 8, 12, 14, 18, 23, 27],
          W = r.formatMessage(
            {
              id: `learningBlock.menstrualCycleFertilization.visualizationAria`,
              defaultMessage: `Day {day} of a normalized 28-day cycle: {phase}. {ovarianState}. {liningState}. Hormone levels and endometrial thickness are shown on relative scales.`,
            },
            { day: i.day, phase: s, ovarianState: c, liningState: l },
          );
        return o
          ? (0, C.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center`,
              "data-menstrual-cycle-visualization": `thumbnail`,
              children: (0, C.jsxs)(`svg`, {
                width: `100%`,
                viewBox: `20 35 360 160`,
                role: `img`,
                "aria-label": W,
                className: `block h-auto w-full`,
                children: [
                  (0, C.jsx)(`defs`, {
                    children: (0, C.jsx)(`clipPath`, {
                      id: `${a}-thumbnail-follicle-clip`,
                      children: (0, C.jsx)(`rect`, {
                        x: `0`,
                        y: `0`,
                        width: w,
                        height: T,
                      }),
                    }),
                  }),
                  (0, C.jsx)(`g`, {
                    transform: `translate(0 30) scale(1 0.55)`,
                    "data-thumbnail-track": `hormones`,
                    children: b.map((e) =>
                      (0, C.jsx)(
                        `path`,
                        {
                          d: e.path,
                          fill: `none`,
                          stroke: e.color,
                          strokeWidth: P,
                          strokeDasharray: e.dash,
                          strokeLinecap: `round`,
                          strokeLinejoin: `round`,
                        },
                        e.key,
                      ),
                    ),
                  }),
                  (0, C.jsxs)(`g`, {
                    transform: `translate(0 -68)`,
                    "data-thumbnail-track": `ovary`,
                    children: [
                      j
                        .filter((e) => Math.abs(e - i.day) >= 2.25)
                        .map((e) =>
                          (0, C.jsx)(
                            Y,
                            {
                              x: L(e),
                              state: X(e, i.implantationSucceeded),
                              active: !1,
                              clipId: `${a}-thumbnail-follicle-clip`,
                            },
                            e,
                          ),
                        ),
                      (0, C.jsx)(Y, {
                        x: O,
                        state: i.ovarianState,
                        active: !0,
                        clipId: `${a}-thumbnail-follicle-clip`,
                      }),
                    ],
                  }),
                  (0, C.jsxs)(`g`, {
                    transform: `translate(0 -115)`,
                    "data-thumbnail-track": `endometrium`,
                    children: [
                      (0, C.jsx)(`path`, {
                        d: x,
                        fill: F.lining,
                        fillOpacity: `0.45`,
                        stroke: F.liningStrong,
                        strokeWidth: `2`,
                        strokeLinejoin: `round`,
                      }),
                      (0, C.jsx)(`circle`, {
                        cx: O,
                        cy: A,
                        r: `4`,
                        fill: F.surface,
                        stroke: F.liningStrong,
                        strokeWidth: `2.3`,
                      }),
                    ],
                  }),
                  (0, C.jsx)(m, {
                    from: { x: O, y: 42 },
                    to: { x: O, y: 190 },
                    variant: `guideDashed`,
                    color: F.text,
                    strokeWidth: 1.5,
                    dashArray: `3 4`,
                    opacity: 0.55,
                  }),
                ],
              }),
            })
          : (0, C.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center`,
              "data-menstrual-cycle-visualization": `standard`,
              children: (0, C.jsxs)(`div`, {
                className: [
                  `learning-block-wide-safe-spacing w-full overflow-hidden p-6`,
                  `max-w-[520px]`,
                ].join(` `),
                children: [
                  (0, C.jsx)(`div`, {
                    className: [
                      `flex flex-wrap items-center justify-center gap-x-3 gap-y-2`,
                      `min-h-14 pb-4`,
                    ].join(` `),
                    "aria-hidden": !0,
                    children: b.map((e) =>
                      (0, C.jsxs)(
                        `div`,
                        {
                          className: `flex items-center gap-1 text-xs whitespace-nowrap`,
                          "data-i18n-role": `hormone-label`,
                          children: [
                            (0, C.jsx)(`svg`, {
                              width: `16`,
                              height: `8`,
                              "aria-hidden": !0,
                              children: (0, C.jsx)(m, {
                                from: { x: 0, y: 4 },
                                to: { x: 16, y: 4 },
                                variant: e.dash ? `guideDashed` : `solidAccent`,
                                color: e.color,
                                strokeWidth: P,
                                dashArray: e.dash,
                                opacity: 1,
                              }),
                            }),
                            (0, C.jsx)(`span`, { children: e.label }),
                          ],
                        },
                        e.key,
                      ),
                    ),
                  }),
                  (0, C.jsxs)(`div`, {
                    className: [
                      `mx-[6%] grid min-w-0 items-stretch pb-2`,
                      `min-h-6`,
                    ].join(` `),
                    style: {
                      gridTemplateColumns: `13fr minmax(4px, 1fr) 14fr`,
                    },
                    "aria-hidden": !0,
                    children: [
                      (0, C.jsx)(`div`, {
                        className: `flex min-w-0 items-center justify-center rounded-s-md px-1.5 py-1 text-center text-xs font-semibold break-words`,
                        style: {
                          backgroundColor: `color-mix(in srgb, var(--learning-block-color-primary) 10%, transparent)`,
                        },
                        "data-i18n-role": `ovarian-phase-label`,
                        children: p,
                      }),
                      (0, C.jsx)(`div`, {
                        className: `min-w-1`,
                        style: {
                          backgroundColor: `color-mix(in srgb, var(--learning-block-accent) 20%, transparent)`,
                        },
                      }),
                      (0, C.jsx)(`div`, {
                        className: `flex min-w-0 items-center justify-center rounded-e-md px-1.5 py-1 text-center text-xs font-semibold break-words`,
                        style: {
                          backgroundColor: `color-mix(in srgb, var(--learning-block-color-primary) 10%, transparent)`,
                        },
                        "data-i18n-role": `ovarian-phase-label`,
                        children: g,
                      }),
                    ],
                  }),
                  (0, C.jsxs)(`svg`, {
                    width: `100%`,
                    viewBox: `0 0 ${w} ${T}`,
                    role: `img`,
                    "aria-label": W,
                    className: `block h-auto w-full`,
                    fontFamily: `inherit`,
                    children: [
                      (0, C.jsx)(`defs`, {
                        children: (0, C.jsx)(`clipPath`, {
                          id: `${a}-follicle-clip`,
                          children: (0, C.jsx)(`rect`, {
                            x: `0`,
                            y: `0`,
                            width: w,
                            height: T,
                          }),
                        }),
                      }),
                      (0, C.jsx)(K, { text: u, y: 4 }),
                      b.map((e) =>
                        (0, C.jsx)(
                          `path`,
                          {
                            d: e.path,
                            fill: `none`,
                            stroke: e.color,
                            strokeWidth: P,
                            strokeDasharray: e.dash,
                            strokeLinecap: `round`,
                            strokeLinejoin: `round`,
                          },
                          e.key,
                        ),
                      ),
                      b.map((e, t) => {
                        let n = i.hormones[e.key],
                          r = R(n);
                        return t % 3 == 0
                          ? (0, C.jsx)(
                              `rect`,
                              {
                                "data-hormone-marker": e.key,
                                x: O - 3.5,
                                y: r - 3.5,
                                width: `7`,
                                height: `7`,
                                rx: `1`,
                                fill: F.surface,
                                stroke: e.color,
                                strokeWidth: `2.2`,
                              },
                              e.key,
                            )
                          : (0, C.jsx)(
                              `circle`,
                              {
                                "data-hormone-marker": e.key,
                                cx: O,
                                cy: r,
                                r: `3.8`,
                                fill: F.surface,
                                stroke: e.color,
                                strokeWidth: `2.2`,
                              },
                              e.key,
                            );
                      }),
                      (0, C.jsx)(m, {
                        "data-cycle-cursor": !0,
                        from: { x: O, y: 4 },
                        to: { x: O, y: M },
                        variant: `guideDashed`,
                        color: F.text,
                        strokeWidth: 1.5,
                        dashArray: `3 4`,
                        opacity: 0.55,
                      }),
                      (0, C.jsx)(`circle`, {
                        cx: O,
                        cy: `4`,
                        r: `4.5`,
                        fill: F.text,
                      }),
                      (0, C.jsx)(K, { text: d, y: 164 }),
                      j
                        .filter((e) => Math.abs(e - i.day) >= 2.25)
                        .map((e) =>
                          (0, C.jsx)(
                            Y,
                            {
                              x: L(e),
                              state: X(e, i.implantationSucceeded),
                              active: !1,
                              clipId: `${a}-follicle-clip`,
                            },
                            e,
                          ),
                        ),
                      (0, C.jsx)(`g`, {
                        "data-current-ovarian-state": i.ovarianState,
                        "data-current-ovarian-x": O,
                        children: (0, C.jsx)(Y, {
                          x: O,
                          state: i.ovarianState,
                          active: !0,
                          clipId: `${a}-follicle-clip`,
                        }),
                      }),
                      (0, C.jsx)(K, { text: f, y: 224 }),
                      (0, C.jsx)(`path`, {
                        d: x,
                        fill: F.lining,
                        fillOpacity: `0.45`,
                        stroke: F.liningStrong,
                        strokeWidth: `2`,
                        strokeLinejoin: `round`,
                      }),
                      i.implantationSucceeded && i.day > 21.5
                        ? (0, C.jsxs)(`g`, {
                            "data-implantation-day": y,
                            "data-implantation-x": k,
                            children: [
                              (0, C.jsx)(`foreignObject`, {
                                x: L(16.5),
                                y: 248,
                                width: L(26.5) - L(16.5),
                                height: `24`,
                                children: (0, C.jsx)(`div`, {
                                  className: `flex h-full min-w-0 items-center justify-center text-center text-xs font-semibold break-words`,
                                  style: { color: F.hcg },
                                  "data-i18n-role": `implantation-label`,
                                  children: r.formatMessage({
                                    id: `learningBlock.menstrualCycleFertilization.implantation`,
                                    defaultMessage: `Implantation`,
                                  }),
                                }),
                              }),
                              (0, C.jsx)(`path`, {
                                d: `M ${L(19.5)} 288 Q ${k} 275 ${L(23.5)} 282`,
                                fill: `none`,
                                stroke: F.hcg,
                                strokeWidth: `2`,
                                strokeLinecap: `round`,
                              }),
                              (0, C.jsx)(`circle`, {
                                cx: k,
                                cy: 286,
                                r: `5`,
                                fill: F.hcg,
                                stroke: F.surface,
                                strokeWidth: `2`,
                              }),
                            ],
                          })
                        : null,
                      (0, C.jsx)(`circle`, {
                        "data-current-endometrial-marker": !0,
                        cx: O,
                        cy: A,
                        r: `4`,
                        fill: F.surface,
                        stroke: F.liningStrong,
                        strokeWidth: `2.3`,
                      }),
                      [1, 7, 14, 21, 28].map((e) =>
                        (0, C.jsxs)(
                          `g`,
                          {
                            children: [
                              (0, C.jsx)(m, {
                                from: { x: L(e), y: M },
                                to: { x: L(e), y: 309 },
                                variant: `solidNeutral`,
                                color: F.borderHeavy,
                              }),
                              (0, C.jsx)(`text`, {
                                x: L(e),
                                y: N,
                                textAnchor: `middle`,
                                fill: e === i.day ? F.text : F.textSecondary,
                                className:
                                  e === i.day
                                    ? `text-xs font-semibold`
                                    : `text-xs`,
                                children: e,
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
Q();
export {
  J as MenstrualCycleFertilizationCaption,
  q as MenstrualCycleFertilizationControls,
  Z as MenstrualCycleFertilizationVisualization,
};
//# sourceMappingURL=visualization-c4bc8dcf0b37.js.map
