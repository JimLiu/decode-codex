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
import { a as m, n as h, t as g } from "./model-e47d7e4cfcac.js";
import { n as _, t as v } from "./type-1af4bc023ce6.js";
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
          mode: `ordered-without-replacement`,
          optionCount: e.n,
          selectionCount: e.r,
        })),
      (w = (e) => h(e.n, e.r, !1)),
      (T = (e) =>
        `{}^{${e.n}}P_${e.r}=\\frac{${e.n}!}{(${e.n}-${e.r})!}=${w(e)}`));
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
            id: `learningBlock.permutationFormula.controlsDescription`,
            defaultMessage: `Choose the number of option tokens and how many tokens to draw without replacement. The result keeps the draw order as the arrangement.`,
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
        let n = r(),
          i = S(e),
          a = C(i),
          o = n.formatList(a.resultTokenIds.map((e) => `${e}`));
        return (0, D.jsxs)(l, {
          children: [
            (0, D.jsx)(c, { content: T(i), format: `katex` }),
            (0, D.jsx)(c, {
              children: (0, D.jsx)(t, {
                id: `learningBlock.permutationFormula.orderMattersExplanation`,
                defaultMessage: `This run constructs the arrangement {arrangement}. Drawing the same tokens in another order gives a different permutation.`,
                values: { arrangement: o },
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
            id: `learningBlock.permutationFormula.arrangementResultLabel`,
            defaultMessage: `Arrangement`,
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
  k as PermutationFormulaCaption,
  O as PermutationFormulaControls,
  A as PermutationFormulaVisualization,
};
//# sourceMappingURL=visualization-279470070cd9.js.map
