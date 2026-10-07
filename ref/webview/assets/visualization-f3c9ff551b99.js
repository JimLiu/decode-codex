import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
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
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as x,
  i as S,
  n as C,
  o as w,
  r as T,
  s as E,
  t as D,
} from "./model-65a9d8a035a9.js";
var O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (s(),
      r(),
      c(),
      f(),
      h(),
      _(),
      y(),
      w(),
      (O = a()),
      (k = `color-mix(in srgb, var(--text-secondary) 78%, transparent)`),
      (A = `var(--learning-block-accent)`),
      (j = {
        single: t({
          id: `learningBlock.bondEnergyCurve.controls.single`,
          defaultMessage: `Single`,
        }),
        double: t({
          id: `learningBlock.bondEnergyCurve.controls.double`,
          defaultMessage: `Double`,
        }),
        triple: t({
          id: `learningBlock.bondEnergyCurve.controls.triple`,
          defaultMessage: `Triple`,
        }),
      }),
      (M = (e, t) => e.formatMessage(j[t])),
      (N = ({ values: e }) => {
        let t = i(),
          n = S(e),
          r =
            n.regime === `repulsive`
              ? t.formatMessage({
                  id: `learningBlock.bondEnergyCurve.caption.repulsive`,
                  defaultMessage: `Repulsive: forcing the atoms closer raises potential energy`,
                })
              : n.regime === `equilibrium`
                ? t.formatMessage({
                    id: `learningBlock.bondEnergyCurve.caption.equilibrium`,
                    defaultMessage: `Equilibrium: forces balance; separation requires energy`,
                  })
                : n.regime === `attractive`
                  ? t.formatMessage({
                      id: `learningBlock.bondEnergyCurve.caption.attractive`,
                      defaultMessage: `Attractive: energy falls as the bond forms, releasing energy`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.bondEnergyCurve.caption.separated`,
                      defaultMessage: `Separated atoms: interaction is negligible and energy is near zero`,
                    });
        return (0, O.jsx)(d, {
          reserveLines: 2,
          children: (0, O.jsx)(l, { content: r }),
        });
      }),
      (P = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = E(e),
          s = p(C.map((e, t) => ({ value: t, label: M(r, e) })));
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(n, {
            id: `learningBlock.bondEnergyCurve.controls`,
            defaultMessage: `Choose a covalent bond order and vary the internuclear distance. The marker follows the selected potential-energy curve through repulsive, equilibrium, attractive, and separated states.`,
          }),
          children: (0, O.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: C.indexOf(a.bond_order),
                options: s,
                variable: r.formatMessage({
                  id: `learningBlock.bondEnergyCurve.controls.order`,
                  defaultMessage: `Bond order`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.bondEnergyCurve.controls.orderAria`,
                  defaultMessage: `Covalent bond order`,
                }),
                onChange: (e) => {
                  let n = C[e] ?? `single`;
                  t(
                    { ...a, bond_order: n, distance: D[n].equilibrium },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              m(`distance`, T, a, t, {
                variable: r.formatMessage({
                  id: `learningBlock.bondEnergyCurve.controls.distance`,
                  defaultMessage: `Distance`,
                }),
                variableFormat: `text`,
                unit: r.formatMessage({
                  id: `learningBlock.bondEnergyCurve.controls.relative`,
                  defaultMessage: `relative`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.bondEnergyCurve.controls.distanceAria`,
                  defaultMessage: `Internuclear distance`,
                }),
              }),
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = t === `thumbnail`,
          { bond: a, bond_order: o, distance: s, energy: c, regime: l } = S(e),
          u = C.map((e) => ({
            label: M(n, e),
            stroke: D[e].color,
            active: e === o,
          })),
          d = {
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0.72, xMax: 4.35, yMin: -2.5, yMax: 3.75 },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: C.map((e) => ({
              id: `${e}-bond`,
              kind: `polyline`,
              points: x(e),
              stroke: D[e].color,
              strokeWidth: e === o ? 2.8 : 2,
              opacity: e === o ? 1 : 0.9,
            })),
            legend: r ? void 0 : u,
            segments: [
              {
                from: { x: T.min, y: 0 },
                to: { x: T.max, y: 0 },
                kind: `guide`,
                stroke: k,
                strokeWidth: r ? 1.3 : 1.2,
                strokeDasharray: `4 4`,
                label: r
                  ? void 0
                  : n.formatMessage({
                      id: `learningBlock.bondEnergyCurve.reference`,
                      defaultMessage: `Separated · 0`,
                    }),
                labelStyle: `background_text`,
                labelPlacement: `above`,
                labelOffsetPx: 4,
              },
              {
                from: { x: a.equilibrium, y: -a.depth },
                to: { x: a.equilibrium, y: 0 },
                kind: `measurement`,
                stroke: A,
                strokeWidth: r ? 2 : 1.9,
                endMarker: `arrow`,
                label: r
                  ? void 0
                  : n.formatMessage({
                      id: `learningBlock.bondEnergyCurve.bondEnergy`,
                      defaultMessage: `Bond energy`,
                    }),
                labelStyle: `background_text`,
                labelPlacement: `above`,
                labelOffsetPx: 57,
              },
              {
                from: { x: a.equilibrium, y: -a.depth },
                to: { x: a.equilibrium, y: -2.08 },
                kind: `guide`,
                stroke: k,
                strokeWidth: r ? 1.25 : 1.15,
                strokeDasharray: `4 4`,
                label: r ? void 0 : `rₑ`,
                labelStyle: `background_text`,
                labelPlacement: `below`,
                labelOffsetPx: 3,
              },
              {
                from: { x: s, y: c },
                to: { x: s, y: -2.08 },
                kind: `guide`,
                stroke: A,
                strokeWidth: r ? 1.2 : 1,
                strokeDasharray: `2 4`,
                opacity: 0.82,
              },
            ],
            points: [
              {
                x: a.equilibrium,
                y: -a.depth,
                appearance: {
                  fill: A,
                  stroke: `var(--bg-primary)`,
                  strokeWidth: r ? 1.15 : 1.6,
                  radius: r ? 3.7 : 4.3,
                },
              },
              {
                x: s,
                y: c,
                appearance: {
                  fill: `var(--bg-primary)`,
                  stroke: A,
                  strokeWidth: r ? 2.2 : 2,
                  radius: r ? 4.1 : 5,
                },
              },
            ],
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.bondEnergyCurve.visualization`,
                defaultMessage: `Bond-energy curves for single, double, and triple covalent bonds. The selected {order, select, single {single} double {double} triple {triple} other {covalent}} bond is at relative internuclear distance {distance} in the {regime, select, repulsive {repulsive} equilibrium {equilibrium} attractive {attractive} separated {separated} other {current}} region. Its equilibrium length is {equilibrium}; the well depth shows the positive energy required to separate it. Higher-order bonds are shorter and stronger.`,
              },
              {
                order: o,
                distance: n.formatNumber(s, { maximumFractionDigits: 2 }),
                regime: l,
                equilibrium: n.formatNumber(a.equilibrium, {
                  maximumFractionDigits: 2,
                }),
              },
            ),
            showCoordinateTooltip: !1,
            seriesStrokeWidthScale: r ? 1.5 : 1,
            xAxisLabel: r
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.bondEnergyCurve.axis.distance`,
                  defaultMessage: `Internuclear distance`,
                }),
            xAxisLabelPlacement: `frame`,
            yAxisLabel: r
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.bondEnergyCurve.axis.energy`,
                  defaultMessage: `Energy`,
                }),
          };
        return r
          ? (0, O.jsx)(v, { ...b(t), ...d })
          : (0, O.jsx)(`div`, {
              className: `text-token-text-primary w-full`,
              "data-learning-block-wide-width": `full`,
              children: (0, O.jsx)(v, { ...d }),
            });
      }));
  }))();
}
I();
export {
  N as BondEnergyCurveCaption,
  P as BondEnergyCurveControls,
  F as BondEnergyCurveVisualization,
};
//# sourceMappingURL=visualization-f3c9ff551b99.js.map
