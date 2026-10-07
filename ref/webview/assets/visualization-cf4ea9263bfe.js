import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { i as g, r as ee, t as te } from "./format-currency-eb8e6670acd3.js";
import { n as ne, t as re } from "./learning-block-image-icon-22e99e57012f.js";
import { n as _, t as ie } from "./type-18452383754a.js";
var ae;
function v() {
  return (v = e(() => {
    ae =
      `` +
      new URL(
        `image-icon-bread-v1@3x-38b847aca47b.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `image-icon-flour-v1@3x-b4c0cece8559.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(
        `image-icon-wheat-v1@3x-1d054e95768c.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var oe;
function se() {
  return (se = e(() => {
    (v(),
      b(),
      S(),
      (oe = {
        bread: { colorMode: `semantic`, source: ae },
        flour: { colorMode: `semantic`, source: y },
        wheat: { colorMode: `semantic`, source: x },
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (ie(),
      (C = [
        { key: `wheat`, saleValue: 1, inputValue: 0, valueAdded: 1 },
        { key: `flour`, saleValue: 3, inputValue: 1, valueAdded: 2 },
        { key: `bread`, saleValue: 6, inputValue: 3, valueAdded: 3 },
      ]),
      (w = { min: 0, max: 2, step: 1, defaultValue: 0 }),
      (T = {
        allowedValues: _.parameters.countMode.allowedValues,
        defaultValue: _.parameters.countMode.defaultValue,
      }),
      (E = (e, t, n) => Math.min(Math.max(e, t), n)),
      (D = (e, t, n, r) => {
        let i = Number.isFinite(e) ? Number(e) : t;
        return E(Math.round(i), n, r);
      }),
      (O = (e) => ({
        stageIndex: D(e.stageIndex, w.defaultValue, w.min, w.max),
        countMode: T.allowedValues.includes(e.countMode)
          ? e.countMode
          : T.defaultValue,
      })),
      (k = (e) => e),
      (A = (e) => C.slice(0, D(e, w.defaultValue, w.min, w.max) + 1)),
      (j = (e) => {
        let t = O(e),
          n = A(t.stageIndex),
          r = n.map((e) => e.saleValue),
          i = n.map((e) => e.valueAdded);
        return {
          safeValues: t,
          visibleStages: n,
          sales: r,
          valueAdded: i,
          salesTotal: r.reduce((e, t) => e + t, 0),
          valueAddedTotal: i.reduce((e, t) => e + t, 0),
          finalGoodValue: C[C.length - 1].saleValue,
        };
      }));
  }))();
}
var N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  ce,
  Z,
  le,
  ue,
  de,
  fe,
  Q,
  pe,
  me,
  he,
  ge,
  _e,
  $,
  ve,
  ye,
  be;
function xe() {
  return (xe = e(() => {
    (s(),
      (N = i()),
      n(),
      c(),
      f(),
      g(),
      ne(),
      m(),
      se(),
      M(),
      (P = a()),
      (F = { width: 400, height: 240 }),
      (I = 29),
      (L = 96),
      (R = 0),
      (z = [I, 152, F.width - I - L]),
      (B = [
        { left: 33, right: 63 },
        { left: 22, right: 74 },
        { left: 22, right: 76 },
      ]),
      (V = 8),
      (H = 80),
      (U = 188),
      (W = 16),
      (G = 64),
      (K = w.max),
      (q = `var(--learning-block-color-primary)`),
      (J = [
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-secondary)`,
        q,
      ]),
      (Y = C[C.length - 1].saleValue),
      (X = (e, t) =>
        te(e, t, { currencyCode: ee(e), maximumFractionDigits: 0 })),
      (ce = (e, t) => t.map((t) => X(e, t)).join(` + `)),
      (Z = (e, t) => {
        switch (t.key) {
          case `wheat`:
            return e.formatMessage({
              id: `learningBlock.gdpValueDoubleCounting.stage.wheat`,
              defaultMessage: `Wheat`,
            });
          case `flour`:
            return e.formatMessage({
              id: `learningBlock.gdpValueDoubleCounting.stage.flour`,
              defaultMessage: `Flour`,
            });
          case `bread`:
            return e.formatMessage({
              id: `learningBlock.gdpValueDoubleCounting.stage.bread`,
              defaultMessage: `Bread`,
            });
        }
      }),
      (le = (e) =>
        e.formatMessage({
          id: `learningBlock.gdpValueDoubleCounting.mode.sales`,
          defaultMessage: `Sale values`,
        })),
      (ue = (e) =>
        e.formatMessage({
          id: `learningBlock.gdpValueDoubleCounting.mode.valueAdded`,
          defaultMessage: `Value added`,
        })),
      (de = (e) =>
        e.formatMessage({
          id: `learningBlock.gdpValueDoubleCounting.controls.sales`,
          defaultMessage: `Sales`,
        })),
      (fe = (e) =>
        e.formatMessage({
          id: `learningBlock.gdpValueDoubleCounting.controls.valueAdded`,
          defaultMessage: `Value added`,
        })),
      (Q = ({ x: e, y: t, width: n, height: r, className: i, children: a }) =>
        (0, P.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, P.jsx)(`div`, {
            dir: `auto`,
            className: `text-token-text-primary flex h-full w-full items-center justify-center text-center break-words whitespace-normal ${i}`,
            children: a,
          }),
        })),
      (pe = ({ color: e }) =>
        (0, P.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            [
              [
                { x: 50, y: 54 },
                { x: 50, y: 100 },
              ],
              [
                { x: 50, y: 64 },
                { x: 37, y: 53 },
              ],
              [
                { x: 50, y: 76 },
                { x: 35, y: 66 },
              ],
              [
                { x: 50, y: 88 },
                { x: 37, y: 79 },
              ],
              [
                { x: 50, y: 64 },
                { x: 63, y: 53 },
              ],
              [
                { x: 50, y: 76 },
                { x: 65, y: 66 },
              ],
              [
                { x: 50, y: 88 },
                { x: 63, y: 79 },
              ],
            ].map(([t, n], r) =>
              (0, P.jsx)(h, { from: t, to: n, color: e, strokeWidth: 3 }, r),
            ),
            (0, P.jsx)(`path`, {
              d: `M38 48c5 1 9 5 10 10-5-1-9-5-10-10Zm24 0c-5 1-9 5-10 10 5-1 9-5 10-10Z`,
              fill: e,
              opacity: `0.85`,
            }),
          ],
        })),
      (me = ({ color: e }) =>
        (0, P.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, P.jsx)(`path`, {
              d: `M29 66c0-8 7-14 15-14h12c8 0 15 6 15 14l5 34H24l5-34Z`,
              fill: e,
              fillOpacity: `0.2`,
            }),
            (0, P.jsx)(`circle`, {
              cx: `50`,
              cy: `78`,
              r: `10`,
              fill: e,
              opacity: `0.32`,
            }),
            [
              [
                { x: 50, y: 70 },
                { x: 50, y: 86 },
              ],
              [
                { x: 50, y: 73 },
                { x: 45, y: 69 },
              ],
              [
                { x: 50, y: 78 },
                { x: 56, y: 73 },
              ],
              [
                { x: 50, y: 82 },
                { x: 45, y: 86 },
              ],
            ].map(([t, n], r) =>
              (0, P.jsx)(h, { from: t, to: n, color: e, strokeWidth: 2 }, r),
            ),
          ],
        })),
      (he = ({ color: e }) =>
        (0, P.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            (0, P.jsx)(`path`, {
              d: `M24 76c0-15 12-27 27-27 8 0 14 3 19 8 5 5 8 12 8 20v23H24V76Z`,
              fill: e,
              fillOpacity: `0.24`,
            }),
            (0, P.jsx)(h, {
              from: { x: 42, y: 60 },
              to: { x: 49, y: 74 },
              color: e,
              strokeWidth: 2.5,
            }),
            (0, P.jsx)(h, {
              from: { x: 56, y: 56 },
              to: { x: 63, y: 71 },
              color: e,
              strokeWidth: 2.5,
            }),
          ],
        })),
      (ge = ({ stage: e, color: t }) => {
        switch (e.key) {
          case `wheat`:
            return (0, P.jsx)(pe, { color: t });
          case `flour`:
            return (0, P.jsx)(me, { color: t });
          case `bread`:
            return (0, P.jsx)(he, { color: t });
        }
      }),
      (_e = ({
        stage: e,
        index: t,
        reached: n,
        active: r,
        countMode: i,
        intl: a,
        thumbnail: o,
      }) => {
        let s = z[t],
          c = i === `valueAdded`,
          l = c ? [e.valueAdded] : C.slice(0, t + 1).map((e) => e.valueAdded),
          u = ((c ? e.valueAdded : e.saleValue) / Y) * H,
          d = (L - u) / 2,
          f = `gdp-value-bar-${(0, N.useId)().replaceAll(`:`, ``)}`,
          p = Z(a, e),
          m = c ? e.valueAdded : e.saleValue,
          g = 0;
        return (0, P.jsxs)(`g`, {
          transform: `translate(${s} ${R})`,
          opacity: n ? 1 : 0.3,
          "data-stage": e.key,
          children: [
            (0, P.jsx)(Q, {
              x: 0,
              y: 96,
              width: L,
              height: 40,
              className: r ? `text-xs font-semibold` : `text-xs`,
              children: p,
            }),
            (0, P.jsx)(`g`, {
              transform: `translate(-2 -8)`,
              children: o
                ? (0, P.jsx)(ge, { stage: e, color: J[t] })
                : (0, P.jsx)(re, {
                    asset: oe[e.key],
                    x: 15,
                    y: 16,
                    width: 70,
                    height: 80,
                  }),
            }),
            (0, P.jsx)(Q, {
              x: 0,
              y: 160,
              width: L,
              height: 32,
              className: `text-xs font-semibold`,
              children: X(a, m),
            }),
            (0, P.jsx)(`defs`, {
              children: (0, P.jsx)(`clipPath`, {
                id: f,
                children: (0, P.jsx)(`rect`, {
                  x: d,
                  y: U,
                  width: u,
                  height: W,
                  rx: 2,
                }),
              }),
            }),
            (0, P.jsx)(`g`, {
              clipPath: `url(#${f})`,
              children: l.map((e, n) => {
                let r = (e / Y) * H,
                  i = d + g,
                  a = c ? t : n;
                return (
                  (g += r),
                  (0, P.jsx)(
                    `rect`,
                    { x: i, y: U, width: r, height: W, fill: J[a] },
                    a,
                  )
                );
              }),
            }),
            r &&
              (0, P.jsx)(h, {
                from: { x: 32, y: 210 },
                to: { x: 64, y: 210 },
                color: q,
                strokeWidth: 2.5,
              }),
          ],
        });
      }),
      ($ = ({ fromIndex: e, reached: t }) => {
        let n = z[e] + B[e].right + V,
          r = z[e + 1] + B[e + 1].left - V;
        return (0, P.jsx)(h, {
          "aria-hidden": `true`,
          "data-flow-arrow": e,
          from: { x: n, y: G },
          to: { x: r, y: G },
          variant: `roundedArrowAccent`,
          color: q,
          opacity: t ? 1 : 0.28,
          strokeWidth: 2.5,
          arrowHeadLength: 8,
          arrowHeadHalfWidth: 8,
        });
      }),
      (ve = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = j(e),
          a = k(i.safeValues.countMode),
          o = i.safeValues.stageIndex === K,
          s = a === `sales` ? i.sales : i.valueAdded,
          c = a === `sales` ? i.salesTotal : i.valueAddedTotal,
          u = `${ce(n, s)} = ${X(n, c)}`,
          f = Z(n, C[i.safeValues.stageIndex]),
          p =
            a === `sales`
              ? n.formatMessage(
                  t(
                    o
                      ? {
                          id: `learningBlock.gdpValueDoubleCounting.caption.salesFinal`,
                          defaultMessage: `Sales: {equation}, but bread is {finalValue}.`,
                        }
                      : {
                          id: `learningBlock.gdpValueDoubleCounting.caption.salesProgress`,
                          defaultMessage: `Sale values through {stage} total {equation}.`,
                        },
                  ),
                  { equation: u, stage: f, finalValue: X(n, i.finalGoodValue) },
                )
              : n.formatMessage(
                  t(
                    o
                      ? {
                          id: `learningBlock.gdpValueDoubleCounting.caption.valueAddedFinal`,
                          defaultMessage: `Value added: {equation}, matching bread.`,
                        }
                      : {
                          id: `learningBlock.gdpValueDoubleCounting.caption.valueAddedProgress`,
                          defaultMessage: `Value added through {stage} totals {equation}.`,
                        },
                  ),
                  { equation: u, stage: f, finalValue: X(n, i.finalGoodValue) },
                );
        return (0, P.jsx)(d, { children: (0, P.jsx)(l, { children: p }) });
      }),
      (ye = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = O(e),
          a = n.formatMessage({
            id: `learningBlock.gdpValueDoubleCounting.controls.stage`,
            defaultMessage: `Stage`,
          }),
          s = n.formatMessage({
            id: `learningBlock.gdpValueDoubleCounting.controls.count`,
            defaultMessage: `Method`,
          }),
          c = [
            { value: 0, label: de(n) },
            { value: 1, label: fe(n) },
          ],
          l = (e) => {
            (0, N.startTransition)(() => {
              t(
                (t) => O({ ...t, ...e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, P.jsx)(u, {
          children: (0, P.jsx)(p, {
            inputs: [
              {
                min: w.min,
                max: w.max,
                step: w.step,
                value: i.stageIndex,
                sliderStyle: `stepped`,
                ariaLabel: a,
                ariaValueText: Z(n, C[i.stageIndex]),
                onChange: (e) => l({ stageIndex: e }),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: i.countMode === `sales` ? 0 : 1,
                options: c,
                ariaLabel: s,
                onChange: (e) =>
                  l({ countMode: e === 0 ? `sales` : `valueAdded` }),
              },
            ],
          }),
        });
      }),
      (be = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = j(e),
          a = t === `thumbnail`,
          o = a ? K : i.safeValues.stageIndex,
          s = a ? `valueAdded` : k(i.safeValues.countMode),
          c = j({ stageIndex: o, countMode: s }),
          l = s === `sales` ? c.salesTotal : c.valueAddedTotal,
          u = s === `sales` ? le(n) : ue(n),
          d = Z(n, C[o]),
          f = n.formatMessage(
            {
              id: `learningBlock.gdpValueDoubleCounting.visualization.description`,
              defaultMessage: `Wheat becomes flour, then bread; the chain is revealed through {stage}. Using {mode}, the running total is {total}, and the final bread is worth {finalValue}.`,
            },
            {
              stage: d,
              mode: u,
              total: X(n, l),
              finalValue: X(n, c.finalGoodValue),
            },
          );
        return (0, P.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${F.width} ${F.height}`,
          role: `img`,
          "aria-label": f,
          className: a
            ? `h-full max-h-none w-full max-w-none`
            : `learning-block-wide-safe-bottom mx-auto block max-h-[360px] max-w-[440px]`,
          children: [
            (0, P.jsx)($, { fromIndex: 0, reached: o >= 1 }),
            (0, P.jsx)($, { fromIndex: 1, reached: o >= 2 }),
            C.map((e, t) =>
              (0, P.jsx)(
                _e,
                {
                  stage: e,
                  index: t,
                  reached: t <= o,
                  active: !a && t === o,
                  countMode: s,
                  intl: n,
                  thumbnail: a,
                },
                e.key,
              ),
            ),
            a
              ? null
              : (0, P.jsx)(Q, {
                  x: I,
                  y: 136,
                  width: F.width - 58,
                  height: 32,
                  className: `text-xs font-semibold`,
                  children: u,
                }),
          ],
        });
      }));
  }))();
}
xe();
export {
  ve as GdpValueDoubleCountingCaption,
  ye as GdpValueDoubleCountingControls,
  be as GdpValueDoubleCountingVisualization,
};
//# sourceMappingURL=visualization-cf4ea9263bfe.js.map
