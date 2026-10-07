import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, t as c } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as y,
  i as b,
  n as x,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, t as ee } from "./learning-block-image-icon-22e99e57012f.js";
import { n as C, t as te } from "./type-33538976a327.js";
var ne;
function re() {
  return (re = e(() => {
    ne =
      `` +
      new URL(
        `image-icon-heart-v1@3x-2272e3ed9cbf.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var ie;
function ae() {
  return (ae = e(() => {
    (re(), (ie = { heart: { colorMode: `semantic`, source: ne } }));
  }))();
}
var w,
  T,
  E,
  D,
  oe,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  se,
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
  ce,
  X,
  le,
  Z,
  Q,
  ue,
  de,
  fe,
  $,
  pe,
  me;
function he() {
  return (he = e(() => {
    (u(),
      (w = a()),
      r(),
      x(),
      d(),
      h(),
      S(),
      _(),
      s(),
      ae(),
      te(),
      (T = o()),
      (E = C.parameters.heartRateBeatsPerMinute),
      (D = C.parameters.strokeVolumeMilliliters),
      (oe = { baseMin: E.min, baseMax: E.max, step: 5 }),
      (O = { baseMin: D.min, baseMax: D.max, step: 5 }),
      (k = { width: 360, height: 248 }),
      (A = { x: 80, y: 128 }),
      (j = { x: 264, y: 24, width: 48, height: 152, radius: 8 }),
      (M = 96),
      (N = 256),
      (P = 112),
      (F = 160),
      (I = j.x),
      (se = 184),
      (L = j.x + j.width / 2),
      (R = `HR`),
      (z = `SV`),
      (B = `CO`),
      (V = `bpm`),
      (H = `mL/beat`),
      (U = `L/min`),
      (W = 0.05),
      (G = t({
        heartRate: {
          id: `learningBlock.cardiacOutputProduct.heartRateVisibleTerm`,
          defaultMessage: `Heart rate`,
        },
        strokeVolume: {
          id: `learningBlock.cardiacOutputProduct.strokeVolumeVisibleTerm`,
          defaultMessage: `Stroke volume`,
        },
        cardiacOutput: {
          id: `learningBlock.cardiacOutputProduct.cardiacOutputVisibleTerm`,
          defaultMessage: `Cardiac output`,
        },
        heartRateControl: {
          id: `learningBlock.cardiacOutputProduct.heartRateVisibleControlLabel`,
          defaultMessage: `Heart rate (HR)`,
        },
        strokeVolumeControl: {
          id: `learningBlock.cardiacOutputProduct.strokeVolumeVisibleControlLabel`,
          defaultMessage: `Stroke volume (SV)`,
        },
      })),
      (K = (E.max * D.max) / 1e3),
      (q = Math.ceil(K)),
      (J = `var(--red-400, #fa423e)`),
      (Y = `var(--red-600, #d71920)`),
      (ce = `var(--text-secondary, #5d5d5d)`),
      (X = (e, t, n) => Math.min(Math.max(e, t), n)),
      (le = (e) => {
        let t = X(e, D.min, D.max),
          n = Math.sqrt(t / D.min);
        return { radiusX: 8 * n, radiusY: 4 * n };
      }),
      (Z = (e) => {
        let t = b(e.heartRateBeatsPerMinute, E),
          n = b(e.strokeVolumeMilliliters, D),
          r = t * n;
        return {
          heartRateBeatsPerMinute: t,
          strokeVolumeMilliliters: n,
          cardiacOutputMlPerMin: r,
          cardiacOutputLPerMin: r / 1e3,
        };
      }),
      (Q = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (ue = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = Z(e),
          r = Q(t, n.heartRateBeatsPerMinute),
          a = Q(t, n.strokeVolumeMilliliters),
          o = t.formatNumber(n.cardiacOutputLPerMin, {
            maximumFractionDigits: n.cardiacOutputLPerMin < 10 ? 2 : 1,
          });
        return (0, T.jsx)(m, {
          children: (0, T.jsx)(f, {
            format: `katex`,
            content: `CO=${r}\\times${a}=${o}\\,\\mathrm{L/min}`,
          }),
        });
      }),
      (de = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let a = i(),
          o = Z(e),
          { inputSelectorProps: s } = y({
            allowed: E,
            control: oe,
            onChange: (t) => {
              (0, w.startTransition)(() => {
                r(
                  { ...e, heartRateBeatsPerMinute: t },
                  l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: o.heartRateBeatsPerMinute,
            valuesVersion: t,
          }),
          { inputSelectorProps: c } = y({
            allowed: D,
            control: O,
            onChange: (t) => {
              (0, w.startTransition)(() => {
                r(
                  { ...e, strokeVolumeMilliliters: t },
                  l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: o.strokeVolumeMilliliters,
            valuesVersion: t,
          }),
          u = a.formatMessage({
            id: `learningBlock.cardiacOutputProduct.heartRateControlLabel`,
            defaultMessage: `Heart rate`,
          }),
          d = a.formatMessage({
            id: `learningBlock.cardiacOutputProduct.strokeVolumeControlLabel`,
            defaultMessage: `Stroke volume`,
          }),
          f = a.formatMessage(
            {
              id: `learningBlock.cardiacOutputProduct.heartRateValue`,
              defaultMessage: `{value} {unit}`,
            },
            { value: Q(a, o.heartRateBeatsPerMinute), unit: V },
          ),
          m = a.formatMessage(
            {
              id: `learningBlock.cardiacOutputProduct.strokeVolumeValue`,
              defaultMessage: `{value} {unit}`,
            },
            { value: Q(a, o.strokeVolumeMilliliters), unit: H },
          ),
          h = a.formatMessage(G.heartRateControl),
          _ = a.formatMessage(G.strokeVolumeControl);
        return (0, T.jsx)(p, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.cardiacOutputProduct.controlsDescription`,
            defaultMessage: `Adjust heart rate ({heartRateSymbol}) and stroke volume ({strokeVolumeSymbol}). The heart pulse and cardiac output ({cardiacOutputSymbol}) update.`,
            values: {
              heartRateSymbol: R,
              strokeVolumeSymbol: z,
              cardiacOutputSymbol: B,
            },
          }),
          children: (0, T.jsx)(g, {
            inputs: [
              {
                ...s,
                variable: h,
                unit: V,
                displayValue: s.value,
                ariaLabel: u,
                ariaValueText: f,
              },
              {
                ...c,
                variable: _,
                unit: H,
                displayValue: c.value,
                ariaLabel: d,
                ariaValueText: m,
              },
            ],
          }),
        });
      }),
      (fe = ({ value: e }) => {
        let t = j.y + j.height - (e / q) * j.height;
        return (0, T.jsx)(v, {
          from: { x: j.x + j.width - (e % 10 == 0 ? 8 : 4), y: t },
          to: { x: j.x + j.width, y: t },
          variant: `solidNeutral`,
          color: ce,
          opacity: 0.55,
        });
      }),
      ($ = ({
        children: e,
        x: t,
        y: n,
        width: r = 64,
        secondary: i = !1,
        strong: a = !1,
      }) =>
        (0, T.jsx)(`foreignObject`, {
          x: t - r / 2,
          y: n - 8,
          width: r,
          height: 20,
          children: (0, T.jsx)(`div`, {
            className: `flex w-full justify-center text-xs ${a ? `font-semibold` : ``} ${i ? `text-token-text-secondary` : `text-token-text-primary`}`,
            dir: `auto`,
            children: e,
          }),
        })),
      (pe = ({
        ariaLabel: e,
        cardiacOutputValue: t,
        cardiacOutputVisibleTerm: n,
        fillHeight: r,
        fillY: i,
        heartRateVisibleTerm: a,
        isThumbnail: o,
        progress: s,
        pulseRadiusX: c,
        pulseRadiusY: l,
        strokeVolumeVisibleTerm: u,
      }) => {
        "use forget";
        let d = (0, w.useId)().replace(/:/g, ``),
          f = F + (I - F) * X(s, 0, 1),
          p = o ? 1 : 1 + Math.sin(s * Math.PI * 2) * 0.035;
        return (0, T.jsx)(`div`, {
          className: `relative flex h-full w-full items-center justify-center p-3`,
          children: (0, T.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${k.width} ${k.height}`,
            role: `img`,
            "aria-label": e,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, T.jsx)(`defs`, {
                children: (0, T.jsx)(`clipPath`, {
                  id: d,
                  children: (0, T.jsx)(`rect`, {
                    x: j.x,
                    y: j.y,
                    width: j.width,
                    height: j.height,
                    rx: j.radius,
                  }),
                }),
              }),
              (0, T.jsx)(`path`, {
                "data-cardiac-output-element": `blood-flow-path`,
                d: `M96 96 C92 72 96 48 112 40 C128 32 144 40 144 56 C144 72 136 80 144 88 C148 92 152 96 160 96 H248 C${N} ${M} ${N} 104 ${N} ${P} H${j.x}`,
                fill: `none`,
                stroke: J,
                strokeWidth: 8,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
              }),
              (0, T.jsx)(`g`, {
                transform: `translate(${A.x} ${A.y}) scale(${p}) translate(${-A.x} ${-A.y})`,
                children: o
                  ? (0, T.jsx)(`path`, {
                      d: `M80 192 C48 176 32 152 32 120 C32 96 48 80 64 80 C72 80 80 88 80 104 C88 88 96 80 104 80 C120 80 128 96 128 120 C128 152 112 176 80 192 Z`,
                      fill: J,
                      stroke: Y,
                      strokeWidth: 2,
                      strokeLinejoin: `round`,
                    })
                  : (0, T.jsx)(ee, {
                      asset: ie.heart,
                      x: 24,
                      y: 70,
                      width: 112,
                      height: 124,
                    }),
              }),
              (0, T.jsx)(`ellipse`, {
                "data-cardiac-output-element": `stroke-volume-pulse`,
                cx: f,
                cy: M,
                rx: c,
                ry: l,
                fill: J,
                stroke: Y,
                strokeWidth: 1.5,
              }),
              (0, T.jsx)(`path`, {
                "data-cardiac-output-element": `collection-outline`,
                d: `M ${j.x + j.radius} ${j.y}
            H ${j.x + j.width - j.radius}
            A ${j.radius} ${j.radius} 0 0 1 ${j.x + j.width} ${j.y + j.radius}
            V ${j.y + j.height - j.radius}
            A ${j.radius} ${j.radius} 0 0 1 ${j.x + j.width - j.radius} ${j.y + j.height}
            H ${j.x + j.radius}
            A ${j.radius} ${j.radius} 0 0 1 ${j.x} ${j.y + j.height - j.radius}
            V 120
            M ${j.x} 104
            V ${j.y + j.radius}
            A ${j.radius} ${j.radius} 0 0 1 ${j.x + j.radius} ${j.y}`,
                fill: `none`,
                stroke: Y,
                strokeWidth: 2,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                opacity: 0.65,
              }),
              (0, T.jsx)(`g`, {
                clipPath: `url(#${d})`,
                children: (0, T.jsx)(`rect`, {
                  x: j.x,
                  y: i,
                  width: j.width,
                  height: r,
                  fill: J,
                  style: { transition: `height 180ms ease, y 180ms ease` },
                }),
              }),
              [0, 5, 10, 15, 20].map((e) => (0, T.jsx)(fe, { value: e }, e)),
              o
                ? null
                : (0, T.jsxs)(T.Fragment, {
                    children: [
                      (0, T.jsx)($, {
                        x: A.x,
                        y: 206,
                        width: 96,
                        secondary: !0,
                        children: a,
                      }),
                      (0, T.jsx)($, {
                        x: se,
                        y: 206,
                        width: 96,
                        secondary: !0,
                        children: u,
                      }),
                      (0, T.jsx)($, {
                        x: L,
                        y: 206,
                        width: 96,
                        secondary: !0,
                        children: n,
                      }),
                      (0, T.jsx)($, {
                        x: L,
                        y: 222,
                        width: 80,
                        secondary: !0,
                        strong: !0,
                        children: t,
                      }),
                      (0, T.jsx)($, {
                        x: 334,
                        y: 37,
                        width: 28,
                        secondary: !0,
                        children: `20`,
                      }),
                      (0, T.jsx)($, {
                        x: 334,
                        y: 100,
                        width: 28,
                        secondary: !0,
                        children: `10`,
                      }),
                      (0, T.jsx)($, {
                        x: 334,
                        y: 164,
                        width: 28,
                        secondary: !0,
                        children: `0`,
                      }),
                      (0, T.jsx)($, {
                        x: 338,
                        y: 65,
                        width: 44,
                        secondary: !0,
                        children: U,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }),
      (me = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = (0, w.useDeferredValue)(e),
          a = Z(r),
          o = t === `thumbnail`,
          s = 60 / a.heartRateBeatsPerMinute,
          { radiusX: l, radiusY: u } = le(a.strokeVolumeMilliliters),
          d = X(a.cardiacOutputLPerMin / q, 0, 1),
          f = j.height * d,
          p = j.y + j.height - f,
          m = Q(n, a.heartRateBeatsPerMinute),
          h = Q(n, a.strokeVolumeMilliliters),
          g = n.formatNumber(a.cardiacOutputLPerMin, {
            maximumFractionDigits: a.cardiacOutputLPerMin < 10 ? 2 : 1,
          }),
          _ = `${g} ${U}`,
          v = n.formatMessage(G.heartRate),
          y = n.formatMessage(G.strokeVolume),
          b = n.formatMessage(G.cardiacOutput),
          x = n.formatMessage(
            {
              id: `learningBlock.cardiacOutputProduct.visualizationDescription`,
              defaultMessage: `Heart rate ({heartRateSymbol}) is {heartRateBeatsPerMinute} {heartRateUnit}, stroke volume ({strokeVolumeSymbol}) is {strokeVolumeMilliliters} {strokeVolumeUnit}, and cardiac output ({cardiacOutputSymbol}) is {cardiacOutput} {cardiacOutputUnit}.`,
            },
            {
              heartRateSymbol: R,
              heartRateBeatsPerMinute: m,
              heartRateUnit: V,
              strokeVolumeSymbol: z,
              strokeVolumeMilliliters: h,
              strokeVolumeUnit: H,
              cardiacOutputSymbol: B,
              cardiacOutput: g,
              cardiacOutputUnit: U,
            },
          ),
          S = (e) =>
            (0, T.jsx)(pe, {
              ariaLabel: x,
              cardiacOutputValue: _,
              cardiacOutputVisibleTerm: b,
              fillHeight: f,
              fillY: p,
              heartRateVisibleTerm: v,
              isThumbnail: o,
              progress: e,
              pulseRadiusX: l,
              pulseRadiusY: u,
              strokeVolumeVisibleTerm: y,
            });
        return o
          ? S(0.75)
          : (0, T.jsx)(c, {
              durationSeconds: s,
              timeStepSeconds: W,
              ariaLabel: n.formatMessage({
                id: `learningBlock.cardiacOutputProduct.animationControlsLabel`,
                defaultMessage: `Cardiac output pulse animation controls`,
              }),
              controlPosition: `bottom-end`,
              children: ({ progress: e }) => S(e),
            });
      }));
  }))();
}
he();
export {
  ue as CardiacOutputProductCaption,
  de as CardiacOutputProductControls,
  me as CardiacOutputProductVisualization,
};
//# sourceMappingURL=visualization-580692bb0ce6.js.map
