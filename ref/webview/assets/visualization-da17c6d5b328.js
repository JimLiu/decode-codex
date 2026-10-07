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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as ee, t as te } from "./input-selector-group-55b516b8b3e2.js";
import { c as ne, o as re, r as h } from "./circuit-diagram-2fdf51cd7b8e.js";
import { n as g, t as ie } from "./type-6637f6f4ce37.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (ie(),
      (_ = [
        { a: 0, b: 0, sum: 0, carryOut: 0 },
        { a: 0, b: 1, sum: 1, carryOut: 0 },
        { a: 1, b: 0, sum: 1, carryOut: 0 },
        { a: 1, b: 1, sum: 0, carryOut: 1 },
      ]),
      (v = [
        { a: 0, b: 0, carryIn: 0, sum: 0, carryOut: 0 },
        { a: 0, b: 0, carryIn: 1, sum: 1, carryOut: 0 },
        { a: 0, b: 1, carryIn: 0, sum: 1, carryOut: 0 },
        { a: 0, b: 1, carryIn: 1, sum: 0, carryOut: 1 },
        { a: 1, b: 0, carryIn: 0, sum: 1, carryOut: 0 },
        { a: 1, b: 0, carryIn: 1, sum: 0, carryOut: 1 },
        { a: 1, b: 1, carryIn: 0, sum: 0, carryOut: 1 },
        { a: 1, b: 1, carryIn: 1, sum: 1, carryOut: 1 },
      ]),
      (y = `full`),
      (b = g.parameters.a.defaultValue),
      (x = g.parameters.b.defaultValue),
      (S = g.parameters.carryIn.defaultValue),
      (C = (e) => +!!e),
      (w = (e, t) => (typeof e == `boolean` ? e : t)),
      (T = (e) => (e === `half` || e === `full` ? e : y)),
      (E = (e, t) => (e === t ? 0 : 1)),
      (D = (e, t) => +(e === 1 && t === 1)),
      (O = (e, t) => +(e === 1 || t === 1)),
      (k = (e) => {
        let t = T(e.mode),
          n = C(w(e.a, b)),
          r = C(w(e.b, x)),
          i = C(w(e.carryIn, S)),
          a = E(n, r),
          o = D(n, r),
          s = D(a, i),
          c = t === `half` ? a : E(a, i),
          l = t === `half` ? o : O(o, s);
        return {
          mode: t,
          a: n,
          b: r,
          carryIn: i,
          firstSum: a,
          firstCarry: o,
          secondCarry: s,
          sum: c,
          carryOut: l,
          inputTotal: n + r + (t === `full` ? i : 0),
          encodedTotal: 2 * l + c,
          matchingRowIndex:
            t === `half`
              ? _.findIndex((e) => e.a === n && e.b === r)
              : v.findIndex((e) => e.a === n && e.b === r && e.carryIn === i),
        };
      }),
      (A = (e) => {
        let t = k(e);
        return `${t.mode === `half` ? `A+B` : `A+B+C_{\\mathrm{in}}`}=${t.mode === `half` ? `${t.a}+${t.b}` : `${t.a}+${t.b}+${t.carryIn}`}=${t.inputTotal}=2C_{\\mathrm{out}}+S=2(${t.carryOut})+${t.sum}=${t.encodedTotal}`;
      }));
  }))();
}
var M,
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
  Z,
  ae,
  oe,
  Q,
  $,
  se,
  ce,
  le,
  ue;
