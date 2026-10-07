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
  i as g,
  r as _,
  s as v,
} from "./learning-block-stroke-9948196f3e51.js";
import { a as y, n as b } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
import {
  a as C,
  c as w,
  d as T,
  f as E,
  i as D,
  l as O,
  n as k,
  o as A,
  r as j,
  t as ee,
  u as M,
} from "./template-2bcf48217b21.js";
var N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, te, ne;
function re() {
  return (re = e(() => {
    (o(),
      n(),
      m(),
      b(),
      s(),
      x(),
      d(),
      g(),
      T(),
      (N = i()),
      (P = (e) => e.replace(/(\.\d*?[1-9])0+$/, `$1`).replace(/\.0+$/, ``)),
      (F = (e) => {
        let t = Math.abs(e);
        if (t !== 0 && (t < 0.01 || t >= 1e4)) {
          let [t, n] = e.toExponential(2).split(`e`),
            r = Number(n);
          return `${P(t)}e${r >= 0 ? `+` : ``}${r}`;
        }
        return P(e.toFixed(2));
      }),
      (I = (e, t) => {
        let n = Math.abs(t);
        if (n !== 0 && (n < 0.01 || n >= 1e4)) {
          let [n, r] = t.toExponential(2).split(`e`),
            i = Number(r);
          return (
            p(e, Number(n), { maximumFractionDigits: 2, useGrouping: !1 }) +
            `e` +
            (i >= 0 ? `+` : ``) +
            i
          );
        }
        return p(e, t, { maximumFractionDigits: 2, useGrouping: !1 });
      }),
      (L = (e, t) => {
        let n = I(e, t),
          r = n.match(/^(.+)e([+-]?\d+)$/);
        if (r == null) return S(n);
        let [, i, a] = r;
        return S(i) + ` \\times 10^{` + Number(a) + `}`;
      }),
      (R = (e) => {
        let t = Number(F(e)),
          n = Math.max(1, Math.abs(e)) * 2 ** -52 * 8;
        return Math.abs(t - e) <= n ? `=` : `\\approx`;
      }),
      (z = ({ height: e, length: t, width: n }) =>
        [t, n, e].some((e) => !Number.isInteger(e) || e < 1 || e > 10)
          ? null
          : { height: e, length: t, width: n }),
      (B = (...e) => e.map(([e, t]) => `${e},${t}`).join(` `)),
      (V = ({ from: e, to: t }) => {
        let n = v({ capLength: 8, from: e, to: t, variant: `cappedNeutral` });
        return (0, N.jsxs)(`g`, {
          opacity: 0.76,
          children: [
            (0, N.jsx)(_, {
              from: e,
              to: t,
              variant: `guideDashed`,
              opacity: 1,
              strokeWidth: 1.05,
            }),
            n?.caps
              ? (0, N.jsxs)(N.Fragment, {
                  children: [
                    (0, N.jsx)(_, {
                      from: n.caps.fromStart,
                      to: n.caps.fromEnd,
                      variant: `solidNeutral`,
                      strokeWidth: 1.05,
                    }),
                    (0, N.jsx)(_, {
                      from: n.caps.toStart,
                      to: n.caps.toEnd,
                      variant: `solidNeutral`,
                      strokeWidth: 1.05,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (H = 12),
      (U = 88),
      (W = 0.7),
      (G = (e) => {
        let t = (e) => {
            let t = e.length * H * W;
            return { textLength: t > U ? U : void 0, width: Math.min(U, t) };
          },
          n = t(e[0] ?? ``),
          r = t(e[1] ?? ``),
          i = t(e[2] ?? ``);
        return {
          heightTextLength: i.textLength,
          heightWidth: i.width,
          lengthTextLength: n.textLength,
          lengthWidth: n.width,
          widthTextLength: r.textLength,
          widthWidth: r.width,
        };
      }),
      (K = ({ height: e, length: t, width: n }) => {
        let r = Math.max(A.max, M.max, j.max),
          i = Math.max(r, t, n, e),
          a = (e) => e / i,
          o = a(n);
        return {
          frontWidth: 150 * a(t),
          frontHeight: 150 * a(e),
          depthX: 48 * o,
          depthY: -36 * o,
        };
      }),
      (q = 288),
      (J = 240),
      (Y = 12),
      (X = ({
        depthX: e,
        depthY: t,
        frontHeight: n,
        frontWidth: r,
        presentationMode: i,
      }) => {
        let a = q / 2,
          o = J / 2 - (i === `thumbnail` ? 0 : Y);
        return { left: a - (r + e) / 2, top: o - (n + t) / 2 };
      }),
      (Z = {
        "--prism-front": `color-mix(in srgb, var(--bg-primary, #ffffff) 89%, var(--text-primary, #0d0d0d))`,
        "--prism-side": `color-mix(in srgb, var(--bg-primary, #ffffff) 81%, var(--text-primary, #0d0d0d))`,
        "--prism-top": `color-mix(in srgb, var(--bg-primary, #ffffff) 96%, var(--text-primary, #0d0d0d))`,
        "--prism-stroke": `color-mix(in srgb, var(--bg-primary, #ffffff) 48%, var(--text-primary, #0d0d0d))`,
        "--prism-grid": `color-mix(in srgb, var(--bg-primary, #ffffff) 64%, var(--text-primary, #0d0d0d))`,
      }),
      (Q = ({
        ariaLabel: e,
        heightLabel: t,
        heightValue: n,
        lengthLabel: r,
        lengthValue: i,
        presentationMode: a,
        widthLabel: o,
        widthValue: s,
      }) => {
        "use forget";
        let c = a === `thumbnail`,
          l = K({ height: n, length: i, width: s }),
          { frontWidth: u, frontHeight: d, depthX: f, depthY: p } = l,
          { left: m, top: h } = X({ ...l, presentationMode: a }),
          g = G([r, o, t]),
          v = f / 2 - 8,
          y = p / 2 - 24,
          b = m + u,
          x = h + d,
          S = m + f,
          C = b + f,
          w = h + p,
          T = x + p,
          E = [
            { from: { x: m, y: h }, to: { x: b, y: h } },
            { from: { x: b, y: h }, to: { x: b, y: x } },
            { from: { x: b, y: x }, to: { x: m, y: x } },
            { from: { x: m, y: x }, to: { x: m, y: h } },
            { from: { x: m, y: h }, to: { x: S, y: w } },
            { from: { x: S, y: w }, to: { x: C, y: w } },
            { from: { x: C, y: w }, to: { x: b, y: h } },
            { from: { x: C, y: w }, to: { x: C, y: T } },
            { from: { x: C, y: T }, to: { x: b, y: x } },
          ],
          D = z({ height: n, length: i, width: s }),
          O = D?.length ?? 1,
          k = D?.width ?? 1,
          A = D?.height ?? 1;
        return (0, N.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${c ? `p-2` : `p-6`}`,
          children: (0, N.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${q} ${J}`,
            role: `img`,
            "aria-label": e,
            className: c
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[260px] max-w-[320px]`,
            style: Z,
            children: [
              (0, N.jsx)(`polygon`, {
                points: B([m, h], [S, w], [C, w], [b, h]),
                fill: `var(--prism-top)`,
              }),
              (0, N.jsx)(`polygon`, {
                points: B([b, h], [C, w], [C, T], [b, x]),
                fill: `var(--prism-side)`,
              }),
              (0, N.jsx)(`rect`, {
                x: m,
                y: h,
                width: u,
                height: d,
                fill: `var(--prism-front)`,
              }),
              E.map((e, t) =>
                (0, N.jsx)(
                  _,
                  {
                    from: e.from,
                    to: e.to,
                    variant: `solidNeutral`,
                    color: `var(--prism-stroke)`,
                    strokeWidth: 1.2,
                  },
                  `prism-edge-${t}`,
                ),
              ),
              Array.from({ length: O - 1 }, (e, t) => {
                let n = (t + 1) / O,
                  r = m + u * n;
                return (0, N.jsxs)(
                  `g`,
                  {
                    "data-unit-subdivision": `length`,
                    children: [
                      (0, N.jsx)(_, {
                        from: { x: r, y: h },
                        to: { x: r, y: x },
                        variant: `solidNeutral`,
                        color: `var(--prism-grid)`,
                        strokeWidth: 0.8,
                      }),
                      (0, N.jsx)(_, {
                        from: { x: r, y: h },
                        to: { x: r + f, y: w },
                        variant: `solidNeutral`,
                        color: `var(--prism-grid)`,
                        strokeWidth: 0.8,
                      }),
                    ],
                  },
                  `length-${t}`,
                );
              }),
              Array.from({ length: A - 1 }, (e, t) => {
                let n = (t + 1) / A,
                  r = h + d * n;
                return (0, N.jsxs)(
                  `g`,
                  {
                    "data-unit-subdivision": `height`,
                    children: [
                      (0, N.jsx)(_, {
                        from: { x: m, y: r },
                        to: { x: b, y: r },
                        variant: `solidNeutral`,
                        color: `var(--prism-grid)`,
                        strokeWidth: 0.8,
                      }),
                      (0, N.jsx)(_, {
                        from: { x: b, y: r },
                        to: { x: C, y: r + p },
                        variant: `solidNeutral`,
                        color: `var(--prism-grid)`,
                        strokeWidth: 0.8,
                      }),
                    ],
                  },
                  `height-${t}`,
                );
              }),
              Array.from({ length: k - 1 }, (e, t) => {
                let n = (t + 1) / k,
                  r = f * n,
                  i = p * n;
                return (0, N.jsxs)(
                  `g`,
                  {
                    "data-unit-subdivision": `width`,
                    children: [
                      (0, N.jsx)(_, {
                        from: { x: m + r, y: h + i },
                        to: { x: b + r, y: h + i },
                        variant: `solidNeutral`,
                        color: `var(--prism-grid)`,
                        strokeWidth: 0.8,
                      }),
                      (0, N.jsx)(_, {
                        from: { x: b + r, y: h + i },
                        to: { x: b + r, y: x + i },
                        variant: `solidNeutral`,
                        color: `var(--prism-grid)`,
                        strokeWidth: 0.8,
                      }),
                    ],
                  },
                  `width-${t}`,
                );
              }),
              c
                ? null
                : (0, N.jsxs)(N.Fragment, {
                    children: [
                      (0, N.jsx)(V, {
                        from: { x: m, y: x + 16 },
                        to: { x: b, y: x + 16 },
                      }),
                      (0, N.jsx)(V, {
                        from: { x: m - 16, y: h },
                        to: { x: m - 16, y: x },
                      }),
                      (0, N.jsx)(V, {
                        from: { x: m - 8, y: h - 8 },
                        to: { x: S - 8, y: w - 8 },
                      }),
                      (0, N.jsxs)(`g`, {
                        fill: `var(--text-primary)`,
                        children: [
                          (0, N.jsx)(`text`, {
                            className: `text-xs`,
                            x: (m + b) / 2,
                            y: x + 32,
                            textAnchor: `middle`,
                            dominantBaseline: `middle`,
                            textLength: g.lengthTextLength,
                            lengthAdjust:
                              g.lengthTextLength == null
                                ? void 0
                                : `spacingAndGlyphs`,
                            children: r,
                          }),
                          (0, N.jsx)(`text`, {
                            className: `text-xs`,
                            x: m - 32,
                            y: (h + x) / 2,
                            textAnchor: `middle`,
                            dominantBaseline: `middle`,
                            transform: `rotate(-90 ${m - 32} ${(h + x) / 2})`,
                            textLength: g.heightTextLength,
                            lengthAdjust:
                              g.heightTextLength == null
                                ? void 0
                                : `spacingAndGlyphs`,
                            children: t,
                          }),
                          (0, N.jsx)(`text`, {
                            className: `text-xs`,
                            x: m + v,
                            y: h + y,
                            textAnchor: `middle`,
                            dominantBaseline: `middle`,
                            textLength: g.widthTextLength,
                            lengthAdjust:
                              g.widthTextLength == null
                                ? void 0
                                : `spacingAndGlyphs`,
                            children: o,
                          }),
                        ],
                      }),
                    ],
                  }),
            ],
          }),
        });
      }),
      ($ = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = E(e),
          { inputSelectorProps: c } = y({
            allowed: D,
            bounds: s.lengthBounds,
            control: C,
            onChange: (e, t, n) => {
              i(
                { ...s, length: e, lengthBounds: n },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: s.length,
            valuesVersion: n,
          }),
          { inputSelectorProps: u } = y({
            allowed: w,
            bounds: s.widthBounds,
            control: O,
            onChange: (e, t, n) => {
              i(
                { ...s, width: e, widthBounds: n },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: s.width,
            valuesVersion: n,
          }),
          { inputSelectorProps: d } = y({
            allowed: ee,
            bounds: s.heightBounds,
            control: k,
            onChange: (e, t, n) => {
              i(
                { ...s, height: e, heightBounds: n },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: s.height,
            valuesVersion: n,
          });
        return (0, N.jsx)(l, {
          screenReaderContent: (0, N.jsx)(t, {
            id: `learningBlock.rectangularPrismVolume.dimensionSlidersUpdateVolume`,
            defaultMessage: `Length, width, and height sliders reshape the rectangular prism and update its volume.`,
          }),
          children: (0, N.jsx)(h, {
            inputs: [
              { variable: A.label, ...c, ...f(o) },
              { variable: M.label, ...u, ...f(o) },
              { variable: j.label, ...d, ...f(o) },
            ],
          }),
        });
      }),
      (te = ({ values: e }) => {
        "use forget";
        let t = r(),
          { length: n, width: i, height: a } = E(e),
          o = n * i * a,
          s = R(o),
          l = `V = ${L(t, n)} \\times ${L(t, i)} \\times ${L(t, a)} ${s} ${L(t, o)}`;
        return (0, N.jsx)(u, {
          children: (0, N.jsx)(c, { content: l, format: `katex` }),
        });
      }),
      (ne = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { length: i, width: a, height: o } = E(e),
          s = i * a * o,
          c = I(n, i),
          l = I(n, a),
          u = I(n, o),
          d = I(n, s),
          f = n.formatMessage(
            {
              id: `learningBlock.rectangularPrismVolume.lengthLabel`,
              defaultMessage: `l = {length}`,
            },
            { length: c },
          ),
          p = n.formatMessage(
            {
              id: `learningBlock.rectangularPrismVolume.widthLabel`,
              defaultMessage: `w = {width}`,
            },
            { width: l },
          ),
          m = n.formatMessage(
            {
              id: `learningBlock.rectangularPrismVolume.heightLabel`,
              defaultMessage: `h = {height}`,
            },
            { height: u },
          ),
          h = n.formatMessage(
            {
              id: `learningBlock.rectangularPrismVolume.volumeForDimensions`,
              defaultMessage: `Rectangular prism volume V equals {volume} for length {length}, width {width}, and height {height}.`,
            },
            { volume: d, length: c, width: l, height: u },
          );
        return (0, N.jsx)(Q, {
          ariaLabel: h,
          lengthValue: i,
          lengthLabel: f,
          widthValue: a,
          widthLabel: p,
          heightValue: o,
          heightLabel: m,
          presentationMode: t,
        });
      }));
  }))();
}
re();
export {
  te as RectangularPrismVolumeCaption,
  $ as RectangularPrismVolumeControls,
  ne as RectangularPrismVolumeVisualization,
};
//# sourceMappingURL=visualization-ec56b8b0af0e.js.map
