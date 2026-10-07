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
import { a as x, i as S } from "./geometry-shapes-e8be07501c19.js";
import { a as C, n as w, r as T, t as E } from "./type-6b1390f6b07f.js";
var D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (o(),
      n(),
      _(),
      m(),
      s(),
      y(),
      d(),
      x(),
      C(),
      E(),
      (D = i()),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : O((e - t) / (n - t), 0, 1)),
      (A = (e, t, n) => {
        let r = n.toString().split(`.`)[1]?.length ?? 0,
          i = Math.min(3, r);
        return p(e, t, {
          minimumFractionDigits: i,
          maximumFractionDigits: i,
          useGrouping: !1,
        });
      }),
      (j = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (M = w.parameters.radius),
      (N = { baseMin: T.min, baseMax: T.max, step: T.step }),
      (P = ({
        ariaLabel: e,
        presentationMode: t,
        radiusLabel: n,
        radiusRatio: r,
      }) => {
        "use forget";
        let i = t === `thumbnail`,
          a = i ? 62 : 52,
          o = a + r * ((i ? 112 : 104) - a),
          s = o * 2,
          c = 120 - o,
          l = 120 - o,
          u = 120 + o * 0.06,
          d = o * 0.27,
          f = o * 0.46,
          p = `var(--text-primary)`;
        return (0, D.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `p-4`}`,
          children: (0, D.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 240 240`,
            role: `img`,
            "aria-label": e,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[240px]`,
            children: [
              (0, D.jsx)(S, { x: c, y: l, width: s, height: s }),
              (0, D.jsx)(`path`, {
                d: `M ${120 - o} ${u} C ${120 - o * 0.55} ${u - d} ${120 + o * 0.55} ${u - d} ${120 + o} ${u}`,
                fill: `none`,
                stroke: p,
                strokeWidth: 1.25,
                strokeDasharray: `4 4`,
                opacity: 0.7,
              }),
              (0, D.jsx)(`path`, {
                d: `M ${120 - o} ${u} C ${120 - o * 0.55} ${u + d} ${120 + o * 0.55} ${u + d} ${120 + o} ${u}`,
                fill: `none`,
                stroke: p,
                strokeWidth: 1.5,
                opacity: 0.9,
              }),
              (0, D.jsx)(`path`, {
                d: `M 120 ${120 - o} C ${120 - f} ${120 - o * 0.58} ${120 - f} ${120 + o * 0.58} 120 ${120 + o}`,
                fill: `none`,
                stroke: p,
                strokeWidth: 1.25,
                strokeDasharray: `4 4`,
                opacity: 0.65,
              }),
              (0, D.jsx)(`path`, {
                d: `M 120 ${120 - o} C ${120 + f} ${120 - o * 0.58} ${120 + f} ${120 + o * 0.58} 120 ${120 + o}`,
                fill: `none`,
                stroke: p,
                strokeWidth: 1.5,
                opacity: 0.9,
              }),
              (0, D.jsx)(`line`, {
                x1: 120,
                y1: 120,
                x2: 120 + o,
                y2: 120,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.3,
                strokeDasharray: `4 4`,
                opacity: 0.8,
              }),
              (0, D.jsx)(`circle`, {
                cx: 120,
                cy: 120,
                r: 2.25,
                fill: `var(--learning-block-accent)`,
              }),
              (0, D.jsx)(`text`, {
                x: 120 + o * 0.52,
                y: 136,
                textAnchor: `middle`,
                fill: `var(--learning-block-accent)`,
                stroke: `var(--bg-primary)`,
                strokeWidth: 4,
                paintOrder: `stroke`,
                fontWeight: 500,
                className: `text-[11px]`,
                children: n,
              }),
            ],
          }),
        });
      }),
      (F = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = v({ allowed: M, control: N, value: e.radius }),
          i = (4 / 3) * Math.PI * n ** 3;
        return (0, D.jsx)(u, {
          children: (0, D.jsx)(c, {
            content: `V=\\frac{4}{3}\\pi(${b(A(t, n, T.step))})^3\\approx ${b(j(t, i))}`,
            format: `katex`,
          }),
        });
      }),
      (I = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s } = g({
            allowed: M,
            control: N,
            onChange: (t) => {
              i(
                { ...e, radius: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.radius,
            valuesVersion: n,
          });
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.sphereVolume.radiusSliderUpdatesTheSphereVolume`,
            defaultMessage: `Radius slider updates the sphere volume.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [{ variable: T.label, ...s, ...f(o) }],
          }),
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { bounds: i, safeValue: a } = v({
            allowed: M,
            control: N,
            value: e.radius,
          }),
          o = (4 / 3) * Math.PI * a ** 3,
          s = k(a, i.min, i.max),
          c = A(n, a, T.step),
          l = j(n, o),
          u = n.formatMessage(
            { id: `QcVoyi`, defaultMessage: `r = {radius}` },
            { radius: c },
          ),
          d = n.formatMessage(
            {
              id: `learningBlock.sphereVolume.sphereVolumeVEqualsVolumeForRadius`,
              defaultMessage: `Sphere volume V equals {volume} for radius {radius}.`,
            },
            { volume: l, radius: c },
          );
        return (0, D.jsx)(P, {
          radiusRatio: s,
          radiusLabel: u,
          ariaLabel: d,
          presentationMode: t,
        });
      }));
  }))();
}
R();
export {
  F as SphereVolumeCaption,
  I as SphereVolumeControls,
  L as SphereVolumeVisualization,
};
//# sourceMappingURL=visualization-582b145530d9.js.map
