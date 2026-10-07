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
import { r as f, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as h,
  i as g,
  n as _,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as v,
  t as te,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as ne, r as re } from "./tokenize-math-block-92dba400da42.js";
import { n as y, t as b } from "./type-27959fdf7d51.js";
var x, S, ie, C, w, T, E, D, O, k, A, j, ae, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (_(),
      b(),
      ({ slope: x, x1: S, y1: ie } = y.parameters),
      (C = { xMin: -10, xMax: 10, yMin: -10, yMax: 10 }),
      (w = 3),
      (T = 20),
      (E = 6),
      (D = 0.12),
      (O = 0.06),
      (k = 0.04),
      (A = 0.3),
      (j = (e) => Number((Math.abs(e) < 1e-9 ? 0 : e).toFixed(1)).toString()),
      (ae = (e) =>
        Number((Math.abs(e) < 1e-12 ? 0 : e).toPrecision(4)).toString()),
      (M = (e) => {
        let [t, n] = (Object.is(e, -0) ? 0 : e).toString().split(`e`);
        return n === void 0 ? t : `${t}\\times10^{${Number(n)}}`;
      }),
      (N = (e) => ({ x1: g(e.x1, S), y1: g(e.y1, ie), slope: g(e.slope, x) })),
      (P = (e, t) =>
        t === 0 ? e : `${e} ${t < 0 ? `+` : `-`} ${M(Math.abs(t))}`),
      (F = (e, t) => {
        let n = P(`x`, t),
          r = t !== 0;
        return e === `0`
          ? `0`
          : e === `1`
            ? n
            : e === `-1`
              ? r
                ? `-\\left(${n}\\right)`
                : `-x`
              : r
                ? `${e}\\left(${n}\\right)`
                : `${e}x`;
      }),
      (I = (e) => {
        let t = N(e),
          n = t.slope * 4,
          r = t.y1 - t.slope * t.x1,
          i = M(t.slope);
        return {
          values: t,
          rise: n,
          run: 4,
          anchor: { x: t.x1, y: t.y1 },
          corner: { x: t.x1 + 4, y: t.y1 },
          endpoint: { x: t.x1 + 4, y: t.y1 + n },
          slope: t.slope,
          intercept: r,
          slopeLatex: i,
          slopeCalculationLatex: `m = ${i}`,
          pointSlopeEquationLatex: `${P(`y`, t.y1)} = ${F(i, t.x1)}`,
        };
      }),
      (L = (e, t) => {
        if (
          [e, t].every(
            (e) =>
              e.x >= C.xMin + w &&
              e.x <= C.xMax - w &&
              e.y >= C.yMin + w &&
              e.y <= C.yMax - w,
          )
        )
          return C;
        let n = (e.x + t.x) / 2,
          r = (e.y + t.y) / 2,
          i = Math.max(T, Math.abs(t.x - e.x) + E, Math.abs(t.y - e.y) + E) / 2;
        return { xMin: n - i, xMax: n + i, yMin: r - i, yMax: r + i };
      }),
      (R = ({ rise: e, run: t, viewportBounds: n }) => {
        let r = n.xMax - n.xMin,
          i = Math.abs(e),
          a = i / r,
          o = t / r,
          s = a >= O && o >= O;
        return {
          markerSize: s ? Math.min(r * k, i * A, t * A) : 0,
          showRiseLabel: a >= D,
          showRightAngleMarker: s,
          showRunLabel: o >= D,
        };
      }),
      (z = (e) => Math.round(e * 2) / 2));
  }))();
}
var V, H, U, W, G, K, q, J, oe, Y, X, se, ce, Z, Q, $, le, ue, de;
function fe() {
  return (fe = e(() => {
    (s(),
      (V = i()),
      n(),
      _(),
      c(),
      f(),
      ne(),
      p(),
      v(),
      b(),
      B(),
      (H = a()),
      (U = y.parameters.x1),
      (W = y.parameters.y1),
      (G = y.parameters.slope),
      (K = { baseMin: -8, baseMax: 8, step: 0.5 }),
      (q = { baseMin: -4, baseMax: 4, step: 0.25 }),
      (J = { maxFractionDigits: 1 }),
      (oe = { maxFractionDigits: 2 }),
      (Y = `var(--learning-block-color-primary)`),
      (X = `var(--learning-block-color-companion)`),
      (se = `Δx`),
      (ce = `Δy`),
      (Z = (e, t) =>
        e.formatNumber(Number(j(t)), {
          maximumFractionDigits: 1,
          useGrouping: !1,
        })),
      (Q = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.pointSlopeLine.coordinateLabel`,
            defaultMessage: `({x}, {y})`,
          },
          { x: Z(e, t.x), y: Z(e, t.y) },
        )),
      ($ = (e, t, n) => `${t} = ${Z(e, n)}`),
      (le = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = I(e),
          c = (e) => {
            (0, V.startTransition)(() => {
              i(
                (t) => N({ ...t, ...e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          { inputSelectorProps: l } = h({
            allowed: U,
            control: K,
            onChange: (e) => c({ x1: e }),
            options: J,
            value: s.values.x1,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = h({
            allowed: W,
            control: K,
            onChange: (e) => c({ y1: e }),
            options: J,
            value: s.values.y1,
            valuesVersion: n,
          }),
          { inputSelectorProps: f } = h({
            allowed: G,
            control: q,
            onChange: (e) => c({ slope: e }),
            options: oe,
            value: s.values.slope,
            valuesVersion: n,
          }),
          p = a.formatMessage({
            id: `learningBlock.pointSlopeLine.xCoordinateControlAriaLabel`,
            defaultMessage: `x-coordinate of point P`,
          }),
          m = a.formatMessage({
            id: `learningBlock.pointSlopeLine.yCoordinateControlAriaLabel`,
            defaultMessage: `y-coordinate of point P`,
          }),
          g = a.formatMessage({
            id: `learningBlock.pointSlopeLine.slopeControlAriaLabel`,
            defaultMessage: `Slope of the line`,
          });
        return (0, H.jsx)(u, {
          screenReaderContent: (0, H.jsx)(t, {
            id: `learningBlock.pointSlopeLine.controlsDescription`,
            defaultMessage: `Set point P with its x- and y-coordinates, then set the line's slope. You can also drag P without changing the slope.`,
          }),
          children: (0, H.jsx)(ee, {
            inputs: [
              { variable: `x_1`, variableFormat: `katex`, ...l, ariaLabel: p },
              { variable: `y_1`, variableFormat: `katex`, ...d, ariaLabel: m },
              { variable: `m`, variableFormat: `katex`, ...f, ariaLabel: g },
            ],
          }),
        });
      }),
      (ue = ({ values: e }) => {
        "use forget";
        let t = I(e);
        return (0, H.jsx)(d, {
          children: (0, H.jsx)(l, {
            content: t.pointSlopeEquationLatex,
            format: `katex`,
          }),
        });
      }),
      (de = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = I(e),
          s = n === `thumbnail`,
          c = (0, V.useMemo)(
            () => L(a.anchor, a.endpoint),
            [a.anchor, a.endpoint],
          ),
          l = R({ rise: a.rise, run: a.run, viewportBounds: c }),
          u = $(i, se, a.run),
          d = $(i, ce, a.rise),
          f = (0, V.useMemo)(
            () => re(`y = ${a.slope}x + ${a.intercept}`),
            [a.intercept, a.slope],
          ),
          ee = [
            {
              ...a.anchor,
              label: Q(i, a.anchor),
              variableName: `P`,
              labelPosition: `left`,
              labelStyle: `interactive_pill`,
              style: `handle`,
              draggable: !s,
              appearance: {
                fill: Y,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: s ? 3.5 : 5,
              },
            },
            {
              ...a.endpoint,
              style: `dot`,
              appearance: {
                fill: X,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: s ? 3.5 : 4,
              },
            },
          ],
          p = [
            {
              id: `run`,
              from: a.anchor,
              to: a.corner,
              label: s || !l.showRunLabel ? void 0 : u,
              labelPlacement: a.rise >= 0 ? `below` : `above`,
              labelOffsetPx: 8,
              labelStyle: `background_text`,
              stroke: X,
              strokeWidth: 2,
              strokeDasharray: `5 4`,
              opacity: 0.9,
            },
            ...(Math.abs(a.rise) > 1e-9
              ? [
                  {
                    id: `rise`,
                    from: a.corner,
                    to: a.endpoint,
                    label: s || !l.showRiseLabel ? void 0 : d,
                    labelPlacement:
                      a.corner.y <= 0 && a.endpoint.y >= 0
                        ? `above`
                        : a.corner.y >= 0 && a.endpoint.y <= 0
                          ? `below`
                          : `right`,
                    labelOffsetPx: 16,
                    labelStyle: `background_text`,
                    stroke: X,
                    strokeWidth: 2,
                    strokeDasharray: `5 4`,
                    opacity: 0.9,
                  },
                ]
              : []),
          ],
          h = Math.sign(a.rise),
          g =
            h === 0 || !l.showRightAngleMarker
              ? []
              : [
                  {
                    kind: `outline`,
                    points: [
                      a.corner,
                      { x: a.corner.x - l.markerSize, y: a.corner.y },
                      {
                        x: a.corner.x - l.markerSize,
                        y: a.corner.y + h * l.markerSize,
                      },
                      { x: a.corner.x, y: a.corner.y + h * l.markerSize },
                    ],
                    stroke: X,
                    strokeWidth: 1.4,
                    opacity: 0.8,
                  },
                ],
          _ = i.formatMessage(
            {
              id: `learningBlock.pointSlopeLine.visualizationDescription`,
              defaultMessage: `Point-slope graph through input point P at {anchor} with slope {slope}. The derived rise-run triangle ends at {endpoint}.`,
            },
            {
              anchor: Q(i, a.anchor),
              endpoint: Q(i, a.endpoint),
              slope: i.formatNumber(Number(ae(a.slope)), {
                maximumSignificantDigits: 4,
                useGrouping: !1,
              }),
            },
          ),
          v = (e, n, r) => {
            t((t) => {
              let n = I(t);
              return e === 0
                ? N({ ...n.values, x1: z(r.x), y1: z(r.y) })
                : null;
            }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          };
        return f
          ? (0, H.jsx)(m, {
              ...te(n),
              viewport: {
                mode: `bounds`,
                bounds: c,
                equalScale: !0,
                paddingUnits: 0,
                refreshOnDataChange: !0,
              },
              series: [
                {
                  id: `point-slope-line`,
                  kind: `sampled-function`,
                  rpn: f,
                  stroke: Y,
                  strokeWidth: s ? 2.4 : 2.2,
                  opacity: 0.96,
                },
              ],
              segments: p,
              polygons: g,
              points: ee,
              onDragPoint: s ? void 0 : v,
              ariaLabel: _,
              showCoordinateTooltip: !1,
              squarePlot: !0,
            })
          : null;
      }));
  }))();
}
fe();
export {
  ue as PointSlopeLineCaption,
  le as PointSlopeLineControls,
  de as PointSlopeLineVisualization,
};
//# sourceMappingURL=visualization-e43d0f01871a.js.map
