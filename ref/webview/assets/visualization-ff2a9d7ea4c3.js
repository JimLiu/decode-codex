import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
var h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    ((h = [
      { id: `A`, x: 50, y: 50 },
      { id: `B`, x: 155, y: 50 },
      { id: `C`, x: 50, y: 145 },
      { id: `D`, x: 280, y: 50 },
      { id: `E`, x: 205, y: 112 },
      { id: `F`, x: 325, y: 160 },
    ]),
      (g = [
        [`A`, `B`],
        [`A`, `C`],
        [`B`, `D`],
        [`B`, `E`],
        [`C`, `F`],
        [`D`, `E`],
      ]),
      (_ = [
        {
          current: `A`,
          discovered: [`A`],
          explored: [],
          frontier: [`A`],
          tree: [],
          title: `Start at A`,
          detail: `A enters the FIFO queue; no other vertex has been reached.`,
        },
        {
          current: `A`,
          discovered: [`A`, `B`, `C`],
          explored: [`A`],
          frontier: [`B`, `C`],
          tree: [
            [`A`, `B`],
            [`A`, `C`],
          ],
          title: `Discover the first layer`,
          detail: `A discovers B and C, both one edge away, and queues them in alphabetical order.`,
        },
        {
          current: `B`,
          discovered: [`A`, `B`, `C`, `D`, `E`],
          explored: [`A`, `B`],
          frontier: [`C`, `D`, `E`],
          tree: [
            [`A`, `B`],
            [`A`, `C`],
            [`B`, `D`],
            [`B`, `E`],
          ],
          title: `Oldest frontier vertex first`,
          detail: `B leaves the front of the queue and discovers D and E; C is still next.`,
        },
        {
          current: `C`,
          discovered: [`A`, `B`, `C`, `D`, `E`, `F`],
          explored: [`A`, `B`, `C`],
          frontier: [`D`, `E`, `F`],
          tree: [
            [`A`, `B`],
            [`A`, `C`],
            [`B`, `D`],
            [`B`, `E`],
            [`C`, `F`],
          ],
          title: `Finish the distance-one layer`,
          detail: `C discovers F. Every distance-one vertex is processed before the distance-two frontier.`,
        },
        {
          current: `D`,
          discovered: [`A`, `B`, `C`, `D`, `E`, `F`],
          explored: [`A`, `B`, `C`, `D`],
          frontier: [`E`, `F`],
          tree: [
            [`A`, `B`],
            [`A`, `C`],
            [`B`, `D`],
            [`B`, `E`],
            [`C`, `F`],
          ],
          title: `Skip an already discovered vertex`,
          detail: `D sees E across the cycle, but E is already discovered, so it is not queued twice.`,
        },
        {
          current: `E`,
          discovered: [`A`, `B`, `C`, `D`, `E`, `F`],
          explored: [`A`, `B`, `C`, `D`, `E`],
          frontier: [`F`],
          tree: [
            [`A`, `B`],
            [`A`, `C`],
            [`B`, `D`],
            [`B`, `E`],
            [`C`, `F`],
          ],
          title: `Continue through the FIFO frontier`,
          detail: `E has no unreached neighbor; F remains at the front of the queue.`,
        },
        {
          current: `F`,
          discovered: [`A`, `B`, `C`, `D`, `E`, `F`],
          explored: [`A`, `B`, `C`, `D`, `E`, `F`],
          frontier: [],
          tree: [
            [`A`, `B`],
            [`A`, `C`],
            [`B`, `D`],
            [`B`, `E`],
            [`C`, `F`],
          ],
          title: `Process the final vertex`,
          detail: `F completes the distance-two layer and the queue becomes empty.`,
        },
        {
          current: null,
          discovered: [`A`, `B`, `C`, `D`, `E`, `F`],
          explored: [`A`, `B`, `C`, `D`, `E`, `F`],
          frontier: [],
          tree: [
            [`A`, `B`],
            [`A`, `C`],
            [`B`, `D`],
            [`B`, `E`],
            [`C`, `F`],
          ],
          title: `BFS complete`,
          detail: `The discovery order A, B, C, D, E, F is grouped by shortest unweighted distance.`,
        },
      ]),
      (v = [
        {
          current: `A`,
          discovered: [`A`],
          explored: [],
          frontier: [`A`],
          tree: [],
          title: `Start at A`,
          detail: `A begins the active path; B is its first alphabetical neighbor.`,
        },
        {
          current: `B`,
          discovered: [`A`, `B`],
          explored: [],
          frontier: [`A`, `B`],
          tree: [[`A`, `B`]],
          title: `Extend the active path`,
          detail: `DFS follows A to B and defers A's other neighbor, C.`,
        },
        {
          current: `D`,
          discovered: [`A`, `B`, `D`],
          explored: [],
          frontier: [`A`, `B`, `D`],
          tree: [
            [`A`, `B`],
            [`B`, `D`],
          ],
          title: `Go deeper before returning`,
          detail: `B follows its first unreached neighbor, D; E is still deferred.`,
        },
        {
          current: `E`,
          discovered: [`A`, `B`, `D`, `E`],
          explored: [],
          frontier: [`A`, `B`, `D`, `E`],
          tree: [
            [`A`, `B`],
            [`B`, `D`],
            [`D`, `E`],
          ],
          title: `Reach the end of a branch`,
          detail: `D discovers E through the cycle. E has no unreached neighbor, so this branch cannot extend.`,
        },
        {
          current: `A`,
          discovered: [`A`, `B`, `D`, `E`],
          explored: [`E`, `D`, `B`],
          frontier: [`A`],
          tree: [
            [`A`, `B`],
            [`B`, `D`],
            [`D`, `E`],
          ],
          title: `Backtrack to the deferred branch`,
          detail: `E, D, and B finish in turn; DFS returns to A, whose neighbor C is still unreached.`,
        },
        {
          current: `C`,
          discovered: [`A`, `B`, `D`, `E`, `C`],
          explored: [`E`, `D`, `B`],
          frontier: [`A`, `C`],
          tree: [
            [`A`, `B`],
            [`B`, `D`],
            [`D`, `E`],
            [`A`, `C`],
          ],
          title: `Take the deferred branch`,
          detail: `DFS now follows A to C instead of restarting at an arbitrary vertex.`,
        },
        {
          current: `F`,
          discovered: [`A`, `B`, `D`, `E`, `C`, `F`],
          explored: [`E`, `D`, `B`],
          frontier: [`A`, `C`, `F`],
          tree: [
            [`A`, `B`],
            [`B`, `D`],
            [`D`, `E`],
            [`A`, `C`],
            [`C`, `F`],
          ],
          title: `Extend to the final vertex`,
          detail: `C discovers F. The second branch is now fully reached and ready to backtrack.`,
        },
        {
          current: null,
          discovered: [`A`, `B`, `D`, `E`, `C`, `F`],
          explored: [`E`, `D`, `B`, `F`, `C`, `A`],
          frontier: [],
          tree: [
            [`A`, `B`],
            [`B`, `D`],
            [`D`, `E`],
            [`A`, `C`],
            [`C`, `F`],
          ],
          title: `DFS complete`,
          detail: `DFS finishes F, C, then A. Its discovery order A, B, D, E, C, F follows branches, not distance layers.`,
        },
      ]),
      (y = (e) => {
        let t = e.initial_algorithm === `DFS` ? `DFS` : `BFS`,
          n = Number.isFinite(e.step)
            ? Math.max(0, Math.min(7, Math.round(e.step)))
            : 3;
        return (t === `BFS` ? _ : v)[n];
      }),
      (b = (e) => (e.initial_algorithm === `DFS` ? `DFS` : `BFS`)));
  }))();
}
var S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (t(),
      i(),
      c(),
      d(),
      p(),
      x(),
      (S = r()),
      (C = l([
        { value: 0, label: `BFS`, ariaLabel: `Breadth-first search` },
        { value: 1, label: `DFS`, ariaLabel: `Depth-first search` },
      ])),
      (w = (e, t, n) =>
        e.some(([e, r]) => (e === t && r === n) || (e === n && r === t))),
      (T = (e, t) =>
        t === `wide`
          ? { ...e, x: 50 + (e.x - 50) * 1.68 }
          : t === `thumbnail`
            ? {
                ...e,
                x: 20 + ((e.x - 50) * 112) / 275,
                y: 20 + ((e.y - 50) * 64) / 110,
              }
            : e),
      (E = ({ frame: e, layout: t, order: n }) => {
        let r = t === `thumbnail`,
          i = new Map(h.map((e) => [e.id, T(e, t)]));
        return (0, S.jsxs)(`svg`, {
          className:
            t === `wide`
              ? `mx-auto hidden h-[195px] w-full max-w-[560px] sm:block`
              : t === `narrow`
                ? `mx-auto h-[168px] w-full max-w-[375px] sm:hidden`
                : `h-[76px] w-full`,
          viewBox:
            t === `wide`
              ? `0 0 560 195`
              : t === `narrow`
                ? `0 0 375 195`
                : `0 0 152 108`,
          preserveAspectRatio: `xMidYMid meet`,
          "aria-hidden": `true`,
          children: [
            g.map(([t, n]) => {
              let a = i.get(t),
                o = i.get(n),
                s = w(e.tree, t, n);
              return (0, S.jsx)(
                m,
                {
                  from: a,
                  to: o,
                  variant: s ? `solidAccent` : `guideDashed`,
                  strokeWidth: s ? (r ? 2.5 : 3) : 1.5,
                  opacity: s ? 1 : 0.38,
                },
                `${t}-${n}`,
              );
            }),
            h.map((t) => {
              let { id: a, x: o, y: s } = i.get(t.id),
                c = n.has(a),
                l = e.explored.includes(a),
                u = e.current === a,
                d = e.frontier.includes(a);
              return (0, S.jsxs)(
                `g`,
                {
                  children: [
                    (0, S.jsx)(`circle`, {
                      cx: o,
                      cy: s,
                      r: r ? (u ? 19 : 17) : u ? 25 : 22,
                      fill: u
                        ? `var(--learning-block-accent)`
                        : l
                          ? `var(--learning-block-color-secondary)`
                          : d
                            ? `var(--learning-block-accent-surface)`
                            : `var(--bg-primary)`,
                      stroke:
                        u || d
                          ? `var(--learning-block-accent)`
                          : c
                            ? `var(--learning-block-color-secondary)`
                            : `var(--border-heavy)`,
                      strokeWidth: u ? 3 : 2,
                      strokeDasharray: c ? void 0 : `3 3`,
                    }),
                    (0, S.jsx)(`foreignObject`, {
                      x: o - (r ? 16 : 20),
                      y: s - (r ? 12 : 16),
                      width: r ? 32 : 40,
                      height: r ? 24 : 34,
                      children: (0, S.jsxs)(`div`, {
                        className: `flex h-full flex-col items-center justify-center leading-none`,
                        style: {
                          color: u
                            ? `var(--bg-primary)`
                            : `var(--text-primary)`,
                        },
                        children: [
                          (0, S.jsx)(`span`, {
                            className: r
                              ? `text-lg font-semibold`
                              : `text-xs font-semibold`,
                            children: a,
                          }),
                          c && !r
                            ? (0, S.jsxs)(`span`, {
                                className: `mt-0.5 text-xs`,
                                children: [`#`, n.get(a)],
                              })
                            : null,
                        ],
                      }),
                    }),
                  ],
                },
                a,
              );
            }),
          ],
        });
      }),
      (D = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = y(e),
          a = b(e),
          o = t === `thumbnail`,
          s = new Map(i.discovered.map((e, t) => [e, t + 1])),
          c = r.formatMessage(
            {
              id: `learning-block.bfs-dfs-traversal.visual-aria`,
              defaultMessage: `{algorithm} graph traversal. {title}. Discovery order: {order}. {frontierLabel}: {frontier}.`,
            },
            {
              algorithm: a,
              title: i.title,
              order: i.discovered.join(`, `),
              frontierLabel: a === `BFS` ? `FIFO queue` : `active path`,
              frontier: i.frontier.length ? i.frontier.join(`, `) : `empty`,
            },
          );
        return (0, S.jsxs)(`div`, {
          "data-learning-block-wide-width": `42rem`,
          className: o
            ? `text-token-text-primary mx-auto w-full`
            : `text-token-text-primary mx-auto flex w-full max-w-[680px] flex-col px-6 pb-6`,
          role: `img`,
          "aria-label": c,
          children: [
            o
              ? null
              : (0, S.jsx)(`div`, {
                  className: `mx-auto mb-1 flex w-full max-w-[560px] items-center justify-center text-xs`,
                  children: (0, S.jsx)(`span`, {
                    className: `text-token-text-secondary font-semibold`,
                    children: `A · start \xA0·\xA0 neighbors A–Z`,
                  }),
                }),
            (0, S.jsx)(E, {
              frame: i,
              layout: o ? `thumbnail` : `narrow`,
              order: s,
            }),
            o ? null : (0, S.jsx)(E, { frame: i, layout: `wide`, order: s }),
            o
              ? null
              : (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsxs)(`div`, {
                      className: `mt-1 flex min-h-7 flex-wrap items-center justify-center gap-1.5 text-xs`,
                      children: [
                        (0, S.jsx)(`span`, {
                          className: `text-token-text-secondary font-semibold`,
                          children: a === `BFS` ? `FIFO queue` : `Active path`,
                        }),
                        i.frontier.length
                          ? i.frontier.map((e, t) =>
                              (0, S.jsx)(
                                `span`,
                                {
                                  className: `inline-flex min-w-6 items-center justify-center rounded-full border px-1.5 py-0.5 font-semibold`,
                                  style: {
                                    borderColor: `var(--learning-block-accent)`,
                                    color: `var(--text-primary)`,
                                  },
                                  children: e,
                                },
                                `${e}-${t}`,
                              ),
                            )
                          : (0, S.jsx)(`span`, {
                              className: `text-token-text-tertiary`,
                              children: `empty`,
                            }),
                        i.frontier.length
                          ? (0, S.jsx)(`span`, {
                              className: `text-token-text-tertiary`,
                              children:
                                a === `BFS` ? `front → back` : `root → current`,
                            })
                          : null,
                      ],
                    }),
                    (0, S.jsxs)(`div`, {
                      className: `text-token-text-secondary mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs`,
                      children: [
                        (0, S.jsxs)(`span`, {
                          children: [
                            (0, S.jsx)(`span`, {
                              style: { color: `var(--learning-block-accent)` },
                              children: `●`,
                            }),
                            ` `,
                            `current`,
                          ],
                        }),
                        (0, S.jsxs)(`span`, {
                          children: [
                            (0, S.jsx)(`span`, {
                              style: { color: `var(--learning-block-accent)` },
                              children: `◌`,
                            }),
                            ` `,
                            `frontier`,
                          ],
                        }),
                        (0, S.jsxs)(`span`, {
                          children: [
                            (0, S.jsx)(`span`, {
                              style: {
                                color: `var(--learning-block-color-secondary)`,
                              },
                              children: `●`,
                            }),
                            ` `,
                            `explored`,
                          ],
                        }),
                        (0, S.jsx)(`span`, {
                          children: `┄ unreached / non-tree edge`,
                        }),
                      ],
                    }),
                  ],
                }),
          ],
        });
      }),
      (O = ({ values: e, setValues: t }) => {
        let r = n(),
          i = b(e),
          a = y(e);
        return (0, S.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learning-block.bfs-dfs-traversal.instructions`,
            defaultMessage: `Choose breadth-first or depth-first search, then move through the traversal stages.`,
          }),
          children: (0, S.jsx)(f, {
            inputs: [
              u(`initial_algorithm`, { min: 0, max: 1, step: 1 }, e, t, {
                options: C,
                value: i === `BFS` ? 0 : 1,
                mapValue: (e) => (e === 1 ? `DFS` : `BFS`),
                ariaLabel: r.formatMessage({
                  id: `learning-block.bfs-dfs-traversal.algorithm`,
                  defaultMessage: `Traversal algorithm`,
                }),
                variable: r.formatMessage({
                  id: `learning-block.bfs-dfs-traversal.algorithm-short`,
                  defaultMessage: `Algorithm`,
                }),
                variableFormat: `text`,
              }),
              u(`step`, { min: 0, max: 7, step: 1 }, e, t, {
                sliderStyle: `stepped`,
                showValueInput: !1,
                variable: ``,
                ariaLabel: r.formatMessage({
                  id: `learning-block.bfs-dfs-traversal.step`,
                  defaultMessage: `Traversal stage`,
                }),
                ariaValueText: a.title,
              }),
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        let t = y(e);
        return (0, S.jsxs)(s, {
          children: [
            (0, S.jsx)(a, { variant: `title`, children: t.title }),
            (0, S.jsx)(a, { children: t.detail }),
          ],
        });
      }));
  }))();
}
A();
export { k as Caption, O as Controls, D as Visualization };
//# sourceMappingURL=visualization-ff2a9d7ea4c3.js.map
