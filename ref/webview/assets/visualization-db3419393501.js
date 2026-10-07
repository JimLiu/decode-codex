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
var p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U;
function W() {
  return (W = e(() => {
    (o(),
      n(),
      d(),
      s(),
      (p = i()),
      (m = { min: 2, max: 16, step: 0.5, defaultValue: 8 }),
      (h = { min: 1, max: 12, step: 0.5, defaultValue: 4 }),
      (g = 0.5),
      (_ = 360),
      (v = 24),
      (y = 164),
      (b = 204),
      (x = 250),
      (S = 18),
      (C = 214),
      (w = 324),
      (T = 36),
      (E = 22),
      (D = 16),
      (O = 24),
      (k = [
        { value: `start` },
        { value: `subtractTop` },
        { value: `subtractLeft` },
        { value: `addBack` },
        { value: `overview` },
      ]),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e, t = 2) => e.toFixed(t).replace(/\.?0+$/, ``)),
      (M = (e) => `${(e * 100).toFixed(1)}%`),
      (N = (e, t, n = E, r = D) => e >= n && t >= r),
      (P = (e, t) => {
        let n = e?.trim();
        return n && /^[a-z]$/i.test(n) ? n : t;
      }),
      (F = (e) => (k.some((t) => t.value === e) ? e : `overview`)),
      (I = (e, t) => (t === `plus` ? h.max : Math.min(h.max, e - g))),
      (L = (e) => {
        let t = e.mode ?? `plus`,
          n = A(e.a ?? m.defaultValue, m.min, m.max),
          r = I(n, t);
        return {
          a: n,
          b: A(e.b ?? h.defaultValue, h.min, r),
          mode: t,
          aSymbol: P(e.aSymbol, `a`),
          bSymbol: P(e.bSymbol, `b`),
          minusStep: F(e.minusStep),
        };
      }),
      (R = ({ a: e, b: t, mode: n }) => {
        let r = e * e,
          i = e * t,
          a = t * t,
          o = n === `plus` ? e + t : e - t,
          s = n === `plus` ? r + 2 * i + a : r - 2 * i + a,
          c =
            n === `plus`
              ? `${j(r)} + ${j(i)} + ${j(i)} + ${j(a)}`
              : `${j(r)} - ${j(i)} - ${j(i)} + ${j(a)}`;
        return `${j(o)}^2 = ${c} = ${j(s)}`;
      }),
      (z = ({ aSymbol: e, bSymbol: t, step: n, intl: r }) => {
        switch (n) {
          case `start`:
            return r.formatMessage(
              {
                id: `learningBlock.binomialSquare.startStepCaption`,
                defaultMessage: `Start with {aSymbol}²`,
              },
              { aSymbol: e },
            );
          case `subtractTop`:
            return r.formatMessage(
              {
                id: `learningBlock.binomialSquare.subtractTopStepCaption`,
                defaultMessage: `Subtract one {aSymbol}{bSymbol} strip`,
              },
              { aSymbol: e, bSymbol: t },
            );
          case `subtractLeft`:
            return r.formatMessage(
              {
                id: `learningBlock.binomialSquare.subtractLeftStepCaption`,
                defaultMessage: `Subtract another {aSymbol}{bSymbol}; the corner is counted twice`,
              },
              { aSymbol: e, bSymbol: t },
            );
          case `addBack`:
            return r.formatMessage(
              {
                id: `learningBlock.binomialSquare.addBackStepCaption`,
                defaultMessage: `Add back one {bSymbol}² to correct the double count`,
              },
              { bSymbol: t },
            );
          case `overview`:
            return r.formatMessage(
              {
                id: `learningBlock.binomialSquare.overviewStepCaption`,
                defaultMessage: `Final blue square: ({aSymbol}-{bSymbol})²`,
              },
              { aSymbol: e, bSymbol: t },
            );
        }
      }),
      (B = ({ aSymbol: e, bSymbol: t, step: n, intl: r }) => {
        switch (n) {
          case `start`:
            return `${e}²`;
          case `subtractTop`:
            return r.formatMessage(
              {
                id: `learningBlock.binomialSquare.topStepButton`,
                defaultMessage: `Top −{aSymbol}{bSymbol}`,
              },
              { aSymbol: e, bSymbol: t },
            );
          case `subtractLeft`:
            return r.formatMessage(
              {
                id: `learningBlock.binomialSquare.leftStepButton`,
                defaultMessage: `Left −{aSymbol}{bSymbol}`,
              },
              { aSymbol: e, bSymbol: t },
            );
          case `addBack`:
            return `+${t}²`;
          case `overview`:
            return r.formatMessage({
              id: `learningBlock.binomialSquare.finalStepButton`,
              defaultMessage: `Final`,
            });
        }
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = L(e),
          s = I(o.a, o.mode);
        return (0, p.jsxs)(l, {
          screenReaderContent: (0, p.jsx)(p.Fragment, {
            children:
              o.mode === `plus`
                ? (0, p.jsx)(t, {
                    id: `learningBlock.binomialSquare.theAsymbolAndBsymbolSlidersUpdateA`,
                    defaultMessage: `The {aSymbol} and {bSymbol} sliders update a geometric area model for a binomial square and show how each rectangle contributes to the expanded expression.`,
                    values: { aSymbol: o.aSymbol, bSymbol: o.bSymbol },
                  })
                : (0, p.jsx)(t, {
                    id: `learningBlock.binomialSquare.theAsymbolAndBsymbolSlidersUpdateA2`,
                    defaultMessage: `The {aSymbol} and {bSymbol} sliders update a signed area model for a binomial square and show how two {aSymbol}{bSymbol} strips are subtracted before the overlapping {bSymbol} squared region is added back.`,
                    values: { aSymbol: o.aSymbol, bSymbol: o.bSymbol },
                  }),
          }),
          children: [
            (0, p.jsx)(f, {
              inputs: [
                {
                  variable: o.aSymbol,
                  min: m.min,
                  max: m.max,
                  step: m.step,
                  value: o.a,
                  onChange: (t) => {
                    let r = A(t, m.min, m.max),
                      i = I(r, o.mode),
                      s = A(o.b, h.min, i);
                    n(
                      { ...e, a: r, b: s },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
                {
                  variable: o.bSymbol,
                  min: h.min,
                  max: s,
                  step: h.step,
                  value: o.b,
                  onChange: (t) => {
                    n(
                      { ...e, b: A(t, h.min, s) },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
              ],
            }),
            o.mode === `minus` &&
              (0, p.jsx)(`div`, {
                className: `mt-3`,
                children: (0, p.jsx)(f, {
                  inputs: [
                    {
                      variable: i.formatMessage({
                        id: `learningBlock.binomialSquare.stepControlLabel`,
                        defaultMessage: `Step`,
                      }),
                      variableFormat: `text`,
                      min: 0,
                      max: k.length - 1,
                      step: 1,
                      value: k.findIndex((e) => e.value === o.minusStep),
                      options: k.map((e, t) => ({
                        value: t,
                        label: B({
                          aSymbol: o.aSymbol,
                          bSymbol: o.bSymbol,
                          step: e.value,
                          intl: i,
                        }),
                      })),
                      onChange: (e) => {
                        let t = k[Math.round(e)]?.value ?? o.minusStep;
                        n(
                          (e) => ({ ...e, minusStep: t }),
                          a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        );
                      },
                    },
                  ],
                }),
              }),
          ],
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let t = L(e);
        return (0, p.jsx)(u, {
          children: (0, p.jsx)(c, {
            content: R({ a: t.a, b: t.b, mode: t.mode }),
            format: `katex`,
          }),
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = L(e),
          a = t === `thumbnail`,
          o = i.a * i.a,
          s = i.a * i.b,
          c = i.b * i.b,
          l = y,
          u =
            i.mode === `plus`
              ? n.formatMessage(
                  {
                    id: `learningBlock.binomialSquare.areaModelForOpenParenthesisAsymbolPlus`,
                    defaultMessage: `Area model for open parenthesis {aSymbol} plus {bSymbol} close parenthesis squared. Total area is {total}. Region {aSymbol} squared is {a2} ({a2Percent}). Each {aSymbol}{bSymbol} rectangle is {ab} ({abPercent}), and together they form the 2{aSymbol}{bSymbol} term. Region {bSymbol} squared is {b2} ({b2Percent}).`,
                  },
                  {
                    aSymbol: i.aSymbol,
                    bSymbol: i.bSymbol,
                    total: j((i.a + i.b) ** 2),
                    a2: j(o),
                    a2Percent: M(o / (i.a + i.b) ** 2),
                    ab: j(s),
                    abPercent: M(s / (i.a + i.b) ** 2),
                    b2: j(c),
                    b2Percent: M(c / (i.a + i.b) ** 2),
                  },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.binomialSquare.signedAreaModelForOpenParenthesisAsymbol`,
                    defaultMessage: `Signed area model for open parenthesis {aSymbol} minus {bSymbol} close parenthesis squared. Starting from {aSymbol} squared area {a2}, subtract the top and left {aSymbol}{bSymbol} strips each with area {ab}, then add back one overlapping {bSymbol} squared area {b2} to correct the double count. The remaining blue square has area {remaining}.`,
                  },
                  {
                    aSymbol: i.aSymbol,
                    bSymbol: i.bSymbol,
                    a2: j(o),
                    ab: j(s),
                    b2: j(c),
                    remaining: j((i.a - i.b) ** 2),
                  },
                );
        if (i.mode === `plus`) {
          let e = i.a + i.b,
            t = (i.a / e) * l,
            n = l - t,
            r = N(t, t, 34, 24),
            o = N(n, t),
            s = N(t, n),
            c = N(n, n, 34, 24),
            d = t >= O,
            f = n >= O;
          return a
            ? (0, p.jsx)(`div`, {
                className: `flex h-full w-full items-center justify-center p-4`,
                children: (0, p.jsxs)(`svg`, {
                  width: `100%`,
                  height: `100%`,
                  viewBox: `0 0 ${l} ${l}`,
                  role: `img`,
                  "aria-label": u,
                  className: `aspect-square h-full max-h-[220px] w-auto`,
                  children: [
                    (0, p.jsx)(`rect`, {
                      x: 0,
                      y: 0,
                      width: l,
                      height: l,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 8%, transparent)`,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 1,
                    }),
                    (0, p.jsx)(`rect`, {
                      x: 0,
                      y: 0,
                      width: t,
                      height: t,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 32%, transparent)`,
                    }),
                    (0, p.jsx)(`rect`, {
                      x: t,
                      y: 0,
                      width: n,
                      height: t,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 48%, transparent)`,
                    }),
                    (0, p.jsx)(`rect`, {
                      x: 0,
                      y: t,
                      width: t,
                      height: n,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 48%, transparent)`,
                    }),
                    (0, p.jsx)(`rect`, {
                      x: t,
                      y: t,
                      width: n,
                      height: n,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 70%, transparent)`,
                    }),
                    (0, p.jsx)(`line`, {
                      x1: t,
                      y1: 0,
                      x2: t,
                      y2: l,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 1,
                    }),
                    (0, p.jsx)(`line`, {
                      x1: 0,
                      y1: t,
                      x2: l,
                      y2: t,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 1,
                    }),
                  ],
                }),
              })
            : (0, p.jsx)(`div`, {
                className: `flex h-full w-full items-center justify-center p-4`,
                children: (0, p.jsxs)(`svg`, {
                  width: `100%`,
                  height: `100%`,
                  viewBox: `0 0 360 220`,
                  role: `img`,
                  "aria-label": u,
                  className: `h-full w-full max-w-[420px]`,
                  children: [
                    (0, p.jsx)(`rect`, {
                      x: 98,
                      y: v,
                      width: l,
                      height: l,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 8%, transparent)`,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 1,
                    }),
                    (0, p.jsx)(`rect`, {
                      x: 98,
                      y: v,
                      width: t,
                      height: t,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 32%, transparent)`,
                    }),
                    (0, p.jsx)(`rect`, {
                      x: 98 + t,
                      y: v,
                      width: n,
                      height: t,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 48%, transparent)`,
                    }),
                    (0, p.jsx)(`rect`, {
                      x: 98,
                      y: v + t,
                      width: t,
                      height: n,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 48%, transparent)`,
                    }),
                    (0, p.jsx)(`rect`, {
                      x: 98 + t,
                      y: v + t,
                      width: n,
                      height: n,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 70%, transparent)`,
                    }),
                    (0, p.jsx)(`line`, {
                      x1: 98 + t,
                      y1: v,
                      x2: 98 + t,
                      y2: 188,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 1,
                    }),
                    (0, p.jsx)(`line`, {
                      x1: 98,
                      y1: v + t,
                      x2: 262,
                      y2: v + t,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 1,
                    }),
                    d &&
                      (0, p.jsxs)(p.Fragment, {
                        children: [
                          (0, p.jsx)(`text`, {
                            x: 98 + t * 0.5,
                            y: 17,
                            textAnchor: `middle`,
                            dominantBaseline: `middle`,
                            className: `fill-[var(--text-primary)] text-xs opacity-70`,
                            children: i.aSymbol,
                          }),
                          (0, p.jsx)(`text`, {
                            x: 90,
                            y: v + t * 0.5,
                            textAnchor: `end`,
                            dominantBaseline: `middle`,
                            className: `fill-[var(--text-primary)] text-xs opacity-70`,
                            children: i.aSymbol,
                          }),
                        ],
                      }),
                    f &&
                      (0, p.jsxs)(p.Fragment, {
                        children: [
                          (0, p.jsx)(`text`, {
                            x: 98 + t + n * 0.5,
                            y: 17,
                            textAnchor: `middle`,
                            dominantBaseline: `middle`,
                            className: `fill-[var(--text-primary)] text-xs opacity-70`,
                            children: i.bSymbol,
                          }),
                          (0, p.jsx)(`text`, {
                            x: 90,
                            y: v + t + n * 0.5,
                            textAnchor: `end`,
                            dominantBaseline: `middle`,
                            className: `fill-[var(--text-primary)] text-xs opacity-70`,
                            children: i.bSymbol,
                          }),
                        ],
                      }),
                    (0, p.jsxs)(`text`, {
                      x: 180,
                      y: b,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      className: `fill-[var(--text-primary)] text-xs opacity-70`,
                      children: [`(`, i.aSymbol, `+`, i.bSymbol, `)`],
                    }),
                    r &&
                      (0, p.jsxs)(`text`, {
                        x: 98 + t * 0.5,
                        y: v + t * 0.5,
                        textAnchor: `middle`,
                        dominantBaseline: `middle`,
                        className: `fill-[var(--text-primary)] text-xs`,
                        children: [i.aSymbol, `²`],
                      }),
                    o &&
                      (0, p.jsxs)(`text`, {
                        x: 98 + t + n * 0.5,
                        y: v + t * 0.5,
                        textAnchor: `middle`,
                        dominantBaseline: `middle`,
                        className: `fill-[var(--text-primary)] text-xs`,
                        children: [i.aSymbol, i.bSymbol],
                      }),
                    s &&
                      (0, p.jsxs)(`text`, {
                        x: 98 + t * 0.5,
                        y: v + t + n * 0.5,
                        textAnchor: `middle`,
                        dominantBaseline: `middle`,
                        className: `fill-[var(--text-primary)] text-xs`,
                        children: [i.aSymbol, i.bSymbol],
                      }),
                    c &&
                      (0, p.jsxs)(`text`, {
                        x: 98 + t + n * 0.5,
                        y: v + t + n * 0.5,
                        textAnchor: `middle`,
                        dominantBaseline: `middle`,
                        className: `fill-[var(--text-primary)] text-xs`,
                        children: [i.bSymbol, `²`],
                      }),
                  ],
                }),
              });
        }
        let d = i.a,
          f = (i.b / d) * l,
          m = l - f,
          h = N(f, f),
          g = N(m, m, 38),
          E = f >= O,
          D = i.minusStep,
          k = D === `overview`,
          A = E && D !== `start`,
          P = D !== `start`,
          F = D === `subtractLeft` || D === `addBack` || k,
          I = D === `addBack` || D === `subtractLeft`,
          R = D === `addBack` || k,
          B = D === `subtractTop`,
          V = D === `subtractLeft`,
          H = D === `addBack`,
          U = D === `start`,
          W = z({ aSymbol: i.aSymbol, bSymbol: i.bSymbol, step: D, intl: n }),
          G = n.formatMessage({
            id: `learningBlock.binomialSquare.twiceLabel`,
            defaultMessage: `twice`,
          });
        return a
          ? (0, p.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-4`,
              children: (0, p.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${l} ${l}`,
                role: `img`,
                "aria-label": u,
                className: `aspect-square h-full max-h-[220px] w-auto`,
                children: [
                  (0, p.jsx)(`rect`, {
                    x: 0,
                    y: 0,
                    width: l,
                    height: l,
                    fill: `color-mix(in srgb, var(--learning-block-accent) 32%, transparent)`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: 1,
                  }),
                  (0, p.jsx)(`rect`, {
                    x: 0,
                    y: 0,
                    width: l,
                    height: f,
                    fill: `var(--red-100)`,
                    fillOpacity: 0.85,
                  }),
                  (0, p.jsx)(`rect`, {
                    x: 0,
                    y: f,
                    width: f,
                    height: m,
                    fill: `var(--red-100)`,
                    fillOpacity: 0.85,
                  }),
                  (0, p.jsx)(`rect`, {
                    x: f,
                    y: f,
                    width: m,
                    height: m,
                    fill: `color-mix(in srgb, var(--learning-block-accent) 65%, transparent)`,
                    fillOpacity: 0.8,
                    stroke: `var(--border-heavy)`,
                    strokeDasharray: `3 2`,
                  }),
                  (0, p.jsx)(`line`, {
                    x1: f,
                    y1: 0,
                    x2: f,
                    y2: l,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: 1,
                  }),
                  (0, p.jsx)(`line`, {
                    x1: 0,
                    y1: f,
                    x2: l,
                    y2: f,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: 1,
                  }),
                ],
              }),
            })
          : (0, p.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-4`,
              children: (0, p.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${_} ${x}`,
                role: `img`,
                "aria-label": u,
                className: `h-full w-full max-w-[420px]`,
                children: [
                  (0, p.jsx)(`rect`, {
                    x: 98,
                    y: v,
                    width: l,
                    height: l,
                    fill: `color-mix(in srgb, var(--learning-block-accent) 32%, transparent)`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: 1,
                  }),
                  P &&
                    (0, p.jsx)(`rect`, {
                      x: 98,
                      y: v,
                      width: l,
                      height: f,
                      fill: `var(--red-100)`,
                      fillOpacity: B ? 0.95 : 0.62,
                      stroke: B ? `var(--red-700)` : void 0,
                      strokeWidth: B ? 2 : void 0,
                    }),
                  F &&
                    (0, p.jsx)(`rect`, {
                      x: 98,
                      y: k ? v + f : v,
                      width: f,
                      height: k ? m : l,
                      fill: `var(--red-100)`,
                      fillOpacity: V ? 0.95 : 0.62,
                      stroke: V ? `var(--red-700)` : void 0,
                      strokeWidth: V ? 2 : void 0,
                    }),
                  D === `subtractLeft` &&
                    (0, p.jsx)(`rect`, {
                      x: 98,
                      y: v,
                      width: f,
                      height: f,
                      fill: `var(--red-400)`,
                      fillOpacity: 0.28,
                    }),
                  I &&
                    D !== `subtractLeft` &&
                    (0, p.jsx)(`rect`, {
                      x: 98,
                      y: v,
                      width: f,
                      height: f,
                      fill: H ? `var(--green-200)` : `var(--green-100)`,
                      stroke: H ? `var(--green-600)` : `var(--border-heavy)`,
                      strokeWidth: H ? 2 : 1,
                    }),
                  R &&
                    (0, p.jsx)(`rect`, {
                      x: 98 + f,
                      y: v + f,
                      width: m,
                      height: m,
                      fill: `color-mix(in srgb, var(--learning-block-accent) 65%, transparent)`,
                      fillOpacity: k ? 0.8 : 0.42,
                      stroke: `var(--border-heavy)`,
                      strokeDasharray: k ? `3 2` : `4 3`,
                    }),
                  (0, p.jsx)(`line`, {
                    x1: 98 + f,
                    y1: v,
                    x2: 98 + f,
                    y2: 188,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: 1,
                  }),
                  (0, p.jsx)(`line`, {
                    x1: 98,
                    y1: v + f,
                    x2: 262,
                    y2: v + f,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: 1,
                  }),
                  A &&
                    (0, p.jsxs)(p.Fragment, {
                      children: [
                        (0, p.jsx)(`text`, {
                          x: 98 + f * 0.5,
                          y: 17,
                          textAnchor: `middle`,
                          dominantBaseline: `middle`,
                          className: `fill-[var(--text-primary)] text-xs opacity-70`,
                          children: i.bSymbol,
                        }),
                        (0, p.jsx)(`text`, {
                          x: 90,
                          y: v + f * 0.5,
                          textAnchor: `end`,
                          dominantBaseline: `middle`,
                          className: `fill-[var(--text-primary)] text-xs opacity-70`,
                          children: i.bSymbol,
                        }),
                      ],
                    }),
                  U &&
                    (0, p.jsxs)(`text`, {
                      x: 180,
                      y: 106,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      className: `fill-[var(--text-primary)] text-xs`,
                      children: [i.aSymbol, `²`],
                    }),
                  B &&
                    N(l, f, 44, 14) &&
                    (0, p.jsxs)(`text`, {
                      x: 180,
                      y: v + f * 0.5,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      className: `fill-[var(--text-primary)] text-xs`,
                      children: [`-`, i.aSymbol, i.bSymbol],
                    }),
                  V &&
                    N(f, l, 28, 44) &&
                    (0, p.jsxs)(`text`, {
                      x: 98 + f * 0.5,
                      y: 106,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      className: `fill-[var(--text-primary)] text-xs`,
                      children: [`-`, i.aSymbol, i.bSymbol],
                    }),
                  D === `subtractLeft` &&
                    N(f, f, 28, 16) &&
                    (0, p.jsx)(`text`, {
                      x: 98 + f * 0.5,
                      y: v + f * 0.5,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      className: `fill-[var(--text-primary)] text-xs opacity-75`,
                      children: G,
                    }),
                  R &&
                    (0, p.jsx)(`text`, {
                      x: 98 + f + m * 0.5,
                      y: b,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      className: `fill-[var(--text-primary)] text-xs opacity-70`,
                      children: g
                        ? (0, p.jsxs)(p.Fragment, {
                            children: [`(`, i.aSymbol, `-`, i.bSymbol, `)`],
                          })
                        : (0, p.jsxs)(p.Fragment, {
                            children: [`(`, i.aSymbol, `-`, i.bSymbol, `)²`],
                          }),
                    }),
                  H &&
                    h &&
                    (0, p.jsxs)(`text`, {
                      x: 98 + f * 0.5,
                      y: v + f * 0.5,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      className: `fill-[var(--text-primary)] text-xs`,
                      children: [`+`, i.bSymbol, `²`],
                    }),
                  R &&
                    g &&
                    (0, p.jsxs)(`text`, {
                      x: 98 + f + m * 0.5,
                      y: v + f + m * 0.5,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      className: `fill-[var(--text-primary)] text-xs`,
                      children: [`(`, i.aSymbol, `-`, i.bSymbol, `)²`],
                    }),
                  (0, p.jsx)(`foreignObject`, {
                    x: S,
                    y: C,
                    width: w,
                    height: T,
                    children: (0, p.jsx)(`div`, {
                      className: `flex h-full w-full items-center justify-center text-center text-xs leading-4 text-[var(--text-primary)] opacity-75`,
                      children: W,
                    }),
                  }),
                ],
              }),
            });
      }));
  }))();
}
W();
export {
  H as BinomialSquareCaption,
  V as BinomialSquareControls,
  U as BinomialSquareVisualization,
};
//# sourceMappingURL=visualization-db3419393501.js.map
