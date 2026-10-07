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
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  n as v,
  o as y,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { i as S, n as C, o as w, r as T, t as E } from "./type-8d5332dc0d4a.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (s(),
      (D = i()),
      n(),
      v(),
      h(),
      c(),
      b(),
      f(),
      w(),
      E(),
      (O = a()),
      (k = 320),
      (A = 260),
      (j = C.parameters.a),
      (M = C.parameters.b),
      (N = { baseMin: T.min, baseMax: T.max, step: T.step }),
      (P = { baseMin: S.min, baseMax: S.max, step: S.step }),
      (F = (e) =>
        `${e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)} Z`),
      (I = (e, t, n) => Math.min(Math.max(e, t), n)),
      (L = (e, t, n) => {
        let r = n.toString().split(`.`)[1]?.length ?? 0,
          i = Math.min(3, r);
        return m(e, t, {
          minimumFractionDigits: i,
          maximumFractionDigits: i,
          useGrouping: !1,
        });
      }),
      (R = ({ values: e }) => {
        let t = r(),
          n = I(e.a, j.min, j.max),
          i = I(e.b, M.min, M.max),
          a = `c=\\sqrt{${x(L(t, n, T.step))}^2+${x(L(t, i, S.step))}^2}=${x(m(t, Math.hypot(n, i), { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: !1 }))}`;
        return (0, O.jsx)(d, {
          children: (0, O.jsx)(l, { content: a, format: `katex` }),
        });
      }),
      (z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: s } = _({
            allowed: j,
            control: N,
            onChange: (t) =>
              i({ ...e, a: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.a,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = _({
            allowed: M,
            control: P,
            onChange: (t) =>
              i({ ...e, b: t }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.b,
            valuesVersion: n,
          });
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(O.Fragment, {
            children: (0, O.jsx)(t, {
              id: `learningBlock.pythagorean.adjustingAAndBUpdatesTheTriangle`,
              defaultMessage: `Adjusting a and b updates the triangle and the derived value of c.`,
            }),
          }),
          children: (0, O.jsx)(g, {
            inputs: [
              { variable: T.label, ...s, ...p(a) },
              { variable: S.label, ...c, ...p(a) },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          { bounds: n, safeValue: i } = y({
            allowed: j,
            control: N,
            value: e.a,
          }),
          { bounds: a, safeValue: o } = y({
            allowed: M,
            control: P,
            value: e.b,
          }),
          s = Math.hypot(i, o),
          c = Math.max(1, n.max / T.max, a.max / S.max),
          l = i / c,
          u = o / c,
          d = Math.hypot(l, u),
          f = L(t, i, T.step),
          p = L(t, o, S.step),
          h = m(t, s, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
            useGrouping: !1,
          }),
          g = t.formatMessage(
            {
              id: `learningBlock.pythagorean.rightTriangleWithAEqualsAB`,
              defaultMessage: `Right triangle with a equals {a}, b equals {b}, and c equals {c}.`,
            },
            { a: f, b: p, c: h },
          ),
          _ = (0, D.useMemo)(() => {
            let e = { x: 0, y: 0 },
              t = { x: l, y: 0 },
              n = { x: 0, y: u },
              r = { x: u, y: l },
              i = [e, t, { x: t.x, y: -l }, { x: 0, y: -l }],
              a = [e, n, { x: -u, y: n.y }, { x: -u, y: 0 }],
              o = [
                t,
                n,
                { x: n.x + r.x, y: n.y + r.y },
                { x: t.x + r.x, y: t.y + r.y },
              ],
              s = -T.max,
              c = T.max * 2,
              f = -S.max,
              p = S.max * 2,
              m = c - s,
              h = p - f,
              g = Math.min(300 / m, 240 / h),
              _ = [...i, ...a, ...o],
              v = Math.min(..._.map((e) => e.x)),
              y = Math.max(..._.map((e) => e.x)),
              b = Math.min(..._.map((e) => e.y)),
              x = Math.max(..._.map((e) => e.y)),
              C = (v + y) / 2,
              w = (b + x) / 2,
              E = (e) => ({
                x: k / 2 + (e.x - C) * g,
                y: A / 2 - (e.y - w) * g,
              }),
              D = (e) => e.map(E),
              O = D([e, t, n]),
              j = D(i),
              M = D(a),
              N = D(o),
              P = E({ x: l / 2, y: 0 }),
              L = E({ x: 0, y: u / 2 }),
              R = E({ x: l / 2, y: u / 2 }),
              z = I(12, 8, 16),
              B = { x: (r.x / d) * z, y: (r.y / d) * z },
              V = { x: P.x, y: P.y + z },
              H = { x: L.x - z, y: L.y },
              U = { x: R.x + B.x, y: R.y - B.y };
            return {
              trianglePath: F(O),
              aSquarePath: F(j),
              bSquarePath: F(M),
              cSquarePath: F(N),
              aLabel: V,
              bLabel: H,
              cLabel: U,
              rightAngle: O[0],
            };
          }, [l, u, d]);
        return (0, O.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, O.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${k} ${A}`,
            role: `img`,
            "aria-label": g,
            className: `h-auto max-h-[260px] w-full max-w-[320px]`,
            children: [
              (0, O.jsx)(`path`, {
                d: _.aSquarePath,
                fill: `var(--learning-block-accent)`,
                fillOpacity: 0.06,
                stroke: `var(--learning-block-accent)`,
                strokeOpacity: 0.45,
                strokeWidth: 1.25,
              }),
              (0, O.jsx)(`path`, {
                d: _.bSquarePath,
                fill: `var(--learning-block-accent)`,
                fillOpacity: 0.06,
                stroke: `var(--learning-block-accent)`,
                strokeOpacity: 0.45,
                strokeWidth: 1.25,
              }),
              (0, O.jsx)(`path`, {
                d: _.cSquarePath,
                fill: `var(--learning-block-accent)`,
                fillOpacity: 0.06,
                stroke: `var(--learning-block-accent)`,
                strokeOpacity: 0.45,
                strokeWidth: 1.25,
              }),
              (0, O.jsx)(`path`, {
                d: _.trianglePath,
                fill: `none`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.8,
              }),
              (0, O.jsx)(`rect`, {
                x: _.rightAngle.x,
                y: _.rightAngle.y - 8,
                width: 8,
                height: 8,
                fill: `none`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.6,
              }),
              (0, O.jsx)(`text`, {
                x: _.aLabel.x,
                y: _.aLabel.y,
                textAnchor: `middle`,
                fontSize: 11,
                fontWeight: 500,
                fill: `var(--learning-block-accent)`,
                children: `a`,
              }),
              (0, O.jsx)(`text`, {
                x: _.bLabel.x,
                y: _.bLabel.y,
                textAnchor: `middle`,
                dominantBaseline: `middle`,
                fontSize: 11,
                fontWeight: 500,
                fill: `var(--learning-block-accent)`,
                children: `b`,
              }),
              (0, O.jsx)(`text`, {
                x: _.cLabel.x,
                y: _.cLabel.y,
                textAnchor: `middle`,
                dominantBaseline: `middle`,
                fontSize: 11,
                fontWeight: 500,
                fill: `var(--learning-block-accent)`,
                children: `c`,
              }),
            ],
          }),
        });
      }));
  }))();
}
V();
export {
  R as PythagoreanCaption,
  z as PythagoreanControls,
  B as PythagoreanVisualization,
};
//# sourceMappingURL=visualization-778c4cfb0967.js.map
