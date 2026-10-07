import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { i as c, o as l } from "./format-number-input-b026fe0339b2.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
import { n as y, r as b } from "./model-3cc878663baa.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (c(),
      t(),
      i(),
      u(),
      p(),
      _(),
      h(),
      b(),
      (x = r()),
      (S = 174),
      (C = 446),
      (w = 30),
      (T = 238),
      (E = 258),
      (D = 184),
      (O = 310),
      (k = { left: 92, right: 528, top: 8, bottom: 284 }),
      (A = (e, t) => {
        switch (t) {
          case `food coloring`:
            return e.formatMessage({
              id: `chromatography.example.foodColoring`,
              defaultMessage: `Food coloring`,
            });
          case `leaf pigments`:
            return e.formatMessage({
              id: `chromatography.example.leafPigments`,
              defaultMessage: `Leaf pigments`,
            });
          default:
            return e.formatMessage({
              id: `chromatography.example.inkDyes`,
              defaultMessage: `Ink dyes`,
            });
        }
      }),
      (j = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `chromatography.affinity.stronglyRetained`,
              defaultMessage: `strongly retained`,
            })
          : t === 2
            ? e.formatMessage({
                id: `chromatography.affinity.highlyMobile`,
                defaultMessage: `highly mobile`,
              })
            : e.formatMessage({
                id: `chromatography.affinity.intermediate`,
                defaultMessage: `intermediate`,
              })),
      (M = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 3,
        })),
      (N = (e, t) =>
        e.formatNumber(t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })),
      (P = (e, t) =>
        e.formatMessage(
          {
            id: `chromatography.visual.distance`,
            defaultMessage: `{distance} cm`,
          },
          { distance: M(e, t) },
        )),
      (F = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = y(e),
          a = (i.development / 100) * D,
          o = T - a,
          s = T - a * i.rf,
          c = t === `thumbnail`,
          u = i.development < 12,
          d = [
            `var(--learning-block-color-secondary)`,
            `var(--learning-block-color-companion)`,
            `var(--learning-block-color-primary)`,
          ],
          f = j(r, i.selectedComponent),
          p = A(r, i.example),
          m = r.formatMessage({
            id: `chromatography.visual.solventFront`,
            defaultMessage: `Solvent front`,
          }),
          h = r.formatMessage({
            id: `chromatography.visual.stationaryPhase`,
            defaultMessage: `Stationary phase`,
          }),
          _ = r.formatMessage({
            id: `chromatography.visual.mobilePhase`,
            defaultMessage: `Mobile phase (solvent)`,
          }),
          v = r.formatMessage(
            {
              id: `chromatography.visual.origin`,
              defaultMessage: `Origin · {example}`,
            },
            { example: p },
          ),
          b = r.formatMessage(
            {
              id: `chromatography.visual.aria`,
              defaultMessage: `{example} separates into three spots on the stationary phase. The solvent front is {frontCount, plural, one {{front} centimeter} other {{front} centimeters}} from the origin. The selected {component} spot is {componentDistanceCount, plural, one {{componentDistance} centimeter} other {{componentDistance} centimeters}} from the same origin, so its R f is {rf}.`,
            },
            {
              frontCount: l(i.frontDistanceCm, { maximumFractionDigits: 3 }),
              componentDistanceCount: l(i.componentDistanceCm, {
                maximumFractionDigits: 3,
              }),
              example: p,
              front: M(r, i.frontDistanceCm),
              component: f,
              componentDistance: M(r, i.componentDistanceCm),
              rf: N(r, i.rf),
            },
          );
        return (0, x.jsx)(`div`, {
          "aria-label": b,
          className: c
            ? `text-token-text-primary relative mx-auto h-[220px] w-full`
            : `text-token-text-primary relative mx-auto h-[292px] w-full px-6 py-6 sm:h-[352px]`,
          role: `img`,
          style: { maxWidth: 760 },
          children: (0, x.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: c ? `176 20 268 256` : `76 0 468 292`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, x.jsx)(`rect`, {
                x: S,
                y: w,
                width: 272,
                height: 244,
                rx: 5,
                fill: `var(--bg-primary)`,
                stroke: `var(--border-heavy)`,
                strokeWidth: 1.5,
              }),
              (0, x.jsx)(`rect`, {
                x: 175,
                y: E,
                width: 270,
                height: 15,
                fill: `var(--learning-block-accent-surface)`,
              }),
              c
                ? null
                : (0, x.jsx)(g, {
                    from: { x: 186, y: w },
                    to: { x: 434, y: w },
                    color: `var(--border-heavy)`,
                    variant: `solidNeutral`,
                    strokeWidth: 1.5,
                    label: h,
                    labelPlacement: `above`,
                    labelOffsetPx: 12,
                    labelColor: `var(--text-secondary)`,
                    labelClampBounds: k,
                  }),
              (0, x.jsx)(g, {
                from: { x: S, y: E },
                to: { x: C, y: E },
                color: `var(--learning-block-accent)`,
                variant: `solidNeutral`,
                strokeWidth: 1.5,
                label: c ? void 0 : _,
                labelPlacement: `below`,
                labelOffsetPx: 13,
                labelColor: `var(--text-secondary)`,
                labelClampBounds: k,
              }),
              (0, x.jsx)(g, {
                from: { x: 184, y: T },
                to: { x: 436, y: T },
                color: `var(--text-primary)`,
                variant: `solidNeutral`,
                strokeWidth: 1.6,
                label: c ? void 0 : v,
                labelPlacement: `above`,
                labelOffsetPx: 10,
                labelColor: `var(--text-secondary)`,
                labelClampBounds: k,
              }),
              (0, x.jsx)(g, {
                from: { x: S, y: o },
                to: { x: C, y: o },
                color: `var(--learning-block-accent)`,
                variant: `guideDashed`,
                opacity: 0.95,
                dashArray: `5 4`,
                strokeWidth: 1.7,
                label: c || u ? void 0 : m,
                labelPlacement: `above`,
                labelOffsetPx: 10,
                labelColor: `var(--text-secondary)`,
                labelClampBounds: k,
              }),
              i.rfValues.map((e, t) => {
                let n = T - a * e,
                  r = t === i.selectedComponent;
                return (0, x.jsxs)(
                  `g`,
                  {
                    children: [
                      r
                        ? (0, x.jsx)(`ellipse`, {
                            cx: O,
                            cy: n,
                            rx: c ? 22 : 19,
                            ry: c ? 13 : 11,
                            fill: `none`,
                            stroke: `var(--learning-block-accent)`,
                            strokeWidth: c ? 2 : 1.5,
                            strokeDasharray: `3 2`,
                          })
                        : null,
                      (0, x.jsx)(`ellipse`, {
                        cx: O,
                        cy: n,
                        rx: c ? 16 : r ? 13 : 11,
                        ry: c ? 10 : r ? 8 : 6.5,
                        fill: d[t],
                        opacity: r ? 1 : 0.82,
                      }),
                    ],
                  },
                  e,
                );
              }),
              !c && !u
                ? (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(g, {
                        from: { x: 126, y: T },
                        to: { x: 126, y: o },
                        color: `var(--text-secondary)`,
                        variant: `cappedNeutral`,
                        strokeWidth: 1.4,
                        label: P(r, i.frontDistanceCm),
                        labelPlacement: `left`,
                        labelColor: `var(--text-secondary)`,
                        labelClampBounds: k,
                      }),
                      (0, x.jsx)(g, {
                        from: { x: 494, y: T },
                        to: { x: 494, y: s },
                        color: `var(--learning-block-accent)`,
                        variant: `cappedNeutral`,
                        strokeWidth: 1.5,
                        label: P(r, i.componentDistanceCm),
                        labelPlacement: `right`,
                        labelColor: `var(--learning-block-accent)`,
                        labelClampBounds: k,
                      }),
                      (0, x.jsx)(g, {
                        from: { x: 116, y: o },
                        to: { x: S, y: o },
                        variant: `guideDashed`,
                        opacity: 0.55,
                        dashArray: `4 4`,
                      }),
                      (0, x.jsx)(g, {
                        from: { x: C, y: s },
                        to: { x: 504, y: s },
                        color: `var(--learning-block-accent)`,
                        variant: `guideDashed`,
                        opacity: 0.72,
                        dashArray: `4 4`,
                      }),
                      (0, x.jsx)(g, {
                        from: { x: 116, y: T },
                        to: { x: 504, y: T },
                        variant: `guideDashed`,
                        opacity: 0.45,
                        dashArray: `4 4`,
                      }),
                    ],
                  })
                : null,
            ],
          }),
        });
      }),
      (I = ({ values: e, setValues: t }) => {
        let r = n(),
          i = y(e),
          a = d([
            {
              value: 0,
              label: r.formatMessage({
                id: `chromatography.control.retained`,
                defaultMessage: `Retained`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `chromatography.control.intermediate`,
                defaultMessage: `Intermediate`,
              }),
            },
            {
              value: 2,
              label: r.formatMessage({
                id: `chromatography.control.mobile`,
                defaultMessage: `Mobile`,
              }),
            },
          ]);
        return (0, x.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `chromatography.controls.help`,
            defaultMessage: `Move the solvent front to develop the chromatogram and select a component to compare its migration distance with the solvent-front distance.`,
          }),
          children: (0, x.jsx)(m, {
            inputs: [
              f(`development`, { min: 1, max: 100, step: 1 }, e, t, {
                variable: r.formatMessage({
                  id: `chromatography.control.development`,
                  defaultMessage: `Development`,
                }),
                variableFormat: `text`,
                unit: `%`,
                ariaLabel: r.formatMessage({
                  id: `chromatography.control.developmentAria`,
                  defaultMessage: `Chromatogram development`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `chromatography.control.developmentValue`,
                    defaultMessage: `{percent, plural, one {# percent} other {# percent}} developed`,
                  },
                  { percent: Math.round(i.development) },
                ),
                value: i.development,
              }),
              f(`selectedComponent`, { min: 0, max: 2, step: 1 }, e, t, {
                options: a,
                variable: r.formatMessage({
                  id: `chromatography.control.component`,
                  defaultMessage: `Spot`,
                }),
                variableFormat: `text`,
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `chromatography.control.componentAria`,
                  defaultMessage: `Separated component`,
                }),
                value: i.selectedComponent,
              }),
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        let t = n(),
          r = y(e),
          i =
            r.development < 12
              ? t.formatMessage({
                  id: `chromatography.caption.unresolved`,
                  defaultMessage: `One applied mixture begins to separate`,
                })
              : r.selectedComponent === 0
                ? t.formatMessage({
                    id: `chromatography.caption.retained`,
                    defaultMessage: `Stronger stationary affinity → smaller Rf`,
                  })
                : r.selectedComponent === 2
                  ? t.formatMessage({
                      id: `chromatography.caption.mobile`,
                      defaultMessage: `Stronger mobile affinity → larger Rf`,
                    })
                  : t.formatMessage({
                      id: `chromatography.caption.intermediate`,
                      defaultMessage: `Intermediate affinity → intermediate Rf`,
                    });
        return (0, x.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, x.jsx)(a, {
              format: `katex`,
              content: `R_f = \\frac{${v(M(t, r.componentDistanceCm))}\\,\\mathrm{cm}}{${v(M(t, r.frontDistanceCm))}\\,\\mathrm{cm}} = ${v(N(t, r.rf))}`,
            }),
            (0, x.jsx)(a, { content: i }),
          ],
        });
      }));
  }))();
}
R();
export { L as Caption, I as Controls, F as Visualization };
//# sourceMappingURL=visualization-render-fdf8c1dc4569.js.map
