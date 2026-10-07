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
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as v,
  t as y,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((b = (e, t, n) =>
      Number.isFinite(e) ? Math.max(0, Math.min(t, Math.round(e))) : n),
      (x = (e, t, n) => Math.exp(-0.5 * ((e - t) / n) ** 2)),
      (S = (e) =>
        Array.from({ length: 97 }, (t, n) => {
          let r = n / 4;
          return { x: r, y: e(r) };
        })),
      (C = (e) => e.reduce((e, t) => (t.y > e.y ? t : e))),
      (w = (e) => ({
        stage: b(e.stage, 3, 2),
        conditions: b(e.conditions, 1, 0),
      })),
      (T = (e) => {
        let t = w(e),
          n = t.conditions === 0 ? 1 : 0.36,
          r = S((e) => 0.16 + 0.22 * x(e, 8.2, 1.65)),
          i = S((e) => 0.018 + 0.11 * x(e, 6.4, 2.4)),
          a = S((e) => 0.055 + 0.105 * x(e, 9.3, 1.45)),
          o = S((e) => 0.018 + n * 0.15 * x(e, 14.6, 2.9)),
          s = S((e) => 0.045 + n * 0.165 * x(e, 12.8, 3.05));
        return {
          ...t,
          guideHour: [8, 11.5, 15, 20][t.stage],
          voc: r,
          no: i,
          no2: a,
          ozone: o,
          oxidants: s,
          peaks: {
            voc: C(r),
            no: C(i),
            no2: C(a),
            ozone: C(o),
            oxidants: C(s),
          },
        };
      }));
  }))();
}
var D, O;
function k() {
  return (k = e(() => {
    ((D = `_root_1zwhx_1`), (O = { root: D }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      v(),
      E(),
      k(),
      (A = a()),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = `var(--learning-block-color-companion)`),
      (P = `var(--learning-block-accent)`),
      (F = `var(--learning-block-color-third)`),
      (I = (e) =>
        [
          t({
            id: `learningBlock.photochemicalSmog.morningRush`,
            defaultMessage: `Morning rush`,
          }),
          t({
            id: `learningBlock.photochemicalSmog.midday`,
            defaultMessage: `Midday`,
          }),
          t({
            id: `learningBlock.photochemicalSmog.afternoonPeak`,
            defaultMessage: `Afternoon peak`,
          }),
          t({
            id: `learningBlock.photochemicalSmog.evening`,
            defaultMessage: `Evening`,
          }),
        ][e]),
      (L = ({ values: e, setValues: t }) => {
        let r = i(),
          a = w(e),
          s = p([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.photochemicalSmog.sunnyStagnant`,
                defaultMessage: `Sunny and stagnant`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.photochemicalSmog.overcastBreezy`,
                defaultMessage: `Overcast or breezy`,
              }),
            },
          ]);
        return (0, A.jsx)(u, {
          screenReaderContent: (0, A.jsx)(n, {
            id: `learningBlock.photochemicalSmog.controlsHelp`,
            defaultMessage: `Move through the urban workday and compare conditions. The graph keeps the morning precursor curves and afternoon secondary-pollutant curves on the same concentration scale.`,
          }),
          children: (0, A.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 3,
                step: 1,
                value: a.stage,
                sliderStyle: `stepped`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.photochemicalSmog.timeOfDay`,
                  defaultMessage: `Time of day`,
                }),
                ariaValueText: r.formatMessage(I(a.stage)),
                onChange: (e) =>
                  t(
                    { stage: e, conditions: a.conditions },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: a.conditions,
                options: s,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.photochemicalSmog.conditions`,
                  defaultMessage: `Smog-forming conditions`,
                }),
                onChange: (e) =>
                  t(
                    { stage: a.stage, conditions: e },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let n = i(),
          r = w(e),
          a = n.formatMessage(I(r.stage)),
          o = [
            t({
              id: `learningBlock.photochemicalSmog.captionMorningSunny`,
              defaultMessage: `Traffic NO and VOCs peak; sunlight splits NO2 to form ozone, while VOC radicals recycle NO to NO2 without consuming ozone and stagnant air allows buildup.`,
            }),
            t({
              id: `learningBlock.photochemicalSmog.captionMorningLimited`,
              defaultMessage: `Traffic NO and VOCs peak, but cloud or dispersion limits ozone formed by NO2 photolysis and VOC-radical recycling of NO without ozone loss.`,
            }),
            t({
              id: `learningBlock.photochemicalSmog.captionMiddaySunny`,
              defaultMessage: `NO2 follows morning emissions; sunlight forms ozone and VOC radicals recycle NO to NO2 without consuming ozone, allowing secondary pollutants to build.`,
            }),
            t({
              id: `learningBlock.photochemicalSmog.captionMiddayLimited`,
              defaultMessage: `NO2 follows morning emissions, but cloud or dispersion limits ozone formed by NO2 photolysis and VOC-radical recycling of NO without ozone loss.`,
            }),
            t({
              id: `learningBlock.photochemicalSmog.captionAfternoonSunny`,
              defaultMessage: `Ozone, aldehydes, and PAN peak hours after traffic as NO2 photolysis forms ozone and VOC radicals recycle NO to NO2 without consuming ozone.`,
            }),
            t({
              id: `learningBlock.photochemicalSmog.captionAfternoonLimited`,
              defaultMessage: `Cloud or dispersion suppresses the delayed ozone, aldehyde, and PAN peak by limiting NO2 photolysis and VOC-radical recycling of NO without ozone loss.`,
            }),
            t({
              id: `learningBlock.photochemicalSmog.captionEveningSunny`,
              defaultMessage: `Ozone and other secondary oxidants decline as sunlight, NO2 photolysis, and VOC-radical NO recycling fade, though stagnant air can retain the buildup.`,
            }),
            t({
              id: `learningBlock.photochemicalSmog.captionEveningLimited`,
              defaultMessage: `Ozone and other secondary oxidants decline as sunlight, NO2 photolysis, and VOC-radical NO recycling fade, with cloud or dispersion limiting what remains.`,
            }),
          ];
        return (0, A.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, A.jsx)(l, { content: a, variant: `title` }),
            (0, A.jsx)(l, {
              content: n.formatMessage(o[r.stage * 2 + r.conditions]),
            }),
          ],
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = T(e),
          a = t === `thumbnail`,
          o = r.conditions === 0,
          s = [`08:00`, `11:30`, `15:00`, `20:00`][r.stage],
          c = o
            ? n.formatMessage({
                id: `learningBlock.photochemicalSmog.ariaSunny`,
                defaultMessage: `sunny and stagnant`,
              })
            : n.formatMessage({
                id: `learningBlock.photochemicalSmog.ariaLimited`,
                defaultMessage: `overcast or breezy`,
              }),
          l = o
            ? n.formatMessage({
                id: `learningBlock.photochemicalSmog.ariaHigh`,
                defaultMessage: `strong`,
              })
            : n.formatMessage({
                id: `learningBlock.photochemicalSmog.ariaLow`,
                defaultMessage: `suppressed`,
              }),
          u = a
            ? n.formatMessage(
                {
                  id: `learningBlock.photochemicalSmog.thumbnail`,
                  defaultMessage: `Qualitative urban workday graph showing an early VOC peak and a later ground-level ozone peak. Conditions are {conditions}; secondary buildup is {buildup}.`,
                },
                { conditions: c, buildup: l },
              )
            : n.formatMessage(
                {
                  id: `learningBlock.photochemicalSmog.visualization`,
                  defaultMessage: `Qualitative urban workday concentration graph at {stage}. VOCs and nitric oxide peak in the morning, nitrogen dioxide follows, and ground-level ozone with aldehydes and PAN peaks later in daylight. Conditions are {conditions}; secondary buildup is {buildup}. The dashed time guide marks {time}.`,
                },
                {
                  stage: n.formatMessage(I(r.stage)),
                  time: s,
                  conditions: c,
                  buildup: l,
                },
              );
        return (0, A.jsx)(_, {
          ...y(t),
          className: O.root,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 24, yMin: 0, yMax: 0.5 },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          series: [
            {
              id: `voc`,
              kind: `polyline`,
              points: r.voc,
              stroke: j,
              strokeWidth: a ? 3.4 : 2.8,
            },
            ...(a
              ? []
              : [
                  {
                    id: `no`,
                    kind: `polyline`,
                    points: r.no,
                    stroke: M,
                    strokeWidth: 2.6,
                  },
                  {
                    id: `no2`,
                    kind: `polyline`,
                    points: r.no2,
                    stroke: N,
                    strokeWidth: 2.7,
                    strokeDasharray: `3 2`,
                  },
                ]),
            {
              id: `ozone`,
              kind: `polyline`,
              points: r.ozone,
              stroke: P,
              strokeWidth: a ? 3.8 : 3,
              strokeDasharray: `7 3`,
            },
            ...(a
              ? []
              : [
                  {
                    id: `oxidants`,
                    kind: `polyline`,
                    points: r.oxidants,
                    stroke: F,
                    strokeWidth: 2.8,
                    strokeDasharray: `2 2`,
                  },
                ]),
          ],
          polygons: [
            {
              points: [
                { x: 6, y: 0 },
                { x: 18.5, y: 0 },
                { x: 18.5, y: 0.5 },
                { x: 6, y: 0.5 },
              ],
              fill: `var(--learning-block-accent-surface)`,
              opacity: o ? 0.3 : 0.12,
              stroke: `transparent`,
            },
          ],
          segments: [
            {
              from: { x: r.guideHour, y: 0 },
              to: { x: r.guideHour, y: 0.5 },
              kind: `guide`,
              stroke: `var(--text-secondary)`,
              strokeWidth: a ? 1 : 1.2,
              strokeDasharray: `5 4`,
            },
            ...(a
              ? [
                  {
                    from: r.peaks.voc,
                    to: r.peaks.voc,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: `VOC`,
                    labelPlacement: `above`,
                    labelOffsetPx: 2,
                  },
                  {
                    from: r.peaks.ozone,
                    to: r.peaks.ozone,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: `O3`,
                    labelPlacement: `below`,
                    labelOffsetPx: 2,
                  },
                ]
              : [
                  {
                    from: r.peaks.voc,
                    to: r.peaks.voc,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: `VOCs`,
                    labelPlacement: `above`,
                    labelOffsetPx: 6,
                  },
                  {
                    from: r.peaks.no,
                    to: r.peaks.no,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: `NO`,
                    labelPlacement: `left`,
                    labelOffsetPx: 6,
                  },
                  {
                    from: r.peaks.no2,
                    to: r.peaks.no2,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: `NO2`,
                    labelPlacement: `below`,
                    labelOffsetPx: 6,
                  },
                  {
                    from: r.peaks.oxidants,
                    to: r.peaks.oxidants,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage({
                      id: `learningBlock.photochemicalSmog.oxidantsLabel`,
                      defaultMessage: `Aldehydes / PAN`,
                    }),
                    labelPlacement: `above`,
                    labelOffsetPx: o ? 6 : 28,
                  },
                  {
                    from: r.peaks.ozone,
                    to: r.peaks.ozone,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: `O3`,
                    labelPlacement: `right`,
                    labelOffsetPx: 6,
                  },
                ]),
          ],
          points: a
            ? [
                { ...r.peaks.voc, appearance: { fill: j, radius: 2.5 } },
                { ...r.peaks.ozone, appearance: { fill: P, radius: 2.5 } },
              ]
            : [
                { ...r.peaks.voc, appearance: { fill: j, radius: 3 } },
                { ...r.peaks.no, appearance: { fill: M, radius: 3 } },
                { ...r.peaks.no2, appearance: { fill: N, radius: 3 } },
                { ...r.peaks.oxidants, appearance: { fill: F, radius: 3 } },
                { ...r.peaks.ozone, appearance: { fill: P, radius: 3 } },
              ],
          annotations: a
            ? void 0
            : [
                {
                  kind: `frameLabel`,
                  anchor: `top-center`,
                  label: n.formatMessage({
                    id: `learningBlock.photochemicalSmog.concentrationAxis`,
                    defaultMessage: `Pollutant level`,
                  }),
                  labelStyle: `background_text`,
                  offsetPx: 12,
                },
              ],
          ariaLabel: u,
          xAxisLabel: a
            ? void 0
            : n.formatMessage({
                id: `learningBlock.photochemicalSmog.timeAxis`,
                defaultMessage: `Time of day`,
              }),
          showCoordinateTooltip: !1,
        });
      }));
  }))();
}
B();
export {
  R as PhotochemicalSmogCaption,
  L as PhotochemicalSmogControls,
  z as PhotochemicalSmogVisualization,
};
//# sourceMappingURL=visualization-4caeeecf4737.js.map
