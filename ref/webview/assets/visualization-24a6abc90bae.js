import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as g, t as _ } from "./type-19661ffd37c1.js";
var v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (_(),
      (v = [
        [0, 4],
        [5, 9],
        [10, 14],
        [15, 19],
        [20, 24],
        [25, 29],
        [30, 34],
        [35, 39],
        [40, 44],
        [45, 49],
        [50, 54],
        [55, 59],
        [60, 64],
        [65, 69],
        [70, 74],
        [75, 79],
        [80, 84],
        [85, 89],
        [90, null],
      ]),
      (y = {
        expansive: [
          [7.4, 7.2],
          [6.8, 6.7],
          [6.2, 6.1],
          [5.6, 5.5],
          [5.1, 5],
          [4.6, 4.5],
          [4.1, 4],
          [3.7, 3.6],
          [3.3, 3.2],
          [2.9, 2.8],
          [2.5, 2.4],
          [2.1, 2],
          [1.7, 1.7],
          [1.4, 1.5],
          [1.1, 1.2],
          [0.8, 0.9],
          [0.5, 0.7],
          [0.3, 0.4],
          [0.1, 0.2],
        ],
        stationary: [
          [3.1, 3],
          [3.2, 3.1],
          [3.3, 3.2],
          [3.3, 3.3],
          [3.4, 3.4],
          [3.5, 3.5],
          [3.5, 3.5],
          [3.4, 3.5],
          [3.3, 3.4],
          [3.2, 3.3],
          [3.1, 3.2],
          [3, 3.1],
          [2.8, 3],
          [2.5, 2.8],
          [2.2, 2.5],
          [1.8, 2.2],
          [1.3, 1.8],
          [0.8, 1.3],
          [0.4, 0.7],
        ],
        constrictive: [
          [1.8, 1.7],
          [1.9, 1.8],
          [2, 1.9],
          [2.1, 2],
          [2.3, 2.2],
          [2.5, 2.4],
          [2.8, 2.7],
          [3.1, 3],
          [3.5, 3.4],
          [3.8, 3.8],
          [3.9, 4],
          [3.8, 4],
          [3.6, 3.9],
          [3.5, 3.9],
          [3.2, 3.7],
          [2.8, 3.4],
          [2.3, 3],
          [1.7, 2.4],
          [1, 1.6],
        ],
      }),
      (b = (e) =>
        e === `expansive` || e === `stationary` || e === `constrictive`),
      (x = g.parameters.initial_pattern.allowedValues.filter(b)),
      (S = b(g.parameters.initial_pattern.defaultValue)
        ? g.parameters.initial_pattern.defaultValue
        : `expansive`),
      (C = (e) => ({
        initial_pattern: b(e.initial_pattern) ? e.initial_pattern : S,
      })),
      (w = (e) =>
        (() => {
          let t = y[e],
            n = t.reduce((e, [t, n]) => e + t + n, 0);
          return v.map(([e, r], i) => {
            let [a, o] = t[i] ?? [0, 0];
            return {
              ageMin: e,
              ageMax: r,
              male: (a * 100) / n,
              female: (o * 100) / n,
            };
          });
        })()));
  }))();
}
var E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      T(),
      (E = i()),
      (D = 8),
      (O = (e, t, n) =>
        n === null
          ? e.formatMessage(
              {
                id: `learningBlocks.ageStructurePyramid.ageRange.openEnded`,
                defaultMessage: `{min}+`,
              },
              { min: e.formatNumber(t) },
            )
          : e.formatMessage(
              {
                id: `learningBlocks.ageStructurePyramid.ageRange.closed`,
                defaultMessage: `{min}–{max}`,
              },
              { min: e.formatNumber(t), max: e.formatNumber(n) },
            )),
      (k = (e, t) => {
        switch (t) {
          case `expansive`:
            return e.formatMessage({
              id: `learningBlocks.ageStructurePyramid.pattern.expansive`,
              defaultMessage: `Expansive`,
            });
          case `stationary`:
            return e.formatMessage({
              id: `learningBlocks.ageStructurePyramid.pattern.stationary`,
              defaultMessage: `Stationary`,
            });
          case `constrictive`:
            return e.formatMessage({
              id: `learningBlocks.ageStructurePyramid.pattern.constrictive`,
              defaultMessage: `Constrictive`,
            });
        }
      }),
      (A = (e, t) => {
        switch (t) {
          case `expansive`:
            return e.formatMessage({
              id: `learningBlocks.ageStructurePyramid.outlook.expansive`,
              defaultMessage: `Likely growth`,
            });
          case `stationary`:
            return e.formatMessage({
              id: `learningBlocks.ageStructurePyramid.outlook.stationary`,
              defaultMessage: `Roughly stable`,
            });
          case `constrictive`:
            return e.formatMessage({
              id: `learningBlocks.ageStructurePyramid.outlook.constrictive`,
              defaultMessage: `Likely decline`,
            });
        }
      }),
      (j = ({ presentationMode: e, values: n }) => {
        let i = r(),
          { initial_pattern: a } = C(n),
          o = e === `thumbnail`,
          s = w(a),
          c = o ? s.filter((e, t) => t % 2 == 0) : s,
          l = c.flatMap(({ female: e, male: t }, n) => {
            let r = n + 0.12,
              i = n + 0.88;
            return [
              {
                points: [
                  { x: -t, y: r },
                  { x: 0, y: r },
                  { x: 0, y: i },
                  { x: -t, y: i },
                ],
                fill: `var(--learning-block-color-primary)`,
              },
              {
                points: [
                  { x: 0, y: r },
                  { x: e, y: r },
                  { x: e, y: i },
                  { x: 0, y: i },
                ],
                fill: `var(--learning-block-color-companion)`,
              },
            ];
          }),
          u = o ? [] : [15, 65].map((e) => c.findIndex((t) => t.ageMin === e)),
          d = i.formatMessage(
            {
              id: `learningBlocks.ageStructurePyramid.visual.aria`,
              defaultMessage: `{pattern} age-structure pyramid. Males extend left and females right on the same {zero}-to-{max}-percent scale. Oldest cohorts are at the top, youngest at the bottom. Outlook: {outlook}.`,
            },
            {
              pattern: k(i, a),
              outlook: A(i, a),
              zero: i.formatNumber(0),
              max: i.formatNumber(D),
            },
          );
        return (0, E.jsxs)(`div`, {
          dir: `ltr`,
          "data-learning-block-time-loop": o ? void 0 : ``,
          className: `text-token-text-primary @container flex w-full flex-col`,
          style: o ? { height: `100%` } : void 0,
          children: [
            o
              ? null
              : (0, E.jsxs)(`div`, {
                  className: `mb-2 grid items-end gap-x-2 text-xs font-semibold`,
                  style: { gridTemplateColumns: `48px minmax(0, 1fr)` },
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-secondary text-right`,
                      children: (0, E.jsx)(t, {
                        id: `learningBlocks.ageStructurePyramid.age`,
                        defaultMessage: `Age`,
                      }),
                    }),
                    (0, E.jsxs)(`div`, {
                      className: `grid grid-cols-2 gap-x-2`,
                      children: [
                        (0, E.jsx)(`span`, {
                          className: `justify-self-end`,
                          style: {
                            color: `var(--learning-block-color-primary)`,
                          },
                          children: (0, E.jsx)(t, {
                            id: `learningBlocks.ageStructurePyramid.male`,
                            defaultMessage: `Male`,
                          }),
                        }),
                        (0, E.jsx)(`span`, {
                          className: `justify-self-start`,
                          style: {
                            color: `var(--learning-block-color-companion)`,
                          },
                          children: (0, E.jsx)(t, {
                            id: `learningBlocks.ageStructurePyramid.female`,
                            defaultMessage: `Female`,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
            (0, E.jsxs)(`div`, {
              className: o ? `min-h-0 flex-1` : `grid gap-x-2`,
              style: o
                ? void 0
                : { gridTemplateColumns: `48px minmax(0, 1fr)` },
              children: [
                o
                  ? null
                  : (0, E.jsx)(`div`, {
                      "aria-hidden": `true`,
                      className: `text-token-text-secondary grid min-h-0 self-stretch py-2.5 text-right text-xs leading-none`,
                      style: {
                        gridTemplateRows: `repeat(${c.length}, minmax(0, 1fr))`,
                      },
                      children: [...c]
                        .reverse()
                        .map(({ ageMax: e, ageMin: t }, n) =>
                          (0, E.jsx)(
                            `span`,
                            {
                              className: `flex min-h-0 items-center justify-end`,
                              style:
                                n % 2 == 1 ? { visibility: `hidden` } : void 0,
                              children: O(i, t, e),
                            },
                            t,
                          ),
                        ),
                    }),
                (0, E.jsx)(`div`, {
                  className: o ? `h-full min-h-0` : void 0,
                  children: (0, E.jsx)(h, {
                    className: o ? `h-full` : void 0,
                    ariaLabel: d,
                    viewport: {
                      mode: `bounds`,
                      bounds: { xMin: -8, xMax: D, yMin: 0, yMax: c.length },
                      equalScale: !1,
                      paddingUnits: 0,
                    },
                    polygons: l,
                    segments: u.map((e) => ({
                      from: { x: -8, y: e },
                      to: { x: D, y: e },
                      kind: `guide`,
                      stroke: `var(--border-heavy)`,
                      opacity: 0.8,
                    })),
                    showAxisLabels: !1,
                    showCoordinateTooltip: !1,
                    presentationMode: e,
                  }),
                }),
              ],
            }),
            o
              ? null
              : (0, E.jsxs)(`div`, {
                  className: `mt-2 grid items-start gap-x-2 text-xs`,
                  style: { gridTemplateColumns: `48px minmax(0, 1fr)` },
                  children: [
                    (0, E.jsx)(`span`, {}),
                    (0, E.jsx)(`div`, {
                      className: `text-token-text-tertiary relative h-3`,
                      children: [8, 4, 0, 4, 8].map((e, t) =>
                        (0, E.jsx)(
                          `span`,
                          {
                            className: `absolute top-0`,
                            style:
                              t === 0
                                ? { left: 0 }
                                : t === 4
                                  ? { right: 0 }
                                  : {
                                      left: `${t * 25}%`,
                                      transform: `translateX(-50%)`,
                                    },
                            children: i.formatNumber(e),
                          },
                          `${e}-${t}`,
                        ),
                      ),
                    }),
                  ],
                }),
            o
              ? null
              : (0, E.jsxs)(`div`, {
                  className: `text-token-text-secondary mt-1 flex flex-col items-center gap-y-1 text-xs @sm:flex-row @sm:justify-between @sm:gap-x-3`,
                  children: [
                    (0, E.jsxs)(`span`, {
                      children: [
                        (0, E.jsx)(t, {
                          id: `learningBlocks.ageStructurePyramid.band.young`,
                          defaultMessage: `Young {min}–{max}`,
                          values: {
                            min: i.formatNumber(0),
                            max: i.formatNumber(14),
                          },
                        }),
                        ` · `,
                        (0, E.jsx)(t, {
                          id: `learningBlocks.ageStructurePyramid.band.working`,
                          defaultMessage: `Working {min}–{max}`,
                          values: {
                            min: i.formatNumber(15),
                            max: i.formatNumber(64),
                          },
                        }),
                        ` · `,
                        (0, E.jsx)(t, {
                          id: `learningBlocks.ageStructurePyramid.band.older`,
                          defaultMessage: `Older {min}+`,
                          values: { min: i.formatNumber(65) },
                        }),
                      ],
                    }),
                    (0, E.jsx)(`span`, {
                      children: (0, E.jsx)(t, {
                        id: `learningBlocks.ageStructurePyramid.share`,
                        defaultMessage: `% share`,
                      }),
                    }),
                  ],
                }),
          ],
        });
      }),
      (M = ({ setValues: e, values: t }) => {
        let n = r(),
          i = C(t),
          a = u(x.map((e, t) => ({ value: t, label: k(n, e) })));
        return (0, E.jsx)(s, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.ageStructurePyramid.controls.help`,
            defaultMessage: `Choose an expansive, stationary, or constrictive age structure to compare its younger, working-age, and older cohorts.`,
          }),
          children: (0, E.jsx)(p, {
            inputs: [
              d(
                `initial_pattern`,
                { min: 0, max: a.length - 1, step: 1 },
                t,
                e,
                {
                  ariaLabel: n.formatMessage({
                    id: `learningBlocks.ageStructurePyramid.controls.pattern`,
                    defaultMessage: `Age-structure pattern`,
                  }),
                  mapValue: (e) => x[Math.round(e)],
                  options: a,
                  value: x.indexOf(i.initial_pattern),
                  variable: n.formatMessage({
                    id: `learningBlocks.ageStructurePyramid.controls.patternLabel`,
                    defaultMessage: `Pattern`,
                  }),
                  variableFormat: `text`,
                },
              ),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = r(),
          { initial_pattern: n } = C(e),
          i =
            n === `expansive`
              ? t.formatMessage({
                  id: `learningBlocks.ageStructurePyramid.caption.expansive`,
                  defaultMessage: `A broad base means many children and future parents; growth momentum and school-age support are likely`,
                })
              : n === `stationary`
                ? t.formatMessage({
                    id: `learningBlocks.ageStructurePyramid.caption.stationary`,
                    defaultMessage: `Similar young and working-age cohorts suggest approximate replacement and more balanced support needs`,
                  })
                : t.formatMessage({
                    id: `learningBlocks.ageStructurePyramid.caption.constrictive`,
                    defaultMessage: `A narrow base and wider older cohorts signal aging, likely decline, and greater elder-support needs`,
                  });
        return (0, E.jsx)(c, { children: (0, E.jsx)(o, { children: i }) });
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-24a6abc90bae.js.map
