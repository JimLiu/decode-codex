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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, t as b } from "./type-60f4e9362b4d.js";
var x, S, C, w;
function T() {
  return (T = e(() => {
    (b(),
      (x = [
        {
          key: `C2H6`,
          formulaLatex: `\\mathrm{C_2H_6}`,
          carbon: 2,
          hydrogen: 6,
          nitrogen: 0,
          oxygen: 0,
          halogen: 0,
          structures: [
            {
              id: `ethane`,
              rings: 0,
              doubleBonds: 0,
              tripleBonds: 0,
              skeleton: `M 38 53 L 86 31`,
            },
          ],
        },
        {
          key: `C4H8`,
          formulaLatex: `\\mathrm{C_4H_8}`,
          carbon: 4,
          hydrogen: 8,
          nitrogen: 0,
          oxygen: 0,
          halogen: 0,
          structures: [
            {
              id: `butene`,
              rings: 0,
              doubleBonds: 1,
              tripleBonds: 0,
              skeleton: `M 16 51 L 43 34 L 70 51 L 98 34`,
              piMarks: `M 20 56 L 45 40`,
            },
            {
              id: `cyclobutane`,
              rings: 1,
              doubleBonds: 0,
              tripleBonds: 0,
              skeleton: `M 62 20 L 90 42 L 62 64 L 34 42 Z`,
            },
          ],
        },
        {
          key: `C6H10`,
          formulaLatex: `\\mathrm{C_6H_{10}}`,
          carbon: 6,
          hydrogen: 10,
          nitrogen: 0,
          oxygen: 0,
          halogen: 0,
          structures: [
            {
              id: `two-double`,
              rings: 0,
              doubleBonds: 2,
              tripleBonds: 0,
              skeleton: `M 12 55 L 36 39 L 60 55 L 84 39 L 108 55 M 36 39 L 36 18`,
              piMarks: `M 40 34 L 63 49 M 88 34 L 111 49`,
            },
            {
              id: `ring-double`,
              rings: 1,
              doubleBonds: 1,
              tripleBonds: 0,
              skeleton: `M 62 13 L 91 30 L 91 60 L 62 77 L 33 60 L 33 30 Z`,
              piMarks: `M 84 33 L 84 57`,
            },
            {
              id: `two-rings`,
              rings: 2,
              doubleBonds: 0,
              tripleBonds: 0,
              skeleton: `M 19 48 L 43 28 L 43 64 Z M 43 28 L 79 21 L 102 48 L 79 73 L 43 64`,
            },
            {
              id: `triple`,
              rings: 0,
              doubleBonds: 0,
              tripleBonds: 1,
              skeleton: `M 9 45 L 39 45 M 39 45 L 74 45 M 74 45 L 99 45 L 114 24 M 99 45 L 114 66`,
              piMarks: `M 41 39 L 72 39 M 41 51 L 72 51`,
            },
          ],
        },
        {
          key: `C6H6`,
          formulaLatex: `\\mathrm{C_6H_6}`,
          carbon: 6,
          hydrogen: 6,
          nitrogen: 0,
          oxygen: 0,
          halogen: 0,
          structures: [
            {
              id: `benzene`,
              rings: 1,
              doubleBonds: 3,
              tripleBonds: 0,
              skeleton: `M 62 13 L 91 30 L 91 60 L 62 77 L 33 60 L 33 30 Z`,
              piMarks: `M 61 21 L 83 34 M 84 57 L 63 69 M 40 56 L 40 33`,
            },
            {
              id: `dienyne`,
              rings: 0,
              doubleBonds: 2,
              tripleBonds: 1,
              skeleton: `M 10 52 L 29 35 L 48 52 L 67 35 L 86 52 L 108 34`,
              piMarks: `M 13 57 L 31 41 M 51 57 L 69 41 M 89 57 L 110 40 M 86 47 L 106 29`,
            },
          ],
        },
        {
          key: `C4H6Br2`,
          formulaLatex: `\\mathrm{C_4H_6Br_2}`,
          carbon: 4,
          hydrogen: 6,
          nitrogen: 0,
          oxygen: 0,
          halogen: 2,
          structures: [
            {
              id: `dibromobutene`,
              rings: 0,
              doubleBonds: 1,
              tripleBonds: 0,
              skeleton: `M 25 56 L 48 38 L 72 56 L 96 38 M 25 56 L 14 38 M 96 38 L 109 55`,
              piMarks: `M 30 61 L 51 44`,
              labels: [
                { latex: `\\mathrm{Br}`, left: 3, top: 22 },
                { latex: `\\mathrm{Br}`, left: 91, top: 53 },
              ],
            },
            {
              id: `dibromocyclobutane`,
              rings: 1,
              doubleBonds: 0,
              tripleBonds: 0,
              skeleton: `M 62 20 L 90 42 L 62 64 L 34 42 Z M 62 20 L 62 6 M 62 64 L 62 78`,
              labels: [
                { latex: `\\mathrm{Br}`, left: 48, top: 0 },
                { latex: `\\mathrm{Br}`, left: 48, top: 80 },
              ],
            },
          ],
        },
        {
          key: `C5H8O`,
          formulaLatex: `\\mathrm{C_5H_8O}`,
          carbon: 5,
          hydrogen: 8,
          nitrogen: 0,
          oxygen: 1,
          halogen: 0,
          structures: [
            {
              id: `enone`,
              rings: 0,
              doubleBonds: 2,
              tripleBonds: 0,
              skeleton: `M 12 56 L 34 40 L 56 56 L 79 40 L 101 56 M 34 40 L 34 20`,
              piMarks: `M 83 36 L 104 51 M 40 40 L 40 22`,
              labels: [{ latex: `\\mathrm{O}`, left: 27, top: 3 }],
            },
            {
              id: `cyclopentanone`,
              rings: 1,
              doubleBonds: 1,
              tripleBonds: 0,
              skeleton: `M 62 26 L 90 45 L 79 73 L 45 73 L 34 45 Z M 62 26 L 62 9`,
              piMarks: `M 69 26 L 69 10`,
              labels: [{ latex: `\\mathrm{O}`, left: 48, top: 0 }],
            },
            {
              id: `alkynol`,
              rings: 0,
              doubleBonds: 0,
              tripleBonds: 1,
              skeleton: `M 13 56 L 35 40 L 58 56 L 82 40 L 105 56 M 13 56 L 8 37`,
              piMarks: `M 61 51 L 83 36 M 55 61 L 77 46`,
              labels: [{ latex: `\\mathrm{OH}`, left: 0, top: 20 }],
            },
          ],
        },
        {
          key: `C5H9N`,
          formulaLatex: `\\mathrm{C_5H_9N}`,
          carbon: 5,
          hydrogen: 9,
          nitrogen: 1,
          oxygen: 0,
          halogen: 0,
          structures: [
            {
              id: `pentanenitrile`,
              rings: 0,
              doubleBonds: 0,
              tripleBonds: 1,
              skeleton: `M 10 54 L 31 39 L 52 54 L 74 39 L 96 54 M 96 54 L 114 42`,
              piMarks: `M 98 49 L 112 40 M 101 58 L 115 49`,
              labels: [{ latex: `\\mathrm{N}`, left: 91, top: 27 }],
            },
            {
              id: `tetrahydropyridine`,
              rings: 1,
              doubleBonds: 1,
              tripleBonds: 0,
              skeleton: `M 62 13 L 91 30 L 91 60 L 62 77 L 33 60 L 33 30 Z`,
              piMarks: `M 84 33 L 84 57`,
              labels: [{ latex: `\\mathrm{NH}`, left: 15, top: 30 }],
            },
            {
              id: `dienamine`,
              rings: 0,
              doubleBonds: 2,
              tripleBonds: 0,
              skeleton: `M 12 56 L 35 39 L 58 56 L 82 39 L 105 56 M 12 56 L 7 38`,
              piMarks: `M 16 61 L 38 45 M 61 61 L 84 45`,
              labels: [{ latex: `\\mathrm{NH_2}`, left: 0, top: 19 }],
            },
          ],
        },
      ]),
      (S = y.parameters.example_formula),
      (C = (e) => {
        let t = e.example_formula,
          n = S.allowedValues;
        return {
          example_formula:
            typeof t == `string` && n.includes(t) ? t : S.defaultValue,
        };
      }),
      (w = (e) => {
        let { example_formula: t } = C(e),
          n = x.find(({ key: e }) => e === t) ?? x[2],
          r = n.hydrogen + n.halogen - n.nitrogen,
          i = 2 * n.carbon + 2,
          a = (i - r) / 2;
        return {
          ...n,
          equivalentHydrogen: r,
          saturatedHydrogen: i,
          missingHydrogenPairs: a,
          degree: a,
        };
      }));
  }))();
}
var E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      n(),
      s(),
      p(),
      h(),
      d(),
      _(),
      T(),
      (E = i()),
      (D = m(
        x.map((e, t) => ({
          value: t,
          label: e.formulaLatex,
          ariaLabel: e.key,
        })),
      )),
      (O = (e, t) => {
        let n = [];
        return (
          e.rings > 0 &&
            n.push(
              t.formatMessage(
                {
                  id: `learningBlock.degreeOfUnsaturation.partition.rings`,
                  defaultMessage: `{count, plural, one {# ring} other {# rings}}`,
                },
                { count: e.rings },
              ),
            ),
          e.doubleBonds > 0 &&
            n.push(
              t.formatMessage(
                {
                  id: `learningBlock.degreeOfUnsaturation.partition.doubleBonds`,
                  defaultMessage: `{count, plural, one {# double bond} other {# double bonds}}`,
                },
                { count: e.doubleBonds },
              ),
            ),
          e.tripleBonds > 0 &&
            n.push(
              t.formatMessage(
                {
                  id: `learningBlock.degreeOfUnsaturation.partition.tripleBonds`,
                  defaultMessage: `{count, plural, one {# triple bond} other {# triple bonds}}`,
                },
                { count: e.tripleBonds },
              ),
            ),
          n.length > 0
            ? n.join(` + `)
            : t.formatMessage({
                id: `learningBlock.degreeOfUnsaturation.partition.saturated`,
                defaultMessage: `no rings or π bonds`,
              })
        );
      }),
      (k = ({ structure: e, compact: t = !1 }) =>
        (0, E.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center gap-0.5`,
          children: [
            (0, E.jsxs)(`div`, {
              className: t
                ? `relative h-[58px] w-full`
                : `relative mx-auto h-[74px] w-[109px] max-w-full sm:h-[96px] sm:w-[142px]`,
              children: [
                (0, E.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `h-full w-full`,
                  viewBox: `0 0 124 84`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    (0, E.jsx)(v, {
                      path: e.skeleton,
                      variant: `solidNeutral`,
                      strokeWidth: 2.25,
                    }),
                    e.piMarks
                      ? (0, E.jsx)(v, {
                          path: e.piMarks,
                          variant: `solidAccent`,
                          strokeWidth: 1.8,
                        })
                      : null,
                  ],
                }),
                e.labels?.map((t, n) =>
                  (0, E.jsx)(
                    f,
                    {
                      "aria-hidden": `true`,
                      className: `text-token-text-primary absolute text-xs font-semibold`,
                      latex: t.latex,
                      style: {
                        left: `${t.left}%`,
                        top: `${t.top}%`,
                        backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      },
                    },
                    `${e.id}-${n}`,
                  ),
                ),
              ],
            }),
            t ? null : (0, E.jsx)(A, { structure: e }),
          ],
        })),
      (A = ({ structure: e }) => {
        let t = r();
        return (0, E.jsx)(`div`, {
          className: `text-token-text-secondary min-h-8 text-center text-xs font-semibold`,
          children: O(e, t),
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        let i = r(),
          o = C(e),
          s = Math.max(
            0,
            x.findIndex(({ key: e }) => e === o.example_formula),
          );
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.degreeOfUnsaturation.controlsDescription`,
            defaultMessage: `Select a molecular formula.`,
          }),
          children: (0, E.jsx)(g, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.degreeOfUnsaturation.control.formula`,
                  defaultMessage: `formula`,
                }),
                variableFormat: `text`,
                min: 0,
                max: D.length - 1,
                step: 1,
                value: s,
                options: D,
                optionLabelFormat: `katex`,
                onChange: (e) =>
                  n(
                    C({ example_formula: x[Math.round(e)]?.key }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = w(e),
          n =
            t.halogen > 0
              ? `H+X=${t.hydrogen}+${t.halogen}=${t.equivalentHydrogen}`
              : t.nitrogen > 0
                ? `H-N=${t.hydrogen}-${t.nitrogen}=${t.equivalentHydrogen}`
                : `H=${t.equivalentHydrogen}`;
        return (0, E.jsx)(u, {
          children: (0, E.jsx)(c, {
            content: String.raw`\mathrm{DU}=\frac{2(${t.carbon})+2+${t.nitrogen}-${t.hydrogen}-${t.halogen}}{2}=${t.degree}\qquad(${n})`,
            format: `katex`,
          }),
        });
      }),
      (N = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = w(e),
          o = i.formatMessage(
            {
              id: `learningBlock.degreeOfUnsaturation.visualizationDescription`,
              defaultMessage: `{formula} has an equivalent hydrocarbon hydrogen count of {equivalentHydrogen}, compared with {saturatedHydrogen} for an acyclic saturated formula. It is missing {degree, plural, =0 {no hydrogen pairs} one {one hydrogen pair} other {# hydrogen pairs}}, giving degree of unsaturation {degree}. The displayed structures show the allowed ring and pi-bond partitions.`,
            },
            {
              formula: a.key,
              equivalentHydrogen: a.equivalentHydrogen,
              saturatedHydrogen: a.saturatedHydrogen,
              degree: a.degree,
            },
          );
        return n === `thumbnail`
          ? (0, E.jsxs)(`div`, {
              role: `img`,
              "aria-label": o,
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center p-1`,
              children: [
                (0, E.jsxs)(`div`, {
                  className: `flex items-center gap-2 text-xs font-semibold`,
                  children: [
                    (0, E.jsx)(f, { latex: a.formulaLatex }),
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-tertiary`,
                      children: `→`,
                    }),
                    (0, E.jsxs)(`span`, { children: [`DU `, a.degree] }),
                  ],
                }),
                (0, E.jsx)(`div`, {
                  className: `w-full`,
                  children: (0, E.jsx)(k, {
                    structure: a.structures[0],
                    compact: !0,
                  }),
                }),
              ],
            })
          : (0, E.jsxs)(`div`, {
              role: `img`,
              "aria-label": o,
              "data-learning-block-wide-width": `40rem`,
              className: `text-token-text-primary flex h-full w-full min-w-0 flex-col justify-center gap-3 overflow-hidden px-6 pb-4`,
              children: [
                (0, E.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs`,
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, E.jsx)(f, { latex: a.formulaLatex }),
                    }),
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-tertiary`,
                      children: `⇢`,
                    }),
                    (0, E.jsxs)(`span`, {
                      className: `text-token-text-secondary`,
                      children: [
                        (0, E.jsx)(f, {
                          latex: String.raw`\mathrm{C_${a.carbon}H_${a.equivalentHydrogen}}`,
                        }),
                        ` `,
                        (0, E.jsx)(t, {
                          id: `learningBlock.degreeOfUnsaturation.comparison.equivalent`,
                          defaultMessage: `equivalent`,
                        }),
                      ],
                    }),
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-tertiary`,
                      children: `vs.`,
                    }),
                    (0, E.jsxs)(`span`, {
                      className: `text-token-text-secondary`,
                      children: [
                        (0, E.jsx)(f, {
                          latex: String.raw`\mathrm{C_${a.carbon}H_${a.saturatedHydrogen}}`,
                        }),
                        ` `,
                        (0, E.jsx)(t, {
                          id: `learningBlock.degreeOfUnsaturation.comparison.saturated`,
                          defaultMessage: `saturated`,
                        }),
                      ],
                    }),
                    (0, E.jsx)(`span`, {
                      className: `rounded-full px-2 py-0.5 font-semibold`,
                      style: {
                        color: `var(--learning-block-accent)`,
                        backgroundColor: `var(--learning-block-accent-surface)`,
                      },
                      children: (0, E.jsx)(t, {
                        id: `learningBlock.degreeOfUnsaturation.comparison.deficit`,
                        defaultMessage: `{degree, plural, =0 {no H₂ missing} other {−# H₂ · DU #}}`,
                        values: { degree: a.degree },
                      }),
                    }),
                  ],
                }),
                (0, E.jsx)(`div`, {
                  className: `grid items-start justify-center gap-x-2 gap-y-2 ${a.structures.length === 1 ? `grid-cols-1` : a.structures.length === 2 ? `grid-cols-2` : a.structures.length === 3 ? `grid-cols-2 sm:grid-cols-3` : `grid-cols-2 sm:grid-cols-4`}`,
                  children: a.structures.map((e) =>
                    (0, E.jsx)(k, { structure: e }, e.id),
                  ),
                }),
              ],
            });
      }));
  }))();
}
P();
export {
  M as DegreeOfUnsaturationCaption,
  j as DegreeOfUnsaturationControls,
  N as DegreeOfUnsaturationVisualization,
};
//# sourceMappingURL=visualization-83dd4a64fe00.js.map
