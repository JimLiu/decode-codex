import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, r as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { a as y, i as b, o as x, t as S } from "./model-579301f7f78f.js";
var C, w;
function T() {
  return (T = e(() => {
    ((C = `_root_zajj4_1`), (w = { root: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((E = i()),
      n(),
      o(),
      p(),
      u(),
      h(),
      _(),
      x(),
      T(),
      (D = a()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-secondary)`),
      (A = `var(--learning-block-color-orange)`),
      (j = `color-mix(in srgb, var(--text-secondary) 68%, transparent)`),
      (M = `var(--learning-block-accent)`),
      (N = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (P = (e, t) => {
        let n = e.formatNumber(0.01, {
          style: `percent`,
          maximumFractionDigits: 0,
        });
        return t > 0 && t < 0.005
          ? e.formatMessage(
              {
                id: `learningBlock.acidBaseSpeciation.lessThanOnePercent`,
                defaultMessage: `<{threshold}`,
              },
              { threshold: n },
            )
          : e.formatNumber(t, { style: `percent`, maximumFractionDigits: 0 });
      }),
      (F = (e) => (e === `H2A` ? `H₂A` : e === `HA-` ? `HA⁻` : `A²⁻`)),
      (I = (e, t, n, r, i) =>
        Math.abs(t - n) <= 1e-9
          ? e.formatMessage({
              id: `learningBlock.acidBaseSpeciation.takeaway.firstEquality`,
              defaultMessage: `H₂A = HA⁻`,
            })
          : Math.abs(t - r) <= 1e-9
            ? e.formatMessage({
                id: `learningBlock.acidBaseSpeciation.takeaway.secondEquality`,
                defaultMessage: `HA⁻ = A²⁻`,
              })
            : e.formatMessage(
                {
                  id: `learningBlock.acidBaseSpeciation.takeaway.predominant`,
                  defaultMessage: `{species} predominates`,
                },
                { species: F(i) },
              )),
      (L = ({ values: e }) => {
        let t = r(),
          n = b(e);
        return (0, D.jsx)(l, {
          children: (0, D.jsx)(s, {
            content: t.formatMessage(
              {
                id: `learningBlock.acidBaseSpeciation.caption`,
                defaultMessage: `At pH {pH}: H₂A {h2a}, HA⁻ {ha}, A²⁻ {a}; {takeaway}`,
              },
              {
                pH: N(t, n.pH),
                h2a: P(t, n.fractions.h2a),
                ha: P(t, n.fractions.ha),
                a: P(t, n.fractions.a),
                takeaway: I(t, n.pH, n.pKa1, n.pKa2, n.predominant),
              },
            ),
          }),
        });
      }),
      (R = ({ values: e, setValues: n }) => {
        let i = r(),
          a = b(e),
          o = d(i);
        return (0, D.jsx)(c, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.acidBaseSpeciation.controls`,
            defaultMessage: `Sweep the pH slider to compare the protonated, intermediate, and fully deprotonated fractions of a diprotic acid. The three fractions always sum to one.`,
          }),
          children: (0, D.jsx)(m, {
            inputs: [
              f(`pH`, S, a, n, {
                variable: `pH`,
                ariaLabel: `pH`,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.acidBaseSpeciation.controls.phValue`,
                    defaultMessage: `pH {pH}`,
                  },
                  { pH: N(i, a.pH) },
                ),
                ...o,
              }),
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = b(e),
          a = t === `thumbnail`,
          o = (0, E.useMemo)(
            () => [
              {
                id: `h2a`,
                kind: `polyline`,
                points: y(i.pKa1, i.pKa2, `h2a`),
                stroke: O,
                strokeWidth: 2.4,
              },
              {
                id: `ha`,
                kind: `polyline`,
                points: y(i.pKa1, i.pKa2, `ha`),
                stroke: k,
                strokeWidth: 2.4,
              },
              {
                id: `a`,
                kind: `polyline`,
                points: y(i.pKa1, i.pKa2, `a`),
                stroke: A,
                strokeWidth: 2.4,
              },
            ],
            [i.pKa1, i.pKa2],
          ),
          s = i.pKa1 <= 0.5 ? 0.52 : 1,
          c = i.pKa2 >= 13.5 ? 0.52 : 1,
          l = [
            {
              from: { x: i.pKa1, y: 0 },
              to: { x: i.pKa1, y: a ? 1 : 1.08 },
              kind: `guide`,
              stroke: j,
              strokeWidth: 1,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: i.pKa2, y: 0 },
              to: { x: i.pKa2, y: a ? 1 : 1.08 },
              kind: `guide`,
              stroke: j,
              strokeWidth: 1,
              strokeDasharray: `4 4`,
            },
            {
              from: { x: i.pH, y: 0 },
              to: { x: i.pH, y: 1 },
              kind: `guide`,
              stroke: M,
              strokeWidth: a ? 1 : 1.4,
              strokeDasharray: `2 3`,
              opacity: 0.9,
            },
            ...(a
              ? [
                  {
                    from: { x: 0.6, y: s },
                    to: { x: 2.2, y: s },
                    stroke: `transparent`,
                    label: `H₂A`,
                    labelStyle: `foreground_text`,
                    labelPlacement: `below`,
                    labelOffsetPx: 0,
                  },
                  {
                    from: { x: (i.pKa1 + i.pKa2) / 2 - 0.8, y: 1 },
                    to: { x: (i.pKa1 + i.pKa2) / 2 + 0.8, y: 1 },
                    stroke: `transparent`,
                    label: `HA⁻`,
                    labelStyle: `foreground_text`,
                    labelPlacement: `below`,
                    labelOffsetPx: 0,
                  },
                  {
                    from: { x: 11.8, y: c },
                    to: { x: 13.4, y: c },
                    stroke: `transparent`,
                    label: `A²⁻`,
                    labelStyle: `foreground_text`,
                    labelPlacement: `below`,
                    labelOffsetPx: 0,
                  },
                ]
              : [
                  {
                    from: { x: i.pKa1, y: 1.07 },
                    to: { x: i.pKa1, y: 1.105 },
                    stroke: `transparent`,
                    label: `pKₐ₁`,
                    labelPlacement: `above`,
                    labelOffsetPx: 22,
                  },
                  {
                    from: { x: i.pKa2, y: 1.07 },
                    to: { x: i.pKa2, y: 1.105 },
                    stroke: `transparent`,
                    label: `pKₐ₂`,
                    labelPlacement: `above`,
                    labelOffsetPx: 22,
                  },
                ]),
          ];
        return (0, D.jsx)(`div`, {
          className: w.root,
          children: (0, D.jsx)(g, {
            ...v(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 14, yMin: 0, yMax: 1.16 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: o,
            segments: l,
            points: [
              {
                x: i.pH,
                y: i.fractions.h2a,
                appearance: {
                  fill: O,
                  stroke: `var(--bg-primary)`,
                  radius: 3.4,
                },
              },
              {
                x: i.pH,
                y: i.fractions.ha,
                appearance: {
                  fill: k,
                  stroke: `var(--bg-primary)`,
                  radius: 3.4,
                },
              },
              {
                x: i.pH,
                y: i.fractions.a,
                appearance: {
                  fill: A,
                  stroke: `var(--bg-primary)`,
                  radius: 3.4,
                },
              },
            ],
            legend: a
              ? void 0
              : [
                  { label: `H₂A`, stroke: O, strokeWidth: 2.4 },
                  { label: `HA⁻`, stroke: k, strokeWidth: 2.4 },
                  { label: `A²⁻`, stroke: A, strokeWidth: 2.4 },
                ],
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.acidBaseSpeciation.visualization`,
                defaultMessage: `Diprotic-acid fractional-distribution plot from pH 0 to 14, with pKa1 {pKa1} and pKa2 {pKa2}. At pH {pH}, H2A is {h2a}, HA minus is {ha}, and A two-minus is {a}; {takeaway}.`,
              },
              {
                pKa1: N(n, i.pKa1),
                pKa2: N(n, i.pKa2),
                pH: N(n, i.pH),
                h2a: P(n, i.fractions.h2a),
                ha: P(n, i.fractions.ha),
                a: P(n, i.fractions.a),
                takeaway: I(n, i.pH, i.pKa1, i.pKa2, i.predominant),
              },
            ),
            showCoordinateTooltip: !1,
            xAxisLabel: a ? void 0 : `pH`,
            xAxisLabelStyle: `foreground_text`,
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.acidBaseSpeciation.relativeConcentration`,
                  defaultMessage: `Fraction`,
                }),
            yAxisLabelStyle: `foreground_text`,
          }),
        });
      }));
  }))();
}
B();
export {
  L as AcidBaseSpeciationCaption,
  R as AcidBaseSpeciationControls,
  z as AcidBaseSpeciationVisualization,
};
//# sourceMappingURL=visualization-49be2ad68ea6.js.map