function de() {
  return (de = e(() => {
    (o(),
      n(),
      s(),
      p(),
      ee(),
      d(),
      ne(),
      j(),
      (M = i()),
      (N = 620),
      (P = 206),
      (F = `var(--learning-block-accent)`),
      (I = `var(--text-tertiary)`),
      (L = `var(--bg-secondary)`),
      (R = `var(--learning-block-accent-surface)`),
      (z = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (B = 60),
      (V = 560),
      (H = m([
        { value: 0, label: `0` },
        { value: 1, label: `1` },
      ])),
      (U = [`half`, `full`]),
      (W = (e) => U.indexOf(e)),
      (G = (e) => (e ? F : I)),
      (K = ({ active: e, id: t, points: n }) =>
        (0, M.jsx)(`g`, {
          "data-signal": t,
          "data-value": +!!e,
          children: (0, M.jsx)(re, {
            points: n,
            stroke: G(e),
            strokeWidth: e ? 3.4 : 2,
          }),
        })),
      (q = (e, t, n) => {
        if (e === `AND`)
          return [
            `M ${t - 28} ${n - 22}`,
            `L ${t + 4} ${n - 22}`,
            `A 24 22 0 0 1 ${t + 4} ${n + 22}`,
            `L ${t - 28} ${n + 22}`,
            `Z`,
          ].join(` `);
        let r = [
          `M ${t - 28} ${n - 22}`,
          `Q ${t + 4} ${n - 24} ${t + 28} ${n}`,
          `Q ${t + 4} ${n + 24} ${t - 28} ${n + 22}`,
          `Q ${t - 12} ${n} ${t - 28} ${n - 22}`,
          `Z`,
        ].join(` `);
        return e === `OR`
          ? r
          : `${r} M ${t - 34} ${n - 22} Q ${t - 18} ${n} ${t - 34} ${n + 22}`;
      }),
      (J = ({ active: e, kind: t, x: n, y: r }) =>
        (0, M.jsxs)(`g`, {
          "data-logic-gate": t.toLowerCase(),
          "data-output": +!!e,
          children: [
            (0, M.jsx)(`path`, {
              d: q(t, n, r),
              fill: e ? R : L,
              fillRule: `evenodd`,
              stroke: e ? F : `var(--text-secondary)`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: e ? 2.6 : 1.8,
            }),
            (0, M.jsx)(X, { at: { x: n, y: r + 3.5 }, width: 52, children: t }),
          ],
        })),
      (Y = ({ at: e, children: t, width: n = 72 }) =>
        (0, M.jsx)(`foreignObject`, {
          x: e.x - n / 2,
          y: e.y - 12,
          width: n,
          height: 24,
          pointerEvents: `none`,
          children: (0, M.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center text-center text-lg leading-none [&_.katex]:text-[1em]`,
            children: (0, M.jsx)(f, { latex: t }),
          }),
        })),
      (X = ({ at: e, children: t, width: n = 94 }) =>
        (0, M.jsx)(`foreignObject`, {
          x: e.x - n / 2,
          y: e.y - 12,
          width: n,
          height: 24,
          pointerEvents: `none`,
          children: (0, M.jsx)(`div`, {
            className: `text-token-text-secondary flex h-full w-full items-center justify-center text-center text-lg leading-none font-semibold`,
            children: t,
          }),
        })),
      (Z = ({ at: e, label: t, value: n }) => {
        let r = n === 1;
        return (0, M.jsxs)(`g`, {
          "data-signal-node": t,
          "data-value": n,
          children: [
            (0, M.jsx)(`circle`, {
              cx: e.x,
              cy: e.y,
              r: 14,
              fill: r ? R : L,
              stroke: G(r),
              strokeWidth: r ? 2.6 : 1.8,
            }),
            (0, M.jsx)(Y, { at: e, width: 30, children: String(n) }),
            (0, M.jsx)(Y, {
              at: { x: e.x, y: e.y + 24 },
              width: 76,
              children: t,
            }),
          ],
        });
      }),
      (ae = ({ state: e, thumbnail: t }) => {
        let n = r(),
          i = e.a === 1,
          a = e.b === 1,
          o = e.sum === 1,
          s = e.carryOut === 1;
        return (0, M.jsxs)(M.Fragment, {
          children: [
            t
              ? null
              : (0, M.jsx)(X, {
                  at: { x: 300, y: 17 },
                  width: 120,
                  children: n.formatMessage({
                    id: `learningBlock.halfFullAdderLogic.halfAdder`,
                    defaultMessage: `Half adder`,
                  }),
                }),
            (0, M.jsx)(K, {
              id: `a-to-xor`,
              active: i,
              points: [
                { x: 72, y: 52 },
                { x: 170, y: 52 },
                { x: 170, y: 41 },
                { x: 272, y: 41 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `b-to-xor`,
              active: a,
              points: [
                { x: 72, y: 94 },
                { x: 200, y: 94 },
                { x: 200, y: 63 },
                { x: 272, y: 63 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `a-to-and`,
              active: i,
              points: [
                { x: 170, y: 52 },
                { x: 170, y: 139 },
                { x: 272, y: 139 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `b-to-and`,
              active: a,
              points: [
                { x: 200, y: 63 },
                { x: 220, y: 63 },
                { x: 220, y: 161 },
                { x: 272, y: 161 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `sum`,
              active: o,
              points: [
                { x: 328, y: 52 },
                { x: 548, y: 52 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `carry-out`,
              active: s,
              points: [
                { x: 328, y: 150 },
                { x: 548, y: 150 },
              ],
            }),
            (0, M.jsx)(h, { at: { x: 170, y: 52 }, fill: G(i) }),
            (0, M.jsx)(h, { at: { x: 200, y: 63 }, fill: G(a) }),
            (0, M.jsx)(J, { active: o, kind: `XOR`, x: 300, y: 52 }),
            (0, M.jsx)(J, { active: s, kind: `AND`, x: 300, y: 150 }),
            (0, M.jsx)(Z, { at: { x: B, y: 52 }, label: `A`, value: e.a }),
            (0, M.jsx)(Z, { at: { x: B, y: 94 }, label: `B`, value: e.b }),
            (0, M.jsx)(Z, { at: { x: V, y: 52 }, label: `S`, value: e.sum }),
            (0, M.jsx)(Z, {
              at: { x: V, y: 150 },
              label: `C_{\\mathrm{out}}`,
              value: e.carryOut,
            }),
          ],
        });
      }),
      (oe = ({ state: e, thumbnail: t }) => {
        let n = r(),
          i = e.a === 1,
          a = e.b === 1,
          o = e.carryIn === 1,
          s = e.firstSum === 1,
          c = e.firstCarry === 1,
          l = e.secondCarry === 1,
          u = e.sum === 1,
          d = e.carryOut === 1;
        return (0, M.jsxs)(M.Fragment, {
          children: [
            t
              ? null
              : (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsx)(X, {
                      at: { x: 145, y: 14 },
                      width: 140,
                      children: n.formatMessage({
                        id: `learningBlock.halfFullAdderLogic.firstHalfAdder`,
                        defaultMessage: `Half adder 1`,
                      }),
                    }),
                    (0, M.jsx)(X, {
                      at: { x: 335, y: 14 },
                      width: 140,
                      children: n.formatMessage({
                        id: `learningBlock.halfFullAdderLogic.secondHalfAdder`,
                        defaultMessage: `Half adder 2`,
                      }),
                    }),
                  ],
                }),
            (0, M.jsx)(K, {
              id: `a-to-first-xor`,
              active: i,
              points: [
                { x: 72, y: 39 },
                { x: 117, y: 39 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `b-to-first-xor`,
              active: a,
              points: [
                { x: 72, y: 78 },
                { x: 96, y: 78 },
                { x: 96, y: 61 },
                { x: 117, y: 61 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `a-to-first-and`,
              active: i,
              points: [
                { x: 76, y: 39 },
                { x: 76, y: 121 },
                { x: 117, y: 121 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `b-to-first-and`,
              active: a,
              points: [
                { x: 96, y: 61 },
                { x: 104, y: 61 },
                { x: 104, y: 143 },
                { x: 117, y: 143 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `first-sum-to-second-xor`,
              active: s,
              points: [
                { x: 173, y: 50 },
                { x: 238, y: 50 },
                { x: 238, y: 39 },
                { x: 307, y: 39 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `first-sum-to-second-and`,
              active: s,
              points: [
                { x: 238, y: 50 },
                { x: 238, y: 128 },
                { x: 307, y: 128 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `carry-in-to-second-xor`,
              active: o,
              points: [
                { x: 275, y: 92 },
                { x: 288, y: 92 },
                { x: 288, y: 61 },
                { x: 307, y: 61 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `carry-in-to-second-and`,
              active: o,
              points: [
                { x: 288, y: 92 },
                { x: 288, y: 150 },
                { x: 307, y: 150 },
              ],
            }),
            (0, M.jsx)(`circle`, { cx: 288, cy: 128, r: 4.5, fill: z }),
            (0, M.jsx)(K, {
              id: `carry-in-bridge`,
              active: o,
              points: [
                { x: 288, y: 119 },
                { x: 288, y: 137 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `first-carry-to-or`,
              active: c,
              points: [
                { x: 173, y: 132 },
                { x: 205, y: 132 },
                { x: 205, y: 185 },
                { x: 420, y: 185 },
                { x: 420, y: 150 },
                { x: 447, y: 150 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `second-carry-to-or`,
              active: l,
              points: [
                { x: 363, y: 139 },
                { x: 410, y: 139 },
                { x: 410, y: 128 },
                { x: 447, y: 128 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `sum`,
              active: u,
              points: [
                { x: 363, y: 50 },
                { x: 548, y: 50 },
              ],
            }),
            (0, M.jsx)(K, {
              id: `carry-out`,
              active: d,
              points: [
                { x: 503, y: 139 },
                { x: 548, y: 139 },
              ],
            }),
            (0, M.jsx)(h, { at: { x: 76, y: 39 }, fill: G(i) }),
            (0, M.jsx)(h, { at: { x: 96, y: 61 }, fill: G(a) }),
            (0, M.jsx)(h, { at: { x: 238, y: 50 }, fill: G(s) }),
            (0, M.jsx)(h, { at: { x: 288, y: 92 }, fill: G(o) }),
            (0, M.jsx)(J, { active: s, kind: `XOR`, x: 145, y: 50 }),
            (0, M.jsx)(J, { active: c, kind: `AND`, x: 145, y: 132 }),
            (0, M.jsx)(J, { active: u, kind: `XOR`, x: 335, y: 50 }),
            (0, M.jsx)(J, { active: l, kind: `AND`, x: 335, y: 139 }),
            (0, M.jsx)(J, { active: d, kind: `OR`, x: 475, y: 139 }),
            t
              ? null
              : (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsx)(Y, {
                      at: { x: 205, y: 76 },
                      width: 72,
                      children: `X_1=${e.firstSum}`,
                    }),
                    (0, M.jsx)(Y, {
                      at: { x: 242, y: 166 },
                      width: 72,
                      children: `C_1=${e.firstCarry}`,
                    }),
                    (0, M.jsx)(Y, {
                      at: { x: 391, y: 166 },
                      width: 72,
                      children: `C_2=${e.secondCarry}`,
                    }),
                  ],
                }),
            (0, M.jsx)(Z, { at: { x: B, y: 39 }, label: `A`, value: e.a }),
            (0, M.jsx)(Z, { at: { x: B, y: 78 }, label: `B`, value: e.b }),
            (0, M.jsx)(Z, {
              at: { x: 263, y: 92 },
              label: `C_{\\mathrm{in}}`,
              value: e.carryIn,
            }),
            (0, M.jsx)(Z, { at: { x: V, y: 50 }, label: `S`, value: e.sum }),
            (0, M.jsx)(Z, {
              at: { x: V, y: 139 },
              label: `C_{\\mathrm{out}}`,
              value: e.carryOut,
            }),
          ],
        });
      }),
      (Q = ({ state: e, thumbnail: t }) => {
        let n = r(),
          i = {
            carryIn: n.formatMessage({
              id: `learningBlock.halfFullAdderLogic.carryInSignal`,
              defaultMessage: `carry-in`,
            }),
            carryOut: n.formatMessage({
              id: `learningBlock.halfFullAdderLogic.carryOutSignal`,
              defaultMessage: `carry-out`,
            }),
            firstCarry: n.formatMessage({
              id: `learningBlock.halfFullAdderLogic.firstCarrySignal`,
              defaultMessage: `first carry`,
            }),
            intermediateSum: n.formatMessage({
              id: `learningBlock.halfFullAdderLogic.intermediateSumSignal`,
              defaultMessage: `intermediate sum`,
            }),
            noActiveSignals: n.formatMessage({
              id: `learningBlock.halfFullAdderLogic.noActiveSignals`,
              defaultMessage: `none`,
            }),
            secondCarry: n.formatMessage({
              id: `learningBlock.halfFullAdderLogic.secondCarrySignal`,
              defaultMessage: `second carry`,
            }),
          },
          a =
            (e.mode === `half`
              ? [
                  e.a === 1 ? `A` : null,
                  e.b === 1 ? `B` : null,
                  e.sum === 1 ? `S` : null,
                  e.carryOut === 1 ? i.carryOut : null,
                ]
              : [
                  e.a === 1 ? `A` : null,
                  e.b === 1 ? `B` : null,
                  e.carryIn === 1 ? i.carryIn : null,
                  e.firstSum === 1 ? i.intermediateSum : null,
                  e.firstCarry === 1 ? i.firstCarry : null,
                  e.secondCarry === 1 ? i.secondCarry : null,
                  e.sum === 1 ? `S` : null,
                  e.carryOut === 1 ? i.carryOut : null,
                ]
            )
              .filter((e) => e != null)
              .join(`, `) || i.noActiveSignals,
          o =
            e.mode === `half`
              ? n.formatMessage(
                  {
                    id: `learningBlock.halfFullAdderLogic.halfCircuitAriaLabel`,
                    defaultMessage: `Half-adder circuit. A is {a} and B is {b}. Their XOR output S is {sum}, and their AND output carry-out is {carryOut}. Logic 1 signals are {activeSignals}.`,
                  },
                  {
                    a: e.a,
                    b: e.b,
                    sum: e.sum,
                    carryOut: e.carryOut,
                    activeSignals: a,
                  },
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.halfFullAdderLogic.fullCircuitAriaLabel`,
                    defaultMessage: `Full-adder circuit. A is {a}, B is {b}, and carry-in is {carryIn}. The first half adder produces intermediate sum {firstSum} and carry {firstCarry}. The second carry is {secondCarry}. S is {sum}, and carry-out is {carryOut}. Logic 1 signals are {activeSignals}.`,
                  },
                  {
                    a: e.a,
                    b: e.b,
                    carryIn: e.carryIn,
                    firstSum: e.firstSum,
                    firstCarry: e.firstCarry,
                    secondCarry: e.secondCarry,
                    sum: e.sum,
                    carryOut: e.carryOut,
                    activeSignals: a,
                  },
                );
        return (0, M.jsx)(`svg`, {
          "aria-label": o,
          className: `h-full w-full`,
          "data-adder-circuit": e.mode,
          "data-presentation": t ? `thumbnail` : `standard`,
          role: `img`,
          viewBox: `0 0 ${N} ${P}`,
          children:
            e.mode === `half`
              ? (0, M.jsx)(ae, { state: e, thumbnail: t })
              : (0, M.jsx)(oe, { state: e, thumbnail: t }),
        });
      }),
      ($ = ({ children: e }) =>
        (0, M.jsx)(`th`, {
          className: `text-token-text-secondary px-1 font-medium`,
          scope: `col`,
          children: (0, M.jsx)(f, { latex: e }),
        })),
      (se = ({ state: e }) => {
        let t = r().formatMessage({
            id: `learningBlock.halfFullAdderLogic.truthTable`,
            defaultMessage: `Truth table`,
          }),
          n = (e) =>
            e
              ? `bg-[var(--learning-block-accent-surface)] text-token-text-primary font-semibold outline outline-1 outline-[var(--learning-block-accent)] outline-offset-[-1px]`
              : `text-token-text-secondary`;
        return (0, M.jsx)(`section`, {
          className: `bg-token-main-surface-secondary h-full min-h-0 overflow-hidden rounded-lg px-2 py-1`,
          children: (0, M.jsxs)(`table`, {
            className: `w-full table-fixed border-collapse text-center text-xs leading-4`,
            style: { height: `calc(100% - 1.25rem)` },
            children: [
              (0, M.jsx)(`caption`, {
                className: `text-token-text-primary caption-top pb-1 text-xs font-semibold`,
                children: t,
              }),
              (0, M.jsx)(`thead`, {
                children: (0, M.jsxs)(`tr`, {
                  children: [
                    (0, M.jsx)($, { children: `A` }),
                    (0, M.jsx)($, { children: `B` }),
                    e.mode === `full`
                      ? (0, M.jsx)($, { children: `C_{\\mathrm{in}}` })
                      : null,
                    (0, M.jsx)($, { children: `S` }),
                    (0, M.jsx)($, { children: `C_{\\mathrm{out}}` }),
                  ],
                }),
              }),
              (0, M.jsx)(`tbody`, {
                children:
                  e.mode === `half`
                    ? _.map((t, r) => {
                        let i = r === e.matchingRowIndex;
                        return (0, M.jsxs)(
                          `tr`,
                          {
                            "aria-current": i ? `true` : void 0,
                            className: n(i),
                            "data-active-row": i ? `true` : void 0,
                            children: [
                              (0, M.jsx)(`td`, { children: t.a }),
                              (0, M.jsx)(`td`, { children: t.b }),
                              (0, M.jsx)(`td`, { children: t.sum }),
                              (0, M.jsx)(`td`, { children: t.carryOut }),
                            ],
                          },
                          `${t.a}-${t.b}`,
                        );
                      })
                    : v.map((t, r) => {
                        let i = r === e.matchingRowIndex;
                        return (0, M.jsxs)(
                          `tr`,
                          {
                            "aria-current": i ? `true` : void 0,
                            className: n(i),
                            "data-active-row": i ? `true` : void 0,
                            children: [
                              (0, M.jsx)(`td`, { children: t.a }),
                              (0, M.jsx)(`td`, { children: t.b }),
                              (0, M.jsx)(`td`, { children: t.carryIn }),
                              (0, M.jsx)(`td`, { children: t.sum }),
                              (0, M.jsx)(`td`, { children: t.carryOut }),
                            ],
                          },
                          `${t.a}-${t.b}-${t.carryIn}`,
                        );
                      }),
              }),
            ],
          }),
        });
      }),
      (ce = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = k(e),
          s = i.formatMessage({
            id: `learningBlock.halfFullAdderLogic.circuitLabel`,
            defaultMessage: `Adder`,
          }),
          c = i.formatMessage({
            id: `learningBlock.halfFullAdderLogic.inputA`,
            defaultMessage: `Input A`,
          }),
          u = i.formatMessage({
            id: `learningBlock.halfFullAdderLogic.inputB`,
            defaultMessage: `Input B`,
          }),
          d = i.formatMessage({
            id: `learningBlock.halfFullAdderLogic.carryIn`,
            defaultMessage: `Carry in`,
          }),
          f = [
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.halfFullAdder.halfMode`,
                defaultMessage: `Half`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.halfFullAdder.fullMode`,
                defaultMessage: `Full`,
              }),
            },
          ],
          p = (e) =>
            n(
              (t) => ({ ...t, ...e }),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            ),
          m = [
            {
              variable: s,
              min: 0,
              max: 1,
              step: 1,
              value: W(o.mode),
              options: f,
              ariaLabel: s,
              onChange: (e) => p({ mode: U[e] ?? o.mode }),
            },
            {
              variable: `A`,
              min: 0,
              max: 1,
              step: 1,
              value: o.a,
              options: H,
              ariaLabel: c,
              onChange: (e) => p({ a: e === 1 }),
            },
            {
              variable: `B`,
              min: 0,
              max: 1,
              step: 1,
              value: o.b,
              options: H,
              ariaLabel: u,
              onChange: (e) => p({ b: e === 1 }),
            },
          ];
        return (
          o.mode === `full` &&
            m.push({
              variable: `C_{\\mathrm{in}}`,
              min: 0,
              max: 1,
              step: 1,
              value: o.carryIn,
              options: H,
              ariaLabel: d,
              onChange: (e) => p({ carryIn: e === 1 }),
            }),
          (0, M.jsx)(l, {
            screenReaderContent: (0, M.jsx)(t, {
              id: `learningBlock.halfFullAdderLogic.controlsDescription`,
              defaultMessage: `Choose a half adder or full adder, then set each available binary input. The circuit, output equation, and highlighted truth-table row update together.`,
            }),
            children: (0, M.jsx)(te, { inputs: m }),
          })
        );
      }),
      (le = ({ values: e }) =>
        (0, M.jsx)(u, {
          children: (0, M.jsx)(c, { content: A(e), format: `katex` }),
        })),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = k(e),
          r = t === `thumbnail`;
        return (0, M.jsx)(`div`, {
          className: `text-token-text-primary @container flex h-full max-h-[380px] w-full min-w-0 items-stretch [contain:inline-size_layout_paint] ${r ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: r
            ? (0, M.jsx)(`div`, {
                className: `flex h-full w-full items-center justify-center`,
                children: (0, M.jsx)(Q, { state: n, thumbnail: !0 }),
              })
            : (0, M.jsxs)(`div`, {
                className: `grid h-full min-h-0 w-full grid-cols-1 grid-rows-[minmax(0,1fr)_11rem] gap-2 @sm:grid-cols-[minmax(0,1fr)_10.5rem] @sm:grid-rows-1`,
                children: [
                  (0, M.jsx)(`div`, {
                    className: `flex min-h-0 min-w-0 items-center justify-center`,
                    children: (0, M.jsx)(Q, { state: n, thumbnail: !1 }),
                  }),
                  (0, M.jsx)(se, { state: n }),
                ],
              }),
        });
      }));
  }))();
}
de();
export {
  le as HalfFullAdderLogicCaption,
  ce as HalfFullAdderLogicControls,
  ue as HalfFullAdderLogicVisualization,
};
//# sourceMappingURL=visualization-da17c6d5b328.js.map
