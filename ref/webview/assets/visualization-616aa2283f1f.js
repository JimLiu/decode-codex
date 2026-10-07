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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as ee } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as te,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as g,
  c as _,
  d as v,
  f as y,
  i as ne,
  l as b,
  n as x,
  o as re,
  s as S,
  t as C,
  u as w,
} from "./model-965ba7ea53bb.js";
var T,
  E,
  D,
  O,
  ie,
  k,
  A,
  ae,
  j,
  M,
  oe,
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
  se,
  G,
  K,
  ce,
  q,
  J,
  Y,
  le,
  ue,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (T = i()),
      n(),
      c(),
      f(),
      m(),
      h(),
      _(),
      (E = a()),
      (D = 6.5),
      (O = 5.5),
      (ie = 0.5),
      (k = 0.08),
      (A = k / 2),
      (ae = 0.6),
      (j = 0.34),
      (M = 14),
      (oe = 18),
      (N = 10),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-companion)`),
      (I = `var(--text-primary)`),
      (L = `var(--text-secondary)`),
      (R = `var(--bg-primary)`),
      (z = [x.xAxis, x.yAxis, x.yEqualsX, x.yEqualsNegativeX]),
      (B = [C.point, C.triangle]),
      (V = {
        [x.xAxis]: `y = 0`,
        [x.yAxis]: `x = 0`,
        [x.yEqualsX]: `y = x`,
        [x.yEqualsNegativeX]: `y = -x`,
      }),
      (H = [`A`, `B`, `C`]),
      (U = (e, t) => {
        let n = Number(t.toFixed(2));
        return e.formatNumber(Object.is(n, -0) ? 0 : n, {
          maximumFractionDigits: 2,
        });
      }),
      (W = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.reflectionTransformationCoordinatePlane.pointCoordinate`,
            defaultMessage: `({x}, {y})`,
          },
          { x: U(e, t.x), y: U(e, t.y) },
        )),
      (se = (e, t = D) => {
        let n = {
          id: `reflection-line`,
          kind: `guide`,
          stroke: I,
          strokeWidth: 2.4,
          strokeDasharray: `8 4`,
          opacity: 0.96,
        };
        switch (e) {
          case x.xAxis:
            return {
              ...n,
              from: { x: -t, y: 0 },
              to: { x: t, y: 0 },
              labelPlacement: `above`,
            };
          case x.yAxis:
            return {
              ...n,
              from: { x: 0, y: -t },
              to: { x: 0, y: t },
              labelPlacement: `right`,
            };
          case x.yEqualsNegativeX:
            return {
              ...n,
              from: { x: -t, y: t },
              to: { x: t, y: -t },
              labelPlacement: `above`,
            };
          case x.yEqualsX:
          default:
            return {
              ...n,
              from: { x: -t, y: -t },
              to: { x: t, y: t },
              labelPlacement: `above`,
            };
        }
      }),
      (G = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (K = (e, t) => ({ x: e.x * t, y: e.y * t })),
      (ce = ({ source: e, image: t, foot: n, reflectionLine: r }) => {
        if (Math.hypot(e.x - t.x, e.y - t.y) <= k) return [];
        let i = Math.hypot(e.x - n.x, e.y - n.y);
        if (i <= k) return [];
        let a = { x: (e.x - n.x) / i, y: (e.y - n.y) / i },
          o = S(r),
          s = G(n, K(a, j)),
          c = G(n, K(o, j)),
          l = G(s, K(o, j)),
          u = { stroke: I, strokeWidth: 1.5, opacity: 0.92 };
        return [
          { ...u, from: s, to: l },
          { ...u, from: l, to: c },
        ];
      }),
      (q = (e) => {
        let t = [
          { x: e.ax, y: e.ay },
          { x: e.bx, y: e.by },
          { x: e.cx, y: e.cy },
        ];
        return e.objectMode === C.point ? t.slice(0, 1) : t;
      }),
      (J = (e) => H[e] ?? H[0]),
      (Y = (e, t, n) => {
        switch (t) {
          case x.xAxis:
            return e.formatMessage(
              {
                id: `learningBlock.reflectionTransformationCoordinatePlane.xAxisRuleExplanation`,
                defaultMessage: `Across {lineEquation}, x stays the same and y changes sign.`,
              },
              { lineEquation: n },
            );
          case x.yAxis:
            return e.formatMessage(
              {
                id: `learningBlock.reflectionTransformationCoordinatePlane.yAxisRuleExplanation`,
                defaultMessage: `Across {lineEquation}, y stays the same and x changes sign.`,
              },
              { lineEquation: n },
            );
          case x.yEqualsNegativeX:
            return e.formatMessage(
              {
                id: `learningBlock.reflectionTransformationCoordinatePlane.yEqualsNegativeXRuleExplanation`,
                defaultMessage: `Across {lineEquation}, the coordinates swap and both signs change.`,
              },
              { lineEquation: n },
            );
          case x.yEqualsX:
          default:
            return e.formatMessage(
              {
                id: `learningBlock.reflectionTransformationCoordinatePlane.yEqualsXRuleExplanation`,
                defaultMessage: `Across {lineEquation}, the coordinates swap.`,
              },
              { lineEquation: n },
            );
        }
      }),
      (le = (e, t) => {
        switch (e) {
          case x.xAxis:
            return t.y >= 0 ? [`above`, `below`] : [`below`, `above`];
          case x.yAxis:
            return t.x >= 0 ? [`right`, `left`] : [`left`, `right`];
          case x.yEqualsNegativeX:
            return t.x + t.y >= 0 ? [`right`, `left`] : [`left`, `right`];
          case x.yEqualsX:
          default:
            return t.y >= t.x ? [`left`, `right`] : [`right`, `left`];
        }
      }),
      (ue = (e) => {
        switch (e) {
          case x.xAxis:
            return [`left`, `right`];
          case x.yAxis:
            return [`above`, `below`];
          case x.yEqualsNegativeX:
            return [`below`, `above`];
          case x.yEqualsX:
          default:
            return [`left`, `right`];
        }
      }),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = v(e),
          i = q(n),
          a = V[n.reflectionLine],
          o = Math.min(n.activePointIndex, i.length - 1),
          s = J(o),
          c = `${s}′`,
          u = i[o],
          f = w(u, n.reflectionLine),
          p = b(u, n.reflectionLine, A),
          m = Y(t, n.reflectionLine, a);
        return (0, E.jsxs)(d, {
          children: [
            (0, E.jsx)(l, {
              children: p
                ? t.formatMessage(
                    {
                      id: `learningBlock.reflectionTransformationCoordinatePlane.fixedCaption`,
                      defaultMessage: `{sourceName} {sourceCoordinate} lies on {lineEquation}, so {sourceName} maps to itself.`,
                    },
                    {
                      sourceName: s,
                      sourceCoordinate: W(t, u),
                      lineEquation: a,
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.reflectionTransformationCoordinatePlane.activeMappingCaption`,
                      defaultMessage: `{sourceName} {sourceCoordinate} maps to {imageName} {imageCoordinate}.`,
                    },
                    {
                      sourceName: s,
                      sourceCoordinate: W(t, u),
                      imageName: c,
                      imageCoordinate: W(t, f),
                    },
                  ),
            }),
            (0, E.jsx)(l, { children: m }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          s = B.indexOf(a.objectMode),
          c = z.indexOf(a.reflectionLine),
          l = [
            {
              value: 0,
              label: `A`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.reflectionTransformationCoordinatePlane.pointOption`,
                defaultMessage: `Point`,
              }),
            },
            {
              value: 1,
              label: `△ABC`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.reflectionTransformationCoordinatePlane.triangleOption`,
                defaultMessage: `Triangle`,
              }),
            },
          ],
          d = [
            {
              value: 0,
              label: `y=0`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.reflectionTransformationCoordinatePlane.xAxisOption`,
                defaultMessage: `x-axis, y equals 0`,
              }),
            },
            {
              value: 1,
              label: `x=0`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.reflectionTransformationCoordinatePlane.yAxisOption`,
                defaultMessage: `y-axis, x equals 0`,
              }),
            },
            {
              value: 2,
              label: `y=x`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.reflectionTransformationCoordinatePlane.yEqualsXOption`,
                defaultMessage: `line y equals x`,
              }),
            },
            {
              value: 3,
              label: `y=−x`,
              ariaLabel: i.formatMessage({
                id: `learningBlock.reflectionTransformationCoordinatePlane.yEqualsNegativeXOption`,
                defaultMessage: `line y equals negative x`,
              }),
            },
          ],
          f = (e) => {
            let t = v({ ...a, ...e });
            n(
              { ...t, activePointIndex: g(q(t), t.reflectionLine) },
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.reflectionTransformationCoordinatePlane.controlsDescription`,
            defaultMessage: `Choose a point or triangle and a line of reflection. Drag the original points on the graph to see the reflected image update.`,
          }),
          children: (0, E.jsx)(p, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.reflectionTransformationCoordinatePlane.objectControlAriaLabel`,
                  defaultMessage: `Object to reflect`,
                }),
                min: 0,
                max: B.length - 1,
                step: 1,
                value: s,
                options: l,
                onChange: (e) => f({ objectMode: B[e] ?? C.triangle }),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.reflectionTransformationCoordinatePlane.reflectionLineControlAriaLabel`,
                  defaultMessage: `Line of reflection`,
                }),
                min: 0,
                max: z.length - 1,
                step: 1,
                value: c,
                options: d,
                onChange: (e) => f({ reflectionLine: z[e] ?? x.yEqualsX }),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          s = v(e),
          c = i === `thumbnail`,
          l = (0, T.useMemo)(
            () => q(s),
            [s.objectMode, s.ax, s.ay, s.bx, s.by, s.cx, s.cy],
          ),
          u = (0, T.useMemo)(
            () => l.map((e) => w(e, s.reflectionLine)),
            [s.reflectionLine, l],
          ),
          d = (0, T.useMemo)(() => l.map((e, t) => ne(e, u[t])), [u, l]),
          f = V[s.reflectionLine],
          p =
            s.reflectionLine === x.xAxis
              ? a.formatMessage(
                  {
                    id: `learningBlock.reflectionTransformationCoordinatePlane.xAxisDescription`,
                    defaultMessage: `the x-axis ({equation})`,
                  },
                  { equation: f },
                )
              : s.reflectionLine === x.yAxis
                ? a.formatMessage(
                    {
                      id: `learningBlock.reflectionTransformationCoordinatePlane.yAxisDescription`,
                      defaultMessage: `the y-axis ({equation})`,
                    },
                    { equation: f },
                  )
                : a.formatMessage(
                    {
                      id: `learningBlock.reflectionTransformationCoordinatePlane.diagonalLineDescription`,
                      defaultMessage: `the line {equation}`,
                    },
                    { equation: f },
                  ),
          m = Math.min(s.activePointIndex, l.length - 1),
          h = l[m],
          g = u[m],
          _ = d[m],
          S = b(h, s.reflectionLine, A),
          j = re(h, s.reflectionLine),
          z = !c && !S && j >= ae,
          B = J(m),
          H = `${B}′`,
          [G, K] = le(s.reflectionLine, h),
          [X, Z] = ue(s.reflectionLine),
          Q = Y(a, s.reflectionLine, f),
          $ = (0, T.useMemo)(
            () =>
              s.objectMode === C.triangle
                ? [
                    {
                      kind: `outline`,
                      points: u,
                      fill: `transparent`,
                      stroke: F,
                      strokeWidth: 2.2,
                    },
                    {
                      kind: `outline`,
                      points: l,
                      fill: `transparent`,
                      stroke: P,
                      strokeWidth: 2.2,
                    },
                  ]
                : [],
            [u, s.objectMode, l],
          ),
          de = (0, T.useMemo)(() => {
            let e = se(s.reflectionLine, c ? O : D),
              t = l.flatMap((e, t) => {
                let n = u[t],
                  r = d[t],
                  i = t === m;
                return Math.hypot(e.x - n.x, e.y - n.y) <= k
                  ? []
                  : i && z
                    ? [
                        {
                          from: e,
                          to: r,
                          kind: `measurement`,
                          label: `d`,
                          labelStyle: `background_text`,
                          labelPlacement: X,
                          labelOffsetPx: N,
                          stroke: L,
                          strokeWidth: 1.45,
                          strokeDasharray: `4 3`,
                          opacity: 0.92,
                        },
                        {
                          from: r,
                          to: n,
                          kind: `measurement`,
                          label: `d`,
                          labelStyle: `background_text`,
                          labelPlacement: Z,
                          labelOffsetPx: N,
                          stroke: L,
                          strokeWidth: 1.45,
                          strokeDasharray: `4 3`,
                          opacity: 0.92,
                        },
                        ...ce({
                          source: e,
                          image: n,
                          foot: r,
                          reflectionLine: s.reflectionLine,
                        }),
                      ]
                    : [
                        {
                          from: e,
                          to: n,
                          kind: `guide`,
                          stroke: L,
                          strokeWidth: i ? 1.35 : 1.1,
                          strokeDasharray: i ? `5 4` : `4 4`,
                          opacity: c ? (i ? 0.72 : 0.5) : i ? 0.8 : 0.62,
                        },
                      ];
              }),
              n = l.flatMap((e, t) =>
                t === m
                  ? S
                    ? [
                        {
                          from: e,
                          to: e,
                          label: `${B} = ${H}`,
                          labelStyle: `foreground_text`,
                          labelPlacement: G,
                          labelOffsetPx: oe,
                          strokeWidth: 0,
                          opacity: 0,
                        },
                      ]
                    : [
                        {
                          from: e,
                          to: e,
                          label: B,
                          labelStyle: `foreground_text`,
                          labelPlacement: G,
                          labelOffsetPx: M,
                          strokeWidth: 0,
                          opacity: 0,
                        },
                        {
                          from: g,
                          to: g,
                          label: H,
                          labelStyle: `foreground_text`,
                          labelPlacement: K,
                          labelOffsetPx: M,
                          strokeWidth: 0,
                          opacity: 0,
                        },
                      ]
                  : [],
              );
            return [e, ...t, ...n];
          }, [H, g, m, S, B, d, u, c, z, s.reflectionLine, Z, K, l, X, G]),
          fe = (0, T.useMemo)(() => {
            let e = z
                ? [
                    {
                      ..._,
                      appearance: {
                        fill: I,
                        stroke: R,
                        strokeWidth: 1,
                        radius: c ? 2 : 2.8,
                      },
                    },
                  ]
                : [],
              t = S
                ? [
                    {
                      ...h,
                      style: `dot`,
                      appearance: {
                        fill: R,
                        stroke: F,
                        strokeWidth: c ? 1.6 : 2.2,
                        radius: c ? 4.4 : 7,
                      },
                    },
                  ]
                : [],
              n = u.length + e.length + t.length,
              r = u.map((e, t) => ({
                ...e,
                style: `dot`,
                appearance: {
                  fill: F,
                  stroke: R,
                  strokeWidth: t === m ? 1.8 : 1.5,
                  radius: t === m ? (c ? 3.4 : 4.8) : c ? 3 : 4,
                },
                linkedPointIndex: n + t,
              })),
              i = l.map((e, t) => ({
                ...e,
                style: `handle`,
                appearance: {
                  fill: P,
                  stroke: R,
                  strokeWidth: 2,
                  radius: t === m ? (c ? 3.8 : 6.2) : c ? 3.2 : 5.2,
                },
                draggable: !c,
                linkedPointIndex: t,
              }));
            return { all: [...r, ...e, ...t, ...i], sourceStartIndex: n };
          }, [_, m, S, h, u, c, z, l]),
          pe = (e, t, r) => {
            let i = e - fe.sourceStartIndex;
            if (i < 0 || i >= l.length) return;
            let [a, s] = [
              [`ax`, `ay`],
              [`bx`, `by`],
              [`cx`, `cy`],
            ][i];
            n(
              (e) => v({ ...e, activePointIndex: i, [a]: y(r.x), [s]: y(r.y) }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            );
          },
          me =
            s.objectMode === C.point
              ? a.formatMessage({
                  id: `learningBlock.reflectionTransformationCoordinatePlane.pointObjectName`,
                  defaultMessage: `point`,
                })
              : a.formatMessage({
                  id: `learningBlock.reflectionTransformationCoordinatePlane.triangleObjectName`,
                  defaultMessage: `triangle`,
                }),
          he = S
            ? a.formatMessage(
                {
                  id: `learningBlock.reflectionTransformationCoordinatePlane.activeFixedMappingDescription`,
                  defaultMessage: `{sourceName} {sourceCoordinate} lies on {lineEquation}, so it maps to itself.`,
                },
                { sourceName: B, sourceCoordinate: W(a, h), lineEquation: f },
              )
            : a.formatMessage(
                {
                  id: `learningBlock.reflectionTransformationCoordinatePlane.activeMappingDescription`,
                  defaultMessage: `{sourceName} {sourceCoordinate} maps to {imageName} {imageCoordinate}.`,
                },
                {
                  sourceName: B,
                  sourceCoordinate: W(a, h),
                  imageName: H,
                  imageCoordinate: W(a, g),
                },
              ),
          ge = S
            ? a.formatMessage({
                id: `learningBlock.reflectionTransformationCoordinatePlane.fixedPointDescription`,
                defaultMessage: `The active source and image points coincide because the point is fixed on the mirror line.`,
              })
            : z
              ? a.formatMessage({
                  id: `learningBlock.reflectionTransformationCoordinatePlane.connectorDescription`,
                  defaultMessage: `The active construction shows equal perpendicular distances to the line and a right angle at the mirror line.`,
                })
              : a.formatMessage({
                  id: `learningBlock.reflectionTransformationCoordinatePlane.activeGuideDescription`,
                  defaultMessage: `The active dashed connector keeps the selected source point paired with its image.`,
                }),
          _e = a.formatMessage(
            {
              id: `learningBlock.reflectionTransformationCoordinatePlane.visualizationDescription`,
              defaultMessage: `Coordinate plane showing a {objectName} reflected across {lineDescription}. {coordinateDescription} {ruleExplanation} {constructionDescription}`,
            },
            {
              objectName: me,
              lineDescription: p,
              coordinateDescription: he,
              ruleExplanation: Q,
              constructionDescription: ge,
            },
          );
        return (0, E.jsxs)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center ${c ? `` : `learning-block-wide-safe-bottom`}`,
          children: [
            c
              ? null
              : (0, E.jsx)(`div`, {
                  className: `text-token-text-secondary mb-2 text-xs`,
                  children: (0, E.jsx)(t, {
                    id: `learningBlock.reflectionTransformationCoordinatePlane.dragInstruction`,
                    defaultMessage: `Drag a blue source point`,
                  }),
                }),
            (0, E.jsx)(ee, {
              ...te(i),
              viewport: {
                mode: `bounds`,
                bounds: {
                  xMin: c ? -5.5 : -6.5,
                  xMax: c ? O : D,
                  yMin: c ? -5.5 : -6.5,
                  yMax: c ? O : D,
                },
                equalScale: !0,
                equalScaleMode: `preserve-bounds`,
                paddingUnits: c ? ie : 0,
              },
              squarePlot: !0,
              polygons: $,
              segments: de,
              points: fe.all,
              onDragPoint: c ? void 0 : pe,
              showCoordinateTooltip: !1,
              formatCoordinateValue: (e) => U(a, e),
              ariaLabel: _e,
            }),
          ],
        });
      }));
  }))();
}
$();
export {
  X as ReflectionTransformationCoordinatePlaneCaption,
  Z as ReflectionTransformationCoordinatePlaneControls,
  Q as ReflectionTransformationCoordinatePlaneVisualization,
};
//# sourceMappingURL=visualization-616aa2283f1f.js.map
