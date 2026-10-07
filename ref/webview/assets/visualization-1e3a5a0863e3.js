import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as m,
  t as h,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as g,
  i as _,
  n as v,
  r as y,
  t as b,
} from "./model-ae2c3d093d91.js";
var x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (n(),
      a(),
      u(),
      f(),
      m(),
      g(),
      (x = i()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-accent)`),
      (w = `var(--text-secondary)`),
      (T = 8),
      (E = [
        [0, 0.06],
        [4, -0.08],
        [8, 0.04],
        [12, -0.06],
        [16, 0.07],
        [18, -0.1],
        [19, 0.11],
        [20, 0.08],
        [21, -0.12],
        [22, 0.06],
        [24, -0.04],
        [28, 0.07],
        [32, -0.05],
        [36, 0.06],
        [40, -0.04],
      ]),
      (D = ({ values: e, setValues: n }) => {
        let i = r(),
          a = { addedVolumeMl: y(e).addedVolumeMl };
        return (0, x.jsx)(s, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.conductometricTitration.controlsHelp`,
            defaultMessage: `Change the volume of sodium hydroxide added to move the current measurement along the conductometric titration curve.`,
          }),
          children: (0, x.jsx)(d, {
            inputs: [
              l(
                `addedVolumeMl`,
                { min: v.min, max: v.max, step: v.step },
                a,
                n,
                {
                  variable: i.formatMessage({
                    id: `learningBlock.conductometricTitration.addedVolume`,
                    defaultMessage: `NaOH added`,
                  }),
                  unit: `mL`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.conductometricTitration.addedVolumeAria`,
                    defaultMessage: `Volume of sodium hydroxide added`,
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (O = ({ values: e }) => {
        let n = y(e);
        return (0, x.jsx)(c, {
          reserveLines: 3,
          children: (0, x.jsx)(o, {
            children:
              n.addedVolumeMl === 0
                ? (0, x.jsx)(t, {
                    id: `learningBlock.conductometricTitration.initialCaption`,
                    defaultMessage: `At 0 mL, mobile H+ and Cl− conduct; no NaOH has been added`,
                  })
                : n.regime === `before`
                  ? (0, x.jsx)(t, {
                      id: `learningBlock.conductometricTitration.beforeCaption`,
                      defaultMessage: `NaOH replaces mobile H+ with less-mobile Na+; Cl− remains and conductivity falls`,
                    })
                  : n.regime === `equivalence`
                    ? (0, x.jsx)(t, {
                        id: `learningBlock.conductometricTitration.equivalenceCaption`,
                        defaultMessage: `At equivalence, Na+ and Cl− still conduct; the minimum is not zero`,
                      })
                    : (0, x.jsx)(t, {
                        id: `learningBlock.conductometricTitration.afterCaption`,
                        defaultMessage: `Beyond equivalence, excess OH− and Na+ raise conductivity`,
                      }),
          }),
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = y(e),
          a = t === `thumbnail`,
          o = n.formatMessage({
            id: `learningBlock.conductometricTitration.equivalenceLabel`,
            defaultMessage: `Equivalence · 20 mL`,
          }),
          s = n.formatMessage(
            {
              id: `learningBlock.conductometricTitration.currentLabel`,
              defaultMessage: `Added · {volume} mL`,
            },
            { volume: n.formatNumber(i.addedVolumeMl) },
          ),
          c = n.formatMessage({
            id: `learningBlock.conductometricTitration.preRegion`,
            defaultMessage: `Neutralization`,
          }),
          l = n.formatMessage({
            id: `learningBlock.conductometricTitration.postRegion`,
            defaultMessage: `Excess OH−`,
          }),
          u = [
            {
              x: 20,
              y: b,
              appearance: {
                fill: S,
                stroke: `var(--bg-primary)`,
                strokeWidth: a ? 1 : 1.5,
                radius: a ? 3.4 : 4.2,
              },
            },
            {
              x: i.addedVolumeMl,
              y: i.conductivity,
              label: a ? void 0 : s,
              labelPosition:
                i.regime === `equivalence`
                  ? `above`
                  : i.addedVolumeMl < 20
                    ? `right`
                    : `left`,
              labelStyle: `active_pill`,
              appearance: {
                fill: C,
                stroke: `var(--bg-primary)`,
                strokeWidth: a ? 1 : 1.6,
                radius: a ? 4.8 : 5.2,
              },
              active: !0,
            },
          ],
          d = a
            ? [
                {
                  from: { x: 20, y: 0 },
                  to: { x: 20, y: b },
                  kind: `guide`,
                  stroke: S,
                  strokeWidth: 1.2,
                  strokeDasharray: `4 4`,
                },
              ]
            : [
                {
                  from: { x: 20, y: 0 },
                  to: { x: 20, y: b },
                  kind: `guide`,
                  stroke: S,
                  strokeWidth: 1.3,
                  strokeDasharray: `4 4`,
                },
                {
                  from: { x: 20, y: 0.55 },
                  to: { x: 20, y: 0.55 },
                  stroke: `transparent`,
                  strokeWidth: 0,
                  label: o,
                  labelPlacement: `above`,
                  labelOffsetPx: 2,
                },
                ...(i.regime === `before`
                  ? [
                      {
                        from: { x: 18, y: 1.55 },
                        to: { x: 18, y: 1.55 },
                        stroke: `transparent`,
                        strokeWidth: 0,
                        label: c,
                        labelStyle: `background_text`,
                        labelPlacement: `left`,
                        labelOffsetPx: 3,
                      },
                    ]
                  : i.regime === `after`
                    ? [
                        {
                          from: { x: 22, y: 1.55 },
                          to: { x: 22, y: 1.55 },
                          stroke: `transparent`,
                          strokeWidth: 0,
                          label: l,
                          labelStyle: `background_text`,
                          labelPlacement: `right`,
                          labelOffsetPx: 3,
                        },
                      ]
                    : []),
                ...(i.regime === `equivalence`
                  ? []
                  : [
                      {
                        from: { x: i.addedVolumeMl, y: 0 },
                        to: { x: i.addedVolumeMl, y: i.conductivity },
                        kind: `guide`,
                        stroke: C,
                        strokeWidth: 1.15,
                        opacity: 0.75,
                        strokeDasharray: `2 4`,
                      },
                    ]),
              ],
          f = (0, x.jsx)(p, {
            ...h(t),
            viewport: {
              mode: `bounds`,
              bounds: { xMin: v.min, xMax: v.max, yMin: 0, yMax: T },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: [
              {
                id: `pre-equivalence-trend`,
                kind: `line-segment`,
                from: { x: 0, y: _(0) },
                to: { x: 18, y: _(18) },
                stroke: S,
                strokeWidth: 2.6,
              },
              {
                id: `pre-equivalence-extension`,
                kind: `line-segment`,
                from: { x: 18, y: _(18) },
                to: { x: 20, y: b },
                stroke: S,
                strokeWidth: 2.2,
                strokeDasharray: `4 3`,
              },
              {
                id: `post-equivalence-extension`,
                kind: `line-segment`,
                from: { x: 20, y: b },
                to: { x: 22, y: _(22) },
                stroke: S,
                strokeWidth: 2.2,
                strokeDasharray: `4 3`,
              },
              {
                id: `post-equivalence-trend`,
                kind: `line-segment`,
                from: { x: 22, y: _(22) },
                to: { x: 40, y: _(40) },
                stroke: S,
                strokeWidth: 2.6,
              },
              ...(a
                ? []
                : [
                    {
                      id: `measurements`,
                      kind: `point-collection`,
                      points: E.map(([e, t]) => ({ x: e, y: _(e) + t })),
                      fill: w,
                      stroke: w,
                      radius: 2.3,
                      opacity: 0.85,
                    },
                  ]),
            ],
            points: u,
            segments: d,
            ariaLabel: n.formatMessage(
              {
                id: `learningBlock.conductometricTitration.visualizationAria`,
                defaultMessage: `Conductometric titration graph for hydrochloric acid and sodium hydroxide. The fixed equivalence volume is 20 milliliters. The current added volume is {volumeCount, plural, one {{volume} milliliter} other {{volume} milliliters}}, {position} equivalence, and conductivity is {trend}.`,
              },
              {
                volume: n.formatNumber(i.addedVolumeMl),
                volumeCount: i.addedVolumeMl,
                position:
                  i.regime === `before`
                    ? n.formatMessage({
                        id: `learningBlock.conductometricTitration.ariaBefore`,
                        defaultMessage: `before`,
                      })
                    : i.regime === `after`
                      ? n.formatMessage({
                          id: `learningBlock.conductometricTitration.ariaAfter`,
                          defaultMessage: `after`,
                        })
                      : n.formatMessage({
                          id: `learningBlock.conductometricTitration.ariaAt`,
                          defaultMessage: `at`,
                        }),
                trend:
                  i.regime === `before`
                    ? n.formatMessage({
                        id: `learningBlock.conductometricTitration.ariaFalling`,
                        defaultMessage: `falling as hydrogen ions are neutralized`,
                      })
                    : i.regime === `after`
                      ? n.formatMessage({
                          id: `learningBlock.conductometricTitration.ariaRising`,
                          defaultMessage: `rising because hydroxide is in excess`,
                        })
                      : n.formatMessage({
                          id: `learningBlock.conductometricTitration.ariaMinimum`,
                          defaultMessage: `at a nonzero minimum`,
                        }),
              },
            ),
            showCoordinateTooltip: !1,
            xAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.conductometricTitration.xAxis`,
                  defaultMessage: `NaOH added (mL)`,
                }),
            yAxisLabel: a
              ? void 0
              : n.formatMessage({
                  id: `learningBlock.conductometricTitration.yAxis`,
                  defaultMessage: `Conductivity`,
                }),
          });
        return a
          ? f
          : (0, x.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary w-full`,
              children: f,
            });
      }));
  }))();
}
A();
export { O as Caption, D as Controls, k as Visualization };
//# sourceMappingURL=visualization-1e3a5a0863e3.js.map
