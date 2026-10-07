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
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as g,
  n as _,
  o as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as x,
  i as S,
  n as C,
  r as w,
  t as T,
} from "./model-50addbd68e43.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (s(),
      (E = i()),
      n(),
      c(),
      _(),
      f(),
      m(),
      y(),
      w(),
      S(),
      (D = a()),
      (O = {
        mode: `bounds`,
        bounds: { xMin: -8, xMax: 8, yMin: -8, yMax: 8 },
        paddingUnits: 0,
        equalScale: !0,
        equalScaleMode: `preserve-bounds`,
      }),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--text-secondary)`),
      (M = `var(--text-primary)`),
      (N = x.parameters.angleDeg),
      (P = { baseMin: T.min, baseMax: T.max, step: T.step }),
      (F = { maxFractionDigits: 1 }),
      (I = `′`),
      (L = (e) =>
        Math.abs(e.x) > Math.abs(e.y)
          ? e.x >= 0
            ? `right`
            : `left`
          : e.y >= 0
            ? `above`
            : `below`),
      (R = ({ point: e, color: t, isThumbnail: n }) => ({
        x: e.x,
        y: e.y,
        appearance: {
          fill: t,
          stroke: `var(--bg-primary)`,
          strokeWidth: e.name === `A` ? (n ? 1.2 : 1.5) : n ? 1 : 1.2,
          radius: e.name === `A` ? (n ? 3.5 : 4.5) : n ? 2.6 : 3.2,
        },
      })),
      (z = ({ id: e, point: t, label: n, labelPosition: r = L(t) }) => ({
        id: e,
        from: { x: t.x - 0.01, y: t.y },
        to: { x: t.x + 0.01, y: t.y },
        label: n,
        labelPlacement: r,
        labelOffsetPx: 12,
        strokeWidth: 0,
        opacity: 0,
      })),
      (B = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = C(e),
          a = n.formatNumber(Math.abs(i.angleDeg), {
            maximumFractionDigits: 1,
          });
        return (0, D.jsx)(d, {
          children: (0, D.jsx)(l, {
            children:
              i.angleDeg > 0
                ? (0, D.jsx)(t, {
                    id: `learningBlock.rotationTransformationCoordinatePlane.positiveCaption`,
                    defaultMessage: `Rotation: {angle}° counterclockwise about {center}.`,
                    values: { angle: a, center: `O` },
                  })
                : i.angleDeg < 0
                  ? (0, D.jsx)(t, {
                      id: `learningBlock.rotationTransformationCoordinatePlane.negativeCaption`,
                      defaultMessage: `Rotation: {angle}° clockwise about {center}.`,
                      values: { angle: a, center: `O` },
                    })
                  : (0, D.jsx)(t, {
                      id: `learningBlock.rotationTransformationCoordinatePlane.zeroCaption`,
                      defaultMessage: `At 0°, image and preimage coincide.`,
                    }),
          }),
        });
      }),
      (V = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: s, safeValue: c } = g({
            allowed: N,
            control: P,
            onChange: (t) =>
              i(
                { ...e, angleDeg: t },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            options: F,
            value: e.angleDeg,
            valuesVersion: n,
          }),
          l = C({ angleDeg: c }),
          d = a.formatNumber(Math.abs(l.angleDeg), {
            maximumFractionDigits: 1,
          }),
          f =
            l.angleDeg > 0
              ? a.formatMessage(
                  {
                    id: `learningBlock.rotationTransformationCoordinatePlane.positiveAngleValue`,
                    defaultMessage: `{angleCount, plural, one {{angle} degree} other {{angle} degrees}} counterclockwise`,
                  },
                  {
                    angleCount: Number(Math.abs(l.angleDeg).toFixed(1)),
                    angle: d,
                  },
                )
              : l.angleDeg < 0
                ? a.formatMessage(
                    {
                      id: `learningBlock.rotationTransformationCoordinatePlane.negativeAngleValue`,
                      defaultMessage: `{angleCount, plural, one {{angle} degree} other {{angle} degrees}} clockwise`,
                    },
                    {
                      angleCount: Number(Math.abs(l.angleDeg).toFixed(1)),
                      angle: d,
                    },
                  )
                : a.formatMessage({
                    id: `learningBlock.rotationTransformationCoordinatePlane.zeroAngleValue`,
                    defaultMessage: `0 degrees, no rotation`,
                  });
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.rotationTransformationCoordinatePlane.controlsDescription`,
            defaultMessage: `Move the angle slider to rotate the triangle around the fixed center {center}.`,
            values: { center: `O` },
          }),
          children: (0, D.jsx)(`div`, {
            className: `flex min-w-0 flex-col`,
            children: (0, D.jsx)(`div`, {
              children: (0, D.jsx)(p, {
                inputs: [
                  {
                    variable: a.formatMessage({
                      id: `learningBlock.rotationTransformationCoordinatePlane.angleControlLabel`,
                      defaultMessage: `Angle`,
                    }),
                    variableFormat: `text`,
                    unit: `°`,
                    ...s,
                    ariaValueText: f,
                    formatValueForInput: (e) => Number(e.toFixed(1)).toString(),
                  },
                ],
              }),
            }),
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { safeValue: i } = v({
            allowed: N,
            control: P,
            options: F,
            value: e.angleDeg,
          }),
          a = (0, E.useMemo)(() => C({ angleDeg: i }), [i]),
          o = t === `thumbnail`,
          s = n.formatNumber(Math.abs(a.angleDeg), {
            maximumFractionDigits: 1,
          }),
          c = n.formatNumber(a.angleDeg, { maximumFractionDigits: 1 }),
          l = (0, E.useMemo)(() => {
            let e = {
                kind: `highlight`,
                points: [...a.preimageVertices],
                fill: k,
                opacity: o ? 0.12 : 0.09,
                stroke: k,
                strokeWidth: o ? 2 : 2.4,
                strokeDasharray: `5 4`,
              },
              t = {
                kind: `highlight`,
                points: a.imageVertices,
                fill: A,
                opacity: o ? 0.16 : 0.13,
                stroke: A,
                strokeWidth: o ? 2 : 2.4,
              };
            return a.isOverlap ? [t] : [e, t];
          }, [o, a.imageVertices, a.isOverlap, a.preimageVertices]),
          u = (0, E.useMemo)(
            () => [
              {
                kind: `outline`,
                center: a.center,
                radius: a.guideRadius,
                stroke: j,
                strokeWidth: 1.2,
                strokeDasharray: `4 4`,
                opacity: o ? 0.34 : 0.42,
              },
            ],
            [o, a.center, a.guideRadius],
          ),
          d = (0, E.useMemo)(() => {
            let e = a.preimageVertices[0],
              t = a.imageVertices[0],
              n = Math.abs(a.angleDeg) < 45,
              r = {
                id: `preimage-radius`,
                kind: `guide`,
                from: a.center,
                to: a.preimageVertices[0],
                stroke: k,
                strokeWidth: 2,
                strokeDasharray: `5 4`,
                opacity: 0.8,
              },
              i = {
                id: `image-radius`,
                kind: `guide`,
                from: a.center,
                to: a.imageVertices[0],
                stroke: A,
                strokeWidth: 2,
                opacity: 0.9,
              },
              s = a.isOverlap ? [i] : [r, i];
            if (o) return s;
            let c = z({
              id: `origin-label`,
              point: a.center,
              label: `O`,
              labelPosition: `below`,
            });
            return a.isOverlap
              ? [
                  ...s,
                  c,
                  z({
                    id: `overlap-A`,
                    point: e,
                    label: `A = A${I}`,
                    labelPosition: `above`,
                  }),
                ]
              : [
                  ...s,
                  c,
                  z({
                    id: `preimage-A`,
                    point: e,
                    label: `A`,
                    labelPosition: n ? `below` : L(e),
                  }),
                  z({
                    id: `image-A`,
                    point: t,
                    label: `A${I}`,
                    labelPosition: n ? `above` : L(t),
                  }),
                ];
          }, [o, a.center, a.imageVertices, a.isOverlap, a.preimageVertices]),
          f = (0, E.useMemo)(
            () =>
              a.isOverlap
                ? []
                : [
                    {
                      segmentIds: [`preimage-radius`, `image-radius`],
                      label: o ? void 0 : `${c}°`,
                      labelRadiusPx: 60,
                      direction:
                        a.angleDeg > 0 ? `counterclockwise` : `clockwise`,
                    },
                  ],
            [c, o, a.angleDeg, a.isOverlap],
          ),
          p = (0, E.useMemo)(() => {
            let e = {
              ...a.center,
              appearance: {
                fill: M,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
                radius: o ? 3.5 : 4.2,
              },
            };
            return a.isOverlap
              ? [
                  e,
                  ...a.preimageVertices.map((e) =>
                    R({ point: e, color: A, isThumbnail: o }),
                  ),
                ]
              : [
                  e,
                  ...a.preimageVertices.map((e) =>
                    R({ point: e, color: k, isThumbnail: o }),
                  ),
                  ...a.imageVertices.map((e) =>
                    R({ point: e, color: A, isThumbnail: o }),
                  ),
                ];
          }, [o, a.center, a.imageVertices, a.isOverlap, a.preimageVertices]),
          m =
            a.angleDeg > 0
              ? n.formatMessage(
                  {
                    id: `learningBlock.rotationTransformationCoordinatePlane.positiveAriaLabel`,
                    defaultMessage: `The triangle rotates {angleCount, plural, one {{angle} degree} other {{angle} degrees}} counterclockwise about the fixed center {center}. The tracked vertex {preimagePoint} moves to {imagePoint} along the dashed circle, preserving its distance from {center}.`,
                  },
                  {
                    angleCount: Number(Math.abs(a.angleDeg).toFixed(1)),
                    angle: s,
                    center: `O`,
                    preimagePoint: `A`,
                    imagePoint: `A${I}`,
                  },
                )
              : a.angleDeg < 0
                ? n.formatMessage(
                    {
                      id: `learningBlock.rotationTransformationCoordinatePlane.negativeAriaLabel`,
                      defaultMessage: `The triangle rotates {angleCount, plural, one {{angle} degree} other {{angle} degrees}} clockwise about the fixed center {center}. The tracked vertex {preimagePoint} moves to {imagePoint} along the dashed circle, preserving its distance from {center}.`,
                    },
                    {
                      angleCount: Number(Math.abs(a.angleDeg).toFixed(1)),
                      angle: s,
                      center: `O`,
                      preimagePoint: `A`,
                      imagePoint: `A${I}`,
                    },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.rotationTransformationCoordinatePlane.zeroAriaLabel`,
                      defaultMessage: `The triangle is rotated 0 degrees about the fixed center {center}, so the image coincides with the preimage and {imagePoint} coincides with {preimagePoint}.`,
                    },
                    { center: `O`, preimagePoint: `A`, imagePoint: `A${I}` },
                  );
        return (0, D.jsx)(h, {
          ...b(t),
          className: o ? `h-full` : `learning-block-wide-safe-bottom`,
          viewport: O,
          squarePlot: !0,
          showCoordinateTooltip: !1,
          circles: u,
          polygons: l,
          segments: d,
          angles: f,
          points: p,
          ariaLabel: m,
        });
      }));
  }))();
}
U();
export {
  B as RotationTransformationCoordinatePlaneCaption,
  V as RotationTransformationCoordinatePlaneControls,
  H as RotationTransformationCoordinatePlaneVisualization,
};
//# sourceMappingURL=visualization-996fe33c724e.js.map
