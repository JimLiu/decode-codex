import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, t as d } from "./learning-block-katex-c3eca68090f3.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./type-603f86db5a64.js";
var b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (y(),
      (b = [
        `T(n) = 2T(n/2) + 1`,
        `T(n) = 2T(n/2) + n`,
        `T(n) = 2T(n/2) + n^2`,
      ]),
      (x = (e) =>
        typeof e == `string` &&
        b.some((t) => t === e) &&
        v.parameters.recurrence_example.allowedValues.some((t) => t === e)),
      (S = (e) => {
        let t = v.parameters.recurrence_example.defaultValue,
          n = Number.isFinite(e.level)
            ? Math.min(4, Math.max(0, Math.round(e.level ?? 0)))
            : 0;
        return {
          recurrence_example: x(e.recurrence_example)
            ? e.recurrence_example
            : t,
          level: n,
        };
      }),
      (C = (e) => {
        let t = S(e),
          n = b.indexOf(t.recurrence_example),
          r = 0,
          i = Array.from({ length: 5 }, (e, t) => {
            let i = 2 ** t,
              a = 16 / i,
              o = t === 4,
              s = o ? 1 : a ** n,
              c = i * s;
            return (
              (r += c),
              {
                level: t,
                calls: i,
                size: a,
                workPerCall: s,
                levelWork: c,
                accumulatedWork: r,
                isLeaf: o,
              }
            );
          });
        return {
          recurrence: t.recurrence_example,
          exponent: n,
          depth: 4,
          level: t.level,
          levels: i,
          ratio: 2 ** (1 - n),
          growth: n === 0 ? `leaf` : n === 1 ? `even` : `root`,
          asymptotic:
            n === 0
              ? `\\Theta(n)`
              : n === 1
                ? `\\Theta(n\\log_2 n)`
                : `\\Theta(n^2)`,
        };
      }),
      (w = (e) => (e === 0 ? `n` : `\\frac{n}{${2 ** e}}`)),
      (T = (e, t) => {
        if (e === 4 || t === 0) return `1`;
        let n = w(e);
        return t === 1 ? n : `\\left(${n}\\right)^2`;
      }),
      (E = (e, t) =>
        e === 4
          ? `n`
          : t === 0
            ? String(2 ** e)
            : t === 1 || e === 0
              ? t === 1
                ? `n`
                : `n^2`
              : `\\frac{n^2}{${2 ** e}}`),
      (D = (e, t) => `${2 ** e}\\cdot ${T(e, t)}=${E(e, t)}`));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (a(),
      t(),
      o(),
      f(),
      m(),
      u(),
      g(),
      O(),
      (k = r()),
      (A = `var(--learning-block-accent)`),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--text-primary)`),
      (N = `var(--text-secondary)`),
      (P = [54, 90, 126, 162, 198]),
      (F = 4),
      (I = 204),
      (L = 232),
      (R = 124),
      (z = p([
        { value: 0, label: `2T(n/2)+1` },
        { value: 1, label: `2T(n/2)+n` },
        { value: 2, label: `2T(n/2)+n^2` },
      ])),
      (B = (e, t = F, n = I) => {
        let r = 2 ** e;
        return Array.from(
          { length: r },
          (e, i) => t + ((i + 0.5) / r) * (n - t),
        );
      }),
      (V = ({ latex: e, x: t, y: n, width: r }) =>
        (0, k.jsx)(`foreignObject`, {
          x: t - r / 2,
          y: n - 10,
          width: r,
          height: 20,
          children: (0, k.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center justify-center text-xs font-semibold`,
            children: (0, k.jsx)(d, { latex: e }),
          }),
        })),
      (H = ({ analysis: e }) => {
        let t = [7, 20, 33, 46, 60],
          n = Math.max(...e.levels.map((e) => e.levelWork));
        return (0, k.jsxs)(`svg`, {
          viewBox: `0 0 100 68`,
          className: `block h-full w-full`,
          "aria-hidden": `true`,
          children: [
            [0, 1, 2, 3].flatMap((n) =>
              B(n, 5, 60).flatMap((r, i) =>
                [0, 1].map((a) => {
                  let o = B(n + 1, 5, 60)[i * 2 + a],
                    s = e.level >= n + 1;
                  return (0, k.jsx)(
                    _,
                    {
                      from: { x: r, y: t[n] + 4 },
                      to: { x: o, y: t[n + 1] - 4 },
                      variant: s ? `solidAccent` : `solidNeutral`,
                      opacity: s ? 0.85 : 0.38,
                      vectorEffect: `non-scaling-stroke`,
                    },
                    `thumbnail-edge-${n}-${i}-${a}`,
                  );
                }),
              ),
            ),
            t.flatMap((t, n) =>
              B(n, 5, 60).map((r, i) => {
                let a = e.level === n;
                return (0, k.jsx)(
                  `circle`,
                  {
                    cx: r,
                    cy: t,
                    r: n === 4 ? 1.45 : a ? 2.8 : 2.35,
                    fill: a ? A : j,
                    fillOpacity: a ? 0.85 : 0.48,
                    stroke: a ? A : j,
                    strokeOpacity: a ? 1 : 0.8,
                    vectorEffect: `non-scaling-stroke`,
                  },
                  `thumbnail-node-${n}-${i}`,
                );
              }),
            ),
            t.map((t, r) => {
              let i = e.levels[r].levelWork,
                a = e.level === r;
              return (0, k.jsx)(
                `rect`,
                {
                  x: 68,
                  y: t - 3,
                  width: (i / n) * 28,
                  height: 6,
                  rx: 2,
                  fill: a ? A : j,
                  fillOpacity: a ? 0.9 : 0.6,
                },
                `thumbnail-work-${r}`,
              );
            }),
          ],
        });
      }),
      (U = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = C(e),
          a = i.levels[i.level],
          o = Math.max(...i.levels.map((e) => e.levelWork)),
          s =
            i.growth === `leaf`
              ? r.formatMessage({
                  id: `learningBlock.divideConquerRecurrenceTree.growthLeafAria`,
                  defaultMessage: `Theta of n`,
                })
              : i.growth === `even`
                ? r.formatMessage({
                    id: `learningBlock.divideConquerRecurrenceTree.growthEvenAria`,
                    defaultMessage: `Theta of n log n`,
                  })
                : r.formatMessage({
                    id: `learningBlock.divideConquerRecurrenceTree.growthRootAria`,
                    defaultMessage: `Theta of n squared`,
                  }),
          c = r.formatMessage(
            {
              id: `learningBlock.divideConquerRecurrenceTree.visualizationAria`,
              defaultMessage: `Recursion tree for {recurrence}, with input size {inputSize}. Level {level} has {calls} calls of size {size}, each doing {perCall, plural, one {# unit of work} other {# units of work}}, for {levelWork} work at that level. The tree has depth {depth} and {leaves} constant-cost leaves. Total growth is {growth}.`,
            },
            {
              recurrence: i.recurrence,
              inputSize: 16,
              level: a.level,
              calls: a.calls,
              size: a.size,
              perCall: a.workPerCall,
              levelWork: a.levelWork,
              depth: i.depth,
              leaves: 2 ** i.depth,
              growth: s,
            },
          );
        return t === `thumbnail`
          ? (0, k.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `h-full w-full p-1.5`,
              children: (0, k.jsx)(H, { analysis: i }),
            })
          : (0, k.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
              children: (0, k.jsxs)(`svg`, {
                viewBox: `0 0 360 236`,
                className: `block h-auto max-h-[250px] w-full max-w-[620px]`,
                "aria-hidden": `true`,
                children: [
                  (0, k.jsx)(`foreignObject`, {
                    x: `0`,
                    y: `0`,
                    width: `210`,
                    height: `38`,
                    children: (0, k.jsx)(`div`, {
                      className: `text-token-text-secondary flex h-full items-start justify-center text-center text-xs leading-4 font-semibold`,
                      children: r.formatMessage(
                        {
                          id: `learningBlock.divideConquerRecurrenceTree.treeHeading`,
                          defaultMessage: `subproblem size · n = {inputSize}`,
                        },
                        { inputSize: 16 },
                      ),
                    }),
                  }),
                  (0, k.jsx)(`foreignObject`, {
                    x: `226`,
                    y: `0`,
                    width: `134`,
                    height: `38`,
                    children: (0, k.jsx)(`div`, {
                      className: `text-token-text-secondary flex h-full items-start justify-center text-center text-xs leading-4 font-semibold`,
                      children: r.formatMessage({
                        id: `learningBlock.divideConquerRecurrenceTree.costHeading`,
                        defaultMessage: `level work · relative`,
                      }),
                    }),
                  }),
                  [0, 1, 2, 3].flatMap((e) =>
                    B(e).flatMap((t, n) =>
                      [0, 1].map((r) => {
                        let a = B(e + 1)[n * 2 + r],
                          o = i.level >= e + 1;
                        return (0, k.jsx)(
                          _,
                          {
                            from: { x: t, y: P[e] + 10 },
                            to: { x: a, y: P[e + 1] - 10 },
                            variant: o ? `solidAccent` : `solidNeutral`,
                            opacity: o ? 0.82 : 0.24,
                            vectorEffect: `non-scaling-stroke`,
                          },
                          `${e}-${n}-${r}`,
                        );
                      }),
                    ),
                  ),
                  [0, 1, 2, 3].flatMap((e) =>
                    B(e).map((t, n) => {
                      let r = i.level === e,
                        a = i.level >= e,
                        o = e === 0 ? 46 : e === 1 ? 40 : e === 2 ? 32 : 24,
                        s = String(16 / 2 ** e);
                      return (0, k.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, k.jsx)(`rect`, {
                              x: t - o / 2,
                              y: P[e] - 10,
                              width: o,
                              height: 20,
                              rx: `10`,
                              fill: r ? A : j,
                              fillOpacity: r ? 0.32 : a ? 0.14 : 0.055,
                              stroke: r ? A : j,
                              strokeOpacity: r ? 1 : a ? 0.68 : 0.3,
                              strokeWidth: r ? 1.7 : 1,
                              vectorEffect: `non-scaling-stroke`,
                            }),
                            (0, k.jsx)(V, {
                              latex: s,
                              x: t,
                              y: P[e],
                              width: o,
                            }),
                          ],
                        },
                        `node-${e}-${n}`,
                      );
                    }),
                  ),
                  B(4).map((e, t) => {
                    let n = i.level === 4;
                    return (0, k.jsx)(
                      `rect`,
                      {
                        x: e - 4,
                        y: P[4] - 8,
                        width: `8`,
                        height: `16`,
                        rx: `3`,
                        fill: n ? A : j,
                        fillOpacity: n ? 0.78 : 0.22,
                        stroke: n ? A : j,
                        strokeOpacity: n ? 1 : 0.58,
                        strokeWidth: n ? 1.5 : 1,
                        vectorEffect: `non-scaling-stroke`,
                      },
                      `leaf-${t}`,
                    );
                  }),
                  (0, k.jsx)(_, {
                    from: { x: 218, y: P[0] - 10 },
                    to: { x: 218, y: P[4] + 10 },
                    variant: `cappedNeutral`,
                    opacity: 0.5,
                    vectorEffect: `non-scaling-stroke`,
                  }),
                  i.levels.map((e) => {
                    let t = i.level === e.level,
                      n = i.level >= e.level,
                      r = (e.levelWork / o) * R,
                      a = r > 90 ? 237 : L + r + 5;
                    return (0, k.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, k.jsx)(`rect`, {
                            x: L,
                            y: P[e.level] - 10,
                            width: r,
                            height: `20`,
                            rx: `5`,
                            fill: t ? A : j,
                            fillOpacity: t ? 0.34 : n ? 0.16 : 0.055,
                            stroke: t ? A : j,
                            strokeOpacity: t ? 1 : n ? 0.48 : 0.18,
                            strokeWidth: t ? 1.5 : 1,
                            vectorEffect: `non-scaling-stroke`,
                          }),
                          (0, k.jsx)(`foreignObject`, {
                            x: a,
                            y: P[e.level] - 10,
                            width: `35`,
                            height: `20`,
                            children: (0, k.jsx)(`div`, {
                              className: `flex h-full items-center text-xs font-semibold`,
                              style: { color: t ? M : N },
                              children: (0, k.jsx)(d, {
                                latex: String(e.levelWork),
                              }),
                            }),
                          }),
                        ],
                      },
                      `cost-${e.level}`,
                    );
                  }),
                  (0, k.jsx)(`foreignObject`, {
                    x: `0`,
                    y: `215`,
                    width: `360`,
                    height: `21`,
                    children: (0, k.jsxs)(`div`, {
                      className: `text-token-text-secondary flex h-full items-end justify-center gap-1 text-center text-xs leading-4`,
                      children: [
                        (0, k.jsx)(`span`, {
                          children: r.formatMessage({
                            id: `learningBlock.divideConquerRecurrenceTree.depthLabel`,
                            defaultMessage: `depth`,
                          }),
                        }),
                        (0, k.jsx)(d, { latex: `\\log_2 16=4` }),
                        (0, k.jsx)(`span`, {
                          "aria-hidden": `true`,
                          children: `·`,
                        }),
                        (0, k.jsx)(`span`, {
                          children: r.formatMessage(
                            {
                              id: `learningBlock.divideConquerRecurrenceTree.leafLabel`,
                              defaultMessage: `{leaves} leaves`,
                            },
                            { leaves: 16 },
                          ),
                        }),
                        (0, k.jsx)(`span`, {
                          "aria-hidden": `true`,
                          children: `·`,
                        }),
                        (0, k.jsx)(`span`, {
                          className: `font-semibold`,
                          style: { color: A },
                          children: (0, k.jsx)(d, { latex: i.asymptotic }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            });
      }),
      (W = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = S(e),
          o = b.indexOf(a.recurrence_example),
          s = C(a),
          l = s.levels[s.level],
          u = [
            r.formatMessage({
              id: `learningBlock.divideConquerRecurrenceTree.recurrenceConstantAria`,
              defaultMessage: `T of n equals 2 T of n over 2 plus 1`,
            }),
            r.formatMessage({
              id: `learningBlock.divideConquerRecurrenceTree.recurrenceLinearAria`,
              defaultMessage: `T of n equals 2 T of n over 2 plus n`,
            }),
            r.formatMessage({
              id: `learningBlock.divideConquerRecurrenceTree.recurrenceQuadraticAria`,
              defaultMessage: `T of n equals 2 T of n over 2 plus n squared`,
            }),
          ];
        return (0, k.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.divideConquerRecurrenceTree.instructions`,
            defaultMessage: `Choose a recurrence, then move through the recursion levels to compare their work.`,
          }),
          children: (0, k.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: b.length - 1,
                step: 1,
                value: o,
                variable: r.formatMessage({
                  id: `learningBlock.divideConquerRecurrenceTree.recurrenceControl`,
                  defaultMessage: `Case`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.divideConquerRecurrenceTree.recurrenceAria`,
                  defaultMessage: `Choose recurrence example`,
                }),
                options: z.map((e, t) => ({ ...e, ariaLabel: u[t] })),
                optionLabelFormat: `katex`,
                showValueInput: !1,
                onChange: (e) =>
                  t(
                    {
                      ...a,
                      recurrence_example:
                        b[Math.round(e)] ?? a.recurrence_example,
                    },
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 4,
                step: 1,
                value: a.level,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.divideConquerRecurrenceTree.levelAria`,
                  defaultMessage: `Recursion level`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.divideConquerRecurrenceTree.levelValueAria`,
                    defaultMessage: `Level {level}: {calls} calls of size {size}, total work {work}`,
                  },
                  {
                    level: l.level,
                    calls: l.calls,
                    size: l.size,
                    work: l.levelWork,
                  },
                ),
                onChange: (e) =>
                  t(
                    S({ ...a, level: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = C(e),
          i = r.levels[r.level],
          a =
            r.growth === `leaf`
              ? t.formatMessage({
                  id: `learningBlock.divideConquerRecurrenceTree.trendLeaf`,
                  defaultMessage: `work doubles; leaves dominate`,
                })
              : r.growth === `even`
                ? t.formatMessage(
                    {
                      id: `learningBlock.divideConquerRecurrenceTree.trendEven`,
                      defaultMessage: `{depth} equal internal levels + leaf level`,
                    },
                    { depth: 4 },
                  )
                : t.formatMessage({
                    id: `learningBlock.divideConquerRecurrenceTree.trendRoot`,
                    defaultMessage: `work halves; root dominates`,
                  });
        return (0, k.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, k.jsx)(s, {
              format: `katex`,
              variant: `title`,
              children: D(i.level, r.exponent),
            }),
            (0, k.jsx)(s, {
              children: i.isLeaf
                ? t.formatMessage(
                    {
                      id: `learningBlock.divideConquerRecurrenceTree.leafCaptionSentence`,
                      defaultMessage: `Base cases · {calls} leaves of size 1 · adds {levelWork}, total {accumulated} · {trend}`,
                    },
                    {
                      calls: i.calls,
                      levelWork: i.levelWork,
                      accumulated: i.accumulatedWork,
                      trend: a,
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.divideConquerRecurrenceTree.captionSentence`,
                      defaultMessage: `Level {level} · {calls} calls of size {size} · adds {levelWork}, total {accumulated} · {trend}`,
                    },
                    {
                      level: i.level,
                      calls: i.calls,
                      size: i.size,
                      levelWork: i.levelWork,
                      accumulated: i.accumulatedWork,
                      trend: a,
                    },
                  ),
            }),
          ],
        });
      }));
  }))();
}
K();
export {
  G as DivideConquerRecurrenceTreeCaption,
  W as DivideConquerRecurrenceTreeControls,
  U as DivideConquerRecurrenceTreeVisualization,
};
//# sourceMappingURL=visualization-e59cd83ef2ca.js.map
