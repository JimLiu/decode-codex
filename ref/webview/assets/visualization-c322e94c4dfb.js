import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-f92e3f01a456.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (s(),
      r(),
      c(),
      f(),
      g(),
      m(),
      x(),
      (T = a()),
      (E = t({
        normal: {
          id: `learningBlock.raasAndAdh.condition.normal`,
          defaultMessage: `Normal`,
        },
        volumeLoss: {
          id: `learningBlock.raasAndAdh.condition.volumeLoss`,
          defaultMessage: `Volume loss`,
        },
        osmolality: {
          id: `learningBlock.raasAndAdh.condition.osmolality`,
          defaultMessage: `High osmolality`,
        },
        trigger: {
          id: `learningBlock.raasAndAdh.stage.trigger`,
          defaultMessage: `Trigger`,
        },
        cascade: {
          id: `learningBlock.raasAndAdh.stage.cascade`,
          defaultMessage: `Enzymatic cascade`,
        },
        effectors: {
          id: `learningBlock.raasAndAdh.stage.effectors`,
          defaultMessage: `Hormonal effectors`,
        },
        restored: {
          id: `learningBlock.raasAndAdh.stage.restored`,
          defaultMessage: `Restored homeostasis`,
        },
      })),
      (D = {
        accent: `var(--learning-block-accent)`,
        primary: `var(--learning-block-color-primary)`,
        companion: `var(--learning-block-color-companion)`,
        secondary: `var(--learning-block-color-secondary)`,
        inactive: `var(--text-secondary)`,
        border: `var(--border-heavy)`,
        surface: `var(--learning-block-accent-surface)`,
      }),
      (O = (e, t) =>
        t.formatMessage(
          e === 0
            ? E.trigger
            : e === 1
              ? E.cascade
              : e === 2
                ? E.effectors
                : E.restored,
        )),
      (k = (e, t) =>
        e.stage === 0
          ? e.volumeLoss
            ? t.formatMessage({
                id: `learningBlock.raasAndAdh.caption.triggerVolume`,
                defaultMessage: `Low perfusion, low distal NaCl, and sympathetic input release juxtaglomerular renin.`,
              })
            : e.osmotic
              ? t.formatMessage({
                  id: `learningBlock.raasAndAdh.caption.triggerOsmotic`,
                  defaultMessage: `High osmolality signals a water deficit and stimulates ADH.`,
                })
              : t.formatMessage({
                  id: `learningBlock.raasAndAdh.caption.triggerNormal`,
                  defaultMessage: `Normal perfusion and osmolality keep renin and ADH drive low.`,
                })
          : e.stage === 1
            ? e.volumeLoss
              ? t.formatMessage({
                  id: `learningBlock.raasAndAdh.caption.cascadeVolume`,
                  defaultMessage: `Renin cleaves liver angiotensinogen to Ang I; ACE forms Ang II.`,
                })
              : t.formatMessage({
                  id: `learningBlock.raasAndAdh.caption.cascadeInactive`,
                  defaultMessage: `Without volume loss, the renin-to-Ang-II cascade stays low.`,
                })
            : e.stage === 2
              ? e.volumeLoss
                ? t.formatMessage({
                    id: `learningBlock.raasAndAdh.caption.effectorsVolume`,
                    defaultMessage: `Ang II constricts arterioles; aldosterone retains Na+ and excretes K+; ADH retains water.`,
                  })
                : e.osmotic
                  ? t.formatMessage({
                      id: `learningBlock.raasAndAdh.caption.effectorsOsmotic`,
                      defaultMessage: `ADH increases water reabsorption and concentrates urine; RAAS stays low.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.raasAndAdh.caption.effectorsNormal`,
                      defaultMessage: `With normal inputs, vasoconstriction, aldosterone, and ADH stay low.`,
                    })
              : e.volumeLoss
                ? t.formatMessage({
                    id: `learningBlock.raasAndAdh.caption.restoredVolume`,
                    defaultMessage: `Resistance and blood volume restore pressure, reducing renin and ADH drive.`,
                  })
                : e.osmotic
                  ? t.formatMessage({
                      id: `learningBlock.raasAndAdh.caption.restoredOsmotic`,
                      defaultMessage: `Water retention restores osmolality and reduces ADH drive; RAAS stays low.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.raasAndAdh.caption.restoredNormal`,
                      defaultMessage: `Stable volume, resistance, and osmolality keep hormonal drive low.`,
                    })),
      (A = ({ title: e, detail: t, active: n, tone: r = `primary` }) =>
        (0, T.jsxs)(`div`, {
          className: `flex h-full min-w-0 flex-1 flex-col items-center justify-center rounded-lg border px-1 py-0.5 text-center transition-colors duration-150`,
          style: {
            borderColor: n ? D[r] : D.border,
            backgroundColor: n ? D.surface : `transparent`,
          },
          children: [
            (0, T.jsx)(`span`, {
              className: `text-xs leading-4 font-semibold`,
              style: { color: n ? D[r] : D.inactive },
              children: e,
            }),
            t && n
              ? (0, T.jsx)(`span`, {
                  className: `text-xs leading-4`,
                  style: { color: D.inactive },
                  children: t,
                })
              : null,
          ],
        })),
      (j = ({ from: e, to: t, active: n, tone: r = `primary` }) =>
        (0, T.jsx)(h, {
          from: e,
          to: t,
          variant: `roundedArrowAccent`,
          color: n ? D[r] : D.inactive,
          strokeWidth: n ? 2 : 1.4,
          opacity: n ? 0.95 : 0.7,
        })),
      (M = ({ active: e }) =>
        (0, T.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `h-3 w-3 shrink-0 sm:w-5`,
          viewBox: `0 0 20 12`,
          preserveAspectRatio: `none`,
          children: (0, T.jsx)(j, {
            from: { x: 0, y: 6 },
            to: { x: 18, y: 6 },
            active: e,
          }),
        })),
      (N = ({ children: e, height: t }) =>
        (0, T.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `w-full shrink-0`,
          style: { height: t },
          viewBox: `0 0 264 ${t}`,
          preserveAspectRatio: `none`,
          children: e,
        })),
      (P = ({ state: e, aria: t }) =>
        (0, T.jsx)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
          children: (0, T.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `h-full max-h-[72px] w-full max-w-[72px]`,
            viewBox: `0 0 72 72`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, T.jsx)(`rect`, {
                x: 6,
                y: 5,
                width: 24,
                height: 7,
                rx: 3.5,
                fill: e.volumeLoss ? D.primary : D.border,
              }),
              (0, T.jsx)(`rect`, {
                x: 42,
                y: 5,
                width: 24,
                height: 7,
                rx: 3.5,
                fill: e.osmotic ? D.secondary : D.border,
              }),
              (0, T.jsx)(j, {
                from: { x: 18, y: 13 },
                to: { x: 11, y: 22 },
                active: e.volumeLoss,
                tone: `primary`,
              }),
              (0, T.jsx)(j, {
                from: { x: 11, y: 27 },
                to: { x: 43, y: 27 },
                active: e.cascade,
                tone: `primary`,
              }),
              [12, 22, 32, 42].map((t) =>
                (0, T.jsx)(
                  `circle`,
                  {
                    cx: t,
                    cy: 27,
                    r: 2.5,
                    fill: e.cascade ? D.primary : D.border,
                  },
                  t,
                ),
              ),
              (0, T.jsx)(j, {
                from: { x: 44, y: 30 },
                to: { x: 13, y: 43 },
                active: e.constriction,
                tone: `primary`,
              }),
              (0, T.jsx)(j, {
                from: { x: 44, y: 30 },
                to: { x: 36, y: 43 },
                active: e.aldosterone,
                tone: `companion`,
              }),
              (0, T.jsx)(j, {
                from: { x: 44, y: 30 },
                to: { x: 59, y: 43 },
                active: e.adh && e.volumeLoss,
                tone: `secondary`,
              }),
              (0, T.jsx)(_, {
                path: `M 54 13 C 66 19, 68 33, 61 42`,
                endTangent: { from: { x: 68, y: 33 }, to: { x: 61, y: 42 } },
                variant: `roundedArrowAccent`,
                color: e.osmotic ? D.secondary : D.inactive,
                strokeWidth: e.osmotic ? 2 : 1.4,
                opacity: e.osmotic ? 0.95 : 0.7,
              }),
              (0, T.jsx)(`circle`, {
                cx: 12,
                cy: 46,
                r: 3.5,
                fill: e.constriction ? D.primary : D.border,
              }),
              (0, T.jsx)(`circle`, {
                cx: 36,
                cy: 46,
                r: 3.5,
                fill: e.aldosterone ? D.companion : D.border,
              }),
              (0, T.jsx)(`circle`, {
                cx: 60,
                cy: 46,
                r: 3.5,
                fill: e.adh ? D.secondary : D.border,
              }),
              (0, T.jsx)(j, {
                from: { x: 12, y: 50 },
                to: { x: 31, y: 62 },
                active: e.pressure,
                tone: `primary`,
              }),
              (0, T.jsx)(j, {
                from: { x: 36, y: 50 },
                to: { x: 36, y: 62 },
                active: e.volume,
                tone: `companion`,
              }),
              (0, T.jsx)(j, {
                from: { x: 60, y: 50 },
                to: { x: 41, y: 62 },
                active: e.volume || e.waterBalance,
                tone: `secondary`,
              }),
              (0, T.jsx)(`rect`, {
                x: 25,
                y: 64,
                width: 22,
                height: 6,
                rx: 3,
                fill: e.feedback ? D.accent : D.border,
              }),
            ],
          }),
        })),
      (F = ({ values: e, presentationMode: t = `standard` }) => {
        let n = i(),
          r = S(e),
          a = n.formatMessage(
            {
              id: `learningBlock.raasAndAdh.visual.aria`,
              defaultMessage: `RAAS and ADH flowchart, {condition}, {stage}. {pathway}`,
            },
            {
              condition:
                r.initial_condition === `normal`
                  ? n.formatMessage(E.normal)
                  : r.volumeLoss
                    ? n.formatMessage(E.volumeLoss)
                    : n.formatMessage(E.osmolality),
              stage: O(r.stage, n),
              pathway: k(r, n),
            },
          );
        return t === `thumbnail`
          ? (0, T.jsx)(P, { state: r, aria: a })
          : (0, T.jsx)(`div`, {
              role: `img`,
              "aria-label": a,
              "data-learning-block-wide-width": `42rem`,
              className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-4`,
              style: { height: 308 },
              children: (0, T.jsxs)(`div`, {
                className: `relative h-[276px] w-full max-w-[624px]`,
                children: [
                  (0, T.jsxs)(`svg`, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute inset-0 h-full w-full`,
                    viewBox: `0 0 288 276`,
                    preserveAspectRatio: `none`,
                    children: [
                      (0, T.jsx)(_, {
                        path: `M 267 45 C 281 58, 281 91, 276 99 L 251 110`,
                        endTangent: {
                          from: { x: 276, y: 99 },
                          to: { x: 251, y: 110 },
                        },
                        variant: `roundedArrowAccent`,
                        color: r.osmotic ? D.secondary : D.inactive,
                        strokeWidth: r.osmotic ? 2 : 1.4,
                        opacity: r.osmotic ? 0.95 : 0.7,
                      }),
                      r.feedback && r.volumeLoss
                        ? (0, T.jsx)(_, {
                            path: `M 60 256 L 2 256 L 2 24 L 12 24`,
                            endTangent: {
                              from: { x: 2, y: 24 },
                              to: { x: 12, y: 24 },
                            },
                            variant: `roundedArrowAccent`,
                            color: D.accent,
                            strokeWidth: 1.8,
                            dashArray: `5 4`,
                            opacity: 0.9,
                          })
                        : null,
                      r.feedback && r.osmotic
                        ? (0, T.jsx)(_, {
                            path: `M 276 214 L 287 214 L 287 24 L 276 24`,
                            endTangent: {
                              from: { x: 287, y: 24 },
                              to: { x: 276, y: 24 },
                            },
                            variant: `roundedArrowAccent`,
                            color: D.accent,
                            strokeWidth: 1.8,
                            dashArray: `5 4`,
                            opacity: 0.9,
                          })
                        : null,
                    ],
                  }),
                  (0, T.jsxs)(`div`, {
                    className: `relative flex h-full flex-col px-2`,
                    children: [
                      (0, T.jsxs)(`div`, {
                        className: `flex h-12 shrink-0 gap-2`,
                        children: [
                          (0, T.jsx)(A, {
                            active: r.volumeLoss,
                            tone: `accent`,
                            title: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.renalTrigger`,
                              defaultMessage: `↓ perfusion / volume`,
                            }),
                            detail: `↓ NaCl · ↑ SNS`,
                          }),
                          (0, T.jsx)(A, {
                            active: r.osmotic,
                            tone: `secondary`,
                            title: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.osmoticTrigger`,
                              defaultMessage: `↑ osmolality`,
                            }),
                            detail: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.osmoticDetail`,
                              defaultMessage: `water deficit`,
                            }),
                          }),
                        ],
                      }),
                      (0, T.jsx)(N, {
                        height: 6,
                        children: (0, T.jsx)(j, {
                          from: { x: 66, y: 0 },
                          to: { x: 32, y: 6 },
                          active: r.volumeLoss,
                          tone: `accent`,
                        }),
                      }),
                      (0, T.jsxs)(`div`, {
                        className: `flex h-9 shrink-0 items-center`,
                        children: [
                          (0, T.jsx)(A, {
                            active: r.volumeLoss,
                            title: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.renin`,
                              defaultMessage: `Renin`,
                            }),
                            detail: `JG`,
                          }),
                          (0, T.jsx)(M, { active: r.cascade }),
                          (0, T.jsx)(A, {
                            active: r.cascade,
                            title: `Ang I`,
                            detail: `AGT`,
                          }),
                          (0, T.jsx)(M, { active: r.cascade }),
                          (0, T.jsx)(A, { active: r.cascade, title: `ACE` }),
                          (0, T.jsx)(M, { active: r.cascade }),
                          (0, T.jsx)(A, {
                            active: r.cascade,
                            tone: `accent`,
                            title: `Ang II`,
                          }),
                        ],
                      }),
                      (0, T.jsxs)(N, {
                        height: 20,
                        children: [
                          (0, T.jsx)(j, {
                            from: { x: 233, y: 0 },
                            to: { x: 44, y: 20 },
                            active: r.constriction,
                            tone: `primary`,
                          }),
                          (0, T.jsx)(j, {
                            from: { x: 233, y: 0 },
                            to: { x: 132, y: 20 },
                            active: r.aldosterone,
                            tone: `companion`,
                          }),
                          (0, T.jsx)(j, {
                            from: { x: 233, y: 0 },
                            to: { x: 220, y: 20 },
                            active: r.adh && r.volumeLoss,
                            tone: `secondary`,
                          }),
                        ],
                      }),
                      (0, T.jsxs)(`div`, {
                        className: `flex h-14 shrink-0 gap-1.5`,
                        children: [
                          (0, T.jsx)(A, {
                            active: r.constriction,
                            tone: `primary`,
                            title: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.vessel`,
                              defaultMessage: `Vessels`,
                            }),
                            detail: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.vesselDetail`,
                              defaultMessage: `constrict · SVR ↑`,
                            }),
                          }),
                          (0, T.jsx)(A, {
                            active: r.aldosterone,
                            tone: `companion`,
                            title: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.aldo`,
                              defaultMessage: `Aldo · adrenal`,
                            }),
                            detail: `Na+ ↑ · K+ out`,
                          }),
                          (0, T.jsx)(A, {
                            active: r.adh,
                            tone: `secondary`,
                            title: `ADH`,
                            detail: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.adhDetail`,
                              defaultMessage: `H2O ↑ · conc. urine`,
                            }),
                          }),
                        ],
                      }),
                      (0, T.jsxs)(N, {
                        height: 16,
                        children: [
                          (0, T.jsx)(j, {
                            from: { x: 44, y: 0 },
                            to: { x: 66, y: 16 },
                            active: r.pressure,
                            tone: `primary`,
                          }),
                          (0, T.jsx)(j, {
                            from: { x: 132, y: 0 },
                            to: { x: 198, y: 16 },
                            active: r.volume,
                            tone: `companion`,
                          }),
                          (0, T.jsx)(j, {
                            from: { x: 220, y: 0 },
                            to: { x: 198, y: 16 },
                            active: r.volume || r.waterBalance,
                            tone: `secondary`,
                          }),
                        ],
                      }),
                      (0, T.jsxs)(`div`, {
                        className: `flex h-8 shrink-0 gap-2`,
                        children: [
                          (0, T.jsx)(A, {
                            active: r.pressure,
                            tone: `primary`,
                            title: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.resistance`,
                              defaultMessage: `↑ resistance`,
                            }),
                          }),
                          (0, T.jsx)(A, {
                            active: r.volume || r.waterBalance,
                            tone: `companion`,
                            title: r.waterBalance
                              ? n.formatMessage({
                                  id: `learningBlock.raasAndAdh.visual.water`,
                                  defaultMessage: `water restored`,
                                })
                              : n.formatMessage({
                                  id: `learningBlock.raasAndAdh.visual.volume`,
                                  defaultMessage: `↑ blood volume`,
                                }),
                          }),
                        ],
                      }),
                      (0, T.jsxs)(N, {
                        height: 10,
                        children: [
                          (0, T.jsx)(j, {
                            from: { x: 66, y: 0 },
                            to: { x: 125, y: 10 },
                            active: r.pressure,
                            tone: `primary`,
                          }),
                          (0, T.jsx)(j, {
                            from: { x: 198, y: 0 },
                            to: { x: 139, y: 10 },
                            active: r.pressure,
                            tone: `companion`,
                          }),
                        ],
                      }),
                      (0, T.jsx)(`div`, {
                        className: `flex h-8 shrink-0 justify-center`,
                        children: (0, T.jsx)(`div`, {
                          className: `flex w-2/3 min-w-0 sm:w-1/2`,
                          children: (0, T.jsx)(A, {
                            active: r.pressure,
                            tone: `accent`,
                            title: n.formatMessage({
                              id: `learningBlock.raasAndAdh.visual.pressure`,
                              defaultMessage: `↑ arterial pressure`,
                            }),
                          }),
                        }),
                      }),
                      (0, T.jsx)(`div`, {
                        className: `flex min-h-0 flex-1 items-center justify-center text-center`,
                        children: r.feedback
                          ? (0, T.jsx)(`span`, {
                              className: `text-xs leading-4 font-semibold`,
                              style: { color: D.accent },
                              children: r.volumeLoss
                                ? n.formatMessage({
                                    id: `learningBlock.raasAndAdh.visual.feedbackVolume`,
                                    defaultMessage: `↓ renin + ADH drive`,
                                  })
                                : n.formatMessage({
                                    id: `learningBlock.raasAndAdh.visual.feedbackOsmotic`,
                                    defaultMessage: `↓ ADH drive`,
                                  }),
                            })
                          : null,
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (I = ({ values: e, setValues: t }) => {
        let r = i(),
          a = C(e);
        return (0, T.jsx)(u, {
          screenReaderContent: (0, T.jsx)(n, {
            id: `learningBlock.raasAndAdh.controls.help`,
            defaultMessage: `Select the initiating physiological condition, then advance through the causal stages.`,
          }),
          children: (0, T.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.raasAndAdh.controls.stage`,
                  defaultMessage: `RAAS and ADH causal stage`,
                }),
                ariaValueText: O(a.stage, r),
                min: b.min,
                max: b.max,
                step: b.step,
                value: a.stage,
                sliderStyle: `stepped`,
                onChange: (e) =>
                  t(
                    C({ ...a, stage: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.raasAndAdh.controls.condition`,
                  defaultMessage: `Physiological condition`,
                }),
                min: w.min,
                max: w.max,
                step: w.step,
                value: v(a.initial_condition),
                options: [
                  { value: 0, label: r.formatMessage(E.normal) },
                  { value: 1, label: r.formatMessage(E.volumeLoss) },
                  { value: 2, label: r.formatMessage(E.osmolality) },
                ],
                onChange: (e) =>
                  t(
                    { ...a, initial_condition: y(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = i(),
          n = S(e);
        return (0, T.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(l, { variant: `title`, children: O(n.stage, t) }),
            (0, T.jsx)(l, { children: k(n, t) }),
          ],
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-c322e94c4dfb.js.map
