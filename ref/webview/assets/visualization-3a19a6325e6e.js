import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
var v;
function y() {
  return (y = e(() => {
    v = (e) => {
      let t = e.lactose_present === !0,
        n = e.glucose_present === !0,
        r = !t,
        i = !n;
      return {
        lactosePresent: t,
        glucosePresent: n,
        capBound: i,
        repressorBound: r,
        transcription: r ? `off` : i ? `high` : `basal`,
      };
    };
  }))();
}
var b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (n(),
      a(),
      l(),
      f(),
      m(),
      g(),
      y(),
      (b = i()),
      (x = t({
        lactose: {
          id: `learningBlock.lacOperon.lactose`,
          defaultMessage: `Lactose`,
        },
        glucose: {
          id: `learningBlock.lacOperon.glucose`,
          defaultMessage: `Glucose`,
        },
        absent: {
          id: `learningBlock.lacOperon.absent`,
          defaultMessage: `Absent`,
        },
        present: {
          id: `learningBlock.lacOperon.present`,
          defaultMessage: `Present`,
        },
        transcriptionOff: {
          id: `learningBlock.lacOperon.transcriptionOff`,
          defaultMessage: `Transcription off`,
        },
        transcriptionBasal: {
          id: `learningBlock.lacOperon.transcriptionBasal`,
          defaultMessage: `Basal transcription`,
        },
        transcriptionHigh: {
          id: `learningBlock.lacOperon.transcriptionHigh`,
          defaultMessage: `High transcription`,
        },
        campLow: {
          id: `learningBlock.lacOperon.campLow`,
          defaultMessage: `cAMP low`,
        },
        campHigh: {
          id: `learningBlock.lacOperon.campHigh`,
          defaultMessage: `cAMP high`,
        },
        capUnbound: {
          id: `learningBlock.lacOperon.capUnbound`,
          defaultMessage: `CAP`,
        },
        capBound: {
          id: `learningBlock.lacOperon.capBound`,
          defaultMessage: `CAP-cAMP`,
        },
        rnaPolymerase: {
          id: `learningBlock.lacOperon.rnaPolymerase`,
          defaultMessage: `RNA pol`,
        },
        lacI: { id: `learningBlock.lacOperon.lacI`, defaultMessage: `LacI` },
        allolactose: {
          id: `learningBlock.lacOperon.allolactose`,
          defaultMessage: `allolactose`,
        },
        capSite: {
          id: `learningBlock.lacOperon.capSite`,
          defaultMessage: `CAP site`,
        },
        promoter: {
          id: `learningBlock.lacOperon.promoter`,
          defaultMessage: `Promoter`,
        },
        operator: {
          id: `learningBlock.lacOperon.operator`,
          defaultMessage: `Operator`,
        },
        blocked: {
          id: `learningBlock.lacOperon.blocked`,
          defaultMessage: `blocked by LacI`,
        },
        mrna: {
          id: `learningBlock.lacOperon.mrna`,
          defaultMessage: `lacZYA mRNA`,
        },
        proteins: {
          id: `learningBlock.lacOperon.proteins`,
          defaultMessage: `lactose-use proteins`,
        },
        offCaption: {
          id: `learningBlock.lacOperon.offCaption`,
          defaultMessage: `LacI blocks the operator, so RNA polymerase cannot transcribe lacZYA`,
        },
        basalCaption: {
          id: `learningBlock.lacOperon.basalCaption`,
          defaultMessage: `Allolactose releases LacI; low cAMP leaves transcription basal`,
        },
        highCaption: {
          id: `learningBlock.lacOperon.highCaption`,
          defaultMessage: `Allolactose releases LacI; CAP-cAMP raises lacZYA transcription`,
        },
        ariaOff: {
          id: `learningBlock.lacOperon.ariaOff`,
          defaultMessage: `Lac operon diagram. Lactose is absent, LacI is bound to the operator, and transcription is off. {capState}`,
        },
        ariaBasal: {
          id: `learningBlock.lacOperon.ariaBasal`,
          defaultMessage: `Lac operon diagram. Lactose and glucose are present. Allolactose releases LacI, CAP is unbound, and lacZYA transcription is basal.`,
        },
        ariaHigh: {
          id: `learningBlock.lacOperon.ariaHigh`,
          defaultMessage: `Lac operon diagram. Lactose is present and glucose is absent. Allolactose releases LacI, CAP-cAMP is bound, and lacZYA transcription is high.`,
        },
        capOffAria: {
          id: `learningBlock.lacOperon.capOffAria`,
          defaultMessage: `Glucose is present, cAMP is low, and CAP is unbound.`,
        },
        capOnAria: {
          id: `learningBlock.lacOperon.capOnAria`,
          defaultMessage: `Glucose is absent, cAMP is high, and CAP-cAMP is bound, but it cannot override LacI.`,
        },
      })),
      (S = u([
        { value: 0, label: `Absent` },
        { value: 1, label: `Present` },
      ])),
      (C = u([
        { value: 1, label: `Present` },
        { value: 0, label: `Absent` },
      ])),
      (w = {
        accent: `var(--learning-block-accent)`,
        accentSurface: `var(--learning-block-accent-surface)`,
        primary: `var(--learning-block-color-primary)`,
        secondary: `var(--learning-block-color-secondary)`,
        companion: `var(--learning-block-color-companion)`,
        surface: `var(--learning-block-visualization-surface, var(--bg-primary))`,
      }),
      (T = (e) =>
        e === `off`
          ? x.transcriptionOff
          : e === `basal`
            ? x.transcriptionBasal
            : x.transcriptionHigh),
      (E = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = v(e),
          a = t === `thumbnail`,
          o = i.transcription === `high` ? w.secondary : w.primary,
          s =
            i.transcription === `off`
              ? n.formatMessage(x.ariaOff, {
                  capState: n.formatMessage(
                    i.capBound ? x.capOnAria : x.capOffAria,
                  ),
                })
              : n.formatMessage(
                  i.transcription === `basal` ? x.ariaBasal : x.ariaHigh,
                );
        return a
          ? (0, b.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `text-token-text-primary flex h-full min-h-[72px] w-full flex-col justify-center gap-1 px-2 py-1`,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `flex h-4 items-end gap-1`,
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `size-3 shrink-0 rounded-full border-2`,
                      style: {
                        borderColor: i.capBound
                          ? w.companion
                          : `var(--border-light)`,
                        borderStyle: i.capBound ? `solid` : `dashed`,
                        background: i.capBound
                          ? w.accentSurface
                          : `transparent`,
                      },
                    }),
                    (0, b.jsx)(`span`, {
                      className: `h-3 w-4 shrink-0 rounded-full border-2`,
                      style: { borderColor: w.primary },
                    }),
                    (0, b.jsx)(`span`, {
                      className: `size-3 shrink-0 rounded-sm border-2`,
                      style: {
                        borderColor: w.accent,
                        background: i.repressorBound
                          ? w.accentSurface
                          : `transparent`,
                        transform: i.repressorBound
                          ? `translateY(0)`
                          : `translateY(-5px)`,
                      },
                    }),
                  ],
                }),
                (0, b.jsx)(`div`, {
                  className: `flex h-4 rounded-full`,
                  children: [
                    w.companion,
                    w.secondary,
                    w.accent,
                    w.primary,
                    w.primary,
                    w.primary,
                  ].map((e, t) =>
                    (0, b.jsx)(
                      `span`,
                      {
                        className: `h-full flex-1`,
                        style: {
                          background: e,
                          opacity: t < 3 ? 0.5 : 0.82,
                          borderInlineEnd:
                            t < 5 ? `1px solid ${w.surface}` : void 0,
                        },
                      },
                      t,
                    ),
                  ),
                }),
                (0, b.jsx)(`svg`, {
                  "aria-hidden": `true`,
                  className: `h-4 w-full`,
                  viewBox: `0 0 64 16`,
                  children: i.repressorBound
                    ? (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(h, {
                            from: { x: 10, y: 8 },
                            to: { x: 31, y: 8 },
                            variant: `guideDashed`,
                            color: `var(--text-secondary)`,
                            opacity: 0.75,
                          }),
                          (0, b.jsx)(h, {
                            from: { x: 32, y: 3 },
                            to: { x: 32, y: 13 },
                            variant: `solidAccent`,
                          }),
                        ],
                      })
                    : (0, b.jsx)(_, {
                        anchor: { x: 8, y: 8 },
                        toward: { x: 64, y: 8 },
                        size: i.transcription === `high` ? 1 : 0.45,
                        strokeWidth: i.transcription === `high` ? 3 : 2,
                        color: o,
                      }),
                }),
              ],
            })
          : (0, b.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              "data-learning-block-wide-width": `full`,
              className: `text-token-text-primary mx-auto flex h-[252px] w-full max-w-[700px] flex-col px-6 pb-5`,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `flex min-h-5 items-start justify-between gap-3`,
                  children: [
                    (0, b.jsx)(`span`, {
                      className: `min-w-0 text-xs font-semibold [overflow-wrap:anywhere]`,
                      style: {
                        color:
                          i.transcription === `off`
                            ? `var(--text-secondary)`
                            : o,
                      },
                      children: n.formatMessage(T(i.transcription)),
                    }),
                    (0, b.jsx)(`span`, {
                      className: `text-token-text-secondary shrink-0 text-right text-xs`,
                      children: n.formatMessage(
                        i.capBound ? x.campHigh : x.campLow,
                      ),
                    }),
                  ],
                }),
                (0, b.jsxs)(`div`, {
                  className: `mt-2 flex min-h-[70px] flex-col justify-end gap-1.5`,
                  children: [
                    (0, b.jsxs)(`div`, {
                      className: `flex min-w-0 flex-wrap items-center gap-1.5`,
                      children: [
                        (0, b.jsx)(`span`, {
                          className: `max-w-full rounded-full border px-2 py-1 text-center text-xs font-semibold [overflow-wrap:anywhere]`,
                          style: {
                            borderColor: i.capBound
                              ? w.companion
                              : `var(--border-light)`,
                            borderStyle: i.capBound ? `solid` : `dashed`,
                            color: i.capBound
                              ? w.companion
                              : `var(--text-tertiary)`,
                            background: i.capBound
                              ? w.accentSurface
                              : `transparent`,
                          },
                          children: n.formatMessage(
                            i.capBound ? x.capBound : x.capUnbound,
                          ),
                        }),
                        (0, b.jsx)(`span`, {
                          className: `max-w-full rounded-full border px-2 py-1 text-center text-xs font-semibold [overflow-wrap:anywhere]`,
                          style: {
                            borderColor: w.primary,
                            color: w.primary,
                            background: w.surface,
                            opacity: i.transcription === `basal` ? 0.8 : 1,
                          },
                          children: n.formatMessage(x.rnaPolymerase),
                        }),
                      ],
                    }),
                    (0, b.jsx)(`div`, {
                      className: `flex min-w-0 items-center gap-1.5 ${i.repressorBound ? `justify-center` : `justify-end`}`,
                      children: i.repressorBound
                        ? (0, b.jsx)(`span`, {
                            className: `rounded-md border-2 px-2 py-1 text-center text-xs font-semibold`,
                            style: {
                              borderColor: w.accent,
                              color: w.accent,
                              background: w.accentSurface,
                            },
                            children: n.formatMessage(x.lacI),
                          })
                        : (0, b.jsxs)(b.Fragment, {
                            children: [
                              (0, b.jsx)(`span`, {
                                className: `shrink-0 rounded-md border px-2 py-1 text-xs font-semibold`,
                                style: {
                                  borderColor: w.accent,
                                  color: w.accent,
                                },
                                children: n.formatMessage(x.lacI),
                              }),
                              (0, b.jsx)(`span`, {
                                className: `text-token-text-tertiary shrink-0 text-xs`,
                                children: `+`,
                              }),
                              (0, b.jsx)(`span`, {
                                className: `min-w-0 rounded-full border px-2 py-1 text-center text-xs [overflow-wrap:anywhere]`,
                                style: {
                                  borderColor: w.accent,
                                  color: w.accent,
                                  background: w.accentSurface,
                                },
                                children: n.formatMessage(x.allolactose),
                              }),
                            ],
                          }),
                    }),
                  ],
                }),
                (0, b.jsx)(`div`, {
                  className: `mt-1.5 grid min-h-[58px] rounded-xl border`,
                  style: {
                    gridTemplateColumns: `1.1fr 1.8fr 1.8fr .83fr .83fr .83fr`,
                    borderColor: `var(--border-light)`,
                  },
                  children: [
                    [n.formatMessage(x.capSite), w.companion],
                    [n.formatMessage(x.promoter), w.secondary],
                    [n.formatMessage(x.operator), w.accent],
                    [`lacZ`, w.primary],
                    [`lacY`, w.primary],
                    [`lacA`, w.primary],
                  ].map(([e, t], n) =>
                    (0, b.jsx)(
                      `div`,
                      {
                        className: `flex min-w-0 items-center justify-center px-0.5 py-1 text-center text-xs leading-4 font-semibold`,
                        style: {
                          color: t,
                          background:
                            (n === 0 && i.capBound) ||
                            (n === 2 && i.repressorBound)
                              ? w.accentSurface
                              : `var(--bg-secondary)`,
                          borderInlineEnd:
                            n < 5 ? `2px solid ${w.surface}` : void 0,
                        },
                        children: (0, b.jsx)(`span`, {
                          className: `min-w-0 [overflow-wrap:normal]`,
                          children: e,
                        }),
                      },
                      e,
                    ),
                  ),
                }),
                (0, b.jsxs)(`div`, {
                  className: `mt-1.5 flex min-h-0 flex-1 flex-col`,
                  children: [
                    (0, b.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      className: `h-6 w-full shrink-0`,
                      viewBox: `0 0 600 24`,
                      preserveAspectRatio: `none`,
                      children:
                        i.transcription === `off`
                          ? (0, b.jsxs)(b.Fragment, {
                              children: [
                                (0, b.jsx)(h, {
                                  from: { x: 102, y: 12 },
                                  to: { x: 302, y: 12 },
                                  variant: `guideDashed`,
                                  color: `var(--text-secondary)`,
                                  opacity: 0.72,
                                }),
                                (0, b.jsx)(h, {
                                  from: { x: 304, y: 4 },
                                  to: { x: 304, y: 20 },
                                  variant: `solidAccent`,
                                }),
                              ],
                            })
                          : (0, b.jsx)(_, {
                              anchor: { x: 113, y: 14 },
                              toward: { x: 600, y: 14 },
                              size: i.transcription === `high` ? 1 : 0.58,
                              strokeWidth: i.transcription === `high` ? 4 : 2,
                              color: o,
                            }),
                    }),
                    (0, b.jsxs)(`div`, {
                      className: `flex min-w-0 items-start justify-between gap-3`,
                      children: [
                        (0, b.jsx)(`span`, {
                          className: `min-w-0 text-xs font-semibold [overflow-wrap:anywhere]`,
                          style: {
                            color: i.transcription === `off` ? w.accent : o,
                          },
                          children: n.formatMessage(
                            i.transcription === `off` ? x.blocked : x.mrna,
                          ),
                        }),
                        i.transcription === `off`
                          ? null
                          : (0, b.jsx)(`span`, {
                              className: `text-token-text-secondary min-w-0 text-right text-xs [overflow-wrap:anywhere]`,
                              children: n.formatMessage(x.proteins),
                            }),
                      ],
                    }),
                    i.transcription === `off`
                      ? null
                      : (0, b.jsx)(`div`, {
                          className: `mt-1 flex gap-1`,
                          children: Array.from(
                            { length: i.transcription === `high` ? 8 : 3 },
                            (e, t) =>
                              (0, b.jsx)(
                                `span`,
                                {
                                  className: `h-1.5 flex-1 rounded-full`,
                                  style: {
                                    background: o,
                                    opacity:
                                      i.transcription === `high` ? 0.85 : 0.55,
                                  },
                                },
                                t,
                              ),
                          ),
                        }),
                  ],
                }),
              ],
            });
      }),
      (D = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e),
          a = S.map((e) => ({
            ...e,
            label: n.formatMessage(e.value === 1 ? x.present : x.absent),
          })),
          o = C.map((e) => ({
            ...e,
            label: n.formatMessage(e.value === 1 ? x.present : x.absent),
          }));
        return (0, b.jsx)(s, {
          children: (0, b.jsx)(p, {
            inputs: [
              d(`lactose_present`, { min: 0, max: 1, step: 1 }, e, t, {
                variable: n.formatMessage(x.lactose),
                variableFormat: `text`,
                options: a,
                optionLabelFormat: `text`,
                value: +!!i.lactosePresent,
                mapValue: (e) => e === 1,
                ariaLabel: n.formatMessage(x.lactose),
              }),
              d(`glucose_present`, { min: 0, max: 1, step: 1 }, e, t, {
                variable: n.formatMessage(x.glucose),
                variableFormat: `text`,
                options: o,
                optionLabelFormat: `text`,
                value: +!!i.glucosePresent,
                mapValue: (e) => e === 1,
                ariaLabel: n.formatMessage(x.glucose),
              }),
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        let t = r(),
          { transcription: n } = v(e);
        return (0, b.jsx)(c, {
          reserveLines: 2,
          children: (0, b.jsx)(o, {
            children: t.formatMessage(
              n === `off`
                ? x.offCaption
                : n === `basal`
                  ? x.basalCaption
                  : x.highCaption,
            ),
          }),
        });
      }));
  }))();
}
k();
export { O as Caption, D as Controls, E as Visualization };
//# sourceMappingURL=visualization-3a19a6325e6e.js.map
