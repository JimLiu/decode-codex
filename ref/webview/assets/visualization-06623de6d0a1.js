import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as m,
  t as h,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as g, t as _ } from "./math-block-drag-point-7840c60eb654.js";
import { n as v, r as y } from "./tokenize-math-block-92dba400da42.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
  s as T,
  t as E,
} from "./model-4d3238eeddf7.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    ((D = r()),
      t(),
      a(),
      u(),
      v(),
      f(),
      m(),
      g(),
      b(),
      (O = i()),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-companion)`),
      (j = `var(--text-secondary)`),
      (M = `var(--bg-primary)`),
      (N = 4.5),
      (P = 4),
      (F = 3),
      (I = {
        mode: `bounds`,
        bounds: { xMin: -5.5, xMax: 5.5, yMin: -4.5, yMax: 4.5 },
        paddingUnits: 0.5,
        refreshOnDataChange: !1,
      }),
      (L = (e, t) => {
        let n = Math.abs(e) < 0.005 ? 0 : e;
        return t.formatNumber(Number(n.toFixed(2)), {
          maximumFractionDigits: 2,
          useGrouping: !1,
        });
      }),
      (R = (e, t) =>
        t.formatMessage(
          {
            id: `learningBlock.evenOddFunctionSymmetry.coordinatePair`,
            defaultMessage: `({x}, {y})`,
          },
          { x: L(e.x, t), y: L(e.y, t) },
        )),
      (z = (e, t) =>
        e === `odd`
          ? t.formatMessage({
              id: `learningBlock.evenOddFunctionSymmetry.odd`,
              defaultMessage: `Odd`,
            })
          : e === `neither`
            ? t.formatMessage({
                id: `learningBlock.evenOddFunctionSymmetry.neither`,
                defaultMessage: `Neither`,
              })
            : t.formatMessage({
                id: `learningBlock.evenOddFunctionSymmetry.even`,
                defaultMessage: `Even`,
              })),
      (B = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = C(e),
          i = w(r),
          a = R(i.actualOppositeX, t),
          s = R(i.evenCandidate, t),
          l = R(i.oddCandidate, t),
          u =
            r.symmetryType === `odd`
              ? t.formatMessage(
                  {
                    id: `learningBlock.evenOddFunctionSymmetry.oddCaption`,
                    defaultMessage: `Drag P: P′ = {counterpart} is its 180° turn.`,
                  },
                  { counterpart: l },
                )
              : r.symmetryType === `neither`
                ? t.formatMessage(
                    {
                      id: `learningBlock.evenOddFunctionSymmetry.neitherGlobalCaption`,
                      defaultMessage: `Drag P: Q = {actual}; across the graph, Q does not consistently match the even or odd target`,
                    },
                    { actual: a },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.evenOddFunctionSymmetry.evenCaption`,
                      defaultMessage: `Drag P: P′ = {counterpart} is its reflection.`,
                    },
                    { counterpart: s },
                  );
        return (0, O.jsx)(c, { children: (0, O.jsx)(o, { content: u }) });
      }),
      (V = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = C(e),
          a = r.formatMessage({
            id: `learningBlock.evenOddFunctionSymmetry.symmetry`,
            defaultMessage: `Symmetry`,
          }),
          o = z(`even`, r),
          c = z(`odd`, r),
          u = z(`neither`, r);
        return (0, O.jsx)(s, {
          children: (0, O.jsx)(d, {
            inputs: [
              l(
                `symmetryType`,
                { min: 0, max: 2, step: 1 },
                i,
                (e, n) => {
                  if (typeof e == `function`) {
                    t((t) => C(e(t)), n);
                    return;
                  }
                  t(C(e), n);
                },
                {
                  ariaLabel: a,
                  variable: a,
                  variableFormat: `text`,
                  value: x(i.symmetryType),
                  mapValue: (e) => S[e]?.symmetryType ?? `even`,
                  options: [
                    { value: 0, label: o },
                    { value: 1, label: c },
                    { value: 2, label: u },
                  ],
                  optionLabelFormat: `text`,
                },
              ),
            ],
          }),
        });
      }),
      (H = ({ values: e, setValues: t, presentationMode: r = `standard` }) => {
        "use forget";
        let i = n(),
          a = C(e),
          o = r === `thumbnail`,
          s = w(a),
          c = (0, D.useMemo)(() => y(E[a.symmetryType]), [a.symmetryType]),
          l = R(s.point, i),
          u = R(s.actualOppositeX, i),
          d = R(s.evenCandidate, i),
          f = R(s.oddCandidate, i),
          m = _(t, (e, t, n) => {
            if (e !== 0) return null;
            let r = T(n.x);
            return r === a.x ? null : { ...a, x: r };
          }),
          g = {
            ...s.point,
            draggable: !o,
            appearance: {
              fill: k,
              stroke: M,
              strokeWidth: 1.5,
              radius: o ? 3 : N,
            },
          },
          v =
            a.symmetryType === `even`
              ? [
                  g,
                  {
                    ...s.evenCandidate,
                    appearance: {
                      fill: A,
                      stroke: M,
                      strokeWidth: 1.5,
                      radius: o ? 3 : P,
                    },
                  },
                ]
              : a.symmetryType === `odd`
                ? [
                    g,
                    {
                      ...s.oddCandidate,
                      appearance: {
                        fill: A,
                        stroke: M,
                        strokeWidth: 1.5,
                        radius: o ? 3 : P,
                      },
                    },
                    {
                      x: 0,
                      y: 0,
                      appearance: {
                        fill: j,
                        stroke: M,
                        strokeWidth: 1,
                        radius: o ? 2 : F,
                      },
                    },
                  ]
                : [
                    g,
                    {
                      ...s.actualOppositeX,
                      appearance: {
                        fill: A,
                        stroke: M,
                        strokeWidth: 1.5,
                        radius: o ? 3 : P,
                      },
                    },
                    ...(o
                      ? []
                      : [
                          {
                            ...s.evenCandidate,
                            appearance: {
                              fill: j,
                              stroke: M,
                              strokeWidth: 1,
                              radius: F,
                            },
                          },
                          {
                            ...s.oddCandidate,
                            appearance: {
                              fill: j,
                              stroke: M,
                              strokeWidth: 1,
                              radius: F,
                            },
                          },
                        ]),
                  ],
          b =
            a.symmetryType === `even`
              ? [
                  {
                    from: s.point,
                    to: s.evenCandidate,
                    kind: `guide`,
                    stroke: A,
                    strokeWidth: 1.5,
                    strokeDasharray: `5 4`,
                    opacity: 0.8,
                  },
                ]
              : a.symmetryType === `odd`
                ? [
                    {
                      from: s.point,
                      to: s.oddCandidate,
                      kind: `guide`,
                      stroke: A,
                      strokeWidth: 1.5,
                      strokeDasharray: `5 4`,
                      opacity: 0.8,
                    },
                  ]
                : o
                  ? []
                  : [
                      {
                        from: s.point,
                        to: s.evenCandidate,
                        kind: `guide`,
                        stroke: j,
                        strokeWidth: 1.2,
                        strokeDasharray: `4 4`,
                        opacity: 0.45,
                      },
                      {
                        from: s.point,
                        to: s.oddCandidate,
                        kind: `guide`,
                        stroke: j,
                        strokeWidth: 1.2,
                        strokeDasharray: `2 5`,
                        opacity: 0.45,
                      },
                    ],
          x = o
            ? []
            : a.symmetryType === `even`
              ? [
                  {
                    from: s.point,
                    to: s.point,
                    stroke: `transparent`,
                    label: `P = ${l}`,
                    labelStyle: `foreground_text`,
                    labelPlacement: s.point.y > 1.5 ? `below` : `above`,
                    labelOffsetPx: 16,
                  },
                  {
                    from: s.evenCandidate,
                    to: s.evenCandidate,
                    stroke: `transparent`,
                    label: `P′ = ${d}`,
                    labelStyle: `foreground_text`,
                    labelPlacement:
                      a.x < 2 || s.evenCandidate.y > 1.5 ? `below` : `above`,
                    labelOffsetPx: 16,
                  },
                ]
              : a.symmetryType === `odd`
                ? [
                    {
                      from: s.point,
                      to: s.point,
                      stroke: `transparent`,
                      label: `P = ${l}`,
                      labelStyle: `foreground_text`,
                      labelPlacement: s.point.y > 2.2 ? `below` : `above`,
                      labelOffsetPx: 16,
                    },
                    {
                      from: s.oddCandidate,
                      to: s.oddCandidate,
                      stroke: `transparent`,
                      label: `P′ = ${f}`,
                      labelStyle: `foreground_text`,
                      labelPlacement:
                        s.oddCandidate.y < -2.2 ? `above` : `below`,
                      labelOffsetPx: 16,
                    },
                  ]
                : [
                    {
                      from: s.point,
                      to: s.point,
                      stroke: `transparent`,
                      label: `P`,
                      labelStyle: `foreground_text`,
                      labelPlacement: `above`,
                      labelOffsetPx: 16,
                    },
                    {
                      from: s.actualOppositeX,
                      to: s.actualOppositeX,
                      stroke: `transparent`,
                      label: `Q`,
                      labelStyle: `foreground_text`,
                      labelPlacement: `above`,
                      labelOffsetPx: 16,
                    },
                    {
                      from: s.evenCandidate,
                      to: s.evenCandidate,
                      stroke: `transparent`,
                      label: `f(x)`,
                      labelStyle: `background_text`,
                      labelPlacement: `below`,
                      labelOffsetPx: 16,
                    },
                    {
                      from: s.oddCandidate,
                      to: s.oddCandidate,
                      stroke: `transparent`,
                      label: `−f(x)`,
                      labelStyle: `background_text`,
                      labelPlacement: `above`,
                      labelOffsetPx: 16,
                    },
                  ],
          S =
            a.symmetryType === `even`
              ? i.formatMessage(
                  {
                    id: `learningBlock.evenOddFunctionSymmetry.evenAriaLabel`,
                    defaultMessage: `Even function graph. Point P is {point}. Its reflection across the y-axis is P prime at {counterpart}, which is also on the graph.`,
                  },
                  { point: l, counterpart: d },
                )
              : a.symmetryType === `odd`
                ? i.formatMessage(
                    {
                      id: `learningBlock.evenOddFunctionSymmetry.oddAriaLabel`,
                      defaultMessage: `Odd function graph. Point P is {point}. Rotating it 180 degrees through the origin gives P prime at {counterpart}, which is also on the graph.`,
                    },
                    { point: l, counterpart: f },
                  )
                : i.formatMessage(
                    {
                      id: `learningBlock.evenOddFunctionSymmetry.neitherAriaLabel`,
                      defaultMessage: `Neither even nor odd function graph. Point P is {point}. At negative x, the actual graph point Q is {actual}; the even-rule candidate is {evenCandidate}, and the odd-rule candidate is {oddCandidate}.`,
                    },
                    { point: l, actual: u, evenCandidate: d, oddCandidate: f },
                  );
        return (0, O.jsx)(p, {
          className: o ? void 0 : `learning-block-wide-safe-bottom`,
          ...h(r),
          viewport: I,
          series: c
            ? [
                {
                  id: a.symmetryType,
                  kind: `sampled-function`,
                  rpn: c,
                  stroke: k,
                  strokeWidth: o ? 2 : 2.5,
                },
              ]
            : [],
          segments: [...b, ...x],
          points: v,
          onDragPoint: o ? void 0 : m,
          showCoordinateTooltip: !1,
          ariaLabel: S,
        });
      }));
  }))();
}
U();
export {
  B as EvenOddFunctionSymmetryCaption,
  V as EvenOddFunctionSymmetryControls,
  H as EvenOddFunctionSymmetryVisualization,
};
//# sourceMappingURL=visualization-06623de6d0a1.js.map
