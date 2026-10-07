import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, i as _, n as v, r as y } from "./model-cdb21fd8d79e.js";
var b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      _(),
      (b = a()),
      (x = t({
        precisionControl: {
          id: `learningBlock.ieee754.precisionControl`,
          defaultMessage: `Floating-point precision`,
        },
        singlePrecision: {
          id: `learningBlock.ieee754.singlePrecision`,
          defaultMessage: `32-bit`,
        },
        doublePrecision: {
          id: `learningBlock.ieee754.doublePrecision`,
          defaultMessage: `64-bit`,
        },
        exampleControl: {
          id: `learningBlock.ieee754.exampleControl`,
          defaultMessage: `Floating-point example`,
        },
        positiveNormal: {
          id: `learningBlock.ieee754.positiveNormal`,
          defaultMessage: `Positive normal`,
        },
        smallNormal: {
          id: `learningBlock.ieee754.smallNormal`,
          defaultMessage: `Positive normal`,
        },
        negativeNormal: {
          id: `learningBlock.ieee754.negativeNormal`,
          defaultMessage: `Negative normal`,
        },
        negativeSmallNormal: {
          id: `learningBlock.ieee754.negativeSmallNormal`,
          defaultMessage: `Negative normal`,
        },
        negativeSubnormalExample: {
          id: `learningBlock.ieee754.negativeSubnormalExample`,
          defaultMessage: `Negative subnormal`,
        },
        subnormalExample: {
          id: `learningBlock.ieee754.subnormalExample`,
          defaultMessage: `Smallest subnormal`,
        },
        negativeZero: {
          id: `learningBlock.ieee754.negativeZero`,
          defaultMessage: `Negative zero`,
        },
        negativeInfinity: {
          id: `learningBlock.ieee754.negativeInfinity`,
          defaultMessage: `Negative infinity`,
        },
        positiveInfinity: {
          id: `learningBlock.ieee754.positiveInfinity`,
          defaultMessage: `Positive infinity`,
        },
        notANumber: {
          id: `learningBlock.ieee754.notANumber`,
          defaultMessage: `Not a number`,
        },
        signField: {
          id: `learningBlock.ieee754.signField`,
          defaultMessage: `Sign`,
        },
        exponentField: {
          id: `learningBlock.ieee754.exponentField`,
          defaultMessage: `Exponent`,
        },
        fractionField: {
          id: `learningBlock.ieee754.fractionField`,
          defaultMessage: `Fraction`,
        },
        biasLabel: {
          id: `learningBlock.ieee754.biasLabel`,
          defaultMessage: `bias = {bias}`,
        },
        bitCount: {
          id: `learningBlock.ieee754.bitCount`,
          defaultMessage: `{count, plural, one {# bit} other {# bits}}`,
        },
        normalClass: {
          id: `learningBlock.ieee754.normalClass`,
          defaultMessage: `Normal`,
        },
        subnormalClass: {
          id: `learningBlock.ieee754.subnormalClass`,
          defaultMessage: `Subnormal`,
        },
        zeroClass: {
          id: `learningBlock.ieee754.zeroClass`,
          defaultMessage: `Zero`,
        },
        infinityClass: {
          id: `learningBlock.ieee754.infinityClass`,
          defaultMessage: `Infinity`,
        },
        nanClass: {
          id: `learningBlock.ieee754.nanClass`,
          defaultMessage: `NaN`,
        },
        unavailable: {
          id: `learningBlock.ieee754.unavailable`,
          defaultMessage: `not applicable`,
        },
      })),
      (S = {
        "negative-normal": x.negativeNormal,
        "negative-small-normal": x.negativeSmallNormal,
        "negative-subnormal": x.negativeSubnormalExample,
        "negative-zero": x.negativeZero,
        subnormal: x.subnormalExample,
        "small-normal": x.smallNormal,
        "positive-normal": x.positiveNormal,
        "positive-infinity": x.positiveInfinity,
        nan: x.notANumber,
      }),
      (C = {
        normal: x.normalClass,
        subnormal: x.subnormalClass,
        zero: x.zeroClass,
        infinity: x.infinityClass,
        nan: x.nanClass,
      }),
      (w = (e, t) =>
        Number.isNaN(t)
          ? `NaN`
          : t === 1 / 0
            ? `+∞`
            : t === -1 / 0
              ? `−∞`
              : Object.is(t, -0)
                ? `-0`
                : e.formatNumber(t, {
                    ...(t !== 0 && Math.abs(t) < 1e-5
                      ? { notation: `scientific`, maximumSignificantDigits: 4 }
                      : { maximumFractionDigits: 6 }),
                    useGrouping: !1,
                  })),
      (T = (e, t) => {
        if (t.classification === `nan`) return `\\operatorname{NaN}`;
        if (t.classification === `infinity`)
          return t.signBit === `1` ? `-\\infty` : `+\\infty`;
        if (Object.is(t.value, -0)) return `-0`;
        let n = w(e, t.value),
          r = n.match(/^(.+)E([+-]?\d+)$/);
        return r ? `${r[1]}\\times10^{${r[2]}}` : n;
      }),
      (E = (e, t = 4) =>
        Array.from({ length: Math.ceil(e.length / t) }, (n, r) =>
          e.slice(r * t, r * t + t),
        )),
      (D = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = y(e),
          r = n.unbiasedExponent;
        if (n.classification === `normal` && r != null) {
          let e = n.signBit === `1` ? `-` : ``;
          return (0, b.jsxs)(d, {
            reserveLines: 3,
            children: [
              (0, b.jsx)(l, {
                format: `katex`,
                content: `${T(t, n)}_{10}=${e}${n.binaryMagnitude}_2`,
              }),
              (0, b.jsx)(l, {
                format: `katex`,
                content: `(-1)^{${n.signBit}}\\times1.${n.normalizedFraction}_2\\times2^{${r}}`,
              }),
              (0, b.jsx)(l, {
                format: `katex`,
                content: `\\mathord{${r}=E-${n.format.bias}}`,
              }),
              (0, b.jsx)(l, {
                format: `katex`,
                content: `\\mathord{E=${n.storedExponent}=(${n.exponentBits})_2}`,
              }),
            ],
          });
        }
        if (n.classification === `subnormal`) {
          let e = n.signBit === `1` ? `-` : ``;
          return (0, b.jsxs)(d, {
            reserveLines: 3,
            children: [
              (0, b.jsx)(l, {
                format: `katex`,
                content: `${T(t, n)}_{10}=${e}0.00\\ldots001_2`,
              }),
              (0, b.jsx)(l, {
                format: `katex`,
                content: `(-1)^{${n.signBit}}\\times0.00\\ldots001_2\\times2^{${r}}`,
              }),
              (0, b.jsx)(l, {
                format: `katex`,
                content: `\\mathord{${r}=1-${n.format.bias}}`,
              }),
              (0, b.jsx)(l, {
                format: `katex`,
                content: `\\mathord{E=0=(${n.exponentBits})_2}`,
              }),
            ],
          });
        }
        if (n.classification === `zero`) {
          let e = n.signBit === `1` ? `-` : ``;
          return (0, b.jsxs)(d, {
            reserveLines: 3,
            children: [
              (0, b.jsx)(l, { format: `katex`, content: `${e}0_{10}=${e}0_2` }),
              (0, b.jsx)(l, {
                format: `katex`,
                content: `(-1)^{${n.signBit}}\\times0.0_2`,
              }),
              (0, b.jsx)(l, {
                format: `katex`,
                content: `\\mathord{E=0=(${n.exponentBits})_2}`,
              }),
            ],
          });
        }
        let a =
            n.classification === `infinity`
              ? `(-1)^{${n.signBit}}\\times\\infty`
              : `\\operatorname{NaN}`,
          o = n.classification === `infinity` ? `f=0` : `f\\ne0`;
        return (0, b.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, b.jsx)(l, { format: `katex`, content: T(t, n) }),
            (0, b.jsx)(l, { format: `katex`, content: a }),
            (0, b.jsx)(l, { format: `katex`, content: `\\mathord{${o}}` }),
            (0, b.jsx)(l, {
              format: `katex`,
              content: `\\mathord{E=${n.storedExponent}=(${n.exponentBits})_2}`,
            }),
          ],
        });
      }),
      (O = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = y(e),
          s = p([
            { value: 0, label: r.formatMessage(x.singlePrecision) },
            { value: 1, label: r.formatMessage(x.doublePrecision) },
          ]),
          c = r.formatMessage(S[a.example]);
        return (0, b.jsx)(u, {
          screenReaderContent: (0, b.jsx)(n, {
            id: `learningBlock.ieee754.controlsDescription`,
            defaultMessage: `Choose single or double precision, then move from negative normal values through signed zero, positive values, positive infinity, and not a number.`,
          }),
          children: (0, b.jsx)(h, {
            inputs: [
              {
                ariaLabel: r.formatMessage(x.precisionControl),
                min: 0,
                max: 1,
                step: 1,
                value: a.format.precision === `single` ? 0 : 1,
                options: s,
                onChange: (e) =>
                  t(
                    g({
                      ...a.values,
                      precision: e === 0 ? `single` : `double`,
                    }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: r.formatMessage(x.exampleControl),
                ariaValueText: c,
                min: 0,
                max: v.length - 1,
                step: 1,
                value: a.values.example,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (e) =>
                  t(
                    g({ ...a.values, example: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (k = ({ bits: e, color: t, count: n, exponentRange: r, label: a }) => {
        "use forget";
        let o = i();
        return (0, b.jsxs)(`div`, {
          className: `row-span-5 grid min-w-0 gap-y-1 sm:gap-y-1.5`,
          style: { gridTemplateRows: `subgrid` },
          children: [
            (0, b.jsx)(`span`, {
              className: `text-token-text-secondary text-xs sm:text-base`,
              children: a,
            }),
            (0, b.jsx)(`div`, {
              className: `flex min-h-8 min-w-0 flex-wrap items-start gap-x-1 gap-y-0.5 font-mono text-xs sm:min-h-10 sm:text-base`,
              style: { color: t },
              children: E(e).map((e, t) =>
                (0, b.jsx)(`span`, { children: e }, `${t}-${e}`),
              ),
            }),
            (0, b.jsx)(`span`, {
              className: `text-token-text-secondary text-xs sm:text-sm`,
              children: o.formatMessage(x.bitCount, { count: n }),
            }),
            r &&
              (0, b.jsxs)(b.Fragment, {
                children: [
                  (0, b.jsxs)(`span`, {
                    className: `text-token-text-secondary text-xs sm:text-sm`,
                    children: [
                      `(`,
                      o.formatNumber(r.min, { useGrouping: !1 }),
                      `,`,
                      ` `,
                      o.formatNumber(r.max, { useGrouping: !1 }),
                      `)`,
                    ],
                  }),
                  (0, b.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs sm:text-sm`,
                    children: o.formatMessage(x.biasLabel, { bias: r.bias }),
                  }),
                ],
              }),
          ],
        });
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = y(e),
          a = n.formatMessage(C[r.classification]),
          o = n.formatMessage(
            {
              id: `learningBlock.ieee754.visualizationDescription`,
              defaultMessage: `IEEE {bits}-bit {classification}. Sign {sign}; stored exponent {exponent}; fraction {fraction}; hidden leading bit {hidden}; exponent bias {bias}; effective significand precision {significand, plural, one {# bit} other {# bits}}; represented value {value}.`,
            },
            {
              bits: r.format.totalBits,
              classification: a,
              sign: r.signBit,
              exponent: r.exponentBits,
              fraction: r.fractionBits,
              hidden:
                r.hiddenBit == null
                  ? n.formatMessage(x.unavailable)
                  : n.formatNumber(r.hiddenBit),
              bias: r.format.bias,
              significand: r.format.significandBits,
              value: w(n, r.value),
            },
          );
        if (t === `thumbnail`)
          return (0, b.jsxs)(`div`, {
            role: `img`,
            "aria-label": o,
            className: `text-token-text-primary flex h-full w-full items-center justify-center gap-1`,
            children: [
              (0, b.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `text-xs`,
                style: { color: `var(--learning-block-color-primary)` },
                children: r.signBit,
              }),
              (0, b.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `text-xs`,
                style: { color: `var(--learning-block-color-secondary)` },
                children: r.exponentBits.slice(0, 4),
              }),
              (0, b.jsx)(`span`, {
                "aria-hidden": `true`,
                className: `text-xs`,
                style: { color: `var(--learning-block-color-third)` },
                children: r.fractionBits.slice(0, 5),
              }),
            ],
          });
        let s = {
          gridTemplateColumns:
            r.format.precision === `single`
              ? `minmax(2.25rem, 0.6fr) minmax(5.5rem, 1.8fr) minmax(0, 3fr)`
              : `minmax(2.25rem, 0.6fr) minmax(5.5rem, 1.8fr) minmax(0, 3.4fr)`,
          gridTemplateRows: `repeat(5, auto)`,
        };
        return (0, b.jsxs)(`div`, {
          role: `img`,
          "aria-label": o,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex h-full max-h-[440px] min-h-0 w-full min-w-0 flex-col justify-center gap-4 px-5 py-4 sm:gap-6 sm:px-7`,
          children: [
            (0, b.jsx)(`span`, {
              className: `text-xs font-semibold sm:text-base`,
              children: n.formatMessage(S[r.example]),
            }),
            (0, b.jsxs)(`div`, {
              className: `grid w-full min-w-0 gap-x-3`,
              style: s,
              children: [
                (0, b.jsx)(k, {
                  bits: r.signBit,
                  color: `var(--learning-block-color-primary)`,
                  count: 1,
                  label: n.formatMessage(x.signField),
                }),
                (0, b.jsx)(k, {
                  bits: r.exponentBits,
                  color: `var(--learning-block-color-secondary)`,
                  count: r.format.exponentBits,
                  exponentRange: {
                    min: 1 - r.format.bias,
                    max: r.format.bias,
                    bias: r.format.bias,
                  },
                  label: n.formatMessage(x.exponentField),
                }),
                (0, b.jsx)(k, {
                  bits: r.fractionBits,
                  color: `var(--learning-block-color-third)`,
                  count: r.format.fractionBits,
                  label: n.formatMessage(x.fractionField),
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
j();
export { D as Ieee754Caption, O as Ieee754Controls, A as Ieee754Visualization };
//# sourceMappingURL=visualization-89b5db2dce89.js.map
