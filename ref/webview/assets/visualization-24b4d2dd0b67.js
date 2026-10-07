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
  n as p,
  r as m,
  t as h,
} from "./learning-block-number-line-64155ee3d041.js";
import {
  n as g,
  t as _,
} from "./learning-block-number-line-visualization-691dadefe064.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  t as C,
} from "./model-d8a81301bcce.js";
var w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      g(),
      v(),
      (w = i()),
      (T = (e) => (e < 0 ? `\\left(${e}\\right)` : `${e}`)),
      (E = ({ values: e, setValues: n }) => {
        "use forget";
        let r = x(e);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.arithmeticSequence.controls`,
            defaultMessage: `First term, common difference, and term number sliders update an arithmetic sequence number line. The nth term equals the first term plus n minus 1 equal difference hops.`,
          }),
          children: (0, w.jsx)(f, {
            inputs: [
              {
                variable: `a_1`,
                variableFormat: `katex`,
                min: b.min,
                max: b.max,
                step: b.step,
                value: r.firstTerm,
                onChange: (e) => {
                  n(
                    { ...r, firstTerm: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `d`,
                variableFormat: `katex`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: r.commonDifference,
                onChange: (e) => {
                  n(
                    { ...r, commonDifference: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `n`,
                variableFormat: `katex`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: r.termNumber,
                onChange: (e) => {
                  n(
                    { ...r, termNumber: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        "use forget";
        let t = y(e),
          n = `a_{${t.termNumber}}=${t.firstTerm}+(${t.termNumber}-1)\\cdot${T(t.commonDifference)}=${t.nthTerm}`;
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, { content: n, format: `katex` }),
        });
      }),
      (O = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = n.formatMessage(
            {
              id: `learningBlock.arithmeticSequence.visualization`,
              defaultMessage: `Arithmetic sequence number line. First term is {firstTerm}. Common difference is {difference}. Term number is {termNumber}. Term {termNumber} equals {nthTerm} after {hopCount} hops.`,
            },
            {
              firstTerm: i.firstTerm,
              difference: i.commonDifference,
              termNumber: i.termNumber,
              nthTerm: i.nthTerm,
              hopCount: i.hopCount,
            },
          ),
          o = n.formatMessage(
            {
              id: `learningBlock.arithmeticSequence.visualization`,
              defaultMessage: `Arithmetic sequence number line. First term is {firstTerm}. Common difference is {difference}. Term number is {termNumber}. Term {termNumber} equals {nthTerm} after {hopCount} hops.`,
            },
            {
              firstTerm: i.firstTerm,
              difference: i.commonDifference,
              termNumber: i.termNumber,
              nthTerm: i.nthTerm,
              hopCount: i.hopCount,
            },
          ),
          s = n.formatMessage({
            id: `learningBlock.arithmeticSequence.firstTermLabel`,
            defaultMessage: `Term 1`,
          }),
          c = n.formatMessage(
            {
              id: `learningBlock.arithmeticSequence.endLabel`,
              defaultMessage: `Term {termNumber}`,
            },
            { termNumber: i.termNumber },
          ),
          l = i.terms.filter((e, t) => t === 0 || e !== i.terms[t - 1]);
        if (t === `thumbnail`) {
          let e = l[0] ?? i.firstTerm,
            t = l.at(-1) ?? e,
            n = Math.abs(t - e),
            r = n === 0 ? 2 : Math.max(1, n * 0.15),
            o = Math.floor(Math.min(e, t) - r),
            u = Math.ceil(Math.max(e, t) + r),
            d = l.slice(1).map((e, t) => ({ from: l[t] ?? e, to: e }));
          return (0, w.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center`,
            children: (0, w.jsx)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 96 ${h.width} 128`,
              preserveAspectRatio: `xMidYMid meet`,
              role: `img`,
              "aria-label": a,
              focusable: `false`,
              children: (0, w.jsx)(p, {
                min: o,
                max: u,
                tickStep: 1,
                showTickLabels: !1,
                hops: d,
                markers: [
                  {
                    value: e,
                    label: s,
                    labelPlacement: `before`,
                    kind: `open`,
                    showValue: !1,
                  },
                  {
                    value: t,
                    label: c,
                    labelPlacement: `after`,
                    showValue: !1,
                  },
                ],
              }),
            }),
          });
        }
        return (0, w.jsx)(_, {
          animationAriaLabel: o,
          ariaLabel: a,
          endLabel: i.termNumber === 1 ? `` : c,
          positions: i.terms,
          presentationMode: t,
          startLabel: s,
        });
      }));
  }))();
}
k();
export {
  D as ArithmeticSequenceCaption,
  E as ArithmeticSequenceControls,
  O as ArithmeticSequenceVisualization,
};
//# sourceMappingURL=visualization-24b4d2dd0b67.js.map
