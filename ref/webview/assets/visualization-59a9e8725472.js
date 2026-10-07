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
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import {
  c as ee,
  m as te,
  u as v,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, r as S, t as C } from "./button-a9047f567576.js";
import {
  n as ne,
  t as w,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as T, t as re } from "./svg-arrow-110061980a04.js";
var E, D, O, k, A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((E = [
      [`A`, `B`],
      [`A`, `C`],
      [`A`, `E`],
      [`C`, `D`],
    ]),
      (D = {
        core: `root`,
        E: `root`,
        ab: `core`,
        cd: `core`,
        A: `ab`,
        B: `ab`,
        C: `cd`,
        D: `cd`,
      }),
      (O = [`A`, `B`, `C`, `D`, `E`]),
      (k = Object.entries(D).map(([e, t]) => [t, e])),
      (A = (e) => {
        let t = [],
          n = e;
        for (; n !== `root`; ) ((n = D[n]), t.push(n));
        return t;
      }),
      (j = (e, t) => {
        let n = [],
          r = e;
        for (; r !== t; ) {
          if (r === `root`)
            throw Error(
              `Every displayed lineage must reach its common ancestor`,
            );
          let e = D[r];
          (n.unshift([e, r]), (r = e));
        }
        return n;
      }),
      (M = (e) => O.filter((t) => A(t).includes(e))),
      (N = (e, t) => {
        if (O.includes(e)) return [e];
        let n = k.filter(([t]) => t === e).map(([, e]) => e);
        return (e === `core` && t ? n.reverse() : n).flatMap((e) => N(e, t));
      }),
      (P = (e) => ({
        selectedPair: Number.isFinite(e.selectedPair)
          ? Math.max(0, Math.min(E.length - 1, Math.round(e.selectedPair)))
          : 0,
        rotated: e.rotated === !0,
      })),
      (F = (e) => {
        let t = P(e),
          n = E[t.selectedPair] ?? E[0],
          r = A(n[0]).find((e) => A(n[1]).includes(e));
        if (!r)
          throw Error(`Every displayed taxon must share the ancestral root`);
        return {
          ...t,
          pair: n,
          mrca: r,
          clade: M(r),
          tipOrder: N(`root`, t.rotated),
          lineageRoutes: n.map((e) => j(e, r)),
          isSisterPair: r === `ab` || r === `cd`,
        };
      }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    ((L = `_visualization_9t583_1`),
      (R = `_orientation_9t583_8`),
      (z = `_direction_9t583_14`),
      (B = `_directionArrow_9t583_23`),
      (V = `_tree_9t583_30`),
      (H = `_tipLabel_9t583_38`),
      (U = `_tipFirst_9t583_48`),
      (W = `_tipSecond_9t583_54`),
      (G = `_note_9t583_60`),
      (K = `_thumbnail_9t583_66`),
      (q = {
        visualization: L,
        orientation: R,
        direction: z,
        directionArrow: B,
        tree: V,
        tipLabel: H,
        tipFirst: U,
        tipSecond: W,
        note: G,
        thumbnail: K,
      }));
  }))();
}
var Y, X, Z, Q, $, ie, ae;
function oe() {
  return (oe = e(() => {
    (l(),
      o(),
      i(),
      w(),
      u(),
      S(),
      m(),
      g(),
      v(),
      y(),
      T(),
      I(),
      J(),
      (Y = s()),
      (X = h([
        { value: 0, label: `A–B` },
        { value: 1, label: `A–C` },
        { value: 2, label: `A–E` },
        { value: 3, label: `C–D` },
      ])),
      (Z = (e, n) => {
        let r = {
          ab: t({
            id: `learningBlock.phylogeneticTree.ancestor.ab`,
            defaultMessage: `A–B ancestor`,
          }),
          cd: t({
            id: `learningBlock.phylogeneticTree.ancestor.cd`,
            defaultMessage: `C–D ancestor`,
          }),
          core: t({
            id: `learningBlock.phylogeneticTree.ancestor.core`,
            defaultMessage: `A–D ancestor`,
          }),
          root: t({
            id: `learningBlock.phylogeneticTree.ancestor.root`,
            defaultMessage: `root ancestor`,
          }),
        };
        return n.formatMessage(r[e]);
      }),
      (Q = (e, t, n) => [n[e], { x: n[e].x, y: n[t].y }, n[t]]),
      ($ = ({ presentationMode: e = `standard`, values: t }) => {
        let i = a(),
          o = F(t),
          s = e === `thumbnail`,
          { isWideLayout: c, visualizationRef: l } = ne({
            disabled: e === `thumbnail`,
            minWidth: 640,
          }),
          u = c ? `text-xs` : `text-lg`,
          d = s ? 18 : 40,
          f = s ? 36 : 44,
          p = Object.fromEntries(o.tipOrder.map((e, t) => [e, d + t * f])),
          m = (p.A + p.B) / 2,
          h = (p.C + p.D) / 2,
          g = (m + h) / 2,
          _ = (g + p.E) / 2,
          v = s ? 20 : 58,
          y = s ? 61 : 161,
          x = s ? 103 : 260,
          S = s ? 160 : 380,
          C = {
            root: { x: v, y: _ },
            core: { x: y, y: g },
            ab: { x, y: m },
            cd: { x, y: h },
            A: { x: S, y: p.A },
            B: { x: S, y: p.B },
            C: { x: S, y: p.C },
            D: { x: S, y: p.D },
            E: { x: S, y: p.E },
          },
          w = C[o.mrca],
          T = o.clade.map((e) => p[e]),
          E = Math.min(...T) - (s ? 8 : 13),
          D = Math.max(...T) + (s ? 8 : 13),
          O = i.formatMessage({
            id: `learningBlock.phylogeneticTree.mrca`,
            defaultMessage: `MRCA`,
          }),
          A = Math.max(68, te(O)),
          j = i.formatMessage(
            {
              id: `learningBlock.phylogeneticTree.aria`,
              defaultMessage: `Rooted cladogram with taxa {order}. The lineages of {first} and {second} meet at the {ancestor}; its clade contains {clade}. {rotation}`,
            },
            {
              order: o.tipOrder.join(`, `),
              first: o.pair[0],
              second: o.pair[1],
              ancestor: Z(o.mrca, i),
              clade: o.clade.join(`, `),
              rotation: o.rotated
                ? i.formatMessage({
                    id: `learningBlock.phylogeneticTree.aria.rotated`,
                    defaultMessage: `The central branch is rotated; the relationships are unchanged.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.phylogeneticTree.aria.original`,
                    defaultMessage: `The tree is in its original tip order.`,
                  }),
            },
          );
        return (0, Y.jsxs)(`section`, {
          ref: l,
          "data-learning-block-wide-width": `680px`,
          className: n(
            q.visualization,
            s && q.thumbnail,
            `text-token-text-primary`,
          ),
          "aria-label": j,
          role: `img`,
          children: [
            s
              ? null
              : (0, Y.jsx)(`div`, {
                  className: q.orientation,
                  children: (0, Y.jsxs)(`div`, {
                    className: q.direction,
                    children: [
                      (0, Y.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, Y.jsx)(r, {
                          id: `learningBlock.phylogeneticTree.ancestorDirection`,
                          defaultMessage: `Ancestor`,
                        }),
                      }),
                      (0, Y.jsx)(`svg`, {
                        className: q.directionArrow,
                        viewBox: `0 0 160 14`,
                        preserveAspectRatio: `none`,
                        "aria-hidden": `true`,
                        children: (0, Y.jsx)(re, {
                          anchor: { x: 2, y: 7 },
                          toward: { x: 158, y: 7 },
                          size: 1,
                          minLength: 152,
                          maxLength: 152,
                          strokeWidth: 1.8,
                          color: `var(--text-tertiary)`,
                        }),
                      }),
                      (0, Y.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, Y.jsx)(r, {
                          id: `learningBlock.phylogeneticTree.presentDirection`,
                          defaultMessage: `Present-day taxa`,
                        }),
                      }),
                    ],
                  }),
                }),
            (0, Y.jsxs)(`svg`, {
              className: q.tree,
              viewBox: s ? `0 0 174 180` : `0 0 450 260`,
              "aria-hidden": `true`,
              children: [
                (0, Y.jsx)(b, {
                  points: [{ x: s ? 3 : 14, y: _ }, C.root],
                  color: `var(--text-secondary)`,
                  strokeWidth: s ? 2.8 : 3,
                  vectorEffect: `non-scaling-stroke`,
                }),
                k.map(([e, t]) =>
                  (0, Y.jsx)(
                    b,
                    {
                      points: Q(e, t, C),
                      color: `var(--text-secondary)`,
                      opacity: s ? 0.95 : 0.82,
                      strokeWidth: s ? 2.8 : 3,
                      vectorEffect: `non-scaling-stroke`,
                    },
                    `${e}-${t}`,
                  ),
                ),
                o.lineageRoutes.map((e, t) =>
                  e.map(([e, n]) =>
                    (0, Y.jsx)(
                      b,
                      {
                        points: Q(e, n, C),
                        color:
                          t === 0
                            ? `var(--learning-block-color-primary)`
                            : `var(--learning-block-color-companion)`,
                        strokeWidth: s ? 3.6 : 4.5,
                        vectorEffect: `non-scaling-stroke`,
                      },
                      `${o.pair[t]}-${e}-${n}`,
                    ),
                  ),
                ),
                [`root`, `core`, `ab`, `cd`].map((e) =>
                  (0, Y.jsx)(
                    `circle`,
                    {
                      cx: C[e].x,
                      cy: C[e].y,
                      r: e === o.mrca ? (s ? 8 : 7) : s ? 5 : 4.5,
                      fill:
                        e === o.mrca
                          ? `var(--learning-block-accent)`
                          : `var(--text-secondary)`,
                    },
                    e,
                  ),
                ),
                (0, Y.jsx)(b, {
                  points: [
                    { x: s ? 166 : 416, y: E },
                    { x: s ? 171 : 424, y: E },
                    { x: s ? 171 : 424, y: D },
                    { x: s ? 166 : 416, y: D },
                  ],
                  color: `var(--learning-block-accent)`,
                  strokeWidth: s ? 2.5 : 2,
                  vectorEffect: `non-scaling-stroke`,
                }),
                s
                  ? null
                  : o.tipOrder.map((e) => {
                      let t = o.pair[0] === e,
                        r = o.pair[1] === e;
                      return (0, Y.jsx)(
                        `foreignObject`,
                        {
                          x: 384,
                          y: p[e] - 16,
                          width: 32,
                          height: 32,
                          children: (0, Y.jsx)(`div`, {
                            className: n(
                              q.tipLabel,
                              t && q.tipFirst,
                              r && q.tipSecond,
                              u,
                              (t || r) && `font-semibold`,
                            ),
                            children: e,
                          }),
                        },
                        e,
                      );
                    }),
                s
                  ? null
                  : (0, Y.jsxs)(Y.Fragment, {
                      children: [
                        (0, Y.jsx)(ee, {
                          x: Math.max(4, w.x - A / 2),
                          y: w.y - 40,
                          width: A,
                          height: 30,
                          pointerSide: `bottom`,
                          fill: `var(--learning-block-accent-surface)`,
                          stroke: `var(--learning-block-accent)`,
                          strokeWidth: 1,
                          children: (0, Y.jsx)(`foreignObject`, {
                            x: 0,
                            y: 0,
                            width: A,
                            height: 30,
                            children: (0, Y.jsx)(`div`, {
                              className: n(
                                `text-token-text-primary flex h-full items-center justify-center font-semibold`,
                                u,
                              ),
                              children: O,
                            }),
                          }),
                        }),
                        (0, Y.jsx)(`foreignObject`, {
                          x: 4,
                          y: _ + 10,
                          width: 82,
                          height: 28,
                          children: (0, Y.jsx)(`div`, {
                            className: n(`text-token-text-secondary`, u),
                            children: (0, Y.jsx)(r, {
                              id: `learningBlock.phylogeneticTree.root`,
                              defaultMessage: `Root`,
                            }),
                          }),
                        }),
                        (0, Y.jsx)(`foreignObject`, {
                          x: 376,
                          y: Math.max(0, E - 28),
                          width: 68,
                          height: 28,
                          children: (0, Y.jsx)(`div`, {
                            className: n(
                              `text-token-text-secondary text-right font-semibold`,
                              u,
                            ),
                            children: (0, Y.jsx)(r, {
                              id: `learningBlock.phylogeneticTree.clade`,
                              defaultMessage: `Clade`,
                            }),
                          }),
                        }),
                      ],
                    }),
              ],
            }),
            s
              ? null
              : (0, Y.jsx)(`p`, {
                  className: n(q.note, `text-xs`),
                  children: (0, Y.jsx)(r, {
                    id: `learningBlock.phylogeneticTree.schematic`,
                    defaultMessage: `Branch lengths are schematic`,
                  }),
                }),
          ],
        });
      }),
      (ie = ({ setValues: e, values: t }) => {
        let n = a(),
          i = F(t),
          o = X.map((e, t) => ({
            ...e,
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.phylogeneticTree.pair`,
                defaultMessage: `{first} and {second}`,
              },
              { first: E[t][0], second: E[t][1] },
            ),
          }));
        return (0, Y.jsxs)(f, {
          screenReaderContent: (0, Y.jsx)(r, {
            id: `learningBlock.phylogeneticTree.controlsDescription`,
            defaultMessage: `Select a pair of taxa to trace their lineages, then rotate the central branch to compare an equivalent tip order.`,
          }),
          children: [
            (0, Y.jsx)(_, {
              inputs: [
                {
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.phylogeneticTree.selectPair`,
                    defaultMessage: `Select taxa to compare`,
                  }),
                  min: 0,
                  max: E.length - 1,
                  step: 1,
                  value: i.selectedPair,
                  options: o,
                  onChange: (t) =>
                    e(
                      (e) => ({
                        ...e,
                        selectedPair: Math.max(
                          0,
                          Math.min(E.length - 1, Math.round(t)),
                        ),
                      }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, Y.jsx)(x, {
              children: (0, Y.jsx)(C, {
                "aria-label": n.formatMessage({
                  id: `learningBlock.phylogeneticTree.rotateAria`,
                  defaultMessage: `Rotate the central branch`,
                }),
                onClick: () =>
                  e(
                    (e) => ({ ...e, rotated: e.rotated !== !0 }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
                children: (0, Y.jsx)(r, {
                  id: `learningBlock.phylogeneticTree.rotate`,
                  defaultMessage: `Rotate branch`,
                }),
              }),
            }),
          ],
        });
      }),
      (ae = ({ values: e }) => {
        let n = a(),
          r = F(e),
          i = n.formatMessage(
            r.rotated
              ? t({
                  id: `learningBlock.phylogeneticTree.caption.rotated`,
                  defaultMessage: `{first} and {second} keep the same common ancestor; new tip order, same relatedness`,
                })
              : r.isSisterPair
                ? t({
                    id: `learningBlock.phylogeneticTree.caption.sister`,
                    defaultMessage: `{first} and {second} are sister taxa; they share the most recent common ancestor (MRCA)`,
                  })
                : t({
                    id: `learningBlock.phylogeneticTree.caption.distant`,
                    defaultMessage: `{first} and {second} share the older {ancestor}; clade: {clade}`,
                  }),
            {
              first: r.pair[0],
              second: r.pair[1],
              ancestor: Z(r.mrca, n),
              clade: r.clade.join(`, `),
            },
          );
        return (0, Y.jsx)(p, {
          reserveLines: 2,
          children: (0, Y.jsx)(d, { content: i }),
        });
      }));
  }))();
}
oe();
export { ae as Caption, ie as Controls, $ as Visualization };
//# sourceMappingURL=visualization-59a9e8725472.js.map
