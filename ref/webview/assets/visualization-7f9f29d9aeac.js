import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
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
import { n as g, r as _, t as v } from "./button-a9047f567576.js";
import {
  a as y,
  c as b,
  d as x,
  i as S,
  l as C,
  o as w,
  r as T,
  s as E,
  t as D,
  u as O,
} from "./model-9eabfa87d180.js";
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (s(),
      (k = i()),
      n(),
      c(),
      _(),
      f(),
      m(),
      E(),
      (A = a()),
      (j = 640),
      (M = 344),
      (N = 72),
      (P = 64),
      (F = 84),
      (I = 112),
      (L = 200),
      (R = 40),
      (z = [
        { x: 564, y: 144 },
        { x: 612, y: 144 },
        { x: 628, y: 176 },
        { x: 628, y: 272 },
        { x: 612, y: 288 },
        { x: 28, y: 288 },
        { x: 12, y: 272 },
        { x: 12, y: 176 },
        { x: 28, y: 144 },
        { x: 76, y: 144 },
      ]),
      (B = `var(--learning-block-color-primary)`),
      (V = `var(--learning-block-color-companion)`),
      (H = `var(--text-secondary)`),
      (U = (e) => F + e * 80),
      (W = (e) => U(e) + N / 2),
      (G = (e, t) =>
        t === `circular`
          ? e.formatMessage({
              id: `learningBlock.arrayQueueFrontRear.mode.circular`,
              defaultMessage: `Circular`,
            })
          : e.formatMessage({
              id: `learningBlock.arrayQueueFrontRear.mode.linear`,
              defaultMessage: `Linear`,
            })),
      (K = (e, t) => {
        switch (w(t)) {
          case `empty`:
            return e.formatMessage({
              id: `learningBlock.arrayQueueFrontRear.state.empty`,
              defaultMessage: `Empty`,
            });
          case `full`:
            return e.formatMessage({
              id: `learningBlock.arrayQueueFrontRear.state.full`,
              defaultMessage: `Full`,
            });
          case `rear-at-last-index`:
            return e.formatMessage({
              id: `learningBlock.arrayQueueFrontRear.state.rearAtLastIndex`,
              defaultMessage: `Rear is at the last index`,
            });
          case `ready`:
            return e.formatMessage({
              id: `learningBlock.arrayQueueFrontRear.state.ready`,
              defaultMessage: `Ready`,
            });
        }
      }),
      (q = (e, t) =>
        t.lastEvent === `enqueue` && t.lastItem
          ? t.wrappedPointer === `rear`
            ? e.formatMessage(
                {
                  id: `learningBlock.arrayQueueFrontRear.message.enqueueWrapped`,
                  defaultMessage: `Enqueued {item} at index {index, number}. Rear wrapped to index 0.`,
                },
                { item: t.lastItem, index: t.rear },
              )
            : e.formatMessage(
                {
                  id: `learningBlock.arrayQueueFrontRear.message.enqueue`,
                  defaultMessage: `Enqueued {item} at index {index, number}. Rear advanced.`,
                },
                { item: t.lastItem, index: t.rear },
              )
          : t.lastEvent === `dequeue` && t.lastItem
            ? t.count === 0
              ? e.formatMessage(
                  {
                    id: `learningBlock.arrayQueueFrontRear.message.dequeueEmpty`,
                    defaultMessage: `Dequeued {item}. The queue is empty, so front and rear are -1.`,
                  },
                  { item: t.lastItem },
                )
              : t.wrappedPointer === `front`
                ? e.formatMessage(
                    {
                      id: `learningBlock.arrayQueueFrontRear.message.dequeueWrapped`,
                      defaultMessage: `Dequeued {item}. Front wrapped to index {index, number}.`,
                    },
                    { item: t.lastItem, index: t.front },
                  )
                : e.formatMessage(
                    {
                      id: `learningBlock.arrayQueueFrontRear.message.dequeue`,
                      defaultMessage: `Dequeued {item}. Front advanced to index {index, number}.`,
                    },
                    { item: t.lastItem, index: t.front },
                  )
            : t.lastEvent === `reset`
              ? e.formatMessage({
                  id: `learningBlock.arrayQueueFrontRear.message.reset`,
                  defaultMessage: `Queue reset.`,
                })
              : null),
      (J = (e, t) => {
        let n = w(t);
        return n === `empty`
          ? e.formatMessage({
              id: `learningBlock.arrayQueueFrontRear.constraint.empty`,
              defaultMessage: `There is no item to dequeue.`,
            })
          : n === `full`
            ? e.formatMessage(
                {
                  id: `learningBlock.arrayQueueFrontRear.constraint.full`,
                  defaultMessage: `All {capacity, number} array cells are occupied.`,
                },
                { capacity: 6 },
              )
            : n === `rear-at-last-index`
              ? e.formatMessage({
                  id: `learningBlock.arrayQueueFrontRear.constraint.rearAtLastIndex`,
                  defaultMessage: `In this non-shifting linear queue, enqueue is unavailable when rear is at the last index. Vacated cells before front cannot be reused.`,
                })
              : null;
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = O(e),
          i = G(t, n.mode);
        return (0, A.jsx)(d, {
          children: (0, A.jsx)(l, {
            children:
              n.count === 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.arrayQueueFrontRear.caption.empty`,
                      defaultMessage: `{mode} queue: empty; front and rear unset.`,
                    },
                    { mode: i },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.arrayQueueFrontRear.caption.state`,
                      defaultMessage: `{mode} queue: {count, plural, one {# item} other {# items}}, front {front, number} → rear {rear, number}.`,
                    },
                    { mode: i, count: n.count, front: n.front, rear: n.rear },
                  ),
          }),
        });
      }),
      (X = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = O(e),
          s = D.allowedValues.indexOf(a.mode),
          c = a.front >= 0 ? a.slots[a.front] : null,
          l = y(a.nextItemNumber),
          d = (e, t) => {
            (0, k.startTransition)(() => {
              n(e, t);
            });
          },
          f = (e) => {
            (0, k.startTransition)(() => {
              n((t) => e(O(t)), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT);
            });
          };
        return (0, A.jsxs)(u, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.arrayQueueFrontRear.controlsDescription`,
            defaultMessage: `Choose linear or circular mode, then enqueue at the rear or dequeue from the front. Changing mode resets the example.`,
          }),
          children: [
            (0, A.jsx)(p, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.arrayQueueFrontRear.mode.ariaLabel`,
                    defaultMessage: `Queue mode`,
                  }),
                  min: 0,
                  max: D.allowedValues.length - 1,
                  step: 1,
                  value: Math.max(0, s),
                  options: D.allowedValues.map((e, t) => ({
                    value: t,
                    label: G(i, x(e)),
                  })),
                  onChange: (e) =>
                    d(
                      C(x(D.allowedValues[e])),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, A.jsxs)(g, {
              columns: 2,
              role: `group`,
              "aria-label": i.formatMessage({
                id: `learningBlock.arrayQueueFrontRear.action.groupLabel`,
                defaultMessage: `Queue actions`,
              }),
              children: [
                (0, A.jsx)(v, {
                  disabled: b(a),
                  onClick: () => f(S),
                  children: i.formatMessage(
                    {
                      id: `learningBlock.arrayQueueFrontRear.action.enqueue`,
                      defaultMessage: `Enqueue {item}`,
                    },
                    { item: l },
                  ),
                }),
                (0, A.jsx)(v, {
                  disabled: a.count === 0,
                  onClick: () => f(T),
                  children: c
                    ? i.formatMessage(
                        {
                          id: `learningBlock.arrayQueueFrontRear.action.dequeueItem`,
                          defaultMessage: `Dequeue {item}`,
                        },
                        { item: c },
                      )
                    : i.formatMessage({
                        id: `learningBlock.arrayQueueFrontRear.action.dequeue`,
                        defaultMessage: `Dequeue`,
                      }),
                }),
                (0, A.jsx)(v, {
                  onClick: () => f((e) => C(e.mode)),
                  children: (0, A.jsx)(t, {
                    id: `learningBlock.arrayQueueFrontRear.action.reset`,
                    defaultMessage: `Reset`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (Z = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = (0, k.useId)().replaceAll(`:`, ``),
          o = (0, k.useDeferredValue)(e),
          s = O(o),
          c = n === `thumbnail`,
          l = K(i, s),
          u = w(s),
          d = G(i, s.mode),
          f =
            s.wrappedPointer === `front`
              ? B
              : s.wrappedPointer === `rear`
                ? V
                : H,
          p = s.front >= 0 ? s.slots[s.front] : null,
          m = s.rear >= 0 ? s.slots[s.rear] : null,
          g = q(i, s),
          _ = J(i, s),
          v = i.formatMessage(
            {
              id: `learningBlock.arrayQueueFrontRear.visualizationDescription`,
              defaultMessage: `{mode} array queue with {count, number} of {capacity, plural, one {# cell} other {# cells}} occupied. Front is index {front, number}, containing {frontValue}. Rear is index {rear, number}, containing {rearValue}. State: {state}.`,
            },
            {
              mode: d,
              count: s.count,
              capacity: 6,
              front: s.front,
              rear: s.rear,
              frontValue:
                p ??
                i.formatMessage({
                  id: `learningBlock.arrayQueueFrontRear.value.none`,
                  defaultMessage: `nothing`,
                }),
              rearValue:
                m ??
                i.formatMessage({
                  id: `learningBlock.arrayQueueFrontRear.value.none`,
                  defaultMessage: `nothing`,
                }),
              state: l,
            },
          ),
          y = i.formatMessage({
            id: `learningBlock.arrayQueueFrontRear.pointer.front`,
            defaultMessage: `Front`,
          }),
          b = i.formatMessage({
            id: `learningBlock.arrayQueueFrontRear.pointer.rear`,
            defaultMessage: `Rear`,
          }),
          x = i.formatMessage({
            id: `learningBlock.arrayQueueFrontRear.pointer.emptyFront`,
            defaultMessage: `Front: none`,
          }),
          S = i.formatMessage({
            id: `learningBlock.arrayQueueFrontRear.pointer.emptyRear`,
            defaultMessage: `Rear: none`,
          }),
          C = i.formatMessage({
            id: `learningBlock.arrayQueueFrontRear.cell.vacatedDescription`,
            defaultMessage: `Crossed cells are vacated and cannot be reused in this non-shifting linear queue.`,
          });
        return (0, A.jsxs)(`div`, {
          className: `flex h-full w-full flex-col items-center justify-center ${c ? `p-6` : `learning-block-wide-safe-spacing gap-2 px-6 pt-6 pb-6`}`,
          children: [
            (0, A.jsxs)(`svg`, {
              width: `100%`,
              height: c ? `100%` : void 0,
              viewBox: `0 0 ${j} ${M}`,
              role: `img`,
              "aria-label": v,
              "aria-describedby":
                u === `rear-at-last-index`
                  ? `${a}-vacated-description`
                  : void 0,
              className: c
                ? `text-token-text-primary h-full max-h-none w-full max-w-none`
                : `text-token-text-primary min-h-0 w-full max-w-[640px] flex-1`,
              children: [
                u === `rear-at-last-index`
                  ? (0, A.jsx)(`desc`, {
                      id: `${a}-vacated-description`,
                      children: C,
                    })
                  : null,
                s.slots.map((e, t) => {
                  let n = s.mode === `linear` && s.count > 0 && t < s.front,
                    r = t === s.front,
                    a = t === s.rear,
                    o = r ? B : a ? V : `var(--border-heavy)`,
                    c = r || a ? 2.5 : 1.4;
                  return (0, A.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, A.jsx)(`rect`, {
                          x: U(t),
                          y: I,
                          width: N,
                          height: P,
                          rx: `8`,
                          fill: o,
                        }),
                        (0, A.jsx)(`rect`, {
                          x: U(t) + c,
                          y: I + c,
                          width: N - c * 2,
                          height: P - c * 2,
                          rx: 8 - c,
                          fill: `var(--bg-primary)`,
                        }),
                        (0, A.jsx)(`foreignObject`, {
                          x: U(t),
                          y: I,
                          width: N,
                          height: P,
                          pointerEvents: `none`,
                          children: (0, A.jsx)(`div`, {
                            className: [
                              `flex h-full w-full items-center justify-center`,
                              e
                                ? `text-token-text-primary text-xs font-semibold`
                                : `text-token-text-secondary text-xs`,
                            ].join(` `),
                            children: e ?? (n ? null : `—`),
                          }),
                        }),
                        n
                          ? (0, A.jsxs)(`g`, {
                              "aria-hidden": !0,
                              children: [
                                (0, A.jsx)(h, {
                                  from: { x: U(t) + 22, y: 132 },
                                  to: { x: U(t) + N - 22, y: 156 },
                                  variant: `solidNeutral`,
                                  color: `var(--text-secondary)`,
                                  strokeWidth: 1.5,
                                }),
                                (0, A.jsx)(h, {
                                  from: { x: U(t) + N - 22, y: 132 },
                                  to: { x: U(t) + 22, y: 156 },
                                  variant: `solidNeutral`,
                                  color: `var(--text-secondary)`,
                                  strokeWidth: 1.5,
                                }),
                              ],
                            })
                          : null,
                        (0, A.jsx)(`text`, {
                          x: W(t),
                          y: `200`,
                          textAnchor: `middle`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          children: i.formatNumber(t, { useGrouping: !1 }),
                        }),
                      ],
                    },
                    `cell-${t}`,
                  );
                }),
                s.front >= 0
                  ? (0, A.jsxs)(`g`, {
                      children: [
                        (0, A.jsx)(`foreignObject`, {
                          "data-array-queue-label": `front`,
                          x: W(s.front) - L / 2,
                          y: `32`,
                          width: L,
                          height: R,
                          overflow: `visible`,
                          children: (0, A.jsx)(`div`, {
                            className: `flex h-full w-full items-center justify-center px-1 text-center text-xs leading-4 font-semibold [overflow-wrap:anywhere] break-words`,
                            style: { color: B },
                            children: y,
                          }),
                        }),
                        (0, A.jsx)(h, {
                          from: { x: W(s.front), y: 80 },
                          to: { x: W(s.front), y: 104 },
                          variant: `roundedArrowAccent`,
                          color: B,
                          strokeWidth: 2.5,
                          arrowHeadLength: 6,
                          arrowHeadHalfWidth: 4,
                        }),
                      ],
                    })
                  : (0, A.jsx)(`foreignObject`, {
                      "data-array-queue-label": `empty-front`,
                      x: j / 2 - 180,
                      y: `32`,
                      width: `360`,
                      height: R,
                      overflow: `visible`,
                      children: (0, A.jsx)(`div`, {
                        className: `text-token-text-secondary flex h-full w-full items-center justify-center px-1 text-center text-xs leading-4 [overflow-wrap:anywhere] break-words`,
                        children: x,
                      }),
                    }),
                s.rear >= 0
                  ? (0, A.jsxs)(`g`, {
                      children: [
                        (0, A.jsx)(h, {
                          from: { x: W(s.rear), y: 224 },
                          to: { x: W(s.rear), y: 184 },
                          variant: `roundedArrowAccent`,
                          color: V,
                          strokeWidth: 2.5,
                          arrowHeadLength: 6,
                          arrowHeadHalfWidth: 4,
                        }),
                        (0, A.jsx)(`foreignObject`, {
                          "data-array-queue-label": `rear`,
                          x: W(s.rear) - L / 2,
                          y: `232`,
                          width: L,
                          height: R,
                          overflow: `visible`,
                          children: (0, A.jsx)(`div`, {
                            className: `flex h-full w-full items-center justify-center px-1 text-center text-xs leading-4 font-semibold [overflow-wrap:anywhere] break-words`,
                            style: { color: V },
                            children: b,
                          }),
                        }),
                      ],
                    })
                  : (0, A.jsx)(`foreignObject`, {
                      "data-array-queue-label": `empty-rear`,
                      x: j / 2 - 180,
                      y: `232`,
                      width: `360`,
                      height: R,
                      overflow: `visible`,
                      children: (0, A.jsx)(`div`, {
                        className: `text-token-text-secondary flex h-full w-full items-center justify-center px-1 text-center text-xs leading-4 [overflow-wrap:anywhere] break-words`,
                        children: S,
                      }),
                    }),
                s.mode === `circular`
                  ? (0, A.jsxs)(`g`, {
                      children: [
                        z.slice(0, -1).map((e, t) => {
                          let n = z[t + 1],
                            r = t === z.length - 2,
                            i = s.wrappedPointer !== null;
                          return (0, A.jsx)(
                            h,
                            {
                              "data-array-queue-wrap-segment": t,
                              className: `transition-colors`,
                              from: e,
                              to: n,
                              variant: r
                                ? `roundedArrowAccent`
                                : i
                                  ? `solidAccent`
                                  : `guideDashed`,
                              color: f,
                              strokeWidth: i ? 3 : 1.8,
                              opacity: 1,
                              dashArray: i ? void 0 : `5 5`,
                              arrowHeadLength: 8,
                              arrowHeadHalfWidth: 4,
                            },
                            `wrap-segment-${t}`,
                          );
                        }),
                        c
                          ? null
                          : (0, A.jsx)(`foreignObject`, {
                              "data-array-queue-label": `wrap`,
                              x: `120`,
                              y: `304`,
                              width: `400`,
                              height: `32`,
                              overflow: `visible`,
                              children: (0, A.jsx)(`div`, {
                                className: `text-token-text-secondary flex h-full w-full items-start justify-center px-1 text-center text-xs leading-4 [overflow-wrap:anywhere] break-words`,
                                children: (0, A.jsx)(t, {
                                  id: `learningBlock.arrayQueueFrontRear.wraparound`,
                                  defaultMessage: `Wrap to index {index, number}`,
                                  values: { index: 0 },
                                }),
                              }),
                            }),
                      ],
                    })
                  : null,
              ],
            }),
            (0, A.jsxs)(`div`, {
              className: `sr-only`,
              "aria-live": `polite`,
              children: [g, ` `, _],
            }),
          ],
        });
      }));
  }))();
}
Q();
export {
  Y as ArrayQueueFrontRearCaption,
  X as ArrayQueueFrontRearControls,
  Z as ArrayQueueFrontRearVisualization,
};
//# sourceMappingURL=visualization-7f9f29d9aeac.js.map
