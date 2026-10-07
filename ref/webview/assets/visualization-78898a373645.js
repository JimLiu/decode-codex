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
import { a as ee, i as te } from "./format-number-input-b026fe0339b2.js";
import { r as f, t as ne } from "./input-selector-group-55b516b8b3e2.js";
import { i as re, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as ie } from "./type-bc36333e58e1.js";
var h, g, _, v, y, b, ae, x, S, C;
function w() {
  return (w = e(() => {
    (ie(),
      (h = {
        allowedValues: m.parameters.operation.allowedValues,
        defaultValue: m.parameters.operation.defaultValue,
      }),
      (g = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (_ = { operation: h.defaultValue, step: g.defaultValue }),
      (v = (e, t, n) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e), t), n) : t),
      (y = (e) => ({
        operation: h.allowedValues.includes(e.operation)
          ? e.operation
          : _.operation,
        step: v(e.step ?? _.step, g.min, g.max),
      })),
      (b = [
        {
          assignment: `X → null`,
          chain: `head -> A -> B -> C -> null; X -> null`,
          links: [
            { from: `A`, to: `B`, kind: `active` },
            { from: `B`, to: `C`, kind: `active` },
            { from: `X`, to: `null`, kind: `new` },
            { from: `C`, to: `null`, kind: `active` },
          ],
          showX: !0,
          showPrev: !1,
          showTarget: !1,
          targetPointsToB: !1,
          detachedNode: `X`,
        },
        {
          assignment: `X → C`,
          chain: `head -> A -> B -> C -> null; X -> C`,
          links: [
            { from: `A`, to: `B`, kind: `active` },
            { from: `B`, to: `C`, kind: `old` },
            { from: `X`, to: `C`, kind: `new` },
            { from: `C`, to: `null`, kind: `active` },
          ],
          showX: !0,
          showPrev: !1,
          showTarget: !1,
          targetPointsToB: !1,
          detachedNode: `X`,
        },
        {
          assignment: `B → X`,
          chain: `head -> A -> B -> X -> C -> null`,
          links: [
            { from: `A`, to: `B`, kind: `active` },
            { from: `B`, to: `C`, kind: `old` },
            { from: `B`, to: `X`, kind: `new` },
            { from: `X`, to: `C`, kind: `active` },
            { from: `C`, to: `null`, kind: `active` },
          ],
          showX: !0,
          showPrev: !1,
          showTarget: !1,
          targetPointsToB: !1,
          detachedNode: null,
        },
        {
          assignment: `A → B → X → C`,
          chain: `head -> A -> B -> X -> C -> null`,
          links: [
            { from: `A`, to: `B`, kind: `active` },
            { from: `B`, to: `X`, kind: `active` },
            { from: `X`, to: `C`, kind: `active` },
            { from: `C`, to: `null`, kind: `active` },
          ],
          showX: !0,
          showPrev: !1,
          showTarget: !1,
          targetPointsToB: !1,
          detachedNode: null,
        },
      ]),
      (ae = [
        {
          assignment: `prev → A`,
          chain: `head -> A -> B -> C -> null`,
          links: [
            { from: `A`, to: `B`, kind: `active` },
            { from: `B`, to: `C`, kind: `active` },
            { from: `C`, to: `null`, kind: `active` },
          ],
          showX: !1,
          showPrev: !0,
          showTarget: !1,
          targetPointsToB: !1,
          detachedNode: null,
        },
        {
          assignment: `target → B`,
          chain: `head -> A -> B -> C -> null`,
          links: [
            { from: `A`, to: `B`, kind: `active` },
            { from: `B`, to: `C`, kind: `active` },
            { from: `C`, to: `null`, kind: `active` },
          ],
          showX: !1,
          showPrev: !0,
          showTarget: !0,
          targetPointsToB: !0,
          detachedNode: null,
        },
        {
          assignment: `A → C`,
          chain: `head -> A -> C -> null; target -> B -> C`,
          links: [
            { from: `A`, to: `B`, kind: `old` },
            { from: `A`, to: `C`, kind: `new` },
            { from: `B`, to: `C`, kind: `active` },
            { from: `C`, to: `null`, kind: `active` },
          ],
          showX: !1,
          showPrev: !0,
          showTarget: !0,
          targetPointsToB: !0,
          detachedNode: null,
        },
        {
          assignment: `B → null`,
          chain: `head -> A -> C -> null`,
          links: [
            { from: `A`, to: `C`, kind: `active` },
            { from: `B`, to: `null`, kind: `new` },
            { from: `C`, to: `null`, kind: `active` },
          ],
          showX: !1,
          showPrev: !0,
          showTarget: !0,
          targetPointsToB: !0,
          detachedNode: `B`,
        },
      ]),
      (x = (e) => {
        let t = y(e),
          n = t.operation,
          r = n === `insert` ? b : ae,
          i = r[t.step] ?? r[0];
        return {
          ...i,
          operation: n,
          step: t.step,
          links: i.links.map((e) => ({ ...e })),
        };
      }),
      (S = (e, t, n) => {
        let r =
          e === `insert`
            ? [
                n.formatMessage(
                  {
                    id: `learningBlock.singlyLinkedListPointers.insert.prepare`,
                    defaultMessage: `Initialize {newNode}`,
                  },
                  { newNode: `X` },
                ),
                n.formatMessage({
                  id: `learningBlock.singlyLinkedListPointers.insert.keepTail`,
                  defaultMessage: `Keep the rest of the list`,
                }),
                n.formatMessage(
                  {
                    id: `learningBlock.singlyLinkedListPointers.insert.splice`,
                    defaultMessage: `Link {previousNode} to {newNode}`,
                  },
                  { previousNode: `B`, newNode: `X` },
                ),
                n.formatMessage({
                  id: `learningBlock.singlyLinkedListPointers.insert.done`,
                  defaultMessage: `Insertion complete`,
                }),
              ]
            : [
                n.formatMessage({
                  id: `learningBlock.singlyLinkedListPointers.delete.locate`,
                  defaultMessage: `Locate the previous node`,
                }),
                n.formatMessage({
                  id: `learningBlock.singlyLinkedListPointers.delete.save`,
                  defaultMessage: `Save the node to remove`,
                }),
                n.formatMessage(
                  {
                    id: `learningBlock.singlyLinkedListPointers.delete.bypass`,
                    defaultMessage: `Bypass {targetNode}`,
                  },
                  { targetNode: `B` },
                ),
                n.formatMessage(
                  {
                    id: `learningBlock.singlyLinkedListPointers.delete.detach`,
                    defaultMessage: `Clear the {nextField} pointer in {targetNode}`,
                  },
                  { nextField: `next`, targetNode: `B` },
                ),
              ];
        return r[v(t, g.min, g.max)] ?? r[0];
      }),
      (C = (e, t) => {
        let n = x(e),
          r =
            n.operation === `insert`
              ? t.formatMessage(
                  {
                    id: `learningBlock.singlyLinkedListPointers.insertTitle`,
                    defaultMessage: `Insert {newNode} after {previousNode}`,
                  },
                  { newNode: `X`, previousNode: `B` },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.singlyLinkedListPointers.deleteTitle`,
                    defaultMessage: `Delete {targetNode}`,
                  },
                  { targetNode: `B` },
                );
        return t.formatMessage(
          {
            id: `learningBlock.singlyLinkedListPointers.caption`,
            defaultMessage: `{operation}: {step}.`,
          },
          { operation: r, step: S(n.operation, n.step, t) },
        );
      }));
  }))();
}
var T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  oe,
  Z,
  Q,
  se,
  ce,
  $,
  le,
  ue,
  de;
function fe() {
  return (fe = e(() => {
    (te(),
      s(),
      n(),
      c(),
      f(),
      re(),
      w(),
      (T = a()),
      (E = i()),
      (D = 448),
      (O = 304),
      (k = 56),
      (A = 64),
      (j = 40),
      (M = 8),
      (N = 88),
      (P = 184),
      (F = 424),
      (I = 176),
      (L = 40),
      (R = 8),
      (z = {
        accent: `var(--learning-block-accent)`,
        companion: `var(--learning-block-color-companion, var(--learning-block-accent))`,
        text: `var(--text-primary)`,
        textSecondary: `var(--text-secondary)`,
        border: `var(--border-heavy)`,
      }),
      (B = {
        head: `head`,
        previous: `prev`,
        target: `target`,
        next: `next`,
        null: `null`,
      }),
      (V = (e) =>
        e.operation === `insert`
          ? {
              A: { x: 40, y: N },
              B: { x: 176, y: N },
              X: { x: 244, y: P },
              C: { x: 312, y: N },
            }
          : {
              A: { x: 80, y: N },
              B: { x: 196, y: P },
              C: { x: 312, y: N },
              X: { x: 0, y: 0 },
            }),
      (H = ({ x: e, y: t }) => ({ x: e + k - 12, y: t + j + 12 })),
      (U = ({ x: e, y: t }) => ({ x: e, y: t + j + 12 })),
      (W = ({ x: e, y: t }) => ({ x: e + k / 2, y: t + A })),
      (G = (e, t) =>
        (t.operation === `insert` && e.from === `X` && e.to === `C`) ||
        (t.operation === `delete` && e.from === `B` && e.to === `C`)
          ? `bottom`
          : `left`),
      (K = (e, t) =>
        (t.operation === `insert` && e.from === `X` && e.to === `C`) ||
        (t.operation === `insert` && e.from === `B` && e.to === `X`) ||
        (t.operation === `delete` && e.from === `A` && e.to === `B`) ||
        (t.operation === `delete` && e.from === `B` && e.to === `C`)),
      (q = (e, t, n) => {
        let r = H(t[e.from]);
        return e.to === `null`
          ? {
              from: r,
              to: {
                x:
                  e.from === `B` && n.operation === `delete` && n.step === 3
                    ? 328
                    : F,
                y: r.y,
              },
            }
          : { from: r, to: G(e, n) === `bottom` ? W(t[e.to]) : U(t[e.to]) };
      }),
      (J = (e, t, n) => {
        let r = t.x - e.x,
          i = t.y - e.y,
          a = Math.hypot(r, i);
        return a <= 2 ** -52
          ? e
          : { x: t.x - (r / a) * n, y: t.y - (i / a) * n };
      }),
      (Y = (e, t, n) => {
        let { from: r, to: i } = q(e, t, n);
        return n.operation === `insert` && e.from === `X` && e.to === `C`
          ? { x: i.x, y: i.y + R }
          : (n.operation === `insert` && e.from === `B` && e.to === `X`) ||
              (n.operation === `delete` && e.from === `A` && e.to === `B`)
            ? { x: i.x - R, y: i.y }
            : n.operation === `delete` && e.from === `B` && e.to === `C`
              ? J({ x: 296, y: 184 }, i, R)
              : J(r, i, R);
      }),
      (X = (e, t, n, r) => {
        let { from: i, to: a } = q(e, t, n),
          o = r ?? a;
        return n.operation === `insert` && e.from === `X` && e.to === `C`
          ? `M ${i.x} ${i.y} C 304 ${i.y}, ${a.x} ${a.y + 32}, ${o.x} ${o.y}`
          : n.operation === `insert` && e.from === `B` && e.to === `X`
            ? `M ${i.x} ${i.y} C 232 ${i.y + 24}, 232 ${a.y}, ${o.x} ${o.y}`
            : n.operation === `delete` && e.from === `A` && e.to === `B`
              ? `M ${i.x} ${i.y} C 148 ${i.y}, 172 ${a.y}, ${o.x} ${o.y}`
              : n.operation === `delete` && e.from === `B` && e.to === `C`
                ? `M ${i.x} ${i.y} C 280 ${i.y}, 296 184, ${o.x} ${o.y}`
                : `M ${i.x} ${i.y} L ${o.x} ${o.y}`;
      }),
      (oe = ({ id: e, position: t, detached: n, emphasized: r }) =>
        (0, T.jsxs)(`g`, {
          "data-node-id": e,
          transform: `translate(${t.x} ${t.y})`,
          opacity: n ? 0.62 : 1,
          className: `transition-all duration-300 motion-reduce:transition-none`,
          children: [
            (0, T.jsx)(`rect`, {
              width: k,
              height: A,
              rx: M,
              fill: `none`,
              stroke: r ? z.companion : z.border,
              strokeWidth: r ? 2 : 1.25,
              strokeDasharray: n ? `4 3` : void 0,
            }),
            (0, T.jsx)(p, {
              from: { x: 0, y: j },
              to: { x: k, y: j },
              variant: `solidNeutral`,
              color: r ? z.companion : z.border,
              strokeWidth: 1.1,
              opacity: 0.8,
            }),
            (0, T.jsx)(`text`, {
              x: k / 2,
              y: 28,
              textAnchor: `middle`,
              fill: z.text,
              className: `text-xs font-semibold`,
              children: e,
            }),
            (0, T.jsx)(`text`, {
              x: 8,
              y: 56,
              fill: z.textSecondary,
              className: `text-xs`,
              children: B.next,
            }),
            (0, T.jsx)(`circle`, {
              cx: 44,
              cy: 52,
              r: 3,
              fill: r ? z.companion : z.textSecondary,
            }),
          ],
        })),
      (Z = ({
        label: e,
        x: t,
        target: n,
        targetOffsetX: r,
        labelY: i = 32,
        lineStartY: a = 48,
        color: o = z.accent,
      }) =>
        (0, T.jsxs)(`g`, {
          children: [
            (0, T.jsx)(p, {
              "data-pointer-label": e,
              from: { x: t, y: a },
              to: { x: n.x + r, y: n.y },
              variant: `roundedArrowAccent`,
              color: o,
            }),
            (0, T.jsx)(`text`, {
              x: t,
              y: i,
              textAnchor: `middle`,
              fill: o,
              className: `text-xs font-semibold`,
              children: e,
            }),
          ],
        })),
      (Q = ({ x: e, y: t, detached: n = !1 }) =>
        (0, T.jsxs)(`g`, {
          "data-null-marker": !0,
          opacity: n ? 0.7 : 1,
          children: [
            (0, T.jsx)(p, {
              from: { x: e, y: t - 8 },
              to: { x: e, y: t + 8 },
              variant: `solidNeutral`,
              color: z.textSecondary,
              strokeWidth: 2,
            }),
            (0, T.jsx)(`text`, {
              x: e,
              y: t + 24,
              textAnchor: `middle`,
              fill: z.textSecondary,
              className: `text-xs`,
              children: B.null,
            }),
          ],
        })),
      (se = ({ label: e, position: t }) =>
        (0, T.jsx)(`foreignObject`, {
          x: t.x + k / 2 - I / 2,
          y: t.y + A + 8,
          width: I,
          height: L,
          children: (0, T.jsx)(`div`, {
            className: `text-token-text-secondary flex h-full w-full items-start justify-center px-1 text-center text-xs font-semibold break-words whitespace-normal`,
            children: e,
          }),
        })),
      (ce = (e, t) => {
        let n = g.max - g.min + 1;
        return t.formatMessage(
          {
            id: `learningBlock.singlyLinkedListPointers.visualizationDescription`,
            defaultMessage: `{operation}, step {step} of {stepCount}: {title}. Current pointer change: {assignment}. Reachable chain: {chain}.`,
          },
          {
            operation:
              e.operation === `insert`
                ? t.formatMessage(
                    {
                      id: `learningBlock.singlyLinkedListPointers.insertOperationAccessible`,
                      defaultMessage: `Insert {newNode} after {previousNode}`,
                    },
                    { newNode: `X`, previousNode: `B` },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.singlyLinkedListPointers.deleteOperationAccessible`,
                      defaultMessage: `Delete {targetNode}`,
                    },
                    { targetNode: `B` },
                  ),
            step: t.formatNumber(e.step + 1),
            stepCount: t.formatNumber(n),
            stepCountValue: n,
            title: S(e.operation, e.step, t),
            assignment: e.assignment,
            chain: e.chain,
          },
        );
      }),
      ($ = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, T.jsx)(d, {
          children: (0, T.jsx)(l, { children: C(e, t) }),
        });
      }),
      (le = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          s = i.formatMessage({
            id: `learningBlock.singlyLinkedListPointers.operationControl`,
            defaultMessage: `Operation`,
          }),
          c = i.formatMessage({
            id: `learningBlock.singlyLinkedListPointers.stepControl`,
            defaultMessage: `Step`,
          }),
          l = i.formatMessage({
            id: `learningBlock.singlyLinkedListPointers.insertOption`,
            defaultMessage: `Insert`,
          }),
          d = i.formatMessage({
            id: `learningBlock.singlyLinkedListPointers.deleteOption`,
            defaultMessage: `Delete`,
          }),
          te = i.formatMessage(
            {
              id: `learningBlock.singlyLinkedListPointers.insertOptionAccessible`,
              defaultMessage: `Insert {newNode} after {previousNode}`,
            },
            { newNode: `X`, previousNode: `B` },
          ),
          f = i.formatMessage(
            {
              id: `learningBlock.singlyLinkedListPointers.deleteOptionAccessible`,
              defaultMessage: `Delete {targetNode}`,
            },
            { targetNode: `B` },
          );
        return (0, T.jsx)(u, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.singlyLinkedListPointers.controlsDescription`,
            defaultMessage: `Choose insertion or deletion, then select steps one through four. The diagram updates to show the selected pointer change.`,
          }),
          children: (0, T.jsx)(ne, {
            inputs: [
              {
                variable: ``,
                variableFormat: `text`,
                ariaLabel: s,
                min: 0,
                max: 1,
                step: 1,
                value: a.operation === `insert` ? 0 : 1,
                options: [
                  { value: 0, label: l, ariaLabel: te },
                  { value: 1, label: d, ariaLabel: f },
                ],
                onChange: (e) => {
                  n(
                    { operation: e === 0 ? `insert` : `delete`, step: 0 },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: c,
                variableFormat: `text`,
                ariaLabel: c,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.singlyLinkedListPointers.stepOptionAccessible`,
                    defaultMessage: `Step {step}: {title}`,
                  },
                  {
                    step: i.formatNumber(a.step + 1),
                    title: S(a.operation, a.step, i),
                  },
                ),
                min: g.min,
                max: g.max,
                step: g.step,
                sliderStyle: `stepped`,
                value: a.step,
                formatValueForInput: (e) =>
                  i.formatNumber(Math.round(e) + 1, { useGrouping: !1 }),
                parseInputValue: (e) => ee(i, e) - 1,
                onChange: (e) => {
                  n(
                    y({ ...a, step: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (ue = ({ ariaLabel: e }) => {
        let t = [`A`, `B`, `X`, `C`];
        return (0, T.jsx)(`svg`, {
          viewBox: `0 0 128 96`,
          className: `h-full w-full`,
          role: `img`,
          "aria-label": e,
          children: t.map((e, n) => {
            let r = 4 + n * 32;
            return (0, T.jsxs)(
              `g`,
              {
                children: [
                  (0, T.jsx)(`rect`, {
                    x: r,
                    y: 32,
                    width: 24,
                    height: 32,
                    rx: 4,
                    fill: `none`,
                    stroke: e === `X` ? z.companion : z.border,
                    strokeWidth: e === `X` ? 1.6 : 1,
                  }),
                  (0, T.jsx)(p, {
                    from: { x: r, y: 52 },
                    to: { x: r + 24, y: 52 },
                    variant: `solidNeutral`,
                    color: e === `X` ? z.companion : z.border,
                    strokeWidth: 1,
                  }),
                  (0, T.jsx)(`text`, {
                    x: r + 12,
                    y: 48,
                    textAnchor: `middle`,
                    fill: z.text,
                    className: `text-xs font-semibold`,
                    children: e,
                  }),
                  n < t.length - 1
                    ? (0, T.jsxs)(T.Fragment, {
                        children: [
                          (0, T.jsx)(`circle`, {
                            "data-thumbnail-pointer-dot": !0,
                            cx: r + 20,
                            cy: 60,
                            r: 1.5,
                            fill: z.accent,
                          }),
                          (0, T.jsx)(p, {
                            "data-thumbnail-link": !0,
                            from: { x: r + 20, y: 60 },
                            to: { x: r + 32, y: 60 },
                            variant: `roundedArrowAccent`,
                            color: z.accent,
                            strokeWidth: 1.25,
                          }),
                        ],
                      })
                    : null,
                ],
              },
              e,
            );
          }),
        });
      }),
      (de = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = x(t === `thumbnail` ? { operation: `insert`, step: 3 } : e),
          a = V(i),
          o = ce(i, n);
        if (t === `thumbnail`) return (0, T.jsx)(ue, { ariaLabel: o });
        let s =
            i.operation === `insert` ? [`A`, `B`, `X`, `C`] : [`A`, `B`, `C`],
          c = H(a.C).y,
          l = n.formatMessage({
            id: `learningBlock.singlyLinkedListPointers.outsideListLabel`,
            defaultMessage: `Outside the list`,
          }),
          u = g.max - g.min + 1;
        return (0, T.jsxs)(`div`, {
          className: `learning-block-wide-safe-spacing mx-auto flex w-full max-w-[520px] min-w-0 flex-col p-6`,
          children: [
            (0, T.jsxs)(`svg`, {
              viewBox: `0 0 ${D} ${O}`,
              className: `block h-auto w-full overflow-visible`,
              role: `img`,
              "aria-label": o,
              children: [
                (0, T.jsx)(Z, {
                  label: B.head,
                  x: a.A.x + 8,
                  target: a.A,
                  targetOffsetX: 16,
                }),
                i.showPrev
                  ? (0, T.jsx)(Z, {
                      label: B.previous,
                      x: a.A.x + 80,
                      target: a.A,
                      targetOffsetX: 40,
                      color: z.companion,
                    })
                  : null,
                i.showTarget && i.targetPointsToB
                  ? (0, T.jsx)(Z, {
                      label: B.target,
                      x: a.B.x + k / 2,
                      target: a.B,
                      targetOffsetX: k / 2,
                      labelY:
                        i.operation === `delete` && i.step === 3 ? 160 : void 0,
                      lineStartY:
                        i.operation === `delete` && i.step === 3 ? 168 : void 0,
                      color: z.companion,
                    })
                  : null,
                i.links.map((e) => {
                  let t =
                      e.kind === `new`
                        ? z.companion
                        : e.kind === `old`
                          ? z.textSecondary
                          : z.accent,
                    n = {
                      "data-link-from": e.from,
                      "data-link-to": e.to,
                      "data-link-kind": e.kind,
                      "data-link-target-edge": G(e, i),
                    },
                    r = e.kind === `old` ? 0.62 : 0.92;
                  if (!K(e, i) && e.kind !== `old`) {
                    let { from: o, to: s } = q(e, a, i);
                    return (0, E.createElement)(p, {
                      ...n,
                      key: `${e.from}-${e.to}`,
                      from: o,
                      to: s,
                      variant: `roundedArrowAccent`,
                      color: t,
                      strokeWidth: 2,
                      opacity: r,
                      className: `transition-all duration-300 motion-reduce:transition-none`,
                    });
                  }
                  let { to: o } = q(e, a, i),
                    s = Y(e, a, i);
                  return (0, E.createElement)(
                    `g`,
                    { ...n, key: `${e.from}-${e.to}`, opacity: r },
                    (0, T.jsx)(`path`, {
                      d: X(e, a, i, s),
                      fill: `none`,
                      stroke: t,
                      strokeWidth: 2,
                      strokeDasharray: e.kind === `old` ? `5 4` : void 0,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      className: `transition-all duration-300 motion-reduce:transition-none`,
                    }),
                    (0, T.jsx)(p, {
                      from: s,
                      to: o,
                      variant: `roundedArrowAccent`,
                      color: t,
                      strokeWidth: 2,
                      className: `transition-all duration-300 motion-reduce:transition-none`,
                    }),
                  );
                }),
                (0, T.jsx)(Q, { x: F, y: c }),
                i.operation === `insert` && i.step === 0
                  ? (0, T.jsx)(Q, { x: F, y: H(a.X).y, detached: !0 })
                  : null,
                i.operation === `delete` && i.step === 3
                  ? (0, T.jsx)(Q, { x: 328, y: H(a.B).y, detached: !0 })
                  : null,
                s.map((e) =>
                  (0, T.jsx)(
                    oe,
                    {
                      id: e,
                      position: a[e],
                      detached: i.detachedNode === e,
                      emphasized:
                        (i.operation === `insert` && e === `X`) ||
                        (i.operation === `delete` && e === `B` && i.showTarget),
                    },
                    e,
                  ),
                ),
                i.detachedNode
                  ? (0, T.jsx)(se, { label: l, position: a[i.detachedNode] })
                  : null,
              ],
            }),
            (0, T.jsxs)(`div`, {
              className: `flex min-h-12 min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-2`,
              children: [
                (0, T.jsx)(`code`, {
                  className: `text-token-text-primary min-w-0 overflow-x-auto text-xs font-semibold whitespace-nowrap`,
                  children: i.assignment,
                }),
                (0, T.jsx)(`span`, {
                  className: `text-token-text-tertiary max-w-full text-end text-xs whitespace-normal`,
                  children: n.formatMessage(
                    {
                      id: `learningBlock.singlyLinkedListPointers.stepCount`,
                      defaultMessage: `Step {step} of {stepCount}`,
                    },
                    {
                      step: n.formatNumber(i.step + 1),
                      stepCount: n.formatNumber(u),
                      stepCountValue: u,
                    },
                  ),
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
fe();
export {
  $ as SinglyLinkedListPointersCaption,
  le as SinglyLinkedListPointersControls,
  de as SinglyLinkedListPointersVisualization,
};
//# sourceMappingURL=visualization-78898a373645.js.map
