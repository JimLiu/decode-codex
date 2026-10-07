import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as y, r as b, t as x } from "./button-a9047f567576.js";
import {
  n as S,
  t as C,
} from "./use-learning-block-wide-layout-e19667543b03.js";
var w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((w = 4294967295),
      (T = [0.1, 0.5, 0.9]),
      (E = (e) =>
        T.reduce((t, n) => (Math.abs(n - e) < Math.abs(t - e) ? n : t))),
      (D = (e) =>
        Number.isFinite(e) ? Math.min(w, Math.max(0, Math.round(e))) : 0),
      (O = (e) => ({
        startingFrequency: E(
          Number.isFinite(e.startingFrequency) ? e.startingFrequency : 0.5,
        ),
        sampleIndex: D(e.sampleIndex),
      })),
      (k = (e) => {
        let t = D(e);
        return t === 4294967295 ? 0 : t + 1;
      }),
      (A = (e) => {
        let t = e >>> 0;
        return () => {
          t += 1831565813;
          let e = t;
          return (
            (e = Math.imul(e ^ (e >>> 15), e | 1)),
            (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
            ((e ^ (e >>> 14)) >>> 0) / 4294967296
          );
        };
      }),
      (j = ({
        startingFrequency: e,
        populationSize: t,
        generations: n,
        random: r,
      }) => {
        let i = t * 2,
          a = e,
          o = [{ x: 0, y: a }];
        for (let e = 1; e <= n; e += 1) {
          if (a > 0 && a < 1) {
            let e = 0;
            for (let t = 0; t < i; t += 1) r() < a && (e += 1);
            a = e / i;
          }
          o.push({ x: e, y: a });
        }
        return o;
      }),
      (M = (e) => {
        let t = 0,
          n = 0;
        for (let r of e) {
          let e = r[r.length - 1]?.y;
          (e === 0 && (t += 1), e === 1 && (n += 1));
        }
        return { loss: t, fixation: n, variable: e.length - t - n };
      }),
      (N = (e) => {
        let { startingFrequency: t, sampleIndex: n } = O(e),
          r = `${t}:${n}`,
          i = P.get(r);
        if (i) return i;
        let a =
            (Math.imul(n + 1, 2654435761) ^
              Math.imul(Math.round(t * 10), 2246822507)) >>>
            0,
          o = (e, n) =>
            Array.from({ length: 9 }, (r, i) =>
              j({
                startingFrequency: t,
                populationSize: e,
                generations: 80,
                random: A(a ^ n ^ Math.imul(i + 1, 668265261)),
              }),
            ),
          s = o(20, 2769414579),
          c = o(200, 1675113877),
          l = {
            startingFrequency: t,
            small: s,
            large: c,
            smallOutcomes: M(s),
            largeOutcomes: M(c),
          };
        if ((P.set(r, l), P.size > 16)) {
          let e = P.keys().next().value;
          e !== void 0 && P.delete(e);
        }
        return l;
      }),
      (P = new Map()));
  }))();
}
var I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    (s(),
      (I = i()),
      n(),
      c(),
      b(),
      f(),
      h(),
      _(),
      C(),
      F(),
      (L = a()),
      (R = t({
        smallPopulation: {
          id: `learning-blocks.genetic-drift.small-population`,
          defaultMessage: `Small · N = {size}`,
        },
        largePopulation: {
          id: `learning-blocks.genetic-drift.large-population`,
          defaultMessage: `Large · N = {size}`,
        },
        generation: {
          id: `learning-blocks.genetic-drift.generation-axis`,
          defaultMessage: `Generation`,
        },
        alleleFrequency: {
          id: `learning-blocks.genetic-drift.allele-frequency-axis`,
          defaultMessage: `Neutral allele frequency`,
        },
        endpoints: {
          id: `learning-blocks.genetic-drift.endpoints`,
          defaultMessage: `1 fixed · 0 lost`,
        },
        sampledCopies: {
          id: `learning-blocks.genetic-drift.sampled-copies`,
          defaultMessage: `{copies} copies sampled / gen`,
        },
        startFrequency: {
          id: `learning-blocks.genetic-drift.start-frequency-control`,
          defaultMessage: `Starting frequency`,
        },
        startFrequencyAria: {
          id: `learning-blocks.genetic-drift.start-frequency-control-aria`,
          defaultMessage: `Shared starting allele frequency`,
        },
        newSample: {
          id: `learning-blocks.genetic-drift.new-sample`,
          defaultMessage: `Sample new populations`,
        },
        visualAria: {
          id: `learning-blocks.genetic-drift.visual-aria`,
          defaultMessage: `Neutral genetic drift over {generations, number} generations. {replicates, plural, one {# small population samples} other {# small populations sample}} {smallCopies, number} allele copies each generation, and {replicates, plural, one {# large population samples} other {# large populations sample}} {largeCopies, number} allele copies; all start at frequency {frequency}. In the small populations, {smallLoss, plural, one {# population has lost the allele} other {# populations have lost the allele}}, {smallFixation, plural, one {# population has reached fixation} other {# populations have reached fixation}}, and {smallVariable, plural, one {# population still has both alleles} other {# populations still have both alleles}}; in the large populations, {largeLoss, plural, one {# population has lost the allele} other {# populations have lost the allele}}, {largeFixation, plural, one {# population has reached fixation} other {# populations have reached fixation}}, and {largeVariable, plural, one {# population still has both alleles} other {# populations still have both alleles}}.`,
        },
        caption: {
          id: `learning-blocks.genetic-drift.caption`,
          defaultMessage: `Small: {smallLoss} lost, {smallFixation} fixed · Large: {largeLoss} lost, {largeFixation} fixed`,
        },
        thumbnailSmall: {
          id: `learning-blocks.genetic-drift.thumbnail-small`,
          defaultMessage: `Small`,
        },
        thumbnailLarge: {
          id: `learning-blocks.genetic-drift.thumbnail-large`,
          defaultMessage: `Large`,
        },
      })),
      (z = p([
        { value: 0.1, label: `0.1` },
        { value: 0.5, label: `0.5` },
        { value: 0.9, label: `0.9` },
      ])),
      (B = [
        `var(--learning-block-accent)`,
        `color-mix(in srgb, var(--learning-block-color-primary) 78%, var(--text-primary))`,
        `color-mix(in srgb, var(--learning-block-color-secondary) 78%, var(--text-primary))`,
        `color-mix(in srgb, var(--learning-block-color-companion) 78%, var(--text-primary))`,
        `color-mix(in srgb, var(--learning-block-color-third) 76%, var(--text-primary))`,
        `color-mix(in srgb, var(--learning-block-color-fourth) 74%, var(--text-primary))`,
      ]),
      (V = (e, t) =>
        e.map((e, n) => ({
          kind: `polyline`,
          id: `population-${n}`,
          points: e,
          stroke: B[n % B.length],
          strokeWidth: t ? 2.8 : 2.1,
          opacity: t ? 0.95 : 0.92,
        }))),
      (H = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = (0, I.useMemo)(() => N(e), [e]),
          a = t === `thumbnail`,
          { isWideLayout: o, visualizationRef: s } = S({
            disabled: a,
            minWidth: 448,
          }),
          c = a ? i.small.filter((e, t) => t % 2 == 0) : i.small,
          l = a ? i.large.filter((e, t) => t % 2 == 0) : i.large,
          u = a ? M(c) : i.smallOutcomes,
          d = a ? M(l) : i.largeOutcomes,
          f = n.formatMessage(R.visualAria, {
            generations: 80,
            replicates: c.length,
            smallCopies: 40,
            largeCopies: 400,
            frequency: n.formatNumber(i.startingFrequency, {
              maximumFractionDigits: 1,
            }),
            smallLoss: u.loss,
            smallFixation: u.fixation,
            smallVariable: u.variable,
            largeLoss: d.loss,
            largeFixation: d.fixation,
            largeVariable: d.variable,
          }),
          p = {
            mode: `bounds`,
            bounds: { xMin: -2, xMax: 82, yMin: -0.06, yMax: 1.06 },
            paddingUnits: 0,
            equalScale: !1,
          },
          m = { width: a ? 120 : 320, height: a ? 38 : 140, padding: 0 };
        return (0, L.jsxs)(`div`, {
          ref: s,
          className: `text-token-text-primary w-full min-w-0`,
          "data-learning-block-wide-width": `full`,
          role: `img`,
          "aria-label": f,
          children: [
            a
              ? null
              : (0, L.jsxs)(`div`, {
                  className: `mb-1 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5`,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: n.formatMessage(R.alleleFrequency),
                    }),
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: n.formatMessage(R.endpoints),
                    }),
                  ],
                }),
            (0, L.jsx)(`div`, {
              className: a
                ? `grid grid-cols-1 gap-0`
                : o
                  ? `grid grid-cols-2 gap-5`
                  : `grid grid-cols-1 gap-3`,
              children: [
                {
                  key: `small`,
                  title: n.formatMessage(R.smallPopulation, { size: 20 }),
                  thumbnailTitle: n.formatMessage(R.thumbnailSmall),
                  trajectories: c,
                  copies: 40,
                },
                {
                  key: `large`,
                  title: n.formatMessage(R.largePopulation, { size: 200 }),
                  thumbnailTitle: n.formatMessage(R.thumbnailLarge),
                  trajectories: l,
                  copies: 400,
                },
              ].map(
                ({
                  key: e,
                  title: r,
                  thumbnailTitle: i,
                  trajectories: o,
                  copies: s,
                }) =>
                  (0, L.jsxs)(
                    `section`,
                    {
                      className: `min-w-0`,
                      children: [
                        a
                          ? (0, L.jsx)(`div`, {
                              className: `text-token-text-secondary text-xs font-semibold`,
                              children: i,
                            })
                          : (0, L.jsxs)(`div`, {
                              className: `mb-1 flex min-h-5 flex-wrap items-baseline justify-between gap-x-2`,
                              children: [
                                (0, L.jsx)(`span`, {
                                  className: `text-token-text-primary text-xs font-semibold`,
                                  children: r,
                                }),
                                (0, L.jsx)(`span`, {
                                  className: `text-token-text-tertiary text-xs`,
                                  children: n.formatMessage(R.sampledCopies, {
                                    copies: s,
                                  }),
                                }),
                              ],
                            }),
                        (0, L.jsx)(v, {
                          canvasSize: m,
                          viewport: p,
                          series: V(o, a),
                          showAxisLabels: !1,
                          showCoordinateTooltip: !1,
                          presentationMode: t,
                          ariaLabel: r,
                        }),
                        a
                          ? null
                          : (0, L.jsxs)(`div`, {
                              className: `text-token-text-tertiary mt-0.5 flex justify-between text-xs`,
                              children: [
                                (0, L.jsx)(`span`, { children: `0` }),
                                (0, L.jsx)(`span`, {
                                  children: n.formatNumber(80),
                                }),
                              ],
                            }),
                      ],
                    },
                    e,
                  ),
              ),
            }),
            a
              ? null
              : (0, L.jsx)(`div`, {
                  className: `text-token-text-secondary text-center text-xs font-semibold`,
                  children: n.formatMessage(R.generation),
                }),
          ],
        });
      }),
      (U = ({ values: e, setValues: t }) => {
        let n = r(),
          i = O(e),
          a = (0, I.useMemo)(
            () =>
              z.map((e) => ({
                ...e,
                label: n.formatNumber(e.value, { maximumFractionDigits: 1 }),
              })),
            [n],
          );
        return (0, L.jsxs)(u, {
          children: [
            (0, L.jsx)(g, {
              inputs: [
                m(
                  `startingFrequency`,
                  { min: 0.1, max: 0.9, step: 0.4 },
                  e,
                  t,
                  {
                    value: i.startingFrequency,
                    variable: n.formatMessage(R.startFrequency),
                    options: a,
                    optionLabelFormat: `text`,
                    ariaLabel: n.formatMessage(R.startFrequencyAria),
                    mapValue: (e) => e,
                  },
                ),
              ],
            }),
            (0, L.jsx)(y, {
              children: (0, L.jsx)(x, {
                onClick: () =>
                  t(
                    (e) => ({ ...e, sampleIndex: k(e.sampleIndex) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
                children: n.formatMessage(R.newSample),
              }),
            }),
          ],
        });
      }),
      (W = ({ values: e }) => {
        let t = r(),
          n = N(e);
        return (0, L.jsx)(d, {
          children: (0, L.jsx)(l, {
            children: t.formatMessage(R.caption, {
              smallLoss: n.smallOutcomes.loss,
              smallFixation: n.smallOutcomes.fixation,
              largeLoss: n.largeOutcomes.loss,
              largeFixation: n.largeOutcomes.fixation,
            }),
          }),
        });
      }));
  }))();
}
G();
export { W as Caption, U as Controls, H as Visualization };
//# sourceMappingURL=visualization-660741b67f36.js.map
