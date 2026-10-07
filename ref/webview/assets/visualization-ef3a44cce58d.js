import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, n as c, t as l } from "./control-panel-8a714d48e044.js";
import {
  i as u,
  n as d,
  r as f,
  t as p,
} from "./visualization-305a50d5ff5d.js";
import { a as m, r as h, t as g } from "./model-e47d7e4cfcac.js";
import { n as _, t as v } from "./type-1635fe6bba2b.js";
var y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (m(),
      v(),
      (y = { ..._.parameters.n, step: 1 }),
      (b = { ..._.parameters.r, step: 1 }),
      (x = (e, t, n) =>
        Math.min(
          Math.max(
            Math.round(typeof e == `number` && Number.isFinite(e) ? e : t),
            t,
          ),
          n,
        )),
      (S = (e) => ({
        n: x(e.n ?? y.defaultValue, y.min, y.max),
        r: x(e.r ?? b.defaultValue, b.min, b.max),
      })),
      (C = (e) =>
        g({
          mode: `unordered-without-replacement`,
          optionCount: e.n,
          selectionCount: e.r,
        })),
      (w = (e) => h(e.n, e.r)),
      (T = (e) =>
        `\\binom{${e.n}}{${e.r}}=\\frac{${e.n}!}{${e.r}!(${e.n}-${e.r})!}=${w(e)}`));
  }))();
}
var D, O, k, A;
function j() {
  return (j = e(() => {
    (o(),
      n(),
      s(),
      u(),
      d(),
      E(),
      (D = i()),
      (O = ({ values: e, setValues: n }) => {
        "use forget";
        let r = S(e),
          i = (e) => n(S(e), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
        return (0, D.jsx)(f, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.combinationFormula.controlsDescription`,
            defaultMessage: `Choose the number of option tokens and how many tokens to draw without replacement. The result keeps only the chosen group, not the draw order.`,
          }),
          optionCount: { ...y, value: r.n, onChange: (e) => i({ ...r, n: e }) },
          selectionCount: {
            ...b,
            value: r.r,
            onChange: (e) => i({ ...r, r: e }),
          },
        });
      }),
      (k = ({ values: e }) => {
        "use forget";
        let n = S(e);
        return (0, D.jsxs)(l, {
          children: [
            (0, D.jsx)(c, { content: T(n), format: `katex` }),
            (0, D.jsx)(c, {
              children: (0, D.jsx)(t, {
                id: `learningBlock.combinationFormula.orderIgnoredExplanationDeferred`,
                defaultMessage: `After all {drawCount} draws finish, their numerical order shows one combination; changing draw order does not create a new one.`,
                values: { drawCount: n.r },
              }),
            }),
          ],
        });
      }),
      (A = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = n.formatMessage({
            id: `learningBlock.combinationFormula.groupResultLabel`,
            defaultMessage: `Group`,
          });
        return (0, D.jsx)(p, {
          model: C(i),
          presentationMode: t,
          resultLabel: a,
        });
      }));
  }))();
}
j();
export {
  k as CombinationFormulaCaption,
  O as CombinationFormulaControls,
  A as CombinationFormulaVisualization,
};
//# sourceMappingURL=visualization-ef3a44cce58d.js.map
