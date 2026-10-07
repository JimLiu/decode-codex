import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as ee, t as d } from "./learning-block-katex-c3eca68090f3.js";
import {
  a as f,
  i as p,
  o as m,
  t as h,
} from "./format-number-input-b026fe0339b2.js";
import { o as g, r as _ } from "./input-selector-0899bf1ff342.js";
import { n as v, r as y, t as b } from "./input-selector-group-55b516b8b3e2.js";
import { i as x, r as S } from "./learning-block-stroke-9948196f3e51.js";
import { n as te, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import { a as w, i as T, n as E, t as D } from "./model-873e0c320c3b.js";
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((O = `_root_65irc_1`),
      (k = `_triangle_65irc_14`),
      (A = `_formulaLeft_65irc_22`),
      (j = `_formulaRight_65irc_23`),
      (M = `_formulaBottom_65irc_24`),
      (N = `_preference_65irc_50`),
      (P = `_table_65irc_59`),
      (F = `_tableHeader_65irc_66`),
      (I = `_tableRow_65irc_67`),
      (L = `_activeRow_65irc_84`),
      (R = `_thumbnail_65irc_91`),
      (z = {
        root: O,
        triangle: k,
        formulaLeft: A,
        formulaRight: j,
        formulaBottom: M,
        preference: N,
        table: P,
        tableHeader: F,
        tableRow: I,
        activeRow: L,
        thumbnail: R,
      }));
  }))();
}
var V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (a(),
      r(),
      s(),
      g(),
      y(),
      te(),
      p(),
      ee(),
      x(),
      w(),
      B(),
      (V = o()),
      (H = t({
        forward: {
          id: `learningBlock.deltaGKERelationship.forward`,
          defaultMessage: `Forward · products`,
        },
        reverse: {
          id: `learningBlock.deltaGKERelationship.reverse`,
          defaultMessage: `Reverse · reactants`,
        },
        balanced: {
          id: `learningBlock.deltaGKERelationship.balanced`,
          defaultMessage: `Neither favored`,
        },
        direction: {
          id: `learningBlock.deltaGKERelationship.direction`,
          defaultMessage: `Direction favored`,
        },
        preference: {
          id: `learningBlock.deltaGKERelationship.preference`,
          defaultMessage: `Preference strength`,
        },
        potential: {
          id: `learningBlock.deltaGKERelationship.potentialControl`,
          defaultMessage: `Standard cell potential`,
        },
        electrons: {
          id: `learningBlock.deltaGKERelationship.electronControl`,
          defaultMessage: `n electrons`,
        },
        aria: {
          id: `learningBlock.deltaGKERelationship.visualAria`,
          defaultMessage: `Thermodynamic relationship triangle. Standard cell potential is {potentialCount, plural, one {{potential} volt} other {{potential} volts}}, {electronsCount, plural, one {{electrons} transferred electron} other {{electrons} transferred electrons}}, standard Gibbs free-energy change {energyCount, plural, one {{energy} kilojoule per mole} other {{energy} kilojoules per mole}}, natural log K {lnK}, and base-ten log K {log10K}. {direction}.`,
        },
      })),
      (U = { forward: H.forward, reverse: H.reverse, balanced: H.balanced }),
      (W = [
        { regime: `forward`, gibbs: `<0`, potential: `>0`, equilibrium: `>1` },
        { regime: `reverse`, gibbs: `>0`, potential: `<0`, equilibrium: `<1` },
        { regime: `balanced`, gibbs: `=0`, potential: `=0`, equilibrium: `=1` },
      ]),
      (G = _(
        Array.from({ length: D.max - D.min + 1 }, (e, t) => {
          let n = D.min + t;
          return { value: n, label: String(n) };
        }),
      )),
      (K = (e, t) => Math.abs(e) < 0.5 * 10 ** -t),
      (q = (e, t) =>
        m(
          e,
          K(e, t)
            ? { maximumSignificantDigits: 3 }
            : { maximumFractionDigits: t },
        )),
      (J = (e, t, n) => {
        if (t === 0)
          return h(e, 0, {
            minimumFractionDigits: n,
            maximumFractionDigits: n,
            useGrouping: !1,
          });
        let r = K(t, n);
        return h(e, t, {
          notation: r ? `scientific` : `standard`,
          minimumFractionDigits: r ? 0 : n,
          maximumFractionDigits: r ? 2 : n,
          signDisplay: `always`,
          useGrouping: !1,
        });
      }),
      (Y = ({ latex: e, value: t }) =>
        (0, V.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center leading-tight`,
          children: [
            (0, V.jsx)(d, {
              className: `text-token-text-primary text-xs font-semibold`,
              latex: e,
            }),
            (0, V.jsx)(`span`, {
              className: `text-token-text-primary text-xs font-semibold`,
              children: t,
            }),
          ],
        })),
      (X = ({ values: e, presentationMode: t }) => {
        let r = i(),
          a = T(e),
          o = r.formatMessage(U[a.regime]),
          s = t === `thumbnail`,
          c = a.log10K === 0 ? `1` : `10^{${C(J(r, a.log10K, 1))}}`,
          l =
            a.regime === `balanced`
              ? 0
              : 12 + 68 * Math.min(1, Math.abs(a.log10K) / 36),
          u = r.formatMessage(H.aria, {
            potentialCount: q(a.standard_cell_potential_volts, 2),
            electronsCount: a.electrons_transferred,
            energyCount: q(a.deltaGKilojoules, 1),
            potential: J(r, a.standard_cell_potential_volts, 2),
            electrons: h(r, a.electrons_transferred),
            energy: J(r, a.deltaGKilojoules, 1),
            lnK: J(r, a.lnK, 1),
            log10K: J(r, a.log10K, 1),
            direction: o,
          });
        return s
          ? (0, V.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              className: n(z.root, z.thumbnail, `text-token-text-primary`),
              children: (0, V.jsx)(`div`, {
                className: z.triangle,
                children: (0, V.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `0 0 72 72`,
                  children: [
                    (0, V.jsx)(S, {
                      from: { x: 36, y: 15 },
                      to: { x: 10, y: 51 },
                      variant: `solidNeutral`,
                      strokeWidth: 1.5,
                    }),
                    (0, V.jsx)(S, {
                      from: { x: 36, y: 15 },
                      to: { x: 62, y: 51 },
                      variant: `solidNeutral`,
                      strokeWidth: 1.5,
                    }),
                    (0, V.jsx)(S, {
                      from: { x: 10, y: 51 },
                      to: { x: 62, y: 51 },
                      variant: `solidNeutral`,
                      strokeWidth: 1.5,
                    }),
                    (0, V.jsx)(S, {
                      from: { x: 36, y: 43 },
                      to: {
                        x:
                          a.regime === `reverse`
                            ? 24
                            : a.regime === `forward`
                              ? 48
                              : 36,
                        y: 43,
                      },
                      variant:
                        a.regime === `balanced`
                          ? `solidNeutral`
                          : `roundedArrowAccent`,
                      strokeWidth: 2,
                    }),
                    (0, V.jsx)(`circle`, {
                      cx: `36`,
                      cy: `43`,
                      r: `2`,
                      fill: `var(--learning-block-color-primary)`,
                    }),
                    W.map((e, t) =>
                      (0, V.jsx)(
                        S,
                        {
                          from: { x: 16, y: 58 + t * 6 },
                          to: { x: 56, y: 58 + t * 6 },
                          variant:
                            e.regime === a.regime
                              ? `solidAccent`
                              : `solidNeutral`,
                          strokeWidth: e.regime === a.regime ? 2 : 1,
                        },
                        e.regime,
                      ),
                    ),
                  ],
                }),
              }),
            })
          : (0, V.jsx)(`div`, {
              className: `@container w-full`,
              children: (0, V.jsxs)(`div`, {
                role: `img`,
                "aria-label": u,
                "data-learning-block-time-loop": ``,
                className: n(z.root, `text-token-text-primary`),
                children: [
                  (0, V.jsxs)(`div`, {
                    className: z.triangle,
                    children: [
                      (0, V.jsxs)(`svg`, {
                        "aria-hidden": `true`,
                        className: `absolute inset-0 h-full w-full`,
                        viewBox: `0 0 340 224`,
                        preserveAspectRatio: `none`,
                        children: [
                          (0, V.jsx)(S, {
                            from: { x: 170, y: 38 },
                            to: { x: 44, y: 164 },
                            variant: `solidNeutral`,
                            strokeWidth: 2,
                            opacity: 0.42,
                          }),
                          (0, V.jsx)(S, {
                            from: { x: 170, y: 38 },
                            to: { x: 296, y: 164 },
                            variant: `solidNeutral`,
                            strokeWidth: 2,
                            opacity: 0.42,
                          }),
                          (0, V.jsx)(S, {
                            from: { x: 44, y: 164 },
                            to: { x: 296, y: 164 },
                            variant: `solidNeutral`,
                            strokeWidth: 2,
                            opacity: 0.42,
                          }),
                          (0, V.jsx)(S, {
                            from: { x: 170, y: 133 },
                            to: {
                              x:
                                a.regime === `reverse`
                                  ? 170 - l
                                  : a.regime === `forward`
                                    ? 170 + l
                                    : 170,
                              y: 133,
                            },
                            variant:
                              a.regime === `balanced`
                                ? `solidNeutral`
                                : `roundedArrowAccent`,
                            strokeWidth: 3,
                            opacity: a.regime === `balanced` ? 0.38 : 1,
                          }),
                          (0, V.jsx)(`circle`, {
                            cx: `170`,
                            cy: `133`,
                            r: `4`,
                            fill: `var(--learning-block-color-primary)`,
                          }),
                        ],
                      }),
                      (0, V.jsx)(`div`, {
                        className: `absolute top-0 left-1/2 -translate-x-1/2`,
                        children: (0, V.jsx)(Y, {
                          latex: String.raw`\Delta G^\circ`,
                          value: `${J(r, a.deltaGKilojoules, 1)} kJ/mol`,
                        }),
                      }),
                      (0, V.jsx)(`div`, {
                        className: `absolute bottom-0 left-0`,
                        children: (0, V.jsx)(Y, {
                          latex: String.raw`E^\circ_{\mathrm{cell}}`,
                          value: `${J(r, a.standard_cell_potential_volts, 2)} V`,
                        }),
                      }),
                      (0, V.jsx)(`div`, {
                        className: `absolute right-0 bottom-0`,
                        children: (0, V.jsxs)(`div`, {
                          className: `flex min-w-0 flex-col items-center leading-tight`,
                          children: [
                            (0, V.jsx)(d, {
                              className: `text-token-text-primary text-xs font-semibold`,
                              latex: `K`,
                            }),
                            (0, V.jsx)(d, {
                              className: `text-token-text-primary text-xs font-semibold`,
                              latex: c,
                            }),
                          ],
                        }),
                      }),
                      (0, V.jsx)(`span`, {
                        className: n(
                          z.preference,
                          `text-token-text-secondary text-center text-xs leading-tight`,
                        ),
                        children: r.formatMessage(H.preference),
                      }),
                      (0, V.jsx)(d, {
                        className: n(
                          z.formulaLeft,
                          `text-token-text-secondary text-xs`,
                        ),
                        latex: String.raw`\Delta G^\circ=-nFE^\circ_{\mathrm{cell}}`,
                      }),
                      (0, V.jsx)(d, {
                        className: n(
                          z.formulaRight,
                          `text-token-text-secondary text-xs`,
                        ),
                        latex: String.raw`\Delta G^\circ=-RT\ln K`,
                      }),
                      (0, V.jsx)(d, {
                        className: n(
                          z.formulaBottom,
                          `text-token-text-secondary text-xs`,
                        ),
                        latex: String.raw`E^\circ_{\mathrm{cell}}=\frac{RT}{nF}\ln K`,
                      }),
                    ],
                  }),
                  (0, V.jsxs)(`div`, {
                    className: z.table,
                    children: [
                      (0, V.jsxs)(`div`, {
                        className: n(
                          z.tableHeader,
                          `border-token-border-light text-token-text-secondary border-b pb-1 text-xs font-semibold`,
                        ),
                        children: [
                          (0, V.jsx)(d, { latex: String.raw`\Delta G^\circ` }),
                          (0, V.jsx)(d, {
                            latex: String.raw`E^\circ_{\mathrm{cell}}`,
                          }),
                          (0, V.jsx)(d, { latex: `K` }),
                          (0, V.jsx)(`span`, {
                            children: r.formatMessage(H.direction),
                          }),
                        ],
                      }),
                      W.map((e) => {
                        let t = e.regime === a.regime;
                        return (0, V.jsxs)(
                          `div`,
                          {
                            className: n(
                              z.tableRow,
                              `text-xs`,
                              t ? z.activeRow : `text-token-text-secondary`,
                            ),
                            children: [
                              (0, V.jsx)(d, { latex: e.gibbs }),
                              (0, V.jsx)(d, { latex: e.potential }),
                              (0, V.jsx)(d, { latex: e.equilibrium }),
                              (0, V.jsx)(`span`, {
                                className: `min-w-0 leading-tight`,
                                children: r.formatMessage(U[e.regime]),
                              }),
                            ],
                          },
                          e.regime,
                        );
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let n = i(),
          r = T(e);
        return (0, V.jsx)(l, {
          children: (0, V.jsx)(b, {
            inputs: [
              v(`standard_cell_potential_volts`, E, r, t, {
                ariaLabel: n.formatMessage(H.potential),
                ariaValueText: `${J(n, r.standard_cell_potential_volts, 2)} V`,
                displayValue: r.standard_cell_potential_volts,
                formatValueForInput: (e) => J(n, e, 2),
                parseInputValue: (e) => f(n, e),
              }),
              v(`electrons_transferred`, D, r, t, {
                ariaLabel: n.formatMessage(H.electrons),
                options: G,
                variable: n.formatMessage(H.electrons),
                variableFormat: `text`,
              }),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let t = i(),
          n = T(e),
          r = n.log10K === 0 ? `1` : `10^{${C(J(t, n.log10K, 1))}}`;
        return (0, V.jsx)(u, {
          children: (0, V.jsx)(c, {
            format: `katex`,
            content: String.raw`K=${r},\quad \ln K=${C(J(t, n.lnK, 1))}`,
          }),
        });
      }));
  }))();
}
$();
export {
  Q as DeltaGKERelationshipCaption,
  Z as DeltaGKERelationshipControls,
  X as DeltaGKERelationshipVisualization,
};
//# sourceMappingURL=visualization-432d64011998.js.map
