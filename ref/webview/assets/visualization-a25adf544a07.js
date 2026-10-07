import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as _,
  t as v,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  n as y,
  t as b,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import {
  a as x,
  c as S,
  d as C,
  f as w,
  i as T,
  l as E,
  o as D,
  p as O,
  r as k,
  s as A,
  t as j,
  u as M,
} from "./model-9a70bfbca159.js";
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (o(),
      n(),
      b(),
      s(),
      p(),
      d(),
      h(),
      _(),
      E(),
      (N = i()),
      (P = `var(--learning-block-color-companion)`),
      (F = `var(--learning-block-accent)`),
      (I = `var(--learning-block-color-secondary)`),
      (L = `var(--learning-block-color-third)`),
      (R = `var(--learning-block-color-fourth)`),
      (z = M(k.min, T.temperature, w)),
      (B = M(T.temperature, j.temperature, O)),
      (V = [
        { x: T.temperature, y: T.pressure },
        { x: x(k.max), y: k.max },
      ]),
      (H = {
        solid: t({
          id: `learningBlock.phaseDiagram.region.solid`,
          defaultMessage: `Solid`,
        }),
        liquid: t({
          id: `learningBlock.phaseDiagram.region.liquid`,
          defaultMessage: `Liquid`,
        }),
        gas: t({
          id: `learningBlock.phaseDiagram.region.gas`,
          defaultMessage: `Gas`,
        }),
        supercritical: t({
          id: `learningBlock.phaseDiagram.region.supercritical`,
          defaultMessage: `Supercritical`,
        }),
        "solid-gas": t({
          id: `learningBlock.phaseDiagram.region.solidGas`,
          defaultMessage: `Solid + gas coexist`,
        }),
        "solid-liquid": t({
          id: `learningBlock.phaseDiagram.region.solidLiquid`,
          defaultMessage: `Solid + liquid coexist`,
        }),
        "liquid-gas": t({
          id: `learningBlock.phaseDiagram.region.liquidGas`,
          defaultMessage: `Liquid + gas coexist`,
        }),
        triple: t({
          id: `learningBlock.phaseDiagram.region.triple`,
          defaultMessage: `Triple point`,
        }),
        critical: t({
          id: `learningBlock.phaseDiagram.region.critical`,
          defaultMessage: `Critical point`,
        }),
      }),
      (U = (e, t) => e.formatMessage(H[t])),
      (W = (e, t) =>
        t === `triple`
          ? e.formatMessage({
              id: `learningBlock.phaseDiagram.state.triple`,
              defaultMessage: `Triple point: solid + liquid + gas coexist`,
            })
          : t === `critical`
            ? e.formatMessage({
                id: `learningBlock.phaseDiagram.state.critical`,
                defaultMessage: `Critical point: liquid-gas coexistence ends`,
              })
            : U(e, t)),
      (G = (e, t) => {
        let n = A(t);
        return n === `gas-only`
          ? e.formatMessage({
              id: `learningBlock.phaseDiagram.heating.gasOnly`,
              defaultMessage: `Heat: gas only (no boundary)`,
            })
          : n === `sublimation`
            ? e.formatMessage({
                id: `learningBlock.phaseDiagram.heating.sublimation`,
                defaultMessage: `Heat: solid → gas (sublimation)`,
              })
            : n === `triple`
              ? e.formatMessage({
                  id: `learningBlock.phaseDiagram.heating.triple`,
                  defaultMessage: `Heat: solid → gas (triple)`,
                })
              : n === `melting-critical`
                ? e.formatMessage({
                    id: `learningBlock.phaseDiagram.heating.critical`,
                    defaultMessage: `Heat: melt → critical`,
                  })
                : n === `melting-supercritical`
                  ? e.formatMessage({
                      id: `learningBlock.phaseDiagram.heating.supercritical`,
                      defaultMessage: `Heat: melt → supercritical (no vaporization)`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.phaseDiagram.heating.vaporization`,
                      defaultMessage: `Heat: melt → vaporize`,
                    });
      }),
      (K = (e, t) => {
        let n = D(t);
        return n === `deposition`
          ? e.formatMessage({
              id: `learningBlock.phaseDiagram.compression.deposition`,
              defaultMessage: `Compress: gas → solid (deposition)`,
            })
          : n === `triple`
            ? e.formatMessage({
                id: `learningBlock.phaseDiagram.compression.triple`,
                defaultMessage: `Compress: gas → solid (triple)`,
              })
            : n === `condensation`
              ? e.formatMessage({
                  id: `learningBlock.phaseDiagram.compression.condensationOnly`,
                  defaultMessage: `Compress: gas → liquid (condensation)`,
                })
              : n === `critical`
                ? e.formatMessage({
                    id: `learningBlock.phaseDiagram.compression.critical`,
                    defaultMessage: `Compress: gas → critical`,
                  })
                : n === `supercritical`
                  ? e.formatMessage({
                      id: `learningBlock.phaseDiagram.compression.supercritical`,
                      defaultMessage: `Compress: gas → supercritical (no boundary)`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.phaseDiagram.compression.condensationFreezing`,
                      defaultMessage: `Compress: condense → freeze`,
                    });
      }),
      (q = ({ values: e }) => {
        let t = r(),
          n = C(e),
          i = W(t, S(n));
        return (0, N.jsx)(u, {
          reserveLines: 2,
          children: (0, N.jsx)(c, {
            content: `${i} · ${G(t, n.pressure)} · ${K(t, n.temperature)}`,
          }),
        });
      }),
      (J = ({ values: e, setValues: t }) => {
        let n = r(),
          i = C(e),
          o = f(n),
          s = (e) =>
            t(
              (t) => C({ ...t, ...e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, N.jsx)(l, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.phaseDiagram.controls.description`,
            defaultMessage: `Temperature and pressure sliders move the state across the phase diagram and update the heating and compression paths.`,
          }),
          children: (0, N.jsx)(m, {
            inputs: [
              {
                variable: n.formatMessage({
                  id: `learningBlock.phaseDiagram.control.temperature`,
                  defaultMessage: `Relative temperature`,
                }),
                min: k.min,
                max: k.max,
                step: k.step,
                value: i.temperature,
                minSliderWidthPx: 164,
                ...o,
                onChange: (e) => s({ temperature: e }),
              },
              {
                variable: n.formatMessage({
                  id: `learningBlock.phaseDiagram.control.pressure`,
                  defaultMessage: `Relative pressure`,
                }),
                min: k.min,
                max: k.max,
                step: k.step,
                value: i.pressure,
                minSliderWidthPx: 164,
                ...o,
                onChange: (e) => s({ pressure: e }),
              },
            ],
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = C(e),
          a = t === `thumbnail`,
          { isWideLayout: o, visualizationRef: s } = y({
            disabled: t === `thumbnail`,
            minWidth: 640,
          }),
          c = S(i),
          l = W(n, c),
          u = U(n, `solid`),
          d = U(n, `liquid`),
          f = U(n, `gas`),
          p = U(n, `supercritical`),
          m = U(n, `triple`),
          h = U(n, `critical`),
          _ = [
            {
              points: [
                { x: 0, y: 100 },
                { x: V[1].x, y: 100 },
                ...V.slice().reverse(),
                ...z.slice().reverse(),
                { x: 0, y: 2 },
              ],
              fill: I,
              opacity: 0.12,
            },
            {
              points: [
                ...B,
                { x: j.temperature, y: 100 },
                { x: V[1].x, y: 100 },
                ...V.slice().reverse(),
              ],
              fill: L,
              opacity: 0.13,
            },
            {
              points: [
                { x: 0, y: 0 },
                { x: 100, y: 0 },
                { x: 100, y: j.pressure },
                { x: j.temperature, y: j.pressure },
                ...B.slice().reverse(),
                ...z.slice().reverse(),
              ],
              fill: R,
              opacity: 0.11,
            },
          ],
          b = [
            {
              x: T.temperature,
              y: T.pressure,
              appearance: { radius: a ? 3 : 3.7, fill: P },
            },
            {
              x: j.temperature,
              y: j.pressure,
              appearance: { radius: a ? 3 : 3.7, fill: P },
            },
            {
              x: i.temperature,
              y: i.pressure,
              appearance: {
                radius: a ? 4 : 5,
                fill: F,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
              },
            },
          ],
          x = (e, t, n, r = `foreground_text`) => ({
            from: { x: e - 0.1, y: t },
            to: { x: e + 0.1, y: t },
            kind: `guide`,
            label: n,
            labelStyle: r,
            labelPlacement: `above`,
            labelOffsetPx: 0,
            stroke: `transparent`,
            strokeWidth: 0,
          }),
          w = a
            ? [x(15, 63, u), x(52, 84, d), x(72, 18, f)]
            : [
                x(16, 64, u),
                x(40, 77, d),
                x(72, 16, f),
                x(74, 96, p),
                x(36, 11, m, `background_text`),
                x(o ? 87 : 66, o ? 63 : 57, h, `background_text`),
                {
                  from: { x: 0, y: i.pressure },
                  to: { x: 100, y: i.pressure },
                  kind: `guide`,
                  stroke: F,
                  strokeDasharray: `4 4`,
                  opacity: 0.52,
                },
                {
                  from: { x: i.temperature, y: 0 },
                  to: { x: i.temperature, y: 100 },
                  kind: `guide`,
                  stroke: F,
                  strokeDasharray: `4 4`,
                  opacity: 0.34,
                },
              ],
          E = a
            ? n.formatMessage(
                {
                  id: `learningBlock.phaseDiagram.visualization.thumbnailDescription`,
                  defaultMessage: `Phase diagram thumbnail. The selected state is {region}.`,
                },
                { region: l },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.phaseDiagram.visualization.description`,
                  defaultMessage: `Pressure-temperature phase diagram with relative axes. The selected state is {region} at temperature {temperature} and pressure {pressure}. {heating}. {compression}.`,
                },
                {
                  region: l,
                  temperature: n.formatNumber(i.temperature),
                  pressure: n.formatNumber(i.pressure),
                  heating: G(n, i.pressure),
                  compression: K(n, i.temperature),
                },
              );
        return (0, N.jsx)(g, {
          containerRef: s,
          ...v(t),
          wideLayoutWidth: a ? void 0 : `44rem`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 100 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: _,
          segments: w,
          points: b,
          series: [
            {
              id: `sublimation`,
              kind: `polyline`,
              points: z,
              stroke: P,
              strokeWidth: a ? 2.5 : 2.2,
            },
            {
              id: `fusion`,
              kind: `polyline`,
              points: V,
              stroke: P,
              strokeWidth: a ? 2.5 : 2.2,
            },
            {
              id: `vaporization`,
              kind: `polyline`,
              points: B,
              stroke: P,
              strokeWidth: a ? 2.5 : 2.2,
            },
          ],
          ariaLabel: E,
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.phaseDiagram.axis.temperature`,
                defaultMessage: `Temperature`,
              }),
          yAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.phaseDiagram.axis.pressure`,
                defaultMessage: `Pressure`,
              }),
          showCoordinateTooltip: !1,
        });
      }));
  }))();
}
X();
export {
  q as PhaseDiagramCaption,
  J as PhaseDiagramControls,
  Y as PhaseDiagramVisualization,
};
//# sourceMappingURL=visualization-a25adf544a07.js.map
