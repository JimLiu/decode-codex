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
import { a as f, i as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
var g,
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
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $;
function ee() {
  return (ee = e(() => {
    (p(),
      s(),
      (g = i()),
      n(),
      c(),
      m(),
      (_ = a()),
      (v = { min: 0.05, max: 0.95, step: 0.05, defaultValue: 0.25 }),
      (y = [
        { key: `none`, value: 0 },
        { key: `small`, value: 0.15 },
        { key: `large`, value: 0.5 },
      ]),
      (b = y[1].value),
      (x = 10),
      (S = 300),
      (C = 220),
      (w = 50),
      (T = 36),
      (E = 124),
      (D = 160),
      (O = 150 / 11),
      (k = `A`),
      (A = `→`),
      (j = {
        alleleA: `var(--icon-accent)`,
        alleleLittleA: `var(--border-heavy)`,
        axis: `var(--border-heavy)`,
        text: `var(--text-secondary)`,
      }),
      (M = (e, t, n) => Math.min(Math.max(e, t), n)),
      (N = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (P = (e, { min: t, max: n, step: r, defaultValue: i }) =>
        M(N(Number.isFinite(e) ? e : i, r), t, n)),
      (F = (e) => {
        let t = Number.isFinite(e) ? e : b;
        return y.reduce((e, n) =>
          Math.abs(n.value - t) < Math.abs(e.value - t) ? n : e,
        );
      }),
      (I = (e) => F(e).value),
      (L = (e) => ({
        initialFrequency: P(e.initialFrequency, v),
        selectionAdvantage: I(e.selectionAdvantage),
      })),
      (R = (e, t) => {
        let n = e * (1 + t);
        return n / (n + (1 - e));
      }),
      (z = (e) => {
        let t = [e.initialFrequency],
          n = e.initialFrequency;
        for (let r = 0; r < x; r += 1)
          ((n = R(n, e.selectionAdvantage)), t.push(n));
        return t;
      }),
      (B = (e, t, n) =>
        n
          ? n.formatMessage(
              {
                id: `learningBlock.naturalSelectionAlleleFrequency.frequencyChange`,
                defaultMessage: `{alleleSymbol}: {start} → {end}`,
              },
              { alleleSymbol: k, start: H(e, n), end: H(t, n) },
            )
          : `${k}: ${H(e)} ${A} ${H(t)}`),
      (V = (e) =>
        e
          ? e.formatMessage(
              {
                id: `learningBlock.naturalSelectionAlleleFrequency.generationDuration`,
                defaultMessage: `over {generationCount} generations`,
              },
              { generationCount: x },
            )
          : `over ${x} generations`),
      (H = (e, t) =>
        e > 0 && e < 0.005
          ? t
            ? t.formatMessage(
                {
                  id: `learningBlock.naturalSelectionAlleleFrequency.frequency.lessThanOnePercent.localized`,
                  defaultMessage: `less than {percent}`,
                },
                { percent: t.formatNumber(0.01, { style: `percent` }) },
              )
            : `less than 1%`
          : e < 1 && e > 0.995
            ? t
              ? t.formatMessage(
                  {
                    id: `learningBlock.naturalSelectionAlleleFrequency.frequency.greaterThanNinetyNinePercent.localized`,
                    defaultMessage: `greater than {percent}`,
                  },
                  { percent: t.formatNumber(0.99, { style: `percent` }) },
                )
              : `greater than 99%`
            : t
              ? t.formatNumber(e, {
                  style: `percent`,
                  maximumFractionDigits: 0,
                })
              : `${Math.round(e * 100)}%`),
      (U = (e) => w + e * 18.636363636363637),
      (W = (e) => D - e * E),
      (G = (e) =>
        e
          .map((e, t) => {
            let n = U(t) + O / 2,
              r = W(e);
            return `${t === 0 ? `M` : `L`} ${n.toFixed(2)} ${r.toFixed(2)}`;
          })
          .join(` `)),
      (K = (e, t) => {
        let n = W(e);
        return M(
          t === `A` ? n + ((D - n) / 2 || 0) + 4 : T + (n - T) / 2 + 4,
          50,
          152,
        );
      }),
      (q = (e, t) => {
        switch (t) {
          case `none`:
            return e.formatMessage({
              id: `learningBlock.naturalSelectionAlleleFrequency.selectionAdvantage.none`,
              defaultMessage: `None`,
            });
          case `small`:
            return e.formatMessage({
              id: `learningBlock.naturalSelectionAlleleFrequency.selectionAdvantage.small`,
              defaultMessage: `Small`,
            });
          case `large`:
            return e.formatMessage({
              id: `learningBlock.naturalSelectionAlleleFrequency.selectionAdvantage.strong`,
              defaultMessage: `Strong`,
            });
        }
      }),
      (J = (e, t) => {
        switch (t) {
          case `none`:
            return e.formatMessage({
              id: `learningBlock.naturalSelectionAlleleFrequency.selectionAdvantageState.none`,
              defaultMessage: `no advantage`,
            });
          case `small`:
            return e.formatMessage({
              id: `learningBlock.naturalSelectionAlleleFrequency.selectionAdvantageState.small`,
              defaultMessage: `a small advantage`,
            });
          case `large`:
            return e.formatMessage({
              id: `learningBlock.naturalSelectionAlleleFrequency.selectionAdvantageState.strong`,
              defaultMessage: `a strong advantage`,
            });
        }
      }),
      (Y = (e, t) => {
        let n = L(e),
          r = z(n),
          i = r[r.length - 1];
        return `${B(n.initialFrequency, i, t)} ${V(t)}`;
      }),
      (X = ({ values: e }) => {
        let n = r();
        return (0, _.jsxs)(d, {
          children: [
            (0, _.jsx)(l, { content: Y(e, n) }),
            (0, _.jsx)(l, {
              children: (0, _.jsx)(t, {
                id: `learningBlock.naturalSelectionAlleleFrequency.modelNote`,
                defaultMessage: `Simple model: no drift, mutation, or migration.`,
              }),
            }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = L(e);
        return (
          F(a.selectionAdvantage),
          (0, _.jsx)(u, {
            screenReaderContent: (0, _.jsx)(_.Fragment, {
              children: (0, _.jsx)(t, {
                id: `learningBlock.naturalSelectionAlleleFrequency.controlsDescription`,
                defaultMessage: `The Starting {alleleSymbol} slider and {alleleSymbol} advantage buttons update the allele frequency sequence across generations.`,
                values: { alleleSymbol: k },
              }),
            }),
            children: (0, _.jsx)(h, {
              inputs: [
                {
                  variable: `p_0`,
                  variableFormat: `katex`,
                  unit: `%`,
                  min: v.min,
                  max: v.max,
                  step: v.step,
                  value: a.initialFrequency,
                  formatValueForInput: (e) =>
                    i.formatNumber(e * 100, {
                      maximumFractionDigits: 0,
                      useGrouping: !1,
                    }),
                  parseInputValue: (e) => f(i, e.replace(/[%٪]/g, ``)) / 100,
                  valueClassName: `min-w-10`,
                  onChange: (e) =>
                    n(
                      L({ ...a, initialFrequency: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                {
                  variable: i.formatMessage({
                    id: `learningBlock.naturalSelectionAlleleFrequency.advantageControlLabel`,
                    defaultMessage: `Advantage`,
                  }),
                  variableFormat: `text`,
                  min: y[0].value,
                  max: y[y.length - 1].value,
                  step: 0.05,
                  value: a.selectionAdvantage,
                  options: y.map((e) => ({
                    value: e.value,
                    label: q(i, e.key),
                  })),
                  onChange: (e) => {
                    (0, g.startTransition)(() => {
                      n(
                        (t) => L({ ...t, selectionAdvantage: e }),
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
              ],
            }),
          })
        );
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, g.useDeferredValue)(e),
          a = L(i),
          o = F(a.selectionAdvantage),
          s = t === `thumbnail`,
          c = (0, g.useMemo)(
            () => z(a),
            [a.initialFrequency, a.selectionAdvantage],
          ),
          l = c[c.length - 1],
          u = (0, g.useMemo)(() => G(c), [c]),
          d = l * E,
          f = E - d,
          p = !s && f >= 18,
          m = B(a.initialFrequency, l, n),
          h = n.formatMessage(
            {
              id: `learningBlock.naturalSelectionAlleleFrequency.visualizationAriaLabel`,
              defaultMessage: `In a simple model with no drift, mutation, or migration, allele {alleleSymbol} starts at frequency {initial}, has {selection}, and reaches {final} after ten generations.`,
            },
            {
              alleleSymbol: k,
              initial: H(a.initialFrequency, n),
              selection: J(n, o.key),
              final: H(l, n),
            },
          );
        return (0, _.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${s ? `p-2` : `learning-block-wide-safe-spacing p-4`}`,
          children: (0, _.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${S} ${C}`,
            role: `img`,
            "aria-label": h,
            className: s
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[320px]`,
            children: [
              s
                ? null
                : (0, _.jsxs)(_.Fragment, {
                    children: [
                      (0, _.jsx)(`line`, {
                        x1: 42,
                        y1: T,
                        x2: 42,
                        y2: D,
                        stroke: j.axis,
                        strokeWidth: 1,
                        opacity: 0.42,
                      }),
                      (0, _.jsx)(`line`, {
                        x1: 38,
                        y1: T,
                        x2: 45,
                        y2: T,
                        stroke: j.axis,
                        strokeWidth: 1,
                        opacity: 0.42,
                      }),
                      (0, _.jsx)(`line`, {
                        x1: 38,
                        y1: D,
                        x2: 45,
                        y2: D,
                        stroke: j.axis,
                        strokeWidth: 1,
                        opacity: 0.42,
                      }),
                      (0, _.jsx)(`text`, {
                        x: 34,
                        y: 40,
                        textAnchor: `end`,
                        fill: j.text,
                        fontSize: 10,
                        children: `100%`,
                      }),
                      (0, _.jsx)(`text`, {
                        x: 34,
                        y: 164,
                        textAnchor: `end`,
                        fill: j.text,
                        fontSize: 10,
                        children: `0%`,
                      }),
                      (0, _.jsx)(`text`, {
                        x: 17,
                        y: 98,
                        textAnchor: `middle`,
                        fill: j.text,
                        fontSize: 10,
                        transform: `rotate(-90 17 98)`,
                        children: n.formatMessage(
                          {
                            id: `learningBlock.naturalSelectionAlleleFrequency.yAxisLabel`,
                            defaultMessage: `{alleleSymbol} frequency`,
                          },
                          { alleleSymbol: k },
                        ),
                      }),
                    ],
                  }),
              (0, _.jsx)(`line`, {
                x1: w,
                y1: D,
                x2: 250,
                y2: D,
                stroke: j.axis,
                strokeWidth: 1,
                opacity: 0.32,
              }),
              c.map((e, t) => {
                let n = U(t),
                  r = W(e),
                  i = D - r;
                return (0, _.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, _.jsx)(`rect`, {
                        x: n,
                        y: T,
                        width: O,
                        height: E,
                        rx: 3,
                        fill: j.alleleLittleA,
                        fillOpacity: 0.14,
                      }),
                      (0, _.jsx)(`rect`, {
                        x: n,
                        y: r,
                        width: O,
                        height: i,
                        fill: j.alleleA,
                        fillOpacity: 0.52,
                      }),
                      (0, _.jsx)(`rect`, {
                        x: n,
                        y: T,
                        width: O,
                        height: E,
                        rx: 3,
                        fill: `none`,
                        stroke: j.axis,
                        strokeWidth: 0.7,
                        strokeOpacity: 0.22,
                      }),
                    ],
                  },
                  t,
                );
              }),
              (0, _.jsx)(`path`, {
                d: u,
                fill: `none`,
                stroke: j.alleleA,
                strokeWidth: 1.8,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                opacity: 0.9,
              }),
              s
                ? null
                : (0, _.jsxs)(_.Fragment, {
                    children: [
                      (0, _.jsx)(`text`, {
                        x: 56.81818181818182,
                        y: 176,
                        textAnchor: `middle`,
                        fill: j.text,
                        fontSize: 10,
                        children: `0`,
                      }),
                      (0, _.jsx)(`text`, {
                        x: 250 - O / 2,
                        y: 176,
                        textAnchor: `middle`,
                        fill: j.text,
                        fontSize: 10,
                        children: `10`,
                      }),
                      (0, _.jsx)(`text`, {
                        x: 150,
                        y: 192,
                        textAnchor: `middle`,
                        fill: j.text,
                        fontSize: 10,
                        children: n.formatMessage({
                          id: `learningBlock.naturalSelectionAlleleFrequency.xAxisLabel`,
                          defaultMessage: `Generations`,
                        }),
                      }),
                      (0, _.jsx)(`text`, {
                        x: 150,
                        y: 24,
                        textAnchor: `middle`,
                        fill: j.text,
                        fontSize: 10,
                        children: m,
                      }),
                      s
                        ? null
                        : (0, _.jsx)(`text`, {
                            x: 262,
                            y: K(l, `A`),
                            fill: j.alleleA,
                            fontSize: 12,
                            fontWeight: 600,
                            children: k,
                          }),
                      p
                        ? (0, _.jsx)(`text`, {
                            x: 262,
                            y: K(l, `notA`),
                            fill: j.text,
                            fontSize: 10,
                            fontWeight: 600,
                            children: n.formatMessage(
                              {
                                id: `learningBlock.naturalSelectionAlleleFrequency.nonAAlleleLabel`,
                                defaultMessage: `not {alleleSymbol}`,
                              },
                              { alleleSymbol: k },
                            ),
                          })
                        : null,
                    ],
                  }),
            ],
          }),
        });
      }),
      ($ = () => ({
        initialFrequency: v.defaultValue,
        selectionAdvantage: b,
      })));
  }))();
}
export { ee as a, Y as i, Z as n, $ as o, Q as r, X as t };
//# sourceMappingURL=visualization-11a89e0b52ae.js.map
