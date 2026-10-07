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
import { n as p, t as m } from "./svg-arrow-110061980a04.js";
var h;
function g() {
  return (g = e(() => {
    h = (e) =>
      Number.isFinite(e.vectorState) && e.vectorState >= 1
        ? `recombinant`
        : `empty`;
  }))();
}
var _, v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      (_ = i()),
      (v = `var(--learning-block-color-primary)`),
      (y = `var(--learning-block-color-secondary)`),
      (b = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (x = `var(--white)`),
      (S = ({ recombinant: e, active: t }) =>
        (0, _.jsxs)(`svg`, {
          viewBox: `0 0 120 82`,
          className: `h-[52px] w-[126px] max-sm:h-[50px] max-sm:w-[112px]`,
          "aria-hidden": `true`,
          children: [
            (0, _.jsx)(`ellipse`, {
              cx: `60`,
              cy: `43`,
              rx: `40`,
              ry: `30`,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `2`,
              opacity: t ? 0.9 : 0.72,
            }),
            (0, _.jsx)(`path`, {
              d: `M 28 25 C 40 13, 58 11, 76 15`,
              fill: `none`,
              stroke: v,
              strokeWidth: `6`,
              strokeLinecap: `round`,
              opacity: t ? 1 : 0.78,
            }),
            e
              ? (0, _.jsxs)(_.Fragment, {
                  children: [
                    (0, _.jsx)(`path`, {
                      d: `M 44 15 L 49 21 L 54 13 L 59 20 L 64 13`,
                      fill: `none`,
                      stroke: b,
                      strokeWidth: `9`,
                      strokeLinecap: `round`,
                    }),
                    (0, _.jsx)(`path`, {
                      d: `M 43 13 L 49 21 L 55 12 L 61 21 L 67 13`,
                      fill: `none`,
                      stroke: y,
                      strokeWidth: `4`,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                    }),
                  ],
                })
              : (0, _.jsx)(`path`, {
                  d: `M 44 14 L 67 13`,
                  fill: `none`,
                  stroke: v,
                  strokeWidth: `2.5`,
                  strokeLinecap: `round`,
                  opacity: t ? 1 : 0.82,
                }),
          ],
        })),
      (C = () =>
        (0, _.jsx)(`svg`, {
          viewBox: `0 0 24 18`,
          className: `h-3 w-5 shrink-0`,
          "aria-hidden": `true`,
          children: (0, _.jsx)(m, {
            anchor: { x: 12, y: 2 },
            toward: { x: 12, y: 18 },
            size: 1,
            minLength: 13,
            maxLength: 13,
            strokeWidth: 1.8,
            color: `var(--text-tertiary)`,
          }),
        })),
      (w = ({ state: e, selected: n }) => {
        let r = e === `recombinant`,
          i = e === n;
        return (0, _.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center gap-0.5 text-center`,
          children: [
            (0, _.jsx)(`div`, {
              className: `text-token-text-primary min-h-4 text-xs font-semibold`,
              style: i ? { color: r ? y : v } : void 0,
              children: r
                ? (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.recombinantVector`,
                    defaultMessage: `Recombinant vector`,
                  })
                : (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.emptyVector`,
                    defaultMessage: `Empty vector`,
                  }),
            }),
            (0, _.jsx)(S, { recombinant: r, active: i }),
            (0, _.jsx)(`div`, {
              className: `text-token-text-secondary min-h-4 text-xs`,
              children: r
                ? (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.mcsDisrupted`,
                    defaultMessage: `lacZα · MCS + insert`,
                  })
                : (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.mcsIntact`,
                    defaultMessage: `lacZα · MCS intact`,
                  }),
            }),
            (0, _.jsx)(C, {}),
            (0, _.jsxs)(`div`, {
              className: `flex min-h-[22px] items-center justify-center gap-1 text-center text-xs`,
              children: [
                (0, _.jsx)(`span`, {
                  className: `rounded-full border px-1.5 py-0.5 font-semibold`,
                  style: { borderColor: v, color: v },
                  children: `lacZα`,
                }),
                (0, _.jsx)(`span`, {
                  className: `text-token-text-secondary font-semibold`,
                  children: r ? `×` : `+`,
                }),
                (0, _.jsx)(`span`, {
                  className: `text-token-text-secondary border-token-border-default rounded-full border px-1.5 py-0.5`,
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.hostOmega`,
                    defaultMessage: `host ω`,
                  }),
                }),
              ],
            }),
            (0, _.jsx)(`div`, {
              className: `text-token-text-secondary min-h-4 text-xs`,
              children: r
                ? (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.noComplementation`,
                    defaultMessage: `No complementation`,
                  })
                : (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.complementation`,
                    defaultMessage: `α-complementation`,
                  }),
            }),
            (0, _.jsx)(`div`, {
              className: `text-token-text-primary min-h-4 text-xs font-semibold`,
              children: r
                ? (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.xgalNotCleaved`,
                    defaultMessage: `No β-gal · X-gal intact`,
                  })
                : (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.xgalCleaved`,
                    defaultMessage: `Active β-gal · X-gal cleaved`,
                  }),
            }),
            (0, _.jsx)(C, {}),
          ],
        });
      }),
      (T = [
        [37, 19, `blue`],
        [71, 17, `white`],
        [102, 22, `blue`],
        [127, 29, `white`],
        [28, 37, `white`],
        [56, 35, `blue`],
        [86, 37, `white`],
        [112, 46, `blue`],
        [40, 52, `blue`],
        [70, 55, `white`],
        [98, 59, `blue`],
        [133, 54, `white`],
      ]),
      (E = ({ selected: e }) =>
        (0, _.jsxs)(`svg`, {
          viewBox: `0 0 160 76`,
          className: `h-[68px] w-[198px] max-sm:h-[62px] max-sm:w-[178px]`,
          "aria-hidden": `true`,
          children: [
            (0, _.jsx)(`ellipse`, {
              cx: `80`,
              cy: `38`,
              rx: `77`,
              ry: `34`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `1.5`,
            }),
            (0, _.jsx)(`ellipse`, {
              cx: `80`,
              cy: `38`,
              rx: `72`,
              ry: `30`,
              fill: `none`,
              stroke: `var(--border-default)`,
              strokeWidth: `1`,
            }),
            T.map(([t, n, r], i) => {
              let a =
                (e === `empty` && r === `blue`) ||
                (e === `recombinant` && r === `white`);
              return (0, _.jsx)(
                `circle`,
                {
                  cx: t,
                  cy: n,
                  r: a ? 5 : 4,
                  fill: r === `blue` ? v : x,
                  stroke: a ? (r === `blue` ? v : y) : `var(--border-heavy)`,
                  strokeWidth: a ? 1.8 : 1,
                  opacity: a ? 1 : 0.82,
                },
                i,
              );
            }),
          ],
        })),
      (D = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = h(e),
          o = n === `thumbnail`,
          s = i.formatMessage(
            {
              id: `learningBlock.blueWhiteScreening.visualAria`,
              defaultMessage: `Blue-white screening. {outcome}. Both colony types grow on antibiotic-containing agar because they carry a vector; colony color screens for an insert.`,
            },
            {
              outcome:
                a === `empty`
                  ? i.formatMessage({
                      id: `learningBlock.blueWhiteScreening.emptyAria`,
                      defaultMessage: `The empty vector keeps lacZ alpha intact, complements the host omega fragment, cleaves X-gal, and produces blue colonies`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.blueWhiteScreening.recombinantAria`,
                      defaultMessage: `The insert disrupts lacZ alpha, prevents complementation and X-gal cleavage, and produces white candidate-recombinant colonies`,
                    }),
            },
          );
        return o
          ? (0, _.jsxs)(`div`, {
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-1`,
              role: `img`,
              "aria-label": s,
              children: [
                (0, _.jsx)(S, { recombinant: a === `recombinant`, active: !0 }),
                (0, _.jsx)(E, { selected: a }),
              ],
            })
          : (0, _.jsxs)(`div`, {
              className: `text-token-text-primary mx-auto flex h-[326px] w-full max-w-[680px] flex-col items-center justify-center px-6 pb-6 max-sm:h-[340px]`,
              role: `img`,
              "aria-label": s,
              children: [
                (0, _.jsxs)(`div`, {
                  className: `grid w-full grid-cols-2 gap-8 max-sm:gap-2`,
                  children: [
                    (0, _.jsx)(w, { state: `empty`, selected: a }),
                    (0, _.jsx)(w, { state: `recombinant`, selected: a }),
                  ],
                }),
                (0, _.jsxs)(`div`, {
                  className: `flex w-full flex-col items-center`,
                  children: [
                    (0, _.jsx)(E, { selected: a }),
                    (0, _.jsx)(`div`, {
                      className: `text-token-text-secondary mt-0.5 text-center text-xs`,
                      children: (0, _.jsx)(t, {
                        id: `learningBlock.blueWhiteScreening.plateLabel`,
                        defaultMessage: `Antibiotic + IPTG + X-gal agar`,
                      }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (O = ({ values: e, setValues: t }) => {
        let n = r(),
          i = h(e),
          o = n.formatMessage({
            id: `learningBlock.blueWhiteScreening.optionEmpty`,
            defaultMessage: `Empty`,
          }),
          s = n.formatMessage({
            id: `learningBlock.blueWhiteScreening.optionRecombinant`,
            defaultMessage: `With insert`,
          });
        return (0, _.jsx)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.blueWhiteScreening.controlsDescription`,
            defaultMessage: `Choose an empty or recombinant vector to highlight its lacZ alpha, X-gal, and colony-color outcome.`,
          }),
          children: (0, _.jsx)(f, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: i === `empty` ? 0 : 1,
                variable: n.formatMessage({
                  id: `learningBlock.blueWhiteScreening.vectorLabel`,
                  defaultMessage: `Vector`,
                }),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.blueWhiteScreening.vectorAria`,
                  defaultMessage: `Vector state`,
                }),
                options: [
                  {
                    value: 0,
                    label: o,
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.blueWhiteScreening.optionEmptyAria`,
                      defaultMessage: `Empty vector, lacZ alpha intact`,
                    }),
                  },
                  {
                    value: 1,
                    label: s,
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.blueWhiteScreening.optionRecombinantAria`,
                      defaultMessage: `Recombinant vector, lacZ alpha disrupted`,
                    }),
                  },
                ],
                onChange: (e) =>
                  t(
                    { vectorState: +(e >= 1) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        let n = h(e);
        return (0, _.jsx)(u, {
          reserveLines: 2,
          children: (0, _.jsx)(c, {
            content:
              n === `empty`
                ? (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.captionEmpty`,
                    defaultMessage: `Blue colonies: empty-vector transformants`,
                  })
                : (0, _.jsx)(t, {
                    id: `learningBlock.blueWhiteScreening.captionRecombinant`,
                    defaultMessage: `White colonies: candidates; confirm insert and orientation`,
                  }),
          }),
        });
      }));
  }))();
}
A();
export {
  k as BlueWhiteScreeningCaption,
  O as BlueWhiteScreeningControls,
  D as BlueWhiteScreeningVisualization,
};
//# sourceMappingURL=visualization-75ae196a317a.js.map
