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
import { n as p, t as m } from "./learning-block-path-6cee608f096f.js";
import {
  a as h,
  c as g,
  i as _,
  l as v,
  n as y,
  o as b,
  r as x,
  s as S,
  t as C,
  u as w,
} from "./model-fe09a72207e2.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      S(),
      (T = i()),
      (E = 360),
      (D = 260),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-accent)`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = `var(--bg-secondary)`),
      (N = `var(--text-secondary)`),
      (P = `var(--text-tertiary)`),
      (F = (e) => (Object.is(e, -0) ? `0` : String(Number(e.toFixed(2))))),
      (I = (e, t, n, r) => {
        let i = Object.is(t, -0) ? 0 : t,
          a = e.formatNumber(Math.abs(i), { maximumFractionDigits: 2 });
        return i === 0 ? `${a}°` : `${a}° ${i > 0 ? n : r}`;
      }),
      (L = (e) => ({
        northAbbreviation: e.formatMessage({
          id: `learningBlock.latitudeLongitudeV2.northAbbreviation`,
          defaultMessage: `N`,
        }),
        southAbbreviation: e.formatMessage({
          id: `learningBlock.latitudeLongitudeV2.southAbbreviation`,
          defaultMessage: `S`,
        }),
        eastAbbreviation: e.formatMessage({
          id: `learningBlock.latitudeLongitudeV2.eastAbbreviation`,
          defaultMessage: `E`,
        }),
        westAbbreviation: e.formatMessage({
          id: `learningBlock.latitudeLongitudeV2.westAbbreviation`,
          defaultMessage: `W`,
        }),
        north: e.formatMessage({
          id: `learningBlock.latitudeLongitudeV2.northDirection`,
          defaultMessage: `north`,
        }),
        south: e.formatMessage({
          id: `learningBlock.latitudeLongitudeV2.southDirection`,
          defaultMessage: `south`,
        }),
        east: e.formatMessage({
          id: `learningBlock.latitudeLongitudeV2.eastDirection`,
          defaultMessage: `east`,
        }),
        west: e.formatMessage({
          id: `learningBlock.latitudeLongitudeV2.westDirection`,
          defaultMessage: `west`,
        }),
      })),
      (R = (e, t, n) => ({
        color: n,
        left: `${(e.x / E) * 100}%`,
        top: `${(e.y / D) * 100}%`,
        transform: t,
      })),
      (z = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = L(n),
          { latitude: a, longitude: o } = w(e),
          s = I(n, a, i.northAbbreviation, i.southAbbreviation),
          l = I(n, o, i.eastAbbreviation, i.westAbbreviation);
        return (0, T.jsx)(u, {
          children: (0, T.jsx)(c, {
            children: g(a)
              ? (0, T.jsx)(t, {
                  id: `learningBlock.latitudeLongitudeV2.poleCaption`,
                  defaultMessage: `{latitude}, {longitude}: all meridians meet here, so longitude does not change the location`,
                  values: { latitude: s, longitude: l },
                })
              : (0, T.jsx)(t, {
                  id: `learningBlock.latitudeLongitudeV2.coordinateCaption`,
                  defaultMessage: `{latitude}, {longitude}: latitude is written first, and the pair identifies the marked location`,
                  values: { latitude: s, longitude: l },
                }),
          }),
        });
      }),
      (B = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = L(i),
          s = w(e),
          c = i.formatMessage({
            id: `learningBlock.latitudeLongitudeV2.latitudeControl`,
            defaultMessage: `Latitude`,
          }),
          u = i.formatMessage({
            id: `learningBlock.latitudeLongitudeV2.longitudeControl`,
            defaultMessage: `Longitude`,
          });
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.latitudeLongitudeV2.controlsDescription`,
            defaultMessage: `Adjust latitude north or south and longitude east or west to move the marked location on the globe.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                variable: c,
                unit: `°`,
                min: y.min,
                max: y.max,
                step: y.step,
                value: s.latitude,
                formatValueForInput: F,
                ariaLabel: c,
                ariaValueText: I(i, s.latitude, o.north, o.south),
                onChange: (e) => {
                  n(
                    { ...s, latitude: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: u,
                unit: `°`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: s.longitude,
                formatValueForInput: F,
                ariaLabel: u,
                ariaValueText: I(i, s.longitude, o.east, o.west),
                onChange: (e) => {
                  n(
                    { ...s, longitude: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = L(n),
          { latitude: a, longitude: o } = w(e),
          s = b(o),
          c = v({ latitude: a, longitude: o, viewCenterLongitude: s }),
          l = h(a),
          u = _(o, s),
          d = h(0),
          f = _(0, s),
          p = { x: Math.min(l[1].x + (g(a) ? 14 : 7), 334), y: l[1].y },
          y = { x: C.centerX, y: C.centerY - C.radius - 8 },
          x = n.formatMessage({
            id: `learningBlock.latitudeLongitudeV2.latitudeLineLabel`,
            defaultMessage: `Latitude`,
          }),
          S = n.formatMessage({
            id: `learningBlock.latitudeLongitudeV2.longitudeLineLabel`,
            defaultMessage: `Longitude`,
          }),
          F = n.formatMessage(
            {
              id: `learningBlock.latitudeLongitudeV2.globeAriaLabel`,
              defaultMessage: `Globe showing the {latitude} latitude parallel and {longitude} longitude meridian meeting at the marked location. The equator and prime meridian show zero degrees.{poleNote}`,
            },
            {
              latitude: I(n, a, i.north, i.south),
              longitude: I(n, o, i.east, i.west),
              poleNote: g(a)
                ? n.formatMessage({
                    id: `learningBlock.latitudeLongitudeV2.globePoleAriaNote`,
                    defaultMessage: `At this pole, every meridian meets at the same location.`,
                  })
                : ``,
            },
          ),
          z = t === `thumbnail`;
        return (0, T.jsxs)(`div`, {
          className: `text-token-text-primary relative mx-auto w-full max-w-[520px] overflow-hidden ${z ? `h-[136px]` : `learning-block-wide-safe-bottom h-[280px]`}`,
          role: `img`,
          "aria-label": F,
          children: [
            (0, T.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `h-full w-full`,
              viewBox: `0 0 ${E} ${D}`,
              children: [
                (0, T.jsx)(`circle`, {
                  cx: C.centerX,
                  cy: C.centerY,
                  r: C.radius,
                  fill: M,
                  stroke: N,
                  strokeWidth: 1.5,
                }),
                [-30, 30].map((e) =>
                  (0, T.jsx)(
                    m,
                    { points: h(e), color: P, opacity: 0.28, strokeWidth: 1 },
                    `latitude-${e}`,
                  ),
                ),
                [-48, 48].map((e) =>
                  (0, T.jsx)(
                    m,
                    {
                      points: _(s + e, s),
                      color: P,
                      opacity: 0.28,
                      strokeWidth: 1,
                    },
                    `meridian-${e}`,
                  ),
                ),
                (0, T.jsx)(m, {
                  points: d,
                  variant: `guideDashed`,
                  color: N,
                  opacity: 0.7,
                  strokeWidth: 1.5,
                }),
                (0, T.jsx)(m, {
                  points: f,
                  variant: `guideDashed`,
                  color: N,
                  opacity: 0.7,
                  strokeWidth: 1.5,
                }),
                (0, T.jsx)(m, { points: l, color: O, strokeWidth: 3 }),
                (0, T.jsx)(m, { points: u, color: k, strokeWidth: 3 }),
                (0, T.jsx)(`circle`, {
                  cx: c.x,
                  cy: c.y,
                  r: 7,
                  fill: j,
                  stroke: j,
                  strokeWidth: 3,
                }),
                (0, T.jsx)(`circle`, { cx: c.x, cy: c.y, r: 5, fill: A }),
              ],
            }),
            !z &&
              (0, T.jsxs)(T.Fragment, {
                children: [
                  (0, T.jsx)(`span`, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute text-xs font-semibold whitespace-nowrap`,
                    style: R(p, `translateY(-50%)`, O),
                    children: x,
                  }),
                  !g(a) &&
                    (0, T.jsx)(`span`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute text-xs font-semibold whitespace-nowrap`,
                      style: R(y, `translate(-50%, -100%)`, k),
                      children: S,
                    }),
                ],
              }),
          ],
        });
      }));
  }))();
}
H();
export { z as Caption, B as Controls, V as Visualization };
//# sourceMappingURL=visualization-284c0a92fab0.js.map
