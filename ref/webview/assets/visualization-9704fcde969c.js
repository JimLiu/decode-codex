import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, n as p } from "./math-block-plane-d8cc6fa3a926.js";
import {
  n as m,
  t as h,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as g, t as _ } from "./math-block-drag-point-7840c60eb654.js";
import { n as v, t as y } from "./type-94076f401ee2.js";
var b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (y(),
      (b = {
        lowerWidth: v.parameters.lowerWidth,
        lowerHeight: v.parameters.lowerHeight,
        upperWidth: v.parameters.upperWidth,
        upperHeight: v.parameters.upperHeight,
        triangleRun: v.parameters.triangleRun,
      }),
      (x = (e, t, n) => Math.min(n, Math.max(t, e))),
      (S = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return x(Math.round(n), t.min, t.max);
      }),
      (C = (e) => {
        let t = S(e.lowerWidth, b.lowerWidth),
          n = Math.min(S(e.upperWidth, b.upperWidth), t - 1);
        return {
          lowerWidth: t,
          lowerHeight: S(e.lowerHeight, b.lowerHeight),
          upperWidth: n,
          upperHeight: S(e.upperHeight, b.upperHeight),
          triangleRun: S(e.triangleRun, b.triangleRun),
          mode: e.mode === `perimeter` ? `perimeter` : `area`,
        };
      }),
      (w = (e) => {
        let t = C(e),
          n = t.lowerWidth * t.lowerHeight,
          r = t.upperWidth * t.upperHeight,
          i = (t.triangleRun * t.lowerHeight) / 2,
          a = Math.hypot(t.triangleRun, t.lowerHeight),
          o = [
            t.lowerWidth + t.triangleRun,
            a,
            t.lowerWidth - t.upperWidth,
            t.upperHeight,
            t.upperWidth,
            t.lowerHeight + t.upperHeight,
          ];
        return {
          values: t,
          rectangleAArea: n,
          rectangleBArea: r,
          triangleArea: i,
          totalArea: n + r + i,
          slopedSide: a,
          outsideSides: o,
          perimeter: o.reduce((e, t) => e + t, 0),
        };
      }),
      (T = (e) =>
        Number.isInteger(e) ? e.toFixed(0) : Number(e.toFixed(1)).toString()),
      (E = (e) => Math.abs(e - Math.round(e)) > 1e-9));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (n(),
      a(),
      u(),
      m(),
      g(),
      f(),
      D(),
      (O = i()),
      (k = 12),
      (A = {
        rectangleA: `var(--learning-block-color-primary)`,
        rectangleB: `var(--learning-block-color-secondary)`,
        triangle: `var(--learning-block-color-third)`,
      }),
      (j = 0.22),
      (M = 2.4),
      (N = 3.2),
      (P = 1.2),
      (F = 0.64),
      (I = 2),
      (L = { min: 0, max: 1, step: 1, variable: `` }),
      (R = () => ({
        x: (k - b.lowerWidth.max - b.triangleRun.max) / 2,
        y: (k - b.lowerHeight.max - b.upperHeight.max) / 2,
      })),
      (z = (e) => {
        let {
            lowerWidth: t,
            lowerHeight: n,
            upperWidth: r,
            upperHeight: i,
            triangleRun: a,
          } = e,
          o = n + i,
          s = {
            bottomLeft: { x: 0, y: 0 },
            triangleTip: { x: t + a, y: 0 },
            shoulder: { x: t, y: n },
            step: { x: r, y: n },
            topRight: { x: r, y: o },
            topLeft: { x: 0, y: o },
            lowerRight: { x: t, y: 0 },
            upperJoin: { x: 0, y: n },
          },
          c = R(),
          l = (e) => ({ x: c.x + e.x, y: c.y + e.y }),
          u = (e) => l(s[e]);
        return {
          ...s,
          origin: c,
          point: u,
          translatePoint: l,
          outline: [
            u(`bottomLeft`),
            u(`triangleTip`),
            u(`shoulder`),
            u(`step`),
            u(`topRight`),
            u(`topLeft`),
          ],
        };
      }),
      (B = (e) => {
        let t = z(e),
          { point: n } = t;
        return [
          {
            kind: `highlight`,
            fill: A.rectangleA,
            stroke: A.rectangleA,
            opacity: j,
            points: [
              n(`bottomLeft`),
              n(`lowerRight`),
              n(`shoulder`),
              n(`upperJoin`),
            ],
          },
          {
            kind: `highlight`,
            fill: A.rectangleB,
            stroke: A.rectangleB,
            opacity: j,
            points: [n(`upperJoin`), n(`step`), n(`topRight`), n(`topLeft`)],
          },
          {
            kind: `highlight`,
            fill: A.triangle,
            stroke: A.triangle,
            opacity: j,
            points: [n(`lowerRight`), n(`triangleTip`), n(`shoulder`)],
          },
          {
            kind: `outline`,
            points: t.outline,
            stroke: `var(--text-primary)`,
            strokeWidth: M,
          },
        ];
      }),
      (V = (e) => [
        {
          kind: `outline`,
          points: z(e).outline,
          stroke: `var(--learning-block-color-primary)`,
          strokeWidth: N,
        },
      ]),
      (H = (e) => {
        let { point: t, translatePoint: n } = z(e),
          {
            lowerWidth: r,
            lowerHeight: i,
            upperWidth: a,
            upperHeight: o,
            triangleRun: s,
          } = e,
          c = (s + i - Math.hypot(s, i)) / 2,
          l = (e, t) => ({
            from: n({ x: e.x - 0.1, y: e.y }),
            to: n({ x: e.x + 0.1, y: e.y }),
            label: t,
            labelStyle: `foreground_text`,
            labelPlacement: `above`,
            labelOffsetPx: -4,
            stroke: `transparent`,
            strokeWidth: 0,
            opacity: 0,
          });
        return [
          {
            from: t(`upperJoin`),
            to: t(`step`),
            kind: `guide`,
            stroke: `var(--text-primary)`,
            strokeWidth: P,
            opacity: F,
            strokeDasharray: `5 4`,
          },
          {
            from: t(`lowerRight`),
            to: t(`shoulder`),
            kind: `guide`,
            stroke: `var(--text-primary)`,
            strokeWidth: P,
            opacity: F,
            strokeDasharray: `5 4`,
          },
          l({ x: r / 2, y: i / 2 }, `A`),
          l({ x: a / 2, y: i + o / 2 }, `B`),
          l({ x: r + c, y: c }, `C`),
        ];
      }),
      (U = (e, t) => {
        let { point: n, translatePoint: r } = z(e),
          i = w(e).outsideSides.map((e) => (E(e) ? t(T(e)) : T(e))),
          a = e.lowerHeight + e.upperHeight * 0.75;
        return [
          ...[
            {
              from: n(`bottomLeft`),
              to: n(`triangleTip`),
              label: i[0],
              labelPlacement: `below`,
            },
            {
              from: n(`triangleTip`),
              to: n(`shoulder`),
              label: i[1],
              labelPlacement: `right`,
            },
            {
              from: n(`shoulder`),
              to: n(`step`),
              label: i[2],
              labelPlacement: `above`,
              labelOffsetPx: 8,
            },
            { from: n(`step`), to: n(`topRight`) },
            {
              from: n(`topRight`),
              to: n(`topLeft`),
              label: i[4],
              labelPlacement: `above`,
              labelOffsetPx: 16,
            },
            {
              from: n(`topLeft`),
              to: n(`bottomLeft`),
              label: i[5],
              labelPlacement: `left`,
              labelOffsetPx: 16,
            },
          ].map((e) => ({
            ...e,
            kind: `measurement`,
            stroke: `var(--learning-block-color-primary)`,
            strokeWidth: I,
            opacity: 1,
          })),
          {
            from: r({ x: e.upperWidth, y: a - 0.1 }),
            to: r({ x: e.upperWidth, y: a + 0.1 }),
            label: i[3],
            labelPlacement: `right`,
            labelOffsetPx: 8,
            stroke: `transparent`,
            strokeWidth: 0,
            opacity: 0,
          },
        ];
      }),
      (W = (e) => {
        let { point: t } = z(e);
        return [
          { ...t(`triangleTip`), draggable: !0, style: `handle` },
          { ...t(`shoulder`), draggable: !0, style: `handle` },
          { ...t(`step`), draggable: !0, style: `handle` },
          { ...t(`topRight`), draggable: !0, style: `handle` },
        ];
      }),
      (G = ({ values: e }) => {
        "use forget";
        let n = w(e),
          r = n.outsideSides.map(T);
        return (0, O.jsx)(c, {
          children: (0, O.jsx)(o, {
            children:
              n.values.mode === `area`
                ? (0, O.jsx)(t, {
                    id: `learningBlock.compositePerimeterArea.areaCaption`,
                    defaultMessage: `Area: {rectangleA} + {rectangleB} + {triangle} = {total} square units.`,
                    values: {
                      rectangleA: T(n.rectangleAArea),
                      rectangleB: T(n.rectangleBArea),
                      triangle: T(n.triangleArea),
                      total: T(n.totalArea),
                    },
                  })
                : E(n.perimeter)
                  ? (0, O.jsx)(t, {
                      id: `learningBlock.compositePerimeterArea.approximatePerimeterCaption`,
                      defaultMessage: `P ≈ {side1} + {side2} + {side3} + {side4} + {side5} + {side6} = {perimeter} units.`,
                      values: {
                        side1: r[0],
                        side2: r[1],
                        side3: r[2],
                        side4: r[3],
                        side5: r[4],
                        side6: r[5],
                        perimeter: T(n.perimeter),
                      },
                    })
                  : (0, O.jsx)(t, {
                      id: `learningBlock.compositePerimeterArea.perimeterCaption`,
                      defaultMessage: `P = {side1} + {side2} + {side3} + {side4} + {side5} + {side6} = {perimeter} units.`,
                      values: {
                        side1: r[0],
                        side2: r[1],
                        side3: r[2],
                        side4: r[3],
                        side5: r[4],
                        side6: r[5],
                        perimeter: T(n.perimeter),
                      },
                    }),
          }),
        });
      }),
      (K = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = C(e),
          o = i.formatMessage({
            id: `learningBlock.compositePerimeterArea.areaMode`,
            defaultMessage: `Area`,
          }),
          c = i.formatMessage({
            id: `learningBlock.compositePerimeterArea.perimeterMode`,
            defaultMessage: `Perimeter`,
          });
        return (0, O.jsx)(s, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.compositePerimeterArea.controlsDescription`,
            defaultMessage: `Choose area or perimeter. Drag the corner handles on the unit grid to change the composite figure.`,
          }),
          children: (0, O.jsx)(d, {
            inputs: [
              l(`mode`, L, a, n, {
                value: a.mode === `area` ? 0 : 1,
                mapValue: (e) => (e === 1 ? `perimeter` : `area`),
                options: [
                  { value: 0, label: o },
                  { value: 1, label: c },
                ],
                ariaLabel: i.formatMessage({
                  id: `learningBlock.compositePerimeterArea.measurementModeLabel`,
                  defaultMessage: `Choose what to measure`,
                }),
              }),
            ],
          }),
        });
      }),
      (q = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          o = C(e),
          s = w(o),
          c = o.mode === `area`,
          l = i === `thumbnail`,
          u = W(o),
          d = R(),
          f = (e) =>
            a.formatMessage(
              {
                id: `learningBlock.compositePerimeterArea.approximateSideLength`,
                defaultMessage: `about {length}`,
              },
              { length: e },
            ),
          m = _(n, (e, t, n) => {
            let r = n.x - d.x,
              i = n.y - d.y,
              a = o;
            if (e === 0)
              a = { ...o, triangleRun: Math.round(r - o.lowerWidth) };
            else if (e === 1)
              a = {
                ...o,
                lowerWidth: Math.round(r),
                lowerHeight: Math.round(i),
              };
            else if (e === 2)
              a = {
                ...o,
                upperWidth: Math.round(r),
                lowerHeight: Math.round(i),
              };
            else if (e === 3)
              a = {
                ...o,
                upperWidth: Math.round(r),
                upperHeight: Math.round(i - o.lowerHeight),
              };
            else return null;
            let s = C(a);
            return JSON.stringify(s) === JSON.stringify(o) ? null : s;
          }),
          g = c
            ? a.formatMessage(
                {
                  id: `learningBlock.compositePerimeterArea.areaAriaLabel`,
                  defaultMessage: `Composite figure on a unit grid, split into rectangle A with area {a} square units, rectangle B with area {b} square units, and right triangle C with area {c} square units. The total area is {total} square units. Drag the four corner handles to reshape it.`,
                },
                {
                  a: T(s.rectangleAArea),
                  b: T(s.rectangleBArea),
                  c: T(s.triangleArea),
                  total: T(s.totalArea),
                },
              )
            : E(s.perimeter)
              ? a.formatMessage(
                  {
                    id: `learningBlock.compositePerimeterArea.approximatePerimeterAriaLabel`,
                    defaultMessage: `Composite figure on a unit grid with only its outside boundary emphasized; the perimeter is about {perimeter} units because the slanted side is rounded to the nearest tenth. Drag the four corner handles to reshape it.`,
                  },
                  { perimeter: T(s.perimeter) },
                )
              : a.formatMessage(
                  {
                    id: `learningBlock.compositePerimeterArea.perimeterAriaLabel`,
                    defaultMessage: `Composite figure on a unit grid with only its outside boundary emphasized; the perimeter is {perimeter} units. Drag the four corner handles to reshape it.`,
                  },
                  { perimeter: T(s.perimeter) },
                );
        return (0, O.jsxs)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center gap-2 p-6`,
          children: [
            (0, O.jsx)(p, {
              ...h(i),
              viewport: {
                mode: `bounds`,
                bounds: { xMin: 0, xMax: k, yMin: 0, yMax: k },
              },
              grid: { xStep: 1, yStep: 1 },
              polygons: c ? B(o) : V(o),
              segments: c ? H(o) : U(o, f),
              points: l ? [] : u,
              onDragPoint: l ? void 0 : m,
              ariaLabel: g,
              className: `max-h-[400px] max-w-[400px]`,
            }),
            !l &&
              (0, O.jsx)(`p`, {
                className: `text-center text-xs`,
                children: (0, O.jsx)(t, {
                  id: `learningBlock.compositePerimeterArea.dragInstruction`,
                  defaultMessage: `Drag the blue corner dots to reshape the figure.`,
                }),
              }),
          ],
        });
      }));
  }))();
}
J();
export {
  G as CompositePerimeterAreaCaption,
  K as CompositePerimeterAreaControls,
  q as CompositePerimeterAreaVisualization,
};
//# sourceMappingURL=visualization-9704fcde969c.js.map
