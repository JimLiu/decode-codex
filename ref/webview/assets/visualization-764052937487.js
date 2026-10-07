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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./type-9a0c50e93ce3.js";
var y, b, x, S, C;
function w() {
  return (w = e(() => {
    (v(),
      (y = _.parameters.category_a_count),
      (b = _.parameters.category_b_count),
      (x = (e, t, n) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, Math.round(e))) : t),
      (S = (e) => {
        let t = x(e.category_a_count, y.min, y.max),
          n = x(e.category_b_count, b.min, b.max),
          r = e.first_draw === `B` ? `B` : `A`,
          i = e.event === `two-a` || e.event === `two-b` ? e.event : `one-each`,
          a = t + n,
          o = a - 1,
          s = a * o,
          c = {
            AA: {
              first: `A`,
              firstNumerator: t,
              second: `A`,
              secondNumerator: t - 1,
              numerator: t * (t - 1),
            },
            AB: {
              first: `A`,
              firstNumerator: t,
              second: `B`,
              secondNumerator: n,
              numerator: t * n,
            },
            BA: {
              first: `B`,
              firstNumerator: n,
              second: `A`,
              secondNumerator: t,
              numerator: n * t,
            },
            BB: {
              first: `B`,
              firstNumerator: n,
              second: `B`,
              secondNumerator: n - 1,
              numerator: n * (n - 1),
            },
          },
          l = i === `two-a` ? [`AA`] : i === `two-b` ? [`BB`] : [`AB`, `BA`];
        return {
          values: {
            category_a_count: t,
            category_b_count: n,
            first_draw: r,
            event: i,
          },
          total: a,
          remainingTotal: o,
          remaining: { A: { A: t - 1, B: n }, B: { A: t, B: n - 1 } },
          branches: c,
          selectedOutcomes: l,
          eventNumerator: l.reduce((e, t) => e + c[t].numerator, 0),
          denominator: s,
        };
      }),
      (C = (e, t = (e, t) => e.toFixed(t?.maximumFractionDigits ?? 0)) => {
        let {
            branches: n,
            denominator: r,
            eventNumerator: i,
            remainingTotal: a,
            total: o,
            values: s,
          } = e,
          c = (e) => t(e),
          l = t((100 * i) / r, {
            minimumFractionDigits: 1,
            maximumFractionDigits: 1,
          });
        if (s.event === `one-each`)
          return String.raw`\frac{${c(n.AB.firstNumerator)}}{${c(o)}}\cdot\frac{${c(n.AB.secondNumerator)}}{${c(a)}}+\frac{${c(n.BA.firstNumerator)}}{${c(o)}}\cdot\frac{${c(n.BA.secondNumerator)}}{${c(a)}}=${l}\%`;
        let u = s.event === `two-a` ? `AA` : `BB`,
          d = n[u];
        return String.raw`P(${u})=\frac{${c(d.firstNumerator)}}{${c(o)}}\cdot\frac{${c(d.secondNumerator)}}{${c(a)}}=${l}\%`;
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      w(),
      (T = i()),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-accent)`),
      (k = `var(--text-tertiary)`),
      (A = (e) =>
        f([
          {
            value: 0,
            label: e.formatMessage({
              id: `learningBlock.samplingWithoutReplacement.option.inspectAFirst`,
              defaultMessage: `A first`,
            }),
          },
          {
            value: 1,
            label: e.formatMessage({
              id: `learningBlock.samplingWithoutReplacement.option.inspectBFirst`,
              defaultMessage: `B first`,
            }),
          },
        ])),
      (j = (e) =>
        f([
          {
            value: 0,
            label: e.formatMessage({
              id: `learningBlock.samplingWithoutReplacement.option.twoA`,
              defaultMessage: `Two A`,
            }),
          },
          {
            value: 1,
            label: e.formatMessage({
              id: `learningBlock.samplingWithoutReplacement.option.oneAOneB`,
              defaultMessage: `One A + one B`,
            }),
          },
          {
            value: 2,
            label: e.formatMessage({
              id: `learningBlock.samplingWithoutReplacement.option.twoB`,
              defaultMessage: `Two B`,
            }),
          },
        ])),
      (M = (e, t) =>
        t === `two-a`
          ? e.formatMessage({
              id: `learningBlock.samplingWithoutReplacement.eventPath.twoA`,
              defaultMessage: `From start: A → A`,
            })
          : t === `two-b`
            ? e.formatMessage({
                id: `learningBlock.samplingWithoutReplacement.eventPath.twoB`,
                defaultMessage: `From start: B → B`,
              })
            : e.formatMessage({
                id: `learningBlock.samplingWithoutReplacement.eventPath.oneEach`,
                defaultMessage: `From start: A → B + B → A`,
              })),
      (N = ({ a: e, b: t, removed: n }) =>
        (0, T.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `flex min-h-2 items-center justify-center gap-0.5`,
          children: [
            Array.from({ length: e }, (e, t) =>
              (0, T.jsx)(
                `span`,
                {
                  className: `size-2 rounded-full`,
                  style: { backgroundColor: E },
                },
                `a-${t}`,
              ),
            ),
            Array.from({ length: t }, (e, t) =>
              (0, T.jsx)(
                `span`,
                {
                  className: `size-2 rounded-full`,
                  style: { backgroundColor: D },
                },
                `b-${t}`,
              ),
            ),
            n
              ? (0, T.jsxs)(`span`, {
                  className: `relative ms-1 inline-flex size-3 items-center justify-center`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `size-2 rounded-full`,
                      style: { backgroundColor: n === `A` ? E : D },
                    }),
                    (0, T.jsx)(`span`, {
                      className: `bg-token-text-secondary absolute h-px w-3 rotate-45`,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (P = ({ analysis: e, wide: t = !1 }) => {
        let n = r(),
          {
            branches: i,
            remainingTotal: a,
            selectedOutcomes: o,
            total: s,
            values: c,
          } = e,
          l = new Set(o),
          u = { A: l.has(`AA`) || l.has(`AB`), B: l.has(`BA`) || l.has(`BB`) },
          d = t ? 680 : 320,
          f = { x: d / 2, y: 12 },
          p = t ? 58 : 72,
          m = t ? 136 : 166,
          h = t ? 162 : 190,
          _ = { A: { x: t ? 166 : 82, y: p }, B: { x: t ? 514 : 238, y: p } },
          v = {
            AA: { x: t ? 34 : 22, y: m },
            AB: { x: t ? 262 : 132, y: m },
            BA: { x: t ? 418 : 188, y: m },
            BB: { x: t ? 646 : 298, y: m },
          },
          y = (e, t) => `${n.formatNumber(e)}/${n.formatNumber(t)}`;
        return (0, T.jsxs)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 ${d} ${h}`,
          className: `block h-full min-h-0 w-full overflow-visible`,
          children: [
            (0, T.jsx)(`circle`, {
              cx: f.x,
              cy: f.y,
              r: 5,
              fill: `var(--text-secondary)`,
            }),
            [`A`, `B`].map((e) => {
              let t = c.first_draw === e,
                n = e === `A` ? c.category_a_count : c.category_b_count;
              return (0, T.jsxs)(
                `g`,
                {
                  children: [
                    (0, T.jsx)(g, {
                      from: f,
                      to: _[e],
                      color: u[e] ? O : k,
                      opacity: u[e] ? 1 : 0.42,
                      strokeWidth: u[e] ? 2.8 : 1.8,
                      label: y(n, s),
                      labelColor: u[e]
                        ? `var(--text-primary)`
                        : `var(--text-secondary)`,
                      labelOffsetPx: e === `A` ? 12 : -12,
                    }),
                    (0, T.jsx)(`circle`, {
                      cx: _[e].x,
                      cy: _[e].y,
                      r: 20,
                      fill: e === `A` ? E : D,
                      fillOpacity: 0.22,
                      stroke: t ? `var(--text-primary)` : `transparent`,
                      strokeWidth: t ? 2 : 0,
                      strokeDasharray: t ? `3 2` : void 0,
                    }),
                    (0, T.jsx)(`foreignObject`, {
                      x: _[e].x - 20,
                      y: _[e].y - 13,
                      width: 40,
                      height: 26,
                      children: (0, T.jsx)(`div`, {
                        className: `text-token-text-primary flex h-full items-center justify-center text-xs font-semibold`,
                        children: e,
                      }),
                    }),
                  ],
                },
                e,
              );
            }),
            [`AA`, `AB`, `BA`, `BB`].map((e) => {
              let t = i[e],
                n = l.has(e);
              return (0, T.jsxs)(
                `g`,
                {
                  children: [
                    (0, T.jsx)(g, {
                      from: { x: _[t.first].x, y: _[t.first].y + 21 },
                      to: { x: v[e].x, y: v[e].y - 22 },
                      color: n ? O : k,
                      opacity: n ? 1 : 0.42,
                      strokeWidth: n ? 2.8 : 1.8,
                      label: y(t.secondNumerator, a),
                      labelColor: n
                        ? `var(--text-primary)`
                        : `var(--text-secondary)`,
                      labelOffsetPx: e === `AA` || e === `BA` ? 12 : -12,
                    }),
                    (0, T.jsx)(`circle`, {
                      cx: v[e].x,
                      cy: v[e].y,
                      r: 20,
                      fill: t.second === `A` ? E : D,
                      fillOpacity: n ? 0.25 : 0.1,
                      stroke: n ? O : `transparent`,
                      strokeWidth: n ? 2 : 0,
                    }),
                    (0, T.jsx)(`foreignObject`, {
                      x: v[e].x - 27,
                      y: v[e].y - 13,
                      width: 54,
                      height: 26,
                      children: (0, T.jsx)(`div`, {
                        className: n
                          ? `text-token-text-primary flex h-full items-center justify-center text-xs font-semibold`
                          : `text-token-text-secondary flex h-full items-center justify-center text-xs font-semibold`,
                        children: e,
                      }),
                    }),
                  ],
                },
                e,
              );
            }),
          ],
        });
      }),
      (F = ({ analysis: e }) => {
        let { selectedOutcomes: t, total: n, values: r } = e,
          i = new Set(t),
          a = { x: 80, y: 20 },
          o = { A: { x: 45, y: 49 }, B: { x: 115, y: 49 } },
          s = {
            AA: { x: 22, y: 80 },
            AB: { x: 68, y: 80 },
            BA: { x: 92, y: 80 },
            BB: { x: 138, y: 80 },
          },
          c = { A: i.has(`AA`) || i.has(`AB`), B: i.has(`BA`) || i.has(`BB`) },
          l = (72 * r.category_a_count) / n;
        return (0, T.jsxs)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 160 104`,
          className: `block size-full`,
          children: [
            (0, T.jsx)(`rect`, {
              x: 44,
              y: 8,
              width: l,
              height: 4,
              rx: 2,
              fill: E,
            }),
            (0, T.jsx)(`rect`, {
              x: 44 + l,
              y: 8,
              width: 72 - l,
              height: 4,
              rx: 2,
              fill: D,
            }),
            [`A`, `B`].map((e) =>
              (0, T.jsxs)(
                `g`,
                {
                  children: [
                    (0, T.jsx)(g, {
                      from: a,
                      to: o[e],
                      color: c[e] ? O : k,
                      opacity: c[e] ? 1 : 0.3,
                      strokeWidth: c[e] ? 3.5 : 2.2,
                    }),
                    e === `A`
                      ? (0, T.jsx)(`circle`, {
                          cx: o.A.x,
                          cy: o.A.y,
                          r: 6,
                          fill: E,
                        })
                      : (0, T.jsx)(`rect`, {
                          x: o.B.x - 6,
                          y: o.B.y - 6,
                          width: 12,
                          height: 12,
                          rx: 2,
                          fill: D,
                        }),
                  ],
                },
                e,
              ),
            ),
            [`AA`, `AB`, `BA`, `BB`].map((e) => {
              let t = e[0],
                n = e[1],
                r = i.has(e);
              return (0, T.jsxs)(
                `g`,
                {
                  children: [
                    (0, T.jsx)(g, {
                      from: o[t],
                      to: s[e],
                      color: r ? O : k,
                      opacity: r ? 1 : 0.3,
                      strokeWidth: r ? 3.5 : 2.2,
                    }),
                    n === `A`
                      ? (0, T.jsx)(`circle`, {
                          cx: s[e].x,
                          cy: s[e].y,
                          r: 6,
                          fill: E,
                          opacity: r ? 1 : 0.45,
                        })
                      : (0, T.jsx)(`rect`, {
                          x: s[e].x - 6,
                          y: s[e].y - 6,
                          width: 12,
                          height: 12,
                          rx: 2,
                          fill: D,
                          opacity: r ? 1 : 0.45,
                        }),
                  ],
                },
                e,
              );
            }),
          ],
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        let i = r(),
          { values: o } = S(e);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.samplingWithoutReplacement.controlsHelp`,
            defaultMessage: `Inspect either hypothetical first-draw branch, then choose an unconditional two-draw event from the starting collection to highlight its ordered path or paths.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: o.first_draw === `A` ? 0 : 1,
                options: A(i),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.samplingWithoutReplacement.inspectBranch`,
                  defaultMessage: `First-draw branch to inspect`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, first_draw: e === 0 ? `A` : `B` },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: o.event === `two-a` ? 0 : o.event === `two-b` ? 2 : 1,
                options: j(i),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.samplingWithoutReplacement.eventFromStart`,
                  defaultMessage: `Two-draw event from the starting collection`,
                }),
                onChange: (e) =>
                  n(
                    {
                      ...o,
                      event: e === 0 ? `two-a` : e === 2 ? `two-b` : `one-each`,
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = r(),
          n = S(e);
        return (0, T.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, T.jsx)(c, {
              format: `katex`,
              content: C(n, (e, n) => t.formatNumber(e, n)),
            }),
            (0, T.jsx)(c, { content: M(t, n.values.event) }),
          ],
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = S(e),
          {
            remaining: a,
            remainingTotal: o,
            selectedOutcomes: s,
            total: c,
          } = i,
          {
            category_a_count: l,
            category_b_count: u,
            first_draw: d,
          } = i.values,
          f = (e) => n.formatNumber(e),
          p = M(n, i.values.event),
          m = n.formatMessage(
            {
              id: `learningBlock.samplingWithoutReplacement.visualAria`,
              defaultMessage: `Probability tree for sampling without replacement. The collection starts with {a} A and {b} B items, {total} total. Inspecting the branch where {first} is drawn first leaves {remainingA} A and {remainingB} B items, {remainingTotal} total. {eventDescription}. The highlighted ordered outcomes are {outcomes} and their probability is {numerator} out of {denominator}.`,
            },
            {
              a: f(l),
              b: f(u),
              total: f(c),
              first: d,
              remainingA: f(a[d].A),
              remainingB: f(a[d].B),
              remainingTotal: f(o),
              eventDescription: p,
              outcomes: n.formatList(s, { type: `conjunction` }),
              numerator: f(i.eventNumerator),
              denominator: f(i.denominator),
            },
          );
        return t === `thumbnail`
          ? (0, T.jsx)(`div`, {
              role: `img`,
              "aria-label": m,
              className: `text-token-text-primary mx-auto flex size-full items-center justify-center p-2`,
              children: (0, T.jsx)(F, { analysis: i }),
            })
          : (0, T.jsxs)(`div`, {
              role: `img`,
              "aria-label": m,
              className: `text-token-text-primary mx-auto flex h-[280px] w-full min-w-0 flex-col px-6 pb-6 sm:h-[250px]`,
              "data-learning-block-wide-width": `full`,
              children: [
                (0, T.jsxs)(`div`, {
                  className: `mx-auto flex w-full max-w-[720px] shrink-0 flex-col items-center gap-1 text-center`,
                  children: [
                    (0, T.jsx)(`div`, {
                      className: `text-xs font-semibold`,
                      children: n.formatMessage(
                        {
                          id: `learningBlock.samplingWithoutReplacement.start`,
                          defaultMessage: `Start: {a} A + {b} B = {totalCount, plural, one {{total} item} other {{total} items}}`,
                        },
                        { a: f(l), b: f(u), total: f(c), totalCount: c },
                      ),
                    }),
                    (0, T.jsx)(N, { a: l, b: u }),
                    (0, T.jsx)(`div`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: n.formatMessage(
                        {
                          id: `learningBlock.samplingWithoutReplacement.inspectRemaining`,
                          defaultMessage: `Inspect {first} first: {remainingA} A + {remainingB} B = {remainingTotal} left`,
                        },
                        {
                          first: d,
                          remainingA: f(a[d].A),
                          remainingB: f(a[d].B),
                          remainingTotal: f(o),
                        },
                      ),
                    }),
                    (0, T.jsx)(N, { a: a[d].A, b: a[d].B, removed: d }),
                  ],
                }),
                (0, T.jsx)(`div`, {
                  className: `mx-auto mt-2 hidden min-h-0 w-full max-w-[720px] flex-1 sm:block`,
                  children: (0, T.jsx)(P, { analysis: i, wide: !0 }),
                }),
                (0, T.jsx)(`div`, {
                  className: `mx-auto mt-2 block min-h-0 w-full max-w-[420px] flex-1 sm:hidden`,
                  children: (0, T.jsx)(P, { analysis: i }),
                }),
              ],
            });
      }));
  }))();
}
z();
export {
  L as SamplingWithoutReplacementCaption,
  I as SamplingWithoutReplacementControls,
  R as SamplingWithoutReplacementVisualization,
};
//# sourceMappingURL=visualization-764052937487.js.map
