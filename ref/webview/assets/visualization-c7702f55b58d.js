import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as ee, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { n as te, t as ne } from "./type-3be9f9a369b1.js";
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
  $,
  re,
  ie,
  ae;
function oe() {
  return (oe = e(() => {
    (a(),
      t(),
      o(),
      u(),
      ee(),
      ne(),
      (p = r()),
      (m = te.parameters.number),
      (h = 384),
      (g = 192),
      (_ = 128),
      (v = 24),
      (y = 16),
      (b = 352),
      (x = b / 4),
      (S = 16),
      (C = 216),
      (w = 90),
      (T = 100),
      (E = 20),
      (D = 3),
      (O = 0.5),
      (k = 10),
      (A = 2.4),
      (j = A * k),
      (M = 5),
      (N = M / k),
      (P = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (F = 0.8),
      (I = [
        { column: 1, row: 1 },
        { column: 0, row: 1 },
        { column: 2, row: 1 },
        { column: 1, row: 0 },
        { column: 1, row: 2 },
        { column: 0, row: 0 },
        { column: 2, row: 0 },
        { column: 0, row: 2 },
        { column: 2, row: 2 },
      ]),
      (L = {
        thousands: { itemWidth: 29, itemHeight: 29 },
        hundreds: { itemWidth: j, itemHeight: j },
        tens: { itemWidth: j, itemHeight: A },
        ones: { itemWidth: 2.9, itemHeight: 2.9 },
      }),
      (R = {
        thousands: {
          fill: `var(--learning-block-color-purple, var(--purple-500, #924ff7))`,
          softFill: `color-mix(in srgb, var(--learning-block-color-purple, var(--purple-500, #924ff7)) 60%, transparent)`,
        },
        hundreds: {
          fill: `var(--learning-block-color-pink, var(--pink-400, #ed6fb1))`,
          softFill: `color-mix(in srgb, var(--learning-block-color-pink, var(--pink-400, #ed6fb1)) 60%, transparent)`,
        },
        tens: {
          fill: `var(--learning-block-color-yellow, var(--yellow-400, #ffc300))`,
          softFill: `color-mix(in srgb, var(--learning-block-color-yellow, var(--yellow-400, #ffc300)) 60%, transparent)`,
        },
        ones: {
          fill: `var(--learning-block-color-green, var(--green-500, #00a240))`,
          softFill: `color-mix(in srgb, var(--learning-block-color-green, var(--green-500, #00a240)) 60%, transparent)`,
        },
      }),
      (z = (e, t, n) => Math.min(Math.max(e, t), n)),
      (B = (e) => {
        let t = typeof e == `number` && Number.isFinite(e) ? e : m.defaultValue;
        return z(Math.round(t), m.min, m.max);
      }),
      (V = (e) => {
        let t = B(e);
        return [
          { key: `thousands`, unitValue: 1e3 },
          { key: `hundreds`, unitValue: 100 },
          { key: `tens`, unitValue: 10 },
          { key: `ones`, unitValue: 1 },
        ].map(({ key: e, unitValue: n }) => {
          let r = Math.floor(t / n) % 10;
          return { key: e, digit: r, unitValue: n, value: r * n };
        });
      }),
      (H = (e, t) =>
        t
          ? t.formatNumber(e, { maximumFractionDigits: 0 })
          : new Intl.NumberFormat(`en-US`, { maximumFractionDigits: 0 }).format(
              e,
            )),
      (U = (e, t) => {
        let n = B(e),
          r = V(n)
            .map((e) => e.value)
            .filter((e) => e > 0),
          i = (r.length > 0 ? r : [0]).map((e) => H(e, t)).join(` + `);
        return `${H(n, t)} = ${i}`;
      }),
      (W = (e, t) => {
        switch (t) {
          case `thousands`:
            return e.formatMessage({
              id: `learningBlock.placeValue.place.thousands`,
              defaultMessage: `Thousands`,
            });
          case `hundreds`:
            return e.formatMessage({
              id: `learningBlock.placeValue.place.hundreds`,
              defaultMessage: `Hundreds`,
            });
          case `tens`:
            return e.formatMessage({
              id: `learningBlock.placeValue.place.tens`,
              defaultMessage: `Tens`,
            });
          case `ones`:
            return e.formatMessage({
              id: `learningBlock.placeValue.place.ones`,
              defaultMessage: `Ones`,
            });
        }
      }),
      (G = (e, t) => {
        let n = { digit: H(t.digit, e), value: H(t.value, e) };
        switch (t.key) {
          case `thousands`:
            return e.formatMessage(
              {
                id: `learningBlock.placeValue.description.thousands`,
                defaultMessage: `{digit} in the thousands place has a value of {value}`,
              },
              n,
            );
          case `hundreds`:
            return e.formatMessage(
              {
                id: `learningBlock.placeValue.description.hundreds`,
                defaultMessage: `{digit} in the hundreds place has a value of {value}`,
              },
              n,
            );
          case `tens`:
            return e.formatMessage(
              {
                id: `learningBlock.placeValue.description.tens`,
                defaultMessage: `{digit} in the tens place has a value of {value}`,
              },
              n,
            );
          case `ones`:
            return e.formatMessage(
              {
                id: `learningBlock.placeValue.description.ones`,
                defaultMessage: `{digit} in the ones place has a value of {value}`,
              },
              n,
            );
        }
      }),
      (K = ({
        x: e,
        y: t,
        width: n,
        height: r,
        children: i,
        computed: a = !1,
        large: o = !1,
        locale: s,
        direction: c = `auto`,
        testId: l,
      }) =>
        (0, p.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          children: (0, p.jsx)(`div`, {
            lang: s,
            dir: c,
            "data-place-label": l,
            className:
              `flex h-full w-full items-center justify-center text-center ` +
              (o
                ? `text-lg font-semibold`
                : a
                  ? `text-xs font-semibold`
                  : `text-xs`),
            style: {
              overflowWrap: `anywhere`,
              hyphens: `auto`,
              unicodeBidi: `isolate`,
            },
            children: i,
          }),
        })),
      (q = (e, t, n, r, i) => {
        let a = I[e],
          o = r + O,
          s = i + O,
          c = n - (D * r + 2 * O) / 2,
          l = D * i + 2 * O,
          u = w + (T - l) / 2;
        return { x: c + a.column * o, y: u + a.row * s };
      }),
      (J = (e) => Array.from({ length: 9 }, (t, n) => ((n + 1) * e) / k)),
      (Y = ({
        x: e,
        y: t,
        faceSize: n,
        depth: r,
        colors: i,
        showGrid: a = !1,
      }) => {
        let o = t + r,
          s = J(n);
        return (0, p.jsxs)(`g`, {
          children: [
            (0, p.jsx)(`polygon`, {
              points: `${e},${o} ${e + r},${t} ${e + n + r},${t} ${e + n},${o}`,
              fill: i.softFill,
            }),
            (0, p.jsx)(`polygon`, {
              points: `${e + n},${o} ${e + n + r},${t} ${e + n + r},${t + n} ${e + n},${t + n + r}`,
              fill: i.fill,
              fillOpacity: 0.72,
            }),
            (0, p.jsx)(`rect`, {
              x: e,
              y: o,
              width: n,
              height: n,
              rx: Math.min(1, n / 4),
              fill: i.fill,
            }),
            a &&
              s.map((t) =>
                (0, p.jsxs)(
                  `g`,
                  {
                    opacity: F,
                    children: [
                      (0, p.jsx)(f, {
                        from: { x: e + t, y: o },
                        to: { x: e + t, y: o + n },
                        color: P,
                        strokeWidth: 0.6,
                      }),
                      (0, p.jsx)(f, {
                        from: { x: e, y: o + t },
                        to: { x: e + n, y: o + t },
                        color: P,
                        strokeWidth: 0.6,
                      }),
                    ],
                  },
                  t,
                ),
              ),
          ],
        });
      }),
      (X = ({ x: e, y: t, colors: n }) => {
        let r = J(j);
        return (0, p.jsxs)(`g`, {
          children: [
            (0, p.jsx)(`rect`, {
              x: e,
              y: t,
              width: j,
              height: j,
              rx: 2,
              fill: n.softFill,
            }),
            r.map((n) =>
              (0, p.jsxs)(
                `g`,
                {
                  opacity: F,
                  children: [
                    (0, p.jsx)(f, {
                      from: { x: e + n, y: t + 0.5 },
                      to: { x: e + n, y: t + j - 0.5 },
                      color: P,
                      strokeWidth: 0.6,
                    }),
                    (0, p.jsx)(f, {
                      from: { x: e + 0.5, y: t + n },
                      to: { x: e + j - 0.5, y: t + n },
                      color: P,
                      strokeWidth: 0.6,
                    }),
                  ],
                },
                n,
              ),
            ),
          ],
        });
      }),
      (Z = ({ x: e, y: t, colors: n }) => {
        let r = J(j);
        return (0, p.jsxs)(`g`, {
          children: [
            (0, p.jsx)(`rect`, {
              "data-base-ten-model": `ten`,
              x: e,
              y: t,
              width: j,
              height: A,
              rx: A / 2,
              fill: n.softFill,
            }),
            r.map((n) =>
              (0, p.jsx)(
                f,
                {
                  from: { x: e + n, y: t + 0.5 },
                  to: { x: e + n, y: t + A - 0.5 },
                  color: P,
                  opacity: F,
                  strokeWidth: 0.6,
                },
                n,
              ),
            ),
          ],
        });
      }),
      (Q = (e, t) => {
        let n = R[e.key];
        return e.digit === 0
          ? null
          : Array.from({ length: e.digit }, (r, i) => {
              if (e.key === `thousands`) {
                let { itemWidth: r, itemHeight: a } = L.thousands,
                  o = q(i, e.digit, t, r, a);
                return (0, p.jsx)(
                  Y,
                  { ...o, faceSize: j, depth: M, colors: n, showGrid: !0 },
                  `${e.key}-${i}`,
                );
              }
              if (e.key === `hundreds`) {
                let { itemWidth: r, itemHeight: a } = L.hundreds,
                  o = q(i, e.digit, t, r, a);
                return (0, p.jsx)(X, { ...o, colors: n }, `${e.key}-${i}`);
              }
              if (e.key === `tens`) {
                let { itemWidth: r, itemHeight: a } = L.tens,
                  o = q(i, e.digit, t, r, a);
                return (0, p.jsx)(Z, { ...o, colors: n }, `${e.key}-${i}`);
              }
              let { itemWidth: a, itemHeight: o } = L.ones,
                s = q(i, e.digit, t, a, o);
              return (0, p.jsx)(
                Y,
                { ...s, faceSize: A, depth: N, colors: n },
                `${e.key}-${i}`,
              );
            });
      }),
      ($ = (e, t) => {
        if (e.digit === 0) return null;
        let n = R[e.key];
        switch (e.key) {
          case `thousands`:
            return (0, p.jsx)(Y, {
              x: t - 18,
              y: 78,
              faceSize: 30,
              depth: 6,
              colors: n,
              showGrid: !0,
            });
          case `hundreds`:
            return (0, p.jsx)(`g`, {
              transform: `translate(` + (t - 15) + ` 78) scale(1.25)`,
              children: (0, p.jsx)(X, { x: 0, y: 0, colors: n }),
            });
          case `tens`:
            return (0, p.jsx)(`g`, {
              transform: `translate(` + (t - 28) + ` 91) scale(2.3)`,
              children: (0, p.jsx)(Z, { x: 0, y: 0, colors: n }),
            });
          case `ones`:
            return (0, p.jsx)(Y, {
              x: t - 6,
              y: 87,
              faceSize: 10,
              depth: 2,
              colors: n,
            });
        }
      }),
      (re = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = B(e.number);
        return (0, p.jsx)(c, {
          children: (0, p.jsx)(d, {
            inputs: [
              {
                variable: r.formatMessage({
                  id: `learningBlock.placeValue.numberLabel`,
                  defaultMessage: `Number`,
                }),
                min: m.min,
                max: m.max,
                step: 1,
                value: a,
                formatValueForInput: (e) => String(Math.round(e)),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.placeValue.numberAriaLabel`,
                  defaultMessage: `Whole number`,
                }),
                onChange: (n) =>
                  t(
                    { ...e, number: B(n) },
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (ie = ({ values: e }) => {
        "use forget";
        let t = n();
        return (0, p.jsx)(l, {
          children: (0, p.jsx)(s, {
            format: `katex`,
            children: U(e.number, t),
          }),
        });
      }),
      (ae = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = B(e.number),
          a = V(i),
          o = U(i, r),
          s = t === `thumbnail`,
          c = r.formatMessage({
            id: `learningBlock.placeValue.relationshipGuide`,
            defaultMessage: `Each column: digit → base-ten blocks → place value`,
          }),
          l = r.formatMessage({
            id: `learningBlock.placeValue.zeroBlocksLabel`,
            defaultMessage: `0 blocks`,
          }),
          u = Object.fromEntries(
            a.map((e) => [`${e.key}Description`, G(r, e)]),
          ),
          d = r.formatMessage(
            {
              id: `learningBlock.placeValue.visualizationDescription`,
              defaultMessage: `Place value chart for {number}. {thousandsDescription}. {hundredsDescription}. {tensDescription}. {onesDescription}. Expanded form: {expandedForm}.`,
            },
            { number: H(i, r), ...u, expandedForm: o },
          );
        return s
          ? (0, p.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, p.jsx)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 192 128`,
                role: `img`,
                "aria-label": d,
                className: `text-token-text-primary h-full max-h-none w-full max-w-none`,
                children: a.map((e, t) => {
                  let n = g / a.length,
                    i = t * n,
                    o = i + n / 2;
                  return (0, p.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, p.jsx)(K, {
                          x: i + 2,
                          y: 4,
                          width: n - 4,
                          height: 18,
                          computed: !0,
                          locale: r.locale,
                          children: H(e.unitValue, r),
                        }),
                        (0, p.jsx)(K, {
                          x: i + 2,
                          y: 24,
                          width: n - 4,
                          height: 34,
                          large: !0,
                          locale: r.locale,
                          children: H(e.digit, r),
                        }),
                        $(e, o),
                      ],
                    },
                    e.key,
                  );
                }),
              }),
            })
          : (0, p.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center ${s ? `p-1` : `learning-block-wide-safe-spacing p-6`}`,
              children: (0, p.jsx)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${h} ${s ? _ : 240}`,
                role: `img`,
                "aria-label": d,
                className: s
                  ? `text-token-text-primary h-full max-h-none w-full max-w-none`
                  : `text-token-text-primary max-h-[360px] max-w-[520px]`,
                children: (0, p.jsxs)(`g`, {
                  transform: s ? void 0 : `translate(0 ${v})`,
                  children: [
                    !s &&
                      (0, p.jsx)(K, {
                        x: y,
                        y: -20,
                        width: b,
                        height: E,
                        locale: r.locale,
                        children: c,
                      }),
                    !s &&
                      (0, p.jsx)(f, {
                        from: { x: y, y: 88 },
                        to: { x: 368, y: 88 },
                        variant: `solidNeutral`,
                        color: `var(--border-subtle, #e3e3e3)`,
                        strokeWidth: 1,
                      }),
                    a.map((e, t) => {
                      let n = y + t * x,
                        i = n + x / 2;
                      return (0, p.jsxs)(
                        `g`,
                        {
                          children: [
                            !s &&
                              t > 0 &&
                              (0, p.jsx)(f, {
                                from: { x: n, y: S },
                                to: { x: n, y: C },
                                variant: `solidNeutral`,
                                color: `var(--border-subtle, #e3e3e3)`,
                                strokeWidth: 1,
                              }),
                            (0, p.jsx)(K, {
                              x: n + 4,
                              y: s ? 6 : 12,
                              width: 80,
                              height: s ? 24 : 32,
                              locale: r.locale,
                              testId: e.key,
                              children: W(r, e.key),
                            }),
                            (0, p.jsx)(K, {
                              x: n + 4,
                              y: s ? 34 : 56,
                              width: 80,
                              height: s ? 32 : 28,
                              computed: !0,
                              locale: r.locale,
                              children: H(e.digit, r),
                            }),
                            Q(e, i),
                            e.digit === 0 &&
                              (0, p.jsx)(K, {
                                x: n + 4,
                                y: 126,
                                width: 80,
                                height: 24,
                                locale: r.locale,
                                children: l,
                              }),
                            !s &&
                              (0, p.jsx)(K, {
                                x: n + 4,
                                y: 192,
                                width: 80,
                                height: 24,
                                computed: !0,
                                locale: r.locale,
                                children: H(e.value, r),
                              }),
                          ],
                        },
                        e.key,
                      );
                    }),
                  ],
                }),
              }),
            });
      }));
  }))();
}
oe();
export {
  ie as PlaceValueCaption,
  re as PlaceValueControls,
  ae as PlaceValueVisualization,
};
//# sourceMappingURL=visualization-c7702f55b58d.js.map
