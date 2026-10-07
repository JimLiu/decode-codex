import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import {
  n as u,
  r as d,
  t as ee,
} from "./input-selector-group-55b516b8b3e2.js";
var f,
  p,
  m,
  h,
  g,
  _,
  v,
  te,
  y,
  ne,
  b,
  x,
  re,
  ie,
  ae,
  oe,
  S,
  C,
  w,
  T,
  E,
  D,
  se,
  O,
  k,
  A,
  j,
  ce,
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
  le,
  U,
  ue,
  W,
  G,
  K,
  q,
  J,
  Y;
function X() {
  return (X = e(() => {
    ((f = i()),
      n(),
      d(),
      o(),
      (p = a()),
      (m = [`A`, `B`, `C`, `D`, `E`]),
      (h = { min: 3, max: 5, step: 1, defaultValue: 4 }),
      (g = { min: 2, max: 3, step: 1, defaultValue: 2 }),
      (_ = { min: 0, max: 1, step: 1, defaultValue: 0 }),
      (v = 440),
      (te = 240),
      (y = v / 2),
      (ne = 30),
      (b = 76),
      (x = 112),
      (re = 22),
      (ie = 146),
      (ae = 238),
      (oe = 180),
      (S = 8),
      (C = 28),
      (w = 22),
      (T = 8),
      (E = 16),
      (D = 14),
      (se = 4),
      (O = 20),
      (k = 14),
      (A = 14),
      (j = 12),
      (ce = 3),
      (M = 15),
      (N = 14),
      (P = {
        panelFill: `var(--bg-elevated-primary)`,
        panelStroke: `var(--border-heavy)`,
        accent: `var(--icon-accent)`,
        text: `var(--text-primary)`,
        textMuted: `var(--text-secondary)`,
      }),
      (F = [
        { value: 0, orderMode: `ignored` },
        { value: 1, orderMode: `matters` },
      ]),
      (I = (e, t, n) => Math.min(Math.max(Math.round(e), t), n)),
      (L = (e) => `${Math.round(e)}`),
      (R = (e) => Math.min(g.max, e)),
      (z = (e) => {
        let t = I(e.totalItems, h.min, h.max);
        return {
          totalItems: t,
          chosenItems: I(e.chosenItems, g.min, R(t)),
          orderMode: e.orderMode === `matters` ? `matters` : `ignored`,
        };
      }),
      (B = (e) => {
        let t = 1;
        for (let n = 2; n <= e; n += 1) t *= n;
        return t;
      }),
      (V = (e, t) => B(e) / B(e - t)),
      (H = (e, t) => V(e, t) / B(t)),
      (le = (e) => m.slice(0, e)),
      (U = (e) =>
        e.length <= 1
          ? [e.slice()]
          : e.flatMap((t, n) => {
              let r = [...e.slice(0, n), ...e.slice(n + 1)];
              return U(r).map((e) => [t, ...e]);
            })),
      (ue = (e, t) =>
        t === 0
          ? [[]]
          : t > e.length
            ? []
            : t === e.length
              ? [e.slice()]
              : e.flatMap((n, r) =>
                  ue(e.slice(r + 1), t - 1).map((e) => [n, ...e]),
                )),
      (W = (e) => +(e === `matters`)),
      (G = ({
        combinationCount: e,
        orderMode: t,
        permutationCount: n,
        values: r,
      }) =>
        t === `matters`
          ? `{}_{${r.totalItems}}P_{${r.chosenItems}}=${n}`
          : `\\binom{${r.totalItems}}{${r.chosenItems}}=${e}`),
      (K = (e) => {
        let t = z(e);
        return G({
          combinationCount: H(t.totalItems, t.chosenItems),
          orderMode: t.orderMode,
          permutationCount: V(t.totalItems, t.chosenItems),
          values: t,
        });
      }),
      (q = ({ values: e }) =>
        (0, p.jsx)(l, {
          children: (0, p.jsx)(s, { content: K(e), format: `katex` }),
        })),
      (J = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = z(e),
          o = i.formatMessage({
            id: `learningBlock.permutationsVsCombinations.ignoredOrderOption`,
            defaultMessage: `ignored`,
          }),
          s = i.formatMessage({
            id: `learningBlock.permutationsVsCombinations.mattersOrderOption`,
            defaultMessage: `matters`,
          }),
          l = i.formatMessage({
            id: `learningBlock.permutationsVsCombinations.totalItemsControlLabel`,
            defaultMessage: `Total (n)`,
          }),
          d = i.formatMessage({
            id: `learningBlock.permutationsVsCombinations.chosenItemsControlLabel`,
            defaultMessage: `Chosen (r)`,
          }),
          f = i.formatMessage({
            id: `learningBlock.permutationsVsCombinations.orderControlLabel`,
            defaultMessage: `Order`,
          }),
          m = (e, t) => {
            if (typeof e == `function`) {
              n((t) => z(e(t)), t);
              return;
            }
            n(z(e), t);
          };
        return (0, p.jsx)(c, {
          screenReaderContent: (0, p.jsx)(p.Fragment, {
            children: (0, p.jsx)(t, {
              id: `learningBlock.permutationsVsCombinations.controlsExplainPoolChosenItemsAndOrder`,
              defaultMessage: `The total items and items chosen controls set n and r. The order selector switches between unordered combinations and ordered permutations. The diagram follows one example chosen group, while the formula reports the full count across all valid groups or orders.`,
            }),
          }),
          children: (0, p.jsx)(ee, {
            inputs: [
              u(
                `totalItems`,
                { ...h, variable: l, variableFormat: `text` },
                a,
                m,
                { formatValueForInput: L },
              ),
              u(
                `chosenItems`,
                {
                  min: g.min,
                  max: R(a.totalItems),
                  step: g.step,
                  variable: d,
                  variableFormat: `text`,
                },
                a,
                m,
                { formatValueForInput: L },
              ),
              u(
                `orderMode`,
                { ..._, variable: f, variableFormat: `text` },
                a,
                m,
                {
                  value: W(a.orderMode),
                  mapValue: (e) => F[e]?.orderMode ?? `ignored`,
                  options: [
                    { value: 0, label: o },
                    { value: 1, label: s },
                  ],
                },
              ),
            ],
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = z(e),
          o = (0, f.useMemo)(() => le(a.chosenItems), [a.chosenItems]),
          s = (0, f.useMemo)(() => m.slice(0, a.totalItems), [a.totalItems]),
          c = (0, f.useMemo)(() => ue(s, a.chosenItems), [s, a.chosenItems]),
          l = (0, f.useMemo)(() => U(o), [o]),
          u = H(a.totalItems, a.chosenItems),
          d = V(a.totalItems, a.chosenItems),
          ee = l.length,
          h = i && l.length > 3 ? l.slice(0, 3) : l,
          g = n.formatMessage({
            id: `learningBlock.permutationsVsCombinations.poolLabel`,
            defaultMessage: `available items`,
          }),
          _ = n.formatMessage({
            id: `learningBlock.permutationsVsCombinations.chosenLabel`,
            defaultMessage: `one example group`,
          }),
          F = n.formatMessage({
            id: `learningBlock.permutationsVsCombinations.collapsedLabel`,
            defaultMessage: `all unordered groups`,
          }),
          I = n.formatMessage({
            id: `learningBlock.permutationsVsCombinations.ordersLabel`,
            defaultMessage: `orders of this group`,
          }),
          L = n.formatMessage(
            {
              id: `learningBlock.permutationsVsCombinations.collapsedCaption`,
              defaultMessage: `{groups, plural, one {this is the only unordered group} other {this is 1 of # unordered groups}}`,
            },
            { groups: u },
          ),
          R = n.formatMessage(
            {
              id: `learningBlock.permutationsVsCombinations.orderedCaption`,
              defaultMessage: `{groups, plural, one {# group} other {# groups}} × {orders} orders each = {total}`,
            },
            { groups: u, orders: ee, total: d },
          ),
          B =
            a.orderMode === `matters`
              ? n.formatMessage({
                  id: `learningBlock.permutationsVsCombinations.orderedViewSummary`,
                  defaultMessage: `Each chosen group can be ordered in different ways. The picture shows the orders of one example group.`,
                })
              : n.formatMessage({
                  id: `learningBlock.permutationsVsCombinations.groupedViewSummary`,
                  defaultMessage: `The picture highlights one example chosen group among all unordered groups.`,
                }),
          W = n.formatMessage(
            {
              id: `learningBlock.permutationsVsCombinations.ariaLabel`,
              defaultMessage: `Permutations versus combinations comparison with {total, plural, one {# total item} other {# total items}} and {chosen} chosen items. {viewSummary} If order is ignored, there {combinations, plural, one {is # group} other {are # groups}} in total. If order matters, there {permutations, plural, one {is # arrangement} other {are # arrangements}} in total. The current view shows order {mode}.`,
            },
            {
              total: a.totalItems,
              chosen: a.chosenItems,
              combinations: u,
              permutations: d,
              viewSummary: B,
              mode:
                a.orderMode === `matters`
                  ? n.formatMessage({
                      id: `learningBlock.permutationsVsCombinations.modeMattersAria`,
                      defaultMessage: `matters`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.permutationsVsCombinations.modeIgnoredAria`,
                      defaultMessage: `ignored`,
                    }),
            },
          ),
          G = m.slice(0, a.totalItems),
          K = G.length * C + Math.max(0, G.length - 1) * T,
          q = y - K / 2,
          J = o.length * C + Math.max(0, o.length - 1) * T,
          Y = 95 - J / 2,
          X = J + 20,
          de = 95 - X / 2,
          fe = a.chosenItems * E + Math.max(0, a.chosenItems - 1) * se,
          Z = h.length > 3,
          Q = Z ? 2 : 1,
          pe = Z ? Math.ceil(h.length / Q) : h.length,
          me = 328 - (Q * fe + Math.max(0, Q - 1) * k) / 2,
          he = 132 - (D + Math.max(0, pe - 1) * O) / 2 + 4,
          ge = a.chosenItems * A + Math.max(0, a.chosenItems - 1) * ce,
          $ = c.length > 3 ? 2 : 1,
          _e = Math.ceil(c.length / $),
          ve = 328 - ($ * ge + Math.max(0, $ - 1) * N) / 2,
          ye = 132 - (j + Math.max(0, _e - 1) * M) / 2 + 8;
        return (0, p.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-2` : `px-4 pb-4`}`,
          children: (0, p.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${v} ${te}`,
            role: `img`,
            "aria-label": W,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `h-full max-h-[260px] w-full max-w-[460px]`,
            children: [
              i
                ? null
                : (0, p.jsx)(`text`, {
                    x: y,
                    y: 14,
                    textAnchor: `middle`,
                    fill: P.textMuted,
                    className: `text-[10px]`,
                    children: g,
                  }),
              G.map((e, t) => {
                let n = t < a.chosenItems,
                  r = q + t * 36;
                return (0, p.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, p.jsx)(`rect`, {
                        x: r,
                        y: ne,
                        width: C,
                        height: w,
                        rx: 6,
                        fill: P.accent,
                        fillOpacity: n ? 0.16 : 0.05,
                        stroke: n ? P.accent : P.panelStroke,
                        strokeWidth: n ? 1.1 : 1,
                      }),
                      (0, p.jsx)(`text`, {
                        x: r + C / 2,
                        y: 45,
                        textAnchor: `middle`,
                        fill: n ? P.text : P.textMuted,
                        className: `text-[11px]`,
                        children: e,
                      }),
                    ],
                  },
                  e,
                );
              }),
              (0, p.jsx)(`rect`, {
                x: re,
                y: b,
                width: ie,
                height: x,
                rx: S,
                fill: P.panelFill,
                stroke: P.panelStroke,
                strokeWidth: 1.1,
              }),
              (0, p.jsx)(`rect`, {
                x: ae,
                y: b,
                width: oe,
                height: x,
                rx: S,
                fill: P.panelFill,
                stroke: P.panelStroke,
                strokeWidth: 1.1,
              }),
              i
                ? null
                : (0, p.jsxs)(p.Fragment, {
                    children: [
                      (0, p.jsx)(`text`, {
                        x: 95,
                        y: 94,
                        textAnchor: `middle`,
                        fill: P.textMuted,
                        className: `text-[10px]`,
                        children: _,
                      }),
                      (0, p.jsx)(`text`, {
                        x: 328,
                        y: 94,
                        textAnchor: `middle`,
                        fill: P.textMuted,
                        className: `text-[10px]`,
                        children: a.orderMode === `matters` ? I : F,
                      }),
                    ],
                  }),
              (0, p.jsx)(`rect`, {
                x: de,
                y: 118,
                width: X,
                height: 42,
                rx: 8,
                fill: `none`,
                stroke: P.accent,
                strokeDasharray: `4 3`,
                strokeWidth: 1.2,
                opacity: 0.62,
              }),
              o.map((e, t) => {
                let n = Y + t * 36;
                return (0, p.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, p.jsx)(`rect`, {
                        x: n,
                        y: 128,
                        width: C,
                        height: w,
                        rx: 6,
                        fill: P.accent,
                        fillOpacity: 0.16,
                        stroke: P.accent,
                        strokeWidth: 1.1,
                      }),
                      (0, p.jsx)(`text`, {
                        x: n + C / 2,
                        y: 143,
                        textAnchor: `middle`,
                        fill: P.text,
                        className: `text-[11px]`,
                        children: e,
                      }),
                    ],
                  },
                  `chosen-${e}`,
                );
              }),
              (0, p.jsx)(`line`, {
                x1: 184,
                y1: 132,
                x2: 218,
                y2: 132,
                stroke: P.textMuted,
                strokeWidth: 1.5,
                strokeLinecap: `round`,
              }),
              (0, p.jsx)(`path`, {
                d: `M 218 132 L 211 127 M 218 132 L 211 137`,
                fill: `none`,
                stroke: P.textMuted,
                strokeWidth: 1.5,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
              }),
              a.orderMode === `matters`
                ? h.map((e, t) => {
                    let n = Z ? Math.floor(t / Q) : t,
                      r = Z ? t % Q : 0,
                      i = he + n * O,
                      a = me + r * (fe + k);
                    return (0, p.jsx)(
                      `g`,
                      {
                        children: e.map((t, n) => {
                          let r = a + n * 20;
                          return (0, p.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, p.jsx)(`rect`, {
                                  x: r,
                                  y: i,
                                  width: E,
                                  height: D,
                                  rx: 4,
                                  fill: P.accent,
                                  fillOpacity: 0.12,
                                  stroke: P.accent,
                                  strokeWidth: 1,
                                }),
                                (0, p.jsx)(`text`, {
                                  x: r + E / 2,
                                  y: i + 10,
                                  textAnchor: `middle`,
                                  fill: P.text,
                                  className: `text-[9px]`,
                                  children: t,
                                }),
                              ],
                            },
                            `${e.join(``)}-${t}-${n}`,
                          );
                        }),
                      },
                      e.join(``),
                    );
                  })
                : c.map((e, t) => {
                    let n = Math.floor(t / $),
                      r = t % $,
                      i = ye + n * M,
                      a = ve + r * (ge + N),
                      s = e.join(``) === o.join(``);
                    return (0, p.jsxs)(
                      `g`,
                      {
                        children: [
                          s
                            ? (0, p.jsx)(`rect`, {
                                x: a - 4,
                                y: i - 3,
                                width: ge + 8,
                                height: 18,
                                rx: 6,
                                fill: P.accent,
                                fillOpacity: 0.08,
                                stroke: P.accent,
                                strokeDasharray: `3 2`,
                                strokeWidth: 1,
                              })
                            : null,
                          e.map((t, n) => {
                            let r = a + n * 17;
                            return (0, p.jsxs)(
                              `g`,
                              {
                                children: [
                                  (0, p.jsx)(`rect`, {
                                    x: r,
                                    y: i,
                                    width: A,
                                    height: j,
                                    rx: 4,
                                    fill: P.accent,
                                    fillOpacity: s ? 0.14 : 0.06,
                                    stroke: s ? P.accent : P.panelStroke,
                                    strokeWidth: 1,
                                  }),
                                  (0, p.jsx)(`text`, {
                                    x: r + A / 2,
                                    y: i + 9,
                                    textAnchor: `middle`,
                                    fill: s ? P.text : P.textMuted,
                                    className: `text-[8px]`,
                                    children: t,
                                  }),
                                ],
                              },
                              `${e.join(``)}-${t}-${n}`,
                            );
                          }),
                        ],
                      },
                      e.join(``),
                    );
                  }),
              i
                ? null
                : (0, p.jsx)(`text`, {
                    x: 328,
                    y: 214,
                    textAnchor: `middle`,
                    fill: P.textMuted,
                    className: `text-[10px]`,
                    children: a.orderMode === `matters` ? R : L,
                  }),
            ],
          }),
        });
      }));
  }))();
}
X();
export {
  q as PermutationsVsCombinationsCaption,
  J as PermutationsVsCombinationsControls,
  Y as PermutationsVsCombinationsVisualization,
};
//# sourceMappingURL=visualization-388f3b2cf966.js.map
