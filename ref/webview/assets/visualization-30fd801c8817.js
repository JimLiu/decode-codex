import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as y,
  i as b,
  n as x,
  o as S,
  r as C,
  s as w,
} from "./model-b729a24f3575.js";
var T, E;
function D() {
  return (D = e(() => {
    ((T = `_diagram_zuak8_2`), (E = { diagram: T }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (c(),
      a(),
      r(),
      l(),
      p(),
      h(),
      _(),
      S(),
      D(),
      (O = o()),
      (k = m([
        { value: 0, label: `1:1` },
        { value: 1, label: `1:N` },
        { value: 2, label: `M:N` },
      ])),
      (A = (e) =>
        e === `one-to-one` ? `1:1` : e === `one-to-many` ? `1:N` : `M:N`),
      (j = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.erDiagram.stage.identify`,
              defaultMessage: `Identify ER model`,
            })
          : t === 1
            ? e.formatMessage({
                id: `learningBlock.erDiagram.stage.entities`,
                defaultMessage: `Map entities`,
              })
            : e.formatMessage({
                id: `learningBlock.erDiagram.stage.relationship`,
                defaultMessage: `Map relationship`,
              })),
      (M = (e, t) => {
        let n = String(t.include_relationship_attribute),
          r = A(t.relationship_kind);
        return t.mappingStage === 0
          ? e.formatMessage(
              {
                id: `learningBlock.erDiagram.visualAria.identify`,
                defaultMessage: `ER model: Instructor and Course are joined by a {cardinality} teaches relationship. Their underlined keys are inst_id and course_id.{includeAttribute, select, true { The relationship attribute is assigned_on.} other {}}`,
              },
              { cardinality: r, includeAttribute: n },
            )
          : t.mappingStage === 1
            ? e.formatMessage(
                {
                  id: `learningBlock.erDiagram.visualAria.entities`,
                  defaultMessage: `Entity mapping for a {cardinality} teaches relationship: Instructor contains inst_id as its primary key and name; Course contains course_id as its primary key and title.{includeAttribute, select, true { The relationship attribute assigned_on has not been mapped yet.} other {}}`,
                },
                { cardinality: r, includeAttribute: n },
              )
            : t.relationship_kind === `many-to-many`
              ? e.formatMessage(
                  {
                    id: `learningBlock.erDiagram.visualAria.manyToMany`,
                    defaultMessage: `Many-to-many mapping: Teaches is a junction relation. inst_id and course_id are foreign keys and together form its composite primary key.{includeAttribute, select, true { assigned_on belongs to each association.} other {}}`,
                  },
                  { includeAttribute: n },
                )
              : t.relationship_kind === `one-to-one`
                ? e.formatMessage(
                    {
                      id: `learningBlock.erDiagram.visualAria.oneToOne`,
                      defaultMessage: `One-to-one mapping: Course contains inst_id as a unique foreign key referencing Instructor.{includeAttribute, select, true { assigned_on is stored with that relationship.} other {}} A unique reference on the other side can also be valid.`,
                    },
                    { includeAttribute: n },
                  )
                : e.formatMessage(
                    {
                      id: `learningBlock.erDiagram.visualAria.oneToMany`,
                      defaultMessage: `One-to-many mapping: the one-side inst_id is a foreign key in the many-side Course relation, where its value can repeat.{includeAttribute, select, true { assigned_on is stored with each teaching assignment.} other {}}`,
                    },
                    { includeAttribute: n },
                  );
      }),
      (N = ({ name: e, primaryKey: n, attribute: r, highlighted: i }) =>
        (0, O.jsxs)(`section`, {
          className: t(
            `border-token-border-light min-w-0 border px-2 py-1 text-center transition-colors motion-reduce:transition-none sm:px-4`,
            i && `border-[var(--learning-block-accent)]`,
          ),
          children: [
            (0, O.jsx)(`div`, {
              className: `text-token-text-primary text-xs font-semibold`,
              children: e,
            }),
            (0, O.jsx)(`div`, {
              className: `truncate text-xs font-semibold text-[var(--learning-block-color-primary)] underline underline-offset-2`,
              children: n,
            }),
            (0, O.jsx)(`div`, {
              className: `text-token-text-secondary truncate text-xs`,
              children: r,
            }),
          ],
        })),
      (P = ({ value: e }) =>
        (0, O.jsx)(`span`, {
          className: t(
            `inline-flex h-4 items-center px-1 text-xs font-semibold`,
            e === `PK` &&
              `bg-[var(--learning-block-color-primary)] text-token-bg-primary`,
            e === `FK` &&
              `bg-[var(--learning-block-accent)] text-token-bg-primary`,
            e === `PK/FK` &&
              `bg-[var(--learning-block-accent)] text-token-bg-primary`,
            e === `FK·UQ` &&
              `bg-[var(--learning-block-accent)] text-token-bg-primary`,
            e === `UNIQUE` &&
              `border border-[var(--learning-block-accent)] text-[var(--learning-block-accent)]`,
          ),
          children: e,
        })),
      (F = ({ table: e }) =>
        (0, O.jsxs)(`section`, {
          className: t(
            `min-w-0 border-y`,
            e.junction
              ? `col-span-2 border-[var(--learning-block-accent)]`
              : `border-token-border-light`,
          ),
          children: [
            (0, O.jsxs)(`div`, {
              className: `border-token-border-light flex h-5 items-center justify-between gap-1 border-b px-1.5 sm:px-2.5`,
              children: [
                (0, O.jsx)(`span`, {
                  className: `text-token-text-primary truncate text-xs font-semibold`,
                  children: e.name,
                }),
                e.compositeKey &&
                  (0, O.jsx)(`span`, {
                    className: `text-token-text-secondary truncate text-xs`,
                    children: (0, O.jsx)(n, {
                      id: `learningBlock.erDiagram.compositePk`,
                      defaultMessage: `PK pair`,
                    }),
                  }),
              ],
            }),
            (0, O.jsx)(`div`, {
              className: `py-0.5`,
              children: e.columns.map((e) =>
                (0, O.jsxs)(
                  `div`,
                  {
                    className: t(
                      `flex min-h-[18px] items-center justify-between gap-1 px-1.5 text-xs sm:px-2.5`,
                      e.mapped && `bg-[var(--learning-block-accent-surface)]`,
                    ),
                    children: [
                      (0, O.jsx)(`span`, {
                        className: t(
                          `min-w-0 truncate`,
                          e.mapped
                            ? `font-semibold text-[var(--learning-block-accent)]`
                            : `text-token-text-secondary`,
                        ),
                        children: e.name,
                      }),
                      (0, O.jsx)(`span`, {
                        className: `flex shrink-0 items-center gap-0.5`,
                        children:
                          e.badges.includes(`PK`) && e.badges.includes(`FK`)
                            ? (0, O.jsx)(P, { value: `PK/FK` })
                            : e.badges.includes(`FK`) &&
                                e.badges.includes(`UNIQUE`)
                              ? (0, O.jsx)(P, { value: `FK·UQ` })
                              : e.badges.map((e) =>
                                  (0, O.jsx)(P, { value: e }, e),
                                ),
                      }),
                    ],
                  },
                  e.name,
                ),
              ),
            }),
          ],
        })),
      (I = ({ values: e }) =>
        e.mappingStage === 0
          ? (0, O.jsx)(n, {
              id: `learningBlock.erDiagram.cue.identify`,
              defaultMessage: `1 · keys + cardinality`,
            })
          : e.mappingStage === 1
            ? (0, O.jsx)(n, {
                id: `learningBlock.erDiagram.cue.entities`,
                defaultMessage: `2 · entity keys → PKs`,
              })
            : e.relationship_kind === `many-to-many`
              ? (0, O.jsx)(n, {
                  id: `learningBlock.erDiagram.cue.manyToMany`,
                  defaultMessage: `3 · both keys → junction`,
                })
              : (0, O.jsx)(n, {
                  id: `learningBlock.erDiagram.cue.propagate`,
                  defaultMessage: `3 · inst_id → Course (FK)`,
                })),
      (L = () =>
        (0, O.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `h-3 min-w-2 flex-1`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 24 12`,
          children: (0, O.jsx)(v, {
            from: { x: 1, y: 6 },
            to: { x: 23, y: 6 },
          }),
        })),
      (R = () =>
        (0, O.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `size-4 shrink-0`,
          viewBox: `0 0 16 16`,
          children: (0, O.jsx)(v, {
            from: { x: 8, y: 2 },
            to: { x: 8, y: 14 },
            variant: `roundedArrowAccent`,
          }),
        })),
      (z = () =>
        (0, O.jsxs)(`span`, {
          "aria-hidden": `true`,
          className: `border-token-border-light flex h-5 w-4 shrink-0 flex-col gap-0.5 border px-0.5 py-1`,
          children: [
            (0, O.jsx)(`span`, {
              className: `h-0.5 w-full bg-[var(--learning-block-color-primary)]`,
            }),
            (0, O.jsx)(`span`, {
              className: `bg-token-border-light h-0.5 w-2/3`,
            }),
          ],
        })),
      (B = ({ mapped: e = !1, junction: n = !1 }) =>
        (0, O.jsxs)(`span`, {
          "aria-hidden": `true`,
          className: t(
            `flex h-5 min-w-0 flex-col gap-0.5 border-y px-0.5 py-0.5`,
            n
              ? `border-[var(--learning-block-accent)]`
              : `border-token-border-light`,
          ),
          children: [
            (0, O.jsx)(`span`, {
              className: `h-0.5 w-2/3 bg-[var(--learning-block-color-primary)]`,
            }),
            (0, O.jsx)(`span`, {
              className: `bg-token-border-light h-0.5 w-full`,
            }),
            e &&
              (0, O.jsx)(`span`, {
                className: `h-0.5 w-full bg-[var(--learning-block-accent)]`,
              }),
          ],
        })),
      (V = ({ values: e, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = w(e),
          [s, c] = y(o.relationship_kind),
          l = b(o),
          u = r === `thumbnail`,
          d = M(a, o);
        return u
          ? (0, O.jsx)(`div`, {
              "aria-label": d,
              className: `text-token-text-primary flex h-full w-full items-center justify-center overflow-hidden p-1`,
              role: `img`,
              children: (0, O.jsxs)(`div`, {
                className: `flex w-full max-w-[72px] flex-col items-stretch gap-0.5`,
                children: [
                  (0, O.jsxs)(`div`, {
                    className: `flex h-6 items-center gap-0.5`,
                    children: [
                      (0, O.jsx)(z, {}),
                      (0, O.jsx)(`span`, {
                        className: `h-px min-w-0 flex-1 bg-[var(--learning-block-color-primary)]`,
                      }),
                      (0, O.jsx)(`span`, {
                        className: `flex size-6 shrink-0 rotate-45 items-center justify-center border border-[var(--learning-block-color-primary)]`,
                        children: (0, O.jsx)(`span`, {
                          className: `-rotate-45 text-xs font-semibold text-[var(--learning-block-accent)]`,
                          children: A(o.relationship_kind),
                        }),
                      }),
                      (0, O.jsx)(`span`, {
                        className: `h-px min-w-0 flex-1 bg-[var(--learning-block-color-primary)]`,
                      }),
                      (0, O.jsx)(z, {}),
                    ],
                  }),
                  o.mappingStage > 0 &&
                    (0, O.jsxs)(O.Fragment, {
                      children: [
                        (0, O.jsx)(`div`, {
                          className: `flex h-2 items-center justify-center`,
                          children: (0, O.jsx)(`span`, {
                            className: `h-full w-px bg-[var(--learning-block-accent)]`,
                          }),
                        }),
                        (0, O.jsxs)(`div`, {
                          className: `grid grid-cols-2 gap-1`,
                          children: [
                            (0, O.jsx)(B, {}),
                            (0, O.jsx)(B, {
                              mapped:
                                o.mappingStage === 2 &&
                                o.relationship_kind !== `many-to-many`,
                            }),
                          ],
                        }),
                        o.mappingStage === 2 &&
                          o.relationship_kind === `many-to-many` &&
                          (0, O.jsx)(B, { junction: !0, mapped: !0 }),
                      ],
                    }),
                ],
              }),
            })
          : (0, O.jsxs)(`div`, {
              "aria-label": d,
              "data-learning-block-wide-width": `full`,
              className: t(
                `min-w-0`,
                `text-token-text-primary mx-auto flex h-[304px] w-full max-w-3xl flex-col justify-center px-6 pb-6`,
              ),
              role: `img`,
              children: [
                (0, O.jsxs)(`div`, {
                  className: t(
                    E.diagram,
                    `mx-auto grid w-full grid-cols-3 items-center gap-1 sm:gap-5`,
                  ),
                  children: [
                    (0, O.jsx)(N, {
                      attribute: `name`,
                      highlighted: o.mappingStage === 1,
                      name: `Instructor`,
                      primaryKey: `inst_id`,
                    }),
                    (0, O.jsxs)(`div`, {
                      className: `min-w-0 text-center`,
                      children: [
                        (0, O.jsxs)(`div`, {
                          className: `flex items-center gap-1`,
                          children: [
                            (0, O.jsx)(`span`, {
                              className: `text-xs font-semibold text-[var(--learning-block-accent)]`,
                              children: s,
                            }),
                            (0, O.jsx)(L, {}),
                            (0, O.jsx)(`span`, {
                              className: `flex size-12 shrink-0 rotate-45 items-center justify-center border border-[var(--learning-block-color-primary)]`,
                              children: (0, O.jsx)(`span`, {
                                className: `-rotate-45 text-xs font-semibold`,
                                children: `teaches`,
                              }),
                            }),
                            (0, O.jsx)(L, {}),
                            (0, O.jsx)(`span`, {
                              className: `text-xs font-semibold text-[var(--learning-block-accent)]`,
                              children: c,
                            }),
                          ],
                        }),
                        (0, O.jsx)(`div`, {
                          className: `text-token-text-secondary mt-0.5 flex h-5 items-center justify-center text-xs`,
                          children: o.include_relationship_attribute
                            ? (0, O.jsx)(`span`, {
                                className: `border-token-border-light rounded-full border px-2 leading-4`,
                                children: `assigned_on`,
                              })
                            : null,
                        }),
                      ],
                    }),
                    (0, O.jsx)(N, {
                      attribute: `title`,
                      highlighted: o.mappingStage === 1,
                      name: `Course`,
                      primaryKey: `course_id`,
                    }),
                  ],
                }),
                (0, O.jsxs)(`div`, {
                  className: `my-1 flex min-h-8 items-center justify-center gap-1 text-center text-xs leading-4 font-semibold text-[var(--learning-block-accent)]`,
                  children: [
                    (0, O.jsx)(R, {}),
                    (0, O.jsx)(`span`, {
                      className: `min-w-0 whitespace-normal`,
                      children: (0, O.jsx)(I, { values: o }),
                    }),
                    (0, O.jsx)(R, {}),
                  ],
                }),
                l.length === 0
                  ? (0, O.jsx)(`div`, {
                      className: `border-token-border-light text-token-text-tertiary flex min-h-[132px] items-center justify-center border-y border-dashed text-center text-xs`,
                      children: (0, O.jsx)(n, {
                        id: `learningBlock.erDiagram.schemaPending`,
                        defaultMessage: `Advance to map the entities`,
                      }),
                    })
                  : (0, O.jsx)(`div`, {
                      className: `grid min-h-[132px] grid-cols-2 content-start gap-x-2 gap-y-1.5 sm:gap-x-5`,
                      children: l.map((e) =>
                        (0, O.jsx)(F, { table: e }, e.name),
                      ),
                    }),
              ],
            });
      }),
      (H = ({ setValues: e, values: t }) => {
        "use forget";
        let r = i(),
          a = w(t);
        return (0, O.jsx)(d, {
          screenReaderContent: (0, O.jsx)(n, {
            id: `learningBlock.erDiagram.controlsDescription`,
            defaultMessage: `Choose a relationship cardinality and move through the three ER-to-relational mapping stages.`,
          }),
          children: (0, O.jsx)(g, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.erDiagram.stageAria`,
                  defaultMessage: `ER mapping stage`,
                }),
                ariaValueText: j(r, a.mappingStage),
                min: 0,
                max: 2,
                step: 1,
                value: a.mappingStage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                onChange: (t) => {
                  e(
                    (e) =>
                      w({ ...e, mappingStage: t <= 0 ? 0 : t >= 2 ? 2 : 1 }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.erDiagram.cardinalityAria`,
                  defaultMessage: `Relationship cardinality`,
                }),
                ariaValueText: A(a.relationship_kind),
                min: 0,
                max: 2,
                step: 1,
                value: Math.max(0, C.indexOf(a.relationship_kind)),
                options: k,
                onChange: (t) => {
                  e(
                    (e) => ({ ...e, relationship_kind: C[t] ?? x }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        "use forget";
        let t = w(e),
          r =
            t.mappingStage === 0
              ? (0, O.jsx)(n, {
                  id: `learningBlock.erDiagram.captionTitle.identify`,
                  defaultMessage: `Identify the ER model`,
                })
              : t.mappingStage === 1
                ? (0, O.jsx)(n, {
                    id: `learningBlock.erDiagram.captionTitle.entities`,
                    defaultMessage: `Map the entities`,
                  })
                : (0, O.jsx)(n, {
                    id: `learningBlock.erDiagram.captionTitle.relationship`,
                    defaultMessage: `Map the relationship`,
                  }),
          i =
            t.mappingStage === 0
              ? (0, O.jsx)(n, {
                  id: `learningBlock.erDiagram.caption.identify`,
                  defaultMessage: `Instructor and Course keys are underlined; the markers show a {kind} relationship.`,
                  values: { kind: A(t.relationship_kind) },
                })
              : t.mappingStage === 1
                ? (0, O.jsx)(n, {
                    id: `learningBlock.erDiagram.caption.entities`,
                    defaultMessage: `Each entity becomes a relation; its key becomes the PK and its simple attribute becomes a column.`,
                  })
                : t.relationship_kind === `many-to-many`
                  ? (0, O.jsx)(n, {
                      id: `learningBlock.erDiagram.caption.manyToMany`,
                      defaultMessage: `Teaches is the junction: both PK/FKs form its composite PK{includeAttribute, select, true {, with assigned_on for each association} other {}}.`,
                      values: {
                        includeAttribute: String(
                          t.include_relationship_attribute,
                        ),
                      },
                    })
                  : t.relationship_kind === `one-to-one`
                    ? (0, O.jsx)(n, {
                        id: `learningBlock.erDiagram.caption.oneToOne`,
                        defaultMessage: `Course stores inst_id as a unique FK{includeAttribute, select, true { with assigned_on} other {}}; either side can hold the unique reference.`,
                        values: {
                          includeAttribute: String(
                            t.include_relationship_attribute,
                          ),
                        },
                      })
                    : (0, O.jsx)(n, {
                        id: `learningBlock.erDiagram.caption.oneToMany`,
                        defaultMessage: `Course stores the one-side inst_id as an FK that can repeat{includeAttribute, select, true {, with assigned_on for each assignment} other {}}.`,
                        values: {
                          includeAttribute: String(
                            t.include_relationship_attribute,
                          ),
                        },
                      });
        return (0, O.jsxs)(f, {
          children: [
            (0, O.jsx)(u, { variant: `title`, children: r }),
            (0, O.jsx)(u, { children: i }),
          ],
        });
      }));
  }))();
}
W();
export {
  U as ErDiagramCaption,
  H as ErDiagramControls,
  V as ErDiagramVisualization,
};
//# sourceMappingURL=visualization-30fd801c8817.js.map
