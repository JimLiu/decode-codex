import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { o as m, u as h } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
var v, y;
function b() {
  return (b = e(() => {
    ((v = (e, t, n) =>
      Number.isFinite(e) ? Math.max(0, Math.min(t, Math.round(e))) : n),
      (y = (e) => {
        let t = v(e.chromatin, 1, 1) === 1,
          n = v(e.activatorMatch, 2, 2);
        return {
          accessible: t,
          match: n,
          boundCount: t ? [0, 2, 3][n] : 0,
          rnaCount: t ? [1, 2, 3][n] : 0,
        };
      }));
  }))();
}
var x, S, C;
function w() {
  return (w = e(() => {
    ((x = `_frame_q5t2f_1`),
      (S = `_complexLabel_q5t2f_5`),
      (C = { frame: x, complexLabel: S }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (n(),
      a(),
      l(),
      f(),
      h(),
      g(),
      b(),
      w(),
      (T = i()),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = `var(--learning-block-accent)`),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-third)`),
      (j = `var(--learning-block-color-fourth)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = [184, 224, 264]),
      (P = [
        [76, 79],
        [47, 123],
        [94, 169],
      ]),
      (F = [
        [145, 64],
        [104, 68],
        [69, 84],
        [46, 113],
        [52, 145],
        [84, 166],
        [122, 176],
        [161, 178],
        [203, 178],
        [248, 178],
        [292, 178],
        [329, 178],
      ]),
      (I = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.eukaryoticGeneRegulation.visualizationAria`,
            defaultMessage: `Eukaryotic gene regulation diagram. {chromatin}. {occupancy}. {assembly}. {output}.`,
          },
          {
            chromatin: t.accessible
              ? e.formatMessage({
                  id: `learningBlock.eukaryoticGeneRegulation.aria.accessible`,
                  defaultMessage: `Chromatin is accessible, with nucleosomes spaced away from the regulatory sites`,
                })
              : e.formatMessage({
                  id: `learningBlock.eukaryoticGeneRegulation.aria.compact`,
                  defaultMessage: `Chromatin is compact and nucleosome-packed`,
                }),
            occupancy: e.formatMessage(
              {
                id: `learningBlock.eukaryoticGeneRegulation.aria.occupancy`,
                defaultMessage: `{bound, plural, =0 {No enhancer control elements are occupied} one {One enhancer control element is occupied} other {{bound} enhancer control elements are occupied}}`,
              },
              { bound: t.boundCount },
            ),
            assembly: t.accessible
              ? t.match === 0
                ? e.formatMessage({
                    id: `learningBlock.eukaryoticGeneRegulation.aria.basalAssembly`,
                    defaultMessage: `General transcription factors and RNA polymerase two form a weak basal promoter complex without enhancer activation`,
                  })
                : e.formatMessage({
                    id: `learningBlock.eukaryoticGeneRegulation.aria.assembly`,
                    defaultMessage: `The DNA loop brings enhancer-bound activators beside mediator, general transcription factors, and RNA polymerase two at the promoter`,
                  })
              : e.formatMessage({
                  id: `learningBlock.eukaryoticGeneRegulation.aria.noAssembly`,
                  defaultMessage: `The enhancer and promoter cannot productively engage the initiation machinery`,
                }),
            output: t.accessible
              ? t.match === 0
                ? e.formatMessage({
                    id: `learningBlock.eukaryoticGeneRegulation.aria.basalRna`,
                    defaultMessage: `A very small basal amount of nascent RNA is produced from the target gene`,
                  })
                : t.match === 1
                  ? e.formatMessage({
                      id: `learningBlock.eukaryoticGeneRegulation.aria.lowRna`,
                      defaultMessage: `A moderate relative amount of nascent RNA is produced from the target gene`,
                    })
                  : e.formatMessage({
                      id: `learningBlock.eukaryoticGeneRegulation.aria.highRna`,
                      defaultMessage: `A high relative amount of nascent RNA is produced from the target gene`,
                    })
              : e.formatMessage({
                  id: `learningBlock.eukaryoticGeneRegulation.aria.noRna`,
                  defaultMessage: `No nascent RNA is produced from the target gene`,
                }),
          },
        )),
      (L = ({ x: e, y: t, opacity: n = 1 }) =>
        (0, T.jsx)(`path`, {
          d: `M${e - 10} ${t} L${e - 6} ${t + 14} L${e + 6} ${t + 14} L${e + 10} ${t} L${e + 5} ${t - 7} L${e - 5} ${t - 7} Z`,
          fill: O,
          opacity: n,
        })),
      (R = ({ x: e, y: t, radius: n }) =>
        (0, T.jsxs)(`g`, {
          children: [
            (0, T.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: n,
              fill: j,
              stroke: M,
              strokeWidth: 1.5,
            }),
            (0, T.jsx)(_, {
              path: `M${e - n / 2} ${t + 1} Q${e} ${t - n / 2} ${e + n / 2} ${t + 1}`,
              color: M,
              strokeWidth: 1.3,
            }),
          ],
        })),
      (z = ({ state: e, ariaLabel: t }) =>
        (0, T.jsxs)(`svg`, {
          "aria-label": t,
          className: `h-full w-full`,
          role: `img`,
          viewBox: `0 0 120 78`,
          children: [
            (0, T.jsx)(_, {
              path: `M112 19 L57 19 C25 19 13 27 13 43 C13 58 28 62 51 62 L109 62`,
              color: E,
              strokeWidth: 6,
            }),
            (0, T.jsx)(_, { path: `M57 19 L108 19`, color: D, strokeWidth: 7 }),
            (0, T.jsx)(_, { path: `M51 62 L73 62`, color: A, strokeWidth: 7 }),
            (0, T.jsx)(_, {
              path: `M73 62 L109 62`,
              color: k,
              strokeWidth: 8,
              variant: `roundedArrowAccent`,
              endTangent: { from: { x: 96, y: 62 }, to: { x: 109, y: 62 } },
              arrowHeadLength: 6,
              arrowHeadHalfWidth: 6,
            }),
            [65, 81, 97].map((t, n) =>
              (0, T.jsxs)(
                `g`,
                {
                  children: [
                    (0, T.jsx)(`rect`, {
                      x: t - 4,
                      y: 15,
                      width: 8,
                      height: 8,
                      rx: 2,
                      fill: M,
                      stroke: D,
                      strokeWidth: 1.3,
                    }),
                    n < e.boundCount
                      ? (0, T.jsx)(L, { x: t, y: 29, opacity: 0.92 })
                      : null,
                  ],
                },
                t,
              ),
            ),
            (e.accessible ? [18, 32] : [18, 29, 42, 53, 68]).map((t, n) =>
              (0, T.jsx)(
                `circle`,
                {
                  cx: t,
                  cy: n < 2 ? 46 + n * 10 : 62,
                  r: e.accessible ? 4 : 4.8,
                  fill: j,
                  stroke: M,
                  strokeWidth: 1,
                },
                `${t}-${n}`,
              ),
            ),
            e.accessible
              ? (0, T.jsxs)(`g`, {
                  children: [
                    (0, T.jsx)(`ellipse`, {
                      cx: 65,
                      cy: 51,
                      rx: 15,
                      ry: 7,
                      fill: A,
                      opacity: 0.92,
                    }),
                    (0, T.jsx)(`ellipse`, {
                      cx: 79,
                      cy: 50,
                      rx: 10,
                      ry: 6,
                      fill: O,
                      opacity: 0.84,
                    }),
                  ],
                })
              : null,
            Array.from({ length: e.rnaCount }, (e, t) => {
              let n = 47 - t * 7,
                r = 109 - t * 3;
              return (0, T.jsx)(
                _,
                {
                  path: `M83 51 Q91 ${n} ${r} ${n}`,
                  color: k,
                  strokeWidth: 2.5,
                  variant: `roundedArrowAccent`,
                  endTangent: { from: { x: r - 7, y: n }, to: { x: r, y: n } },
                  arrowHeadLength: 4,
                  arrowHeadHalfWidth: 3,
                },
                n,
              );
            }),
          ],
        })),
      (B = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = y(e),
          o = I(i, a);
        if (n === `thumbnail`) return (0, T.jsx)(z, { ariaLabel: o, state: a });
        let s = a.accessible ? P : F;
        return (0, T.jsx)(`div`, {
          "data-learning-block-wide-width": `37rem`,
          className: `text-token-text-primary mx-auto flex w-full min-w-0 items-center justify-center px-6 pb-6`,
          style: { maxWidth: 591 },
          children: (0, T.jsxs)(`div`, {
            className: `${C.frame} relative w-full`,
            children: [
              (0, T.jsxs)(`svg`, {
                "aria-label": o,
                className: `absolute inset-0 h-full w-full`,
                preserveAspectRatio: `xMidYMin meet`,
                role: `img`,
                viewBox: `0 0 360 240`,
                children: [
                  (0, T.jsx)(_, {
                    path: `M340 64 L166 64 C97 64 42 81 42 121 C42 163 94 178 157 178 L338 178`,
                    color: E,
                    strokeWidth: 8,
                  }),
                  (0, T.jsx)(_, {
                    path: `M166 64 L312 64`,
                    color: D,
                    strokeWidth: 9,
                  }),
                  (0, T.jsx)(_, {
                    path: `M157 178 L205 178`,
                    color: A,
                    strokeWidth: 9,
                  }),
                  (0, T.jsx)(_, {
                    path: `M205 178 L338 178`,
                    color: k,
                    strokeWidth: 10,
                    variant: `roundedArrowAccent`,
                    endTangent: {
                      from: { x: 320, y: 178 },
                      to: { x: 338, y: 178 },
                    },
                    arrowHeadLength: 7,
                    arrowHeadHalfWidth: 7,
                  }),
                  s.map(([e, t]) =>
                    (0, T.jsx)(
                      R,
                      { radius: a.accessible ? 8 : 9, x: e, y: t },
                      `${e}-${t}`,
                    ),
                  ),
                  N.map((e, t) =>
                    (0, T.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, T.jsx)(`rect`, {
                            x: e - 8,
                            y: 56,
                            width: 16,
                            height: 16,
                            rx: 3,
                            fill: M,
                            stroke: D,
                            strokeWidth: 2,
                          }),
                          t < a.boundCount
                            ? (0, T.jsxs)(`g`, {
                                children: [
                                  (0, T.jsx)(L, { x: e, y: 86, opacity: 0.92 }),
                                  (0, T.jsx)(_, {
                                    path: `M${e} 100 L${e} 111`,
                                    color: O,
                                    strokeWidth: 2.3,
                                  }),
                                ],
                              })
                            : null,
                        ],
                      },
                      e,
                    ),
                  ),
                  a.accessible
                    ? null
                    : N.slice(0, a.match === 1 ? 2 : a.match === 2 ? 3 : 0).map(
                        (e, t) =>
                          (0, T.jsx)(
                            L,
                            { opacity: 0.48, x: 76 + t * 24, y: 111 },
                            `floating-${e}`,
                          ),
                      ),
                  a.accessible
                    ? (0, T.jsxs)(`g`, {
                        children: [
                          (0, T.jsx)(`ellipse`, {
                            cx: 205,
                            cy: 145,
                            rx: a.match === 2 ? 34 : a.match === 1 ? 30 : 23,
                            ry: 16,
                            fill: A,
                            opacity: 0.94,
                          }),
                          (0, T.jsx)(`ellipse`, {
                            cx: 238,
                            cy: 153,
                            rx: a.match === 2 ? 24 : 19,
                            ry: 13,
                            fill: O,
                            opacity: a.match === 0 ? 0.66 : 0.88,
                          }),
                          (0, T.jsx)(`circle`, {
                            cx: 188,
                            cy: 169,
                            r: 8,
                            fill: D,
                            opacity: 0.92,
                          }),
                          a.match > 0
                            ? (0, T.jsx)(_, {
                                path: `M205 113 Q207 119 209 125`,
                                color: O,
                                strokeWidth: 3,
                              })
                            : null,
                        ],
                      })
                    : (0, T.jsxs)(`g`, {
                        children: [
                          (0, T.jsx)(`ellipse`, {
                            cx: 205,
                            cy: 145,
                            rx: 25,
                            ry: 15,
                            fill: M,
                            stroke: A,
                            strokeDasharray: `4 3`,
                            strokeWidth: 2.5,
                          }),
                          (0, T.jsx)(`ellipse`, {
                            cx: 239,
                            cy: 153,
                            rx: 18,
                            ry: 12,
                            fill: M,
                            stroke: O,
                            strokeDasharray: `4 3`,
                            strokeWidth: 2.5,
                          }),
                        ],
                      }),
                  Array.from({ length: a.rnaCount }, (e, t) => {
                    let n = 138 - t * 15,
                      r = 333 - t * 7;
                    return (0, T.jsx)(
                      _,
                      {
                        path: `M254 153 C271 ${n + 6} 285 ${n} 299 ${n} L${r} ${n}`,
                        color: k,
                        strokeWidth: 2.7,
                        variant: `roundedArrowAccent`,
                        endTangent: {
                          from: { x: r - 14, y: n },
                          to: { x: r, y: n },
                        },
                        arrowHeadLength: 5,
                        arrowHeadHalfWidth: 4,
                      },
                      `rna-${t}`,
                    );
                  }),
                ],
              }),
              (0, T.jsx)(m, {
                className: `absolute`,
                contentClassName: `text-token-text-primary text-xs font-semibold`,
                fill: M,
                pointerSide: `bottom`,
                style: { right: `4%`, top: 0 },
                children: (0, T.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `inline-block h-2.5 w-2.5 rounded-[3px]`,
                      style: { backgroundColor: O },
                    }),
                    (0, T.jsx)(t, {
                      id: `learningBlock.eukaryoticGeneRegulation.label.enhancer`,
                      defaultMessage: `Activators · enhancer sites`,
                    }),
                  ],
                }),
              }),
              (0, T.jsx)(m, {
                className: `${C.complexLabel} absolute`,
                contentClassName: `text-token-text-primary text-xs`,
                fill: M,
                pointerSide: `top`,
                children: (0, T.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    (0, T.jsx)(`span`, {
                      className: `inline-block h-2.5 w-3 rounded-full`,
                      style: { backgroundColor: A },
                    }),
                    (0, T.jsx)(t, {
                      id: `learningBlock.eukaryoticGeneRegulation.label.complex`,
                      defaultMessage: `Mediator · TFs · Pol II`,
                    }),
                  ],
                }),
              }),
              (0, T.jsxs)(`div`, {
                className: `text-token-text-primary absolute right-0 bottom-0 flex max-w-full flex-col items-end gap-1 text-xs font-semibold`,
                children: [
                  (0, T.jsx)(`span`, {
                    children: (0, T.jsx)(t, {
                      id: `learningBlock.eukaryoticGeneRegulation.label.gene`,
                      defaultMessage: `Promoter · gene →`,
                    }),
                  }),
                  (0, T.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1`,
                    children: [
                      (0, T.jsx)(`span`, {
                        className: `inline-block h-0.5 w-4 rounded-full`,
                        style: { backgroundColor: k },
                      }),
                      (0, T.jsx)(t, {
                        id: `learningBlock.eukaryoticGeneRegulation.label.rna`,
                        defaultMessage: `Nascent RNA →`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (V = ({ values: e, setValues: n }) => {
        let i = r(),
          a = y(e),
          o = u([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.eukaryoticGeneRegulation.control.compact`,
                defaultMessage: `Compact`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.eukaryoticGeneRegulation.control.accessible`,
                defaultMessage: `Open`,
              }),
            },
          ]),
          c = u([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.eukaryoticGeneRegulation.control.noMatch`,
                defaultMessage: `None`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.eukaryoticGeneRegulation.control.partialMatch`,
                defaultMessage: `Partial`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.eukaryoticGeneRegulation.control.fullMatch`,
                defaultMessage: `Full`,
              }),
            },
          ]);
        return (0, T.jsx)(s, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.eukaryoticGeneRegulation.controlsHelp`,
            defaultMessage: `Select chromatin accessibility and the available activator combination to compare enhancer binding and RNA output.`,
          }),
          children: (0, T.jsx)(p, {
            inputs: [
              d(`chromatin`, { min: 0, max: 1, step: 1 }, e, n, {
                value: +!!a.accessible,
                options: o,
                variable: i.formatMessage({
                  id: `learningBlock.eukaryoticGeneRegulation.control.chromatinLabel`,
                  defaultMessage: `Chromatin`,
                }),
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.eukaryoticGeneRegulation.control.chromatinAria`,
                  defaultMessage: `Chromatin accessibility`,
                }),
              }),
              d(`activatorMatch`, { min: 0, max: 2, step: 1 }, e, n, {
                value: a.match,
                options: c,
                variable: i.formatMessage({
                  id: `learningBlock.eukaryoticGeneRegulation.control.activatorLabel`,
                  defaultMessage: `Activators`,
                }),
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.eukaryoticGeneRegulation.control.activatorAria`,
                  defaultMessage: `Available activator combination`,
                }),
              }),
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        let n = y(e);
        return (0, T.jsx)(c, {
          reserveLines: 2,
          children: (0, T.jsx)(o, {
            content: n.accessible
              ? n.match === 0
                ? (0, T.jsx)(t, {
                    id: `learningBlock.eukaryoticGeneRegulation.caption.none`,
                    defaultMessage: `No activators bind the enhancer; the accessible promoter produces only basal RNA`,
                  })
                : n.match === 1
                  ? (0, T.jsx)(t, {
                      id: `learningBlock.eukaryoticGeneRegulation.caption.partial`,
                      defaultMessage: `Two enhancer sites are occupied; partial promoter engagement increases RNA output`,
                    })
                  : (0, T.jsx)(t, {
                      id: `learningBlock.eukaryoticGeneRegulation.caption.full`,
                      defaultMessage: `All three enhancer sites are occupied; promoter engagement produces high RNA output`,
                    })
              : (0, T.jsx)(t, {
                  id: `learningBlock.eukaryoticGeneRegulation.caption.compact`,
                  defaultMessage: `Packed nucleosomes block regulatory sites; the target gene produces no RNA`,
                }),
          }),
        });
      }));
  }))();
}
U();
export { H as Caption, V as Controls, B as Visualization };
//# sourceMappingURL=visualization-d020a66e3cab.js.map
