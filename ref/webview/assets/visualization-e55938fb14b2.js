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
import { n as p, t as m } from "./learning-block-path-6cee608f096f.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
var _, v;
function y() {
  return (y = e(() => {
    ((_ = (e) =>
      Number.isFinite(e) ? Math.min(Math.max(Math.round(e), 0), 8) : 4),
      (v = (e) => {
        let t = _(e.step),
          n = Math.floor(t / 3),
          r = t % 3,
          i = r === 0 ? `primer` : r === 1 ? `extend` : `join`,
          a = n + 2,
          o = 190 + a * 70 + 70,
          s = o - 18,
          c = i === `primer` ? 10 : i === `extend` ? 38 : 52;
        return {
          step: t,
          phase: i,
          cycle: n,
          activeFragment: a,
          joinedThrough: a - (i === `join` ? 1 : 2),
          forkX: o + 25 + r * 14,
          activeDnaStartX: s - c,
        };
      }));
  }))();
}
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      y(),
      (b = i()),
      (x = `var(--text-secondary)`),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-color-secondary)`),
      (w = `var(--learning-block-color-third)`),
      (T = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (E = (e, t) => {
        switch (t.phase) {
          case `primer`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.stage.primerTitle`,
              defaultMessage: `A new primer starts the next fragment`,
            });
          case `extend`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.stage.extendTitle`,
              defaultMessage: `Both daughters extend 5′ to 3′`,
            });
          case `join`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.stage.joinTitle`,
              defaultMessage: `An older fragment is sealed`,
            });
        }
      }),
      (D = (e, t) => {
        switch (t.phase) {
          case `primer`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.stage.primerSentence`,
              defaultMessage: `Helicase opens more template; primase places a new RNA primer near the fork.`,
            });
          case `extend`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.stage.extendSentence`,
              defaultMessage: `Polymerases read 3′ to 5′: leading grows toward the fork; fragments grow away.`,
            });
          case `join`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.stage.joinSentence`,
              defaultMessage: `An older RNA primer is replaced with DNA; ligase seals the remaining nick.`,
            });
        }
      }),
      (O = (e, t) => {
        switch (t.phase) {
          case `primer`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.action.primer`,
              defaultMessage: `Primase · new RNA primer`,
            });
          case `extend`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.action.extend`,
              defaultMessage: `DNA polymerases · extend`,
            });
          case `join`:
            return e.formatMessage({
              id: `learningBlock.dnaReplicationFork.action.join`,
              defaultMessage: `Ligase · seals older nick`,
            });
        }
      }),
      (k = (e) => {
        let t = [];
        for (let n = 76; n < e - 34; n += 20) {
          let r = Math.min(Math.max((n - (e - 144)) / 144, 0), 1),
            i = 64 + r * 69,
            a = 236 - r * 69;
          (t.push(`M ${n} ${i + 6} L ${n} ${i + 20}`),
            t.push(`M ${n} ${a - 6} L ${n} ${a - 20}`));
        }
        for (let n = e + 36; n <= 660; n += 20) t.push(`M ${n} 139 L ${n} 161`);
        return t.join(` `);
      }),
      (A = ({ x: e, y: t, direction: n }) => {
        let r = n === `right` ? 1 : -1;
        return (0, b.jsxs)(`g`, {
          children: [
            (0, b.jsx)(`ellipse`, {
              cx: e,
              cy: t,
              rx: 21,
              ry: 15,
              fill: T,
              stroke: w,
              strokeWidth: 3,
            }),
            (0, b.jsx)(m, {
              path: `M ${e - r * 6} ${t - 5} L ${e + r * 3} ${t} L ${e - r * 6} ${t + 5}`,
              color: w,
              strokeWidth: 3,
            }),
          ],
        });
      }),
      (j = ({ state: e }) => {
        let t = 78 + e.step * 1.8,
          n = t - 12,
          r = n - (e.phase === `primer` ? 8 : e.phase === `extend` ? 17 : 23),
          i = n - 34;
        return (0, b.jsxs)(`svg`, {
          viewBox: `0 0 128 104`,
          className: `block h-full w-full`,
          "aria-hidden": `true`,
          children: [
            (0, b.jsx)(m, {
              path: `M 9 16 L ${t - 35} 16 Q ${t - 16} 16 ${t} 52 L 121 45`,
              color: x,
              strokeWidth: 2.5,
            }),
            (0, b.jsx)(m, {
              path: `M 9 88 L ${t - 35} 88 Q ${t - 16} 88 ${t} 52 L 121 59`,
              color: x,
              strokeWidth: 2.5,
            }),
            (0, b.jsx)(m, {
              path: `M 10 26 L ${t - 38} 26 Q ${t - 23} 26 ${t - 10} 45`,
              color: S,
              strokeWidth: 5,
            }),
            (0, b.jsx)(m, {
              path: `M 10 78 L ${i - 6} 78`,
              color: S,
              strokeWidth: 5,
            }),
            e.phase === `join`
              ? null
              : (0, b.jsx)(m, {
                  path: `M ${i - 6} 78 L ${i + 4} 78`,
                  color: C,
                  strokeWidth: 7,
                }),
            (0, b.jsx)(m, {
              path: `M ${r} 78 L ${n - 7} 78`,
              color: S,
              strokeWidth: 5,
            }),
            (0, b.jsx)(m, {
              path: `M ${n - 7} 78 L ${n + 4} 78`,
              color: C,
              strokeWidth: 7,
            }),
            (0, b.jsx)(m, {
              path: `M 25 38 L ${t - 20} 38`,
              endTangent: {
                from: { x: t - 30, y: 38 },
                to: { x: t - 20, y: 38 },
              },
              variant: `roundedArrowAccent`,
              color: S,
              strokeWidth: 2.5,
            }),
            (0, b.jsx)(m, {
              path: `M ${n - 8} 67 L ${r + 2} 67`,
              endTangent: {
                from: { x: r + 12, y: 67 },
                to: { x: r + 2, y: 67 },
              },
              variant: `roundedArrowAccent`,
              color: S,
              strokeWidth: 2.5,
            }),
            (0, b.jsx)(`circle`, {
              cx: t,
              cy: 52,
              r: 7,
              fill: T,
              stroke: w,
              strokeWidth: 2,
            }),
            (0, b.jsx)(m, {
              path: `M ${t - 3} 49 L ${t + 3} 55 M ${t + 3} 49 L ${t - 3} 55`,
              color: w,
              strokeWidth: 1.5,
            }),
          ],
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = v(e),
          a = i.forkX,
          o = 190 + (i.joinedThrough + 1) * 70,
          s = Array.from(
            { length: i.activeFragment - i.joinedThrough },
            (e, t) => i.joinedThrough + 1 + t,
          ),
          c = 190 + (i.activeFragment + 1) * 70,
          l = c - 18,
          u = n.formatMessage(
            {
              id: `learningBlock.dnaReplicationFork.visualizationAria`,
              defaultMessage: `Replication fork moving right. Upper parental template runs 3′ to 5′ and its leading daughter grows continuously 5′ to 3′ toward the fork. Lower template runs 5′ to 3′; lagging fragments grow 5′ to 3′ away from the fork. Current action: {action}. {state}.`,
            },
            { action: O(n, i), state: E(n, i) },
          );
        if (t === `thumbnail`)
          return (0, b.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            "aria-label": u,
            children: (0, b.jsx)(j, { state: i }),
          });
        let d = `M 62 64 L ${a - 132} 64 Q ${a - 58} 64 ${a} 150 L 670 139`,
          f = `M 62 236 L ${a - 132} 236 Q ${a - 58} 236 ${a} 150 L 670 161`,
          p = `M 62 91 L ${a - 136} 91 Q ${a - 67} 91 ${a - 25} 140`;
        return (0, b.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-6`,
          role: `img`,
          "aria-label": u,
          children: (0, b.jsxs)(`div`, {
            className: `flex min-h-0 w-full max-w-[720px] flex-col gap-1`,
            children: [
              (0, b.jsxs)(`div`, {
                className: `flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs`,
                children: [
                  (0, b.jsx)(`span`, {
                    className: `font-semibold`,
                    style: { color: S },
                    children: n.formatMessage({
                      id: `learningBlock.dnaReplicationFork.leadingLabel`,
                      defaultMessage: `Leading · continuous`,
                    }),
                  }),
                  (0, b.jsx)(`span`, {
                    className: `text-token-text-secondary font-semibold`,
                    children: n.formatMessage({
                      id: `learningBlock.dnaReplicationFork.helicase`,
                      defaultMessage: `Helicase · fork →`,
                    }),
                  }),
                ],
              }),
              (0, b.jsx)(`div`, {
                className: `text-token-text-secondary text-xs`,
                children: n.formatMessage({
                  id: `learningBlock.dnaReplicationFork.upperTemplate`,
                  defaultMessage: `3′ — parental template — 5′`,
                }),
              }),
              (0, b.jsxs)(`svg`, {
                viewBox: `34 44 652 212`,
                className: `block h-auto w-full`,
                "aria-hidden": `true`,
                children: [
                  (0, b.jsx)(m, {
                    path: k(a),
                    color: `var(--text-tertiary)`,
                    strokeWidth: 1.6,
                    opacity: 0.6,
                  }),
                  (0, b.jsx)(m, { path: d, color: x, strokeWidth: 3 }),
                  (0, b.jsx)(m, { path: f, color: x, strokeWidth: 3 }),
                  (0, b.jsx)(m, { path: p, color: S, strokeWidth: 5 }),
                  (0, b.jsx)(m, {
                    path: `M 62 209 L ${o} 209`,
                    color: S,
                    strokeWidth: 5,
                  }),
                  s.map((e) => {
                    let t = 190 + e * 70,
                      n = t + 70,
                      r = n - 18,
                      a = e === i.activeFragment ? i.activeDnaStartX : t,
                      o = Math.max(14, r - a - 8);
                    return (0, b.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, b.jsx)(m, {
                            path: `M ${a} 209 L ${r} 209`,
                            color: S,
                            strokeWidth: 5,
                          }),
                          (0, b.jsx)(m, {
                            path: `M ${r} 209 L ${n} 209`,
                            color: C,
                            strokeWidth: 8,
                          }),
                          (0, b.jsx)(g, {
                            anchor: { x: r - 2, y: 187 },
                            toward: { x: a + 2, y: 187 },
                            size: 1,
                            minLength: o,
                            maxLength: o,
                            color: S,
                            strokeWidth: 2.5,
                          }),
                        ],
                      },
                      e,
                    );
                  }),
                  (0, b.jsx)(g, {
                    anchor: { x: a - 196, y: 113 },
                    toward: { x: a - 66, y: 113 },
                    size: 1,
                    minLength: 114,
                    maxLength: 120,
                    color: S,
                    strokeWidth: 2.5,
                  }),
                  (0, b.jsx)(A, { x: a - 43, y: 133, direction: `right` }),
                  (0, b.jsx)(A, {
                    x: i.activeDnaStartX + 10,
                    y: 209,
                    direction: `left`,
                  }),
                  i.phase === `primer`
                    ? (0, b.jsx)(`path`, {
                        d: `M ${l - 3} 219 L ${c + 4} 219 L ${(l + c) / 2} 242 Z`,
                        fill: T,
                        stroke: w,
                        strokeLinejoin: `round`,
                        strokeWidth: 3,
                      })
                    : null,
                  i.phase === `join`
                    ? (0, b.jsxs)(`g`, {
                        children: [
                          (0, b.jsx)(`path`, {
                            d: `M ${o - 18} 219 Q ${o} 242 ${o + 18} 219`,
                            fill: `none`,
                            stroke: w,
                            strokeLinecap: `round`,
                            strokeWidth: 3,
                          }),
                          (0, b.jsx)(`circle`, {
                            cx: o,
                            cy: 210,
                            r: 5,
                            fill: T,
                            stroke: w,
                            strokeWidth: 2,
                          }),
                        ],
                      })
                    : null,
                  (0, b.jsx)(`circle`, {
                    cx: a,
                    cy: 150,
                    r: 18,
                    fill: T,
                    stroke: w,
                    strokeWidth: 2.5,
                  }),
                  (0, b.jsx)(m, {
                    path: `M ${a - 6} 144 L ${a + 6} 156 M ${a + 6} 144 L ${a - 6} 156`,
                    color: w,
                    strokeWidth: 2,
                  }),
                ],
              }),
              (0, b.jsx)(`div`, {
                className: `text-token-text-secondary text-xs`,
                children: n.formatMessage({
                  id: `learningBlock.dnaReplicationFork.lowerTemplate`,
                  defaultMessage: `5′ — parental template — 3′`,
                }),
              }),
              (0, b.jsxs)(`div`, {
                className: `flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs`,
                children: [
                  (0, b.jsx)(`span`, {
                    className: `font-semibold`,
                    style: { color: S },
                    children: n.formatMessage({
                      id: `learningBlock.dnaReplicationFork.laggingLabel`,
                      defaultMessage: `Lagging · Okazaki fragments`,
                    }),
                  }),
                  (0, b.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1.5 font-semibold`,
                    children: [
                      (0, b.jsx)(`span`, {
                        className: `size-2 shrink-0 rounded-full`,
                        style: {
                          backgroundColor: i.phase === `primer` ? C : w,
                        },
                      }),
                      (0, b.jsx)(`span`, {
                        className: `text-token-text-secondary`,
                        children: O(n, i),
                      }),
                    ],
                  }),
                ],
              }),
              (0, b.jsxs)(`div`, {
                className: `text-token-text-secondary flex min-h-4 flex-wrap items-center gap-x-1.5 text-xs`,
                children: [
                  (0, b.jsx)(`span`, {
                    className: `font-semibold`,
                    style: { color: C },
                    children: n.formatMessage({
                      id: `learningBlock.dnaReplicationFork.primer`,
                      defaultMessage: `RNA primer`,
                    }),
                  }),
                  (0, b.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
                  (0, b.jsx)(`span`, {
                    children: n.formatMessage({
                      id: `learningBlock.dnaReplicationFork.synthesisDirection`,
                      defaultMessage: `5′ → 3′ synthesis`,
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = i.formatMessage({
            id: `learningBlock.dnaReplicationFork.controlLabel`,
            defaultMessage: `Replication fork step`,
          });
        return (0, b.jsx)(l, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.dnaReplicationFork.controlHelp`,
            defaultMessage: `Move through successive elongation states to compare continuous leading-strand growth with primer placement, Okazaki-fragment extension, and joining on the lagging strand.`,
          }),
          children: (0, b.jsx)(f, {
            inputs: [
              {
                ariaLabel: s,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.dnaReplicationFork.controlValue`,
                    defaultMessage: `Step {step} of {total}: {state}`,
                  },
                  { step: o.step + 1, total: 9, state: E(i, o) },
                ),
                min: 0,
                max: 8,
                step: 1,
                value: o.step,
                showValueInput: !1,
                sliderStyle: `stepped`,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, step: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = v(e);
        return (0, b.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, b.jsx)(c, { variant: `title`, content: E(t, n) }),
            (0, b.jsx)(c, { content: D(t, n) }),
          ],
        });
      }));
  }))();
}
F();
export {
  P as DnaReplicationForkCaption,
  N as DnaReplicationForkControls,
  M as DnaReplicationForkVisualization,
};
//# sourceMappingURL=visualization-e55938fb14b2.js.map
