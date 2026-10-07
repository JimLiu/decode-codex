import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as f,
  n as p,
  o as m,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as h, t as g } from "./interactive-chart-a6cd716b321f.js";
import { n as _, t as v } from "./math-block-graph-a434ba164e72.js";
import {
  a as y,
  r as b,
  t as x,
} from "./math-block-graph-thumbnail-6ff2494315d2.js";
import { n as S, r as C } from "./tokenize-math-block-92dba400da42.js";
import { n as w, t as T } from "./type-110ca488953a.js";
var E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (s(),
      (E = i()),
      n(),
      p(),
      u(),
      c(),
      S(),
      _(),
      y(),
      h(),
      T(),
      (D = a()),
      (O = { min: -5, max: 5, step: 0.1 }),
      (k = { min: -10, max: 10, step: 0.1 }),
      (A = w.parameters.slope),
      (j = w.parameters.intercept),
      (M = { baseMin: O.min, baseMax: O.max, step: O.step }),
      (N = { baseMin: k.min, baseMax: k.max, step: k.step }),
      (P = { xDomain: [-11, 11], yDomain: [-11, 11] }),
      (F = {}),
      (I = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = a.formatMessage({
            id: `learningBlock.slopeIntercept.slopeControlLabel`,
            defaultMessage: `m (slope)`,
          }),
          c = a.formatMessage({
            id: `learningBlock.slopeIntercept.interceptControlLabel`,
            defaultMessage: `b (y-intercept)`,
          }),
          { inputSelectorProps: u } = f({
            allowed: A,
            control: M,
            onChange: (t) =>
              i(
                { ...e, slope: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.slope,
            valuesVersion: n,
          }),
          { inputSelectorProps: p } = f({
            allowed: j,
            control: N,
            onChange: (t) =>
              i(
                { ...e, intercept: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.intercept,
            valuesVersion: n,
          });
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(D.Fragment, {
            children: (0, D.jsx)(t, {
              id: `learningBlock.slopeIntercept.slopeAndInterceptSlidersUpdateTheLine`,
              defaultMessage: `Slope and intercept sliders update the line on the graph.`,
            }),
          }),
          children: (0, D.jsx)(d, {
            inputs: [
              { variable: s, variableFormat: `text`, ...u },
              { variable: c, variableFormat: `text`, ...p },
            ],
          }),
        });
      }),
      (L = ({ values: e, presentationMode: t, logEdit: n }) => {
        "use forget";
        let i = r(),
          { bounds: a, safeValue: s } = m({
            allowed: A,
            control: M,
            value: e.slope,
          }),
          { bounds: c, safeValue: l } = m({
            allowed: j,
            control: N,
            value: e.intercept,
          }),
          u = (0, E.useMemo)(() => {
            if (
              a.min === O.min &&
              a.max === O.max &&
              c.min === k.min &&
              c.max === k.max
            )
              return P;
            let e = Math.max(11, Math.abs(s) * 11);
            return { xDomain: P.xDomain, yDomain: [l - e, l + e] };
          }, [c, l, s, a]),
          d = (0, E.useMemo)(() => {
            let e = `y = ${s}x + ${l}`;
            return C(e);
          }, [s, l]),
          f = (0, E.useMemo)(() => (d ? x(d, F, u, t) : null), [u, t, d]),
          p = (0, E.useMemo)(() => {
            let e = [];
            if (!f) return e;
            let t = i.formatMessage({
                id: `learningBlock.slopeIntercept.yInterceptGraphLabel`,
                defaultMessage: `y-intercept`,
              }),
              n = i.formatMessage({
                id: `learningBlock.slopeIntercept.xInterceptGraphLabel`,
                defaultMessage: `x-intercept`,
              });
            if ((e.push({ x: 0, y: l, label: t }), Math.abs(s) > 2 ** -52)) {
              let t = -l / s;
              e.push({ x: t, y: 0, label: n });
            }
            return e;
          }, [f, i, s, l]);
        return !f || !d
          ? null
          : t === `thumbnail`
            ? (0, D.jsx)(v, {
                ...b(t),
                viewport: f,
                series: [{ paths: f.paths, rpn: d }],
                points: p,
                showPointLabels: !0,
                showHoverTooltip: !1,
              })
            : (0, D.jsx)(g, {
                viewport: { xDomain: f.xDomain, yDomain: f.yDomain },
                rpn: d,
                constants: F,
                points: p,
                onViewportPan: () =>
                  n?.(o.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_PAN),
                onViewportReset: () =>
                  n?.(o.CHATGPT_MATH_BLOCK_EDIT_TYPE_GRAPH_VIEWPORT_RESET),
              });
      }));
  }))();
}
R();
export { I as SlopeInterceptControls, L as SlopeInterceptVisualization };
//# sourceMappingURL=visualization-a7f6b4087327.js.map
