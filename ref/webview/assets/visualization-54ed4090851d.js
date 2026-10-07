import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { i as o, n as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import {
  i as m,
  o as h,
  r as g,
  t as _,
} from "./format-number-input-b026fe0339b2.js";
import { r as v, t as y } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as b,
  n as x,
  o as ee,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import { n as w, t as T } from "./frequency-visual-motion-d3dd9a41bd37.js";
import {
  a as E,
  c as D,
  d as O,
  l as k,
  u as A,
} from "./classify-ada82896e961.js";
import { n as j, t as M } from "./type-af2e2029147a.js";
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      (N = i()),
      n(),
      x(),
      v(),
      u(),
      E(),
      w(),
      s(),
      M(),
      m(),
      S(),
      (P = a()),
      (F = { min: 0.5, max: 4, step: 0.05, defaultValue: 2 }),
      (I = { width: 360, height: 220 }),
      (L = { cx: 92, cy: 108 }),
      (R = { startX: 164, width: 172, midY: 108, points: 72, amplitude: 32 }),
      (z = { twoPi: Math.PI * 2, maxDt: 0.05 }),
      (B = `var(--border-heavy)`),
      (V = `var(--bg-elevated-primary)`),
      (H = `var(--text-secondary)`),
      (U = (e, t, n) => Math.min(Math.max(e, t), n)),
      (W = (e, t, n = 3) =>
        _(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (G = j.parameters.period),
      (K = { baseMin: F.min, baseMax: F.max, step: F.step }),
      (q = (e) =>
        k(O(D(A(e))))
          .replace(/\s+/g, ``)
          .replace(/\\left|\\right/g, ``)
          .replace(/\\(?:dfrac|tfrac|frac)\{([^{}]+)\}\{([^{}]+)\}/g, `$1/$2`)
          .replace(/[{}]/g, ``)
          .replace(/\\/g, ``)
          .toLowerCase()),
      (J = (e, t) => {
        for (let n of t) {
          let t = e.match(RegExp(`${n}=(-?\\d*\\.?\\d+(?:e[+-]?\\d+)?)`, `i`));
          if (!t) continue;
          let r = Number(t[1]);
          if (Number.isFinite(r)) return r;
        }
        return null;
      }),
      (Y = (e) => {
        let t = q(e),
          n = J(t, [`f`]),
          r = J(t, [`t`]);
        return (
          !(r != null && r > 0) && n != null && n > 0 && (r = 1 / n),
          U(Math.abs(r ?? F.defaultValue), F.min, F.max)
        );
      }),
      (X = ({ values: e }) => {
        let t = r(),
          n = U(e.period, G.min, G.max),
          i = `f=\\frac{1}{${C(W(t, n, 2))}}=${C(W(t, 1 / n, 3))}\\,\\mathrm{Hz}`;
        return (0, P.jsx)(p, {
          children: (0, P.jsx)(d, { content: i, format: `katex` }),
        });
      }),
      (Z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = g(a),
          { inputSelectorProps: s } = b({
            allowed: G,
            control: K,
            onChange: (t) =>
              i(
                { ...e, period: t },
                c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.period,
            valuesVersion: n,
          });
        return (0, P.jsx)(f, {
          screenReaderContent: (0, P.jsx)(P.Fragment, {
            children: (0, P.jsx)(t, {
              id: `learningBlock.periodFrequencyRelation.periodSliderTUpdatesFrequencyUsingF`,
              defaultMessage: `Period slider T updates frequency using f equals one over T.`,
            }),
          }),
          children: (0, P.jsx)(y, {
            inputs: [{ variable: `T`, unit: `s`, ...s, ...o }],
          }),
        });
      }),
      (Q = ({ content: e, values: t }) => {
        "use no forget";
        let n = r(),
          i = (0, N.useMemo)(() => Y(e), [e]),
          { safeValue: a } = ee({
            allowed: G,
            control: K,
            value: t.period ?? i,
          }),
          s = 1 / a,
          { phaseSpeed: c, visibleCycles: l } = T(s),
          u = R.amplitude,
          d = u,
          f = o(),
          [p, m] = (0, N.useState)(0);
        (0, N.useEffect)(() => {
          if (!f) return;
          let e = 0,
            t = 0,
            n = (r) => {
              t === 0 && (t = r);
              let i = U((r - t) / 1e3, 0, z.maxDt);
              ((t = r),
                m((e) => (e + i * c) % z.twoPi),
                (e = requestAnimationFrame(n)));
            };
          return (
            (e = requestAnimationFrame(n)),
            () => {
              cancelAnimationFrame(e);
            }
          );
        }, [f, c]);
        let g = p,
          _ = L.cx + Math.cos(g) * d,
          v = L.cy - Math.sin(g) * d,
          y = (e) => R.midY - Math.sin(g + e * z.twoPi * l) * u,
          b = Array.from({ length: R.points + 1 }, (e, t) => {
            let n = t / R.points,
              r = R.startX + n * R.width,
              i = y(n);
            return `${t === 0 ? `M` : `L`} ${r.toFixed(2)} ${i.toFixed(2)}`;
          }).join(` `),
          x = y(0),
          S = R.width / l,
          C = n.formatMessage(
            {
              id: `learningBlock.periodFrequencyRelation.periodAndFrequencyRelationVisualizationPeriodIs`,
              defaultMessage: `Period and frequency relation visualization. Period is {periodCount, plural, one {{period} second} other {{period} seconds}} and frequency is {frequencyCount, plural, one {{frequency} hertz} other {{frequency} hertz}}. The rotating hand and sine wave stay in phase while frequency equals one divided by period.`,
            },
            {
              periodCount: h(a, { maximumFractionDigits: 3 }),
              frequencyCount: h(s, { maximumFractionDigits: 3 }),
              frequency: W(n, s, 3),
              period: W(n, a, 3),
            },
          );
        return (0, P.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, P.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${I.width} ${I.height}`,
            role: `img`,
            "aria-label": C,
            className: `h-full w-full max-w-[420px]`,
            children: [
              (0, P.jsx)(`circle`, {
                cx: L.cx,
                cy: L.cy,
                r: d,
                fill: V,
                stroke: B,
                strokeWidth: 1.3,
              }),
              (0, P.jsx)(`line`, {
                x1: L.cx,
                y1: L.cy,
                x2: L.cx + d,
                y2: L.cy,
                stroke: H,
                strokeWidth: 1,
                strokeDasharray: `4 3`,
                opacity: 0.45,
              }),
              (0, P.jsx)(`line`, {
                x1: L.cx,
                y1: L.cy,
                x2: _,
                y2: v,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 2.4,
                strokeLinecap: `round`,
              }),
              (0, P.jsx)(`circle`, {
                cx: _,
                cy: v,
                r: 6.2,
                fill: `var(--learning-block-accent)`,
                opacity: 0.9,
              }),
              (0, P.jsx)(`circle`, {
                cx: _,
                cy: v,
                r: 12,
                fill: `var(--learning-block-accent)`,
                fillOpacity: 0.14,
              }),
              (0, P.jsx)(`line`, {
                x1: _,
                y1: v,
                x2: R.startX,
                y2: x,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1.2,
                strokeDasharray: `4 3`,
                opacity: 0.7,
              }),
              (0, P.jsx)(`line`, {
                x1: R.startX,
                y1: R.midY,
                x2: R.startX + R.width,
                y2: R.midY,
                stroke: B,
                strokeWidth: 1,
              }),
              (0, P.jsx)(`path`, {
                d: b,
                fill: `none`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 2.2,
                strokeOpacity: 0.95,
                strokeLinecap: `round`,
              }),
              (0, P.jsx)(`circle`, {
                cx: R.startX,
                cy: x,
                r: 5.8,
                fill: `var(--learning-block-accent)`,
                opacity: 0.9,
              }),
              (0, P.jsx)(`line`, {
                x1: R.startX,
                y1: R.midY,
                x2: R.startX,
                y2: x,
                stroke: H,
                strokeWidth: 1,
                strokeDasharray: `3 2`,
                opacity: 0.7,
              }),
              (0, P.jsx)(`line`, {
                x1: R.startX,
                y1: 162,
                x2: R.startX + S,
                y2: 162,
                stroke: H,
                strokeWidth: 1.2,
                strokeDasharray: `3 2`,
              }),
              (0, P.jsx)(`line`, {
                x1: R.startX,
                y1: 158,
                x2: R.startX,
                y2: 166,
                stroke: H,
                strokeWidth: 1.2,
              }),
              (0, P.jsx)(`line`, {
                x1: R.startX + S,
                y1: 158,
                x2: R.startX + S,
                y2: 166,
                stroke: H,
                strokeWidth: 1.2,
              }),
              (0, P.jsx)(`text`, {
                x: R.startX + S / 2,
                y: 176,
                textAnchor: `middle`,
                fill: H,
                className: `text-[12px]`,
                fontWeight: 500,
                children: `T`,
              }),
              (0, P.jsx)(`text`, {
                x: L.cx,
                y: 176,
                textAnchor: `middle`,
                fill: H,
                className: `text-[11px]`,
                children: `f = ${W(n, s, 3)} Hz`,
              }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  X as PeriodFrequencyRelationCaption,
  Z as PeriodFrequencyRelationControls,
  Q as PeriodFrequencyRelationVisualization,
};
//# sourceMappingURL=visualization-54ed4090851d.js.map
