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
import {
  a as g,
  i as _,
  n as v,
  t as y,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
  t as T,
} from "./model-24b2fb9cdc75.js";
var E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    (s(),
      (E = i()),
      n(),
      v(),
      c(),
      f(),
      m(),
      x(),
      (D = a()),
      (O = {
        width: 384,
        height: 240,
        rootY: 60,
        standardTreeArea: { x: 32, y: 24, width: 320, height: 192 },
        thumbnailTreeArea: { x: 32, y: 24, width: 320, height: 192 },
      }),
      (k = 16),
      (A = (e, t, n) => {
        let r = t.x - e.x,
          i = t.y - e.y,
          a = Math.hypot(r, i);
        if (a <= n * 2) return { from: e, to: t };
        let o = r / a,
          s = i / a;
        return {
          from: { x: e.x + o * n, y: e.y + s * n },
          to: { x: t.x - o * n, y: t.y - s * n },
        };
      }),
      (j = (e) => String(Math.round(e))),
      (M = ({ node: e, radius: t, x: n, y: r }) =>
        (0, D.jsxs)(`g`, {
          "data-factor-node": e.id,
          "data-prime": e.prime ? `true` : `false`,
          children: [
            (0, D.jsx)(`circle`, {
              cx: n,
              cy: r,
              r: t,
              fill: `none`,
              stroke: e.prime
                ? `var(--learning-block-accent)`
                : `var(--text-secondary)`,
              strokeWidth: e.prime ? 2 : 1.5,
            }),
            (0, D.jsx)(`text`, {
              x: n,
              y: r + 0.5,
              textAnchor: `middle`,
              dominantBaseline: `middle`,
              fill: `var(--text-primary)`,
              className: `text-xs font-semibold`,
              children: e.value,
            }),
          ],
        })),
      (N = ({ values: e }) => {
        "use forget";
        let n = C(e),
          r = w(n.number);
        return (0, D.jsx)(d, {
          children: (0, D.jsx)(l, {
            children:
              r.length === 1
                ? (0, D.jsx)(t, {
                    id: `learningBlock.primes.primeCaption`,
                    defaultMessage: `{number} is prime, so its factor tree ends at a single node.`,
                    values: { number: n.number },
                  })
                : (0, D.jsx)(t, {
                    id: `learningBlock.primes.compositeCaption`,
                    defaultMessage: `{number} factors into {factors}.`,
                    values: { number: n.number, factors: r.join(` × `) },
                  }),
          }),
        });
      }),
      (P = ({ values: e, valuesVersion: n, setValues: r }) => {
        "use forget";
        let i = C(e),
          { inputSelectorProps: a } = g({
            allowed: T,
            control: S,
            onChange: (e) => {
              (0, E.startTransition)(() => {
                r({ number: e }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
              });
            },
            value: i.number,
            valuesVersion: n,
          }),
          s = _(a.value, T),
          c = y(s, S, T);
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.primes.controlsDescription`,
            defaultMessage: `Change n to rebuild its factor tree. Composite nodes split into two factors greater than 1. The tree stops when every leaf is prime.`,
          }),
          children: (0, D.jsx)(p, {
            inputs: [
              {
                variable: `n`,
                displayValue: s,
                ...a,
                min: c.min,
                max: c.max,
                formatValueForInput: j,
              },
            ],
          }),
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, E.useDeferredValue)(e),
          a = C(i),
          o = w(a.number),
          s = o.length === 1,
          c = b(a),
          l = t === `thumbnail`,
          u = l ? O.thumbnailTreeArea : O.standardTreeArea,
          d = a.number >= 1e3 ? 18 : o.length >= 6 ? 14 : k,
          f = Math.min(u.width / c.width, u.height / c.height, 1),
          p = u.x + (u.width - c.width * f) / 2,
          m = c.nodes.find((e) => e.id === `root`),
          g = O.rootY - m.y * f,
          _ = (e) => p + e * f,
          v = (e) => g + e * f,
          y = new Map(c.nodes.map((e) => [e.id, e])),
          x = s
            ? n.formatMessage(
                {
                  id: `learningBlock.primes.primeSummary`,
                  defaultMessage: `{number} is prime. Its factor tree stops at {number} because a prime number has no nontrivial factor pair.`,
                },
                { number: a.number },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.primes.compositeSummary`,
                  defaultMessage: `Factor tree for {number}. Each composite node is the product of its two children. From left to right, the prime leaves are {factors}. These leaves give the prime factorization.`,
                },
                {
                  number: a.number,
                  factors: n.formatList(
                    o.map((e) => String(e)),
                    { style: `long`, type: `conjunction` },
                  ),
                },
              );
        return (0, D.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${l ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, D.jsx)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${O.width} ${O.height}`,
            role: `img`,
            "aria-label": x,
            className: `h-full w-full max-w-[480px]`,
            children: (0, D.jsxs)(`g`, {
              "data-factor-tree": !0,
              "data-layout-zone": `tree`,
              children: [
                c.edges.map(({ from: e, to: t }) => {
                  let n = _(e.x),
                    r = v(e.y),
                    i = _(t.x),
                    a = v(t.y),
                    o = A({ x: n, y: r }, { x: i, y: a }, d);
                  return (0, D.jsx)(
                    `g`,
                    {
                      opacity: 0.5,
                      children: (0, D.jsx)(h, {
                        "data-factor-edge": `${e.id}-${t.id}`,
                        from: o.from,
                        to: o.to,
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 1.6,
                      }),
                    },
                    `${e.id}-${t.id}`,
                  );
                }),
                c.nodes.map((e) => {
                  if (e.prime || !e.left || !e.right) return null;
                  let t = y.get(e.left.id),
                    n = y.get(e.right.id);
                  return !t || !n
                    ? null
                    : (0, D.jsx)(
                        `text`,
                        {
                          x: _((t.x + n.x) / 2),
                          y: v((t.y + n.y) / 2),
                          "data-factor-operator": `multiply`,
                          "data-factor-parent": e.id,
                          textAnchor: `middle`,
                          dominantBaseline: `middle`,
                          fill: `var(--text-secondary)`,
                          className: `text-xs`,
                          children: `×`,
                        },
                        `operator-${e.id}`,
                      );
                }),
                c.nodes.map((e) =>
                  (0, D.jsx)(
                    M,
                    { node: e, radius: d, x: _(e.x), y: v(e.y) },
                    e.id,
                  ),
                ),
              ],
            }),
          }),
        });
      }));
  }))();
}
I();
export { N as PrimesCaption, P as PrimesControls, F as PrimesVisualization };
//# sourceMappingURL=visualization-255477c76906.js.map
