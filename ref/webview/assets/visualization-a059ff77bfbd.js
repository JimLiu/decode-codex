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
import {
  a as g,
  i as _,
  n as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as y, t as b } from "./type-8b177dd67695.js";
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
  q;
function J() {
  return (J = e(() => {
    (s(),
      (x = i()),
      n(),
      v(),
      m(),
      c(),
      b(),
      f(),
      (S = a()),
      (C = y.parameters.red),
      (w = y.parameters.green),
      (T = y.parameters.blue),
      (E = (e) => ({ baseMin: e.min, baseMax: e.max, step: 1 })),
      (D = E(C)),
      (O = E(w)),
      (k = E(T)),
      (A = [
        { id: `white`, red: C.max, green: w.max, blue: T.max },
        { id: `yellow`, red: C.max, green: w.max, blue: T.min },
        { id: `cyan`, red: C.min, green: w.max, blue: T.max },
        { id: `magenta`, red: C.max, green: w.min, blue: T.max },
        { id: `black`, red: C.min, green: w.min, blue: T.min },
      ]),
      (j = [A.slice(0, 3), A.slice(3)]),
      (M = {
        red: { cx: 148, cy: 92, r: 76 },
        green: { cx: 106, cy: 165, r: 76 },
        blue: { cx: 190, cy: 165, r: 76 },
      }),
      (N = [
        { label: `R`, left: `50%`, top: `18%` },
        { label: `G`, left: `22%`, top: `73%` },
        { label: `B`, left: `78%`, top: `73%` },
      ]),
      (P = `#080808`),
      (F = (e) => {
        let t = e / 255;
        return t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
      }),
      (I = (e, t, n) => {
        let r = 0.2126 * F(e) + 0.7152 * F(t) + 0.0722 * F(n);
        return (r + 0.05) / 0.05 >= 1.05 / (r + 0.05) ? `#000` : `#fff`;
      }),
      (L = (e, t) => Math.round(_(e, t))),
      (R = (e) => ({
        red: L(e.red, C),
        green: L(e.green, w),
        blue: L(e.blue, T),
      })),
      (z = ({ red: e, green: t, blue: n }) => `rgb(${e}, ${t}, ${n})`),
      (B = ({ red: e, green: t, blue: n }) => {
        let r = e === C.min,
          i = t === w.min,
          a = n === T.min,
          o = e === C.max,
          s = t === w.max,
          c = n === T.max;
        return r && i && a
          ? `black`
          : o && i && a
            ? `red`
            : r && s && a
              ? `green`
              : r && i && c
                ? `blue`
                : o && s && a
                  ? `yellow`
                  : r && s && c
                    ? `cyan`
                    : o && i && c
                      ? `magenta`
                      : o && s && c
                        ? `white`
                        : `mixed`;
      }),
      (V = (e, t) => {
        switch (B(t)) {
          case `white`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.white.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): all three full-intensity lights overlap to make white`,
              },
              t,
            );
          case `black`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.black.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): all lights are off, so no light is emitted: black`,
              },
              t,
            );
          case `red`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.red.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): only red light is on: red`,
              },
              t,
            );
          case `green`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.green.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): only green light is on: green`,
              },
              t,
            );
          case `blue`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.blue.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): only blue light is on: blue`,
              },
              t,
            );
          case `yellow`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.yellow.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): blue is off; red and green light overlap: yellow`,
              },
              t,
            );
          case `cyan`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.cyan.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): red is off; green and blue light overlap: cyan`,
              },
              t,
            );
          case `magenta`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.magenta.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): green is off; red and blue light overlap: magenta`,
              },
              t,
            );
          case `mixed`:
            return e.formatMessage(
              {
                id: `learningBlock.rgbAdditiveMixing.caption.mixed.fullPhrase`,
                defaultMessage: `RGB ({red, number}, {green, number}, {blue, number}): these light levels add in the overlap: a mixed color`,
              },
              t,
            );
        }
      }),
      (H = (e, t) => {
        switch (t) {
          case `white`:
            return e.formatMessage({
              id: `learningBlock.rgbAdditiveMixing.preset.white`,
              defaultMessage: `White`,
            });
          case `yellow`:
            return e.formatMessage({
              id: `learningBlock.rgbAdditiveMixing.preset.yellow`,
              defaultMessage: `Yellow`,
            });
          case `cyan`:
            return e.formatMessage({
              id: `learningBlock.rgbAdditiveMixing.preset.cyan`,
              defaultMessage: `Cyan`,
            });
          case `magenta`:
            return e.formatMessage({
              id: `learningBlock.rgbAdditiveMixing.preset.magenta`,
              defaultMessage: `Magenta`,
            });
          case `black`:
            return e.formatMessage({
              id: `learningBlock.rgbAdditiveMixing.preset.black`,
              defaultMessage: `Black`,
            });
        }
      }),
      (U = (e, t) =>
        e.red === t.red && e.green === t.green && e.blue === t.blue),
      (W = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = R(e);
        return (0, S.jsx)(d, {
          children: (0, S.jsx)(l, { children: V(t, n) }),
        });
      }),
      (G = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = p(a),
          c = (e, t) => {
            (0, x.startTransition)(() => {
              i(
                (n) => ({ ...n, [e]: t }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          l = g({
            allowed: C,
            control: D,
            onChange: (e) => c(`red`, e),
            options: { maxFractionDigits: 0 },
            value: e.red,
            valuesVersion: n,
          }),
          d = g({
            allowed: w,
            control: O,
            onChange: (e) => c(`green`, e),
            options: { maxFractionDigits: 0 },
            value: e.green,
            valuesVersion: n,
          }),
          f = g({
            allowed: T,
            control: k,
            onChange: (e) => c(`blue`, e),
            options: { maxFractionDigits: 0 },
            value: e.blue,
            valuesVersion: n,
          }),
          m = { red: l.safeValue, green: d.safeValue, blue: f.safeValue },
          _ = [
            {
              variable: `R`,
              ariaLabel: a.formatMessage({
                id: `learningBlock.rgbAdditiveMixing.redIntensity`,
                defaultMessage: `Red channel level`,
              }),
              ...l.inputSelectorProps,
              ...s,
            },
            {
              variable: `G`,
              ariaLabel: a.formatMessage({
                id: `learningBlock.rgbAdditiveMixing.greenIntensity`,
                defaultMessage: `Green channel level`,
              }),
              ...d.inputSelectorProps,
              ...s,
            },
            {
              variable: `B`,
              ariaLabel: a.formatMessage({
                id: `learningBlock.rgbAdditiveMixing.blueIntensity`,
                defaultMessage: `Blue channel level`,
              }),
              ...f.inputSelectorProps,
              ...s,
            },
          ];
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.rgbAdditiveMixing.controlsDescription`,
            defaultMessage: `Adjust the red, green, and blue channel levels from 0 to 255. Higher values add more of that color of light. When all three channels are zero, no light is emitted and the result is black.`,
          }),
          children: (0, S.jsxs)(`div`, {
            className: `flex max-w-full min-w-0 flex-col gap-3 overflow-hidden`,
            children: [
              (0, S.jsx)(`section`, { children: (0, S.jsx)(h, { inputs: _ }) }),
              (0, S.jsx)(`section`, {
                children: (0, S.jsx)(`div`, {
                  className: `flex flex-col gap-2`,
                  children: j.map((e, t) =>
                    (0, S.jsx)(
                      h,
                      {
                        inputs: [
                          {
                            min: -1,
                            max: e.length - 1,
                            step: 1,
                            value: e.findIndex((e) => U(m, e)),
                            options: e.map((e, t) => ({
                              value: t,
                              label: H(a, e.id),
                              ariaLabel: H(a, e.id),
                            })),
                            ariaLabel: a.formatMessage(
                              {
                                id: `learningBlock.rgbAdditiveMixing.presetAriaLabel`,
                                defaultMessage: `Color preset row {row}`,
                              },
                              { row: t + 1 },
                            ),
                            onChange: (t) => {
                              let n = e[t];
                              n &&
                                i(
                                  { red: n.red, green: n.green, blue: n.blue },
                                  o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                                );
                            },
                          },
                        ],
                      },
                      e.map((e) => e.id).join(`-`),
                    ),
                  ),
                }),
              }),
            ],
          }),
        });
      }),
      (K = ({ circle: e, fill: t, clipPath: n }) =>
        (0, S.jsx)(`circle`, { ...e, fill: t, clipPath: n })),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, x.useId)().replace(/:/g, ``),
          a = R(e),
          { red: o, green: s, blue: c } = a,
          l = z(a),
          u = `${i}-red`,
          d = `${i}-green`,
          f = `${i}-red-green`,
          p = n.formatMessage(
            {
              id: `learningBlock.rgbAdditiveMixing.visualDescription.fullPhrase`,
              defaultMessage: `Three overlapping red, green, and blue light beams on a dark field. Red is {red, number}, green is {green, number}, and blue is {blue, number}. {color, select, black {The combined center is black.} red {The combined center is red.} green {The combined center is green.} blue {The combined center is blue.} yellow {The combined center is yellow.} cyan {The combined center is cyan.} magenta {The combined center is magenta.} white {The combined center is white.} other {The combined center is a mixed color.}}`,
            },
            { red: o, green: s, blue: c, color: B(a) },
          ),
          m = t === `thumbnail`;
        return (0, S.jsx)(`div`, {
          className: `flex h-full w-full max-w-full min-w-0 items-center justify-center overflow-hidden px-4 pb-4 ${m ? `` : `learning-block-wide-safe-spacing`}`,
          children: (0, S.jsxs)(`div`, {
            className: `relative w-full max-w-full min-w-0 ${m ? `max-w-64` : `max-w-80`}`,
            children: [
              (0, S.jsxs)(`svg`, {
                role: `img`,
                "aria-label": p,
                viewBox: `0 0 296 256`,
                className: `block h-auto w-full`,
                children: [
                  (0, S.jsxs)(`defs`, {
                    children: [
                      (0, S.jsx)(`clipPath`, {
                        id: u,
                        children: (0, S.jsx)(`circle`, { ...M.red }),
                      }),
                      (0, S.jsx)(`clipPath`, {
                        id: d,
                        children: (0, S.jsx)(`circle`, { ...M.green }),
                      }),
                      (0, S.jsx)(`clipPath`, {
                        id: f,
                        children: (0, S.jsx)(`circle`, {
                          ...M.green,
                          clipPath: `url(#${u})`,
                        }),
                      }),
                    ],
                  }),
                  (0, S.jsx)(`rect`, {
                    x: `4`,
                    y: `4`,
                    width: `288`,
                    height: `248`,
                    rx: `24`,
                    fill: P,
                  }),
                  (0, S.jsx)(K, { circle: M.red, fill: `rgb(${o}, 0, 0)` }),
                  (0, S.jsx)(K, { circle: M.green, fill: `rgb(0, ${s}, 0)` }),
                  (0, S.jsx)(K, { circle: M.blue, fill: `rgb(0, 0, ${c})` }),
                  (0, S.jsx)(K, {
                    circle: M.green,
                    fill: `rgb(${o}, ${s}, 0)`,
                    clipPath: `url(#${u})`,
                  }),
                  (0, S.jsx)(K, {
                    circle: M.blue,
                    fill: `rgb(${o}, 0, ${c})`,
                    clipPath: `url(#${u})`,
                  }),
                  (0, S.jsx)(K, {
                    circle: M.blue,
                    fill: `rgb(0, ${s}, ${c})`,
                    clipPath: `url(#${d})`,
                  }),
                  (0, S.jsx)(K, {
                    circle: M.blue,
                    fill: l,
                    clipPath: `url(#${f})`,
                  }),
                ],
              }),
              N.map(({ label: e, left: t, top: n }) =>
                (0, S.jsx)(
                  `span`,
                  {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xs font-semibold`,
                    style: {
                      color:
                        e === `R`
                          ? I(o, 0, 0)
                          : e === `G`
                            ? I(0, s, 0)
                            : I(0, 0, c),
                      left: t,
                      top: n,
                    },
                    children: e,
                  },
                  e,
                ),
              ),
            ],
          }),
        });
      }));
  }))();
}
J();
export {
  W as RgbAdditiveMixingCaption,
  G as RgbAdditiveMixingControls,
  q as RgbAdditiveMixingVisualization,
};
//# sourceMappingURL=visualization-a059ff77bfbd.js.map
