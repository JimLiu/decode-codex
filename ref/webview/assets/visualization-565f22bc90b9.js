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
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as g,
  n as _,
  o as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
import { n as x, t as S } from "./circular-solid-geometry-3f972b28e3c0.js";
import {
  a as C,
  c as w,
  d as T,
  p as E,
  r as D,
} from "./geometry-shapes-e8be07501c19.js";
import { a as O, i as k, n as A, o as j, t as M } from "./type-e93330f8f338.js";
var N, P, F, I, L;
function R() {
  return (R = e(() => {
    (x(),
      E(),
      C(),
      (N = i()),
      (P = 260),
      (F = 300),
      (I = (e, t, n) => Math.min(Math.max(e, t), n)),
      (L = ({
        radiusValue: e,
        heightValue: t,
        radiusRatio: n,
        heightRatio: r,
        radiusLabel: i,
        heightLabel: a,
        ariaLabel: o,
        presentationMode: s,
      }) => {
        "use forget";
        let c = s === `thumbnail`,
          l = (c ? 112 : 96) + I(n, 0, 1) * (c ? 76 : 80),
          u = (c ? 136 : 128) + I(r, 0, 1) * (c ? 90 : 86),
          { heightPx: d, radiusPx: f } = S({
            height: t,
            radius: e,
            preferredHeightPx: u,
            preferredRadiusPx: l / 2,
            maxHeightPx: c ? 226 : 214,
            maxRadiusPx: c ? 94 : 88,
          }),
          p = f * 2,
          m = (d / p) * w.viewBoxWidth,
          { viewBoxHeight: h } = T(m),
          g = (p / w.viewBoxWidth) * h,
          _ = P / 2,
          v = _ - p / 2,
          y = (F - g) / 2,
          b = y + (p / w.viewBoxWidth) * w.topCenterY,
          x = b + d,
          C = v - 20;
        return (0, N.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${c ? `p-1` : `p-4`}`,
          children: (0, N.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${P} ${F}`,
            role: `img`,
            "aria-label": o,
            className: c
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[260px] max-w-[320px]`,
            children: [
              (0, N.jsx)(D, {
                x: v,
                y,
                width: p,
                height: g,
                cylinderBodyHeight: m,
              }),
              (0, N.jsx)(`line`, {
                x1: _,
                y1: b,
                x2: _ + p / 2,
                y2: b,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.3,
                strokeDasharray: `4 4`,
                opacity: 0.75,
              }),
              (0, N.jsx)(`text`, {
                x: _ + p * 0.28,
                y: b - 6,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[11px]`,
                children: i,
              }),
              (0, N.jsx)(`line`, {
                x1: C,
                y1: b,
                x2: C,
                y2: x,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.3,
                strokeDasharray: `4 4`,
                opacity: 0.75,
              }),
              (0, N.jsx)(`line`, {
                x1: C - 6,
                y1: b,
                x2: C + 6,
                y2: b,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.1,
                opacity: 0.7,
              }),
              (0, N.jsx)(`line`, {
                x1: C - 6,
                y1: x,
                x2: C + 6,
                y2: x,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.1,
                opacity: 0.7,
              }),
              (0, N.jsx)(`text`, {
                x: C - 8,
                y: b + d / 2,
                textAnchor: `end`,
                dominantBaseline: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[11px]`,
                children: a,
              }),
            ],
          }),
        });
      }));
  }))();
}
var z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (o(),
      n(),
      _(),
      m(),
      s(),
      y(),
      d(),
      R(),
      j(),
      M(),
      (z = i()),
      (B = (e, t, n) => Math.min(Math.max(e, t), n)),
      (V = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : B((e - t) / (n - t), 0, 1)),
      (H = (e, t, n) => {
        let r = n.toString().split(`.`)[1]?.length ?? 0,
          i = Math.min(3, r);
        return p(e, t, {
          minimumFractionDigits: i,
          maximumFractionDigits: i,
          useGrouping: !1,
        });
      }),
      (U = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (W = A.parameters.radius),
      (G = A.parameters.height),
      (K = { baseMin: O.min, baseMax: O.max, step: O.step }),
      (q = { baseMin: k.min, baseMax: k.max, step: k.step }),
      (J = ({ values: e }) => {
        let t = r(),
          { safeValue: n } = v({ allowed: W, control: K, value: e.radius }),
          { safeValue: i } = v({ allowed: G, control: q, value: e.height }),
          a = Math.PI * n * n * i;
        return (0, z.jsx)(u, {
          children: (0, z.jsx)(c, {
            content: `V=\\pi r^2h=\\pi(${b(H(t, n, O.step))})^2(${b(H(t, i, k.step))})=${b(U(t, a))}`,
            format: `katex`,
          }),
        });
      }),
      (Y = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s } = g({
            allowed: W,
            control: K,
            onChange: (t) => {
              i(
                { ...e, radius: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.radius,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = g({
            allowed: G,
            control: q,
            onChange: (t) => {
              i(
                { ...e, height: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.height,
            valuesVersion: n,
          });
        return (0, z.jsx)(l, {
          screenReaderContent: (0, z.jsx)(z.Fragment, {
            children: (0, z.jsx)(t, {
              id: `learningBlock.cylinderVolume.radiusAndHeightSlidersUpdateTheBase`,
              defaultMessage: `Radius and height sliders update the base area and cylinder volume.`,
            }),
          }),
          children: (0, z.jsx)(h, {
            inputs: [
              { variable: O.label, ...s, ...f(o) },
              { variable: k.label, ...c, ...f(o) },
            ],
          }),
        });
      }),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { bounds: i, safeValue: a } = v({
            allowed: W,
            control: K,
            value: e.radius,
          }),
          { bounds: o, safeValue: s } = v({
            allowed: G,
            control: q,
            value: e.height,
          }),
          c = Math.PI * a * a * s,
          l = V(a, i.min, i.max),
          u = V(s, o.min, o.max),
          d = H(n, a, O.step),
          f = H(n, s, k.step),
          p = U(n, c),
          m = n.formatMessage(
            { id: `ATNtE1`, defaultMessage: `r = {radius}` },
            { radius: d },
          ),
          h = n.formatMessage(
            { id: `HpzUaY`, defaultMessage: `h = {height}` },
            { height: f },
          ),
          g = n.formatMessage(
            {
              id: `learningBlock.cylinderVolume.cylinderVolumeVEqualsVolumeForRadius`,
              defaultMessage: `Cylinder volume V equals {volume} for radius {radius} and height {height}.`,
            },
            { volume: p, radius: d, height: f },
          );
        return (0, z.jsx)(L, {
          radiusValue: a,
          heightValue: s,
          radiusRatio: l,
          heightRatio: u,
          radiusLabel: m,
          heightLabel: h,
          ariaLabel: g,
          presentationMode: t,
        });
      }));
  }))();
}
Z();
export {
  J as CylinderVolumeCaption,
  Y as CylinderVolumeControls,
  X as CylinderVolumeVisualization,
};
//# sourceMappingURL=visualization-565f22bc90b9.js.map
