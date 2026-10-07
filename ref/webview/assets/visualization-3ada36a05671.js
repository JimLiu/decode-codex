import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { i as d, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { n as p, r as m, t as h } from "./button-a9047f567576.js";
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = (e) =>
      Number.isFinite(e) ? Math.min(4, Math.max(0, Math.round(e))) : 2),
      (_ = (e, t) => g(g(e) + t)),
      (v = (e) =>
        Array.from({ length: g(e) + 1 }, (e, t) => ({
          level: t,
          count: 2 ** t,
          fraction: t === 0 ? `1` : `1/${2 ** t}`,
        }))));
  }))();
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = `_denseNote_1b2a5_1`), (x = { denseNote: b }));
  }))();
}
var C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      n(),
      s(),
      m(),
      d(),
      y(),
      S(),
      (C = i()),
      (w = [
        t({
          defaultMessage: `Whole`,
          id: `learning-block.note-value-tree-v5.whole`,
        }),
        t({
          defaultMessage: `Half`,
          id: `learning-block.note-value-tree-v5.half`,
        }),
        t({
          defaultMessage: `Quarter`,
          id: `learning-block.note-value-tree-v5.quarter`,
        }),
        t({
          defaultMessage: `Eighth`,
          id: `learning-block.note-value-tree-v5.eighth`,
        }),
        t({
          defaultMessage: `Sixteenth`,
          id: `learning-block.note-value-tree-v5.sixteenth`,
        }),
      ]),
      (T = ({ level: e, active: t, thumbnail: n }) => {
        let r = t
            ? `var(--learning-block-accent)`
            : `var(--learning-block-color-primary)`,
          i = e < 2 ? `var(--bg-primary)` : r,
          a = n ? 10 : 12,
          o = n ? 7 : 8,
          s = n ? 19 : 23;
        return (0, C.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: n ? `h-7 w-5` : e === 4 ? `${x.denseNote} h-9` : `h-9 w-6`,
          viewBox: `0 0 24 38`,
          children: [
            (0, C.jsx)(`ellipse`, {
              cx: `10`,
              cy: `29`,
              fill: i,
              rx: a / 2,
              ry: o / 2,
              stroke: r,
              strokeWidth: `1.8`,
              transform: `rotate(-16 10 29)`,
            }),
            e > 0
              ? (0, C.jsx)(`line`, {
                  stroke: r,
                  strokeLinecap: `round`,
                  strokeWidth: `1.8`,
                  x1: `15`,
                  x2: `15`,
                  y1: `27`,
                  y2: 27 - s,
                })
              : null,
            e > 2
              ? (0, C.jsx)(`path`, {
                  d: `M 15 ${27 - s} Q 24 ${31 - s} 17 ${38 - s}`,
                  fill: `none`,
                  stroke: r,
                  strokeLinecap: `round`,
                  strokeWidth: `1.8`,
                })
              : null,
            e > 3
              ? (0, C.jsx)(`path`, {
                  d: `M 15 ${32 - s} Q 23 ${36 - s} 17 ${42 - s}`,
                  fill: `none`,
                  stroke: r,
                  strokeLinecap: `round`,
                  strokeWidth: `1.8`,
                })
              : null,
          ],
        });
      }),
      (E = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = g(e.stage),
          a = v(4),
          o = t === `thumbnail`,
          s = v(i),
          c = o && i > 0 ? s.slice(-2) : o ? s : a,
          l = c[0].level,
          u = o ? 13 : 22,
          d = o ? 28 : 48,
          p = u + (c.length - 1) * d + (o ? 18 : 24),
          m = n.formatMessage(
            {
              defaultMessage: `Note-value tree highlighting {count, plural, one {# {name} note} other {# {name} notes}}. Each row has the same total duration, and every note divides into two notes in the row below.`,
              id: `learning-block.note-value-tree-v5.visual-aria`,
            },
            { count: 2 ** i, name: n.formatMessage(w[i]) },
          );
        return (0, C.jsxs)(`div`, {
          "aria-label": m,
          "data-learning-block-wide-width": `44rem`,
          className: o
            ? `text-token-text-primary flex w-full min-w-0 items-center justify-center px-2 py-2`
            : `text-token-text-primary flex w-full min-w-0 flex-col px-6 pb-6`,
          role: `img`,
          children: [
            o
              ? null
              : (0, C.jsxs)(`div`, {
                  className: `mb-2 flex min-h-5 min-w-0 flex-wrap items-baseline justify-center gap-x-1 text-center text-xs sm:hidden`,
                  children: [
                    (0, C.jsx)(`span`, {
                      className: `font-semibold`,
                      style: { color: `var(--learning-block-accent)` },
                      children: n.formatMessage(w[i]),
                    }),
                    (0, C.jsxs)(`span`, {
                      className: `text-token-text-secondary`,
                      children: [2 ** i, ` × `, i === 0 ? `1` : `1/${2 ** i}`],
                    }),
                  ],
                }),
            (0, C.jsxs)(`div`, {
              className: o
                ? `flex w-full min-w-0`
                : `flex w-full min-w-0 gap-x-3`,
              children: [
                (0, C.jsxs)(`div`, {
                  className: `relative min-w-0 flex-1`,
                  style: { height: p },
                  children: [
                    (0, C.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      className: `absolute inset-0 h-full w-full`,
                      preserveAspectRatio: `none`,
                      viewBox: `0 0 600 ${p}`,
                      children: c.slice(1).flatMap(({ level: e, count: t }) => {
                        let n = t / 2,
                          r = e - l,
                          a = u + (r - 1) * d + (o ? 4 : 16),
                          s = u + r * d - (o ? 12 : 20);
                        return Array.from({ length: t }, (r, o) => {
                          let c = Math.floor(o / 2);
                          return (0, C.jsx)(
                            f,
                            {
                              color: `var(--text-tertiary)`,
                              from: { x: ((c + 0.5) * 600) / n, y: a },
                              opacity: e === i ? 0.8 : 0.38,
                              strokeWidth: e === i ? 1.8 : 1.3,
                              to: { x: ((o + 0.5) * 600) / t, y: s },
                              variant: `solidNeutral`,
                            },
                            `${e}-${o}`,
                          );
                        });
                      }),
                    }),
                    c.map(({ level: e, count: t }) => {
                      let n = e === i,
                        r = e - l;
                      return (0, C.jsxs)(
                        `div`,
                        {
                          className: `absolute inset-x-0`,
                          style: { top: u + r * d - (o ? 12 : 22) },
                          children: [
                            (0, C.jsx)(`div`, {
                              className: `grid min-w-0`,
                              style: {
                                gridTemplateColumns: `repeat(${t}, minmax(0, 1fr))`,
                              },
                              children: Array.from({ length: t }, (t, r) =>
                                (0, C.jsx)(
                                  `div`,
                                  {
                                    className: `flex justify-center`,
                                    children: (0, C.jsx)(T, {
                                      active: n,
                                      level: e,
                                      thumbnail: o,
                                    }),
                                  },
                                  r,
                                ),
                              ),
                            }),
                            (0, C.jsx)(`div`, {
                              "aria-hidden": `true`,
                              className: `mt-0.5 grid h-1.5 w-full overflow-hidden rounded-full`,
                              style: {
                                gridTemplateColumns: `repeat(${t}, minmax(0, 1fr))`,
                              },
                              children: Array.from({ length: t }, (e, t) =>
                                (0, C.jsx)(
                                  `span`,
                                  {
                                    className: `min-w-0 border-e last:border-e-0`,
                                    style: {
                                      backgroundColor: n
                                        ? `var(--learning-block-accent)`
                                        : `var(--learning-block-color-primary)`,
                                      borderColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                                      opacity: n ? 0.76 : 0.28,
                                    },
                                  },
                                  t,
                                ),
                              ),
                            }),
                          ],
                        },
                        e,
                      );
                    }),
                  ],
                }),
                (0, C.jsx)(`div`, {
                  className: `relative hidden w-36 shrink-0 sm:block`,
                  style: { height: p },
                  children: o
                    ? null
                    : c.map(({ level: e, count: t, fraction: r }) =>
                        (0, C.jsxs)(
                          `div`,
                          {
                            className: `absolute inset-x-0 flex min-w-0 flex-wrap items-baseline gap-x-1`,
                            style: { top: u + (e - l) * d - 4 },
                            children: [
                              (0, C.jsx)(`span`, {
                                className:
                                  e === i
                                    ? `text-xs font-semibold`
                                    : `text-token-text-secondary text-xs`,
                                style:
                                  e === i
                                    ? { color: `var(--learning-block-accent)` }
                                    : void 0,
                                children: n.formatMessage(w[e]),
                              }),
                              (0, C.jsxs)(`span`, {
                                className: `text-token-text-tertiary text-xs`,
                                children: [t, ` × `, r],
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                }),
              ],
            }),
          ],
        });
      }),
      (D = ({ values: e, setValues: t }) => {
        let n = r(),
          i = g(e.stage),
          o = (e) =>
            t(
              (t) => ({ ...t, stage: _(t.stage, e) }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
            );
        return (0, C.jsx)(l, {
          screenReaderContent: n.formatMessage({
            defaultMessage: `Use the buttons to move between longer and shorter note values.`,
            id: `learning-block.note-value-tree-v5.controls-help`,
          }),
          children: (0, C.jsxs)(p, {
            "aria-label": n.formatMessage({
              defaultMessage: `Change note-value subdivision`,
              id: `learning-block.note-value-tree-v5.controls-aria`,
            }),
            columns: 2,
            role: `group`,
            children: [
              (0, C.jsx)(h, {
                disabled: i === 0,
                onClick: () => o(-1),
                children: n.formatMessage({
                  defaultMessage: `← Merge`,
                  id: `learning-block.note-value-tree-v5.merge`,
                }),
              }),
              (0, C.jsx)(h, {
                disabled: i === 4,
                onClick: () => o(1),
                children: n.formatMessage({
                  defaultMessage: `Subdivide →`,
                  id: `learning-block.note-value-tree-v5.subdivide`,
                }),
              }),
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        let t = r(),
          n = g(e.stage),
          i =
            n === 0
              ? t.formatMessage({
                  defaultMessage: `One whole note is the complete duration`,
                  id: `learning-block.note-value-tree-v5.caption-whole`,
                })
              : t.formatMessage(
                  {
                    defaultMessage: `{count, plural, one {# {name} note equals} other {# {name} notes equal}} one whole note`,
                    id: `learning-block.note-value-tree-v5.caption-subdivided`,
                  },
                  { count: 2 ** n, name: t.formatMessage(w[n]) },
                );
        return (0, C.jsx)(u, {
          reserveLines: 1,
          children: (0, C.jsx)(c, { content: i }),
        });
      }));
  }))();
}
k();
export { O as Caption, D as Controls, E as Visualization };
//# sourceMappingURL=visualization-3ada36a05671.js.map
