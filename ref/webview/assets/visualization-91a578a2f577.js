import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./visualization-animations-af8398eaaec2.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as h,
  n as g,
  o as _,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as v, t as y } from "./type-33f0d487d38b.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (c(),
      n(),
      g(),
      p(),
      l(),
      a(),
      y(),
      (b = i()),
      (x = { min: 1, max: 10, step: 0.5, defaultValue: 6 }),
      (S = { min: 0.1, max: 2, step: 0.1, defaultValue: 0.6 }),
      (C = v.parameters.initial),
      (w = v.parameters.decay),
      (T = { baseMin: x.min, baseMax: x.max, step: x.step }),
      (E = { baseMin: S.min, baseMax: S.max, step: S.step }),
      (D = 240),
      (O = 22),
      (k = 6),
      (A = x.max),
      (j = 3.2),
      (M = 60),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e, t, n) => (n === t ? 0 : N((e - t) / (n - t), 0, 1))),
      (F = (e) => e.toFixed(2).replace(/0+$/, ``).replace(/\.$/, ``)),
      (I = (e, t) => {
        let n = M,
          r = ``;
        for (let i = 0; i <= n; i += 1) {
          let a = (k * i) / n,
            o = e * Math.exp(-t * a),
            s = O + (a / k) * 196,
            c = O + (1 - N(o / A, 0, 1)) * 196;
          r += `${i === 0 ? `M` : `L`}${s.toFixed(2)} ${c.toFixed(2)} `;
        }
        return r.trim();
      }),
      (L = (e, t) => {
        let n = [],
          r = [],
          i = [];
        for (let a = 0; a <= M; a += 1) {
          let o = (k * a) / M,
            s = e * Math.exp(-t * o),
            c = O + (o / k) * 196,
            l = O + (1 - N(s / A, 0, 1)) * 196;
          (n.push(c.toFixed(2)),
            r.push(l.toFixed(2)),
            i.push((a / M).toFixed(4)));
        }
        return {
          xValues: n.join(`;`),
          yValues: r.join(`;`),
          keyTimes: i.join(`;`),
        };
      }),
      (R = ({ values: e }) => {
        let t = r(),
          { safeValue: n } = _({ allowed: C, control: T, value: e.initial }),
          { safeValue: i } = _({ allowed: w, control: E, value: e.decay }),
          a = t.formatMessage(
            {
              id: `XajALu`,
              defaultMessage: `A = {initial} sets the starting height; k = {decay} sets the decay speed, and larger k falls faster`,
            },
            { initial: t.formatNumber(n), decay: t.formatNumber(i) },
          );
        return (0, b.jsxs)(f, {
          reserveLines: 2,
          children: [
            (0, b.jsx)(u, {
              content: `y=Ae^{-kt}=${F(n)}e^{-${F(i)}t}`,
              format: `katex`,
            }),
            (0, b.jsx)(u, { content: a }),
          ],
        });
      }),
      (z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          { inputSelectorProps: o } = h({
            allowed: C,
            control: T,
            onChange: (t) =>
              i(
                { ...e, initial: t },
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.initial,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = h({
            allowed: w,
            control: E,
            onChange: (t) =>
              i(
                { ...e, decay: t },
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.decay,
            valuesVersion: n,
          }),
          l = a.formatMessage({ id: `6Zjpww`, defaultMessage: `A · start` }),
          u = a.formatMessage({ id: `iR7I99`, defaultMessage: `k · decay` });
        return (0, b.jsx)(d, {
          screenReaderContent: (0, b.jsx)(b.Fragment, {
            children: (0, b.jsx)(t, {
              id: `learningBlock.exponentialDecay.slidersUpdateTheExponentialDecayCurveAnd`,
              defaultMessage: `Sliders update the exponential decay curve and half-life.`,
            }),
          }),
          children: (0, b.jsx)(m, {
            inputs: [
              { variable: l, ...o },
              { variable: u, ...c },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = r(),
          { bounds: n, safeValue: i } = _({
            allowed: C,
            control: T,
            value: e.initial,
          }),
          { bounds: a, safeValue: s } = _({
            allowed: w,
            control: E,
            value: e.decay,
          }),
          c = x.min + P(i, n.min, n.max) * (x.max - x.min),
          l = S.min + P(s, a.min, a.max) * (S.max - S.min),
          u = I(c, l),
          d = L(c, l),
          f = t.formatMessage({ id: `nY82VH`, defaultMessage: `y` }),
          p = t.formatMessage({ id: `pHoNP/`, defaultMessage: `t` }),
          m = t.formatMessage(
            {
              id: `vXuDSM`,
              defaultMessage: `Exponential decay curve with starting height {initial} and decay speed {decay}`,
            },
            { initial: t.formatNumber(i), decay: t.formatNumber(s) },
          );
        return (0, b.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, b.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${D} ${D}`,
            role: `img`,
            "aria-label": m,
            className: `max-h-[280px] max-w-[280px]`,
            children: [
              (0, b.jsx)(`line`, {
                x1: O,
                y1: O,
                x2: O,
                y2: 218,
                stroke: `var(--text-primary)`,
                strokeWidth: 1,
                opacity: 0.2,
              }),
              (0, b.jsx)(`line`, {
                x1: O,
                y1: 218,
                x2: 218,
                y2: 218,
                stroke: `var(--text-primary)`,
                strokeWidth: 1,
                opacity: 0.2,
              }),
              (0, b.jsx)(`text`, {
                x: 26,
                y: 34,
                textAnchor: `start`,
                fill: `var(--text-primary)`,
                opacity: 0.7,
                className: `text-[10px]`,
                children: f,
              }),
              (0, b.jsx)(`text`, {
                x: 214,
                y: 232,
                textAnchor: `end`,
                fill: `var(--text-primary)`,
                opacity: 0.7,
                className: `text-[10px]`,
                children: p,
              }),
              (0, b.jsx)(`path`, {
                d: u,
                fill: `none`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 2.75,
              }),
              (0, b.jsxs)(`line`, {
                x1: O,
                y1: O,
                x2: O,
                y2: O,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1,
                strokeDasharray: `3 3`,
                opacity: 0.35,
                children: [
                  (0, b.jsx)(o, {
                    attributeName: `x2`,
                    values: d.xValues,
                    keyTimes: d.keyTimes,
                    dur: `${j}s`,
                    repeatCount: `indefinite`,
                  }),
                  (0, b.jsx)(o, {
                    attributeName: `y1`,
                    values: d.yValues,
                    keyTimes: d.keyTimes,
                    dur: `${j}s`,
                    repeatCount: `indefinite`,
                  }),
                  (0, b.jsx)(o, {
                    attributeName: `y2`,
                    values: d.yValues,
                    keyTimes: d.keyTimes,
                    dur: `${j}s`,
                    repeatCount: `indefinite`,
                  }),
                ],
              }),
              (0, b.jsx)(`circle`, {
                cx: O,
                cy: O,
                r: 3.5,
                fill: `var(--learning-block-accent)`,
                children: (0, b.jsx)(o, {
                  attributeName: `cy`,
                  values: d.yValues,
                  keyTimes: d.keyTimes,
                  dur: `${j}s`,
                  repeatCount: `indefinite`,
                }),
              }),
              (0, b.jsxs)(`g`, {
                children: [
                  (0, b.jsxs)(`circle`, {
                    cx: O,
                    cy: O,
                    r: 9,
                    fill: `var(--learning-block-accent)`,
                    opacity: 0.2,
                    children: [
                      (0, b.jsx)(o, {
                        attributeName: `r`,
                        values: `6;10;6`,
                        dur: `1.2s`,
                        repeatCount: `indefinite`,
                      }),
                      (0, b.jsx)(o, {
                        attributeName: `opacity`,
                        values: `0.28;0.06;0.28`,
                        dur: `1.2s`,
                        repeatCount: `indefinite`,
                      }),
                      (0, b.jsx)(o, {
                        attributeName: `cx`,
                        values: d.xValues,
                        keyTimes: d.keyTimes,
                        dur: `${j}s`,
                        repeatCount: `indefinite`,
                      }),
                      (0, b.jsx)(o, {
                        attributeName: `cy`,
                        values: d.yValues,
                        keyTimes: d.keyTimes,
                        dur: `${j}s`,
                        repeatCount: `indefinite`,
                      }),
                    ],
                  }),
                  (0, b.jsxs)(`circle`, {
                    cx: O,
                    cy: O,
                    r: 4.5,
                    fill: `var(--learning-block-accent)`,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 1.5,
                    children: [
                      (0, b.jsx)(o, {
                        attributeName: `r`,
                        values: `4;5.5;4`,
                        dur: `1.2s`,
                        repeatCount: `indefinite`,
                      }),
                      (0, b.jsx)(o, {
                        attributeName: `cx`,
                        values: d.xValues,
                        keyTimes: d.keyTimes,
                        dur: `${j}s`,
                        repeatCount: `indefinite`,
                      }),
                      (0, b.jsx)(o, {
                        attributeName: `cy`,
                        values: d.yValues,
                        keyTimes: d.keyTimes,
                        dur: `${j}s`,
                        repeatCount: `indefinite`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
V();
export {
  R as ExponentialDecayCaption,
  z as ExponentialDecayControls,
  B as ExponentialDecayVisualization,
};
//# sourceMappingURL=visualization-91a578a2f577.js.map
