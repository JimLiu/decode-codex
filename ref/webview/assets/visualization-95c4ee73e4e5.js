import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as ee, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as te } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./escape-latex-text-77b4ee5f398b.js";
import { i as v, n as y, r as b, t as x } from "./type-ab56fe88103a.js";
var S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((S = (e) => {
      let t = Math.max(1, Math.round(Math.abs(e))),
        n = [];
      for (let e = 2; e * e <= t; e += 1)
        for (; t % e === 0; ) (n.push(e), (t /= e));
      return (t > 1 && n.push(t), n);
    }),
      (C = (e) => {
        let t = new Map();
        return (
          e.forEach((e) => {
            t.set(e, (t.get(e) ?? 0) + 1);
          }),
          t
        );
      }),
      (w = (e, t) => Array.from({ length: t }, () => e)),
      (T = (e) => e.reduce((e, t) => e * t, 1)),
      (E = (e, t) => {
        let n = S(e),
          r = S(t),
          i = C(n),
          a = C(r),
          o = [...new Set([...n, ...r])].sort((e, t) => e - t),
          s = [],
          c = [],
          l = [];
        return (
          o.forEach((e) => {
            let t = i.get(e) ?? 0,
              n = a.get(e) ?? 0,
              r = Math.min(t, n);
            (s.push(...w(e, r)),
              c.push(...w(e, t - r)),
              l.push(...w(e, n - r)));
          }),
          {
            firstFactors: n,
            firstOnly: c,
            gcf: T(s),
            lcm: T([...c, ...s, ...l]),
            secondFactors: r,
            secondOnly: l,
            shared: s,
          }
        );
      }),
      (D = (e, t) => {
        let n = C(t);
        return e.map((e) => {
          let t = n.get(e) ?? 0;
          return t > 0
            ? (n.set(e, t - 1), { role: `shared`, value: e })
            : { role: `unique`, value: e };
        });
      }),
      (O = (e) => (e.length === 0 ? `1` : e.join(`\\times`))));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      o(),
      i(),
      u(),
      h(),
      ee(),
      g(),
      v(),
      k(),
      x(),
      (A = s()),
      ({ first_number: j, second_number: M } = y.parameters),
      (N = `var(--learning-block-accent)`),
      (P = `var(--learning-block-color-third)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = [`gcf`, `lcm`, `compare`]),
      (L = t({ id: `learningBlock.gcfLcm.gcfName`, defaultMessage: `GCF` })),
      (R = t({ id: `learningBlock.gcfLcm.lcmName`, defaultMessage: `LCM` })),
      (z = (e, t, n) => Math.min(n, Math.max(t, e))),
      (B = (e, t) =>
        z(Math.round(Number.isFinite(e) ? e : t.defaultValue), t.min, t.max)),
      (V = (e) => e === `gcf` || e === `lcm` || e === `compare`),
      (H = (e) => ({
        first_number: B(e.first_number, j),
        second_number: B(e.second_number, M),
        focus: V(e.focus) ? e.focus : `compare`,
      })),
      (U = (e) => I.indexOf(e)),
      (W = ({ factors: e, first: t, name: n, result: r, second: i }) => {
        let a = `${_(n)}(${t},${i})`;
        return e.length <= 1 ? `${a}=${r}` : `${a}=${O(e)}=${r}`;
      }),
      (G = ({ color: e, dimmed: t = !1, label: r, size: i, value: a }) =>
        (0, A.jsx)(b, {
          "aria-label": r,
          className: n(`shrink-0 transition-opacity`, t && `opacity-30`),
          color: e,
          label: r,
          size: i,
          variant: `circle`,
          "data-factor-value": a,
        })),
      (K = ({
        colorForRole: e,
        dimUnique: t,
        emptyContent: n,
        factors: r,
        formatNumber: i,
        shared: a,
        size: o,
      }) => {
        let s = D(r, a);
        return s.length === 0
          ? (0, A.jsx)(`span`, {
              className: `text-token-text-tertiary text-xs`,
              children: n,
            })
          : (0, A.jsx)(`div`, {
              className: `flex min-w-0 flex-wrap items-center gap-1`,
              children: s.map((n, r) =>
                (0, A.jsxs)(
                  `div`,
                  {
                    className: `flex items-center gap-1`,
                    children: [
                      r > 0
                        ? (0, A.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `text-token-text-tertiary text-xs`,
                            children: `×`,
                          })
                        : null,
                      (0, A.jsx)(G, {
                        color: e(n.role),
                        dimmed: n.role === `unique` && t,
                        label: i(n.value),
                        size: o,
                        value: n.value,
                      }),
                    ],
                  },
                  `${n.value}-${n.role}-${r}`,
                ),
              ),
            });
      }),
      (q = ({ analysis: e, first: t, focus: n, formatNumber: i }) => {
        let a = t
            ? e.firstFactors.length === 0
              ? 1
              : e.firstFactors.reduce((e, t) => e * t, 1)
            : e.secondFactors.length === 0
              ? 1
              : e.secondFactors.reduce((e, t) => e * t, 1),
          o = t ? e.firstFactors : e.secondFactors,
          s = t ? P : F;
        return (0, A.jsxs)(`div`, {
          className: `flex min-h-8 min-w-0 items-center gap-2`,
          children: [
            (0, A.jsxs)(`span`, {
              className: `text-token-text-secondary w-16 shrink-0 text-xs font-semibold`,
              children: [t ? `A` : `B`, ` = `, i(a)],
            }),
            (0, A.jsx)(K, {
              colorForRole: (e) => (e === `shared` ? N : s),
              dimUnique: n === `gcf`,
              emptyContent: (0, A.jsx)(r, {
                id: `learningBlock.gcfLcm.noPrimeFactors`,
                defaultMessage: `1 has no prime factors`,
              }),
              factors: o,
              formatNumber: i,
              shared: e.shared,
              size: 32,
            }),
          ],
        });
      }),
      (J = ({
        color: e,
        dimmed: t = !1,
        factors: i,
        formatNumber: a,
        label: o,
        shared: s,
      }) =>
        (0, A.jsxs)(`div`, {
          className: n(
            `flex min-h-[112px] min-w-0 flex-col rounded-xl border p-2`,
            s
              ? `border-transparent`
              : `border-token-border-light bg-token-bg-secondary`,
          ),
          style: s
            ? {
                backgroundColor: `var(--learning-block-accent-surface)`,
                borderColor: N,
              }
            : void 0,
          children: [
            (0, A.jsx)(`span`, {
              className: `text-token-text-secondary mb-2 text-center text-xs font-semibold`,
              children: o,
            }),
            (0, A.jsx)(`div`, {
              className: `flex min-h-0 flex-1 flex-wrap content-center items-center justify-center gap-1`,
              children:
                i.length > 0
                  ? i.map((n, r) =>
                      (0, A.jsx)(
                        G,
                        {
                          color: e,
                          dimmed: t,
                          label: a(n),
                          size: 30,
                          value: n,
                        },
                        `${n}-${r}`,
                      ),
                    )
                  : (0, A.jsx)(`span`, {
                      className: `text-token-text-tertiary px-1 text-center text-xs`,
                      children: s
                        ? (0, A.jsx)(r, {
                            id: `learningBlock.gcfLcm.noSharedPrimes`,
                            defaultMessage: `No shared primes; GCF is 1`,
                          })
                        : (0, A.jsx)(r, {
                            id: `learningBlock.gcfLcm.noUniquePrimes`,
                            defaultMessage: `None`,
                          }),
                    }),
            }),
          ],
        })),
      (Y = ({
        color: e,
        dimmed: t = !1,
        factors: r,
        formatNumber: i,
        shared: a = !1,
      }) => {
        let o = r.length > 3 ? r.slice(0, 2) : r;
        return (0, A.jsxs)(`div`, {
          className: n(
            `flex h-full min-h-0 min-w-0 flex-col items-center justify-center gap-1 rounded-lg border p-0.5`,
            a
              ? `border-transparent`
              : `border-token-border-light bg-token-bg-secondary`,
          ),
          style: a
            ? {
                backgroundColor: `var(--learning-block-accent-surface)`,
                borderColor: N,
              }
            : void 0,
          children: [
            o.length > 0
              ? o.map((n, r) =>
                  (0, A.jsx)(
                    `span`,
                    {
                      className: `flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] leading-none font-semibold`,
                      style: {
                        backgroundColor: e,
                        color: `var(--text-inverted-static)`,
                        opacity: t ? 0.3 : 1,
                      },
                      children: i(n),
                    },
                    `${n}-${r}`,
                  ),
                )
              : (0, A.jsx)(`span`, {
                  className: `text-token-text-tertiary text-[10px]`,
                  children: `1`,
                }),
            r.length > 3
              ? (0, A.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `text-token-text-tertiary text-xs leading-none`,
                  children: `…`,
                })
              : null,
          ],
        });
      }),
      (X = ({ values: e, presentationMode: t }) => {
        "use forget";
        let i = a(),
          o = H(e),
          s = E(o.first_number, o.second_number),
          c = t === `thumbnail`,
          l = (e) => i.formatNumber(e, { useGrouping: !1 }),
          u =
            s.firstFactors.length > 0
              ? s.firstFactors.map(l).join(` × `)
              : i.formatMessage({
                  id: `learningBlock.gcfLcm.noPrimeFactorsAria`,
                  defaultMessage: `no prime factors`,
                }),
          d =
            s.secondFactors.length > 0
              ? s.secondFactors.map(l).join(` × `)
              : i.formatMessage({
                  id: `learningBlock.gcfLcm.noPrimeFactorsAria`,
                  defaultMessage: `no prime factors`,
                }),
          f = s.shared.length > 0 ? s.shared.map(l).join(` × `) : l(1),
          p = i.formatMessage(
            {
              id: `learningBlock.gcfLcm.visualizationAriaLabel`,
              defaultMessage: `Prime factor map for A equals {first} and B equals {second}. A factors into {firstFactors}. B factors into {secondFactors}. Shared factors are {sharedFactors}. The GCF is {gcf}, and the LCM is {lcm}.`,
            },
            {
              first: l(o.first_number),
              second: l(o.second_number),
              firstFactors: u,
              secondFactors: d,
              sharedFactors: f,
              gcf: l(s.gcf),
              lcm: l(s.lcm),
            },
          );
        return (0, A.jsx)(`div`, {
          className: n(
            `text-token-text-primary flex h-full w-full flex-col justify-center overflow-hidden`,
            c
              ? `gap-2 px-2 py-2`
              : `min-h-[260px] gap-4 px-6 py-5 learning-block-wide-min-height-268 learning-block-wide-safe-spacing`,
          ),
          role: `img`,
          "aria-label": p,
          children: c
            ? (0, A.jsxs)(`div`, {
                className: `grid h-full min-h-0 w-full grid-cols-3 gap-1`,
                children: [
                  (0, A.jsx)(Y, {
                    color: P,
                    dimmed: o.focus === `gcf`,
                    factors: s.firstOnly,
                    formatNumber: l,
                  }),
                  (0, A.jsx)(Y, {
                    color: N,
                    factors: s.shared,
                    formatNumber: l,
                    shared: !0,
                  }),
                  (0, A.jsx)(Y, {
                    color: F,
                    dimmed: o.focus === `gcf`,
                    factors: s.secondOnly,
                    formatNumber: l,
                  }),
                ],
              })
            : (0, A.jsxs)(A.Fragment, {
                children: [
                  (0, A.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-2`,
                    children: [
                      (0, A.jsx)(q, {
                        analysis: s,
                        first: !0,
                        focus: o.focus,
                        formatNumber: l,
                      }),
                      (0, A.jsx)(q, {
                        analysis: s,
                        first: !1,
                        focus: o.focus,
                        formatNumber: l,
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`div`, {
                    className: `grid min-w-0 grid-cols-3 gap-2`,
                    children: [
                      (0, A.jsx)(J, {
                        color: P,
                        dimmed: o.focus === `gcf`,
                        factors: s.firstOnly,
                        formatNumber: l,
                        label: (0, A.jsx)(r, {
                          id: `learningBlock.gcfLcm.firstOnlyRegion`,
                          defaultMessage: `A only`,
                        }),
                      }),
                      (0, A.jsx)(J, {
                        color: N,
                        factors: s.shared,
                        formatNumber: l,
                        label: (0, A.jsx)(r, {
                          id: `learningBlock.gcfLcm.sharedRegion`,
                          defaultMessage: `Shared`,
                        }),
                        shared: !0,
                      }),
                      (0, A.jsx)(J, {
                        color: F,
                        dimmed: o.focus === `gcf`,
                        factors: s.secondOnly,
                        formatNumber: l,
                        label: (0, A.jsx)(r, {
                          id: `learningBlock.gcfLcm.secondOnlyRegion`,
                          defaultMessage: `B only`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
        });
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = a(),
          n = H(e),
          r = E(n.first_number, n.second_number),
          i = W({
            factors: r.shared,
            first: n.first_number,
            name: t.formatMessage(L),
            result: r.gcf,
            second: n.second_number,
          }),
          o = W({
            factors: [...r.firstOnly, ...r.shared, ...r.secondOnly].sort(
              (e, t) => e - t,
            ),
            first: n.first_number,
            name: t.formatMessage(R),
            result: r.lcm,
            second: n.second_number,
          });
        return (0, A.jsxs)(p, {
          children: [
            n.focus === `lcm`
              ? null
              : (0, A.jsx)(d, { content: i, format: `katex` }),
            n.focus === `gcf`
              ? null
              : (0, A.jsx)(d, { content: o, format: `katex` }),
          ],
        });
      }),
      (Q = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          i = H(e),
          o = m([
            { value: 0, label: n.formatMessage(L) },
            { value: 1, label: n.formatMessage(R) },
            {
              value: 2,
              label: n.formatMessage({
                id: `learningBlock.gcfLcm.compareFocus`,
                defaultMessage: `Both`,
              }),
            },
          ]),
          s = n.formatMessage({
            id: `learningBlock.gcfLcm.focusControl`,
            defaultMessage: `Focus`,
          });
        return (0, A.jsx)(f, {
          screenReaderContent: (0, A.jsx)(r, {
            id: `learningBlock.gcfLcm.controlsDescription`,
            defaultMessage: `Change A or B to rebuild the factor map. Choose GCF, LCM, or both to emphasize the factors used by each result.`,
          }),
          children: (0, A.jsx)(te, {
            inputs: [
              {
                variable: `A`,
                min: j.min,
                max: j.max,
                step: 1,
                value: i.first_number,
                formatValueForInput: (e) => String(Math.round(e)),
                onChange: (e) =>
                  t(
                    { ...i, first_number: e },
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `B`,
                min: M.min,
                max: M.max,
                step: 1,
                value: i.second_number,
                formatValueForInput: (e) => String(Math.round(e)),
                onChange: (e) =>
                  t(
                    { ...i, second_number: e },
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: s,
                min: 0,
                max: 2,
                step: 1,
                value: U(i.focus),
                options: o,
                onChange: (e) =>
                  t(
                    { ...i, focus: I[Math.round(e)] ?? `compare` },
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
$();
export { Z as GcfLcmCaption, Q as GcfLcmControls, X as GcfLcmVisualization };
//# sourceMappingURL=visualization-95c4ee73e4e5.js.map
