import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as s, r as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { i as g, n as _, r as v, t as y } from "./model-d82ec1ece7ce.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      l(),
      s(),
      f(),
      m(),
      v(),
      (b = i()),
      (x = 800),
      (S = x / 8),
      (C = S / 2),
      (w = (e) => `${Math.round(e)}`),
      (T = (e) => C + e * S),
      (E = ({ cells: e, compact: t = !1, getCellAriaLabel: n, onSelect: r }) =>
        (0, b.jsx)(`div`, {
          "data-c-array-memory-row": ``,
          "data-compact": t ? `true` : `false`,
          className: `grid min-w-0 grid-cols-[repeat(8,minmax(0,1fr))]`,
          children: e.map((e) => {
            let i = `flex min-w-0 flex-col items-center justify-center border first:rounded-s-lg last:rounded-e-lg ${t ? `h-8` : `min-h-20 gap-1 py-2`} ${e.isSelected ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]` : `border-[var(--border-light)]`} ${r ? `interactive-outline-secondary cursor-pointer` : ``}`,
              a = (0, b.jsxs)(b.Fragment, {
                children: [
                  t
                    ? null
                    : (0, b.jsx)(u, {
                        className: `text-token-text-secondary text-xs`,
                        latex: `a[${e.index}]`,
                      }),
                  (0, b.jsx)(`span`, {
                    className: t
                      ? `text-xs font-semibold`
                      : `text-lg font-semibold`,
                    style: e.isSelected
                      ? { color: `var(--learning-block-accent)` }
                      : {
                          color: t
                            ? `var(--learning-block-color-primary)`
                            : `var(--text-primary)`,
                        },
                    children: e.value,
                  }),
                  t
                    ? null
                    : (0, b.jsx)(`span`, {
                        className: `text-token-text-tertiary text-xs font-semibold`,
                        children: e.addressLabel,
                      }),
                ],
              });
            return r
              ? (0, b.jsx)(
                  `button`,
                  {
                    type: `button`,
                    "aria-label": n?.(e),
                    "aria-pressed": e.isSelected,
                    "data-c-array-memory-cell": ``,
                    "data-selected": e.isSelected ? `true` : `false`,
                    className: i,
                    onClick: () => r(e.index),
                    children: a,
                  },
                  e.index,
                )
              : (0, b.jsx)(
                  `div`,
                  {
                    "data-c-array-memory-cell": ``,
                    "data-selected": e.isSelected ? `true` : `false`,
                    className: i,
                    children: a,
                  },
                  e.index,
                );
          }),
        })),
      (D = ({ analysis: e }) =>
        (0, b.jsx)(`div`, {
          "aria-hidden": `true`,
          className: `grid min-w-0 grid-cols-[repeat(8,minmax(0,1fr))] pt-1 text-center text-xs font-semibold`,
          dir: `ltr`,
          children: e.cells.map((t) =>
            (0, b.jsx)(
              `div`,
              {
                className: `min-w-0 whitespace-nowrap`,
                children:
                  t.index === 0 && e.index === 0
                    ? (0, b.jsx)(u, { latex: `a=a+i` })
                    : t.index === 0
                      ? (0, b.jsx)(u, { latex: `a` })
                      : t.isSelected
                        ? (0, b.jsx)(u, {
                            className: `text-[var(--learning-block-accent)]`,
                            latex: `a+i`,
                          })
                        : null,
              },
              t.index,
            ),
          ),
        })),
      (O = ({ analysis: e }) => {
        let t = T(e.index);
        return (0, b.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-5 w-full`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 ${x} 20`,
          children:
            e.index > 0
              ? (0, b.jsx)(h, {
                  "data-c-array-selected-pointer": ``,
                  from: { x: t, y: 0 },
                  to: { x: t, y: 18 },
                  variant: `roundedArrowAccent`,
                })
              : null,
        });
      }),
      (k = ({ analysis: e }) =>
        (0, b.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `relative h-7 min-w-0`,
          dir: `ltr`,
          children: [
            (0, b.jsx)(`span`, {
              className: `absolute inset-x-0 -top-1 text-center whitespace-nowrap`,
              children: (0, b.jsx)(u, {
                className: `text-xs font-semibold text-[var(--learning-block-accent)]`,
                latex: `i\\times\\operatorname{sizeof}(\\mathrm{int})=${e.index}\\times4=${e.byteOffset}\\,\\mathrm{bytes}`,
              }),
            }),
            e.index > 0
              ? (0, b.jsxs)(`div`, {
                  className: `absolute bottom-0 border-t-2 border-[var(--learning-block-accent)]`,
                  "data-c-array-offset-bracket": ``,
                  style: {
                    left: `${(C / x) * 100}%`,
                    width: `${e.index * 12.5}%`,
                  },
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `absolute -top-1 -left-px h-2 border-l-2 border-[var(--learning-block-accent)]`,
                    }),
                    (0, b.jsx)(`span`, {
                      className: `absolute -top-1 -right-px h-2 border-r-2 border-[var(--learning-block-accent)]`,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (A = ({ analysis: e, ariaLabel: t }) =>
        (0, b.jsx)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-2`,
          children: (0, b.jsx)(`div`, {
            "aria-hidden": `true`,
            className: `w-full min-w-0`,
            children: (0, b.jsx)(E, { cells: e.cells, compact: !0 }),
          }),
        })),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = g(e),
          o = i.formatMessage({
            id: `learningBlock.cArrayPointerArithmetic.indexControlLabel`,
            defaultMessage: `Array index i`,
          }),
          s = i.formatMessage(
            {
              id: `learningBlock.cArrayPointerArithmetic.indexControlValue`,
              defaultMessage: `Index i is {index}`,
            },
            { index: a.index },
          );
        return (0, b.jsx)(c, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.cArrayPointerArithmetic.controlsDescription`,
            defaultMessage: `Choose a valid array index from 0 through 7. The selected element, scaled byte offset, illustrative address, pointer, and equivalent array access expressions update together.`,
          }),
          children: (0, b.jsx)(p, {
            inputs: [
              d(
                `index`,
                { variable: `i`, min: y.min, max: y.max, step: 1 },
                a,
                n,
                {
                  ariaLabel: o,
                  ariaValueText: s,
                  formatValueForInput: w,
                  sliderStyle: `stepped`,
                },
              ),
            ],
          }),
        });
      }),
      (M = ({ values: e, presentationMode: t, setValues: n }) => {
        "use forget";
        let i = r(),
          o = _(e),
          s = i.formatMessage(
            {
              id: `learningBlock.cArrayPointerArithmetic.visualizationSummary`,
              defaultMessage: `Eight contiguous int elements use illustrative four-byte addresses from {baseAddress} through {lastAddress}. In the evaluated expression, a converts to a pointer to a[0] at {baseAddress}. With i equal to {index}, adding i moves {elementSteps, plural, one {# int element} other {# int elements}}, or {byteOffset, plural, one {# byte} other {# bytes}}, so a plus i points to a[{index}] at {selectedAddress}. Both a[i] and dereferencing a plus i designate that int and read its stored value, {selectedValue}.`,
            },
            {
              baseAddress: o.baseAddressLabel,
              byteOffset: o.byteOffset,
              elementSteps: o.index,
              index: o.index,
              lastAddress: o.cells[o.cells.length - 1]?.addressLabel ?? ``,
              selectedAddress: o.selectedAddressLabel,
              selectedValue: o.selectedValue,
            },
          );
        return t === `thumbnail`
          ? (0, b.jsx)(A, { analysis: o, ariaLabel: s })
          : (0, b.jsx)(`div`, {
              role: `group`,
              "aria-label": s,
              className: `text-token-text-primary learning-block-wide-safe-spacing flex h-full w-full items-center justify-center px-6 pt-6 pb-6`,
              children: (0, b.jsxs)(`div`, {
                className: `grid w-full max-w-[720px] min-w-0 gap-3`,
                children: [
                  (0, b.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [
                      (0, b.jsx)(k, { analysis: o }),
                      (0, b.jsx)(O, { analysis: o }),
                      (0, b.jsx)(E, {
                        cells: o.cells,
                        getCellAriaLabel: (e) =>
                          i.formatMessage(
                            {
                              id: `learningBlock.cArrayPointerArithmetic.selectCell`,
                              defaultMessage: `Select {element}, value {value}, address {address}`,
                            },
                            {
                              address: e.addressLabel,
                              element: `a[${e.index}]`,
                              value: e.value,
                            },
                          ),
                        onSelect: (e) =>
                          n(
                            { index: e },
                            a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                          ),
                      }),
                      (0, b.jsx)(D, { analysis: o }),
                    ],
                  }),
                  (0, b.jsx)(`div`, {
                    className: `flex min-w-0 justify-center`,
                    children: (0, b.jsx)(`div`, {
                      "data-c-array-access-equivalence": ``,
                      className: `flex max-w-full flex-wrap items-baseline justify-center gap-x-2 gap-y-1 rounded-xl bg-[var(--learning-block-accent-surface)] px-3 py-1.5`,
                      children: (0, b.jsx)(u, {
                        className: `text-lg font-semibold`,
                        style: { color: `var(--learning-block-accent)` },
                        latex: `a[i]=*(a+i)=${o.selectedValue}`,
                      }),
                    }),
                  }),
                ],
              }),
            });
      }));
  }))();
}
N();
export {
  j as CArrayPointerArithmeticControls,
  M as CArrayPointerArithmeticVisualization,
};
//# sourceMappingURL=visualization-6229d12dd00c.js.map
