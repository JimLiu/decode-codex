import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
} from "./model-a8957b9529f0.js";
var C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      m(),
      g(),
      x(),
      (C = r()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-secondary)`),
      (E = `color-mix(in srgb, var(--learning-block-accent) 70%, transparent)`),
      (D = `transparent`),
      (O = [
        [`small`, `far`],
        [`small`, `near`],
        [`large`, `far`],
        [`large`, `near`],
      ]),
      (k = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          useGrouping: !1,
        })),
      (A = (e, t, n) =>
        e.formatMessage(
          {
            id: `learningBlock.islandBiogeography.caseLabel`,
            defaultMessage: `{area}, {isolation}`,
          },
          {
            area:
              t === `small`
                ? e.formatMessage({
                    id: `learningBlock.islandBiogeography.small`,
                    defaultMessage: `Small`,
                  })
                : e.formatMessage({
                    id: `learningBlock.islandBiogeography.large`,
                    defaultMessage: `Large`,
                  }),
            isolation:
              n === `near`
                ? e.formatMessage({
                    id: `learningBlock.islandBiogeography.near`,
                    defaultMessage: `near`,
                  })
                : e.formatMessage({
                    id: `learningBlock.islandBiogeography.far`,
                    defaultMessage: `far`,
                  }),
          },
        )),
      (j = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = y(e),
          a = t === `thumbnail`;
        return (0, C.jsx)(h, {
          ..._(t),
          wideLayoutWidth: a ? void 0 : `full`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            ...[`near`, `far`]
              .filter((e) => !a || i.isolation === e)
              .map((e) => ({
                id: `immigration-${e}`,
                kind: `line-segment`,
                from: { x: 0, y: S[e] },
                to: { x: 100, y: 0 },
                stroke: w,
                strokeWidth: i.isolation === e ? 2.8 : 1.7,
                strokeDasharray: !a && e === `far` ? `7 3` : void 0,
                opacity: i.isolation === e ? 1 : 0.4,
              })),
            ...[`small`, `large`]
              .filter((e) => !a || i.island_area === e)
              .map((e) => ({
                id: `extinction-${e}`,
                kind: `line-segment`,
                from: { x: 0, y: 0 },
                to: { x: 100, y: b[e] },
                stroke: T,
                strokeWidth: i.island_area === e ? 2.8 : 1.7,
                strokeDasharray: !a && e === `large` ? `7 3` : void 0,
                opacity: i.island_area === e ? 1 : 0.4,
              })),
          ],
          segments: [
            ...O.filter(
              ([e, t]) => !a || (i.island_area === e && i.isolation === t),
            ).flatMap(([e, t]) => {
              let n = v(e, t),
                r = i.island_area === e && i.isolation === t;
              return [
                {
                  from: { x: n.richness, y: 0 },
                  to: { x: n.richness, y: n.turnover },
                  kind: `guide`,
                  stroke: r ? E : `var(--text-tertiary)`,
                  strokeWidth: r ? (a ? 3 : 1.4) : 0.9,
                  strokeDasharray: r ? `4 3` : `2 4`,
                  opacity: r ? 1 : 0.38,
                },
                ...(r && !a
                  ? [
                      {
                        from: { x: 0, y: n.turnover },
                        to: { x: n.richness, y: n.turnover },
                        kind: `guide`,
                        stroke: E,
                        strokeWidth: 1.4,
                        strokeDasharray: `4 3`,
                      },
                    ]
                  : []),
              ];
            }),
            ...(a
              ? []
              : [
                  {
                    from: { x: 11, y: S.near * 0.89 },
                    to: { x: 11, y: S.near * 0.89 },
                    stroke: D,
                    strokeWidth: 0,
                    label: r.formatMessage({
                      id: `learningBlock.islandBiogeography.immigrationNear`,
                      defaultMessage: `Imm. · near`,
                    }),
                    labelStyle: `background_text`,
                    labelPlacement: `right`,
                    labelOffsetPx: 4,
                  },
                  {
                    from: { x: 3, y: S.far - 2 },
                    to: { x: 3, y: S.far - 2 },
                    stroke: D,
                    strokeWidth: 0,
                    label: r.formatMessage({
                      id: `learningBlock.islandBiogeography.immigrationFar`,
                      defaultMessage: `Imm. · far`,
                    }),
                    labelStyle: `background_text`,
                    labelPlacement: `right`,
                    labelOffsetPx: 4,
                  },
                  {
                    from: { x: 89, y: b.small * 0.89 },
                    to: { x: 89, y: b.small * 0.89 },
                    stroke: D,
                    strokeWidth: 0,
                    label: r.formatMessage({
                      id: `learningBlock.islandBiogeography.extinctionSmall`,
                      defaultMessage: `Ext. · small`,
                    }),
                    labelStyle: `background_text`,
                    labelPlacement: `left`,
                    labelOffsetPx: 4,
                  },
                  {
                    from: { x: 97, y: b.large - 2 },
                    to: { x: 97, y: b.large - 2 },
                    stroke: D,
                    strokeWidth: 0,
                    label: r.formatMessage({
                      id: `learningBlock.islandBiogeography.extinctionLarge`,
                      defaultMessage: `Ext. · large`,
                    }),
                    labelStyle: `background_text`,
                    labelPlacement: `left`,
                    labelOffsetPx: 4,
                  },
                ]),
          ],
          points: O.filter(
            ([e, t]) => !a || (i.island_area === e && i.isolation === t),
          ).map(([e, t]) => {
            let n = v(e, t),
              o = i.island_area === e && i.isolation === t;
            return {
              x: n.richness,
              y: n.turnover,
              label:
                o && !a
                  ? r.formatMessage(
                      {
                        id: `learningBlock.islandBiogeography.equilibriumLabel`,
                        defaultMessage: `S* {richness}`,
                      },
                      { richness: k(r, n.richness) },
                    )
                  : void 0,
              labelPosition: e === `small` && t === `near` ? `above` : `below`,
              appearance: {
                fill: o
                  ? `var(--learning-block-accent)`
                  : `var(--text-tertiary)`,
                stroke: `var(--bg-primary)`,
                strokeWidth: o ? 1.5 : 1,
                radius: o ? (a ? 10 : 5) : 3,
              },
            };
          }),
          ariaLabel: r.formatMessage(
            {
              id: `learningBlock.islandBiogeography.visualAria`,
              defaultMessage: `Island-biogeography equilibrium graph for a {case}. Equilibrium richness is {richness} of {sourcePool} source-pool species. Immigration and extinction are equal at a nonzero turnover rate of {turnover}. The four cases run from small and far, with the fewest species, to large and near, with the most.`,
            },
            {
              case: A(r, i.island_area, i.isolation),
              richness: k(r, i.richness),
              sourcePool: 100,
              turnover: k(r, i.turnover),
            },
          ),
          showCoordinateTooltip: !1,
          seriesStrokeWidthScale: a ? 1.7 : 1,
          xAxisLabel: a
            ? void 0
            : r.formatMessage({
                id: `learningBlock.islandBiogeography.xAxis`,
                defaultMessage: `Number of species on island`,
              }),
          yAxisLabel: a
            ? void 0
            : r.formatMessage({
                id: `learningBlock.islandBiogeography.yAxis`,
                defaultMessage: `Immigration / extinction rate`,
              }),
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        let r = n(),
          a = y(e),
          o = r.formatMessage({
            id: `learningBlock.islandBiogeography.smallOption`,
            defaultMessage: `Small`,
          }),
          s = r.formatMessage({
            id: `learningBlock.islandBiogeography.largeOption`,
            defaultMessage: `Large`,
          }),
          l = r.formatMessage({
            id: `learningBlock.islandBiogeography.nearOption`,
            defaultMessage: `Near`,
          }),
          u = r.formatMessage({
            id: `learningBlock.islandBiogeography.farOption`,
            defaultMessage: `Far`,
          });
        return (0, C.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.islandBiogeography.controlHelp`,
            defaultMessage: `Choose island area to change extinction, and isolation to change immigration. The selected intersection shows equilibrium richness and the equal, continuing turnover rate.`,
          }),
          children: (0, C.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: a.island_area === `small` ? 0 : 1,
                options: d([
                  { value: 0, label: o },
                  { value: 1, label: s },
                ]),
                variable: r.formatMessage({
                  id: `learningBlock.islandBiogeography.areaControl`,
                  defaultMessage: `Island area`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.islandBiogeography.areaAria`,
                  defaultMessage: `Island area: small or large`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, island_area: e === 0 ? `small` : `large` }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: a.isolation === `near` ? 0 : 1,
                options: d([
                  { value: 0, label: l },
                  { value: 1, label: u },
                ]),
                variable: r.formatMessage({
                  id: `learningBlock.islandBiogeography.isolationControl`,
                  defaultMessage: `Isolation`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.islandBiogeography.isolationAria`,
                  defaultMessage: `Isolation: near or far`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, isolation: e === 0 ? `near` : `far` }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = n(),
          r = y(e);
        return (0, C.jsx)(l, {
          children: (0, C.jsx)(s, {
            content: t.formatMessage(
              {
                id: `learningBlock.islandBiogeography.caption`,
                defaultMessage: `Turnover rate {turnover} (relative): immigration balances extinction, so richness stays stable while species change`,
              },
              { turnover: k(t, r.turnover) },
            ),
          }),
        });
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-9f84b5484eab.js.map
