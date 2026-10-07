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
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as h,
  n as g,
  o as ee,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as te, t as ne } from "./type-2cfafbf12fe5.js";
var y,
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
  re,
  $,
  ie,
  ae,
  oe,
  se,
  ce,
  le,
  ue;
function de() {
  return (de = e(() => {
    (o(),
      n(),
      g(),
      s(),
      d(),
      _(),
      p(),
      ne(),
      (y = i()),
      (b = te.parameters.qtcMs),
      (x = { baseMin: b.min, baseMax: b.max, step: 10 }),
      (S = { width: 432, height: 312 }),
      (C = { left: 40, right: 392, baselineY: 104, qrsOnsetX: 96 }),
      (w = { x: 48, y: 194, width: 336, height: 16 }),
      (T = b.min),
      (E = b.max),
      (D = 470),
      (O = 500),
      (k = (360 - C.qrsOnsetX) / E),
      (A = 48),
      (j = 88 / E),
      (M = `var(--learning-block-color-primary)`),
      (N = `var(--learning-block-color-primary)`),
      (P = `var(--orange-500)`),
      (F = `var(--red-500)`),
      (I = `var(--text-primary)`),
      (L = `var(--text-secondary)`),
      (R = (e, t, n) => Math.min(Math.max(e, t), n)),
      (z = (e, t, n) => e + (t - e) * n),
      (B = (e) => (R(e, T, E) - T) / (E - T)),
      (V = (e, t) =>
        e.formatNumber(Math.round(t), { maximumFractionDigits: 0 })),
      (H = 0.62),
      (U = 12),
      (W = (e, t, n) =>
        Array.from(e).reduce(
          (e, t) =>
            /\s/u.test(t)
              ? e + n * 0.35
              : /\p{Script=Han}|\p{Script=Hiragana}|\p{Script=Katakana}/u.test(
                    t,
                  )
                ? e + n
                : e + n * H,
          0,
        ) > t
          ? { textLength: t, lengthAdjust: `spacingAndGlyphs` }
          : {}),
      (G = ({ children: e, maxWidth: t, ...n }) =>
        (0, y.jsx)(`text`, { ...W(e, t, U), ...n, children: e })),
      (K = ({
        className: e,
        color: t,
        dataElement: n,
        points: r,
        strokeWidth: i,
        transitionColor: a,
      }) =>
        (0, y.jsx)(`g`, {
          className: a
            ? [
                e,
                `transition-colors duration-200 motion-reduce:transition-none`,
              ]
                .filter(Boolean)
                .join(` `)
            : e,
          "data-qtc-element": n,
          style: a ? { color: t } : void 0,
          children: (0, y.jsx)(v, {
            points: r,
            color: a ? `currentColor` : t,
            strokeWidth: i,
          }),
        })),
      (q = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.qtProlongationTorsades.thresholdWithUnit`,
            defaultMessage: `{threshold} ms`,
          },
          { threshold: V(e, t) },
        )),
      (J = (e) => {
        let t =
          typeof e.qtcMs == `number` && Number.isFinite(e.qtcMs)
            ? e.qtcMs
            : b.defaultValue;
        return { qtcMs: R(t, T, E) };
      }),
      (Y = (e) => (e >= O ? `marked` : e >= D ? `prolonged` : `typical`)),
      (X = (e, t) => {
        switch (t) {
          case `typical`:
            return e.formatMessage(
              {
                id: `learningBlock.qtProlongationTorsades.status.typical`,
                defaultMessage: `Below {prolongedThreshold} ms`,
              },
              { prolongedThreshold: V(e, D) },
            );
          case `prolonged`:
            return e.formatMessage({
              id: `learningBlock.qtProlongationTorsades.status.prolonged`,
              defaultMessage: `QTc may be prolonged`,
            });
          case `marked`:
            return e.formatMessage(
              {
                id: `learningBlock.qtProlongationTorsades.status.marked`,
                defaultMessage: `{markedThreshold} ms or more · higher torsades risk`,
              },
              { markedThreshold: V(e, O) },
            );
        }
      }),
      (Z = (e) => {
        switch (e) {
          case `typical`:
            return N;
          case `prolonged`:
            return P;
          case `marked`:
            return F;
        }
      }),
      (Q = (e, t) => {
        let { qtcMs: n } = J(e),
          r = V(t, n);
        switch (Y(n)) {
          case `typical`:
            return t.formatMessage(
              {
                id: `learningBlock.qtProlongationTorsades.caption.typical`,
                defaultMessage: `QTc {qtcMs} ms is below the {prolongedThreshold} ms marker.`,
              },
              { qtcMs: r, prolongedThreshold: V(t, D) },
            );
          case `prolonged`:
            return t.formatMessage(
              {
                id: `learningBlock.qtProlongationTorsades.caption.prolonged`,
                defaultMessage: `QTc {qtcMs} ms may be prolonged.`,
              },
              { qtcMs: r },
            );
          case `marked`:
            return t.formatMessage(
              {
                id: `learningBlock.qtProlongationTorsades.caption.marked`,
                defaultMessage: `QTc {qtcMs} ms carries higher torsades risk.`,
              },
              { qtcMs: r },
            );
        }
      }),
      (re = (e) => {
        let t = B(e),
          n = C.qrsOnsetX + R(e, T, E) * k,
          r = z(56, 72, t),
          i = n - r,
          a = i + r * 0.5,
          o = [
            { x: C.left, y: C.baselineY },
            { x: 56, y: C.baselineY },
            { x: 64, y: 100 },
            { x: 72, y: 92 },
            { x: 80, y: 100 },
            { x: 88, y: C.baselineY },
            { x: C.qrsOnsetX, y: C.baselineY },
            { x: 100, y: 116 },
            { x: 108, y: 56 },
            { x: 116, y: 128 },
            { x: 124, y: C.baselineY },
            { x: 136, y: C.baselineY },
            { x: i, y: C.baselineY },
            { x: i + r * 0.18, y: 100 },
            { x: a, y: 80 },
            { x: i + r * 0.8, y: 100 },
            { x: n, y: C.baselineY },
            { x: C.right, y: C.baselineY },
          ];
        return {
          path: o
            .map(
              ({ x: e, y: t }, n) =>
                `${n === 0 ? `M` : `L`} ${e.toFixed(2)} ${t.toFixed(2)}`,
            )
            .join(` `),
          points: o,
          qrsOnsetX: C.qrsOnsetX,
          tEndX: n,
          tPeakX: a,
        };
      }),
      ($ = (e) => w.x + B(e) * w.width),
      (ie = () =>
        Array.from({ length: 121 }, (e, t) => {
          let n = t / 120,
            r = z(40, 392, n),
            i = 6 + 20 * Math.sin(n * Math.PI) ** 2,
            a =
              280 -
              Math.sin(n * Math.PI * 16) * i -
              Math.sin(n * Math.PI * 32) * 1.7;
          return { x: Number(r.toFixed(2)), y: Number(a.toFixed(2)) };
        })),
      (ae = ie()),
      (oe = Array.from({ length: 49 }, (e, t) => {
        let n = t / 48,
          r = 4 + 11 * Math.sin(n * Math.PI) ** 2;
        return {
          x: Number(z(16, 144, n).toFixed(2)),
          y: Number((140 - Math.sin(n * Math.PI * 12) * r).toFixed(2)),
        };
      })),
      (se = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, y.jsx)(u, {
          children: (0, y.jsx)(c, { children: Q(e, t) }),
        });
      }),
      (ce = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s, safeValue: c } = h({
            allowed: b,
            control: x,
            onChange: (t) =>
              i(
                { ...e, qtcMs: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.qtcMs,
            valuesVersion: n,
          }),
          u = Y(c),
          d = X(o, u),
          p = o.formatMessage(
            {
              id: `learningBlock.qtProlongationTorsades.sliderValue`,
              defaultMessage: `{qtcMsCount, plural, one {{qtcMs} millisecond} other {{qtcMs} milliseconds}}, {status}`,
            },
            { qtcMsCount: Math.round(c), qtcMs: V(o, c), status: d },
          );
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.qtProlongationTorsades.controlsDescription`,
            defaultMessage: `Adjusting the heart-rate-corrected QT interval moves the end of the T wave in this teaching trace. Longer QTc represents delayed ventricular repolarization.`,
          }),
          children: (0, y.jsx)(f, {
            inputs: [
              {
                variable: `QTc`,
                variableFormat: `text`,
                unit: `ms`,
                ariaLabel: o.formatMessage({
                  id: `learningBlock.qtProlongationTorsades.sliderLabel`,
                  defaultMessage: `Corrected QT interval`,
                }),
                ariaValueText: p,
                formatValueForInput: (e) => Math.round(e).toString(),
                ...s,
              },
            ],
          }),
        });
      }),
      (le = ({ ariaLabel: e, qtcMs: t, status: n }) => {
        let r = B(t),
          i = A + R(t, T, E) * j,
          a = i - z(24, 32, r),
          o = (a + i) / 2,
          s = 16 + r * 128,
          c = Z(n);
        return (0, y.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 160 160`,
          role: `img`,
          "aria-label": e,
          children: [
            (0, y.jsx)(K, {
              dataElement: `thumbnail-ecg-trace`,
              points: [
                { x: 8, y: 64 },
                { x: 24, y: 64 },
                { x: 32, y: 56 },
                { x: 40, y: 64 },
                { x: 48, y: 64 },
                { x: 52, y: 76 },
                { x: 60, y: 32 },
                { x: 68, y: 80 },
                { x: 76, y: 64 },
                { x: a, y: 64 },
                { x: o, y: 48 },
                { x: i, y: 64 },
                { x: 152, y: 64 },
              ],
              color: M,
              strokeWidth: 4,
            }),
            (0, y.jsxs)(`g`, {
              "data-qtc-element": `thumbnail-qt-bracket`,
              children: [
                (0, y.jsx)(m, {
                  from: { x: A, y: 24 },
                  to: { x: A, y: 16 },
                  color: M,
                  strokeWidth: 3,
                }),
                (0, y.jsx)(m, {
                  from: { x: A, y: 16 },
                  to: { x: i, y: 16 },
                  color: M,
                  strokeWidth: 3,
                }),
                (0, y.jsx)(m, {
                  from: { x: i, y: 16 },
                  to: { x: i, y: 24 },
                  color: M,
                  strokeWidth: 3,
                }),
              ],
            }),
            (0, y.jsx)(m, {
              "data-qtc-element": `thumbnail-qrs-bracket-guide`,
              from: { x: A, y: 24 },
              to: { x: A, y: 56 },
              variant: `guideDashed`,
              color: M,
              opacity: 0.36,
              strokeWidth: 1.5,
              dashArray: `2 3`,
            }),
            (0, y.jsx)(m, {
              "data-qtc-element": `thumbnail-t-end-bracket-guide`,
              from: { x: i, y: 24 },
              to: { x: i, y: 56 },
              variant: `guideDashed`,
              color: M,
              opacity: 0.36,
              strokeWidth: 1.5,
              dashArray: `2 3`,
            }),
            (0, y.jsx)(`rect`, {
              x: 16,
              y: 104,
              width: 128,
              height: 16,
              rx: 8,
              fill: M,
              fillOpacity: 0.12,
            }),
            (0, y.jsx)(`rect`, {
              x: 16,
              y: 104,
              width: s - 16,
              height: 16,
              rx: 8,
              fill: c,
              fillOpacity: 0.72,
            }),
            (0, y.jsx)(`circle`, { cx: s, cy: 112, r: 8, fill: c }),
            n === `marked`
              ? (0, y.jsx)(K, {
                  dataElement: `thumbnail-torsades-trace`,
                  points: oe,
                  color: F,
                  strokeWidth: 3,
                })
              : null,
          ],
        });
      }),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { safeValue: i } = ee({ allowed: b, control: x, value: e.qtcMs }),
          a = Y(i),
          o = X(n, a),
          s = Z(a),
          c = re(i),
          l = $(i),
          u = $(O),
          d = $(D),
          f = n.formatMessage(
            {
              id: `learningBlock.qtProlongationTorsades.visualizationDescription`,
              defaultMessage: `ECG teaching diagram with a corrected QT interval of {qtcMsCount, plural, one {{qtcMs} millisecond} other {{qtcMs} milliseconds}}, classified as {status}. The drawn QT interval runs from QRS onset to the end of the T wave and illustrates the selected QTc value. Adult QTc reference limits vary by sex and correction method. QTc at or above {markedThreshold} milliseconds is associated with higher torsades de pointes risk. The torsades trace is representative, not a prediction.`,
            },
            {
              qtcMsCount: Math.round(i),
              markedThreshold: V(n, O),
              qtcMs: V(n, i),
              status: o,
            },
          ),
          p = n.formatMessage({
            id: `learningBlock.qtProlongationTorsades.qtIntervalLabel`,
            defaultMessage: `QT interval`,
          }),
          h = n.formatMessage({
            id: `learningBlock.qtProlongationTorsades.qrsOnset`,
            defaultMessage: `QRS onset`,
          }),
          g = n.formatMessage({
            id: `learningBlock.qtProlongationTorsades.tWaveEnd`,
            defaultMessage: `T-wave end`,
          }),
          _ = n.formatMessage({
            id: `learningBlock.qtProlongationTorsades.repolarizationRange`,
            defaultMessage: `QTc range`,
          }),
          v = n.formatMessage({
            id: `learningBlock.qtProlongationTorsades.torsadesPreview`,
            defaultMessage: `Torsades de pointes`,
          });
        return t === `thumbnail`
          ? (0, y.jsx)(le, { ariaLabel: f, qtcMs: i, status: a })
          : (0, y.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full min-h-[256px] w-full items-center justify-center p-6 sm:min-h-[272px]`,
              children: (0, y.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${S.width} ${S.height}`,
                role: `img`,
                "aria-label": f,
                className: `h-auto max-h-[320px] w-full max-w-[548px]`,
                children: [
                  (0, y.jsx)(`g`, {
                    opacity: 0.14,
                    children: (0, y.jsx)(m, {
                      from: { x: 32, y: C.baselineY },
                      to: { x: 400, y: C.baselineY },
                      color: M,
                      strokeWidth: 1,
                    }),
                  }),
                  (0, y.jsxs)(`g`, {
                    "data-qtc-element": `qt-bracket`,
                    children: [
                      (0, y.jsx)(m, {
                        from: { x: c.qrsOnsetX, y: 48 },
                        to: { x: c.qrsOnsetX, y: 40 },
                        color: M,
                      }),
                      (0, y.jsx)(m, {
                        from: { x: c.qrsOnsetX, y: 40 },
                        to: { x: c.tEndX, y: 40 },
                        color: M,
                      }),
                      (0, y.jsx)(m, {
                        from: { x: c.tEndX, y: 40 },
                        to: { x: c.tEndX, y: 48 },
                        color: M,
                      }),
                    ],
                  }),
                  (0, y.jsx)(m, {
                    "data-qtc-element": `qrs-bracket-guide`,
                    from: { x: c.qrsOnsetX, y: 48 },
                    to: { x: c.qrsOnsetX, y: 96 },
                    variant: `guideDashed`,
                    color: M,
                    opacity: 0.36,
                    strokeWidth: 1,
                    dashArray: `2 3`,
                  }),
                  (0, y.jsx)(m, {
                    "data-qtc-element": `t-end-bracket-guide`,
                    from: { x: c.tEndX, y: 48 },
                    to: { x: c.tEndX, y: 96 },
                    variant: `guideDashed`,
                    color: M,
                    opacity: 0.36,
                    strokeWidth: 1,
                    dashArray: `2 3`,
                  }),
                  (0, y.jsx)(G, {
                    x: (c.qrsOnsetX + c.tEndX) / 2,
                    y: 32,
                    maxWidth: c.tEndX - c.qrsOnsetX - 16,
                    fill: M,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    children: p,
                  }),
                  (0, y.jsx)(K, {
                    dataElement: `ecg-trace`,
                    points: c.points,
                    color: M,
                    strokeWidth: 3.2,
                  }),
                  (0, y.jsx)(`g`, {
                    "data-qtc-element": `qrs-label-guide`,
                    opacity: 0.3,
                    children: (0, y.jsx)(m, {
                      from: { x: c.qrsOnsetX, y: 112 },
                      to: { x: c.qrsOnsetX, y: 144 },
                      color: M,
                      strokeWidth: 1,
                    }),
                  }),
                  (0, y.jsx)(G, {
                    x: c.qrsOnsetX,
                    y: 156,
                    maxWidth: 96,
                    fill: L,
                    className: `text-xs`,
                    textAnchor: `middle`,
                    children: h,
                  }),
                  (0, y.jsx)(m, {
                    "data-qtc-element": `t-end-label-guide`,
                    from: { x: c.tEndX, y: 112 },
                    to: { x: c.tEndX, y: 144 },
                    variant: `guideDashed`,
                    color: M,
                    opacity: 0.3,
                    strokeWidth: 1,
                    dashArray: `2 2`,
                  }),
                  (0, y.jsx)(G, {
                    x: c.tEndX,
                    y: 156,
                    maxWidth: 104,
                    fill: L,
                    className: `text-xs`,
                    textAnchor: `middle`,
                    children: g,
                  }),
                  (0, y.jsx)(G, {
                    x: S.width / 2,
                    y: 174,
                    maxWidth: w.width,
                    fill: I,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    children: _,
                  }),
                  (0, y.jsx)(`defs`, {
                    children: (0, y.jsx)(`clipPath`, {
                      id: `qt-prolongation-range-clip`,
                      children: (0, y.jsx)(`rect`, {
                        x: w.x,
                        y: w.y,
                        width: w.width,
                        height: w.height,
                        rx: w.height / 2,
                      }),
                    }),
                  }),
                  (0, y.jsxs)(`g`, {
                    clipPath: `url(#qt-prolongation-range-clip)`,
                    children: [
                      (0, y.jsx)(`rect`, {
                        x: w.x,
                        y: w.y,
                        width: d - w.x,
                        height: w.height,
                        fill: N,
                        className: `opacity-20 dark:opacity-30`,
                      }),
                      (0, y.jsx)(`rect`, {
                        x: d,
                        y: w.y,
                        width: u - d,
                        height: w.height,
                        fill: P,
                        className: `opacity-30 dark:opacity-40`,
                      }),
                      (0, y.jsx)(`rect`, {
                        x: u,
                        y: w.y,
                        width: w.x + w.width - u,
                        height: w.height,
                        fill: F,
                        className: `opacity-30 dark:opacity-40`,
                      }),
                    ],
                  }),
                  (0, y.jsx)(m, {
                    "data-qtc-element": `prolonged-threshold-guide`,
                    from: { x: d, y: w.y - 6 },
                    to: { x: d, y: w.y + w.height + 6 },
                    variant: `guideDashed`,
                    color: P,
                    opacity: 1,
                    strokeWidth: 1.2,
                    dashArray: `2 2`,
                  }),
                  (0, y.jsx)(m, {
                    "data-qtc-element": `marked-threshold-guide`,
                    from: { x: u, y: w.y - 6 },
                    to: { x: u, y: w.y + w.height + 6 },
                    variant: `guideDashed`,
                    color: F,
                    opacity: 1,
                    strokeWidth: 1.4,
                    dashArray: `2 2`,
                  }),
                  (0, y.jsx)(G, {
                    x: u + 4,
                    y: 184,
                    maxWidth: 44,
                    fill: F,
                    className: `text-xs font-semibold`,
                    textAnchor: `start`,
                    children: q(n, O),
                  }),
                  (0, y.jsx)(G, {
                    x: d - 4,
                    y: 184,
                    maxWidth: 44,
                    fill: P,
                    className: `text-xs font-semibold`,
                    textAnchor: `end`,
                    children: q(n, D),
                  }),
                  (0, y.jsx)(`circle`, {
                    "data-qtc-element": `range-marker`,
                    cx: l,
                    cy: w.y + w.height / 2,
                    r: 6,
                    fill: s,
                  }),
                  (0, y.jsx)(G, {
                    x: S.width / 2,
                    y: 238,
                    maxWidth: w.width,
                    fill: I,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    children: v,
                  }),
                  (0, y.jsx)(K, {
                    dataElement: `torsades-trace`,
                    points: ae,
                    color: a === `marked` ? F : M,
                    strokeWidth: a === `marked` ? 2.8 : 2.2,
                    transitionColor: !0,
                    className:
                      a === `marked`
                        ? `opacity-95`
                        : a === `prolonged`
                          ? `opacity-40 dark:opacity-50`
                          : `opacity-20 dark:opacity-30`,
                  }),
                ],
              }),
            });
      }));
  }))();
}
de();
export {
  se as QTProlongationV2Caption,
  ce as QTProlongationV2Controls,
  ue as QTProlongationV2Visualization,
};
//# sourceMappingURL=visualization-f7cd33c36136.js.map
