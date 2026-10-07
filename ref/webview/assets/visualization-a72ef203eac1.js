import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { n as f, t as p } from "./svg-arrow-110061980a04.js";
import { n as m, t as h } from "./type-1aff40f97e6c.js";
var g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (h(),
      (g = m.parameters),
      (_ = g.gross_primary_productivity.min),
      (v = g.gross_primary_productivity.max),
      (y = g.autotrophic_respiration.min),
      (b = g.autotrophic_respiration.max),
      (x = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (S = (e) => {
        let t = x(
            e.gross_primary_productivity,
            _,
            v,
            g.gross_primary_productivity.defaultValue,
          ),
          n = x(
            e.autotrophic_respiration,
            y,
            Math.min(b, t),
            g.autotrophic_respiration.defaultValue,
          );
        return {
          gpp: t,
          respiration: n,
          npp: t - n,
          gppFraction: t / v,
          respirationFraction: n / v,
          nppFraction: (t - n) / v,
        };
      }),
      (C = (e) =>
        Number.isInteger(e) ? String(e) : e.toFixed(1).replace(/\.0$/, ``)));
  }))();
}
var T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (n(),
      a(),
      u(),
      f(),
      w(),
      (T = i()),
      (E = `g C m⁻² yr⁻¹`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-third)`),
      (k = `var(--learning-block-color-companion)`),
      (A = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = S(e),
          o = n === `thumbnail`,
          s = i.formatMessage(
            {
              id: `learningBlock.gppVsNpp.visual.aria`,
              defaultMessage: `Gross primary productivity is {gppCount, plural, one {{gpp} gram} other {{gpp} grams}} of carbon per square metre per year. Producer respiration uses {respiration}, leaving {npp} as net primary productivity for new biomass, herbivores, and decomposers.`,
            },
            {
              gpp: C(a.gpp),
              gppCount: a.gpp,
              respiration: C(a.respiration),
              npp: C(a.npp),
            },
          );
        return (0, T.jsxs)(`div`, {
          "aria-label": s,
          className: `text-token-text-primary relative mx-auto w-full max-w-[720px]`,
          role: `img`,
          style: { height: o ? 130 : 200 },
          children: [
            (0, T.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              viewBox: `0 0 720 270`,
              children: [
                (0, T.jsx)(`circle`, {
                  cx: `86`,
                  cy: `64`,
                  fill: `var(--yellow-400)`,
                  r: `24`,
                }),
                [0, 45, 90, 135, 180, 225, 270, 315].map((e) => {
                  let t = (e * Math.PI) / 180,
                    n = 86 + Math.cos(t) * 31,
                    r = 64 + Math.sin(t) * 31,
                    i = 86 + Math.cos(t) * 40,
                    a = 64 + Math.sin(t) * 40;
                  return (0, T.jsx)(
                    `line`,
                    {
                      stroke: `var(--yellow-400)`,
                      strokeLinecap: `round`,
                      strokeWidth: `4`,
                      x1: n,
                      x2: i,
                      y1: r,
                      y2: a,
                    },
                    e,
                  );
                }),
                (0, T.jsx)(p, {
                  anchor: { x: 140, y: 84 },
                  color: D,
                  maxLength: 186,
                  minLength: 46,
                  size: a.gppFraction,
                  strokeWidth: Math.max(4, a.gppFraction * 16),
                  toward: { x: 344, y: 128 },
                }),
                (0, T.jsx)(`path`, {
                  d: `M359 172 C354 149 355 120 359 92 C364 119 365 150 362 172 Z`,
                  fill: `var(--learning-block-color-companion)`,
                }),
                (0, T.jsx)(`path`, {
                  d: `M358 125 C319 126 302 102 307 70 C341 67 360 90 358 125 Z`,
                  fill: `var(--green-400)`,
                }),
                (0, T.jsx)(`path`, {
                  d: `M361 141 C402 135 423 111 419 79 C384 77 361 99 361 141 Z`,
                  fill: `var(--green-400)`,
                }),
                (0, T.jsx)(`path`, {
                  d: `M359 154 C331 155 315 141 315 119 C342 114 359 130 359 154 Z`,
                  fill: `var(--green-300)`,
                }),
                (0, T.jsx)(`path`, {
                  d: `M361 163 C388 163 401 149 401 130 C377 124 362 140 361 163 Z`,
                  fill: `var(--green-300)`,
                }),
                (0, T.jsx)(p, {
                  anchor: { x: 332, y: 177 },
                  color: O,
                  maxLength: 172,
                  minLength: 24,
                  size: a.respirationFraction,
                  strokeWidth: Math.max(3, a.respirationFraction * 16),
                  toward: { x: 160, y: 233 },
                }),
                (0, T.jsx)(p, {
                  anchor: { x: 388, y: 177 },
                  color: k,
                  maxLength: 188,
                  minLength: 30,
                  size: a.nppFraction,
                  strokeWidth: Math.max(3, a.nppFraction * 16),
                  toward: { x: 615, y: 228 },
                }),
              ],
            }),
            (0, T.jsx)(`div`, {
              className: `text-token-text-secondary absolute text-xs font-semibold`,
              style: { left: 24, top: 2 },
              children: (0, T.jsx)(t, {
                defaultMessage: `Sunlight`,
                id: `learningBlock.gppVsNpp.sunlight`,
              }),
            }),
            (0, T.jsxs)(`div`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { left: `27%`, maxWidth: `38%`, top: 2 },
              children: [
                (0, T.jsxs)(`span`, {
                  className: `text-token-text-primary font-semibold`,
                  children: [`GPP `, C(a.gpp)],
                }),
                !o &&
                  (0, T.jsxs)(`span`, {
                    className: `ml-1`,
                    children: [
                      ` `,
                      (0, T.jsx)(t, {
                        defaultMessage: `photosynthesis`,
                        id: `learningBlock.gppVsNpp.photosynthesis`,
                      }),
                    ],
                  }),
              ],
            }),
            (0, T.jsxs)(`div`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { bottom: 20, left: 24, maxWidth: `38%` },
              children: [
                (0, T.jsxs)(`div`, {
                  className: `text-token-text-primary font-semibold`,
                  children: [`Rₐ `, C(a.respiration)],
                }),
                !o &&
                  (0, T.jsx)(t, {
                    defaultMessage: `producer respiration`,
                    id: `learningBlock.gppVsNpp.respiration`,
                  }),
              ],
            }),
            (0, T.jsxs)(`div`, {
              className: `text-token-text-secondary absolute text-right text-xs`,
              style: { bottom: 20, maxWidth: `46%`, right: 24 },
              children: [
                (0, T.jsxs)(`div`, {
                  className: `text-token-text-primary font-semibold`,
                  children: [`NPP `, C(a.npp)],
                }),
                !o &&
                  (0, T.jsx)(t, {
                    defaultMessage: `new biomass → herbivores & decomposers`,
                    id: `learningBlock.gppVsNpp.biomass`,
                  }),
              ],
            }),
          ],
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let n = r(),
          i = S(e),
          a = n.formatMessage({
            id: `learningBlock.gppVsNpp.controls.gpp`,
            defaultMessage: `GPP`,
          }),
          o = n.formatMessage({
            id: `learningBlock.gppVsNpp.controls.respiration`,
            defaultMessage: `Rₐ`,
          });
        return (0, T.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.gppVsNpp.controls.instructions`,
            defaultMessage: `Adjust gross primary productivity or producer respiration to compare the production left as new biomass.`,
          }),
          children: (0, T.jsx)(d, {
            inputs: [
              l(
                `gross_primary_productivity`,
                { min: _, max: v, step: 10, variable: a, unit: E },
                e,
                t,
                {
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.gppVsNpp.controls.gpp.aria`,
                    defaultMessage: `Gross primary productivity`,
                  }),
                  value: i.gpp,
                },
              ),
              l(
                `autotrophic_respiration`,
                {
                  min: y,
                  max: Math.min(b, i.gpp),
                  step: 5,
                  variable: o,
                  unit: E,
                },
                e,
                t,
                {
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.gppVsNpp.controls.respiration.aria`,
                    defaultMessage: `Autotrophic respiration`,
                  }),
                  value: i.respiration,
                },
              ),
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = S(e);
        return (0, T.jsx)(c, {
          children: (0, T.jsx)(o, {
            content: `\\mathrm{NPP}=${C(t.gpp)}-${C(t.respiration)}=${C(t.npp)}\\;\\mathrm{g\\,C\\,m^{-2}\\,yr^{-1}}`,
            format: `katex`,
          }),
        });
      }));
  }))();
}
N();
export {
  M as GppVsNppCaption,
  j as GppVsNppControls,
  A as GppVsNppVisualization,
};
//# sourceMappingURL=visualization-a72ef203eac1.js.map
