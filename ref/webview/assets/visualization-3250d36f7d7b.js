import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { a as g, i as _, n as v, t as y } from "./model-5abcde22832d.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      (b = a()),
      (x = 26),
      (S = 10),
      (C = 48),
      (w = 34),
      (T = 52),
      (E = 380),
      (D = `var(--learning-block-accent)`),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = (e, t) =>
        t == null ? `` : e.formatNumber(t, { maximumFractionDigits: 0 })),
      (j = (e, t, n) =>
        n
          ? { x: 50 + (e.x - t.x) * 0.165, y: 16 + e.depth * 21 }
          : { x: e.x, y: w + e.depth * C }),
      (M = (e, t, n) => {
        let r = Math.hypot(t.x - e.x, t.y - e.y);
        return {
          x: e.x + ((t.x - e.x) / r) * n,
          y: e.y + ((t.y - e.y) / r) * n,
        };
      }),
      (N = (e) =>
        e.incoming === null || e.phase === `initial`
          ? null
          : (e.phase === `attach` ? e.path.slice(0, -1) : e.path)
              .map((t) => {
                let n = e.nodes[t];
                return !n || e.incoming === null
                  ? null
                  : `${e.incoming} ${e.incoming < n.key ? `<` : `>`} ${n.key}`;
              })
              .filter((e) => e !== null)
              .join(` \\!\\to\\! `)),
      (P = (e, n) => {
        if (n.phase === `initial`)
          return {
            detail: e.formatMessage(
              {
                id: `learningBlock.binarySearchTreeInsertion.initialDetail`,
                defaultMessage: `Compare incoming {incoming} with the root.`,
              },
              { incoming: A(e, n.incoming) },
            ),
            title: e.formatMessage({
              id: `learningBlock.binarySearchTreeInsertion.initialTitle`,
              defaultMessage: `Begin at the root`,
            }),
          };
        if (n.phase === `compare`) {
          let r = n.current === null ? null : n.nodes[n.current],
            i = n.child === null ? null : n.nodes[n.child],
            a = n.direction === `left`,
            o = {
              child: A(e, i?.key),
              current: A(e, r?.key),
              incoming: A(e, n.incoming),
            };
          return {
            detail: e.formatMessage(
              t(
                i
                  ? a
                    ? {
                        id: `learningBlock.binarySearchTreeInsertion.compareLeftOccupiedDetail`,
                        defaultMessage: `The left child of {current} is {child}; compare {incoming} there next.`,
                      }
                    : {
                        id: `learningBlock.binarySearchTreeInsertion.compareRightOccupiedDetail`,
                        defaultMessage: `The right child of {current} is {child}; compare {incoming} there next.`,
                      }
                  : a
                    ? {
                        id: `learningBlock.binarySearchTreeInsertion.compareLeftEmptyDetail`,
                        defaultMessage: `The left child of {current} is empty; this is the insertion position for {incoming}.`,
                      }
                    : {
                        id: `learningBlock.binarySearchTreeInsertion.compareRightEmptyDetail`,
                        defaultMessage: `The right child of {current} is empty; this is the insertion position for {incoming}.`,
                      },
              ),
              o,
            ),
            title: e.formatMessage(
              t(
                a
                  ? {
                      id: `learningBlock.binarySearchTreeInsertion.compareLeftTitle`,
                      defaultMessage: `{incoming} is smaller than {current}: go left`,
                    }
                  : {
                      id: `learningBlock.binarySearchTreeInsertion.compareRightTitle`,
                      defaultMessage: `{incoming} is larger than {current}: go right`,
                    },
              ),
              o,
            ),
          };
        }
        let r = n.nodes.at(-1),
          i = r?.parent === null ? null : n.nodes[r?.parent ?? -1],
          a =
            n.direction === `left`
              ? e.formatMessage({
                  id: `learningBlock.binarySearchTreeInsertion.leftSide`,
                  defaultMessage: `left`,
                })
              : e.formatMessage({
                  id: `learningBlock.binarySearchTreeInsertion.rightSide`,
                  defaultMessage: `right`,
                }),
          o = { incoming: A(e, n.incoming), parent: A(e, i?.key), side: a };
        return {
          detail: e.formatMessage(
            {
              id: `learningBlock.binarySearchTreeInsertion.attachDetail`,
              defaultMessage: `Attach {incoming} as the {side} child of {parent}; existing nodes stay in place.`,
            },
            o,
          ),
          title: e.formatMessage(
            {
              id: `learningBlock.binarySearchTreeInsertion.attachTitle`,
              defaultMessage: `Attach {incoming} as a new leaf`,
            },
            o,
          ),
        };
      }),
      (F = ({ active: e, inserted: t, label: n, point: r, radius: i }) =>
        (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(`circle`, {
              cx: r.x,
              cy: r.y,
              fill: t ? D : e ? `var(--learning-block-accent-surface)` : k,
              r: i,
              stroke: e || t ? D : O,
              strokeWidth: e || t ? 2.5 : 2,
            }),
            (0, b.jsx)(`foreignObject`, {
              height: i * 2,
              width: i * 2,
              x: r.x - i,
              y: r.y - i,
              children: (0, b.jsx)(`div`, {
                className: `text-lg font-semibold sm:text-xs`,
                style: {
                  alignItems: `center`,
                  color: t ? `var(--bg-primary)` : `var(--text-primary)`,
                  display: `flex`,
                  height: `100%`,
                  justifyContent: `center`,
                  width: `100%`,
                },
                children: n,
              }),
            }),
          ],
        })),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = i(),
          a = v(e),
          { frame: o } = a,
          s = t === `thumbnail`,
          c = o.nodes[0];
        if (!c) return null;
        let l = s ? S : x,
          u = o.nodes.map((e) => j(e, c, s)),
          d = new Set(o.path.slice(1).map((e) => `${o.nodes[e]?.parent}:${e}`)),
          f = o.current === null ? null : o.nodes[o.current],
          p = o.current === null ? null : u[o.current],
          m =
            o.phase === `compare` &&
            o.child === null &&
            f !== null &&
            p !== null,
          g =
            m && f
              ? {
                  depth: f.depth + 1,
                  x: _(f, o.direction === `left` ? `left` : `right`),
                }
              : null,
          y = g ? j(g, c, s) : null,
          O = Math.max(1, ...o.nodes.map((e) => e.depth), g?.depth ?? 0),
          k = w + O * C + x + 16,
          N =
            o.direction === `left`
              ? r.formatMessage({
                  id: `learningBlock.binarySearchTreeInsertion.directionLeft`,
                  defaultMessage: `left`,
                })
              : r.formatMessage({
                  id: `learningBlock.binarySearchTreeInsertion.directionRight`,
                  defaultMessage: `right`,
                }),
          I = P(r, o);
        return (0, b.jsxs)(`div`, {
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex h-full min-h-0 w-full flex-col items-center ${s ? `p-0` : `px-4 pb-4 sm:px-6`}`,
          children: [
            s
              ? null
              : (0, b.jsxs)(`div`, {
                  className: `flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs`,
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: (0, b.jsx)(n, {
                        id: `learningBlock.binarySearchTreeInsertion.sequenceLabel`,
                        defaultMessage: `Insert in order`,
                      }),
                    }),
                    (0, b.jsx)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: a.sequence.map((e) => {
                        let t = e === o.incoming,
                          n = o.nodes.some((t) => t.key === e);
                        return (0, b.jsx)(
                          `span`,
                          {
                            className: `inline-flex min-w-7 items-center justify-center rounded-full px-2 py-0.5 font-semibold`,
                            style: {
                              background: t
                                ? `var(--learning-block-accent-surface)`
                                : `transparent`,
                              color: t
                                ? D
                                : n
                                  ? `var(--text-primary)`
                                  : `var(--text-tertiary)`,
                              outline: t ? `1px solid ${D}` : `none`,
                            },
                            children: A(r, e),
                          },
                          e,
                        );
                      }),
                    }),
                  ],
                }),
            (0, b.jsxs)(`svg`, {
              "aria-label": r.formatMessage(
                {
                  id: `learningBlock.binarySearchTreeInsertion.visualizationAria`,
                  defaultMessage: `Binary search tree insertion. {title}. {detail}`,
                },
                I,
              ),
              className: s
                ? `block h-full w-full`
                : `block min-h-0 w-full flex-1 ${O >= 3 ? `max-w-[440px]` : `max-w-[500px]`}`,
              role: `img`,
              viewBox: s ? `0 0 100 100` : `${T} 0 ${E} ${k}`,
              children: [
                o.nodes.slice(1).map((e, t) => {
                  let n = t + 1,
                    r = e.parent === null ? null : u[e.parent],
                    i = u[n];
                  if (!r || !i) return null;
                  let a = o.phase === `compare` && o.child === n,
                    c = a || d.has(`${e.parent}:${n}`);
                  return (0, b.jsx)(
                    h,
                    {
                      from: M(r, i, l),
                      label: a && !s ? N : void 0,
                      labelClampBounds: {
                        bottom: k - 8,
                        left: 64,
                        right: 420,
                        top: 8,
                      },
                      labelColor: D,
                      labelFontSize: 14,
                      labelOffsetPx: 22,
                      strokeWidth: c ? 2.5 : 2,
                      to: M(i, r, l),
                      variant: c ? `solidAccent` : `solidNeutral`,
                    },
                    `${o.nodes[e.parent ?? -1]?.key}-${e.key}`,
                  );
                }),
                m && p && y
                  ? (0, b.jsxs)(`g`, {
                      children: [
                        (0, b.jsx)(h, {
                          from: M(p, y, l),
                          label: s ? void 0 : N,
                          labelClampBounds: {
                            bottom: k - 8,
                            left: 64,
                            right: 420,
                            top: 8,
                          },
                          labelColor: D,
                          labelFontSize: 14,
                          labelOffsetPx: 22,
                          strokeWidth: 2.5,
                          to: M(y, p, l - 2),
                          variant: `roundedArrowAccent`,
                        }),
                        (0, b.jsx)(`circle`, {
                          cx: y.x,
                          cy: y.y,
                          fill: `transparent`,
                          r: l - 2,
                          stroke: D,
                          strokeDasharray: `4 4`,
                          strokeWidth: 1.5,
                        }),
                      ],
                    })
                  : null,
                o.nodes.map((e, t) => {
                  let n = u[t];
                  return n
                    ? (0, b.jsx)(
                        F,
                        {
                          active: o.phase === `compare` && t === o.current,
                          inserted: o.phase === `attach` && t === o.current,
                          label: A(r, e.key),
                          point: n,
                          radius: l,
                        },
                        e.key,
                      )
                    : null;
                }),
              ],
            }),
          ],
        });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let t = i(),
          { frame: n } = v(e),
          r = P(t, n),
          a = N(n);
        return (0, b.jsxs)(d, {
          reserveLines: 2,
          children: [
            (0, b.jsx)(l, {
              content: a ?? r.title,
              format: a ? `katex` : `text`,
              variant: `title`,
            }),
            (0, b.jsx)(l, { content: r.detail }),
          ],
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = v(e),
          a = y.indexOf(r.values.insertionSequence),
          s = P(n, r.frame);
        return (0, b.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.binarySearchTreeInsertion.controlsHelp`,
            defaultMessage: `Choose an insertion order, then move through each comparison and leaf attachment.`,
          }),
          children: (0, b.jsx)(p, {
            inputs: [
              {
                ariaLabel: n.formatMessage({
                  id: `learningBlock.binarySearchTreeInsertion.sequenceAria`,
                  defaultMessage: `Insertion order`,
                }),
                max: 2,
                min: 0,
                onChange: (e) => {
                  t(
                    { insertionSequence: y[Math.round(e)] ?? `mixed`, step: 0 },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
                options: [
                  {
                    label: n.formatMessage({
                      id: `learningBlock.binarySearchTreeInsertion.mixed`,
                      defaultMessage: `Mixed`,
                    }),
                    value: 0,
                  },
                  {
                    label: n.formatMessage({
                      id: `learningBlock.binarySearchTreeInsertion.balanced`,
                      defaultMessage: `Balanced order`,
                    }),
                    value: 1,
                  },
                  {
                    label: n.formatMessage({
                      id: `learningBlock.binarySearchTreeInsertion.ascending`,
                      defaultMessage: `Ascending order`,
                    }),
                    value: 2,
                  },
                ],
                step: 1,
                value: a,
              },
              {
                ariaLabel: n.formatMessage({
                  id: `learningBlock.binarySearchTreeInsertion.stepAria`,
                  defaultMessage: `Insertion trace step`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.binarySearchTreeInsertion.stepAriaValue`,
                    defaultMessage: `Step {step} of {total}: {state}`,
                  },
                  {
                    state: s.title,
                    step: n.formatNumber(r.values.step + 1),
                    total: n.formatNumber(r.maxStep + 1),
                  },
                ),
                max: r.maxStep,
                min: 0,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, step: Math.round(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: r.values.step,
              },
            ],
          }),
        });
      }));
  }))();
}
z();
export {
  L as BinarySearchTreeInsertionCaption,
  R as BinarySearchTreeInsertionControls,
  I as BinarySearchTreeInsertionVisualization,
};
//# sourceMappingURL=visualization-3250d36f7d7b.js.map
