import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { i as m, r as h, t as g } from "./model-f9237046088a.js";
var _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (n(),
      a(),
      u(),
      f(),
      m(),
      (_ = i()),
      (v = `var(--learning-block-accent)`),
      (y = `var(--learning-block-accent-surface)`),
      (b = g.max + 2),
      (x = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (S = ({ values: e, setValues: n }) => {
        let i = r(),
          { safeValues: a } = h(e),
          o = i.formatMessage({
            id: `learningBlock.zeroBasedArrayIndexing.lengthControl`,
            defaultMessage: `Length`,
          }),
          c = i.formatMessage({
            id: `learningBlock.zeroBasedArrayIndexing.indexControl`,
            defaultMessage: `Index`,
          });
        return (0, _.jsx)(s, {
          screenReaderContent: (0, _.jsx)(t, {
            id: `learningBlock.zeroBasedArrayIndexing.controlsDescription`,
            defaultMessage: `Change the array length or select an index to test whether the access is inside the array.`,
          }),
          children: (0, _.jsx)(d, {
            inputs: [
              l(`initial_length`, { ...g, step: 1 }, a, n, {
                variable: o,
                variableFormat: `text`,
                ariaLabel: o,
                formatValueForInput: (e) => x(i, e),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.zeroBasedArrayIndexing.lengthValue`,
                    defaultMessage: `{length, plural, one {# element} other {# elements}}`,
                  },
                  { length: a.initial_length },
                ),
              }),
              l(
                `selected_index`,
                { min: -1, max: a.initial_length, step: 1 },
                a,
                n,
                {
                  variable: c,
                  variableFormat: `text`,
                  ariaLabel: c,
                  formatValueForInput: (e) => x(i, e),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.zeroBasedArrayIndexing.indexValue`,
                      defaultMessage: `Index {index, number}`,
                    },
                    { index: a.selected_index },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (C = ({ values: e }) => {
        let { safeValues: n, isValid: r, selectedValue: i } = h(e),
          { initial_length: a, selected_index: s } = n;
        return (0, _.jsxs)(c, {
          reserveLines: 2,
          children: [
            (0, _.jsx)(o, {
              format: `katex`,
              children: r
                ? `0 \\le ${s} < ${a} \\quad a[${s}]=${i}`
                : `\\neg\\!\\left(0 \\le ${s} < ${a}\\right) \\quad a[${s}]`,
            }),
            r
              ? null
              : (0, _.jsx)(o, {
                  children: (0, _.jsx)(t, {
                    id: `learningBlock.zeroBasedArrayIndexing.outOfBoundsCaption`,
                    defaultMessage: `{access} is out of bounds`,
                    values: { access: `a[${s}]` },
                  }),
                }),
          ],
        });
      }),
      (w = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = h(e),
          { initial_length: a, selected_index: o } = i.safeValues,
          s = t === `thumbnail`,
          c = a + 2,
          l = n.formatMessage(
            {
              id: `learningBlock.zeroBasedArrayIndexing.lengthLabel`,
              defaultMessage: `Array length {length, number} · last index {last, number}`,
            },
            { length: a, last: i.lastValidIndex },
          ),
          u = i.isValid
            ? n.formatMessage(
                {
                  id: `learningBlock.zeroBasedArrayIndexing.visualValid`,
                  defaultMessage: `Array of length {length, number}, with valid indices 0 through {last, number}. Access a[{index, number}] selects the {position, selectordinal, one {#st} two {#nd} few {#rd} other {#th}} element, value {value, number}.`,
                },
                {
                  length: a,
                  last: i.lastValidIndex,
                  index: o,
                  position: o + 1,
                  value: i.selectedValue,
                },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.zeroBasedArrayIndexing.visualInvalid`,
                  defaultMessage: `Array of length {length, number}. Access a[{index, number}] is out of bounds and selects no element.`,
                },
                { length: a, index: o },
              );
        if (s) {
          let e = Math.min(a, 3),
            t = Math.max(0, Math.min(o - 2, a - e)),
            r = i.values.slice(t, t + e),
            s = o < 0,
            c = o >= a,
            l = r.length + Number(s) + Number(c),
            d = s ? 0 : c ? l - 1 : o - t;
          return (0, _.jsxs)(`div`, {
            role: `img`,
            "aria-label": u,
            className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center px-1 py-1`,
            children: [
              (0, _.jsx)(`div`, {
                className: `grid w-full max-w-20 items-end`,
                style: { gridTemplateColumns: `repeat(${l}, minmax(0, 1fr))` },
                children: (0, _.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-center`,
                  style: { gridColumnStart: d + 1 },
                  children: [
                    (0, _.jsx)(`span`, {
                      className: `text-xs font-semibold whitespace-nowrap`,
                      style: { color: v },
                      children: `a[${o}]`,
                    }),
                    (0, _.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      width: `16`,
                      height: `10`,
                      viewBox: `0 0 16 10`,
                      children: (0, _.jsx)(p, {
                        from: { x: 8, y: 1 },
                        to: { x: 8, y: 9 },
                        variant: `roundedArrowAccent`,
                      }),
                    }),
                  ],
                }),
              }),
              (0, _.jsxs)(`div`, {
                className: `grid w-full max-w-20 items-center`,
                style: { gridTemplateColumns: `repeat(${l}, minmax(0, 1fr))` },
                children: [
                  s
                    ? (0, _.jsx)(`div`, {
                        className: `flex h-5 items-center justify-center rounded-l border border-dashed text-xs`,
                        style: { borderColor: v, backgroundColor: y },
                        children: `×`,
                      })
                    : null,
                  r.map((e, r) => {
                    let a = t + r,
                      s = i.isValid && a === o;
                    return (0, _.jsx)(
                      `div`,
                      {
                        className: `flex h-5 min-w-0 items-center justify-center border text-xs font-semibold`,
                        style: {
                          borderColor: s ? v : `var(--border-heavy)`,
                          backgroundColor: s ? y : `var(--bg-primary)`,
                          color: s ? v : `var(--text-primary)`,
                        },
                        children: s ? x(n, e) : null,
                      },
                      `thumbnail-cell-${a}`,
                    );
                  }),
                  c
                    ? (0, _.jsx)(`div`, {
                        className: `flex h-5 items-center justify-center rounded-r border border-dashed text-xs`,
                        style: { borderColor: v, backgroundColor: y },
                        children: `×`,
                      })
                    : null,
                ],
              }),
              (0, _.jsxs)(`div`, {
                className: `grid w-full max-w-20 items-start pt-1`,
                style: { gridTemplateColumns: `repeat(${l}, minmax(0, 1fr))` },
                children: [
                  s
                    ? (0, _.jsx)(`svg`, {
                        "aria-hidden": `true`,
                        className: `h-2 w-full`,
                        viewBox: `0 0 24 8`,
                        children: (0, _.jsx)(`path`, {
                          d: `M8 4h8`,
                          stroke: `var(--text-tertiary)`,
                          strokeLinecap: `round`,
                        }),
                      })
                    : null,
                  r.map((e, n) =>
                    (0, _.jsx)(
                      `svg`,
                      {
                        "aria-hidden": `true`,
                        className: `h-2 w-full`,
                        viewBox: `0 0 24 8`,
                        children:
                          t + n === 0
                            ? (0, _.jsx)(`circle`, {
                                cx: `12`,
                                cy: `4`,
                                r: `2.5`,
                                fill: `none`,
                                stroke: `var(--text-secondary)`,
                              })
                            : Array.from({ length: t + n }, (e, r) =>
                                (0, _.jsx)(
                                  `circle`,
                                  {
                                    cx: 12 - ((t + n - 1) * 3) / 2 + r * 3,
                                    cy: `4`,
                                    r: `1.25`,
                                    fill: `var(--text-secondary)`,
                                  },
                                  `thumbnail-index-dot-${r}`,
                                ),
                              ),
                      },
                      `thumbnail-index-${t + n}`,
                    ),
                  ),
                  c
                    ? (0, _.jsx)(`svg`, {
                        "aria-hidden": `true`,
                        className: `h-2 w-full`,
                        viewBox: `0 0 24 8`,
                        children: (0, _.jsx)(`path`, {
                          d: `M8 2l8 4M8 6l8-4`,
                          stroke: `var(--text-tertiary)`,
                          strokeLinecap: `round`,
                        }),
                      })
                    : null,
                ],
              }),
            ],
          });
        }
        return (0, _.jsx)(`div`, {
          role: `img`,
          "aria-label": u,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center px-6 pb-6`,
          children: (0, _.jsxs)(`div`, {
            className: `w-full`,
            style: { maxWidth: `${b * 74}px` },
            children: [
              (0, _.jsxs)(`div`, {
                className: `mx-auto`,
                style: { width: `${(c / b) * 100}%` },
                children: [
                  (0, _.jsx)(`div`, {
                    className: `grid items-end`,
                    style: {
                      gridTemplateColumns: `repeat(${c}, minmax(0, 1fr))`,
                    },
                    children: (0, _.jsxs)(`div`, {
                      className: `flex min-w-0 flex-col items-center`,
                      style: { gridColumnStart: i.selectedColumn + 1 },
                      children: [
                        (0, _.jsx)(`div`, {
                          className: `text-xs font-semibold whitespace-nowrap`,
                          style: { color: v },
                          children: `a[${o}]`,
                        }),
                        (0, _.jsx)(`svg`, {
                          "aria-hidden": `true`,
                          width: `20`,
                          height: `20`,
                          viewBox: `0 0 20 20`,
                          children: (0, _.jsx)(p, {
                            from: { x: 10, y: 1 },
                            to: { x: 10, y: 18 },
                            variant: `roundedArrowAccent`,
                          }),
                        }),
                      ],
                    }),
                  }),
                  (0, _.jsxs)(`div`, {
                    className: `grid items-center`,
                    style: {
                      gridTemplateColumns: `repeat(${c}, minmax(0, 1fr))`,
                    },
                    children: [
                      (0, _.jsx)(`div`, {
                        className: `flex h-14 items-center justify-center rounded-l-md border border-dashed text-xs`,
                        style: {
                          borderColor:
                            i.selectedColumn === 0 ? v : `var(--border-light)`,
                          backgroundColor:
                            i.selectedColumn === 0 ? y : `transparent`,
                          color:
                            i.selectedColumn === 0 ? v : `var(--text-tertiary)`,
                        },
                        children: i.selectedColumn === 0 ? `×` : null,
                      }),
                      i.values.map((e, t) => {
                        let r = i.isValid && o === t;
                        return (0, _.jsx)(
                          `div`,
                          {
                            className: `flex h-14 min-w-0 items-center justify-center border text-xs font-semibold`,
                            style: {
                              borderColor: r ? v : `var(--border-heavy)`,
                              backgroundColor: r ? y : `var(--bg-primary)`,
                              color: r ? v : `var(--text-primary)`,
                            },
                            children: x(n, e),
                          },
                          `array-cell-${t}`,
                        );
                      }),
                      (0, _.jsx)(`div`, {
                        className: `flex h-14 items-center justify-center rounded-r-md border border-dashed text-xs`,
                        style: {
                          borderColor:
                            i.selectedColumn === c - 1
                              ? v
                              : `var(--border-light)`,
                          backgroundColor:
                            i.selectedColumn === c - 1 ? y : `transparent`,
                          color:
                            i.selectedColumn === c - 1
                              ? v
                              : `var(--text-tertiary)`,
                        },
                        children: i.selectedColumn === c - 1 ? `×` : null,
                      }),
                    ],
                  }),
                  (0, _.jsxs)(`div`, {
                    className: `text-token-text-secondary grid items-start pt-1 text-xs`,
                    style: {
                      gridTemplateColumns: `repeat(${c}, minmax(0, 1fr))`,
                    },
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `text-center`,
                        children: `-1`,
                      }),
                      i.values.map((e, t) =>
                        (0, _.jsx)(
                          `span`,
                          { className: `text-center`, children: x(n, t) },
                          `array-index-${t}`,
                        ),
                      ),
                      (0, _.jsx)(`span`, {
                        className: `text-center`,
                        children: x(n, a),
                      }),
                    ],
                  }),
                ],
              }),
              (0, _.jsx)(`div`, {
                className: `text-token-text-secondary mt-2 flex items-center justify-center text-center text-xs`,
                children: (0, _.jsx)(`span`, {
                  className: `font-semibold`,
                  children: l,
                }),
              }),
            ],
          }),
        });
      }));
  }))();
}
T();
export {
  C as ZeroBasedArrayIndexingCaption,
  S as ZeroBasedArrayIndexingControls,
  w as ZeroBasedArrayIndexingVisualization,
};
//# sourceMappingURL=visualization-cc9a6bc19092.js.map
