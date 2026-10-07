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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, n as g } from "./math-block-plane-d8cc6fa3a926.js";
import {
  a as _,
  c as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-3fc8a8edee3e.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      C(),
      (T = i()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-accent)`),
      (k = `var(--text-secondary)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = {
        fill: `var(--bg-primary)`,
        stroke: `var(--border-heavy)`,
        text: `var(--text-secondary)`,
        divider: `var(--border-heavy)`,
      }),
      (M = {
        mode: `bounds`,
        bounds: { xMin: 0, xMax: 280, yMin: 0, yMax: 280 },
        paddingUnits: 0,
        equalScale: !0,
      }),
      (N = 42),
      (P = (e) => {
        let t = Number(e.toFixed(1));
        return Object.is(t, -0) ? 0 : t;
      }),
      (F = (e, t) => {
        let n = P(e);
        return t.formatNumber(n, {
          style: `unit`,
          unit: `meter`,
          unitDisplay: `short`,
          maximumFractionDigits: 1,
          minimumFractionDigits: +!Number.isInteger(n),
          useGrouping: !1,
        });
      }),
      (I = (e, t) =>
        t.formatNumber(e, {
          maximumFractionDigits: 0,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (L = ({
        distance: e,
        displacement: t,
        progress: n,
        progressCount: r,
        relationship: i,
        intl: a,
      }) =>
        i === `returned`
          ? a.formatMessage(
              {
                id: `learningBlock.distanceTraveledVsDisplacement.result.returned`,
                defaultMessage: `After traveling {distance}, the object is back at the start, so displacement is {displacement}`,
              },
              { distance: e, displacement: t },
            )
          : i === `equal`
            ? a.formatMessage(
                {
                  id: `learningBlock.distanceTraveledVsDisplacement.result.equal`,
                  defaultMessage: `Distance traveled and displacement are both {distance} because the path so far is straight`,
                },
                { distance: e },
              )
            : i === `bothZero`
              ? a.formatMessage(
                  {
                    id: `learningBlock.distanceTraveledVsDisplacement.result.zero`,
                    defaultMessage: `At {progressCount, plural, one {{progress} percent} other {{progress} percent}}, distance traveled and displacement are both {distance}`,
                  },
                  { progressCount: r, distance: e, progress: n },
                )
              : a.formatMessage(
                  {
                    id: `learningBlock.distanceTraveledVsDisplacement.result.greater`,
                    defaultMessage: `Distance traveled is {distance}, while straight-line displacement is {displacement}`,
                  },
                  { distance: e, displacement: t },
                )),
      (R = (e, t, n) =>
        e.slice(0, -1).map((r, i, a) => {
          let o = e[i + 1],
            s = Math.hypot(o.x - r.x, o.y - r.y),
            c = i === Math.floor((a.length - 1) / 2) && n && s >= N;
          return {
            from: r,
            to: o,
            ...t,
            ...(c
              ? {
                  label: n.text,
                  labelPlacement: n.placement,
                  labelStyle: `background_text`,
                }
              : {}),
          };
        })),
      (z = (e, t) =>
        e === `direct`
          ? t.formatMessage({
              id: `learningBlock.distanceTraveledVsDisplacement.route.direct`,
              defaultMessage: `Direct`,
            })
          : e === `detour`
            ? t.formatMessage({
                id: `learningBlock.distanceTraveledVsDisplacement.route.detour`,
                defaultMessage: `Detour`,
              })
            : t.formatMessage({
                id: `learningBlock.distanceTraveledVsDisplacement.route.roundTrip`,
                defaultMessage: `Round trip`,
              })),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = x(e),
          i = F(n.distanceMeters, t),
          a = F(n.displacementMeters, t),
          o = I(n.values.progressPercent, t);
        return (0, T.jsx)(u, {
          children: (0, T.jsx)(c, {
            children: L({
              distance: i,
              displacement: a,
              progress: o,
              progressCount: Math.round(n.values.progressPercent),
              relationship: n.relationship,
              intl: t,
            }),
          }),
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = f(i),
          s = v(e),
          c = i.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.control.route`,
            defaultMessage: `Route`,
          }),
          u = i.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.control.progress`,
            defaultMessage: `Progress`,
          }),
          d = i.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.control.progressAriaLabel`,
            defaultMessage: `Journey progress`,
          }),
          p = z(`direct`, i),
          h = z(`detour`, i),
          g = z(`round_trip`, i),
          _ = i.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.route.returnOption`,
            defaultMessage: `Return`,
          }),
          b = I(s.progressPercent, i),
          x = i.formatMessage(
            {
              id: `learningBlock.distanceTraveledVsDisplacement.control.progressValue`,
              defaultMessage: `{progressCount, plural, one {{progress} percent} other {{progress} percent}} complete`,
            },
            { progressCount: Math.round(s.progressPercent), progress: b },
          );
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.distanceTraveledVsDisplacement.controlsDescription`,
            defaultMessage: `Choose a direct route, a detour, or a round trip. Move the progress slider from 0 to 100 percent to compare the traveled path with the straight-line displacement from the start to the current position.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                variable: c,
                variableFormat: `text`,
                ariaLabel: c,
                min: 0,
                max: y.length - 1,
                step: 1,
                value: y.indexOf(s.route),
                options: [
                  { value: 0, label: p, ariaLabel: p },
                  { value: 1, label: h, ariaLabel: h },
                  { value: 2, label: _, ariaLabel: g },
                ],
                onChange: (e) =>
                  n(
                    v({ ...s, route: y[Math.round(e)] ?? w }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: u,
                variableFormat: `text`,
                unit: `%`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: s.progressPercent,
                ariaLabel: d,
                ariaValueText: x,
                onChange: (e) =>
                  n(
                    v({ ...s, progressPercent: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                ...o,
                formatValueForInput: (e) => I(e, i),
              },
            ],
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = x(e),
          { geometry: a } = i,
          o = t === `thumbnail`,
          s = F(i.distanceMeters, n),
          c = F(i.displacementMeters, n),
          l = I(i.values.progressPercent, n),
          u = z(i.values.route, n),
          d = n.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.label.start`,
            defaultMessage: `Start`,
          }),
          f = n.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.label.startFinish`,
            defaultMessage: `Start / finish`,
          }),
          p = n.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.label.finish`,
            defaultMessage: `Finish`,
          }),
          m = n.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.metric.distance`,
            defaultMessage: `Distance traveled`,
          }),
          h = n.formatMessage({
            id: `learningBlock.distanceTraveledVsDisplacement.metric.displacement`,
            defaultMessage: `Displacement`,
          }),
          v = n.formatMessage(
            {
              id: `learningBlock.distanceTraveledVsDisplacement.visualizationAriaLabel`,
              defaultMessage: `{routeName} route, {progressCount, plural, one {{progress} percent} other {{progress} percent}} complete. Distance traveled is {distance}. Straight-line displacement from the start to the current position is {displacement}.`,
            },
            {
              progressCount: Math.round(i.values.progressPercent),
              routeName: u,
              progress: l,
              distance: s,
              displacement: c,
            },
          ),
          y =
            i.values.progressPercent === S.min ||
            (i.values.route === `round_trip` &&
              i.values.progressPercent === S.max),
          C =
            i.values.route !== `round_trip` &&
            i.values.progressPercent === S.max,
          w = { fill: k, stroke: A, strokeWidth: 2, radius: 5 },
          P = { fill: O, stroke: A, strokeWidth: 2, radius: 7 },
          L = [
            {
              ..._,
              ...(o
                ? {}
                : {
                    label: i.values.route === `round_trip` ? f : d,
                    labelPosition: `below`,
                    labelPillColorOverride: j,
                  }),
              appearance: y ? P : w,
            },
            ...(i.values.route === `round_trip`
              ? []
              : [
                  {
                    ...b,
                    ...(o
                      ? {}
                      : {
                          label: p,
                          labelPosition: `above`,
                          labelPillColorOverride: j,
                        }),
                    appearance: C ? P : w,
                  },
                ]),
            ...(!y && !C ? [{ ...a.currentPoint, appearance: P }] : []),
          ],
          B = [
            ...R(a.remainingPoints, {
              kind: `guide`,
              stroke: E,
              strokeWidth: 4,
              opacity: 0.24,
              strokeDasharray: `5 5`,
            }),
            ...R(
              a.completedPoints,
              { stroke: E, strokeWidth: 5, opacity: 1 },
              o ? void 0 : { text: m, placement: `below` },
            ),
            ...(a.displacementMagnitude > 2 ** -52
              ? [
                  {
                    from: _,
                    to: a.currentPoint,
                    stroke: D,
                    strokeWidth: 2.5,
                    endMarker: `arrow`,
                    ...(!o && a.displacementMagnitude >= N
                      ? {
                          label: h,
                          labelPlacement: `above`,
                          labelStyle: `background_text`,
                        }
                      : {}),
                  },
                ]
              : []),
          ];
        return (0, T.jsx)(`div`, {
          className: `text-token-text-primary box-border flex h-full w-full items-center justify-center ${o ? `p-6` : `learning-block-wide-safe-spacing px-6 pt-6 pb-6`}`,
          "data-distance-displacement-visualization": o
            ? `thumbnail`
            : `standard`,
          children: (0, T.jsx)(`div`, {
            className: `w-full max-w-[360px]`,
            children: (0, T.jsx)(g, {
              ariaLabel: v,
              points: L,
              presentationMode: t,
              segments: B,
              viewport: M,
            }),
          }),
        });
      }));
  }))();
}
U();
export {
  B as DistanceTraveledVsDisplacementCaption,
  V as DistanceTraveledVsDisplacementControls,
  H as DistanceTraveledVsDisplacementVisualization,
};
//# sourceMappingURL=visualization-27d457b39415.js.map
