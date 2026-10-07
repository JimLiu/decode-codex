import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { a as o, r as s } from "./control-panel-8a714d48e044.js";
import { i as c, t as l } from "./format-number-input-b026fe0339b2.js";
import { a as u, t as d } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as f,
  t as p,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as m, t as h } from "./math-block-drag-point-7840c60eb654.js";
import { n as g, t as _ } from "./format-coordinate-pair-15d6e6a018f8.js";
var v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((v = i()),
      n(),
      o(),
      u(),
      f(),
      m(),
      g(),
      c(),
      (y = a()),
      (b = (e, t, n) => Math.min(Math.max(e, t), n)),
      (x = { xMin: -10, xMax: 10, yMin: -3, yMax: 10 }),
      (S = (e, t) => l(e, t, { maximumFractionDigits: 1, useGrouping: !1 })),
      (C = (e, t) => _(e, S(e, t.x), S(e, t.y))),
      (w = () => {
        "use forget";
        return (0, y.jsx)(s, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `eMW6Dj`,
            defaultMessage: `Drag either endpoint to update the midpoint of the segment.`,
          }),
        });
      }),
      (T = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = e.x1,
          o = e.y1,
          s = e.x2,
          c = e.y2,
          l = (a + s) / 2,
          u = (o + c) / 2,
          f = { x: a, y: o },
          m = { x: s, y: c },
          g = { x: l, y: u },
          _ = C(i, f),
          S = C(i, m),
          w = C(i, g),
          T = (0, v.useMemo)(() => {
            if (
              a >= x.xMin &&
              a <= x.xMax &&
              s >= x.xMin &&
              s <= x.xMax &&
              o >= x.yMin &&
              o <= x.yMax &&
              c >= x.yMin &&
              c <= x.yMax
            )
              return x;
            let e = (a + s) / 2,
              t = (o + c) / 2,
              n = Math.max(Math.abs(s - a), 20),
              r = Math.max(Math.abs(c - o), 13);
            return {
              xMin: e - n * 0.6,
              xMax: e + n * 0.6,
              yMin: t - r * 0.6,
              yMax: t + r * 0.6,
            };
          }, [a, s, o, c]),
          E = {
            mode: `bounds`,
            bounds: T,
            equalScale: !1,
            paddingUnits: 0.8,
            refreshOnDataChange: !1,
          },
          D = [
            { ...f, label: _, variableName: `A`, draggable: !0 },
            { ...m, label: S, variableName: `B`, draggable: !0 },
            {
              ...g,
              style: `dot`,
              label: w,
              variableName: `M`,
              labelStyle: `derived_pill`,
            },
          ],
          O = h(
            t,
            (e, t) => (n) =>
              e === 0
                ? {
                    ...n,
                    x1: b(n.x1 + t.dx, T.xMin, T.xMax),
                    y1: b(n.y1 + t.dy, T.yMin, T.yMax),
                  }
                : {
                    ...n,
                    x2: b(n.x2 + t.dx, T.xMin, T.xMax),
                    y2: b(n.y2 + t.dy, T.yMin, T.yMax),
                  },
          ),
          k = i.formatMessage(
            {
              id: `learningBlock.midpointFormula.ariaLabel`,
              defaultMessage: `Segment endpoints A = {pointA} and B = {pointB}. M = {midpoint}.`,
            },
            { pointA: _, pointB: S, midpoint: w },
          );
        return (0, y.jsx)(d, {
          ...p(n),
          viewport: E,
          segments: [{ from: f, to: m }],
          points: D,
          onDragPoint: O,
          showCoordinateTooltip: !1,
          ariaLabel: k,
        });
      }));
  }))();
}
E();
export { w as MidpointFormulaControls, T as MidpointFormulaVisualization };
//# sourceMappingURL=visualization-5497d1f2896c.js.map
