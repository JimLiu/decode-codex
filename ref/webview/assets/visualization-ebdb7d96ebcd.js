import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
var p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (t(),
      i(),
      c(),
      d(),
      (p = r()),
      (m = l([
        { value: 0, label: `LEFT` },
        { value: 1, label: `RIGHT` },
        { value: 2, label: `MID` },
      ])),
      (h = [`LEFT`, `RIGHT`, `MID`]),
      (g = {
        "product-code": `BK-2048-XL`,
        "date-code": `2025-03-17`,
        "location-code": `SEA-WA-042`,
      }),
      (_ = (e, t, n) =>
        Number.isFinite(e) ? Math.max(t, Math.min(n, Math.round(e))) : t),
      (v = (e) => {
        let t = g[e.example_context] ?? g[`product-code`],
          n = h.includes(e.initial_function) ? e.initial_function : `MID`,
          r = _(e.characterCount, 1, 12),
          i = _(e.startPosition, 1, t.length),
          a =
            n === `LEFT`
              ? 1
              : n === `RIGHT`
                ? Math.max(1, t.length - r + 1)
                : i,
          o = Math.min(t.length, a + r - 1),
          s = t.slice(a - 1, o);
        return {
          source: t,
          fn: n,
          count: r,
          start: a,
          end: o,
          result: s,
          formula: n === `MID` ? `=MID(A2, ${a}, ${r})` : `=${n}(A2, ${r})`,
          truncated: s.length < r,
        };
      }),
      (y = ({ values: e, setValues: t }) => {
        let r = n(),
          i = v(e),
          a = h.indexOf(i.fn),
          s = [
            u(`initial_function`, { min: 0, max: 2, step: 1 }, e, t, {
              value: a,
              mapValue: (e) => h[e] ?? `MID`,
              options: m,
              variable: r.formatMessage({
                id: `learning_blocks.spreadsheet_text_extraction.function`,
                defaultMessage: `Function`,
              }),
              ariaLabel: r.formatMessage({
                id: `learning_blocks.spreadsheet_text_extraction.function_aria`,
                defaultMessage: `Choose LEFT, RIGHT, or MID`,
              }),
            }),
            u(`characterCount`, { min: 1, max: 12, step: 1 }, e, t, {
              value: i.count,
              variable: r.formatMessage({
                id: `learning_blocks.spreadsheet_text_extraction.count`,
                defaultMessage: `Characters`,
              }),
              ariaLabel: r.formatMessage({
                id: `learning_blocks.spreadsheet_text_extraction.count_aria`,
                defaultMessage: `Number of characters to extract`,
              }),
              ariaValueText: r.formatMessage(
                {
                  id: `learning_blocks.spreadsheet_text_extraction.count_value`,
                  defaultMessage: `{count, plural, one {# character} other {# characters}} requested`,
                },
                { count: i.count },
              ),
              formatValueForInput: (e) =>
                r.formatNumber(e, { maximumFractionDigits: 0 }),
            }),
            u(
              `startPosition`,
              { min: 1, max: i.source.length, step: 1 },
              e,
              t,
              {
                value: _(e.startPosition, 1, i.source.length),
                disabled: i.fn !== `MID`,
                variable: r.formatMessage({
                  id: `learning_blocks.spreadsheet_text_extraction.start`,
                  defaultMessage: `MID start`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learning_blocks.spreadsheet_text_extraction.start_aria`,
                  defaultMessage: `MID start position, counted from one`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learning_blocks.spreadsheet_text_extraction.start_value`,
                    defaultMessage: `Position {start} from the left`,
                  },
                  { start: _(e.startPosition, 1, i.source.length) },
                ),
                formatValueForInput: (e) =>
                  r.formatNumber(e, { maximumFractionDigits: 0 }),
              },
            ),
          ];
        return (0, p.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learning_blocks.spreadsheet_text_extraction.instructions`,
            defaultMessage: `Choose an extraction function, then change the character count. MID also lets you change the start position. The highlighted span and result update together.`,
          }),
          children: (0, p.jsx)(f, { inputs: s }),
        });
      }),
      (b = ({ values: e }) => {
        let t = n(),
          r = v(e),
          i = r.truncated
            ? t.formatMessage(
                {
                  id: `learning_blocks.spreadsheet_text_extraction.truncated`,
                  defaultMessage: `{count} requested; only {available, plural, one {# character is} other {# characters are}} available, so nothing is added`,
                },
                { count: r.count, available: r.result.length },
              )
            : r.fn === `MID`
              ? t.formatMessage(
                  {
                    id: `learning_blocks.spreadsheet_text_extraction.mid_caption`,
                    defaultMessage: `MID starts at position {start, number} and returns {count, plural, one {# character} other {# characters}}, including the starting character.`,
                  },
                  { start: r.start, count: r.count },
                )
              : r.fn === `LEFT`
                ? t.formatMessage(
                    {
                      id: `learning_blocks.spreadsheet_text_extraction.left_caption`,
                      defaultMessage: `LEFT returns the {count, plural, one {# character} other {# characters}} at the left edge in the original order`,
                    },
                    { count: r.count },
                  )
                : t.formatMessage(
                    {
                      id: `learning_blocks.spreadsheet_text_extraction.right_caption`,
                      defaultMessage: `RIGHT returns the {count, plural, one {# character} other {# characters}} at the right edge in the original order`,
                    },
                    { count: r.count },
                  );
        return (0, p.jsx)(s, { children: (0, p.jsx)(a, { content: i }) });
      }),
      (x = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = v(e),
          a = t === `thumbnail`,
          o = r.formatMessage(
            {
              id: `learning_blocks.spreadsheet_text_extraction.visual_aria`,
              defaultMessage: `Source cell A2 contains {source}. {formula} returns the text {result}, selecting positions {start} through {end} without changing the source.`,
            },
            i,
          );
        return a
          ? (0, p.jsx)(`div`, {
              role: `img`,
              "aria-label": o,
              className: `text-token-text-primary flex w-full items-center justify-center px-1`,
              style: { minHeight: 72 },
              children: (0, p.jsxs)(`div`, {
                className: `border-token-border-default bg-token-bg-primary w-full overflow-hidden rounded-md border`,
                style: { maxWidth: 76 },
                children: [
                  (0, p.jsxs)(`div`, {
                    className: `bg-token-bg-secondary border-token-border-default grid h-2.5 border-b`,
                    style: {
                      gridTemplateColumns: `10px minmax(0,1fr) minmax(0,1fr)`,
                    },
                    children: [
                      (0, p.jsx)(`span`, {
                        className: `border-token-border-default border-r`,
                      }),
                      (0, p.jsx)(`span`, {
                        className: `border-token-border-default border-r`,
                      }),
                      (0, p.jsx)(`span`, {}),
                    ],
                  }),
                  (0, p.jsxs)(`div`, {
                    className: `border-token-border-default grid h-3 border-b`,
                    style: {
                      gridTemplateColumns: `10px minmax(0,1fr) minmax(0,1fr)`,
                    },
                    children: [
                      (0, p.jsx)(`span`, {
                        className: `bg-token-bg-secondary border-token-border-default border-r`,
                      }),
                      (0, p.jsx)(`span`, {
                        className: `border-token-border-default border-r`,
                      }),
                      (0, p.jsx)(`span`, {
                        style: {
                          backgroundColor: `var(--learning-block-accent-surface, var(--bg-secondary))`,
                        },
                      }),
                    ],
                  }),
                  (0, p.jsx)(`div`, {
                    className: `grid gap-px px-1 py-1.5`,
                    style: {
                      gridTemplateColumns: `repeat(10, minmax(0, 1fr))`,
                    },
                    children: Array.from(i.source).map((e, t) => {
                      let n = t + 1,
                        r = n >= i.start && n <= i.end;
                      return (0, p.jsx)(
                        `span`,
                        {
                          className: `rounded-sm border`,
                          style: {
                            height: 11,
                            borderColor: r
                              ? `var(--learning-block-accent, var(--text-primary))`
                              : `var(--border-default)`,
                            backgroundColor: r
                              ? `var(--learning-block-accent, var(--text-primary))`
                              : `var(--bg-secondary)`,
                          },
                        },
                        `${n}-${e}`,
                      );
                    }),
                  }),
                ],
              }),
            })
          : (0, p.jsx)(`div`, {
              role: `img`,
              "aria-label": o,
              "data-learning-block-wide-width": `full`,
              "data-learning-block-spreadsheet-text-extraction": !0,
              className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-7`,
              children: (0, p.jsxs)(`div`, {
                className: `flex w-full max-w-[560px] flex-col gap-3`,
                children: [
                  (0, p.jsxs)(`div`, {
                    className: `border-token-border-default overflow-hidden rounded-xl border`,
                    children: [
                      (0, p.jsx)(`div`, {
                        className: `bg-token-bg-secondary border-token-border-default grid items-center border-b text-xs`,
                        children: (0, p.jsxs)(`div`, {
                          className: `grid min-w-0 items-center`,
                          style: {
                            gridTemplateColumns: `38px 30px minmax(0,1fr)`,
                          },
                          children: [
                            (0, p.jsx)(`span`, {
                              className: `text-token-text-secondary border-token-border-default border-r px-1 py-2 text-center font-semibold`,
                              children: `B2`,
                            }),
                            (0, p.jsx)(`span`, {
                              className: `text-token-text-tertiary px-1 text-center font-semibold`,
                              children: `fx`,
                            }),
                            (0, p.jsx)(`span`, {
                              className: `min-w-0 px-1 py-2 font-mono font-semibold break-all`,
                              children: i.formula,
                            }),
                          ],
                        }),
                      }),
                      (0, p.jsxs)(`div`, {
                        className: `bg-token-bg-secondary text-token-text-secondary border-token-border-default grid border-b text-xs font-semibold`,
                        style: {
                          gridTemplateColumns: `38px minmax(0,1fr) minmax(0,1fr)`,
                        },
                        children: [
                          (0, p.jsx)(`span`, {
                            className: `border-token-border-default border-r px-2 py-1.5 text-center`,
                          }),
                          (0, p.jsx)(`span`, {
                            className: `border-token-border-default border-r px-2 py-1.5 text-center`,
                            children: `A`,
                          }),
                          (0, p.jsx)(`span`, {
                            className: `px-2 py-1.5 text-center`,
                            children: `B`,
                          }),
                        ],
                      }),
                      (0, p.jsxs)(`div`, {
                        className: `grid text-xs`,
                        style: {
                          gridTemplateColumns: `38px minmax(0,1fr) minmax(0,1fr)`,
                        },
                        children: [
                          (0, p.jsx)(`span`, {
                            className: `bg-token-bg-secondary text-token-text-secondary border-token-border-default border-r px-2 py-3 text-center font-semibold`,
                            children: `2`,
                          }),
                          (0, p.jsx)(`span`, {
                            className: `border-token-border-default min-w-0 border-r px-3 py-3 font-mono font-semibold break-all`,
                            children: i.source,
                          }),
                          (0, p.jsx)(`span`, {
                            className: `min-w-0 px-3 py-3 font-mono font-semibold break-all`,
                            style: {
                              color: `var(--learning-block-accent, var(--text-primary))`,
                            },
                            children: `\"${i.result}\"`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, p.jsxs)(`div`, {
                    className: `flex flex-col gap-1.5`,
                    children: [
                      (0, p.jsxs)(`div`, {
                        className: `text-token-text-secondary flex items-center justify-between text-xs`,
                        children: [
                          (0, p.jsx)(`span`, {
                            children: r.formatMessage({
                              id: `learning_blocks.spreadsheet_text_extraction.positions`,
                              defaultMessage: `Character positions`,
                            }),
                          }),
                          (0, p.jsx)(`span`, {
                            className: `font-semibold`,
                            style: {
                              color: `var(--learning-block-accent, var(--text-primary))`,
                            },
                            children:
                              i.fn === `LEFT`
                                ? r.formatMessage({
                                    id: `learning_blocks.spreadsheet_text_extraction.left_edge`,
                                    defaultMessage: `← left edge`,
                                  })
                                : i.fn === `RIGHT`
                                  ? r.formatMessage({
                                      id: `learning_blocks.spreadsheet_text_extraction.right_edge`,
                                      defaultMessage: `right edge →`,
                                    })
                                  : r.formatMessage(
                                      {
                                        id: `learning_blocks.spreadsheet_text_extraction.mid_start`,
                                        defaultMessage: `start = {start}`,
                                      },
                                      { start: i.start },
                                    ),
                          }),
                        ],
                      }),
                      (0, p.jsx)(`div`, {
                        className: `grid gap-0.5 sm:gap-1`,
                        style: {
                          gridTemplateColumns: `repeat(10, minmax(0, 1fr))`,
                        },
                        children: Array.from(i.source).map((e, t) => {
                          let n = t + 1,
                            a = n >= i.start && n <= i.end,
                            o =
                              i.fn === `RIGHT`
                                ? n === i.source.length
                                : n === i.start;
                          return (0, p.jsxs)(
                            `div`,
                            {
                              className: `flex min-w-0 flex-col gap-1`,
                              children: [
                                (0, p.jsx)(`span`, {
                                  className: `text-token-text-tertiary text-center text-xs`,
                                  children: r.formatNumber(n),
                                }),
                                (0, p.jsx)(`span`, {
                                  "data-learning-block-spreadsheet-text-extraction-character":
                                    !0,
                                  className: `flex h-9 min-w-0 items-center justify-center rounded-md border text-lg font-semibold transition-colors ${a ? `` : `border-token-border-default bg-token-bg-secondary text-token-text-secondary`}`,
                                  style: a
                                    ? {
                                        backgroundColor: `var(--learning-block-accent-surface, var(--bg-secondary))`,
                                        borderColor: `var(--learning-block-accent, var(--text-primary))`,
                                        boxShadow: o
                                          ? `inset 0 0 0 1px var(--learning-block-accent, var(--text-primary))`
                                          : void 0,
                                        color: `var(--learning-block-accent, var(--text-primary))`,
                                      }
                                    : void 0,
                                  children: e,
                                }),
                              ],
                            },
                            `${n}-${e}`,
                          );
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
S();
export { b as Caption, y as Controls, x as Visualization };
//# sourceMappingURL=visualization-ebdb7d96ebcd.js.map
