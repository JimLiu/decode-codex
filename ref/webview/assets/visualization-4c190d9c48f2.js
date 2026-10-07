import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { i as p, r as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { n as y, t as b } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as x, t as S } from "./learning-block-path-6cee608f096f.js";
import {
  a as C,
  c as w,
  f as T,
  i as E,
  l as D,
  o as O,
  r as k,
  s as A,
  t as j,
  u as M,
} from "./model-2bccbf866c14.js";
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (c(),
      (N = a()),
      r(),
      l(),
      h(),
      p(),
      b(),
      x(),
      _(),
      D(),
      (P = o()),
      ({ incidencePoint: F, mirror: I, viewbox: L } = k),
      (R = t({
        id: `learningBlock.lawOfReflection.angleOfIncidenceControlAriaValueText`,
        defaultMessage: `{angleCount, plural, one {{angle} degree} other {{angle} degrees}}`,
      })),
      (z = `var(--learning-block-accent)`),
      (B = `var(--learning-block-color-companion)`),
      (V = `var(--learning-block-color-primary)`),
      (H = `var(--text-secondary)`),
      (U = `var(--text-tertiary)`),
      (W = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (G = 12),
      (K = (e) =>
        Array.from(e).reduce(
          (e, t) =>
            /\s/u.test(t)
              ? e + G * 0.35
              : /\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}/u.test(
                    t,
                  )
                ? e + G
                : /\p{Lu}/u.test(t)
                  ? e + G * 0.65
                  : e + G * 0.58,
          0,
        )),
      (q = ({
        children: e,
        x: t,
        y: n,
        maxWidth: r,
        fill: i = `var(--text-primary)`,
        className: a = `text-xs`,
        textAnchor: o = `middle`,
      }) => {
        let s = K(e) > r;
        return (0, P.jsx)(`text`, {
          "data-reflection-label": ``,
          x: t,
          y: n,
          fill: i,
          className: a,
          textAnchor: o,
          dominantBaseline: `middle`,
          textLength: s ? r : void 0,
          lengthAdjust: s ? `spacingAndGlyphs` : void 0,
          children: e,
        });
      }),
      (J = ({ values: e }) => {
        "use forget";
        let t = i().formatNumber(M(e.incidentAngleDeg), {
          maximumFractionDigits: 0,
          useGrouping: !1,
        });
        return (0, P.jsx)(f, {
          children: (0, P.jsx)(u, {
            children: (0, P.jsx)(n, {
              id: `learningBlock.lawOfReflection.currentState`,
              defaultMessage: `Both rays are {angle}° from the normal`,
              values: { angle: t },
            }),
          }),
        });
      }),
      (Y = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = m(n),
          a = T(e),
          o = a.incidentAngleDeg,
          c = n.formatNumber(Math.round(o), {
            maximumFractionDigits: 0,
            useGrouping: !1,
          }),
          l = n.formatMessage({
            id: `learningBlock.lawOfReflection.angleOfIncidenceControlAriaLabel`,
            defaultMessage: `Angle of incidence`,
          }),
          u = n.formatMessage(R, { angleCount: Math.round(o), angle: c });
        return (0, P.jsx)(d, {
          children: (0, P.jsx)(g, {
            inputs: [
              {
                variable: `\\theta_i`,
                variableFormat: `katex`,
                unit: `deg`,
                min: j.min,
                max: j.max,
                step: j.step,
                value: o,
                ...r,
                formatValueForInput: (e) =>
                  n.formatNumber(Math.round(e), {
                    maximumFractionDigits: 0,
                    useGrouping: !1,
                  }),
                ariaLabel: l,
                ariaValueText: u,
                onChange: (e) =>
                  t(
                    { ...a, incidentAngleDeg: M(e) },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (X = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = (0, N.useRef)(null),
          o = n === `thumbnail`,
          c = T(e),
          l = O(c.incidentAngleDeg, c.incidentRayLength),
          u = r.formatNumber(l.angleDeg, {
            maximumFractionDigits: 0,
            useGrouping: !1,
          }),
          d = `${u}°`,
          f = k.labels,
          p = A(l),
          m = C(),
          h = o
            ? r.formatMessage(
                {
                  id: `learningBlock.lawOfReflection.thumbnailAriaLabel`,
                  defaultMessage: `Law of reflection diagram. The angle of incidence and angle of reflection are both {angleCount, plural, one {{angle} degree} other {{angle} degrees}}.`,
                },
                { angleCount: Number(l.angleDeg.toFixed(0)), angle: u },
              )
            : r.formatMessage(
                {
                  id: `learningBlock.lawOfReflection.visualizationAriaLabel`,
                  defaultMessage: `Interactive law of reflection diagram. The angle of incidence is {angleCount, plural, one {{angle} degree} other {{angle} degrees}} and the angle of reflection is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}. Both angles are measured from the normal at the point of incidence. Drag the incident ray's start point to change its angle and length.`,
                },
                { angleCount: Number(l.angleDeg.toFixed(0)), angle: u },
              ),
          g = (e, n) => {
            let r = T(e);
            t((e) => {
              let t = T(e);
              return t.incidentAngleDeg === r.incidentAngleDeg &&
                t.incidentRayLength === r.incidentRayLength
                ? e
                : r;
            }, n);
          },
          _ = y({
            elementRef: a,
            disabled: o,
            shouldThrottle: () => !1,
            onDrag: ({ bounds: e, clientX: t, clientY: n }) => {
              let r = w({ bounds: e, clientX: t, clientY: n }),
                i = E(r);
              g(i, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
            },
          }),
          b = _.activeTarget != null,
          x = (e) => {
            _.startDrag(`incident-source`, e);
          },
          D = (e) => {
            let t = null;
            (e.key === `ArrowUp` || e.key === `ArrowRight`
              ? (t = l.angleDeg + j.step)
              : e.key === `ArrowDown` || e.key === `ArrowLeft`
                ? (t = l.angleDeg - j.step)
                : e.key === `Home`
                  ? (t = j.min)
                  : e.key === `End` && (t = j.max),
              t !== null &&
                (g(
                  { ...c, incidentAngleDeg: t },
                  s.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                ),
                e.preventDefault()));
          },
          M = r.formatMessage({
            id: `learningBlock.lawOfReflection.incidentRay`,
            defaultMessage: `Incident ray`,
          }),
          G = r.formatMessage({
            id: `learningBlock.lawOfReflection.reflectedRay`,
            defaultMessage: `Reflected ray`,
          }),
          K = r.formatMessage({
            id: `learningBlock.lawOfReflection.angleOfIncidence`,
            defaultMessage: `Angle of incidence`,
          }),
          J = r.formatMessage({
            id: `learningBlock.lawOfReflection.angleOfReflection`,
            defaultMessage: `Angle of reflection`,
          }),
          Y = r.formatMessage({
            id: `learningBlock.lawOfReflection.normal`,
            defaultMessage: `Normal`,
          }),
          X = r.formatMessage({
            id: `learningBlock.lawOfReflection.pointOfIncidence`,
            defaultMessage: `Point of incidence`,
          }),
          Z = r.formatMessage({
            id: `learningBlock.lawOfReflection.planeMirror`,
            defaultMessage: `Plane mirror`,
          }),
          Q = r.formatMessage({
            id: `learningBlock.lawOfReflection.dragInstruction`,
            defaultMessage: `Drag the incident ray’s start point`,
          }),
          $ = r.formatMessage(
            {
              id: `learningBlock.lawOfReflection.sourceAriaLabel`,
              defaultMessage: `Incident ray start point. Angle of incidence is {angleCount, plural, one {{angle} degree} other {{angle} degrees}}. Drag freely or use arrow keys to change the angle.`,
            },
            { angleCount: Number(l.angleDeg.toFixed(0)), angle: u },
          );
        return (0, P.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, P.jsxs)(`svg`, {
            ref: a,
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${L.width} ${L.height}`,
            role: `img`,
            "aria-label": h,
            className: `text-token-text-primary h-auto max-h-full w-full max-w-[560px]`,
            style: { touchAction: `none` },
            onPointerMove: _.handlePointerMove,
            onPointerUp: _.handlePointerEnd,
            onPointerCancel: _.handlePointerEnd,
            children: [
              (0, P.jsx)(v, {
                "data-reflection-element": `normal`,
                from: { x: F.x, y: k.normalLineStartY },
                to: F,
                variant: `guideDashed`,
                color: H,
                dashArray: `8 8`,
                strokeWidth: 2,
                opacity: 0.72,
              }),
              (0, P.jsxs)(`g`, {
                "data-reflection-element": `incident-ray`,
                children: [
                  (0, P.jsx)(v, {
                    from: l.incidentSource,
                    to: l.incidentDirectionPoint,
                    variant: `roundedArrowAccent`,
                    color: z,
                    strokeWidth: 4,
                    arrowHeadLength: 8,
                    arrowHeadHalfWidth: 5,
                  }),
                  (0, P.jsx)(v, {
                    from: l.incidentDirectionPoint,
                    to: F,
                    variant: `solidAccent`,
                    color: z,
                    strokeWidth: 4,
                  }),
                ],
              }),
              (0, P.jsxs)(`g`, {
                "data-reflection-element": `reflected-ray`,
                children: [
                  (0, P.jsx)(v, {
                    from: F,
                    to: l.reflectedDirectionPoint,
                    variant: `roundedArrowAccent`,
                    color: B,
                    strokeWidth: 4,
                    arrowHeadLength: 8,
                    arrowHeadHalfWidth: 5,
                  }),
                  (0, P.jsx)(v, {
                    from: l.reflectedDirectionPoint,
                    to: l.reflectedEnd,
                    variant: `solidAccent`,
                    color: B,
                    strokeWidth: 4,
                  }),
                ],
              }),
              (0, P.jsx)(S, {
                "data-reflection-element": `incident-angle`,
                path: l.incidentArcPath,
                color: V,
                strokeWidth: 2.4,
              }),
              (0, P.jsx)(S, {
                "data-reflection-element": `reflected-angle`,
                path: l.reflectedArcPath,
                color: V,
                strokeWidth: 2.4,
              }),
              (0, P.jsx)(`rect`, {
                x: I.x,
                y: I.y,
                width: I.width,
                height: I.height,
                fill: `var(--bg-secondary)`,
              }),
              (0, P.jsx)(v, {
                from: { x: I.x, y: I.y },
                to: { x: I.x + I.width, y: I.y },
                variant: `solidNeutral`,
                strokeWidth: 2.2,
              }),
              (0, P.jsx)(`circle`, {
                "data-reflection-element": `point-of-incidence`,
                cx: F.x,
                cy: F.y,
                r: `5`,
                fill: W,
              }),
              (0, P.jsx)(`circle`, { cx: F.x, cy: F.y, r: `3`, fill: V }),
              (0, P.jsx)(`circle`, {
                cx: l.incidentSource.x,
                cy: l.incidentSource.y,
                r: `20`,
                fill: `transparent`,
                onPointerDown: x,
              }),
              (0, P.jsx)(`circle`, {
                "data-reflection-element": `light-source`,
                cx: l.incidentSource.x,
                cy: l.incidentSource.y,
                r: `9.5`,
                fill: z,
                role: o ? void 0 : `slider`,
                tabIndex: o ? void 0 : 0,
                "aria-label": o ? void 0 : $,
                "aria-valuemin": o ? void 0 : j.min,
                "aria-valuemax": o ? void 0 : j.max,
                "aria-valuenow": o ? void 0 : l.angleDeg,
                "aria-valuetext": o
                  ? void 0
                  : r.formatMessage(R, {
                      angleCount: Number(l.angleDeg.toFixed(0)),
                      angle: u,
                    }),
                style: { cursor: o ? `default` : b ? `grabbing` : `grab` },
                onPointerDown: x,
                onKeyDown: o ? void 0 : D,
              }),
              (0, P.jsx)(`circle`, {
                cx: l.incidentSource.x,
                cy: l.incidentSource.y,
                r: `6.5`,
                fill: W,
                pointerEvents: `none`,
              }),
              (0, P.jsx)(`circle`, {
                cx: l.incidentSource.x,
                cy: l.incidentSource.y,
                r: `3`,
                fill: z,
                pointerEvents: `none`,
              }),
              o
                ? null
                : (0, P.jsxs)(P.Fragment, {
                    children: [
                      q({
                        children: Q,
                        x: f.instruction.x,
                        y: f.instruction.y,
                        maxWidth: f.instruction.maxWidth,
                        fill: U,
                      }),
                      q({
                        children: K,
                        x: f.incidentAngleName.x,
                        y: f.incidentAngleName.y,
                        maxWidth: f.incidentAngleName.maxWidth,
                        fill: H,
                      }),
                      q({
                        children: J,
                        x: f.reflectedAngleName.x,
                        y: f.reflectedAngleName.y,
                        maxWidth: f.reflectedAngleName.maxWidth,
                        fill: H,
                      }),
                      q({
                        children: d,
                        x: m.incident.x,
                        y: m.incident.y,
                        maxWidth: f.angleValue.maxWidth,
                        fill: V,
                        className: `text-xs font-semibold`,
                      }),
                      q({
                        children: d,
                        x: m.reflected.x,
                        y: m.reflected.y,
                        maxWidth: f.angleValue.maxWidth,
                        fill: V,
                        className: `text-xs font-semibold`,
                      }),
                      q({
                        children: M,
                        x: p.incident.x,
                        y: p.incident.y,
                        maxWidth: f.ray.maxWidth,
                        fill: z,
                        className: `text-xs font-semibold`,
                      }),
                      q({
                        children: G,
                        x: p.reflected.x,
                        y: p.reflected.y,
                        maxWidth: f.ray.maxWidth,
                        fill: B,
                        className: `text-xs font-semibold`,
                      }),
                      q({
                        children: Y,
                        x: f.normal.x,
                        y: f.normal.y,
                        maxWidth: f.normal.maxWidth,
                        fill: H,
                      }),
                      q({
                        children: X,
                        x: f.pointOfIncidence.x,
                        y: f.pointOfIncidence.y,
                        maxWidth: f.pointOfIncidence.maxWidth,
                        fill: H,
                      }),
                      q({
                        children: Z,
                        x: f.planeMirror.x,
                        y: f.planeMirror.y,
                        maxWidth: f.planeMirror.maxWidth,
                        fill: H,
                        className: `text-xs font-semibold`,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
Z();
export {
  J as LawOfReflectionCaption,
  Y as LawOfReflectionControls,
  X as LawOfReflectionVisualization,
};
//# sourceMappingURL=visualization-4c190d9c48f2.js.map
