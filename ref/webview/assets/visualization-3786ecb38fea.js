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
  r as g,
  t as _,
} from "./model-1b1a0d17905e.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      d(),
      m(),
      (v = i()),
      (y = 16),
      (b = 2),
      (x = 16),
      (S = 32),
      (C = 6),
      (w = 1),
      (T = 8),
      (E = `var(--bg-secondary)`),
      (D = (e) => String(Math.round(e))),
      (O = ({ size: e = y }) =>
        (0, v.jsx)(`span`, {
          "aria-hidden": !0,
          className: `block shrink-0 rounded-full`,
          style: {
            backgroundColor: `var(--learning-block-color-primary)`,
            height: e,
            width: e,
          },
        })),
      (k = (e) => (e <= 5 ? e : Math.ceil(e / 2))),
      (A = (e, t) => {
        let n = k(e),
          r = t ? C : y,
          i = t ? w : b,
          a = t ? T : x,
          o = n * r + (n - 1) * i + a;
        return t ? o : Math.max(S, Math.ceil(o / 8) * 8);
      }),
      (j = ({ divisor: e, compact: t = !1 }) => {
        let n = k(e),
          r = t ? C : y,
          i = t ? w : b;
        return (0, v.jsx)(`div`, {
          "data-simple-division-group": !0,
          className: `flex shrink-0 items-center justify-center ${t ? `h-4 rounded-md p-1` : e === 1 ? `h-7 rounded-xl p-2` : e <= 5 ? `h-8 rounded-xl p-2` : `h-12 rounded-xl p-2`}`,
          style: { backgroundColor: E, width: A(e, t) },
          "aria-hidden": !0,
          children: (0, v.jsx)(`div`, {
            className: `grid place-items-center gap-0.5`,
            style: { gap: i, gridTemplateColumns: `repeat(${n}, ${r}px)` },
            children: Array.from({ length: e }, (e, t) =>
              (0, v.jsx)(O, { size: r }, t),
            ),
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let n = g(e);
        return (0, v.jsxs)(u, {
          children: [
            (0, v.jsx)(c, {
              format: `katex`,
              children: `${n.dividend} = ${n.divisor} \\times ${n.fullGroups} + ${n.remainder}`,
            }),
            (0, v.jsx)(c, {
              children: (0, v.jsx)(t, {
                id: `learningBlock.simpleDivision.stateSummary`,
                defaultMessage: `{groups, plural, one {# full group is} other {# full groups are}} the quotient, and {remainder, plural, =0 {no leftovers are} one {# leftover is} other {# leftovers are}} the remainder.`,
                values: { groups: n.fullGroups, remainder: n.remainder },
              }),
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = p(e),
          s = i.formatMessage({
            id: `learningBlock.simpleDivision.totalObjectsLabel`,
            defaultMessage: `Total objects to regroup`,
          }),
          c = i.formatMessage({
            id: `learningBlock.simpleDivision.objectsPerGroupLabel`,
            defaultMessage: `Objects in each group`,
          }),
          u = (e) => {
            n(p({ ...o, ...e }), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.simpleDivision.controlsDescription`,
            defaultMessage: `Choose the total number of objects and the number of objects in each equal group. The picture shows the full groups and any objects left over.`,
          }),
          children: (0, v.jsx)(f, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                min: _.min,
                max: _.max,
                step: _.step,
                value: o.dividend,
                ariaLabel: s,
                formatValueForInput: D,
                onChange: (e) => u({ dividend: e }),
              },
              {
                variable: c,
                variableFormat: `text`,
                min: h.min,
                max: h.max,
                step: h.step,
                value: o.divisor,
                ariaLabel: c,
                formatValueForInput: D,
                onChange: (e) => u({ divisor: e }),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = g(e),
          o = n === `thumbnail`,
          s = i.formatMessage(
            {
              id: `learningBlock.simpleDivision.visualizationSummary`,
              defaultMessage: `Division picture for {dividend} divided by {divisor}. It shows {fullGroups, plural, one {# full group} other {# full groups}} with {divisor} objects in each group and {remainder, plural, =0 {nothing left over} one {# object left over} other {# objects left over}}.`,
            },
            a,
          );
        return o
          ? (0, v.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              "aria-label": s,
              children: (0, v.jsxs)(`div`, {
                className: `flex h-full w-full flex-col items-center justify-center gap-1`,
                children: [
                  (0, v.jsx)(`div`, {
                    "data-simple-division-groups": !0,
                    className: `flex max-w-full flex-wrap items-center justify-center gap-0.5`,
                    children:
                      a.fullGroups > 0
                        ? Array.from({ length: a.fullGroups }, (e, t) =>
                            (0, v.jsx)(
                              j,
                              { divisor: a.divisor, compact: !0 },
                              t,
                            ),
                          )
                        : null,
                  }),
                  (0, v.jsx)(`div`, {
                    "data-simple-division-remainder-slot": !0,
                    className: `flex h-4 w-full items-center justify-center`,
                    children:
                      a.remainder > 0
                        ? (0, v.jsx)(`div`, {
                            "data-simple-division-remainder": !0,
                            className: `flex h-4 items-center justify-center gap-px rounded-md p-1`,
                            style: { backgroundColor: E },
                            children: Array.from(
                              { length: a.remainder },
                              (e, t) => (0, v.jsx)(O, { size: C }, t),
                            ),
                          })
                        : null,
                  }),
                ],
              }),
            })
          : (0, v.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center px-6 pt-6 pb-4`,
              role: `img`,
              "aria-label": s,
              children: (0, v.jsxs)(`div`, {
                className: `flex h-full w-full max-w-[440px] flex-col items-center justify-center gap-2`,
                children: [
                  (0, v.jsxs)(`div`, {
                    className: `flex w-full flex-col items-center gap-1`,
                    children: [
                      (0, v.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, v.jsx)(t, {
                          id: `learningBlock.simpleDivision.quotientLabel`,
                          defaultMessage: `Quotient: {groups, plural, one {# full group} other {# full groups}}`,
                          values: { groups: a.fullGroups },
                        }),
                      }),
                      (0, v.jsx)(`div`, {
                        "data-simple-division-groups": !0,
                        className: `flex min-h-14 w-full flex-wrap items-center justify-center gap-2`,
                        children:
                          a.fullGroups > 0
                            ? Array.from({ length: a.fullGroups }, (e, t) =>
                                (0, v.jsx)(j, { divisor: a.divisor }, t),
                              )
                            : null,
                      }),
                    ],
                  }),
                  (0, v.jsxs)(`div`, {
                    "data-simple-division-remainder-slot": !0,
                    className: `flex h-20 w-full shrink-0 flex-col items-center justify-center gap-1`,
                    children: [
                      (0, v.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, v.jsx)(t, {
                          id: `learningBlock.simpleDivision.remainderLabel`,
                          defaultMessage: `Remainder: {remainder, plural, =0 {no objects left over} one {# object left over} other {# objects left over}}`,
                          values: { remainder: a.remainder },
                        }),
                      }),
                      a.remainder > 0
                        ? (0, v.jsx)(`div`, {
                            "data-simple-division-remainder": !0,
                            className: `flex min-h-12 max-w-full flex-wrap items-center justify-center gap-2 rounded-xl px-4 py-2`,
                            style: { backgroundColor: E },
                            children: (0, v.jsx)(`div`, {
                              className: `flex shrink-0 flex-wrap items-center justify-center gap-0.5`,
                              style: { maxWidth: a.remainder * 18 - b },
                              children: Array.from(
                                { length: a.remainder },
                                (e, t) => (0, v.jsx)(O, {}, t),
                              ),
                            }),
                          })
                        : null,
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
F();
export {
  M as SimpleDivisionCaption,
  N as SimpleDivisionControls,
  P as SimpleDivisionVisualization,
};
//# sourceMappingURL=visualization-3786ecb38fea.js.map
