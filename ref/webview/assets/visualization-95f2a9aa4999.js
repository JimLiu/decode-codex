import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((b = (e, t, n, r, i) => ({ id: e, label: t, x: n, y: r, counts: i })),
      (x = {
        name: `n-Butane`,
        atoms: [
          b(`a`, `CH₃`, 8, 54, { C: 1, H: 3 }),
          b(`b`, `CH₂`, 36, 54, { C: 1, H: 2 }),
          b(`c`, `CH₂`, 64, 54, { C: 1, H: 2 }),
          b(`d`, `CH₃`, 92, 54, { C: 1, H: 3 }),
        ],
        bonds: [
          [`a`, `b`],
          [`b`, `c`],
          [`c`, `d`],
        ],
      }),
      (S = {
        name: `1-Chloropropane`,
        atoms: [
          b(`cl`, `Cl`, 7, 54, { C: 0, H: 0, Cl: 1 }),
          b(`a`, `CH₂`, 35, 54, { C: 1, H: 2 }),
          b(`b`, `CH₂`, 65, 54, { C: 1, H: 2 }),
          b(`c`, `CH₃`, 93, 54, { C: 1, H: 3 }),
        ],
        bonds: [
          [`cl`, `a`],
          [`a`, `b`],
          [`b`, `c`],
        ],
      }),
      (C = {
        name: `Ethanol`,
        atoms: [
          b(`a`, `CH₃`, 10, 54, { C: 1, H: 3 }),
          b(`b`, `CH₂`, 50, 54, { C: 1, H: 2 }),
          b(`o`, `OH`, 90, 54, { C: 0, H: 1, O: 1 }),
        ],
        bonds: [
          [`a`, `b`],
          [`b`, `o`],
        ],
      }),
      (w = [`chain`, `position`, `functional-group`]),
      (T = (e, t) =>
        e === `chain`
          ? {
              formula: { C: 4, H: 10 },
              formulaLatex: `\\mathrm{C_4H_{10}}`,
              left: x,
              right:
                t === `isomers`
                  ? {
                      name: `2-Methylpropane`,
                      atoms: [
                        b(`a`, `CH₃`, 10, 50, { C: 1, H: 3 }),
                        b(`b`, `CH`, 50, 50, { C: 1, H: 1 }),
                        b(`c`, `CH₃`, 90, 50, { C: 1, H: 3 }),
                        b(`d`, `CH₃`, 50, 96, { C: 1, H: 3 }),
                      ],
                      bonds: [
                        [`a`, `b`],
                        [`b`, `c`],
                        [`b`, `d`],
                      ],
                    }
                  : {
                      name: `n-Butane, redrawn`,
                      atoms: [
                        b(`a`, `CH₃`, 8, 72, { C: 1, H: 3 }),
                        b(`b`, `CH₂`, 36, 38, { C: 1, H: 2 }),
                        b(`c`, `CH₂`, 64, 72, { C: 1, H: 2 }),
                        b(`d`, `CH₃`, 92, 38, { C: 1, H: 3 }),
                      ],
                      bonds: x.bonds,
                    },
            }
          : e === `position`
            ? {
                formula: { C: 3, H: 7, Cl: 1 },
                formulaLatex: `\\mathrm{C_3H_7Cl}`,
                left: S,
                right:
                  t === `isomers`
                    ? {
                        name: `2-Chloropropane`,
                        atoms: [
                          b(`a`, `CH₃`, 10, 50, { C: 1, H: 3 }),
                          b(`b`, `CH`, 50, 50, { C: 1, H: 1 }),
                          b(`c`, `CH₃`, 90, 50, { C: 1, H: 3 }),
                          b(`cl`, `Cl`, 50, 96, { C: 0, H: 0, Cl: 1 }),
                        ],
                        bonds: [
                          [`a`, `b`],
                          [`b`, `c`],
                          [`b`, `cl`],
                        ],
                      }
                    : {
                        name: `1-Chloropropane, redrawn`,
                        atoms: [
                          b(`c`, `CH₃`, 8, 72, { C: 1, H: 3 }),
                          b(`b`, `CH₂`, 36, 38, { C: 1, H: 2 }),
                          b(`a`, `CH₂`, 64, 72, { C: 1, H: 2 }),
                          b(`cl`, `Cl`, 93, 38, { C: 0, H: 0, Cl: 1 }),
                        ],
                        bonds: S.bonds,
                      },
              }
            : {
                formula: { C: 2, H: 6, O: 1 },
                formulaLatex: `\\mathrm{C_2H_6O}`,
                left: C,
                right:
                  t === `isomers`
                    ? {
                        name: `Dimethyl ether`,
                        atoms: [
                          b(`a`, `CH₃`, 10, 54, { C: 1, H: 3 }),
                          b(`o`, `O`, 50, 54, { C: 0, H: 0, O: 1 }),
                          b(`b`, `CH₃`, 90, 54, { C: 1, H: 3 }),
                        ],
                        bonds: [
                          [`a`, `o`],
                          [`o`, `b`],
                        ],
                      }
                    : {
                        name: `Ethanol, redrawn`,
                        atoms: [
                          b(`o`, `HO`, 10, 72, { C: 0, H: 1, O: 1 }),
                          b(`b`, `CH₂`, 50, 38, { C: 1, H: 2 }),
                          b(`a`, `CH₃`, 90, 72, { C: 1, H: 3 }),
                        ],
                        bonds: C.bonds,
                      },
              }));
  }))();
}
var D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (s(),
      r(),
      c(),
      m(),
      g(),
      f(),
      v(),
      E(),
      (D = a()),
      (O = (e) => ({
        family: w.includes(e.example_family) ? e.example_family : `chain`,
        comparison: e.comparison === `redrawn` ? `redrawn` : `isomers`,
      })),
      (k = ({ molecule: e, compact: t }) => {
        let n =
            t &&
            e.atoms.length >= 4 &&
            e.atoms.every((t) => t.y === e.atoms[0]?.y),
          r = e.atoms.map((e, t) => ({
            ...e,
            y: n ? (t % 2 == 0 ? 66 : 42) : e.y,
          })),
          i = new Map(r.map((e) => [e.id, e]));
        return (0, D.jsxs)(`div`, {
          className: t
            ? `relative h-[48px] w-full`
            : `relative h-[92px] w-full sm:h-[104px]`,
          children: [
            (0, D.jsx)(`svg`, {
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 100 110`,
              preserveAspectRatio: `none`,
              "aria-hidden": !0,
              children: e.bonds.map(([e, n]) => {
                let r = i.get(e),
                  a = i.get(n);
                return !r || !a
                  ? null
                  : (0, D.jsx)(
                      y,
                      {
                        from: { x: r.x, y: r.y },
                        to: { x: a.x, y: a.y },
                        color: `var(--learning-block-color-primary)`,
                        strokeWidth: t ? 4.5 : 3.2,
                      },
                      `${e}-${n}`,
                    );
              }),
            }),
            r
              .filter((e) => !t || e.counts.O || e.counts.Cl)
              .map((e) =>
                (0, D.jsx)(
                  `span`,
                  {
                    className: `text-token-text-primary absolute px-0.5 text-xs font-semibold whitespace-nowrap`,
                    style: {
                      backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      left: `${e.x}%`,
                      top: `${(e.y / 110) * 100}%`,
                      transform: `translate(-50%, -50%)`,
                    },
                    children: e.label,
                  },
                  e.id,
                ),
              ),
          ],
        });
      }),
      (A = (e, t) => {
        switch (t) {
          case `n-Butane`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.nButane`,
              defaultMessage: `n-Butane`,
            });
          case `2-Methylpropane`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.methylpropane`,
              defaultMessage: `2-Methylpropane`,
            });
          case `n-Butane, redrawn`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.nButaneRedrawn`,
              defaultMessage: `n-Butane, redrawn`,
            });
          case `1-Chloropropane`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.oneChloropropane`,
              defaultMessage: `1-Chloropropane`,
            });
          case `2-Chloropropane`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.twoChloropropane`,
              defaultMessage: `2-Chloropropane`,
            });
          case `1-Chloropropane, redrawn`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.oneChloropropaneRedrawn`,
              defaultMessage: `1-Chloropropane, redrawn`,
            });
          case `Ethanol`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.ethanol`,
              defaultMessage: `Ethanol`,
            });
          case `Dimethyl ether`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.dimethylEther`,
              defaultMessage: `Dimethyl ether`,
            });
          case `Ethanol, redrawn`:
            return e.formatMessage({
              id: `learningBlock.structuralIsomers.ethanolRedrawn`,
              defaultMessage: `Ethanol, redrawn`,
            });
        }
      }),
      (j = ({ values: e, presentationMode: r = `standard` }) => {
        let a = i(),
          { family: o, comparison: s } = O(e),
          c = T(o, s),
          l = r === `thumbnail`,
          u = A(a, c.left.name),
          d = A(a, c.right.name),
          f = Object.entries(c.formula)
            .map(([e, t]) => `${e}${t}`)
            .join(` `);
        return (0, D.jsxs)(`div`, {
          "data-learning-block-wide-width": `40rem`,
          className: l
            ? `text-token-text-primary flex h-full w-full flex-col items-center justify-center px-1`
            : `text-token-text-primary flex h-full w-full min-w-0 flex-col items-center justify-center px-8 pb-4 sm:px-6`,
          role: `img`,
          "aria-label": a.formatMessage(
            t(
              s === `isomers`
                ? {
                    id: `learningBlock.structuralIsomers.isomersAria`,
                    defaultMessage: `{left} and {right} share the molecular formula {formula}, but their atoms are connected differently.`,
                  }
                : {
                    id: `learningBlock.structuralIsomers.redrawnAria`,
                    defaultMessage: `{left} and {right} share the molecular formula {formula} and every atom connection is unchanged.`,
                  },
            ),
            { formula: f, left: u, right: d },
          ),
          children: [
            (0, D.jsxs)(`div`, {
              className: `text-token-text-secondary flex items-center gap-2 text-xs font-semibold`,
              children: [
                l
                  ? null
                  : (0, D.jsx)(n, {
                      id: `learningBlock.structuralIsomers.sameFormula`,
                      defaultMessage: `Same formula`,
                    }),
                (0, D.jsx)(p, { latex: c.formulaLatex }),
              ],
            }),
            (0, D.jsxs)(`div`, {
              className: l
                ? `grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-0.5`
                : `grid w-full max-w-[720px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-6`,
              children: [
                (0, D.jsxs)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: [
                    (0, D.jsx)(k, { molecule: c.left, compact: l }),
                    l
                      ? null
                      : (0, D.jsx)(`div`, {
                          className: `text-token-text-secondary flex min-h-8 items-start justify-center text-center text-xs font-semibold`,
                          children: u,
                        }),
                  ],
                }),
                (0, D.jsx)(`div`, {
                  className: l
                    ? `text-token-text-secondary flex shrink-0 items-center justify-center text-xs font-semibold`
                    : `text-token-text-secondary flex shrink-0 items-center justify-center text-lg`,
                  "aria-hidden": !0,
                  children: s === `isomers` ? `≠` : `=`,
                }),
                (0, D.jsxs)(`div`, {
                  className: `min-w-0 flex-1`,
                  children: [
                    (0, D.jsx)(k, { molecule: c.right, compact: l }),
                    l
                      ? null
                      : (0, D.jsx)(`div`, {
                          className: `text-token-text-secondary flex min-h-8 items-start justify-center text-center text-xs font-semibold`,
                          children: d,
                        }),
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (M = ({ values: e }) => {
        let t = i(),
          { family: n, comparison: r } = O(e),
          a =
            n === `chain`
              ? t.formatMessage({
                  id: `learningBlock.structuralIsomers.chainCaption`,
                  defaultMessage: `Same formula; the carbon skeleton changes`,
                })
              : n === `position`
                ? t.formatMessage({
                    id: `learningBlock.structuralIsomers.positionCaption`,
                    defaultMessage: `Same formula; the attachment position changes`,
                  })
                : t.formatMessage({
                    id: `learningBlock.structuralIsomers.functionalCaption`,
                    defaultMessage: `Same formula; the functional group changes`,
                  });
        return (0, D.jsx)(d, {
          children: (0, D.jsx)(l, {
            children:
              r === `isomers`
                ? a
                : t.formatMessage({
                    id: `learningBlock.structuralIsomers.redrawnCaption`,
                    defaultMessage: `Same formula; every bond is unchanged`,
                  }),
          }),
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        let r = i(),
          { family: a, comparison: s } = O(e),
          c = {
            chain: r.formatMessage({
              id: `learningBlock.structuralIsomers.chain`,
              defaultMessage: `Chain`,
            }),
            position: r.formatMessage({
              id: `learningBlock.structuralIsomers.position`,
              defaultMessage: `Position`,
            }),
            "functional-group": r.formatMessage({
              id: `learningBlock.structuralIsomers.functional`,
              defaultMessage: `Functional group`,
            }),
          },
          l = h(
            w.map((e, t) => ({
              value: t,
              label:
                e === `functional-group`
                  ? r.formatMessage({
                      id: `learningBlock.structuralIsomers.functionalShort`,
                      defaultMessage: `Functional`,
                    })
                  : c[e],
              ariaLabel: c[e],
            })),
          ),
          d = [
            r.formatMessage({
              id: `learningBlock.structuralIsomers.isomers`,
              defaultMessage: `Structural isomers`,
            }),
            r.formatMessage({
              id: `learningBlock.structuralIsomers.redrawn`,
              defaultMessage: `Same molecule`,
            }),
          ],
          f = h(
            d.map((e, t) => ({
              value: t,
              label:
                t === 0
                  ? r.formatMessage({
                      id: `learningBlock.structuralIsomers.isomersShort`,
                      defaultMessage: `Isomers`,
                    })
                  : e,
              ariaLabel: e,
            })),
          );
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(n, {
            id: `learningBlock.structuralIsomers.help`,
            defaultMessage: `Choose an example family and compare true structural isomers with a redrawing of the same molecule.`,
          }),
          children: (0, D.jsx)(_, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: w.indexOf(a),
                options: l,
                variable: ``,
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.structuralIsomers.familyAria`,
                  defaultMessage: `Example family`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      example_family: w[Math.round(e)] ?? `chain`,
                    }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: s === `isomers` ? 0 : 1,
                options: f,
                variable: ``,
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.structuralIsomers.comparisonAria`,
                  defaultMessage: `Connectivity comparison`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      comparison: Math.round(e) === 1 ? `redrawn` : `isomers`,
                    }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
P();
export { M as Caption, N as Controls, j as Visualization };
//# sourceMappingURL=visualization-95f2a9aa4999.js.map
