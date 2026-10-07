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
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { i as y, n as b, r as x, t as S } from "./model-f07b2dfecde5.js";
var C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      h(),
      y(),
      (C = i()),
      (w = (e, t) => {
        switch (t) {
          case `body-centered cubic`:
            return e.formatMessage({
              id: `learningBlock.crystalUnitCells.bodyCenteredCubic`,
              defaultMessage: `Body-centered cubic`,
            });
          case `face-centered cubic`:
            return e.formatMessage({
              id: `learningBlock.crystalUnitCells.faceCenteredCubic`,
              defaultMessage: `Face-centered cubic`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.crystalUnitCells.simpleCubic`,
              defaultMessage: `Simple cubic`,
            });
        }
      }),
      (T = (e, t) => {
        switch (t) {
          case `space-filling cutaway`:
            return e.formatMessage({
              id: `learningBlock.crystalUnitCells.cutaway`,
              defaultMessage: `Cutaway`,
            });
          case `repeated cells`:
            return e.formatMessage({
              id: `learningBlock.crystalUnitCells.repeatedCells`,
              defaultMessage: `Repeated cells`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.crystalUnitCells.latticePoints`,
              defaultMessage: `Lattice points`,
            });
        }
      }),
      (E = (e, t, n, r) =>
        r
          ? { x: 102 + e * 100 + n * 42, y: 265 - t * 82 - n * 26 }
          : { x: 138 + e * 202 + n * 78, y: 264 - t * 174 - n * 48 }),
      (D = (e, t, n, r) => {
        let i = (i, a, o) => E(e + i, t + a, n + o, r);
        return [
          [i(0, 0, 0), i(1, 0, 0)],
          [i(0, 1, 0), i(1, 1, 0)],
          [i(0, 0, 1), i(1, 0, 1)],
          [i(0, 1, 1), i(1, 1, 1)],
          [i(0, 0, 0), i(0, 1, 0)],
          [i(1, 0, 0), i(1, 1, 0)],
          [i(0, 0, 1), i(0, 1, 1)],
          [i(1, 0, 1), i(1, 1, 1)],
          [i(0, 0, 0), i(0, 0, 1)],
          [i(1, 0, 0), i(1, 0, 1)],
          [i(0, 1, 0), i(0, 1, 1)],
          [i(1, 1, 0), i(1, 1, 1)],
        ];
      }),
      (O = (e, t) => {
        let n = new Map(),
          r = (e) => n.set(`${e.kind}:${e.x}:${e.y}:${e.z}`, e);
        for (let e = 0; e <= t; e += 1)
          for (let n = 0; n <= t; n += 1)
            for (let i = 0; i <= t; i += 1)
              r({ x: e, y: n, z: i, kind: `corner` });
        for (let n = 0; n < t; n += 1)
          for (let i = 0; i < t; i += 1)
            for (let a = 0; a < t; a += 1)
              (e === `body-centered cubic` &&
                r({ x: n + 0.5, y: i + 0.5, z: a + 0.5, kind: `body` }),
                e === `face-centered cubic` &&
                  (r({ x: n, y: i + 0.5, z: a + 0.5, kind: `face` }),
                  r({ x: n + 1, y: i + 0.5, z: a + 0.5, kind: `face` }),
                  r({ x: n + 0.5, y: i, z: a + 0.5, kind: `face` }),
                  r({ x: n + 0.5, y: i + 1, z: a + 0.5, kind: `face` }),
                  r({ x: n + 0.5, y: i + 0.5, z: a, kind: `face` }),
                  r({ x: n + 0.5, y: i + 0.5, z: a + 1, kind: `face` })));
        return [...n.values()].sort(
          (e, t) => t.z + t.y * 0.04 - (e.z + e.y * 0.04),
        );
      }),
      (k = ({
        cutaway: e,
        cutawayRadius: t,
        layer: n,
        repeated: r,
        site: i,
        thumbnail: a,
      }) => {
        let o = E(i.x, i.y, i.z, r),
          s =
            i.kind === `corner`
              ? `var(--learning-block-color-primary)`
              : i.kind === `face`
                ? `var(--learning-block-color-secondary)`
                : `var(--learning-block-color-companion)`,
          c = e ? t : r ? (a ? 8 : 5.4) : a ? 12 : 7;
        if (e && n === `ghost`)
          return i.kind === `body`
            ? null
            : (0, C.jsx)(`circle`, {
                cx: o.x,
                cy: o.y,
                r: c,
                fill: s,
                fillOpacity: 0.08,
                stroke: s,
                strokeOpacity: 0.3,
                strokeWidth: 1.2,
              });
        if (!e || i.kind === `body`)
          return (0, C.jsx)(`circle`, {
            cx: o.x,
            cy: o.y,
            r: c,
            fill: s,
            fillOpacity: e ? 0.88 : 1,
            stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
            strokeWidth: e ? 2 : 1.4,
          });
        let l = E(0.5, 0.5, 0.5, !1),
          u = Math.atan2(l.y - o.y, l.x - o.x),
          d = i.kind === `corner` ? Math.PI / 4 : Math.PI,
          f = u - d / 2,
          p = u + d / 2,
          m = `M ${o.x} ${o.y} L ${o.x + c * Math.cos(f)} ${o.y + c * Math.sin(f)} A ${c} ${c} 0 0 1 ${o.x + c * Math.cos(p)} ${o.y + c * Math.sin(p)} Z`;
        return (0, C.jsx)(`path`, {
          d: m,
          fill: s,
          fillOpacity: 0.76,
          stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
          strokeLinejoin: `round`,
          strokeWidth: 1.3,
        });
      }),
      (A = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = x(e),
          o = n === `thumbnail`,
          s = a.representation === `repeated cells`,
          c = a.representation === `space-filling cutaway`,
          l = 174 * a.atomRadiusOverEdge,
          u = s ? 2 : 1,
          d = [];
        for (let e = 0; e < u; e += 1)
          for (let t = 0; t < u; t += 1)
            for (let n = 0; n < u; n += 1)
              D(e, t, n, s).forEach((r) =>
                d.push({
                  edge: r,
                  emphasized: !s || (e === 0 && t === 0 && n === 0),
                }),
              );
        let f = O(a.cellType, u),
          p = i.formatMessage(
            {
              id: `learningBlock.crystalUnitCells.visualAria`,
              defaultMessage: `{cell}, shown as {view}. Eight corner sites each contribute one eighth{center, select, face {; six face sites each contribute one half} body {; one body-center site contributes one} other {}}, giving {count, plural, one {# atom} other {# atoms}} per unit cell.`,
            },
            {
              cell: w(i, a.cellType),
              view: T(i, a.representation),
              center: a.faces ? `face` : a.bodies ? `body` : `none`,
              count: a.netAtoms,
            },
          );
        return (0, C.jsxs)(`div`, {
          role: `img`,
          "aria-label": p,
          className: `text-token-text-primary mx-auto flex w-full max-w-[700px] flex-col items-center justify-center ${o ? `p-2` : `gap-2 px-6 pb-6`}`,
          style: { height: o ? 208 : 296 },
          children: [
            (0, C.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `min-h-0 w-full flex-1`,
              viewBox: o
                ? s
                  ? `80 28 336 252`
                  : `112 24 332 256`
                : `0 0 560 292`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                c
                  ? f.map((e) =>
                      (0, C.jsx)(
                        k,
                        {
                          cutaway: c,
                          cutawayRadius: l,
                          layer: `ghost`,
                          repeated: s,
                          site: e,
                          thumbnail: o,
                        },
                        `ghost:${e.kind}:${e.x}:${e.y}:${e.z}`,
                      ),
                    )
                  : null,
                d.map(({ edge: e, emphasized: t }, n) =>
                  (0, C.jsx)(
                    g,
                    {
                      from: e[0],
                      to: e[1],
                      variant: t ? `solidNeutral` : `guideDashed`,
                      dashArray: t ? void 0 : `0`,
                      opacity: t ? void 0 : 0.3,
                      strokeWidth: t ? 1.7 : 1.15,
                    },
                    `${e[0].x}:${e[0].y}:${e[1].x}:${e[1].y}:${n}`,
                  ),
                ),
                f
                  .filter((e) => !c || e.kind !== `body`)
                  .map((e) =>
                    (0, C.jsx)(
                      k,
                      {
                        cutaway: c,
                        cutawayRadius: l,
                        layer: `occupied`,
                        repeated: s,
                        site: e,
                        thumbnail: o,
                      },
                      `${e.kind}:${e.x}:${e.y}:${e.z}`,
                    ),
                  ),
                c
                  ? f
                      .filter((e) => e.kind === `body`)
                      .map((e) =>
                        (0, C.jsx)(
                          k,
                          {
                            cutaway: c,
                            cutawayRadius: l,
                            layer: `occupied`,
                            repeated: s,
                            site: e,
                            thumbnail: o,
                          },
                          `body:${e.x}:${e.y}:${e.z}`,
                        ),
                      )
                  : null,
              ],
            }),
            o
              ? null
              : (0, C.jsxs)(`div`, {
                  className: `text-token-text-secondary flex min-h-7 flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs`,
                  children: [
                    (0, C.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5 whitespace-nowrap`,
                      children: [
                        (0, C.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `inline-block h-2.5 w-2.5 rounded-full`,
                          style: {
                            background: `var(--learning-block-color-primary)`,
                          },
                        }),
                        (0, C.jsx)(t, {
                          id: `learningBlock.crystalUnitCells.cornerLegend`,
                          defaultMessage: `Corner · ⅛`,
                        }),
                      ],
                    }),
                    a.bodies
                      ? (0, C.jsxs)(`span`, {
                          className: `inline-flex items-center gap-1.5 whitespace-nowrap`,
                          children: [
                            (0, C.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `inline-block h-2.5 w-2.5 rounded-full`,
                              style: {
                                background: `var(--learning-block-color-companion)`,
                              },
                            }),
                            (0, C.jsx)(t, {
                              id: `learningBlock.crystalUnitCells.bodyLegend`,
                              defaultMessage: `Body · 1`,
                            }),
                          ],
                        })
                      : null,
                    a.faces
                      ? (0, C.jsxs)(`span`, {
                          className: `inline-flex items-center gap-1.5 whitespace-nowrap`,
                          children: [
                            (0, C.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `inline-block h-2.5 w-2.5 rounded-full`,
                              style: {
                                background: `var(--learning-block-color-secondary)`,
                              },
                            }),
                            (0, C.jsx)(t, {
                              id: `learningBlock.crystalUnitCells.faceLegend`,
                              defaultMessage: `Face · ½`,
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
          ],
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        let i = r(),
          o = x(e),
          s = f(
            S.map((e, t) => ({
              value: t,
              label:
                e === `simple cubic`
                  ? i.formatMessage({
                      id: `learningBlock.crystalUnitCells.simpleOption`,
                      defaultMessage: `Simple`,
                    })
                  : e === `body-centered cubic`
                    ? `BCC`
                    : `FCC`,
              ariaLabel: w(i, e),
            })),
          ),
          c = f(b.map((e, t) => ({ value: t, label: T(i, e) })));
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.crystalUnitCells.controlHelp`,
            defaultMessage: `Choose a cubic cell and a representation. The occupied sites and the net number of atoms update together.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: S.length - 1,
                step: 1,
                value: S.indexOf(o.cellType),
                options: s,
                variable: i.formatMessage({
                  id: `learningBlock.crystalUnitCells.cellControl`,
                  defaultMessage: `Cell`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.crystalUnitCells.cellControlAria`,
                  defaultMessage: `Cubic unit-cell type`,
                }),
                onChange: (t) => {
                  let r = S[Math.round(t)];
                  r &&
                    n(
                      { ...e, cell_type: r },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
              {
                min: 0,
                max: b.length - 1,
                step: 1,
                value: b.indexOf(o.representation),
                options: c,
                variable: i.formatMessage({
                  id: `learningBlock.crystalUnitCells.viewControl`,
                  defaultMessage: `View`,
                }),
                ariaLabel: i.formatMessage({
                  id: `learningBlock.crystalUnitCells.viewControlAria`,
                  defaultMessage: `Unit-cell representation`,
                }),
                onChange: (t) => {
                  let r = b[Math.round(t)];
                  r &&
                    n(
                      { ...e, representation: r },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = r(),
          n = x(e),
          i = t.formatMessage(
            {
              id: `learningBlock.crystalUnitCells.atomsPerCell`,
              defaultMessage: `{count, plural, one {atom per cell} other {atoms per cell}}`,
            },
            { count: n.netAtoms },
          ),
          a = `\\text{${v(i)}}`,
          o = n.faces
            ? `8\\left(\\frac18\\right)+6\\left(\\frac12\\right)=4\\,${a}`
            : n.bodies
              ? `8\\left(\\frac18\\right)+1=2\\,${a}`
              : `8\\left(\\frac18\\right)=1\\,${a}`;
        return (0, C.jsx)(u, {
          children: (0, C.jsx)(c, { content: o, format: `katex` }),
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-aba653f3e93b.js.map
