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
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as ee, t as v } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as y, t as b } from "./type-7ff60fd7b3ba.js";
var x,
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
function te() {
  return (te = e(() => {
    (s(),
      (x = i()),
      n(),
      c(),
      m(),
      v(),
      g(),
      b(),
      f(),
      (S = a()),
      (C = y.parameters.celsius),
      (w = C.min),
      (T = C.max),
      (E = 1),
      (D = [-40, -20, 0, 20, 40, 60, 80, 100, 120]),
      (O = [
        { value: -40, key: `equal` },
        { value: 0, key: `freeze` },
        { value: 100, key: `boil` },
      ]),
      (k = 384),
      (A = 288),
      (j = 88),
      (M = 296),
      (N = 18),
      (P = 224),
      (F = 17),
      (I = 132),
      (L = 120),
      (R = 56),
      (z = 328),
      (B = `var(--learning-block-color-primary)`),
      (V = `var(--learning-block-color-companion)`),
      (H = (e, t, n) => Math.min(Math.max(e, t), n)),
      (U = (e) => (e * 9) / 5 + 32),
      (W = (e) => {
        let t = typeof e == `number` && Number.isFinite(e) ? e : C.defaultValue;
        return H(t, w, T);
      }),
      (G = (e) => 200 - ((W(e) - w) / (T - w)) * 128),
      (K = (e) => {
        let t = H((200 - e) / 128, 0, 1);
        return W(w + t * (T - w));
      }),
      (q = (e, t) =>
        t.formatNumber(Object.is(e, -0) ? 0 : e, {
          maximumFractionDigits: 0,
          useGrouping: !1,
        })),
      (J = ({
        children: e,
        className: t,
        color: n,
        dataRegion: r,
        height: i,
        locale: a,
        width: o,
        x: s,
        y: c,
      }) =>
        (0, S.jsx)(`foreignObject`, {
          x: s,
          y: c,
          width: o,
          height: i,
          "data-i18n-region": r,
          style: { overflow: `visible` },
          children: (0, S.jsx)(`div`, {
            lang: a,
            dir: `auto`,
            className: t,
            style: {
              alignItems: `center`,
              color: n,
              display: `flex`,
              height: `100%`,
              hyphens: `auto`,
              justifyContent: `center`,
              overflowWrap: `anywhere`,
              textAlign: `center`,
              textWrap: `balance`,
              width: `100%`,
            },
            children: e,
          }),
        })),
      (Y = ({
        active: e,
        isThumbnail: t,
        markerY: n,
        onPointerDown: r,
        scale: i,
        scaleColor: a,
        tubeX: o,
      }) =>
        (0, S.jsxs)(`g`, {
          "data-temperature-scale": i,
          children: [
            (0, S.jsx)(`rect`, {
              x: o - N / 2,
              y: 64,
              width: N,
              height: 152,
              rx: N / 2,
              fill: `var(--text-secondary)`,
              opacity: 0.9,
            }),
            (0, S.jsx)(`rect`, {
              x: o - N / 2 + 1.5,
              y: 65.5,
              width: 15,
              height: 149,
              rx: 15 / 2,
              fill: `var(--main-surface-primary)`,
            }),
            (0, S.jsx)(`rect`, {
              x: o - 4,
              y: n,
              width: 8,
              height: 200 - n + 24,
              rx: 4,
              fill: a,
            }),
            (0, S.jsx)(`circle`, {
              cx: o,
              cy: P,
              r: F,
              fill: `var(--text-secondary)`,
            }),
            (0, S.jsx)(`circle`, {
              cx: o,
              cy: P,
              r: 15.5,
              fill: `var(--main-surface-primary)`,
            }),
            (0, S.jsx)(`circle`, { cx: o, cy: P, r: 11, fill: a }),
            (0, S.jsx)(`circle`, {
              cx: o,
              cy: n,
              r: e ? 8 : 7,
              fill: `var(--main-surface-primary)`,
              stroke: a,
              strokeWidth: e ? 3 : 2.5,
            }),
            (0, S.jsx)(`circle`, { cx: o, cy: n, r: 3, fill: a }),
            t
              ? null
              : (0, S.jsx)(`rect`, {
                  "data-temperature-hit-strip": i,
                  x: o - 24,
                  y: 60,
                  width: 48,
                  height: 184,
                  rx: 24,
                  fill: `transparent`,
                  pointerEvents: `all`,
                  className: e ? `cursor-grabbing` : `cursor-ns-resize`,
                  style: { touchAction: `none` },
                  onPointerDown: r,
                }),
          ],
        })),
      (X = (e, t) => {
        switch (e) {
          case `equal`:
            return t.formatMessage({
              id: `learningBlock.fahrenheitCelsiusScale.equalScales`,
              defaultMessage: `Scales match`,
            });
          case `freeze`:
            return t.formatMessage({
              id: `learningBlock.fahrenheitCelsiusScale.waterFreezes`,
              defaultMessage: `Freezing point`,
            });
          case `boil`:
            return t.formatMessage({
              id: `learningBlock.fahrenheitCelsiusScale.waterBoils`,
              defaultMessage: `Boiling point at 1 atmosphere`,
            });
        }
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = W(e.celsius),
          a = U(i);
        return (0, S.jsx)(d, {
          children: (0, S.jsx)(l, {
            children: (0, S.jsx)(t, {
              id: `learningBlock.fahrenheitCelsiusScale.caption`,
              defaultMessage: `{celsius} °C corresponds to {fahrenheit} °F.`,
              values: { celsius: q(i, n), fahrenheit: q(a, n) },
            }),
          }),
        });
      }),
      (Q = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          s = W(e.celsius),
          c = U(s),
          l = q(s, i),
          d = q(c, i),
          f = (e) => {
            (0, x.startTransition)(() => {
              n(
                { celsius: W(e) },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.fahrenheitCelsiusScale.controlsDescription`,
            defaultMessage: `Move the temperature slider, choose a landmark, or drag the marker. The current temperature is {celsiusCount, plural, one {{celsius} degree Celsius} other {{celsius} degrees Celsius}}, equivalent to {fahrenheitCount, plural, one {{fahrenheit} degree Fahrenheit} other {{fahrenheit} degrees Fahrenheit}}.`,
            values: {
              celsiusCount: Number(s.toFixed(0)),
              celsius: l,
              fahrenheitCount: Number(c.toFixed(0)),
              fahrenheit: d,
            },
          }),
          children: (0, S.jsxs)(`div`, {
            className: `grid gap-2`,
            children: [
              (0, S.jsx)(h, {
                inputs: [
                  {
                    variable: i.formatMessage({
                      id: `learningBlock.fahrenheitCelsiusScale.temperature`,
                      defaultMessage: `Temperature`,
                    }),
                    variableFormat: `text`,
                    unit: `°C`,
                    min: w,
                    max: T,
                    step: E,
                    value: s,
                    ...a,
                    formatValueForInput: (e) => q(e, i),
                    ariaValueText: i.formatMessage(
                      {
                        id: `learningBlock.fahrenheitCelsiusScale.sliderValue`,
                        defaultMessage: `{celsiusCount, plural, one {{celsius} degree Celsius} other {{celsius} degrees Celsius}}, equivalent to {fahrenheitCount, plural, one {{fahrenheit} degree Fahrenheit} other {{fahrenheit} degrees Fahrenheit}}`,
                      },
                      {
                        celsiusCount: Number(s.toFixed(0)),
                        celsius: l,
                        fahrenheitCount: Number(c.toFixed(0)),
                        fahrenheit: d,
                      },
                    ),
                    onChange: f,
                  },
                ],
              }),
              (0, S.jsx)(h, {
                inputs: [
                  {
                    variable: i.formatMessage({
                      id: `learningBlock.fahrenheitCelsiusScale.landmarks`,
                      defaultMessage: `Landmarks`,
                    }),
                    variableFormat: `text`,
                    min: w,
                    max: T,
                    step: E,
                    value: s,
                    options: O.map((e) => {
                      let t = q(e.value, i);
                      return {
                        value: e.value,
                        label: i.formatMessage(
                          {
                            id: `learningBlock.fahrenheitCelsiusScale.celsiusValueShort`,
                            defaultMessage: `{value}°C`,
                          },
                          { value: t },
                        ),
                        ariaLabel: i.formatMessage(
                          {
                            id: `learningBlock.fahrenheitCelsiusScale.landmarkOption`,
                            defaultMessage: `{landmark}, {valueCount, plural, one {{value} degree Celsius} other {{value} degrees Celsius}}`,
                          },
                          {
                            landmark: X(e.key, i),
                            valueCount: Number(e.value.toFixed(0)),
                            value: t,
                          },
                        ),
                      };
                    }),
                    onChange: f,
                  },
                ],
              }),
            ],
          }),
        });
      }),
      ($ = ({ values: e, setValues: t, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = (0, x.useRef)(null),
          s = W(e.celsius),
          c = U(s),
          l = q(s, i),
          u = q(c, i),
          d = G(s),
          f = n === `thumbnail`,
          p = i.formatMessage({
            id: `learningBlock.fahrenheitCelsiusScale.celsius`,
            defaultMessage: `Celsius`,
          }),
          m = i.formatMessage({
            id: `learningBlock.fahrenheitCelsiusScale.fahrenheit`,
            defaultMessage: `Fahrenheit`,
          }),
          h = i.formatMessage(
            {
              id: `learningBlock.fahrenheitCelsiusScale.boilingPoint`,
              defaultMessage: `Boiling point ({pressure})`,
            },
            { pressure: `1 atm` },
          ),
          g = i.formatMessage(
            {
              id: `learningBlock.fahrenheitCelsiusScale.celsiusValue`,
              defaultMessage: `{value} °C`,
            },
            { value: l },
          ),
          v = i.formatMessage(
            {
              id: `learningBlock.fahrenheitCelsiusScale.fahrenheitValue`,
              defaultMessage: `{value} °F`,
            },
            { value: u },
          ),
          y = i.formatMessage(
            {
              id: `learningBlock.fahrenheitCelsiusScale.visualizationDescription`,
              defaultMessage: `Aligned Celsius and Fahrenheit thermometer scales. The marker is at {celsiusCount, plural, one {{celsius} degree Celsius} other {{celsius} degrees Celsius}} and {fahrenheitCount, plural, one {{fahrenheit} degree Fahrenheit} other {{fahrenheit} degrees Fahrenheit}}. Drag the marker up or down to compare temperatures.`,
            },
            {
              celsiusCount: Number(s.toFixed(0)),
              celsius: l,
              fahrenheitCount: Number(c.toFixed(0)),
              fahrenheit: u,
            },
          ),
          b = ee({
            elementRef: a,
            disabled: f,
            shouldThrottle: () => !1,
            onDrag: ({ bounds: e, clientY: n }) => {
              let r = ((n - e.top) / e.height) * A,
                i = K(r);
              i !== s &&
                t({ celsius: i }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
            },
          }),
          C = (e) => (t) => {
            b.startDrag(e, t);
          };
        return (0, S.jsx)(`div`, {
          className: `flex h-full min-h-0 w-full min-w-0 items-center justify-center ${f ? `p-3` : `p-6`}`,
          children: (0, S.jsxs)(`svg`, {
            ref: a,
            viewBox: `0 0 ${k} ${A}`,
            role: `img`,
            "aria-label": y,
            className: `h-auto max-h-full w-full max-w-full select-none`,
            onPointerMove: b.handlePointerMove,
            onPointerUp: b.handlePointerEnd,
            onPointerCancel: b.handlePointerEnd,
            children: [
              (0, S.jsx)(J, {
                x: 24,
                y: 0,
                width: 128,
                height: 20,
                locale: i.locale,
                dataRegion: `celsius-heading`,
                className: `text-xs font-semibold`,
                color: B,
                children: p,
              }),
              (0, S.jsx)(J, {
                x: 24,
                y: 20,
                width: 128,
                height: 36,
                locale: i.locale,
                dataRegion: `celsius-value`,
                className: `text-lg`,
                color: `var(--text-primary)`,
                children: g,
              }),
              (0, S.jsx)(J, {
                x: 232,
                y: 0,
                width: 128,
                height: 20,
                locale: i.locale,
                dataRegion: `fahrenheit-heading`,
                className: `text-xs font-semibold`,
                color: V,
                children: m,
              }),
              (0, S.jsx)(J, {
                x: 232,
                y: 20,
                width: 128,
                height: 36,
                locale: i.locale,
                dataRegion: `fahrenheit-value`,
                className: `text-lg`,
                color: `var(--text-primary)`,
                children: v,
              }),
              O.map((e) => {
                let t = G(e.value);
                return (0, S.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, S.jsx)(_, {
                        from: { x: 101, y: t },
                        to: { x: 124, y: t },
                        variant: `guideDashed`,
                        color: `var(--text-secondary)`,
                        dashArray: `3 4`,
                        opacity: 0.45,
                      }),
                      (0, S.jsx)(_, {
                        from: { x: 260, y: t },
                        to: { x: M - N / 2 - 4, y: t },
                        variant: `guideDashed`,
                        color: `var(--text-secondary)`,
                        dashArray: `3 4`,
                        opacity: 0.45,
                      }),
                      f
                        ? null
                        : (0, S.jsx)(J, {
                            x: I,
                            y: t - 14,
                            width: L,
                            height: 28,
                            locale: i.locale,
                            dataRegion: `${e.key}-landmark`,
                            className:
                              e.key === `equal`
                                ? `text-xs font-semibold`
                                : `text-xs`,
                            color:
                              e.key === `equal`
                                ? `var(--text-primary)`
                                : `var(--text-secondary)`,
                            children: e.key === `boil` ? h : X(e.key, i),
                          }),
                    ],
                  },
                  e.key,
                );
              }),
              D.map((e) => {
                let t = G(e),
                  n = e === -40 || e === 0 || e === 100;
                return f && !n
                  ? null
                  : (0, S.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, S.jsx)(_, {
                            from: { x: j - N / 2 - (n ? 14 : 8), y: t },
                            to: { x: j - N / 2, y: t },
                            variant: `solidAccent`,
                            color: B,
                            strokeWidth: n ? 2 : 1.2,
                          }),
                          (0, S.jsx)(`text`, {
                            x: R,
                            y: t,
                            textAnchor: `end`,
                            dominantBaseline: `middle`,
                            className: n ? `text-xs font-semibold` : `text-xs`,
                            fill: n ? B : `var(--text-secondary)`,
                            children: i.formatMessage(
                              {
                                id: `learningBlock.fahrenheitCelsiusScale.degreeTick`,
                                defaultMessage: `{value}°`,
                              },
                              { value: q(e, i) },
                            ),
                          }),
                          (0, S.jsx)(_, {
                            from: { x: 305, y: t },
                            to: { x: 305 + (n ? 14 : 8), y: t },
                            variant: `solidAccent`,
                            color: V,
                            strokeWidth: n ? 2 : 1.2,
                          }),
                          (0, S.jsx)(`text`, {
                            x: z,
                            y: t,
                            textAnchor: `start`,
                            dominantBaseline: `middle`,
                            className: n ? `text-xs font-semibold` : `text-xs`,
                            fill: n ? V : `var(--text-secondary)`,
                            children: i.formatMessage(
                              {
                                id: `learningBlock.fahrenheitCelsiusScale.degreeTick`,
                                defaultMessage: `{value}°`,
                              },
                              { value: q(U(e), i) },
                            ),
                          }),
                        ],
                      },
                      e,
                    );
              }),
              (0, S.jsx)(Y, {
                active: b.activeTarget === `celsius`,
                isThumbnail: f,
                markerY: d,
                onPointerDown: C(`celsius`),
                scale: `celsius`,
                scaleColor: B,
                tubeX: j,
              }),
              (0, S.jsx)(Y, {
                active: b.activeTarget === `fahrenheit`,
                isThumbnail: f,
                markerY: d,
                onPointerDown: C(`fahrenheit`),
                scale: `fahrenheit`,
                scaleColor: V,
                tubeX: M,
              }),
            ],
          }),
        });
      }));
  }))();
}
te();
export {
  Z as FahrenheitCelsiusScaleCaption,
  Q as FahrenheitCelsiusScaleControls,
  $ as FahrenheitCelsiusScaleVisualization,
};
//# sourceMappingURL=visualization-d8a1c71ffe5d.js.map
