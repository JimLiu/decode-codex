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
import { i as d, o as f } from "./format-number-input-b026fe0339b2.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./escape-latex-text-77b4ee5f398b.js";
import { i as v, n as y, r as b, t as x } from "./model-d5476457f411.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (g(),
      d(),
      o(),
      n(),
      s(),
      m(),
      b(),
      (S = i()),
      (C = (e, t = (e, t) => e.toFixed(t), n = (e) => `${e}\\%`) => {
        let r = y(e);
        return `${n(r.percent)}=\\frac{${t(r.highlightedParts, 0)}}{${t(r.totalParts, 0)}}=${t(r.decimal, 2)}`;
      }),
      (w = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, S.jsx)(u, {
          children: (0, S.jsx)(c, {
            content: C(
              e,
              (e, n) =>
                _(
                  t.formatNumber(e, {
                    minimumFractionDigits: n,
                    maximumFractionDigits: n,
                    useGrouping: !1,
                  }),
                ),
              (e) =>
                _(
                  t.formatNumber(e / 100, {
                    style: `percent`,
                    maximumFractionDigits: 0,
                  }),
                ),
            ),
            format: `katex`,
          }),
        });
      }),
      (T = 10),
      (E = 103),
      (D = 32),
      (O = 20),
      (k = 2),
      (A = 31),
      (j = 31),
      (M = 14),
      (N = 2),
      (P = `color-mix(in srgb, var(--text-primary) 4%, var(--bg-primary))`),
      (F = `color-mix(in srgb, var(--text-primary) 7%, var(--bg-primary))`),
      (I = `color-mix(in srgb, var(--text-primary) 18%, transparent)`),
      (L = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (R = (e, t, n, r, i) =>
        Array.from({ length: 100 }, (a, o) => {
          let s = o % T,
            c = Math.floor(o / T);
          return {
            key: `cell-${o}`,
            x: t + s * (r + i),
            y: n + c * (r + i),
            highlighted: o < e,
          };
        })),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = i.formatMessage({
            id: `learningBlock.percentPartWholeProportion.percentOfWhole`,
            defaultMessage: `Percent of the whole`,
          });
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.percentPartWholeProportion.controls`,
            defaultMessage: `The percent slider changes how many of the {total} equal parts are highlighted. The fraction and decimal update to match the same amount.`,
            values: { total: i.formatNumber(100) },
          }),
          children: (0, S.jsx)(`div`, {
            className: `focus-within:outline-token-border-heavy rounded-md focus-within:outline focus-within:outline-2 focus-within:outline-offset-2`,
            children: (0, S.jsx)(h, {
              inputs: [
                p(`percent`, x, o, n, {
                  ariaLabel: s,
                  variable: s,
                  variableFormat: `text`,
                  unit: `%`,
                  editType: a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                }),
              ],
            }),
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = t === `thumbnail`,
          o = n.formatNumber(i.percent),
          s = n.formatNumber(i.highlightedParts),
          c = n.formatNumber(i.totalParts),
          l = n.formatNumber(i.decimal, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          u = n.formatMessage(
            {
              id: `learningBlock.percentPartWholeProportion.visualizationLabel`,
              defaultMessage: `Percent part-whole visualization. {percentCount, plural, one {{percent} percent} other {{percent} percent}} highlights {partsCount, plural, one {{parts} equal part} other {{parts} equal parts}} out of {totalCount, plural, one {{total} equal part} other {{total} equal parts}}. That is {parts} over {total} and decimal {decimal}.`,
            },
            {
              percentCount: f(i.percent, { maximumFractionDigits: 3 }),
              partsCount: f(i.highlightedParts, { maximumFractionDigits: 3 }),
              totalCount: f(i.totalParts, { maximumFractionDigits: 3 }),
              percent: o,
              parts: s,
              total: c,
              decimal: l,
            },
          );
        if (a) {
          let e = R(i.highlightedParts, A, j, M, N);
          return (0, S.jsx)(`div`, {
            role: `img`,
            "aria-label": u,
            className: `grid h-full w-full place-items-center`,
            children: (0, S.jsxs)(`svg`, {
              className: `aspect-square h-full max-h-[220px] w-full max-w-[220px]`,
              viewBox: `0 0 220 220`,
              preserveAspectRatio: `xMidYMid meet`,
              "aria-hidden": !0,
              children: [
                (0, S.jsx)(`rect`, {
                  x: `23`,
                  y: `23`,
                  width: `174`,
                  height: `174`,
                  rx: `12`,
                  fill: P,
                  stroke: I,
                }),
                e.map((e) =>
                  (0, S.jsx)(
                    `rect`,
                    {
                      x: e.x,
                      y: e.y,
                      width: M,
                      height: M,
                      rx: e.highlighted ? `4` : `2`,
                      fill: e.highlighted ? `var(--learning-block-accent)` : F,
                      stroke: L,
                    },
                    e.key,
                  ),
                ),
              ],
            }),
          });
        }
        let d = R(i.highlightedParts, E, D, O, k);
        return (0, S.jsx)(`div`, {
          role: `img`,
          "aria-label": u,
          className: `learning-block-wide-safe-bottom grid h-full w-full place-items-center`,
          children: (0, S.jsxs)(`svg`, {
            className: `h-full max-h-[282px] w-full max-w-[420px]`,
            viewBox: `0 0 420 282`,
            preserveAspectRatio: `xMidYMid meet`,
            "aria-hidden": !0,
            children: [
              (0, S.jsx)(`rect`, {
                x: `94`,
                y: `25`,
                width: `232`,
                height: `232`,
                rx: `12`,
                fill: P,
                stroke: I,
              }),
              d.map((e) =>
                (0, S.jsx)(
                  `rect`,
                  {
                    x: e.x,
                    y: e.y,
                    width: O,
                    height: O,
                    rx: e.highlighted ? `5` : `2`,
                    fill: e.highlighted ? `var(--learning-block-accent)` : F,
                    stroke: L,
                  },
                  e.key,
                ),
              ),
            ],
          }),
        });
      }));
  }))();
}
V();
export {
  w as PercentPartWholeProportionCaption,
  z as PercentPartWholeProportionControls,
  B as PercentPartWholeProportionVisualization,
};
//# sourceMappingURL=visualization-ae21310708de.js.map
