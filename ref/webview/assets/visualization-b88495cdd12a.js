import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as b,
  i as x,
  o as S,
  s as C,
  t as w,
} from "./model-dc560f6410fb.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      (T = i()),
      n(),
      c(),
      f(),
      m(),
      g(),
      v(),
      S(),
      (E = a()),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-color-third)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (M = (e) => ({ fill: A, stroke: A, text: e, divider: A })),
      (N = (e) => e.reduce((e, t) => (t.y > e.y ? t : e))),
      (P = (e, t) =>
        t < 34
          ? e.formatMessage({
              id: `learningBlock.competitionAndNiches.spacingFar`,
              defaultMessage: `preferred resources far apart`,
            })
          : t < 67
            ? e.formatMessage({
                id: `learningBlock.competitionAndNiches.spacingPartial`,
                defaultMessage: `preferred resources partly separated`,
              })
            : e.formatMessage({
                id: `learningBlock.competitionAndNiches.spacingClose`,
                defaultMessage: `preferred resources close together`,
              })),
      (F = (e, t, n) => ({
        points: [{ x: 0, y: 0 }, ...e, { x: 12, y: 0 }],
        fill: t,
        opacity: n,
      })),
      (I = ({ values: e, setValues: n }) => {
        let i = r(),
          a = C(e),
          s = p([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.competitionAndNiches.competitorAbsent`,
                defaultMessage: `Competitor absent`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.competitionAndNiches.competitorPresent`,
                defaultMessage: `Competitor present`,
              }),
            },
          ]),
          c = P(i, a.resourceSimilarity);
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.competitionAndNiches.controlsDescription`,
            defaultMessage: `Move the species' preferred resources together or apart. The competitor options compare the weaker species' fundamental and realized niches.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                min: x.min,
                max: x.max,
                step: x.step,
                value: a.resourceSimilarity,
                variable: i.formatMessage({
                  id: `learningBlock.competitionAndNiches.similarity`,
                  defaultMessage: `Preferred-resource similarity`,
                }),
                variableFormat: `text`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.competitionAndNiches.similarityAria`,
                  defaultMessage: `Preferred-resource similarity`,
                }),
                ariaValueText: c,
                onChange: (e) =>
                  n(
                    { ...a, resourceSimilarity: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: w.min,
                max: w.max,
                step: w.step,
                value: a.competitorPresent,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.competitionAndNiches.competitorAria`,
                  defaultMessage: `Competitor presence`,
                }),
                onChange: (e) =>
                  n(
                    { ...a, competitorPresent: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let n = b(e);
        return (0, E.jsx)(d, {
          reserveLines: 2,
          children: (0, E.jsx)(l, {
            children:
              n.competitorPresent === 1
                ? n.overlapLevel === `low`
                  ? (0, E.jsx)(t, {
                      id: `learningBlock.competitionAndNiches.captionPresentLow`,
                      defaultMessage: `Little shared use; partitioning lowers competition and supports coexistence`,
                    })
                  : (0, E.jsx)(t, {
                      id: `learningBlock.competitionAndNiches.captionPresentShared`,
                      defaultMessage: `Competition restricts Species B's realized niche away from Species A`,
                    })
                : n.overlapLevel === `high`
                  ? (0, E.jsx)(t, {
                      id: `learningBlock.competitionAndNiches.captionAbsentHigh`,
                      defaultMessage: `Strong potential overlap; a limiting resource can create intense competition`,
                    })
                  : n.overlapLevel === `partial`
                    ? (0, E.jsx)(t, {
                        id: `learningBlock.competitionAndNiches.captionAbsentPartial`,
                        defaultMessage: `Partial potential overlap; competition is possible if the resource is limiting`,
                      })
                    : (0, E.jsx)(t, {
                        id: `learningBlock.competitionAndNiches.captionAbsentLow`,
                        defaultMessage: `Little potential overlap; partitioning lowers competition`,
                      }),
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = (0, T.useRef)(null),
          [s, c] = (0, T.useState)(!1);
        (0, T.useEffect)(() => {
          let e = o.current;
          if (a || e == null) {
            c(!1);
            return;
          }
          let t = e.closest(`[data-testid="math-block-layout-content"]`),
            n = t instanceof HTMLElement ? t : e,
            r = () => c(n.clientWidth >= 448);
          if ((r(), typeof ResizeObserver > `u`)) return;
          let i = new ResizeObserver(r);
          return (i.observe(n), () => i.disconnect());
        }, [a]);
        let l =
            i.resource_dimension === `habitat space`
              ? n.formatMessage({
                  id: `learningBlock.competitionAndNiches.habitatAxis`,
                  defaultMessage: `Habitat space`,
                })
              : i.resource_dimension === `feeding time`
                ? n.formatMessage({
                    id: `learningBlock.competitionAndNiches.timeAxis`,
                    defaultMessage: `Feeding time`,
                  })
                : n.formatMessage({
                    id: `learningBlock.competitionAndNiches.foodAxis`,
                    defaultMessage: `Food size`,
                  }),
          u = n.formatMessage({
            id: `learningBlock.competitionAndNiches.resourceUse`,
            defaultMessage: `Use`,
          }),
          d = n.formatMessage({
            id: `learningBlock.competitionAndNiches.speciesA`,
            defaultMessage: `A: stronger`,
          }),
          f = n.formatMessage({
            id: `learningBlock.competitionAndNiches.speciesB`,
            defaultMessage: `B: weaker`,
          }),
          p = n.formatMessage({
            id: `learningBlock.competitionAndNiches.fundamental`,
            defaultMessage: `B: fundamental`,
          }),
          m = n.formatMessage({
            id: `learningBlock.competitionAndNiches.realized`,
            defaultMessage: `B: realized`,
          }),
          h = n.formatMessage({
            id: `learningBlock.competitionAndNiches.speciesAReference`,
            defaultMessage: `A: reference`,
          }),
          g = n.formatMessage({
            id: `learningBlock.competitionAndNiches.shared`,
            defaultMessage: `Shared zone`,
          }),
          v = n.formatMessage({
            id: `learningBlock.competitionAndNiches.compactSpeciesA`,
            defaultMessage: `A: strong`,
          }),
          x = n.formatMessage({
            id: `learningBlock.competitionAndNiches.compactSpeciesAReference`,
            defaultMessage: `A: ref`,
          }),
          S = n.formatMessage({
            id: `learningBlock.competitionAndNiches.compactSpeciesB`,
            defaultMessage: `B: weak`,
          }),
          C = n.formatMessage({
            id: `learningBlock.competitionAndNiches.compactFundamental`,
            defaultMessage: `B: full`,
          }),
          w = n.formatMessage({
            id: `learningBlock.competitionAndNiches.compactRealized`,
            defaultMessage: `B: used`,
          }),
          A = n.formatMessage({
            id: `learningBlock.competitionAndNiches.compactShared`,
            defaultMessage: `Shared`,
          }),
          I = P(n, i.resourceSimilarity),
          L = N(i.speciesBRealized),
          R = N(i.shared),
          z = n.formatMessage(
            {
              id: `learningBlock.competitionAndNiches.visualizationAria`,
              defaultMessage: `Resource-use graph for {resource}. Species A and Species B have {spacing} and {overlap} shared use. {nicheState}`,
            },
            {
              resource: l,
              spacing: I,
              overlap:
                i.overlapLevel === `high`
                  ? n.formatMessage({
                      id: `learningBlock.competitionAndNiches.highOverlap`,
                      defaultMessage: `strong`,
                    })
                  : i.overlapLevel === `partial`
                    ? n.formatMessage({
                        id: `learningBlock.competitionAndNiches.partialOverlap`,
                        defaultMessage: `partial`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.competitionAndNiches.lowOverlap`,
                        defaultMessage: `little`,
                      }),
              nicheState:
                i.competitorPresent === 1
                  ? n.formatMessage({
                      id: `learningBlock.competitionAndNiches.presentAria`,
                      defaultMessage: `With the competitor present, the weaker species' realized niche is restricted away from the shared region.`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.competitionAndNiches.absentAria`,
                      defaultMessage: `With the competitor absent, Species A is a reference and the weaker species uses its full fundamental niche.`,
                    }),
            },
          );
        return (0, E.jsx)(`div`, {
          ref: o,
          className: `text-token-text-primary w-full min-w-0`,
          "data-learning-block-wide-width": `full`,
          children: (0, E.jsx)(_, {
            ...y(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 12, yMin: 0, yMax: 1.08 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `species-a`,
                kind: `polyline`,
                points: i.speciesA,
                stroke: D,
                strokeWidth: a ? 2.5 : 2.1,
                strokeDasharray: i.competitorPresent === 1 ? void 0 : `5 4`,
              },
              ...(i.competitorPresent === 1
                ? [
                    {
                      id: `species-b-fundamental`,
                      kind: `polyline`,
                      points: i.speciesBFundamental,
                      stroke: O,
                      strokeWidth: a ? 1.9 : 1.7,
                      strokeDasharray: `5 4`,
                      opacity: 0.8,
                    },
                  ]
                : []),
              {
                id: `species-b-realized`,
                kind: `polyline`,
                points: i.speciesBRealized,
                stroke: O,
                strokeWidth: a ? 2.5 : 2.1,
              },
            ],
            polygons: [
              F(i.speciesA, D, i.competitorPresent === 1 ? 0.11 : 0.06),
              ...(i.competitorPresent === 1
                ? [F(i.speciesBFundamental, O, 0.05)]
                : []),
              F(i.speciesBRealized, O, 0.14),
              F(i.shared, k, a ? 0.7 : 0.56),
            ],
            points:
              a || s
                ? void 0
                : [
                    {
                      x: i.speciesACenter,
                      y: 0.92,
                      label: i.competitorPresent === 1 ? v : x,
                      labelPosition: `above`,
                      labelStyle: `background_text`,
                      labelPillColorOverride: M(D),
                      appearance: j,
                    },
                    {
                      ...L,
                      label: i.competitorPresent === 1 ? w : S,
                      labelPosition: `above`,
                      labelStyle: `background_text`,
                      labelPillColorOverride: M(O),
                      appearance: j,
                    },
                    ...(i.competitorPresent === 1
                      ? [
                          {
                            x: i.speciesBCenter + 1.75,
                            y: 0.37,
                            label: C,
                            labelPosition: `right`,
                            labelStyle: `background_text`,
                            labelPillColorOverride: M(O),
                            appearance: j,
                          },
                        ]
                      : []),
                    {
                      x: R.x,
                      y: Math.max(Math.min(R.y * 0.34, 0.2), 0.1),
                      label: A,
                      labelPosition: `above`,
                      labelStyle: `background_text`,
                      labelPillColorOverride: M(k),
                      appearance: j,
                    },
                  ],
            legend:
              a || !s
                ? void 0
                : [
                    { label: d, stroke: D, active: i.competitorPresent === 1 },
                    {
                      label: h,
                      stroke: D,
                      strokeDasharray: `5 4`,
                      active: i.competitorPresent !== 1,
                    },
                    { label: f, stroke: O, active: i.competitorPresent !== 1 },
                    {
                      label: p,
                      stroke: O,
                      strokeDasharray: `5 4`,
                      active: i.competitorPresent === 1,
                    },
                    { label: m, stroke: O, active: i.competitorPresent === 1 },
                    { label: g, stroke: k, strokeWidth: 5 },
                  ],
            ariaLabel: z,
            showCoordinateTooltip: !1,
            xAxisLabel: a ? void 0 : l,
            xAxisLabelFormat: `text`,
            yAxisLabel: a ? void 0 : u,
            yAxisLabelFormat: `text`,
          }),
        });
      }));
  }))();
}
z();
export {
  L as CompetitionAndNichesCaption,
  I as CompetitionAndNichesControls,
  R as CompetitionAndNichesVisualization,
};
//# sourceMappingURL=visualization-b88495cdd12a.js.map
