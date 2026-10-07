import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as m,
  n as h,
  t as g,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as y,
  i as b,
  n as x,
  r as S,
  t as C,
} from "./model-e6350a687712.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (n(),
      a(),
      f(),
      l(),
      m(),
      _(),
      b(),
      (w = i()),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-third)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = `color-mix(in srgb, var(--text-secondary) 72%, transparent)`),
      (k = S(`AA`)),
      (A = S(`Aa`)),
      (j = S(`aa`)),
      (M = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (N = (e) => e.toFixed(4)),
      (P = (e, t) =>
        e.formatNumber(t, {
          style: `percent`,
          minimumFractionDigits: 0,
          maximumFractionDigits: t > 0 && t < 0.01 ? 2 : 0,
        })),
      (F = (e, t) =>
        t.allele_frequency_p === 0
          ? e.formatMessage({
              id: `learningBlock.hardyWeinberg.caption.onlyLowercase`,
              defaultMessage: `Only allele a remains, so every genotype is aa`,
            })
          : t.q === 0
            ? e.formatMessage({
                id: `learningBlock.hardyWeinberg.caption.onlyUppercase`,
                defaultMessage: `Only allele A remains, so every genotype is AA`,
              })
            : Math.abs(t.allele_frequency_p - 0.5) < 0.005
              ? e.formatMessage({
                  id: `learningBlock.hardyWeinberg.caption.equal`,
                  defaultMessage: `Heterozygosity peaks when p and q are equal`,
                })
              : t.allele_frequency_p <= 0.15
                ? e.formatMessage({
                    id: `learningBlock.hardyWeinberg.caption.rareA`,
                    defaultMessage: `Rare allele A occurs mainly in Aa, not AA`,
                  })
                : t.q <= 0.15
                  ? e.formatMessage({
                      id: `learningBlock.hardyWeinberg.caption.rarea`,
                      defaultMessage: `Rare allele a occurs mainly in Aa, not aa`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.hardyWeinberg.caption.baseline`,
                      defaultMessage: `The three expected genotype proportions sum to one`,
                    })),
      (I = ({ values: e }) => {
        let t = r(),
          n = x(e);
        return (0, w.jsxs)(c, {
          children: [
            (0, w.jsx)(o, {
              format: `katex`,
              content: `${N(n.aaDominant)}+${N(n.heterozygous)}+${N(n.aaRecessive)}\\approx${N(n.total)}`,
            }),
            (0, w.jsx)(o, { content: F(t, n) }),
          ],
        });
      }),
      (L = ({ values: e, setValues: n }) => {
        let i = r(),
          a = y(e);
        return (0, w.jsx)(s, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.hardyWeinberg.controls.description`,
            defaultMessage: `Adjust the frequency of allele A. The complementary allele frequency and the three expected Hardy-Weinberg genotype proportions update together.`,
          }),
          children: (0, w.jsx)(p, {
            inputs: [
              d(`allele_frequency_p`, C, a, n, {
                variable: `p`,
                variableFormat: `katex`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.hardyWeinberg.controls.p`,
                  defaultMessage: `Frequency of allele A`,
                }),
                ariaValueText: M(i, a.allele_frequency_p),
              }),
            ],
          }),
        });
      }),
      (R = ({ latex: e, color: t, value: n }) =>
        (0, w.jsxs)(`div`, {
          className: `border-token-border-light flex min-w-0 items-center justify-center gap-1 border px-1 py-0.5 text-xs`,
          children: [
            (0, w.jsx)(u, { latex: e, style: { color: t } }),
            (0, w.jsx)(`span`, {
              className: `text-token-text-secondary`,
              children: n,
            }),
          ],
        })),
      (z = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = n === `thumbnail`,
          o = x(e),
          s = o.allele_frequency_p,
          c = [
            {
              from: { x: s, y: 0 },
              to: { x: s, y: 1 },
              kind: `guide`,
              stroke: O,
              strokeWidth: a ? 2.5 : 1.2,
              strokeDasharray: a ? `3 2` : `4 4`,
            },
          ],
          l = i.formatMessage(
            {
              id: `learningBlock.hardyWeinberg.visualization.aria`,
              defaultMessage: `Hardy-Weinberg genotype-frequency plot for random mating. Allele A frequency p is {p}, allele a frequency q is {q}. Expected AA is {AA}, Aa is {Aa}, and aa is {aa}; the three proportions sum to one. Aa has two equal pq contributions.`,
            },
            {
              p: M(i, s),
              q: M(i, o.q),
              AA: P(i, o.aaDominant),
              Aa: P(i, o.heterozygous),
              aa: P(i, o.aaRecessive),
            },
          ),
          d = (0, w.jsx)(g, {
            ...v(n),
            canvasSize: a ? void 0 : { width: 360, height: 210, padding: 0 },
            viewport: {
              mode: `bounds`,
              bounds: a
                ? { xMin: -0.05, xMax: 1.05, yMin: -0.42, yMax: 1.08 }
                : { xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `AA`,
                kind: `polyline`,
                points: k,
                stroke: T,
                strokeWidth: a ? 7 : 2.4,
              },
              {
                id: `Aa`,
                kind: `polyline`,
                points: A,
                stroke: E,
                strokeWidth: a ? 7 : 2.7,
              },
              {
                id: `aa`,
                kind: `polyline`,
                points: j,
                stroke: D,
                strokeWidth: a ? 7 : 2.4,
              },
            ],
            segments: c,
            points: [
              {
                x: s,
                y: o.aaDominant,
                appearance: {
                  fill: T,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.3,
                  radius: a ? 5 : 3.5,
                },
              },
              {
                x: s,
                y: o.heterozygous,
                appearance: {
                  fill: E,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.3,
                  radius: a ? 5 : 3.5,
                },
              },
              {
                x: s,
                y: o.aaRecessive,
                appearance: {
                  fill: D,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: 1.3,
                  radius: a ? 5 : 3.5,
                },
              },
            ],
            legend: a
              ? void 0
              : [
                  { label: `AA (p²)`, stroke: T, strokeWidth: 2.4 },
                  { label: `Aa (2pq)`, stroke: E, strokeWidth: 2.7 },
                  { label: `aa (q²)`, stroke: D, strokeWidth: 2.4 },
                ],
            ariaLabel: l,
            showCoordinateTooltip: !1,
          });
        return a
          ? (0, w.jsxs)(`div`, {
              className: `text-token-text-primary relative size-full`,
              children: [
                d,
                (0, w.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `pointer-events-none absolute bottom-1 left-1/2 grid h-6 w-10 -translate-x-1/2 grid-cols-2 gap-px`,
                  children: [
                    (0, w.jsx)(`span`, {
                      style: { backgroundColor: T, opacity: 0.85 },
                    }),
                    (0, w.jsx)(`span`, {
                      style: { backgroundColor: E, opacity: 0.85 },
                    }),
                    (0, w.jsx)(`span`, {
                      style: { backgroundColor: E, opacity: 0.85 },
                    }),
                    (0, w.jsx)(`span`, {
                      style: { backgroundColor: D, opacity: 0.85 },
                    }),
                  ],
                }),
              ],
            })
          : (0, w.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col`,
              children: [
                (0, w.jsxs)(h, {
                  className: `text-token-text-secondary flex flex-col gap-1 text-xs`,
                  children: [
                    (0, w.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, w.jsx)(t, {
                        id: `learningBlock.hardyWeinberg.visualization.expected`,
                        defaultMessage: `Expected genotype frequency · random mating`,
                      }),
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `flex items-center justify-between gap-2`,
                      children: [
                        (0, w.jsxs)(`span`, { children: [`q = `, M(i, 1)] }),
                        (0, w.jsxs)(`span`, { children: [`q = `, M(i, o.q)] }),
                        (0, w.jsxs)(`span`, { children: [`q = `, M(i, 0)] }),
                      ],
                    }),
                  ],
                }),
                d,
                (0, w.jsxs)(h, {
                  className: `text-token-text-secondary -mt-1 flex items-center justify-between gap-2 text-xs`,
                  children: [
                    (0, w.jsxs)(`span`, { children: [`p = `, M(i, 0)] }),
                    (0, w.jsxs)(`span`, { children: [`p = `, M(i, s)] }),
                    (0, w.jsxs)(`span`, { children: [`p = `, M(i, 1)] }),
                  ],
                }),
                (0, w.jsx)(h, {
                  className: `mt-2 text-xs`,
                  children: (0, w.jsxs)(`div`, {
                    className: `grid gap-x-2 gap-y-1`,
                    style: {
                      gridTemplateColumns: `auto minmax(0,1fr) minmax(0,1fr)`,
                    },
                    children: [
                      (0, w.jsx)(`span`, {
                        className: `text-token-text-secondary`,
                        children: (0, w.jsx)(t, {
                          id: `learningBlock.hardyWeinberg.visualization.gametes`,
                          defaultMessage: `Gametes`,
                        }),
                      }),
                      (0, w.jsxs)(`span`, {
                        className: `flex min-w-0 items-center justify-center gap-1`,
                        children: [
                          (0, w.jsx)(u, { latex: `A\\;(p)` }),
                          (0, w.jsxs)(`span`, { children: [`= `, M(i, s)] }),
                        ],
                      }),
                      (0, w.jsxs)(`span`, {
                        className: `flex min-w-0 items-center justify-center gap-1`,
                        children: [
                          (0, w.jsx)(u, { latex: `a\\;(q)` }),
                          (0, w.jsxs)(`span`, { children: [`= `, M(i, o.q)] }),
                        ],
                      }),
                      (0, w.jsx)(u, { latex: `A(p)` }),
                      (0, w.jsx)(R, {
                        latex: `AA(p^2)`,
                        color: T,
                        value: P(i, o.aaDominant),
                      }),
                      (0, w.jsx)(R, {
                        latex: `Aa(pq)`,
                        color: E,
                        value: P(i, o.pq),
                      }),
                      (0, w.jsx)(u, { latex: `a(q)` }),
                      (0, w.jsx)(R, {
                        latex: `Aa(pq)`,
                        color: E,
                        value: P(i, o.pq),
                      }),
                      (0, w.jsx)(R, {
                        latex: `aa(q^2)`,
                        color: D,
                        value: P(i, o.aaRecessive),
                      }),
                    ],
                  }),
                }),
              ],
            });
      }));
  }))();
}
B();
export {
  I as HardyWeinbergCaption,
  L as HardyWeinbergControls,
  z as HardyWeinbergVisualization,
};
//# sourceMappingURL=visualization-87222c0718e0.js.map
