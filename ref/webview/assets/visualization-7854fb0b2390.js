import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ein as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { o as _, u as v } from "./learning-block-pointer-label-ef1d0378e54b.js";
var y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((y = [
      {
        id: `root`,
        counts: [10, 10, 10],
        depth: 0,
        test: { feature: `length`, threshold: 2.45 },
      },
      { id: `setosa`, counts: [10, 0, 0], depth: 1, prediction: `setosa` },
      {
        id: `long`,
        counts: [0, 10, 10],
        depth: 1,
        test: { feature: `width`, threshold: 1.75 },
      },
      {
        id: `medium`,
        counts: [0, 9, 2],
        depth: 2,
        test: { feature: `length`, threshold: 4.95 },
      },
      { id: `wide`, counts: [0, 1, 8], depth: 2, prediction: `virginica` },
      {
        id: `versicolor`,
        counts: [0, 8, 0],
        depth: 3,
        prediction: `versicolor`,
      },
      { id: `mixed`, counts: [0, 1, 2], depth: 3, prediction: `virginica` },
    ]),
      (b = [
        { parent: `root`, child: `setosa`, level: 1, outcome: `yes` },
        { parent: `root`, child: `long`, level: 1, outcome: `no` },
        { parent: `long`, child: `medium`, level: 2, outcome: `yes` },
        { parent: `long`, child: `wide`, level: 2, outcome: `no` },
        { parent: `medium`, child: `versicolor`, level: 3, outcome: `yes` },
        { parent: `medium`, child: `mixed`, level: 3, outcome: `no` },
      ]),
      (x = [
        { length: 1.5, width: 0.2 },
        { length: 4.7, width: 1.4 },
        { length: 5.2, width: 1.5 },
        { length: 5.8, width: 2.1 },
      ]),
      (S = (e) =>
        e.length <= 2.45
          ? [`root`, `setosa`]
          : e.width > 1.75
            ? [`root`, `long`, `wide`]
            : e.length <= 4.95
              ? [`root`, `long`, `medium`, `versicolor`]
              : [`root`, `long`, `medium`, `mixed`]),
      (C = (e, t, n) =>
        Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : n),
      (w = (e) => ({
        stage: C(e.stage ?? 3, 3, 3),
        observation: C(e.observation ?? 2, x.length - 1, 2),
      })),
      (T = (e) => {
        let t = w(e),
          n = x[t.observation] ?? x[2],
          r = y.filter((e) => e.depth <= t.stage),
          i = b.filter((e) => e.level <= t.stage),
          a = S(n).slice(0, t.stage + 1),
          o = a.at(-1) ?? `root`,
          s = y.find((e) => e.id === o),
          c = s?.prediction;
        return {
          ...t,
          observation: n,
          observationIndex: t.observation,
          visibleNodes: r,
          visibleEdges: i,
          activePath: a,
          reachedNode: s,
          prediction: c,
        };
      }),
      (E = (e) => e[0] + e[1] + e[2]));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (r(),
      o(),
      u(),
      p(),
      v(),
      h(),
      D(),
      (O = a()),
      (k = 600),
      (A = 238),
      (j = 42),
      (M = 64),
      (N = {
        root: 300,
        setosa: 130,
        long: 405,
        medium: 205,
        wide: 475,
        versicolor: 130,
        mixed: 405,
      }),
      (P = {
        root: { x: 48, y: 6 },
        setosa: { x: 17, y: 25 },
        long: { x: 72, y: 25 },
        medium: { x: 43, y: 44 },
        wide: { x: 83, y: 44 },
        versicolor: { x: 25, y: 63 },
        mixed: { x: 61, y: 63 },
      }),
      (F = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-third)`,
      ]),
      (I = t({
        yes: {
          id: `learningBlock.classificationTree.yesBranch`,
          defaultMessage: `Yes`,
        },
        no: {
          id: `learningBlock.classificationTree.noBranch`,
          defaultMessage: `No`,
        },
      })),
      (L = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.classificationTree.classLabel`,
            defaultMessage: `{value, select, setosa {Setosa} versicolor {Versicolor} other {Virginica}}`,
          },
          { value: t },
        )),
      (R = (e, t, r = !1) =>
        e.formatMessage(
          n(
            r
              ? {
                  id: `learningBlock.classificationTree.featureTestAria`,
                  defaultMessage: `{feature, select, length {petal length at most {thresholdCount, plural, one {{threshold} centimeter} other {{threshold} centimeters}}} other {petal width at most {thresholdCount, plural, one {{threshold} centimeter} other {{threshold} centimeters}}}}`,
                }
              : {
                  id: `learningBlock.classificationTree.featureTest`,
                  defaultMessage: `{feature, select, length {Length ≤ {threshold}} other {Width ≤ {threshold}}}`,
                },
          ),
          {
            feature: t.feature,
            threshold: e.formatNumber(t.threshold, {
              maximumFractionDigits: 2,
            }),
            thresholdCount: t.threshold,
          },
        )),
      (z = (e, t) => ({ x: N[e.id], y: A / 2 - (t * M) / 2 + e.depth * M })),
      (B = ({ active: e, node: t, stage: n }) => {
        let r = i(),
          a = z(t, n),
          o = t.prediction ? L(r, t.prediction) : t.test ? R(r, t.test) : ``,
          s = E(t.counts);
        return (0, O.jsxs)(`div`, {
          className: `text-token-text-primary absolute flex -translate-x-1/2 -translate-y-1/2 flex-col justify-center rounded-md border px-1.5 py-0.5`,
          style: {
            left: `${(a.x / k) * 100}%`,
            top: `${(a.y / A) * 100}%`,
            width: `clamp(122px, 42%, 152px)`,
            minHeight: j,
            borderColor: e
              ? `var(--learning-block-accent)`
              : `var(--border-light)`,
            background: e
              ? `var(--learning-block-accent-surface)`
              : `var(--bg-primary)`,
            boxShadow: e ? `0 0 0 1px var(--learning-block-accent)` : void 0,
          },
          children: [
            (0, O.jsx)(`div`, {
              className: `truncate text-center text-xs font-semibold`,
              children: o,
            }),
            (0, O.jsx)(`div`, {
              className: `text-token-text-secondary truncate text-center text-xs`,
              children: r.formatMessage(
                {
                  id: `learningBlock.classificationTree.nodeSummary`,
                  defaultMessage: `{total} · {setosa}/{versicolor}/{virginica}`,
                },
                {
                  total: r.formatNumber(s),
                  setosa: r.formatNumber(t.counts[0]),
                  versicolor: r.formatNumber(t.counts[1]),
                  virginica: r.formatNumber(t.counts[2]),
                },
              ),
            }),
            (0, O.jsx)(`div`, {
              "aria-hidden": !0,
              className: `mt-0.5 flex h-1 w-full overflow-hidden rounded-full`,
              style: {
                background: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              },
              children: t.counts.map((e, n) =>
                e > 0
                  ? (0, O.jsx)(
                      `span`,
                      {
                        style: { width: `${(e / s) * 100}%`, background: F[n] },
                      },
                      `${t.id}-${n}`,
                    )
                  : null,
              ),
            }),
          ],
        });
      }),
      (V = ({ values: e, setValues: t }) => {
        "use forget";
        let n = i(),
          r = T(e),
          a = d([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.classificationTree.shortPetals`,
                defaultMessage: `Short petals`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlock.classificationTree.mediumPetals`,
                defaultMessage: `Medium petals`,
              }),
            },
            {
              value: 2,
              label: n.formatMessage({
                id: `learningBlock.classificationTree.longPetals`,
                defaultMessage: `Long petals`,
              }),
            },
            {
              value: 3,
              label: n.formatMessage({
                id: `learningBlock.classificationTree.widePetals`,
                defaultMessage: `Wide petals`,
              }),
            },
          ]);
        return (0, O.jsx)(c, {
          children: (0, O.jsx)(m, {
            inputs: [
              f(`stage`, { min: 0, max: 3, step: 1 }, e, t, {
                value: r.stage,
                variable: ``,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.classificationTree.splitLevel`,
                  defaultMessage: `Revealed tree depth`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlock.classificationTree.splitLevelValue`,
                    defaultMessage: `{stage, select, 0 {Root only} 1 {Depth 1, first split} 2 {Depth 2, width split} other {Depth 3, final split and prediction}}`,
                  },
                  { stage: r.stage },
                ),
              }),
              f(`observation`, { min: 0, max: x.length - 1, step: 1 }, e, t, {
                value: r.observationIndex,
                variable: ``,
                options: a,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.classificationTree.observationSelector`,
                  defaultMessage: `Representative observation`,
                }),
              }),
            ],
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = T(e),
          a = t === `thumbnail`,
          o = new Set(r.activePath),
          s = r.visibleNodes
            .map((e) =>
              n.formatMessage(
                {
                  id: `learningBlock.classificationTree.visibleGroupAria`,
                  defaultMessage: `{name}: {total} total, {setosa} Setosa, {versicolor} Versicolor, {virginica} Virginica`,
                },
                {
                  name: e.prediction
                    ? L(n, e.prediction)
                    : e.test
                      ? R(n, e.test, !0)
                      : n.formatMessage({
                          id: `learningBlock.classificationTree.rootNode`,
                          defaultMessage: `Root`,
                        }),
                  total: n.formatNumber(E(e.counts)),
                  setosa: n.formatNumber(e.counts[0]),
                  versicolor: n.formatNumber(e.counts[1]),
                  virginica: n.formatNumber(e.counts[2]),
                },
              ),
            )
            .join(`. `),
          c = r.reachedNode?.prediction
            ? L(n, r.reachedNode.prediction)
            : r.reachedNode?.test
              ? R(n, r.reachedNode.test, !0)
              : n.formatMessage({
                  id: `learningBlock.classificationTree.rootNode`,
                  defaultMessage: `Root`,
                }),
          l = n.formatMessage(
            {
              id: `learningBlock.classificationTree.visualizationAria`,
              defaultMessage: `Classification tree at depth {stage}. The selected observation has petal length {lengthCount, plural, one {{length} centimeter} other {{length} centimeters}} and width {widthCount, plural, one {{width} centimeter} other {{width} centimeters}} and reaches {reached}. {prediction, select, none {No leaf prediction is revealed yet.} other {The predicted class is {prediction}.}} Visible groups: {groups}.`,
            },
            {
              stage: n.formatNumber(r.stage),
              length: n.formatNumber(r.observation.length, {
                maximumFractionDigits: 1,
              }),
              lengthCount: r.observation.length,
              width: n.formatNumber(r.observation.width, {
                maximumFractionDigits: 1,
              }),
              widthCount: r.observation.width,
              reached: c,
              prediction: r.prediction ? L(n, r.prediction) : `none`,
              groups: s,
            },
          );
        return a
          ? (0, O.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              "aria-label": l,
              children: (0, O.jsxs)(`div`, {
                className: `relative h-[70px] w-[96px]`,
                children: [
                  (0, O.jsx)(`svg`, {
                    "aria-hidden": !0,
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 96 70`,
                    children: r.visibleEdges.map((e) => {
                      let t = P[e.parent],
                        n = P[e.child],
                        r = o.has(e.parent) && o.has(e.child);
                      return (0, O.jsx)(
                        g,
                        {
                          from: { x: t.x, y: t.y + 5 },
                          to: { x: n.x, y: n.y - 5 },
                          variant: r ? `solidAccent` : `solidNeutral`,
                          color: r
                            ? `var(--learning-block-accent)`
                            : `var(--text-secondary)`,
                          strokeWidth: r ? 1.8 : 1.2,
                          opacity: r ? 1 : 0.85,
                        },
                        `thumbnail-${e.parent}-${e.child}`,
                      );
                    }),
                  }),
                  r.visibleNodes.map((e) => {
                    let t = P[e.id],
                      n = E(e.counts),
                      r = o.has(e.id);
                    return (0, O.jsx)(
                      `div`,
                      {
                        className: `bg-token-bg-primary absolute flex h-2.5 w-[18px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-sm border`,
                        style: {
                          left: t.x,
                          top: t.y,
                          borderColor: r
                            ? `var(--learning-block-accent)`
                            : `var(--border-light)`,
                        },
                        children: e.counts.map((t, r) =>
                          t > 0
                            ? (0, O.jsx)(
                                `span`,
                                {
                                  style: {
                                    width: `${(t / n) * 100}%`,
                                    background: F[r],
                                  },
                                },
                                `${e.id}-${r}`,
                              )
                            : null,
                        ),
                      },
                      `thumbnail-${e.id}`,
                    );
                  }),
                ],
              }),
            })
          : (0, O.jsxs)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex h-full w-full flex-col px-6 pb-6`,
              role: `img`,
              "aria-label": l,
              children: [
                (0, O.jsxs)(`div`, {
                  className: `mb-2 flex flex-col items-center gap-1`,
                  children: [
                    (0, O.jsx)(`div`, {
                      className: `text-token-text-primary text-center text-xs font-semibold`,
                      children: n.formatMessage(
                        {
                          id: `learningBlock.classificationTree.observationValues`,
                          defaultMessage: `New: length {length} cm · width {width} cm`,
                        },
                        {
                          length: n.formatNumber(r.observation.length, {
                            maximumFractionDigits: 1,
                          }),
                          width: n.formatNumber(r.observation.width, {
                            maximumFractionDigits: 1,
                          }),
                        },
                      ),
                    }),
                    (0, O.jsx)(`div`, {
                      className: `flex flex-wrap items-center justify-center gap-x-3 gap-y-1`,
                      children: [`setosa`, `versicolor`, `virginica`].map(
                        (e, t) =>
                          (0, O.jsxs)(
                            `span`,
                            {
                              className: `text-token-text-secondary flex items-center gap-1 text-xs`,
                              children: [
                                (0, O.jsx)(`span`, {
                                  "aria-hidden": !0,
                                  className: `h-2 w-2 shrink-0 rounded-full`,
                                  style: { background: F[t] },
                                }),
                                (0, O.jsx)(`span`, { children: L(n, e) }),
                              ],
                            },
                            e,
                          ),
                      ),
                    }),
                  ],
                }),
                (0, O.jsxs)(`div`, {
                  className: `relative min-h-0 w-full flex-1`,
                  style: { minHeight: A },
                  children: [
                    (0, O.jsx)(`svg`, {
                      "aria-hidden": !0,
                      className: `absolute inset-0 h-full w-full overflow-visible`,
                      preserveAspectRatio: `none`,
                      viewBox: `0 0 ${k} ${A}`,
                      children: r.visibleEdges.map((e) => {
                        let t = r.visibleNodes.find((t) => t.id === e.parent),
                          n = r.visibleNodes.find((t) => t.id === e.child);
                        if (!t || !n) return null;
                        let i = z(t, r.stage),
                          a = z(n, r.stage),
                          s = o.has(e.parent) && o.has(e.child);
                        return (0, O.jsx)(
                          g,
                          {
                            from: { x: i.x, y: i.y + j / 2 },
                            to: { x: a.x, y: a.y - j / 2 },
                            variant: s ? `solidAccent` : `solidNeutral`,
                            color: s
                              ? `var(--learning-block-accent)`
                              : `var(--text-secondary)`,
                            strokeWidth: s ? 2 : 1.5,
                            opacity: s ? 1 : 0.82,
                          },
                          `${e.parent}-${e.child}`,
                        );
                      }),
                    }),
                    r.visibleEdges.map((e) => {
                      let t = r.visibleNodes.find((t) => t.id === e.parent),
                        i = r.visibleNodes.find((t) => t.id === e.child);
                      if (!t || !i) return null;
                      let a = z(t, r.stage),
                        s = z(i, r.stage),
                        c = o.has(e.parent) && o.has(e.child);
                      return (0, O.jsx)(
                        _,
                        {
                          className: `absolute z-10 -translate-x-1/2 -translate-y-1/2`,
                          pointerSide: `bottom`,
                          pointerHeight: 0,
                          bodyHeight: 14,
                          paddingX: 4,
                          fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          contentClassName: c
                            ? `text-xs font-semibold text-token-text-primary`
                            : `text-xs text-token-text-secondary`,
                          style: {
                            left: `${((a.x + s.x) / 2 / k) * 100}%`,
                            top: `${((a.y + s.y) / 2 / A) * 100}%`,
                          },
                          children: n.formatMessage(
                            I[e.outcome === `yes` ? `yes` : `no`],
                          ),
                        },
                        `label-${e.parent}-${e.child}`,
                      );
                    }),
                    r.visibleNodes.map((e) =>
                      (0, O.jsx)(
                        B,
                        { active: o.has(e.id), node: e, stage: r.stage },
                        e.id,
                      ),
                    ),
                  ],
                }),
              ],
            });
      }),
      (U = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = T(e),
          r = t.formatMessage(
            {
              id: `learningBlock.classificationTree.captionTitle`,
              defaultMessage: `{stage, select, 0 {Depth 0 · Root} 1 {Depth 1 · First split} 2 {Depth 2 · Width split} other {Depth 3 · Final split}}`,
            },
            { stage: n.stage },
          ),
          a =
            n.stage === 0
              ? t.formatMessage({
                  id: `learningBlock.classificationTree.captionStage0`,
                  defaultMessage: `30 observations start together: 10 Setosa, 10 Versicolor, 10 Virginica.`,
                })
              : n.stage === 1
                ? t.formatMessage({
                    id: `learningBlock.classificationTree.captionStage1`,
                    defaultMessage: `Length creates a pure Setosa leaf of 10 and a mixed group of 20.`,
                  })
                : n.stage === 2
                  ? t.formatMessage({
                      id: `learningBlock.classificationTree.captionStage2`,
                      defaultMessage: `Width splits the mixed group of 20 into less-mixed groups of 11 and 9.`,
                    })
                  : t.formatMessage(
                      {
                        id: `learningBlock.classificationTree.captionStage3`,
                        defaultMessage: `The selected route predicts {prediction} from {totalCount, plural, one {{total} observation} other {{total} observations}} ({setosa}/{versicolor}/{virginica}).`,
                      },
                      {
                        prediction: L(t, n.prediction ?? `virginica`),
                        total: t.formatNumber(
                          E(n.reachedNode?.counts ?? [0, 0, 0]),
                        ),
                        totalCount: E(n.reachedNode?.counts ?? [0, 0, 0]),
                        setosa: t.formatNumber(n.reachedNode?.counts[0] ?? 0),
                        versicolor: t.formatNumber(
                          n.reachedNode?.counts[1] ?? 0,
                        ),
                        virginica: t.formatNumber(
                          n.reachedNode?.counts[2] ?? 0,
                        ),
                      },
                    );
        return (0, O.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, O.jsx)(s, { variant: `title`, content: r }),
            (0, O.jsx)(s, { content: a }),
          ],
        });
      }));
  }))();
}
W();
export {
  U as ClassificationTreeCaption,
  V as ClassificationTreeControls,
  H as ClassificationTreeVisualization,
};
//# sourceMappingURL=visualization-7854fb0b2390.js.map
