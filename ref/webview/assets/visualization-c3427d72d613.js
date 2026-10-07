import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
var v, y, b, x;
function S() {
  return (S = e(() => {
    ((v = {
      s: [{ label: `1s`, harmonic: `s`, normalization: 1 }],
      p: [
        { label: `2p_x`, harmonic: `p_x`, normalization: 1 },
        { label: `2p_y`, harmonic: `p_y`, normalization: 1 },
        { label: `2p_z`, harmonic: `p_z`, normalization: 1 },
      ],
      d: [
        { label: `3d_{xy}`, harmonic: `d_xy`, normalization: 2 },
        { label: `3d_{xz}`, harmonic: `d_xz`, normalization: 2 },
        { label: `3d_{z^2}`, harmonic: `d_z2`, normalization: 0.5 },
        { label: `3d_{yz}`, harmonic: `d_yz`, normalization: 2 },
        { label: `3d_{x^2-y^2}`, harmonic: `d_x2-y2`, normalization: 1 },
      ],
      f: [
        {
          label: `4f_{x(x^2-3y^2)}`,
          harmonic: `f_x(x2-3y2)`,
          normalization: 1,
        },
        {
          label: `4f_{z(x^2-y^2)}`,
          harmonic: `f_z(x2-y2)`,
          normalization: 2.6,
        },
        { label: `4f_{xz^2}`, harmonic: `f_xz2`, normalization: 0.73 },
        { label: `4f_{z^3}`, harmonic: `f_z3`, normalization: 0.5 },
        { label: `4f_{yz^2}`, harmonic: `f_yz2`, normalization: 0.73 },
        { label: `4f_{xyz}`, harmonic: `f_xyz`, normalization: 5.2 },
        {
          label: `4f_{y(3x^2-y^2)}`,
          harmonic: `f_y(3x2-y2)`,
          normalization: 1,
        },
      ],
    }),
      (y = (e, { x: t, y: n, z: r }) => {
        let i = t * t + n * n + r * r;
        switch (e) {
          case `s`:
            return 1;
          case `p_x`:
            return t;
          case `p_y`:
            return n;
          case `p_z`:
            return r;
          case `d_xy`:
            return t * n;
          case `d_xz`:
            return t * r;
          case `d_z2`:
            return 3 * r * r - i;
          case `d_yz`:
            return n * r;
          case `d_x2-y2`:
            return t * t - n * n;
          case `f_x(x2-3y2)`:
            return t * (t * t - 3 * n * n);
          case `f_z(x2-y2)`:
            return r * (t * t - n * n);
          case `f_xz2`:
            return t * (5 * r * r - i);
          case `f_z3`:
            return r * (5 * r * r - 3 * i);
          case `f_yz2`:
            return n * (5 * r * r - i);
          case `f_xyz`:
            return t * n * r;
          case `f_y(3x2-y2)`:
            return n * (3 * t * t - n * n);
        }
      }),
      (b = (e) => (e === `s` || e === `p` || e === `d` || e === `f` ? e : `p`)),
      (x = (e) => {
        let t = b(e.initial_subshell);
        return {
          subshell: t,
          angularNodes: { s: 0, p: 1, d: 2, f: 3 }[t],
          members: v[t],
        };
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    ((C = r()),
      t(),
      a(),
      d(),
      m(),
      l(),
      g(),
      S(),
      (w = i()),
      (T = [`s`, `p`, `d`, `f`]),
      (E = f([
        { value: 0, label: `s` },
        { value: 1, label: `p` },
        { value: 2, label: `d` },
        { value: 3, label: `f` },
      ])),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = new Map()),
      (j = (e, t, n) => {
        let r = {
            x: Math.cos(t) * Math.cos(n),
            y: Math.cos(t) * Math.sin(n),
            z: Math.sin(t),
          },
          i = y(e.harmonic, r) * e.normalization,
          a = 38 * Math.min(1, Math.abs(i)) ** 0.52,
          o = r.x * a,
          s = r.y * a,
          c = r.z * a;
        return {
          x: 0.707 * (o + s),
          y: 0.498 * o - 0.498 * s - 0.712 * c,
          depth: 0.503 * o - 0.503 * s + 0.704 * c,
        };
      }),
      (M = (e) => {
        let t = A.get(e.harmonic);
        if (t) return t;
        let n = [];
        for (let t = 0; t < 18; t++) {
          let r = -Math.PI / 2 + (Math.PI * t) / 18,
            i = -Math.PI / 2 + (Math.PI * (t + 1)) / 18,
            a = (r + i) / 2;
          for (let t = 0; t < 30; t++) {
            let o = (2 * Math.PI * t) / 30,
              s = (2 * Math.PI * (t + 1)) / 30,
              c = (o + s) / 2,
              l = [j(e, r, o), j(e, r, s), j(e, i, s), j(e, i, o)],
              u = {
                x: Math.cos(a) * Math.cos(c),
                y: Math.cos(a) * Math.sin(c),
                z: Math.sin(a),
              },
              d = y(e.harmonic, u) >= 0 ? 1 : -1,
              f = l.reduce((e, t) => e + t.depth, 0) / l.length,
              p = 0.78 + 0.2 * ((f + 38) / 76);
            n.push({
              path: `${l.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x.toFixed(1)} ${e.y.toFixed(1)}`).join(` `)} Z`,
              phase: d,
              depth: f,
              opacity: p,
            });
          }
        }
        let r = Array.from({ length: 18 }, () => ({
          positive: [],
          negative: [],
        }));
        for (let e of n) {
          let t = Math.min(
            17,
            Math.max(0, Math.floor(((e.depth + 38) / 76) * 18)),
          );
          (e.phase === 1 ? r[t].positive : r[t].negative).push(e.path);
        }
        let i = [];
        for (let e = 0; e < 18; e++) {
          let t = 0.78 + 0.2 * ((e + 0.5) / 18),
            n = -38 + (76 * (e + 0.5)) / 18;
          (r[e].negative.length > 0 &&
            i.push({
              path: r[e].negative.join(` `),
              phase: -1,
              depth: n,
              opacity: t,
            }),
            r[e].positive.length > 0 &&
              i.push({
                path: r[e].positive.join(` `),
                phase: 1,
                depth: n,
                opacity: t,
              }));
        }
        return (A.set(e.harmonic, i), i);
      }),
      (N = () =>
        (0, w.jsxs)(`span`, {
          "aria-hidden": `true`,
          className: `relative inline-block h-8 w-[76px]`,
          children: [
            (0, w.jsxs)(`svg`, {
              className: `h-full w-full`,
              viewBox: `-44 -24 88 48`,
              children: [
                (0, w.jsx)(_, {
                  path: `M -24 -14 L 24 14`,
                  color: `var(--text-tertiary)`,
                  endTangent: { from: { x: 17, y: 10 }, to: { x: 24, y: 14 } },
                  opacity: 0.9,
                  strokeWidth: 1.1,
                }),
                (0, w.jsx)(_, {
                  path: `M -24 14 L 24 -14`,
                  color: `var(--text-tertiary)`,
                  endTangent: {
                    from: { x: 17, y: -10 },
                    to: { x: 24, y: -14 },
                  },
                  opacity: 0.9,
                  strokeWidth: 1.1,
                }),
                (0, w.jsx)(_, {
                  path: `M 0 18 L 0 -18`,
                  color: `var(--text-tertiary)`,
                  endTangent: { from: { x: 0, y: -11 }, to: { x: 0, y: -18 } },
                  opacity: 0.9,
                  strokeWidth: 1.1,
                }),
              ],
            }),
            (0, w.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { left: 63, top: 17 },
              children: (0, w.jsx)(u, { latex: `x` }),
            }),
            (0, w.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { left: 63, top: -1 },
              children: (0, w.jsx)(u, { latex: `y` }),
            }),
            (0, w.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { left: 35, top: -5 },
              children: (0, w.jsx)(u, { latex: `z` }),
            }),
          ],
        })),
      (P = ({ member: e, subshell: t, thumbnail: n }) => {
        let r = `orbital-phase-${(0, C.useId)().replaceAll(`:`, ``)}`,
          i = M(e);
        return (0, w.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center gap-0.5`,
          children: [
            (0, w.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: n
                ? `h-full w-full`
                : t === `s`
                  ? `h-[152px] w-full sm:h-[156px]`
                  : t === `p`
                    ? `h-[144px] w-full sm:h-[150px]`
                    : t === `d`
                      ? `h-[78px] w-full sm:h-[86px]`
                      : `h-[54px] w-full sm:h-[72px]`,
              viewBox: `-54 -50 108 100`,
              children: [
                (0, w.jsx)(`defs`, {
                  children: (0, w.jsxs)(`pattern`, {
                    height: `5`,
                    id: r,
                    patternUnits: `userSpaceOnUse`,
                    width: `5`,
                    children: [
                      (0, w.jsx)(`rect`, { fill: O, height: `5`, width: `5` }),
                      (0, w.jsx)(`path`, {
                        d: `M -1 5 L 5 -1 M 2 7 L 7 2`,
                        fill: `none`,
                        opacity: `0.75`,
                        stroke: k,
                        strokeWidth: `1.1`,
                      }),
                    ],
                  }),
                }),
                i.map((e, t) =>
                  (0, w.jsx)(
                    `path`,
                    {
                      d: e.path,
                      fill: e.phase === 1 ? D : `url(#${r})`,
                      opacity: e.opacity,
                    },
                    `${e.phase}-${t}`,
                  ),
                ),
                (0, w.jsx)(_, {
                  path: `M -39 -27 L 39 27`,
                  color: `var(--text-tertiary)`,
                  endTangent: { from: { x: 32, y: 22 }, to: { x: 39, y: 27 } },
                  opacity: 0.58,
                  strokeWidth: 1.05,
                }),
                (0, w.jsx)(_, {
                  path: `M -39 27 L 39 -27`,
                  color: `var(--text-tertiary)`,
                  endTangent: {
                    from: { x: 32, y: -22 },
                    to: { x: 39, y: -27 },
                  },
                  opacity: 0.58,
                  strokeWidth: 1.05,
                }),
                (0, w.jsx)(_, {
                  path: `M 0 42 L 0 -42`,
                  color: `var(--text-tertiary)`,
                  endTangent: { from: { x: 0, y: -35 }, to: { x: 0, y: -42 } },
                  opacity: 0.58,
                  strokeWidth: 1.05,
                }),
                (0, w.jsx)(`circle`, {
                  cx: `0`,
                  cy: `0`,
                  fill: `var(--text-primary)`,
                  r: `1.7`,
                }),
              ],
            }),
            n
              ? null
              : (0, w.jsx)(`span`, {
                  className: `text-token-text-primary max-w-full text-xs font-semibold whitespace-nowrap`,
                  children: (0, w.jsx)(u, { latex: e.label }),
                }),
          ],
        });
      }),
      (F = ({ showOpposite: e }) => {
        let t = n(),
          r = `orbital-legend-${(0, C.useId)().replaceAll(`:`, ``)}`;
        return (0, w.jsxs)(`div`, {
          className: `text-token-text-secondary flex shrink-0 flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs`,
          children: [
            (0, w.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5`,
              children: [
                (0, w.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `h-2.5 w-2.5 rounded-full`,
                  style: { background: D },
                }),
                t.formatMessage({
                  id: `learningBlocks.orbitalShapes.phaseA`,
                  defaultMessage: `phase`,
                }),
              ],
            }),
            e
              ? (0, w.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1.5`,
                  children: [
                    (0, w.jsxs)(`svg`, {
                      "aria-hidden": `true`,
                      className: `h-3 w-3`,
                      viewBox: `0 0 12 12`,
                      children: [
                        (0, w.jsx)(`defs`, {
                          children: (0, w.jsxs)(`pattern`, {
                            height: `5`,
                            id: r,
                            patternUnits: `userSpaceOnUse`,
                            width: `5`,
                            children: [
                              (0, w.jsx)(`rect`, {
                                fill: O,
                                height: `5`,
                                width: `5`,
                              }),
                              (0, w.jsx)(`path`, {
                                d: `M -1 5 L 5 -1 M 2 7 L 7 2`,
                                fill: `none`,
                                opacity: `0.8`,
                                stroke: k,
                                strokeWidth: `1.1`,
                              }),
                            ],
                          }),
                        }),
                        (0, w.jsx)(`circle`, {
                          cx: `6`,
                          cy: `6`,
                          fill: `url(#${r})`,
                          r: `5`,
                        }),
                      ],
                    }),
                    t.formatMessage({
                      id: `learningBlocks.orbitalShapes.phaseB`,
                      defaultMessage: `striped: opposite`,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        let r = n(),
          { angularNodes: i, members: a, subshell: o } = x(e),
          s = t === `thumbnail`,
          c = s ? [a[o === `d` ? 2 : o === `f` ? 3 : 0]] : a,
          l = { s: `1s`, p: `2p`, d: `3d`, f: `4f` }[o],
          d = s
            ? r.formatMessage(
                {
                  id: `learningBlocks.orbitalShapes.thumbnail.aria`,
                  defaultMessage: `One representative {shell} orbital with {nodes, plural, one {# angular node} other {# angular nodes}}. The boundary shows high electron probability, not an electron path.`,
                },
                { shell: l, nodes: i },
              )
            : r.formatMessage(
                {
                  id: `learningBlocks.orbitalShapes.visual.aria`,
                  defaultMessage: `{shell}: {count, plural, one {# separate orbital} other {# separate orbitals}}, each with {nodes, plural, one {# angular node} other {# angular nodes}}. Striped lobes show opposite wavefunction phase, not charge; the boundary shows high electron probability, not an electron path.`,
                },
                { shell: l, count: a.length, nodes: i },
              ),
          f =
            o === `s`
              ? `w-full max-w-[250px]`
              : o === `p`
                ? `w-1/3`
                : o === `d`
                  ? `w-1/3 sm:w-1/5`
                  : `w-1/3 sm:w-1/4`;
        return (0, w.jsxs)(`div`, {
          "aria-label": d,
          className: s
            ? `text-token-text-primary flex h-full w-full items-center justify-center p-1`
            : `text-token-text-primary mx-auto flex h-[392px] w-full max-w-[760px] flex-col px-6 pb-6 sm:h-[292px]`,
          role: `img`,
          children: [
            s
              ? null
              : (0, w.jsxs)(`div`, {
                  className: `text-token-text-secondary flex shrink-0 flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs`,
                  children: [
                    (0, w.jsx)(`span`, {
                      className: `font-semibold`,
                      children: r.formatMessage(
                        {
                          id: `learningBlocks.orbitalShapes.memberCount`,
                          defaultMessage: `{count, plural, one {# orbital} other {# orbitals}}`,
                        },
                        { count: a.length },
                      ),
                    }),
                    (0, w.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1`,
                      children: [
                        (0, w.jsx)(u, { latex: `\\ell=${i}` }),
                        (0, w.jsx)(`span`, {
                          "aria-hidden": `true`,
                          children: `·`,
                        }),
                        r.formatMessage(
                          {
                            id: `learningBlocks.orbitalShapes.nodeCount`,
                            defaultMessage: `{count, plural, one {# angular node} other {# angular nodes}}`,
                          },
                          { count: i },
                        ),
                      ],
                    }),
                    (0, w.jsx)(N, {}),
                  ],
                }),
            (0, w.jsx)(`div`, {
              className: `flex min-h-0 flex-1 flex-wrap content-center items-center justify-center gap-y-1`,
              children: c.map((e) =>
                (0, w.jsx)(
                  `div`,
                  {
                    className: s ? `h-full w-full` : f,
                    children: (0, w.jsx)(P, {
                      member: e,
                      subshell: o,
                      thumbnail: s,
                    }),
                  },
                  e.label,
                ),
              ),
            }),
            s ? null : (0, w.jsx)(F, { showOpposite: o !== `s` }),
          ],
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        let r = n(),
          { subshell: i } = x(e);
        return (0, w.jsx)(s, {
          children: (0, w.jsx)(h, {
            inputs: [
              p(`initial_subshell`, { min: 0, max: 3, step: 1 }, e, t, {
                value: T.indexOf(i),
                mapValue: (e) => T[e],
                options: E,
                variable: r.formatMessage({
                  id: `learningBlocks.orbitalShapes.control.subshell`,
                  defaultMessage: `Subshell`,
                }),
                variableFormat: `text`,
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlocks.orbitalShapes.control.subshell.aria`,
                  defaultMessage: `Select an atomic subshell`,
                }),
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = n(),
          { subshell: r } = x(e),
          i = { s: `1s`, p: `2p`, d: `3d`, f: `4f` }[r],
          a =
            r === `s`
              ? t.formatMessage(
                  {
                    id: `learningBlocks.orbitalShapes.caption.s`,
                    defaultMessage: `{shell}: a spherical high-probability region, not an electron path`,
                  },
                  { shell: i },
                )
              : t.formatMessage(
                  {
                    id: `learningBlocks.orbitalShapes.caption.shaped`,
                    defaultMessage: `{shell}: high electron probability; stripes show opposite wavefunction phase, not charge or a path`,
                  },
                  { shell: i },
                );
        return (0, w.jsx)(c, {
          reserveLines: 2,
          children: (0, w.jsx)(o, { content: a }),
        });
      }));
  }))();
}
z();
export { R as Caption, L as Controls, I as Visualization };
//# sourceMappingURL=visualization-c3427d72d613.js.map
