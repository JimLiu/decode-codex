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
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  t as v,
} from "./model-3985c0526691.js";
var y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      (y = i()),
      (b = { width: 360, height: 232 }),
      (x = (e) => (Number.isInteger(e) ? String(e) : e.toFixed(1))),
      (S = ({ values: e }) => {
        "use forget";
        let t = m(e);
        return (0, y.jsx)(u, {
          children: (0, y.jsx)(c, {
            content: `S_n=\\frac{n(a_1+a_n)}{2}=\\frac{${t.termCount}(${t.firstTerm}+${t.lastTerm})}{2}=${x(t.sum)}`,
            format: `katex`,
          }),
        });
      }),
      (C = ({ values: e, setValues: n }) => {
        "use forget";
        let r = m(e);
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.arithmeticSequenceSumFormula.controlsDescription`,
            defaultMessage: `Term count, first term, and common difference sliders update an arithmetic sequence. Pairing the sequence with its reverse keeps every column at the same total.`,
          }),
          children: (0, y.jsx)(f, {
            inputs: [
              {
                variable: `n`,
                min: _.min,
                max: _.max,
                step: _.step,
                value: r.termCount,
                onChange: (t) => {
                  n(
                    { ...e, termCount: t },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `a_1`,
                min: h.min,
                max: h.max,
                step: h.step,
                value: r.firstTerm,
                onChange: (t) => {
                  n(
                    { ...e, firstTerm: t },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `d`,
                min: v.min,
                max: v.max,
                step: v.step,
                value: r.commonDifference,
                onChange: (t) => {
                  n(
                    { ...e, commonDifference: t },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (w = ({ values: e }) => {
        let t = r(),
          n = m(e),
          i = n.terms.slice(0, 5),
          a = n.reversedTerms.slice(0, 5),
          o = t.formatMessage({
            id: `learningBlock.arithmeticSequenceSumFormula.thumbnailLabel`,
            defaultMessage: `Arithmetic sequence pairing thumbnail.`,
          }),
          s = t.formatMessage({
            id: `learningBlock.arithmeticSequenceSumFormula.equalPairsLabel`,
            defaultMessage: `equal pairs`,
          });
        return (0, y.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, y.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 80 80`,
            role: `img`,
            "aria-label": o,
            children: [
              (0, y.jsx)(`rect`, {
                x: `8`,
                y: `9`,
                width: `64`,
                height: `62`,
                rx: `7`,
                fill: `var(--bg-primary)`,
              }),
              (0, y.jsx)(`line`, {
                x1: `14`,
                x2: `66`,
                y1: `20`,
                y2: `20`,
                stroke: `var(--learning-block-accent)`,
                strokeWidth: `2`,
                strokeLinecap: `round`,
              }),
              i.map((e, n) => {
                let r = 16 + n * 12,
                  i = a[n] ?? e;
                return (0, y.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, y.jsx)(`rect`, {
                        x: r - 4,
                        y: `28`,
                        width: `8`,
                        height: `10`,
                        rx: `2.5`,
                        fill: `color-mix(in srgb, var(--learning-block-accent) 18%, var(--bg-primary))`,
                        stroke: `var(--learning-block-accent)`,
                        strokeOpacity: `0.45`,
                      }),
                      (0, y.jsx)(`rect`, {
                        x: r - 4,
                        y: `48`,
                        width: `8`,
                        height: `10`,
                        rx: `2.5`,
                        fill: `color-mix(in srgb, var(--text-primary) 8%, var(--bg-primary))`,
                        stroke: `var(--text-tertiary)`,
                        strokeOpacity: `0.45`,
                      }),
                      (0, y.jsx)(`line`, {
                        x1: r,
                        x2: r,
                        y1: `38`,
                        y2: `48`,
                        stroke: `var(--learning-block-accent)`,
                        strokeWidth: `1.5`,
                        strokeLinecap: `round`,
                      }),
                      (0, y.jsx)(`title`, {
                        children: t.formatMessage(
                          {
                            id: `learningBlock.arithmeticSequenceSumFormula.pairTitle`,
                            defaultMessage: `{term} plus {lower}`,
                          },
                          { term: e, lower: i },
                        ),
                      }),
                    ],
                  },
                  `${e}-${n}`,
                );
              }),
              (0, y.jsx)(`text`, {
                x: `40`,
                y: `68`,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[8px] font-medium`,
                children: s,
              }),
            ],
          }),
        });
      }),
      (T = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = g(e),
          a = m(i);
        if (t === `thumbnail`) return (0, y.jsx)(w, { values: i });
        let o = 268 / a.termCount,
          s = Math.min(32, Math.max(20, o - 4)),
          c = a.termCount > 8 ? 10 : 12,
          l = n.formatMessage(
            {
              id: `learningBlock.arithmeticSequenceSumFormula.visualizationLabel`,
              defaultMessage: `Arithmetic sequence sum pairing. The sequence begins at {first}, ends at {last}, and has {count, plural, one {# term} other {# terms}}. Every reversed vertical pair totals {pair}. The sum is {sum}.`,
            },
            {
              first: a.firstTerm,
              last: a.lastTerm,
              count: a.termCount,
              pair: a.pairTotal,
              sum: x(a.sum),
            },
          ),
          u = n.formatMessage(
            {
              id: `learningBlock.arithmeticSequenceSumFormula.pairTotalLabel`,
              defaultMessage: `Every vertical pair totals {total}`,
            },
            { total: a.pairTotal },
          ),
          d = n.formatMessage({
            id: `learningBlock.arithmeticSequenceSumFormula.originalLabel`,
            defaultMessage: `Original`,
          }),
          f = n.formatMessage({
            id: `learningBlock.arithmeticSequenceSumFormula.reversedLabel`,
            defaultMessage: `Reversed`,
          }),
          p = n.formatMessage({
            id: `learningBlock.arithmeticSequenceSumFormula.doubledTotalLabel`,
            defaultMessage: `Doubled total`,
          }),
          h = n.formatMessage({
            id: `learningBlock.arithmeticSequenceSumFormula.halveItLabel`,
            defaultMessage: `Halve it`,
          });
        return (0, y.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          children: (0, y.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${b.width} ${b.height}`,
            preserveAspectRatio: `xMidYMid meet`,
            overflow: `hidden`,
            role: `img`,
            "aria-label": l,
            className: `h-full w-full`,
            children: [
              (0, y.jsx)(`text`, {
                x: `180`,
                y: `20`,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[12px] font-medium`,
                children: u,
              }),
              (0, y.jsx)(`rect`, {
                x: `130`,
                y: `28`,
                width: `100`,
                height: `18`,
                rx: `9`,
                fill: `color-mix(in srgb, var(--learning-block-accent) 12%, var(--bg-primary))`,
              }),
              (0, y.jsxs)(`text`, {
                x: `180`,
                y: `40.5`,
                textAnchor: `middle`,
                fill: `var(--learning-block-accent)`,
                className: `text-[10px] font-medium`,
                children: [`a1 + an = `, a.pairTotal],
              }),
              (0, y.jsx)(`text`, {
                x: `12`,
                y: 73,
                fill: `var(--text-secondary)`,
                className: `text-[10px]`,
                children: d,
              }),
              (0, y.jsx)(`text`, {
                x: `12`,
                y: 129,
                fill: `var(--text-secondary)`,
                className: `text-[10px]`,
                children: f,
              }),
              a.terms.map((e, t) => {
                let n = 74 + o * t + o / 2,
                  r = a.reversedTerms[t] ?? e,
                  i = a.termCount % 2 == 1 && t === Math.floor(a.termCount / 2);
                return (0, y.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, y.jsx)(`rect`, {
                        x: n - s / 2,
                        y: 56,
                        width: s,
                        height: 28,
                        rx: `5`,
                        fill: `color-mix(in srgb, var(--learning-block-accent) 11%, var(--bg-primary))`,
                        stroke: `var(--learning-block-accent)`,
                        strokeOpacity: `0.42`,
                      }),
                      (0, y.jsx)(`rect`, {
                        x: n - s / 2,
                        y: 112,
                        width: s,
                        height: 28,
                        rx: `5`,
                        fill: `color-mix(in srgb, var(--text-primary) 5%, var(--bg-primary))`,
                        stroke: `var(--text-tertiary)`,
                        strokeOpacity: `0.55`,
                      }),
                      (0, y.jsx)(`text`, {
                        x: n,
                        y: 74,
                        textAnchor: `middle`,
                        fill: `var(--text-primary)`,
                        style: { fontSize: c },
                        className: `font-medium`,
                        children: e,
                      }),
                      (0, y.jsx)(`text`, {
                        x: n,
                        y: 130,
                        textAnchor: `middle`,
                        fill: `var(--text-primary)`,
                        style: { fontSize: c },
                        className: `font-medium`,
                        children: r,
                      }),
                      (0, y.jsx)(`line`, {
                        x1: n,
                        x2: n,
                        y1: 87,
                        y2: 109,
                        stroke: `var(--learning-block-accent)`,
                        strokeOpacity: i ? 1 : 0.72,
                        strokeWidth: i ? 2 : 1.5,
                        strokeLinecap: `round`,
                      }),
                      (0, y.jsx)(`circle`, {
                        cx: n,
                        cy: 98,
                        r: i ? 3.1 : 2.4,
                        fill: `var(--learning-block-accent)`,
                      }),
                    ],
                  },
                  `${e}-${t}`,
                );
              }),
              (0, y.jsx)(`line`, {
                x1: `18`,
                x2: `342`,
                y1: `157`,
                y2: `157`,
                stroke: `var(--text-tertiary)`,
                strokeOpacity: `0.32`,
              }),
              (0, y.jsx)(`text`, {
                x: `18`,
                y: `177`,
                fill: `var(--text-secondary)`,
                className: `text-[10px]`,
                children: p,
              }),
              (0, y.jsxs)(`text`, {
                x: `18`,
                y: `194`,
                fill: `var(--text-primary)`,
                className: `text-[13px] font-medium`,
                children: [
                  a.pairTotal,
                  ` x `,
                  a.termCount,
                  ` =`,
                  ` `,
                  x(a.doubledSum),
                ],
              }),
              (0, y.jsx)(`text`, {
                x: `195`,
                y: `177`,
                fill: `var(--text-secondary)`,
                className: `text-[10px]`,
                children: h,
              }),
              (0, y.jsxs)(`text`, {
                x: `195`,
                y: `194`,
                fill: `var(--text-primary)`,
                className: `text-[13px] font-medium`,
                children: [x(a.doubledSum), ` / 2 = `, x(a.sum)],
              }),
            ],
          }),
        });
      }));
  }))();
}
E();
export {
  S as ArithmeticSequenceSumCaption,
  C as ArithmeticSequenceSumControls,
  T as ArithmeticSequenceSumVisualization,
};
//# sourceMappingURL=visualization-de8ac43902bd.js.map
