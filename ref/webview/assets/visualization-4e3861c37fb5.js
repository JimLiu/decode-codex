import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, r as u } from "./format-number-input-b026fe0339b2.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as b,
  c as x,
  i as S,
  n as C,
  o as w,
  s as T,
  t as E,
} from "./model-aed74d60f0d7.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (n(),
      a(),
      d(),
      m(),
      l(),
      g(),
      v(),
      b(),
      (D = i()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-accent)`),
      (j = 0.68),
      (M = 1.42),
      (N = 100),
      (P = {
        fill: `transparent`,
        stroke: `transparent`,
        strokeWidth: 0,
        radius: 0,
      }),
      (F = {
        fill: `var(--bg-primary)`,
        stroke: `var(--bg-primary)`,
        text: O,
        divider: O,
      }),
      (I = { fill: `transparent`, stroke: `transparent`, text: k, divider: k }),
      (L = f([
        { value: 1, label: `1 particle` },
        { value: 2, label: `2 particles` },
        { value: 3, label: `3 particles` },
      ])),
      (R = (e, t, n = 2) =>
        e.formatNumber(t, {
          minimumFractionDigits: 0,
          maximumFractionDigits: n,
          useGrouping: !1,
        })),
      (z = (e, t, n) =>
        Array.from({ length: 101 }, (r, i) => {
          let a = e + ((t - e) * i) / N;
          return { x: a, y: n(a) };
        })),
      (B = ({ values: e }) => {
        let n = r(),
          i = S(e),
          a = `\\Delta T_b\\approx iK_bm=${R(n, i.initial_particle_factor, 0)}(${R(n, i.boilingPointConstant, 3)})(${R(n, i.initial_solute_molality)})\\approx${R(n, i.diluteEstimateCelsius)}\\,^{\\circ}\\mathrm{C}`;
        return (0, D.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(o, { content: a, format: `katex` }),
            (0, D.jsx)(o, {
              children:
                i.deltaBoilingPointCelsius === 0
                  ? (0, D.jsx)(t, {
                      id: `learningBlock.boilingPointElevation.caption.zero`,
                      defaultMessage: `{solvent, select, water {Water} benzene {Benzene} other {Solvent}}: with no solute, both curves boil at {temperature} °C`,
                      values: {
                        solvent: i.solvent,
                        temperature: R(n, i.pureBoilingPointCelsius, 1),
                      },
                    })
                  : (0, D.jsx)(t, {
                      id: `learningBlock.boilingPointElevation.caption.elevated`,
                      defaultMessage: `{solvent, select, water {Water} benzene {Benzene} other {Solvent}}: Kᵦ = {constant} °C·kg/mol; the solution boils near {temperature} °C`,
                      values: {
                        solvent: i.solvent,
                        constant: R(n, i.boilingPointConstant, 3),
                        temperature: R(n, i.solutionBoilingPointCelsius, 1),
                      },
                    }),
            }),
          ],
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        let i = r(),
          a = w(e),
          o = L.map((e) => ({
            ...e,
            label: i.formatMessage(
              {
                id: `learningBlock.boilingPointElevation.controls.particleOption`,
                defaultMessage: `{count, plural, one {# particle/unit} other {# particles/unit}}`,
              },
              { count: e.value },
            ),
          }));
        return (0, D.jsx)(s, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.boilingPointElevation.controls.description`,
            defaultMessage: `Change solute molality or the number of particles per solute unit to compare the pure-solvent and solution vapor-pressure curves at fixed external pressure`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              p(`initial_solute_molality`, { ...E, variable: `m` }, a, n, {
                unit: `mol/kg`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.boilingPointElevation.controls.molality`,
                  defaultMessage: `Solute molality`,
                }),
                ...u(i),
              }),
              p(`initial_particle_factor`, { ...C, variable: `i` }, a, n, {
                options: o,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.boilingPointElevation.controls.particleFactor`,
                  defaultMessage: `Particles per solute unit`,
                }),
              }),
            ],
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = S(e),
          a = t === `thumbnail`,
          o = i.pureBoilingPointCelsius - (a ? 2 : 8),
          s = i.pureBoilingPointCelsius + (a ? 4 : 8),
          c = a ? 0.9 : j,
          l = a ? 1.16 : M,
          u = { x: i.pureBoilingPointCelsius, y: 1 },
          d = { x: i.solutionBoilingPointCelsius, y: 1 },
          f = i.deltaBoilingPointCelsius > 0,
          p = n.formatMessage(
            {
              id: `learningBlock.boilingPointElevation.solventName`,
              defaultMessage: `{solvent, select, water {water} benzene {benzene} other {solvent}}`,
            },
            { solvent: i.solvent },
          ),
          m = n.formatMessage(
            {
              id: `learningBlock.boilingPointElevation.legend.pure`,
              defaultMessage: `Pure {solvent}`,
            },
            { solvent: p },
          ),
          h = n.formatMessage({
            id: `learningBlock.boilingPointElevation.legend.solution`,
            defaultMessage: `Solution`,
          }),
          g = [
            {
              from: { x: o, y: 1 },
              to: { x: s, y: 1 },
              kind: `guide`,
              stroke: `var(--text-secondary)`,
              strokeWidth: a ? 1.2 : 1.4,
              strokeDasharray: `5 4`,
            },
            {
              from: { x: u.x, y: c },
              to: u,
              kind: `guide`,
              stroke: O,
              strokeWidth: a ? 1 : 1.25,
              strokeDasharray: a ? `2 2` : `4 4`,
            },
            {
              from: { x: d.x, y: c },
              to: d,
              kind: `guide`,
              stroke: k,
              strokeWidth: a ? 1 : 1.25,
              strokeDasharray: a ? `2 2` : `4 4`,
            },
            ...(f
              ? [
                  {
                    from: { x: u.x, y: c + 0.07 },
                    to: { x: d.x, y: c + 0.07 },
                    stroke: A,
                    strokeWidth: a ? 1.4 : 2,
                    label: a ? void 0 : `ΔTᵦ`,
                    labelPlacement: `right`,
                    labelOffsetPx: 6,
                  },
                ]
              : []),
          ],
          v = [
            {
              ...u,
              appearance: {
                fill: O,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.4,
                radius: a ? 2.8 : 4,
              },
            },
            ...(f
              ? [
                  {
                    ...d,
                    appearance: {
                      fill: k,
                      stroke: `var(--bg-primary)`,
                      strokeWidth: 1.4,
                      radius: a ? 2.8 : 4,
                    },
                  },
                ]
              : []),
            ...(a
              ? []
              : [
                  {
                    x: s - 3.5,
                    y: x(s - 3.5, i.solvent),
                    label: m,
                    labelPosition: `above`,
                    labelPillColorOverride: F,
                    appearance: P,
                  },
                  {
                    x: o + 1.5,
                    y: T(o + 1.5, i),
                    label: h,
                    labelPosition: `below`,
                    labelPillColorOverride: I,
                    appearance: P,
                  },
                ]),
          ],
          b = n.formatMessage(
            {
              id: `learningBlock.boilingPointElevation.visualization`,
              defaultMessage: `Vapor-pressure graph for {solvent}. At the fixed external pressure of 1 atmosphere, the pure solvent boils at {pureCount, plural, one {{pure} degree Celsius} other {{pure} degrees Celsius}} and the solution boils at {solutionCount, plural, one {{solution} degree Celsius} other {{solution} degrees Celsius}}. The boiling-point elevation is {elevationCount, plural, one {{elevation} degree Celsius} other {{elevation} degrees Celsius}} for molality {molality} and particle factor {factor}.`,
            },
            {
              solvent: p,
              pure: R(n, i.pureBoilingPointCelsius, 1),
              pureCount: i.pureBoilingPointCelsius,
              solution: R(n, i.solutionBoilingPointCelsius, 2),
              solutionCount: i.solutionBoilingPointCelsius,
              elevation: R(n, i.deltaBoilingPointCelsius, 2),
              elevationCount: i.deltaBoilingPointCelsius,
              molality: R(n, i.initial_solute_molality, 2),
              factor: R(n, i.initial_particle_factor, 0),
            },
          );
        return (0, D.jsx)(_, {
          ...y(t),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: o, xMax: s, yMin: c, yMax: l },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `pure-solvent`,
              kind: `polyline`,
              points: z(o, s, (e) => x(e, i.solvent)),
              stroke: O,
              strokeWidth: 2.3,
            },
            {
              id: `solution`,
              kind: `polyline`,
              points: z(o, s, (e) => T(e, i)),
              stroke: k,
              strokeWidth: 2.3,
            },
          ],
          segments: g,
          points: v,
          annotations: a
            ? void 0
            : [
                {
                  kind: `frameLabel`,
                  anchor: `top-center`,
                  offsetPx: 18,
                  label: n.formatMessage({
                    id: `learningBlock.boilingPointElevation.axis.pressure`,
                    defaultMessage: `Vapor pressure (atm)`,
                  }),
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: 1,
                  line: `none`,
                  anchor: `left`,
                  offsetPx: -9,
                  label: n.formatMessage({
                    id: `learningBlock.boilingPointElevation.externalPressure`,
                    defaultMessage: `Pₑₓₜ · 1 atm`,
                  }),
                },
              ],
          ariaLabel: b,
          showCoordinateTooltip: !1,
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.boilingPointElevation.axis.temperature`,
                defaultMessage: `Temperature (°C)`,
              }),
        });
      }));
  }))();
}
U();
export {
  B as BoilingPointElevationCaption,
  V as BoilingPointElevationControls,
  H as BoilingPointElevationVisualization,
};
//# sourceMappingURL=visualization-4e3861c37fb5.js.map
