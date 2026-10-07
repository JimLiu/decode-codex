import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (l(),
      (v = i()),
      n(),
      u(),
      m(),
      g(),
      o(),
      (y = a()),
      (b = { min: 0, max: 4, step: 1, defaultValue: 1 }),
      (x = [48, 120, 192, 264, 336]),
      (S = 184),
      (C = 160),
      (w = 48),
      (T = 8),
      (E = 384),
      (D = 80),
      (O = 232),
      (k = 100),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e) => {
        let t = e.nodeIndex,
          n = Number.isFinite(t)
            ? Math.round(t ?? b.defaultValue)
            : b.defaultValue;
        return { nodeIndex: A(n, b.min, b.max) };
      }),
      (M = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.actionPotentialNodes.nodePosition`,
            defaultMessage: `Node {node} of {total}`,
          },
          {
            node: e.formatNumber(t + 1, { useGrouping: !1 }),
            total: e.formatNumber(x.length, { useGrouping: !1 }),
          },
        )),
      (N = (e, t) =>
        t === b.max
          ? e.formatMessage({
              id: `learningBlock.actionPotentialNodes.currentSummary.finalNode`,
              defaultMessage: `The signal continues down the axon.`,
            })
          : e.formatMessage(
              {
                id: `learningBlock.actionPotentialNodes.currentSummary.spreads`,
                defaultMessage: `Local current spreads to node {nextNode}.`,
              },
              { nextNode: e.formatNumber(t + 2, { useGrouping: !1 }) },
            )),
      (P = ({ values: e }) => {
        "use forget";
        let n = r(),
          { nodeIndex: i } = j(e),
          a = n.formatNumber(i + 1, { useGrouping: !1 });
        return (0, y.jsx)(p, {
          children: (0, y.jsx)(d, {
            children:
              i === b.max
                ? (0, y.jsx)(t, {
                    id: `learningBlock.actionPotentialNodes.caption.finalNode`,
                    defaultMessage: `Node {node} fires; the signal travels onward.`,
                    values: { node: a },
                  })
                : (0, y.jsx)(t, {
                    id: `learningBlock.actionPotentialNodes.caption.activeNode`,
                    defaultMessage: `Node {node} fires; current spreads toward node {nextNode}.`,
                    values: {
                      node: a,
                      nextNode: n.formatNumber(i + 2, { useGrouping: !1 }),
                    },
                  }),
          }),
        });
      }),
      (F = ({
        children: e,
        color: t = `var(--text-primary)`,
        emphasis: n = !0,
        height: r,
        width: i,
        x: a,
        y: o,
      }) =>
        (0, y.jsx)(`foreignObject`, {
          "data-i18n-region": `true`,
          x: a,
          y: o,
          width: i,
          height: r,
          style: { overflow: `visible` },
          children: (0, y.jsx)(`div`, {
            dir: `auto`,
            className: `flex h-full w-full items-center justify-center text-center`,
            style: { color: t, overflowWrap: `anywhere`, textWrap: `balance` },
            children: (0, y.jsx)(`span`, {
              className: n ? `text-xs font-semibold` : `text-xs`,
              children: e,
            }),
          }),
        })),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = j(e),
          o = i.formatMessage({
            id: `learningBlock.actionPotentialNodes.nodeControlLabel`,
            defaultMessage: `Node`,
          });
        return (0, y.jsx)(f, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.actionPotentialNodes.controlsDescription`,
            defaultMessage: `Move the signal from one node of Ranvier to the next. Myelin insulates the axon between nodes, so each action potential is regenerated only at the exposed node.`,
          }),
          children: (0, y.jsx)(h, {
            inputs: [
              {
                variable: o,
                variableFormat: `text`,
                min: b.min,
                max: b.max,
                step: b.step,
                sliderStyle: `stepped`,
                value: a.nodeIndex,
                formatValueForInput: (e) =>
                  i.formatNumber(Math.round(e) + 1, { useGrouping: !1 }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.actionPotentialNodes.nodeSliderLabel`,
                  defaultMessage: `Action potential position`,
                }),
                ariaValueText: M(i, a.nodeIndex),
                onChange: (e) => {
                  (0, v.startTransition)(() => {
                    n(
                      j({ nodeIndex: e }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (L = ({ activeNodeIndex: e, label: t }) => {
        let n = [10, 30, 50, 70, 90],
          r = n[e],
          i = n[e + 1];
        return (0, y.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, y.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${k} ${k}`,
            role: `img`,
            "aria-label": t,
            className: `h-full max-h-none w-full max-w-none`,
            children: [
              (0, y.jsx)(_, {
                from: { x: 4, y: 52 },
                to: { x: 96, y: 52 },
                variant: `solidNeutral`,
                color: `var(--text-secondary)`,
                strokeWidth: 5,
                style: { opacity: 0.52 },
              }),
              n.slice(0, -1).map((e, t) => {
                let r = n[t + 1];
                return (0, y.jsx)(
                  `rect`,
                  {
                    x: e + 4,
                    y: 40,
                    width: r - e - 8,
                    height: 24,
                    rx: 8,
                    fill: `var(--learning-block-color-primary)`,
                    fillOpacity: 0.34,
                    stroke: `var(--learning-block-color-primary)`,
                    strokeWidth: 1,
                  },
                  `thumbnail-myelin-${e}`,
                );
              }),
              n.map((t, n) =>
                (0, y.jsx)(
                  `circle`,
                  {
                    cx: t,
                    cy: 52,
                    r: n === e ? 8 : 2.5,
                    fill:
                      n === e
                        ? `var(--learning-block-color-companion)`
                        : `var(--bg-primary)`,
                    stroke:
                      n === e
                        ? `var(--learning-block-color-companion)`
                        : `var(--text-secondary)`,
                    strokeWidth: n === e ? 2 : 1,
                  },
                  `thumbnail-node-${t}`,
                ),
              ),
              i === void 0
                ? null
                : (0, y.jsx)(_, {
                    from: { x: r + 6, y: 62 },
                    to: { x: i - 3, y: 58 },
                    variant: `roundedArrowAccent`,
                    color: `var(--learning-block-color-companion)`,
                    strokeWidth: 2.2,
                  }),
            ],
          }),
        });
      }),
      (R = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, v.useDeferredValue)(e),
          { nodeIndex: a } = j(i),
          o = x[a],
          c = a > 0 ? x[a - 1] : null,
          l = a < b.max ? x[a + 1] : null,
          u = (0, v.useId)().replace(/:/g, ``),
          d = t === `thumbnail`,
          f = M(n, a),
          p = N(n, a),
          m = n.formatMessage({
            id: `learningBlock.actionPotentialNodes.myelinLabel`,
            defaultMessage: `Myelin sheath`,
          }),
          h = n.formatMessage({
            id: `learningBlock.actionPotentialNodes.nodeLabel`,
            defaultMessage: `Node of Ranvier`,
          }),
          g = n.formatMessage({
            id: `learningBlock.actionPotentialNodes.refractoryLabel`,
            defaultMessage: `Refractory node`,
          }),
          k = n.formatMessage({
            id: `learningBlock.actionPotentialNodes.directionLabel`,
            defaultMessage: `Direction of conduction`,
          }),
          A = n.formatMessage({
            id: `learningBlock.actionPotentialNodes.localCurrentLabel`,
            defaultMessage: `Local current in axon`,
          }),
          P = n.formatMessage(
            {
              id: `learningBlock.actionPotentialNodes.visualizationAriaLabel`,
              defaultMessage: `Saltatory conduction along a myelinated axon. {position} is depolarizing as sodium enters. {previousState} {currentSummary} This is a simplified model.`,
            },
            {
              position: f,
              previousState:
                a > 0
                  ? n.formatMessage(
                      {
                        id: `learningBlock.actionPotentialNodes.previousNodeRefractory`,
                        defaultMessage: `Node {node} is refractory.`,
                      },
                      { node: n.formatNumber(a, { useGrouping: !1 }) },
                    )
                  : n.formatMessage({
                      id: `learningBlock.actionPotentialNodes.noPreviousNode`,
                      defaultMessage: `No previous illustrated node is refractory.`,
                    }),
              currentSummary: p,
            },
          );
        return d
          ? (0, y.jsx)(L, { activeNodeIndex: a, label: P })
          : (0, y.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center px-6 pt-6 pb-6`,
              children: (0, y.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 ${D} ${E} ${O}`,
                role: `img`,
                "aria-label": P,
                className: `max-h-[280px] max-w-[520px]`,
                children: [
                  (0, y.jsxs)(`defs`, {
                    children: [
                      (0, y.jsxs)(`linearGradient`, {
                        id: `${u}-myelin`,
                        x1: `0%`,
                        y1: `0%`,
                        x2: `0%`,
                        y2: `100%`,
                        children: [
                          (0, y.jsx)(`stop`, {
                            offset: `0%`,
                            stopColor: `var(--learning-block-color-primary)`,
                            stopOpacity: 0.2,
                          }),
                          (0, y.jsx)(`stop`, {
                            offset: `48%`,
                            stopColor: `var(--learning-block-color-primary)`,
                            stopOpacity: 0.44,
                          }),
                          (0, y.jsx)(`stop`, {
                            offset: `100%`,
                            stopColor: `var(--learning-block-color-primary)`,
                            stopOpacity: 0.24,
                          }),
                        ],
                      }),
                      (0, y.jsxs)(`radialGradient`, {
                        id: `${u}-active-halo`,
                        children: [
                          (0, y.jsx)(`stop`, {
                            offset: `0%`,
                            stopColor: `var(--learning-block-color-companion)`,
                            stopOpacity: 0.34,
                          }),
                          (0, y.jsx)(`stop`, {
                            offset: `100%`,
                            stopColor: `var(--learning-block-color-companion)`,
                            stopOpacity: 0,
                          }),
                        ],
                      }),
                      (0, y.jsx)(`pattern`, {
                        id: `${u}-refractory`,
                        width: `5`,
                        height: `5`,
                        patternUnits: `userSpaceOnUse`,
                        patternTransform: `rotate(45)`,
                        children: (0, y.jsx)(_, {
                          from: { x: 0, y: 0 },
                          to: { x: 0, y: 5 },
                          variant: `solidNeutral`,
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.5,
                          style: { opacity: 0.45 },
                        }),
                      }),
                    ],
                  }),
                  (0, y.jsxs)(`g`, {
                    children: [
                      (0, y.jsx)(F, {
                        x: 64,
                        y: 80,
                        width: 256,
                        height: 24,
                        color: `var(--text-secondary)`,
                        children: k,
                      }),
                      (0, y.jsx)(_, {
                        from: { x: 96, y: 104 },
                        to: { x: 288, y: 104 },
                        variant: `roundedArrowAccent`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 1.5,
                      }),
                    ],
                  }),
                  (0, y.jsxs)(`g`, {
                    children: [
                      (0, y.jsx)(_, {
                        from: { x: 48, y: 132 },
                        to: { x: 64, y: 132 },
                        variant: `solidAccent`,
                        color: `var(--learning-block-color-primary)`,
                        strokeWidth: 8,
                        style: { opacity: 0.52 },
                      }),
                      (0, y.jsx)(F, {
                        x: 72,
                        y: 116,
                        width: 112,
                        height: 32,
                        children: m,
                      }),
                      (0, y.jsx)(_, {
                        from: { x: 264, y: 152 },
                        to: { x: 264, y: 156 },
                        variant: `solidNeutral`,
                        color: `var(--text-secondary)`,
                        strokeWidth: 2,
                        style: { opacity: 0.72 },
                      }),
                      (0, y.jsx)(F, {
                        x: 208,
                        y: 116,
                        width: 112,
                        height: 32,
                        children: h,
                      }),
                    ],
                  }),
                  (0, y.jsx)(_, {
                    from: { x: 24, y: S },
                    to: { x: 360, y: S },
                    variant: `solidNeutral`,
                    color: `var(--text-secondary)`,
                    strokeWidth: 12,
                    style: { opacity: 0.45 },
                  }),
                  x.slice(0, -1).map((e, t) => {
                    let n = x[t + 1];
                    return (0, y.jsx)(
                      `g`,
                      {
                        children: (0, y.jsx)(`rect`, {
                          x: e + T,
                          y: C,
                          width: n - e - 16,
                          height: w,
                          rx: 14,
                          fill: `url(#${u}-myelin)`,
                          stroke: `var(--learning-block-color-primary)`,
                          strokeWidth: 1.5,
                          strokeOpacity: 0.72,
                        }),
                      },
                      `myelin-${e}`,
                    );
                  }),
                  c === null
                    ? null
                    : (0, y.jsxs)(`g`, {
                        children: [
                          (0, y.jsx)(`rect`, {
                            x: c - 8,
                            y: 156,
                            width: 16,
                            height: 56,
                            rx: 8,
                            fill: `url(#${u}-refractory)`,
                            stroke: `var(--text-secondary)`,
                            strokeWidth: 1.3,
                            strokeDasharray: `3 2`,
                            opacity: 0.78,
                          }),
                          (0, y.jsx)(F, {
                            x: c - 46,
                            y: 228,
                            width: 92,
                            height: 36,
                            color: `var(--text-secondary)`,
                            children: g,
                          }),
                        ],
                      }),
                  x.map((e, t) =>
                    (0, y.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, y.jsx)(_, {
                            from: { x: e, y: 168 },
                            to: { x: e, y: 200 },
                            variant: t === a ? `solidAccent` : `solidNeutral`,
                            color:
                              t === a
                                ? `var(--learning-block-color-companion)`
                                : `var(--text-primary)`,
                            strokeWidth: t === a ? 4 : 2,
                            style: { opacity: t === a ? 1 : 0.72 },
                          }),
                          (0, y.jsx)(`circle`, {
                            cx: e,
                            cy: S,
                            r: t === a ? 20 : 5,
                            fill:
                              t === a
                                ? `url(#${u}-active-halo)`
                                : `var(--bg-primary)`,
                            stroke:
                              t === a
                                ? `var(--learning-block-color-companion)`
                                : `var(--text-secondary)`,
                            strokeWidth: t === a ? 2 : 1,
                            strokeOpacity: t === a ? 0.9 : 0.65,
                            children:
                              t === a
                                ? (0, y.jsx)(s, {
                                    attributeName: `r`,
                                    values: `17;22;17`,
                                    dur: `1.8s`,
                                    repeatCount: `indefinite`,
                                  })
                                : null,
                          }),
                          (0, y.jsx)(`text`, {
                            x: e,
                            y: 224,
                            textAnchor: `middle`,
                            fill:
                              t === a
                                ? `var(--text-primary)`
                                : `var(--text-secondary)`,
                            className:
                              t === a ? `text-xs font-semibold` : `text-xs`,
                            children: n.formatNumber(t + 1, {
                              useGrouping: !1,
                            }),
                          }),
                        ],
                      },
                      `node-${e}`,
                    ),
                  ),
                  l === null
                    ? (0, y.jsx)(_, {
                        from: { x: o + 22, y: S },
                        to: { x: 376, y: S },
                        variant: `roundedArrowAccent`,
                        color: `var(--learning-block-color-companion)`,
                        strokeWidth: 2.4,
                      })
                    : (0, y.jsxs)(`g`, {
                        children: [
                          (0, y.jsx)(_, {
                            from: { x: o + 22, y: S },
                            to: { x: l - 10, y: S },
                            variant: `roundedArrowAccent`,
                            color: `var(--learning-block-color-companion)`,
                            strokeWidth: 2.4,
                          }),
                          (0, y.jsx)(F, {
                            x: 72,
                            y: 272,
                            width: 240,
                            height: 32,
                            color: `var(--learning-block-color-companion)`,
                            children: A,
                          }),
                        ],
                      }),
                ],
              }),
            });
      }));
  }))();
}
z();
export {
  P as ActionPotentialNodesCaption,
  I as ActionPotentialNodesControls,
  R as ActionPotentialNodesVisualization,
};
//# sourceMappingURL=visualization-10e06cefa613.js.map
