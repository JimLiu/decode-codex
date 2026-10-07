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
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
var h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((h = [`A`, `B`, `C`, `D`, `E`, `F`]),
      (g = [
        { from: `A`, to: `B`, weight: 4 },
        { from: `A`, to: `C`, weight: 2 },
        { from: `B`, to: `C`, weight: 1 },
        { from: `B`, to: `D`, weight: 5 },
        { from: `B`, to: `E`, weight: 4 },
        { from: `C`, to: `D`, weight: 8 },
        { from: `C`, to: `E`, weight: 10 },
        { from: `D`, to: `E`, weight: 2 },
        { from: `D`, to: `F`, weight: 1 },
        { from: `E`, to: `F`, weight: 3 },
      ]),
      (_ = [`A`, `C`, `B`, `E`, `D`, `F`]),
      (v = (e, t) => (e.from === t ? e.to : e.to === t ? e.from : null)),
      (y = () => {
        let e = { A: 0, B: 1 / 0, C: 1 / 0, D: 1 / 0, E: 1 / 0, F: 1 / 0 },
          t = { A: null, B: null, C: null, D: null, E: null, F: null },
          n = [],
          r = [
            {
              current: null,
              distances: { ...e },
              predecessors: { ...t },
              relaxations: [],
              settled: [],
            },
          ];
        for (let i of _) {
          let a = h
            .filter((e) => !n.includes(e))
            .reduce((t, n) => (e[n] < e[t] ? n : t));
          if (a !== i)
            throw Error(`Invalid Dijkstra settle order: expected ${a}.`);
          let o = [];
          for (let r of g) {
            let a = v(r, i);
            if (!a || n.includes(a)) continue;
            let s = e[a],
              c = e[i] + r.weight,
              l = c < s;
            (l && ((e[a] = c), (t[a] = i)),
              o.push({
                candidate: c,
                from: i,
                previous: s,
                to: a,
                updated: l,
                weight: r.weight,
              }));
          }
          (n.push(i),
            r.push({
              current: i,
              distances: { ...e },
              predecessors: { ...t },
              relaxations: o,
              settled: [...n],
            }));
        }
        return r;
      }),
      (b = y()),
      (x = b.length - 1),
      (S = (e) => {
        let t = Number.isFinite(e.step) ? (e.step ?? 0) : 0,
          n = Math.min(Math.max(Math.round(t), 0), x);
        return { frame: b[n] ?? b[0], step: n };
      }),
      (C = (e, t) => t[e.to] === e.from || t[e.from] === e.to));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      w(),
      (T = i()),
      (E = {
        positions: {
          A: { x: 42, y: 112 },
          B: { x: 184, y: 44 },
          C: { x: 184, y: 180 },
          D: { x: 416, y: 44 },
          E: { x: 416, y: 180 },
          F: { x: 558, y: 112 },
        },
        viewBox: `0 0 600 224`,
      }),
      (D = {
        positions: {
          A: { x: 42, y: 112 },
          B: { x: 112, y: 44 },
          C: { x: 112, y: 180 },
          D: { x: 218, y: 44 },
          E: { x: 218, y: 180 },
          F: { x: 288, y: 112 },
        },
        viewBox: `0 0 330 224`,
      }),
      (O = {
        positions: {
          A: { x: 10, y: 40 },
          B: { x: 33, y: 18 },
          C: { x: 33, y: 62 },
          D: { x: 67, y: 18 },
          E: { x: 67, y: 62 },
          F: { x: 90, y: 40 },
        },
        viewBox: `0 0 100 80`,
      }),
      (k = (e, t) => (Number.isFinite(t) ? e.formatNumber(t) : `∞`)),
      (A = (e, t) => [e, t].sort().join(`-`)),
      (j = (e, t) =>
        t.current
          ? t.settled.length === h.length
            ? e.formatMessage({
                id: `learningBlock.dijkstraShortestPath.completeTitle`,
                defaultMessage: `All distances are final`,
              })
            : e.formatMessage(
                {
                  id: `learningBlock.dijkstraShortestPath.settleTitle`,
                  defaultMessage: `Minimum {node}: {distance} is final`,
                },
                { distance: k(e, t.distances[t.current]), node: t.current },
              )
          : e.formatMessage({
              id: `learningBlock.dijkstraShortestPath.initialTitle`,
              defaultMessage: `Initialize source A`,
            })),
      (M = (e, t) => {
        if (!t.current)
          return e.formatMessage({
            id: `learningBlock.dijkstraShortestPath.initialSummary`,
            defaultMessage: `A starts at 0; all other distances start at ∞.`,
          });
        let n = (n) => k(e, t.distances[n]);
        switch (t.current) {
          case `A`:
            return e.formatMessage(
              {
                id: `learningBlock.dijkstraShortestPath.relaxA`,
                defaultMessage: `B becomes {b} and C becomes {c} through A.`,
              },
              { b: n(`B`), c: n(`C`) },
            );
          case `C`:
            return e.formatMessage(
              {
                id: `learningBlock.dijkstraShortestPath.relaxC`,
                defaultMessage: `B improves from 4 to {b}; D and E get {d} and {e} through C.`,
              },
              { b: n(`B`), d: n(`D`), e: n(`E`) },
            );
          case `B`:
            return e.formatMessage(
              {
                id: `learningBlock.dijkstraShortestPath.relaxB`,
                defaultMessage: `D improves from 10 to {d}; E improves from 12 to {e} through B.`,
              },
              { d: n(`D`), e: n(`E`) },
            );
          case `E`:
            return e.formatMessage(
              {
                id: `learningBlock.dijkstraShortestPath.relaxE`,
                defaultMessage: `D keeps {d}; the route through E costs 9. F becomes {f}.`,
              },
              { d: n(`D`), f: n(`F`) },
            );
          case `D`:
            return e.formatMessage(
              {
                id: `learningBlock.dijkstraShortestPath.relaxD`,
                defaultMessage: `F improves from 10 to {f} through D.`,
              },
              { f: n(`F`) },
            );
          case `F`:
            return e.formatMessage({
              id: `learningBlock.dijkstraShortestPath.completeSummary`,
              defaultMessage: `The bold links form the shortest-path tree from A.`,
            });
        }
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { frame: o, step: s } = S(e),
          c = i.formatMessage({
            id: `learningBlock.dijkstraShortestPath.traceLabel`,
            defaultMessage: `Dijkstra step`,
          });
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.dijkstraShortestPath.controlsDescription`,
            defaultMessage: `Move through initialization and each minimum-distance settlement to inspect the edge relaxations and shortest-path tree.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: c,
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.dijkstraShortestPath.traceValue`,
                    defaultMessage: `Step {step} of {total}: {state}`,
                  },
                  { state: j(i, o), step: s + 1, total: b.length },
                ),
                max: x,
                min: 0,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, step: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: s,
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          { frame: n } = S(e);
        return (0, T.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(c, { variant: `title`, children: j(t, n) }),
            (0, T.jsx)(c, { children: M(t, n) }),
          ],
        });
      }),
      (F = ({ className: e, frame: t, intl: n, isThumbnail: r, layout: i }) => {
        let a = new Map(t.relaxations.map((e) => [A(e.from, e.to), e])),
          o = t.settled.length === h.length;
        return (0, T.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: e,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: i.viewBox,
          children: [
            g.map((e) => {
              let o = A(e.from, e.to),
                s = a.get(o),
                c = s?.updated === !1,
                l = s?.updated === !0,
                u = C(e, t.predecessors);
              return (0, T.jsx)(
                m,
                {
                  color: l
                    ? `var(--learning-block-accent)`
                    : u
                      ? `var(--learning-block-color-primary)`
                      : `var(--text-secondary)`,
                  dashArray: c ? `7 5` : r ? `2 3` : void 0,
                  from: i.positions[e.from],
                  label: r ? void 0 : n.formatNumber(e.weight),
                  labelColor: l
                    ? `var(--learning-block-accent)`
                    : `var(--text-secondary)`,
                  labelFontSize: 16,
                  labelOffsetPx: o === `B-E` ? -18 : 12,
                  opacity: c ? 0.9 : r && !u ? 0.35 : 1,
                  strokeWidth: r
                    ? u || l
                      ? 3
                      : 1.2
                    : l
                      ? 3.5
                      : u
                        ? 2.75
                        : c
                          ? 2.25
                          : 1.5,
                  to: i.positions[e.to],
                  variant:
                    c || (r && !u)
                      ? `guideDashed`
                      : u || l
                        ? `solidAccent`
                        : `solidNeutral`,
                },
                o,
              );
            }),
            h.map((e) => {
              let a = i.positions[e],
                s = t.current === e && !o,
                c = t.settled.includes(e),
                l = e === `A`;
              return r
                ? (0, T.jsx)(
                    `circle`,
                    {
                      cx: a.x,
                      cy: a.y,
                      fill: s
                        ? `var(--learning-block-accent-surface)`
                        : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      r: s || l ? 7 : 6,
                      stroke: s
                        ? `var(--learning-block-accent)`
                        : c || l
                          ? `var(--learning-block-color-primary)`
                          : `var(--text-secondary)`,
                      strokeWidth: s || l ? 2.5 : 2,
                    },
                    e,
                  )
                : (0, T.jsx)(
                    `foreignObject`,
                    {
                      height: `72`,
                      width: `78`,
                      x: a.x - 39,
                      y: a.y - 36,
                      children: (0, T.jsxs)(`div`, {
                        className: `flex h-full w-full flex-col items-center justify-center gap-0.5`,
                        children: [
                          (0, T.jsx)(`div`, {
                            className: `flex size-11 items-center justify-center rounded-full border-2 text-lg font-semibold`,
                            style: {
                              backgroundColor: s
                                ? `var(--learning-block-accent-surface)`
                                : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                              borderColor: s
                                ? `var(--learning-block-accent)`
                                : c
                                  ? `var(--learning-block-color-primary)`
                                  : `var(--text-secondary)`,
                              color: s
                                ? `var(--learning-block-accent)`
                                : `var(--text-primary)`,
                            },
                            children: e,
                          }),
                          (0, T.jsxs)(`div`, {
                            className: `rounded-full px-1.5 text-xs font-semibold`,
                            style: {
                              backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                              color: s
                                ? `var(--learning-block-accent)`
                                : c
                                  ? `var(--learning-block-color-primary)`
                                  : `var(--text-secondary)`,
                            },
                            children: [
                              l
                                ? n.formatMessage(
                                    {
                                      id: `learningBlock.dijkstraShortestPath.sourceDistance`,
                                      defaultMessage: `S · {distance}`,
                                    },
                                    { distance: k(n, t.distances[e]) },
                                  )
                                : k(n, t.distances[e]),
                              c ? ` ✓` : ``,
                            ],
                          }),
                        ],
                      }),
                    },
                    e,
                  );
            }),
          ],
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { frame: a } = S(e),
          o = n.formatList(
            h.map((e) =>
              n.formatMessage(
                {
                  id: `learningBlock.dijkstraShortestPath.distanceAria`,
                  defaultMessage: `{node} {distance}`,
                },
                { distance: k(n, a.distances[e]), node: e },
              ),
            ),
            { type: `conjunction` },
          ),
          s = a.settled.length
            ? n.formatList(a.settled, { type: `conjunction` })
            : n.formatMessage({
                id: `learningBlock.dijkstraShortestPath.noSettledAria`,
                defaultMessage: `none yet`,
              }),
          c = n.formatMessage(
            {
              id: `learningBlock.dijkstraShortestPath.visualizationAria`,
              defaultMessage: `{title}. {summary} Distances from A: {distances}. Settled vertices: {settled}.`,
            },
            { distances: o, settled: s, summary: M(n, a), title: j(n, a) },
          );
        return i
          ? (0, T.jsx)(`div`, {
              "aria-label": c,
              className: `text-token-text-primary h-full w-full`,
              role: `img`,
              children: (0, T.jsx)(F, {
                className: `h-full w-full`,
                frame: a,
                intl: n,
                isThumbnail: !0,
                layout: O,
              }),
            })
          : (0, T.jsxs)(`div`, {
              "aria-label": c,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
              role: `img`,
              style: { height: 264 },
              children: [
                (0, T.jsx)(F, {
                  className: `hidden h-full w-full sm:block`,
                  frame: a,
                  intl: n,
                  isThumbnail: !1,
                  layout: E,
                }),
                (0, T.jsx)(F, {
                  className: `h-full w-full sm:hidden`,
                  frame: a,
                  intl: n,
                  isThumbnail: !1,
                  layout: D,
                }),
              ],
            });
      }));
  }))();
}
L();
export {
  P as DijkstraShortestPathCaption,
  N as DijkstraShortestPathControls,
  I as DijkstraShortestPathVisualization,
};
//# sourceMappingURL=visualization-835d7f523222.js.map
