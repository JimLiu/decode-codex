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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./type-23b0e0e9a23b.js";
var b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (y(),
      (b = (e, t, n, r) => [
        {
          element: `O`,
          valence: 6,
          lonePairs: t,
          x: 72,
          y: 58,
          pairDirections: [180, 90, 270].slice(0, t),
        },
        {
          element: e,
          valence: e === `C` ? 4 : 5,
          lonePairs: n,
          x: 160,
          y: 58,
          pairDirections: [90].slice(0, n),
        },
        {
          element: `O`,
          valence: 6,
          lonePairs: r,
          x: 248,
          y: 58,
          pairDirections: [0, 90, 270].slice(0, r),
        },
      ]),
      (x = {
        atoms: b(`C`, 2, 0, 2),
        bonds: [
          { from: 0, to: 1, order: 2 },
          { from: 1, to: 2, order: 2 },
        ],
        charge: 0,
      }),
      (S = {
        atoms: b(`C`, 3, 0, 1),
        bonds: [
          { from: 0, to: 1, order: 1 },
          { from: 1, to: 2, order: 3 },
        ],
        charge: 0,
      }),
      (C = {
        atoms: b(`N`, 2, 1, 3),
        bonds: [
          { from: 0, to: 1, order: 2 },
          { from: 1, to: 2, order: 1 },
        ],
        charge: -1,
      }),
      (w = {
        atoms: b(`N`, 3, 1, 2),
        bonds: [
          { from: 0, to: 1, order: 1 },
          { from: 1, to: 2, order: 2 },
        ],
        charge: -1,
      }),
      (T = {
        atoms: [
          {
            element: `N`,
            valence: 5,
            lonePairs: 0,
            x: 160,
            y: 58,
            pairDirections: [],
          },
          {
            element: `H`,
            valence: 1,
            lonePairs: 0,
            x: 160,
            y: 18,
            pairDirections: [],
          },
          {
            element: `H`,
            valence: 1,
            lonePairs: 0,
            x: 200,
            y: 58,
            pairDirections: [],
          },
          {
            element: `H`,
            valence: 1,
            lonePairs: 0,
            x: 160,
            y: 98,
            pairDirections: [],
          },
          {
            element: `H`,
            valence: 1,
            lonePairs: 0,
            x: 120,
            y: 58,
            pairDirections: [],
          },
        ],
        bonds: [
          { from: 0, to: 1, order: 1 },
          { from: 0, to: 2, order: 1 },
          { from: 0, to: 3, order: 1 },
          { from: 0, to: 4, order: 1 },
        ],
        charge: 1,
      }),
      (E = [
        {
          key: `carbon-dioxide-candidates`,
          structures: [x, S],
          valenceElectrons: 16,
        },
        { key: `nitrite-resonance`, structures: [C, w], valenceElectrons: 18 },
        { key: `ammonium`, structures: [T], valenceElectrons: 8 },
      ]),
      (D = v.parameters.example.defaultValue),
      (O = (e, t) =>
        e.bonds.reduce(
          (e, n) => (n.from === t || n.to === t ? e + n.order : e),
          0,
        )),
      (k = (e, t) => {
        let n = e.atoms[t];
        return n.valence - n.lonePairs * 2 - O(e, t);
      }),
      (A = (e) => e.atoms.reduce((t, n, r) => t + k(e, r), 0)),
      (j = (e) => {
        let t = v.parameters.example.allowedValues,
          n =
            typeof e.example == `string` && t.includes(e.example)
              ? e.example
              : D,
          r = E.find((e) => e.key === n) ?? E[0],
          i =
            typeof e.atomIndex == `number` && Number.isFinite(e.atomIndex)
              ? Math.round(e.atomIndex)
              : 0,
          a = r.structures.reduce((e, t) => e + t.atoms.length, 0),
          o = Math.min(Math.max(i, 0), a - 1),
          s = 0,
          c = o;
        for (
          ;
          c >= r.structures[s].atoms.length && s < r.structures.length - 1;

        )
          ((c -= r.structures[s].atoms.length), (s += 1));
        let l = r.structures[s],
          u = l.atoms[c];
        return {
          atom: u,
          atomIndex: o,
          bondOrder: O(l, c),
          example: r,
          formalCharge: k(l, c),
          nonbondingElectrons: u.lonePairs * 2,
          structure: l,
          structureAtomIndex: c,
          structureIndex: s,
        };
      }));
  }))();
}
var N, P, F, I;
function L() {
  return (L = e(() => {
    ((N = `_comparison_1dpgn_2`),
      (P = `_linearDiagram_1dpgn_7`),
      (F = `_ammoniumDiagram_1dpgn_11`),
      (I = { comparison: N, linearDiagram: P, ammoniumDiagram: F }));
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      M(),
      L(),
      (R = a()),
      (z = (e) => (e === 0 ? `0` : e > 0 ? `+${e}` : `−${Math.abs(e)}`)),
      (B = (e) =>
        e === 0
          ? ``
          : `${Math.abs(e) === 1 ? `` : Math.abs(e)}${e > 0 ? `+` : `−`}`),
      (V = p([
        { value: 0, label: `CO₂` },
        { value: 1, label: `NO₂⁻` },
        { value: 2, label: `NH₄⁺` },
      ])),
      (H = [`₁`, `₂`, `₃`, `₄`]),
      (U = ({ values: e, setValues: r }) => {
        "use forget";
        let a = i(),
          s = j(e),
          c = E.findIndex((e) => e.key === s.example.key),
          l = V.map((e, n) => ({
            ...e,
            ariaLabel: a.formatMessage(
              t(
                n === 0
                  ? {
                      id: `learningBlock.formalCharge.exampleCo2Aria`,
                      defaultMessage: `Carbon dioxide candidates`,
                    }
                  : n === 1
                    ? {
                        id: `learningBlock.formalCharge.exampleNitriteAria`,
                        defaultMessage: `Nitrite resonance forms`,
                      }
                    : {
                        id: `learningBlock.formalCharge.exampleAmmoniumAria`,
                        defaultMessage: `Ammonium`,
                      },
              ),
            ),
          })),
          d = 0,
          f = s.example.structures.flatMap((e, t) =>
            e.atoms.map((n, r) => {
              let i = e.atoms.filter((e) => e.element === n.element),
                o = e.atoms
                  .slice(0, r + 1)
                  .filter((e) => e.element === n.element).length,
                c = String.fromCharCode(65 + t),
                l = `${n.element}${i.length > 1 ? (H[o - 1] ?? o) : ``}`;
              return {
                value: d++,
                label: s.example.structures.length > 1 ? `${c}·${l}` : l,
                ariaLabel: a.formatMessage(
                  {
                    id: `learningBlock.formalCharge.atomOptionAria`,
                    defaultMessage: `Structure {structure}, atom {position}, {element}`,
                  },
                  { element: n.element, position: r + 1, structure: c },
                ),
              };
            }),
          );
        return (0, R.jsx)(u, {
          screenReaderContent: (0, R.jsx)(n, {
            id: `learningBlock.formalCharge.controlsDescription`,
            defaultMessage: `Choose a Lewis-structure example, then step through its atoms.`,
          }),
          children: (0, R.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: V.length - 1,
                step: 1,
                value: c,
                variable: a.formatMessage({
                  id: `learningBlock.formalCharge.exampleControl`,
                  defaultMessage: `Example`,
                }),
                options: l,
                onChange: (e) =>
                  r(
                    {
                      example: E[Math.round(e)]?.key ?? s.example.key,
                      atomIndex: 0,
                    },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: f.length - 1,
                step: 1,
                value: s.atomIndex,
                variable: a.formatMessage({
                  id: `learningBlock.formalCharge.atomControl`,
                  defaultMessage: `Atom`,
                }),
                options: f,
                onChange: (e) =>
                  r(
                    (t) => ({ ...t, atomIndex: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (W = ({ structure: e }) =>
        (0, R.jsx)(R.Fragment, {
          children: e.bonds.flatMap((t, n) => {
            let r = e.atoms[t.from],
              i = e.atoms[t.to],
              a = i.x - r.x,
              o = i.y - r.y,
              s = Math.hypot(a, o),
              c = -o / s,
              l = a / s;
            return Array.from({ length: t.order }, (e, a) => {
              let o = (a - (t.order - 1) / 2) * 5;
              return (0, R.jsx)(
                _,
                {
                  from: { x: r.x + c * o, y: r.y + l * o },
                  to: { x: i.x + c * o, y: i.y + l * o },
                  variant: `solidNeutral`,
                  strokeWidth: 2,
                },
                `${n}-${a}`,
              );
            });
          }),
        })),
      (G = ({ structure: e }) =>
        (0, R.jsx)(R.Fragment, {
          children: e.atoms.flatMap((e, t) =>
            e.pairDirections.flatMap((n, r) => {
              let i = (n * Math.PI) / 180,
                a = Math.cos(i),
                o = -Math.sin(i),
                s = -o,
                c = a;
              return [-1, 1].map((n) =>
                (0, R.jsx)(
                  `circle`,
                  {
                    cx: e.x + a * 18 + s * 3 * n,
                    cy: e.y + o * 18 + c * 3 * n,
                    r: 2.2,
                    fill: `var(--learning-block-color-primary)`,
                  },
                  `${t}-${r}-${n}`,
                ),
              );
            }),
          ),
        })),
      (K = ({ activeAtom: e, structure: t }) => {
        let n = typeof e == `number` ? t.atoms[e] : void 0,
          r = n
            ? Math.min(
                ...t.bonds
                  .filter((t) => t.from === e || t.to === e)
                  .map((r) => {
                    let i = t.atoms[r.from === e ? r.to : r.from];
                    return Math.hypot(n.x - i.x, n.y - i.y);
                  }),
              )
            : 0;
        return (0, R.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className:
            t.atoms.length > 3
              ? `${I.ammoniumDiagram} h-[140px] w-full`
              : `${I.linearDiagram} h-[90px] w-full`,
          viewBox: `36 0 248 116`,
          children: [
            (0, R.jsx)(W, { structure: t }),
            n
              ? (0, R.jsx)(`circle`, {
                  cx: n.x,
                  cy: n.y,
                  r: r / 2,
                  fill: `var(--learning-block-accent-surface)`,
                  fillOpacity: 0.7,
                  stroke: `var(--learning-block-accent)`,
                  strokeDasharray: `4 4`,
                  strokeWidth: 1.5,
                })
              : null,
            (0, R.jsx)(G, { structure: t }),
            t.atoms.map((e, n) => {
              let r = k(t, n);
              return (0, R.jsx)(
                `foreignObject`,
                {
                  x: e.x - 18,
                  y: e.y - 14,
                  width: 36,
                  height: 28,
                  children: (0, R.jsxs)(`div`, {
                    className: `bg-token-bg-primary text-token-text-primary flex h-full w-full items-center justify-center text-lg`,
                    children: [
                      (0, R.jsx)(`span`, {
                        className: `font-semibold`,
                        children: e.element,
                      }),
                      r === 0
                        ? null
                        : (0, R.jsx)(`sup`, {
                            className: `text-token-text-secondary ms-0.5 self-start text-xs`,
                            children: B(r),
                          }),
                    ],
                  }),
                },
                n,
              );
            }),
          ],
        });
      }),
      (q = ({ activeAtom: e, structure: t }) => {
        let n = t.atoms[e],
          r = t.bonds.find((t) => t.from === e || t.to === e),
          i = r ? t.atoms[r.from === e ? r.to : r.from] : void 0,
          a = [
            [30, 22],
            [30, 62],
            [12, 42],
          ].slice(0, n.lonePairs),
          o = k(t, e),
          s = r && i ? k(t, r.from === e ? r.to : r.from) : 0;
        return (0, R.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 104 84`,
          children: [
            r
              ? Array.from({ length: r.order }, (e, t) => {
                  let n = (t - (r.order - 1) / 2) * 5;
                  return (0, R.jsx)(
                    _,
                    {
                      from: { x: 48, y: 42 + n },
                      to: { x: 70, y: 42 + n },
                      variant: `solidNeutral`,
                      strokeWidth: 2,
                    },
                    t,
                  );
                })
              : null,
            (0, R.jsx)(`circle`, {
              cx: 30,
              cy: 42,
              r: 29,
              fill: `var(--learning-block-accent-surface)`,
              fillOpacity: 0.7,
              stroke: `var(--learning-block-accent)`,
              strokeDasharray: `4 4`,
              strokeWidth: 1.5,
            }),
            a.flatMap(([e, t], n) =>
              [-1, 1].map((r) =>
                (0, R.jsx)(
                  `circle`,
                  {
                    cx: e + (e === 12 ? 0 : r * 3),
                    cy: t + (e === 12 ? r * 3 : 0),
                    r: 2.2,
                    fill: `var(--learning-block-color-primary)`,
                  },
                  `${n}-${r}`,
                ),
              ),
            ),
            (0, R.jsx)(`circle`, {
              cx: 30,
              cy: 42,
              r: 8,
              fill: `var(--text-primary)`,
            }),
            i
              ? (0, R.jsx)(`circle`, {
                  cx: 87,
                  cy: 42,
                  r: 8,
                  fill: `var(--text-primary)`,
                })
              : null,
            (0, R.jsx)(`foreignObject`, {
              x: 12,
              y: 28,
              width: 36,
              height: 28,
              children: (0, R.jsxs)(`div`, {
                className: `text-token-text-primary flex h-full w-full items-center justify-center text-lg`,
                children: [
                  (0, R.jsx)(`span`, {
                    className: `font-semibold`,
                    children: n.element,
                  }),
                  o === 0
                    ? null
                    : (0, R.jsx)(`sup`, {
                        className: `text-token-text-secondary ms-0.5 self-start text-xs`,
                        children: B(o),
                      }),
                ],
              }),
            }),
            i
              ? (0, R.jsx)(`foreignObject`, {
                  x: 70,
                  y: 28,
                  width: 34,
                  height: 28,
                  children: (0, R.jsxs)(`div`, {
                    className: `text-token-text-primary flex h-full w-full items-center justify-center text-lg`,
                    children: [
                      (0, R.jsx)(`span`, {
                        className: `font-semibold`,
                        children: i.element,
                      }),
                      s === 0
                        ? null
                        : (0, R.jsx)(`sup`, {
                            className: `text-token-text-secondary ms-0.5 self-start text-xs`,
                            children: B(s),
                          }),
                    ],
                  }),
                })
              : null,
          ],
        });
      }),
      (J = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = j(e),
          a = t === `thumbnail`,
          o = r.example.key === `nitrite-resonance`,
          s = String.fromCharCode(65 + r.structureIndex),
          c =
            r.example.key === `carbon-dioxide-candidates`
              ? [
                  n.formatMessage({
                    id: `learningBlock.formalCharge.preferred`,
                    defaultMessage: `A · preferred`,
                  }),
                  n.formatMessage({
                    id: `learningBlock.formalCharge.separated`,
                    defaultMessage: `B · charge-separated`,
                  }),
                ]
              : o
                ? [
                    n.formatMessage({
                      id: `learningBlock.formalCharge.resonanceA`,
                      defaultMessage: `A · resonance form`,
                    }),
                    n.formatMessage({
                      id: `learningBlock.formalCharge.resonanceB`,
                      defaultMessage: `B · resonance form`,
                    }),
                  ]
                : [
                    n.formatMessage({
                      id: `learningBlock.formalCharge.ammonium`,
                      defaultMessage: `A · ammonium`,
                    }),
                  ],
          l =
            r.example.key === `carbon-dioxide-candidates`
              ? n.formatMessage({
                  id: `learningBlock.formalCharge.co2ComparisonAria`,
                  defaultMessage: `Structure A has no charge separation. Structure B has minus one on the singly bonded oxygen and plus one on the triply bonded oxygen.`,
                })
              : o
                ? n.formatMessage({
                    id: `learningBlock.formalCharge.nitriteComparisonAria`,
                    defaultMessage: `Two equivalent resonance forms place minus one on opposite oxygens.`,
                  })
                : n.formatMessage({
                    id: `learningBlock.formalCharge.ammoniumComparisonAria`,
                    defaultMessage: `Ammonium has plus one on nitrogen and zero on each hydrogen.`,
                  });
        return a
          ? (0, R.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              "aria-label": n.formatMessage(
                {
                  id: `learningBlock.formalCharge.thumbnailAria`,
                  defaultMessage: `Lewis-structure detail: selected {element} has formal charge {formalCharge}.`,
                },
                { element: r.atom.element, formalCharge: z(r.formalCharge) },
              ),
              children: (0, R.jsx)(q, {
                structure: r.structure,
                activeAtom: r.structureAtomIndex,
              }),
            })
          : (0, R.jsxs)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex h-[328px] w-full min-w-0 flex-col justify-center px-6 pb-4 sm:pb-3`,
              role: `img`,
              "aria-label": n.formatMessage(
                {
                  id: `learningBlock.formalCharge.visualAria`,
                  defaultMessage: `{comparison} The species has {electrons, plural, one {# valence electron} other {# valence electrons}} and total charge {charge}. Selected structure {structure}, {element}, has {nonbonding, plural, one {# nonbonding electron} other {# nonbonding electrons}}, {bondOrder, plural, one {# bond line} other {# bond lines}}, and formal charge {formalCharge}.`,
                },
                {
                  charge: z(r.structure.charge),
                  comparison: l,
                  electrons: r.example.valenceElectrons,
                  element: r.atom.element,
                  formalCharge: z(r.formalCharge),
                  nonbonding: r.nonbondingElectrons,
                  bondOrder: r.bondOrder,
                  structure: s,
                },
              ),
              children: [
                (0, R.jsx)(`div`, {
                  className:
                    r.example.structures.length === 2
                      ? `${I.comparison} grid items-center gap-y-1`
                      : `grid items-center`,
                  children: r.example.structures.map((e, t) =>
                    (0, R.jsx)(
                      `div`,
                      {
                        className: `contents`,
                        children: (0, R.jsxs)(`div`, {
                          className: `min-w-0`,
                          children: [
                            (0, R.jsxs)(`div`, {
                              className: `text-token-text-secondary text-center text-xs font-semibold`,
                              children: [
                                t === 1
                                  ? (0, R.jsx)(`span`, {
                                      children: o
                                        ? `↔ `
                                        : `${n.formatMessage({ id: `learningBlock.formalCharge.versus`, defaultMessage: `vs.` })} `,
                                    })
                                  : null,
                                c[t],
                              ],
                            }),
                            (0, R.jsx)(K, {
                              structure: e,
                              activeAtom:
                                t === r.structureIndex
                                  ? r.structureAtomIndex
                                  : void 0,
                            }),
                            (0, R.jsx)(`div`, {
                              className: `text-token-text-secondary text-center text-xs`,
                              children: n.formatMessage(
                                {
                                  id: `learningBlock.formalCharge.chargeSum`,
                                  defaultMessage: `Σ formal charges = {charge}`,
                                },
                                { charge: z(A(e)) },
                              ),
                            }),
                          ],
                        }),
                      },
                      t,
                    ),
                  ),
                }),
                (0, R.jsx)(`div`, {
                  className: `text-token-text-tertiary pt-1 text-center text-xs`,
                  children: n.formatMessage(
                    {
                      id: `learningBlock.formalCharge.electronCount`,
                      defaultMessage: `{electrons, plural, one {# valence electron} other {# valence electrons}} · species charge {charge}`,
                    },
                    {
                      charge: z(r.structure.charge),
                      electrons: r.example.valenceElectrons,
                    },
                  ),
                }),
              ],
            });
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = j(e),
          r = String.fromCharCode(65 + n.structureIndex),
          a = `\\mathrm{FC}_{${r}}(${n.atom.element})=${n.atom.valence}-${n.nonbondingElectrons}-${n.bondOrder}=${z(n.formalCharge)}`,
          o = t.formatMessage(
            {
              id: `learningBlock.formalCharge.captionAllocation`,
              defaultMessage: `{structure} · {element}: {nonbonding, plural, one {# nonbonding electron} other {# nonbonding electrons}} + {bondOrder} from {bondOrder, plural, one {# bond line} other {# bond lines}}`,
            },
            {
              bondOrder: n.bondOrder,
              element: n.atom.element,
              nonbonding: n.nonbondingElectrons,
              structure: r,
            },
          );
        return (0, R.jsxs)(d, {
          children: [
            (0, R.jsx)(l, { format: `katex`, content: a }),
            (0, R.jsx)(l, { children: o }),
          ],
        });
      }));
  }))();
}
X();
export {
  Y as FormalChargeCaption,
  U as FormalChargeControls,
  J as FormalChargeVisualization,
};
//# sourceMappingURL=visualization-14c5cb3e1e82.js.map
