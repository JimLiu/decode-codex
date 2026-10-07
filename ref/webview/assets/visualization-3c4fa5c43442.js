import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { a as _, i as v, n as y, r as b } from "./model-ec3f9e09db1f.js";
var x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (t(),
      i(),
      c(),
      d(),
      p(),
      h(),
      v(),
      (x = r()),
      (S = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-companion)`,
      ]),
      (C = [b(1), b(2), b(3)]),
      (w = `color-mix(in srgb, var(--text-secondary) 82%, transparent)`),
      (T = (e, t) =>
        e.formatNumber(Math.round(t), { maximumFractionDigits: 0 })),
      (E = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.survivorshipCurves.typeLabel`,
            defaultMessage: `Type {type}`,
          },
          { type: t === 1 ? `I` : t === 2 ? `II` : `III` },
        )),
      (D = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = y(e),
          a = t === `thumbnail`,
          o = r.formatMessage(
            {
              id: `learningBlock.survivorshipCurves.visualAria`,
              defaultMessage: `Survivorship graph for a cohort of one thousand. At {age}% of maximum lifespan, Type I has {typeI} survivors, Type II has {typeII}, and Type III has {typeIII}. {highlighted} is highlighted.`,
            },
            {
              age: r.formatNumber(i.relativeAge, { maximumFractionDigits: 0 }),
              typeI: T(r, i.typeI),
              typeII: T(r, i.typeII),
              typeIII: T(r, i.typeIII),
              highlighted: E(r, i.highlightedType),
            },
          );
        return (0, x.jsx)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: a ? void 0 : `w-full`,
          children: (0, x.jsx)(m, {
            ...g(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: a ? 3 : 3.7 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: C.map((e, t) => ({
              id: `type-${t + 1}`,
              kind: `polyline`,
              points: e,
              stroke: S[t],
              strokeWidth: i.highlightedType === t + 1 ? 3 : 2.2,
              strokeDasharray: t === 1 ? `8 3` : t === 2 ? `3 2` : void 0,
              opacity: a || i.highlightedType === t + 1 ? 1 : 0.84,
            })),
            segments: [
              {
                from: { x: i.relativeAge, y: 0 },
                to: { x: i.relativeAge, y: 3 },
                kind: `guide`,
                stroke: w,
                strokeWidth: a ? 1.15 : 1.25,
                strokeDasharray: `4 4`,
              },
            ],
            points: [1, 2, 3].map((e) => ({
              x: i.relativeAge,
              y: _(e, i.relativeAge),
              appearance: {
                fill: S[e - 1],
                stroke: `var(--bg-primary)`,
                strokeWidth: a ? 0.9 : 1.4,
                radius: i.highlightedType === e ? 4.8 : 3.9,
              },
            })),
            legend: a
              ? void 0
              : [1, 2, 3].map((e) => ({
                  label: E(r, e),
                  stroke: S[e - 1],
                  strokeDasharray: e === 2 ? `8 3` : e === 3 ? `3 2` : void 0,
                  active: i.highlightedType === e,
                })),
            annotations: a
              ? void 0
              : [
                  {
                    kind: `frameLabel`,
                    anchor: `top-center`,
                    offsetPx: 12,
                    labelFormat: `text`,
                    labelStyle: `foreground_text`,
                    label: r.formatMessage({
                      id: `learningBlock.survivorshipCurves.yAxis`,
                      defaultMessage: `log₁₀ survivors`,
                    }),
                  },
                ],
            ariaLabel: o,
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: a ? 1.65 : 1,
            xAxisLabel: a
              ? void 0
              : r.formatMessage({
                  id: `learningBlock.survivorshipCurves.xAxis`,
                  defaultMessage: `Relative age (%)`,
                }),
          }),
        });
      }),
      (O = ({ values: e, setValues: t }) => {
        let r = n(),
          i = y(e),
          a = l([
            { value: 1, label: E(r, 1) },
            { value: 2, label: E(r, 2) },
            { value: 3, label: E(r, 3) },
          ]);
        return (0, x.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.survivorshipCurves.controlHelp`,
            defaultMessage: `Move the relative-age slider to compare survivors from the same starting cohort, then highlight Type I, II, or III to inspect where proportional losses are concentrated.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [
              u(`relativeAge`, { min: 0, max: 100, step: 1 }, e, t, {
                value: i.relativeAge,
                variable: r.formatMessage({
                  id: `learningBlock.survivorshipCurves.ageControl`,
                  defaultMessage: `Relative age`,
                }),
                variableFormat: `text`,
                unit: `%`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.survivorshipCurves.ageAria`,
                  defaultMessage: `Relative age as a percentage of maximum lifespan`,
                }),
              }),
              u(`highlightedType`, { min: 1, max: 3, step: 1 }, e, t, {
                value: i.highlightedType,
                mapValue: (e) => Math.round(e),
                options: a,
                variable: r.formatMessage({
                  id: `learningBlock.survivorshipCurves.typeControl`,
                  defaultMessage: `Highlight`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.survivorshipCurves.typeAria`,
                  defaultMessage: `Highlight a survivorship pattern`,
                }),
              }),
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        let t = n(),
          r = y(e),
          i =
            r.highlightedType === 1
              ? t.formatMessage({
                  id: `learningBlock.survivorshipCurves.timingLate`,
                  defaultMessage: `Type I: greatest loss late`,
                })
              : r.highlightedType === 2
                ? t.formatMessage({
                    id: `learningBlock.survivorshipCurves.timingSteady`,
                    defaultMessage: `Type II: constant proportional loss each interval`,
                  })
                : t.formatMessage({
                    id: `learningBlock.survivorshipCurves.timingEarly`,
                    defaultMessage: `Type III: greatest loss early`,
                  });
        return (0, x.jsx)(s, {
          reserveLines: 2,
          children: (0, x.jsx)(a, {
            content: t.formatMessage(
              {
                id: `learningBlock.survivorshipCurves.caption`,
                defaultMessage: `{age}% · I {typeI}, II {typeII}, III {typeIII} / 1,000 · {timing}`,
              },
              {
                age: t.formatNumber(r.relativeAge, {
                  maximumFractionDigits: 0,
                }),
                typeI: T(t, r.typeI),
                typeII: T(t, r.typeII),
                typeIII: T(t, r.typeIII),
                timing: i,
              },
            ),
          }),
        });
      }));
  }))();
}
A();
export { k as Caption, O as Controls, D as Visualization };
//# sourceMappingURL=visualization-3c4fa5c43442.js.map
