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
import { a as f, i as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
import { n as C, t as w } from "./math-block-drag-point-7840c60eb654.js";
import {
  a as T,
  i as E,
  o as D,
  r as O,
  s as k,
  t as A,
} from "./model-6b56e43ed230.js";
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (s(),
      (j = i()),
      n(),
      c(),
      h(),
      x(),
      p(),
      _(),
      y(),
      C(),
      E(),
      (M = a()),
      (N = (e, t, n) => Math.min(n, Math.max(t, e))),
      (P = (e) => ((e % 360) + 360) % 360),
      (F = (e, t) => {
        let n = Math.abs(P(e) - P(t));
        return Math.min(n, 360 - n);
      }),
      (I = (e) => {
        let t = P(e);
        return t >= A.min && t <= A.max
          ? t
          : F(t, A.min) < F(t, A.max)
            ? A.min
            : A.max;
      }),
      (L = {
        mode: `bounds`,
        bounds: { xMin: -7, xMax: 7, yMin: -2.8, yMax: 11.2 },
        paddingUnits: 0,
        equalScale: !0,
        equalScaleMode: `preserve-bounds`,
      }),
      (R = null),
      (z = new Set()),
      (B = (e) => {
        R = e;
        for (let t of z) t(e);
      }),
      (V = (e) => (
        z.add(e),
        e(R),
        () => {
          z.delete(e);
        }
      )),
      (H = (e, t, n = 1) => {
        let r = Number(t.toFixed(n));
        return m(e, Object.is(r, -0) ? 0 : r, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        });
      }),
      (U = (e, t) => {
        let n = k(D(t));
        return `c=\\sqrt{${S(H(e, n.sideA))}^2+${S(H(e, n.sideB))}^2-2(${S(H(e, n.sideA))})(${S(H(e, n.sideB))})\\cos(${S(H(e, n.angleDeg, 0))}^\\circ)}=${S(H(e, n.sideC, 2))}`;
      }),
      (W = ({ values: e }) => {
        let t = r();
        return (0, M.jsx)(d, {
          children: (0, M.jsx)(l, { content: U(t, e), format: `katex` }),
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = D(e),
          s = k(a),
          c = (e) => {
            n(D(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, M.jsx)(u, {
          screenReaderContent: (0, M.jsxs)(M.Fragment, {
            children: [
              (0, M.jsx)(t, {
                id: `naZCQ5`,
                defaultMessage: `Change the two adjacent side lengths and their included angle. The opposite side updates by the law of cosines.`,
              }),
              (0, M.jsx)(t, {
                id: `ebm9VG`,
                defaultMessage: `The computed opposite side c is {sideC}.`,
                values: { sideC: H(i, s.sideC, 2) },
              }),
            ],
          }),
          children: (0, M.jsx)(g, {
            inputs: [
              {
                variable: `a`,
                variableFormat: `katex`,
                min: O.min,
                max: O.max,
                step: O.step,
                value: a.sideA,
                formatValueForInput: (e) => H(i, e, 1),
                parseInputValue: (e) => f(i, e),
                onActiveChange: (e) => B(e ? `a` : null),
                onChange: (e) => c({ ...a, sideA: e }),
              },
              {
                variable: `b`,
                variableFormat: `katex`,
                min: O.min,
                max: O.max,
                step: O.step,
                value: a.sideB,
                formatValueForInput: (e) => H(i, e, 1),
                parseInputValue: (e) => f(i, e),
                onActiveChange: (e) => B(e ? `b` : null),
                onChange: (e) => c({ ...a, sideB: e }),
              },
              {
                variable: `C`,
                variableFormat: `katex`,
                unit: `°`,
                min: A.min,
                max: A.max,
                step: A.step,
                value: a.angleDeg,
                formatValueForInput: (e) => H(i, e, 0),
                parseInputValue: (e) => f(i, e),
                onActiveChange: (e) => B(e ? `C` : null),
                onChange: (e) => c({ ...a, angleDeg: e }),
              },
            ],
          }),
        });
      }),
      (K = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = D(e),
          o = (0, j.useMemo)(() => k(a), [a.angleDeg, a.sideA, a.sideB]),
          s = n === `thumbnail`,
          [c, l] = (0, j.useState)(null);
        (0, j.useEffect)(() => V(l), []);
        let u = w(t, (e, t, n) => {
            if (e === 1) {
              let e = N(n.x, O.min, O.max);
              return e === a.sideA ? null : D({ ...a, sideA: e });
            }
            if (e !== 2) return null;
            let r = N(Math.hypot(n.x, n.y), O.min, O.max),
              i = I(T(Math.atan2(n.y, n.x))),
              o = D({ ...a, sideB: r, angleDeg: i });
            return o.sideB === a.sideB && o.angleDeg === a.angleDeg ? null : o;
          }),
          d = (e, t) => (s ? void 0 : `${e} = ${H(i, t, 1)}`),
          f = [
            {
              id: `side-a`,
              kind: `measurement`,
              from: o.origin,
              to: o.endpointA,
              label: d(`a`, o.sideA),
              labelPlacement: `below`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: s ? 2.8 : 2.4,
            },
            {
              id: `side-b`,
              kind: `measurement`,
              from: o.origin,
              to: o.endpointB,
              label: d(`b`, o.sideB),
              labelPlacement: `left`,
              labelOffsetPx: o.angleDeg >= 120 ? 22 : 16,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: s ? 2.8 : 2.4,
            },
            {
              id: `side-c`,
              from: o.endpointA,
              to: o.endpointB,
              label: d(`c`, o.sideC),
              labelPlacement: `above`,
              labelOffsetPx:
                o.angleDeg <= 60 ? 28 : o.angleDeg >= 120 ? 30 : 16,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: s ? 2.8 : 2.4,
            },
          ],
          p = [
            {
              segmentIds: [`side-a`, `side-b`],
              label: s ? void 0 : `${H(i, o.angleDeg, 0)}°`,
              variableName: s ? void 0 : `C`,
              direction: `counterclockwise`,
              active: c === `C`,
              linkedPointIndex: 2,
            },
          ],
          m = s
            ? []
            : [
                {
                  ...o.origin,
                  appearance: {
                    fill: `var(--text-primary)`,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 1.5,
                    radius: 3.2,
                  },
                },
                {
                  ...o.endpointA,
                  draggable: !0,
                  active: c === `a`,
                  style: `handle`,
                },
                {
                  ...o.endpointB,
                  draggable: !0,
                  active: c === `b`,
                  style: `handle`,
                },
              ],
          h = [
            {
              kind: `highlight`,
              points: [o.origin, o.endpointA, o.endpointB],
              fill: `var(--learning-block-color-primary)`,
              opacity: s ? 0.12 : 0.08,
            },
          ],
          g = i.formatMessage(
            {
              id: `learningBlock.lawOfCosines.visualizationAriaLabel`,
              defaultMessage: `Law of cosines triangle. Side a is {sideA}, side b is {sideB}, included angle C is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}, and opposite side c is {sideC}.`,
            },
            {
              sideA: H(i, o.sideA, 1),
              sideB: H(i, o.sideB, 1),
              angleCount: Number(o.angleDeg.toFixed(0)),
              angle: H(i, o.angleDeg, 0),
              sideC: H(i, o.sideC, 2),
            },
          );
        return (0, M.jsx)(v, {
          ...b(n),
          viewport: L,
          squarePlot: !0,
          showAxisLabels: !1,
          showCoordinateTooltip: !1,
          polygons: h,
          segments: f,
          angles: p,
          points: m,
          onDragPoint: s ? void 0 : u,
          ariaLabel: g,
        });
      }));
  }))();
}
q();
export {
  W as LawOfCosinesCaption,
  G as LawOfCosinesControls,
  K as LawOfCosinesVisualization,
};
//# sourceMappingURL=visualization-ca18230d20e4.js.map
