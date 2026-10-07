import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as ee,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as te, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as ne, t as h } from "./learning-block-path-6cee608f096f.js";
var g, _, v, y, b;
function x() {
  return (x = e(() => {
    ((g = [`strings`, `woodwinds`, `brass`, `percussion`]),
      (_ = [
        { family: `strings`, projection: 1, distance: `near` },
        { family: `woodwinds`, projection: 2, distance: `middle` },
        { family: `brass`, projection: 4, distance: `back` },
        { family: `percussion`, projection: 4, distance: `back` },
      ]),
      (v = (e) => typeof e == `string` && g.some((t) => t === e)),
      (y = (e) => ({
        focused_family: v(e.focused_family) ? e.focused_family : `strings`,
        tradition: e.tradition === `antiphonal` ? `antiphonal` : `modern`,
      })),
      (b = (e) =>
        e === `antiphonal`
          ? [`first`, `viola`, `cello`, `second`, `bass`]
          : [`first`, `second`, `viola`, `cello`, `bass`]));
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((S = `_root_131ik_1`),
      (C = `_shell_131ik_6`),
      (w = `_stage_131ik_14`),
      (T = `_diagram_131ik_20`),
      (E = `_labels_131ik_26`),
      (D = `_sectionLabel_131ik_32`),
      (O = `_familyRow_131ik_33`),
      (k = `_reference_131ik_52`),
      (A = `_referenceLine_131ik_61`),
      (j = `_comparisonWrap_131ik_69`),
      (M = `_comparisonHeading_131ik_73`),
      (N = `_comparison_131ik_69`),
      (P = `_familyCell_131ik_85`),
      (F = `_evidence_131ik_93`),
      (I = `_meter_131ik_102`),
      (L = `_thumbnail_131ik_138`),
      (R = `_thumbnailDiagram_131ik_146`),
      (z = {
        root: S,
        shell: C,
        stage: w,
        diagram: T,
        labels: E,
        sectionLabel: D,
        familyRow: O,
        reference: k,
        referenceLine: A,
        comparisonWrap: j,
        comparisonHeading: M,
        comparison: N,
        familyCell: P,
        evidence: F,
        meter: I,
        thumbnail: L,
        thumbnailDiagram: R,
      }));
  }))();
}
var V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      a(),
      r(),
      l(),
      te(),
      f(),
      ne(),
      x(),
      B(),
      (V = o()),
      (H = t({
        strings: {
          id: `learningBlock.orchestraSeatingV4.strings`,
          defaultMessage: `Strings`,
        },
        woodwinds: {
          id: `learningBlock.orchestraSeatingV4.woodwinds`,
          defaultMessage: `Woodwinds`,
        },
        brass: {
          id: `learningBlock.orchestraSeatingV4.brass`,
          defaultMessage: `Brass`,
        },
        percussion: {
          id: `learningBlock.orchestraSeatingV4.percussion`,
          defaultMessage: `Percussion`,
        },
        first: {
          id: `learningBlock.orchestraSeatingV4.firstViolins`,
          defaultMessage: `1st violins`,
        },
        second: {
          id: `learningBlock.orchestraSeatingV4.secondViolins`,
          defaultMessage: `2nd violins`,
        },
        viola: {
          id: `learningBlock.orchestraSeatingV4.violas`,
          defaultMessage: `Viola`,
        },
        cello: {
          id: `learningBlock.orchestraSeatingV4.cellos`,
          defaultMessage: `Cello`,
        },
        bass: {
          id: `learningBlock.orchestraSeatingV4.basses`,
          defaultMessage: `Bass`,
        },
        flutes: {
          id: `learningBlock.orchestraSeatingV4.flutes`,
          defaultMessage: `Flute`,
        },
        oboes: {
          id: `learningBlock.orchestraSeatingV4.oboes`,
          defaultMessage: `Oboe`,
        },
        clarinets: {
          id: `learningBlock.orchestraSeatingV4.clarinets`,
          defaultMessage: `Clarinet`,
        },
        bassoons: {
          id: `learningBlock.orchestraSeatingV4.bassoons`,
          defaultMessage: `Bassoon`,
        },
        horns: {
          id: `learningBlock.orchestraSeatingV4.horns`,
          defaultMessage: `Horns`,
        },
        trumpets: {
          id: `learningBlock.orchestraSeatingV4.trumpets`,
          defaultMessage: `Trumpets`,
        },
        trombones: {
          id: `learningBlock.orchestraSeatingV4.trombones`,
          defaultMessage: `Trombones`,
        },
        timpani: {
          id: `learningBlock.orchestraSeatingV4.timpani`,
          defaultMessage: `Timpani`,
        },
        otherPercussion: {
          id: `learningBlock.orchestraSeatingV4.otherPercussion`,
          defaultMessage: `Percussion`,
        },
        conductor: {
          id: `learningBlock.orchestraSeatingV4.conductor`,
          defaultMessage: `Conductor`,
        },
        audience: {
          id: `learningBlock.orchestraSeatingV4.audience`,
          defaultMessage: `↓ Audience`,
        },
        near: {
          id: `learningBlock.orchestraSeatingV4.near`,
          defaultMessage: `near`,
        },
        middle: {
          id: `learningBlock.orchestraSeatingV4.middle`,
          defaultMessage: `middle`,
        },
        back: {
          id: `learningBlock.orchestraSeatingV4.back`,
          defaultMessage: `back`,
        },
        comparisonHeading: {
          id: `learningBlock.orchestraSeatingV4.comparisonHeading`,
          defaultMessage: `Projection · seat → balance`,
        },
        familyControl: {
          id: `learningBlock.orchestraSeatingV4.familyControl`,
          defaultMessage: `Family`,
        },
        traditionControl: {
          id: `learningBlock.orchestraSeatingV4.traditionControl`,
          defaultMessage: `Seating`,
        },
        modern: {
          id: `learningBlock.orchestraSeatingV4.modern`,
          defaultMessage: `Modern`,
        },
        antiphonal: {
          id: `learningBlock.orchestraSeatingV4.antiphonal`,
          defaultMessage: `Antiphonal`,
        },
        instructions: {
          id: `learningBlock.orchestraSeatingV4.instructions`,
          defaultMessage: `Choose an instrument family and a seating tradition to compare projection, distance, and balance.`,
        },
        aria: {
          id: `learningBlock.orchestraSeatingV4.aria`,
          defaultMessage: `Top-down orchestra seating chart. {tradition}. {family} is selected. Strings are nearest the audience, woodwinds are in the middle, and brass and percussion are farther back so their stronger projection can balance.`,
        },
        stringsCaption: {
          id: `learningBlock.orchestraSeatingV4.stringsCaption`,
          defaultMessage: `Quieter strings sit near; 1st and 2nd violins are two sections of the same instrument`,
        },
        woodwindsCaption: {
          id: `learningBlock.orchestraSeatingV4.woodwindsCaption`,
          defaultMessage: `Flutes, oboes, clarinets, and bassoons blend from the middle with clear sightlines`,
        },
        brassCaption: {
          id: `learningBlock.orchestraSeatingV4.brassCaption`,
          defaultMessage: `Horns, trumpets, and trombones project from the back, balancing the strings`,
        },
        percussionCaption: {
          id: `learningBlock.orchestraSeatingV4.percussionCaption`,
          defaultMessage: `Timpani and other percussion project from the back without covering the strings`,
        },
        modernConsequence: {
          id: `learningBlock.orchestraSeatingV4.modernConsequence`,
          defaultMessage: `Violins together → blend`,
        },
        antiphonalConsequence: {
          id: `learningBlock.orchestraSeatingV4.antiphonalConsequence`,
          defaultMessage: `Violins face across → exchange`,
        },
      })),
      (U = {
        strings: `var(--learning-block-color-primary)`,
        woodwinds: `var(--learning-block-color-secondary)`,
        brass: `var(--learning-block-color-companion)`,
        percussion: `var(--learning-block-color-third)`,
      }),
      (W = [
        { key: `timpani`, family: `percussion`, x: 218, y: 28, rx: 92, ry: 22 },
        {
          key: `otherPercussion`,
          family: `percussion`,
          x: 422,
          y: 28,
          rx: 100,
          ry: 22,
        },
        { key: `horns`, family: `brass`, x: 124, y: 84, rx: 85, ry: 23 },
        { key: `trumpets`, family: `brass`, x: 320, y: 81, rx: 85, ry: 23 },
        { key: `trombones`, family: `brass`, x: 516, y: 84, rx: 88, ry: 23 },
        { key: `flutes`, family: `woodwinds`, x: 91, y: 140, rx: 64, ry: 24 },
        { key: `oboes`, family: `woodwinds`, x: 238, y: 136, rx: 64, ry: 24 },
        {
          key: `clarinets`,
          family: `woodwinds`,
          x: 402,
          y: 136,
          rx: 68,
          ry: 24,
        },
        {
          key: `bassoons`,
          family: `woodwinds`,
          x: 549,
          y: 140,
          rx: 64,
          ry: 24,
        },
      ]),
      (G = [
        { x: 74, y: 213, rx: 66, ry: 27 },
        { x: 194, y: 199, rx: 60, ry: 27 },
        { x: 320, y: 192, rx: 60, ry: 27 },
        { x: 446, y: 199, rx: 60, ry: 27 },
        { x: 566, y: 213, rx: 66, ry: 27 },
      ]),
      (K = { strings: 199, woodwinds: 138, brass: 83, percussion: 28 }),
      (q = {
        strings: `M 13 66 Q 60 91 107 66`,
        woodwinds: `M 18 51 Q 60 66 102 51`,
        brass: `M 24 37 Q 60 47 96 37`,
        percussion: `M 33 23 Q 60 29 87 23`,
      }),
      (J = (e) => [
        ...W,
        ...b(e).map((e, t) => ({ key: e, family: `strings`, ...G[t] })),
      ]),
      (Y = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          a = y(e),
          o = t === `thumbnail`,
          s = J(a.tradition),
          c = r.formatMessage(H[a.focused_family]),
          l = r.formatMessage(H[a.tradition]);
        return o
          ? (0, V.jsx)(`div`, {
              className: n(z.root, z.thumbnail),
              role: `img`,
              "aria-label": r.formatMessage(H.aria, {
                family: c,
                tradition: l,
              }),
              children: (0, V.jsxs)(`svg`, {
                className: z.thumbnailDiagram,
                viewBox: `0 0 120 100`,
                "aria-hidden": `true`,
                children: [
                  g.map((e) =>
                    (0, V.jsx)(
                      h,
                      {
                        path: q[e],
                        color: U[e],
                        opacity: e === a.focused_family ? 1 : 0.68,
                        strokeWidth: e === a.focused_family ? 11 : 9,
                      },
                      e,
                    ),
                  ),
                  (0, V.jsx)(`circle`, {
                    cx: `60`,
                    cy: `91`,
                    r: `4`,
                    fill: `var(--learning-block-accent)`,
                  }),
                  (0, V.jsx)(h, {
                    path: `M 53 98 L 60 91 L 67 98`,
                    color: `var(--learning-block-accent)`,
                    strokeWidth: 2,
                  }),
                ],
              }),
            })
          : (0, V.jsx)(`div`, {
              className: z.root,
              role: `img`,
              "aria-label": r.formatMessage(H.aria, {
                family: c,
                tradition: l,
              }),
              children: (0, V.jsxs)(`div`, {
                className: z.shell,
                children: [
                  (0, V.jsxs)(`div`, {
                    className: z.stage,
                    children: [
                      (0, V.jsxs)(`svg`, {
                        className: z.diagram,
                        viewBox: `0 0 640 286`,
                        "aria-hidden": `true`,
                        children: [
                          (0, V.jsx)(h, {
                            path: `M 12 238 Q 320 295 628 238`,
                            color: `var(--border-light)`,
                            strokeWidth: 2,
                          }),
                          s.map((e) => {
                            let t = e.family === a.focused_family;
                            return (0, V.jsx)(
                              `ellipse`,
                              {
                                cx: e.x,
                                cy: e.y,
                                rx: e.rx,
                                ry: e.ry,
                                fill: U[e.family],
                                fillOpacity: t ? 0.2 : 0.08,
                                stroke: U[e.family],
                                strokeOpacity: t ? 0.95 : 0.32,
                                strokeWidth: t ? 2.5 : 1.5,
                              },
                              e.key,
                            );
                          }),
                          (0, V.jsx)(`circle`, {
                            cx: `320`,
                            cy: `255`,
                            r: `6`,
                            fill: `var(--learning-block-accent)`,
                          }),
                          (0, V.jsx)(h, {
                            path: `M 308 266 L 320 255 L 332 266`,
                            color: `var(--learning-block-accent)`,
                            strokeWidth: 2,
                          }),
                        ],
                      }),
                      (0, V.jsxs)(`div`, {
                        className: z.labels,
                        children: [
                          s
                            .filter((e) => e.family === a.focused_family)
                            .map((e) =>
                              (0, V.jsx)(
                                `span`,
                                {
                                  className: n(
                                    z.sectionLabel,
                                    `text-token-text-primary text-xs font-semibold`,
                                  ),
                                  style: {
                                    left: `${(e.x / 640) * 100}%`,
                                    top: `${(e.y / 286) * 100}%`,
                                    width: `${((e.rx * 2) / 640) * 100}%`,
                                  },
                                  children: r.formatMessage(H[e.key]),
                                },
                                e.key,
                              ),
                            ),
                          g
                            .filter((e) => e !== a.focused_family)
                            .map((e) =>
                              (0, V.jsx)(
                                `span`,
                                {
                                  className: n(
                                    z.familyRow,
                                    `text-token-text-tertiary text-xs font-semibold`,
                                  ),
                                  style: {
                                    left: `50%`,
                                    top: `${(K[e] / 286) * 100}%`,
                                    width: `60%`,
                                  },
                                  children: r.formatMessage(H[e]),
                                },
                                e,
                              ),
                            ),
                        ],
                      }),
                    ],
                  }),
                  (0, V.jsxs)(`div`, {
                    className: z.reference,
                    children: [
                      (0, V.jsxs)(`div`, {
                        className: z.referenceLine,
                        children: [
                          (0, V.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            children: r.formatMessage(H.conductor),
                          }),
                          (0, V.jsx)(`span`, {
                            className: `text-token-text-tertiary text-xs font-semibold`,
                            children: r.formatMessage(H.audience),
                          }),
                        ],
                      }),
                      (0, V.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: r.formatMessage(
                          a.tradition === `antiphonal`
                            ? H.antiphonalConsequence
                            : H.modernConsequence,
                        ),
                      }),
                    ],
                  }),
                  (0, V.jsxs)(`div`, {
                    className: z.comparisonWrap,
                    children: [
                      (0, V.jsx)(`span`, {
                        className: n(
                          z.comparisonHeading,
                          `text-token-text-tertiary text-xs font-semibold`,
                        ),
                        children: r.formatMessage(H.comparisonHeading),
                      }),
                      (0, V.jsx)(`div`, {
                        className: z.comparison,
                        children: _.map((e) => {
                          let t = e.family === a.focused_family;
                          return (0, V.jsxs)(
                            `div`,
                            {
                              className: z.familyCell,
                              style: { "--family-color": U[e.family] },
                              children: [
                                (0, V.jsx)(`span`, {
                                  className: n(
                                    `text-xs font-semibold`,
                                    t
                                      ? `text-token-text-primary`
                                      : `text-token-text-secondary`,
                                  ),
                                  children: r.formatMessage(H[e.family]),
                                }),
                                (0, V.jsxs)(`span`, {
                                  className: n(
                                    z.evidence,
                                    `text-token-text-tertiary text-xs`,
                                  ),
                                  children: [
                                    (0, V.jsx)(`span`, {
                                      className: z.meter,
                                      "aria-hidden": `true`,
                                      children: [1, 2, 3, 4].map((t) =>
                                        (0, V.jsx)(
                                          `span`,
                                          { "data-on": t <= e.projection },
                                          t,
                                        ),
                                      ),
                                    }),
                                    (0, V.jsx)(`span`, {
                                      children: r.formatMessage(H[e.distance]),
                                    }),
                                  ],
                                }),
                              ],
                            },
                            e.family,
                          );
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (X = ({ values: e, setValues: t }) => {
        let n = i(),
          r = y(e),
          a = p(g.map((e, t) => ({ value: t, label: n.formatMessage(H[e]) }))),
          o = p([
            { value: 0, label: n.formatMessage(H.modern) },
            { value: 1, label: n.formatMessage(H.antiphonal) },
          ]);
        return (0, V.jsx)(u, {
          screenReaderContent: n.formatMessage(H.instructions),
          children: (0, V.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: g.indexOf(r.focused_family),
                variable: n.formatMessage(H.familyControl),
                variableFormat: `text`,
                options: a,
                optionLabelFormat: `text`,
                ariaLabel: n.formatMessage(H.familyControl),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, focused_family: g[e] }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: +(r.tradition === `antiphonal`),
                variable: n.formatMessage(H.traditionControl),
                variableFormat: `text`,
                options: o,
                optionLabelFormat: `text`,
                ariaLabel: n.formatMessage(H.traditionControl),
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      tradition: e === 1 ? `antiphonal` : `modern`,
                    }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Z = {
        strings: `stringsCaption`,
        woodwinds: `woodwindsCaption`,
        brass: `brassCaption`,
        percussion: `percussionCaption`,
      }),
      (Q = ({ values: e }) => {
        let t = i(),
          n = y(e);
        return (0, V.jsx)(d, {
          reserveLines: 1,
          children: (0, V.jsx)(ee, {
            content: t.formatMessage(H[Z[n.focused_family]]),
          }),
        });
      }));
  }))();
}
$();
export { Q as Caption, X as Controls, Y as Visualization };
//# sourceMappingURL=visualization-f0d9b0670f23.js.map
