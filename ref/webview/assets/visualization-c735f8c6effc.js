import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as ee } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as m,
  t as te,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as h, t as g } from "./math-block-drag-point-7840c60eb654.js";
import { n as _, t as v } from "./type-10f0ea8edfaf.js";
var y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      m(),
      h(),
      v(),
      (y = i()),
      (b = _.parameters.pointAX),
      (x = _.parameters.pointAY),
      (S = _.parameters.segmentLength),
      (C = _.parameters.segmentAngleDeg),
      (w = _.parameters.m),
      (T = _.parameters.n),
      (E = { min: 1, max: 12, step: 1 }),
      (D = {
        pointAX: _.parameters.pointAX.defaultValue,
        pointAY: _.parameters.pointAY.defaultValue,
        segmentLength: _.parameters.segmentLength.defaultValue,
        segmentAngleDeg: _.parameters.segmentAngleDeg.defaultValue,
        m: _.parameters.m.defaultValue,
        n: _.parameters.n.defaultValue,
      }),
      (O = 1e-8),
      (k = `A`),
      (A = `B`),
      (j = `P`),
      (M = `AP`),
      (N = `AB`),
      (P = `PB`),
      (F = 0.2),
      (I = (e, t, n) => Math.min(n, Math.max(t, e))),
      (L = (e, t) => I(Number.isFinite(e) ? e : t.defaultValue, t.min, t.max)),
      (R = (e, t) =>
        I(Math.round(Number.isFinite(e) ? e : t.defaultValue), t.min, t.max)),
      (z = (e) => ({
        pointAX: L(e.pointAX ?? D.pointAX, b),
        pointAY: L(e.pointAY ?? D.pointAY, x),
        segmentLength: L(e.segmentLength ?? D.segmentLength, S),
        segmentAngleDeg: L(e.segmentAngleDeg ?? D.segmentAngleDeg, C),
        m: R(e.m ?? D.m, w),
        n: R(e.n ?? D.n, T),
      })),
      (B = (e) => {
        let t = z(e),
          n = t.m + t.n,
          r = t.m / n,
          i = (t.segmentAngleDeg * Math.PI) / 180,
          a = t.pointAX + t.segmentLength * Math.cos(i),
          o = t.pointAY + t.segmentLength * Math.sin(i);
        return {
          ...t,
          pointBX: a,
          pointBY: o,
          totalParts: n,
          fractionFromA: r,
          point: {
            x: (t.n * t.pointAX + t.m * a) / n,
            y: (t.n * t.pointAY + t.m * o) / n,
          },
        };
      }),
      (V = (e, t) => (t === 0 ? Math.abs(e) : V(t, e % t))),
      (H = (e) => {
        let t = w.min / (w.min + T.max),
          n = w.max / (w.max + T.min),
          r = I(Number.isFinite(e) ? e : 0.5, t, n),
          i = { m: 1, n: 1, error: Math.abs(r - 0.5), parts: 2 };
        for (let e = w.min; e <= w.max; e += 1)
          for (let t = T.min; t <= T.max; t += 1) {
            if (V(e, t) !== 1) continue;
            let n = e + t,
              a = Math.abs(e / n - r);
            (a < i.error - 2 ** -52 ||
              (Math.abs(a - i.error) <= 2 ** -52 && n < i.parts)) &&
              (i = { m: e, n: t, error: a, parts: n });
          }
        return { m: i.m, n: i.n };
      }),
      (U = (e, t, n) => {
        let r = n.x - t.x,
          i = n.y - t.y,
          a = r * r + i * i;
        return a < O ? 0.5 : ((e.x - t.x) * r + (e.y - t.y) * i) / a;
      }),
      (W = (e, t, n) => {
        if (e === 0) return { pointAX: t.x, pointAY: t.y };
        if (e === 1) {
          let e = U(
            t,
            { x: n.pointAX, y: n.pointAY },
            { x: n.pointBX, y: n.pointBY },
          );
          return H(e);
        }
        if (e === 2) {
          let e = t.x - n.pointAX,
            r = t.y - n.pointAY;
          return {
            segmentLength: Math.hypot(e, r),
            segmentAngleDeg: (Math.atan2(r, e) * 180) / Math.PI,
          };
        }
        return null;
      }),
      (G = (e) => ({
        m: { placement: e <= F ? `left` : `below`, offsetPx: e <= F ? 12 : 18 },
        n: {
          placement: e >= 0.8 ? `right` : `above`,
          offsetPx: e >= 0.8 ? 12 : 8,
        },
      })),
      (K = (e) => {
        let t = Number(e.toFixed(2));
        return Object.is(t, -0) ? 0 : t;
      }),
      (q = (e, t) =>
        e.formatNumber(K(t), { maximumFractionDigits: 2, useGrouping: !1 })),
      (J = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.segmentRatio.coordinatePair`,
            defaultMessage: `({x}, {y})`,
          },
          { x: q(e, t.x), y: q(e, t.y) },
        )),
      (Y = (e) => Math.round(e).toString()),
      (X = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = B(e);
        return (0, y.jsx)(u, {
          children: (0, y.jsx)(c, {
            children: (0, y.jsx)(t, {
              id: `learningBlock.segmentRatio.stateCaption`,
              defaultMessage: `Point {pointP} divides segment {segmentAB} so {segmentAP}:{segmentPB} = {m}:{n}.`,
              values: {
                pointP: j,
                segmentAB: N,
                segmentAP: M,
                segmentPB: P,
                m: n.formatNumber(i.m, { useGrouping: !1 }),
                n: n.formatNumber(i.n, { useGrouping: !1 }),
              },
            }),
          }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = B(e),
          s = (e, t) => {
            n(
              z({ ...o, [e]: t }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          },
          c = i.formatMessage(
            {
              id: `learningBlock.segmentRatio.mAriaLabel`,
              defaultMessage: `Ratio number for {segmentAP}`,
            },
            { segmentAP: M },
          ),
          u = i.formatMessage(
            {
              id: `learningBlock.segmentRatio.nAriaLabel`,
              defaultMessage: `Ratio number for {segmentPB}`,
            },
            { segmentPB: P },
          );
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.segmentRatio.draggablePointsControlsDescription`,
            defaultMessage: `Change the ratio numbers for {segmentAP} and {segmentPB}. Drag {pointA} or {pointB} to reshape segment {segmentAB}, or drag {pointP} along it to update the ratio.`,
            values: {
              pointP: j,
              pointA: k,
              pointB: A,
              segmentAB: N,
              segmentAP: M,
              segmentPB: P,
            },
          }),
          children: (0, y.jsx)(`div`, {
            className: `flex min-h-full flex-col justify-center`,
            children: (0, y.jsx)(f, {
              inputs: [
                {
                  variable: M,
                  min: E.min,
                  max: E.max,
                  step: E.step,
                  value: o.m,
                  formatValueForInput: Y,
                  ariaLabel: c,
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.segmentRatio.mValueText`,
                      defaultMessage: `The ratio number for {segmentAP} is {value}`,
                    },
                    { segmentAP: M, value: o.m },
                  ),
                  onChange: (e) => s(`m`, e),
                },
                {
                  variable: P,
                  min: E.min,
                  max: E.max,
                  step: E.step,
                  value: o.n,
                  formatValueForInput: Y,
                  ariaLabel: u,
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.segmentRatio.nValueText`,
                      defaultMessage: `The ratio number for {segmentPB} is {value}`,
                    },
                    { segmentPB: P, value: o.n },
                  ),
                  onChange: (e) => s(`n`, e),
                },
              ],
            }),
          }),
        });
      }),
      (Q = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = B(e),
          o = { x: a.pointAX, y: a.pointAY },
          s = { x: a.pointBX, y: a.pointBY },
          c = a.point,
          l = n === `thumbnail`,
          u = G(a.fractionFromA),
          d = i.formatMessage({
            id: `learningBlock.segmentRatio.dragInstruction`,
            defaultMessage: `Drag A, B, or P`,
          }),
          f = (e) =>
            i.formatMessage(
              {
                id: `learningBlock.segmentRatio.pointAriaLabel`,
                defaultMessage: `Draggable point {point}. Use arrow keys to move the point.`,
              },
              { point: e },
            ),
          p = [
            {
              ...o,
              label: J(i, o),
              variableName: k,
              labelPosition: `below`,
              draggable: !l,
              ariaLabel: f(k),
            },
            {
              ...c,
              label: J(i, c),
              variableName: j,
              labelPosition: a.fractionFromA <= 0.5 ? `right` : `left`,
              draggable: !l,
              ariaLabel: f(j),
            },
            {
              ...s,
              label: J(i, s),
              variableName: A,
              labelPosition: `above`,
              draggable: !l,
              ariaLabel: f(A),
            },
          ],
          m = [
            {
              from: o,
              to: c,
              label: `${M}: ${i.formatNumber(a.m, { useGrouping: !1 })}`,
              labelPlacement: u.m.placement,
              labelOffsetPx: u.m.offsetPx,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 4,
            },
            {
              from: c,
              to: s,
              label: `${P}: ${i.formatNumber(a.n, { useGrouping: !1 })}`,
              labelPlacement: u.n.placement,
              labelOffsetPx: u.n.offsetPx,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 4,
            },
          ],
          h = g(t, (e, t, n) => {
            let r = W(e, n, a);
            return r ? (e) => z({ ...e, ...r }) : null;
          }),
          _ = i.formatMessage(
            {
              id: `learningBlock.segmentRatio.visualizationAriaLabel`,
              defaultMessage: `Segment from {pointAName} {pointA} to {pointBName} {pointB}. Point {pointPName} {pointP} divides it so {segmentAP} to {segmentPB} is {m} to {n}.`,
            },
            {
              pointAName: k,
              pointA: J(i, o),
              pointBName: A,
              pointB: J(i, s),
              pointPName: j,
              pointP: J(i, c),
              segmentAP: M,
              segmentPB: P,
              m: a.m,
              n: a.n,
            },
          ),
          v = (0, y.jsx)(ee, {
            ...te(n),
            viewport: {
              mode: `points`,
              points: [o, s],
              fractionOfDiagonal: 0.32,
              minUnitSpan: 18,
              refreshOnDataChange: !1,
            },
            segments: m,
            points: p,
            onDragPoint: l ? void 0 : h,
            showCoordinateTooltip: !1,
            formatCoordinateValue: (e) => q(i, e),
            ariaLabel: _,
          });
        return l
          ? v
          : (0, y.jsxs)(`div`, {
              className: `flex h-full min-h-0 w-full flex-col`,
              children: [
                (0, y.jsx)(`div`, {
                  className: `text-token-text-secondary shrink-0 text-center text-xs`,
                  children: d,
                }),
                (0, y.jsx)(`div`, { className: `min-h-0 flex-1`, children: v }),
              ],
            });
      }));
  }))();
}
$();
export {
  X as SegmentRatioCaption,
  Z as SegmentRatioControls,
  Q as SegmentRatioVisualization,
};
//# sourceMappingURL=visualization-c735f8c6effc.js.map
