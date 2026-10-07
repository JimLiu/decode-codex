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
import { i as d, r as f } from "./format-number-input-b026fe0339b2.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { a as _, t as v } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as y,
  t as b,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import {
  a as x,
  c as S,
  i as C,
  l as w,
  n as T,
  o as E,
  r as D,
  s as O,
  t as k,
} from "./model-16139428a7b1.js";
var A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      p(),
      h(),
      d(),
      _(),
      y(),
      x(),
      (A = i()),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = `var(--learning-block-accent)`),
      (P = 980),
      (F = 2100),
      (I = (e, t) => {
        let n = [e];
        for (let r = Math.ceil(e / 10) * 10; r < t; r += 10) r > e && n.push(r);
        return (t > e && n.push(t), n);
      }),
      (L = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 0, useGrouping: !0 })),
      (R = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.decompressionMelting.mantle.cooler`,
            defaultMessage: `Cooler mantle`,
          }),
          e.formatMessage({
            id: `learningBlock.decompressionMelting.mantle.typical`,
            defaultMessage: `Typical mantle`,
          }),
          e.formatMessage({
            id: `learningBlock.decompressionMelting.mantle.hotter`,
            defaultMessage: `Hotter mantle`,
          }),
        ][t]),
      (z = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = t === `thumbnail`,
          a = C(e),
          o = a.onsetDepthKm,
          s = a.onsetTemperature,
          c = I(k.min, k.max),
          l = c.map((e) => ({ x: w(e), y: -e })),
          u = c.map((e) => ({ x: E(e), y: -e })),
          d = I(o ?? k.min, k.max),
          f = o === null ? [] : I(k.min, o),
          p = o === null || a.depthKm >= o ? [] : I(a.depthKm, o),
          m =
            a.state === `solid`
              ? n.formatMessage({
                  id: `learningBlock.decompressionMelting.state.solid`,
                  defaultMessage: `Solid`,
                })
              : a.state === `first-melt`
                ? n.formatMessage({
                    id: `learningBlock.decompressionMelting.state.firstMelt`,
                    defaultMessage: `First melt`,
                  })
                : n.formatMessage({
                    id: `learningBlock.decompressionMelting.state.partialMelt`,
                    defaultMessage: `Partial melt`,
                  }),
          h = n.formatMessage(
            {
              id: `learningBlock.decompressionMelting.visualizationAria`,
              defaultMessage: `Depth-temperature phase diagram for {mantle}. The parcel is at {depthCount, plural, one {{depth} kilometer} other {{depth} kilometers}} and {temperatureCount, plural, one {{temperature} degree Celsius} other {{temperature} degrees Celsius}}: {state}. {onset}`,
            },
            {
              mantle: R(n, a.mantleTemperature),
              depth: L(n, a.depthKm),
              depthCount: a.depthKm,
              temperature: L(n, a.parcelTemperature),
              temperatureCount: a.parcelTemperature,
              state: m,
              onset:
                o === null
                  ? n.formatMessage({
                      id: `learningBlock.decompressionMelting.aria.noOnset`,
                      defaultMessage: `This path does not reach the dry solidus.`,
                    })
                  : n.formatMessage(
                      {
                        id: `learningBlock.decompressionMelting.aria.onset`,
                        defaultMessage: `First melt begins at {depthCount, plural, one {{depth} kilometer} other {{depth} kilometers}}.`,
                      },
                      { depth: L(n, o), depthCount: o },
                    ),
            },
          );
        return (0, A.jsx)(v, {
          ...b(t),
          presentationMode: t,
          wideLayoutWidth: i ? void 0 : `44rem`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: P, xMax: F, yMin: -k.max, yMax: -k.min },
            equalScale: !1,
            paddingUnits: 0,
            refreshOnDataChange: !1,
          },
          polygons: [
            {
              points: [...l, ...u.toReversed()],
              fill: `var(--learning-block-accent-surface)`,
              opacity: i ? 0.64 : 0.46,
              stroke: `transparent`,
            },
            ...(p.length > 1
              ? [
                  {
                    points: [
                      ...p.map((e) => ({ x: w(e), y: -e })),
                      ...p
                        .toReversed()
                        .map((e) => ({ x: O(e, a.mantleTemperature), y: -e })),
                    ],
                    fill: `var(--learning-block-color-secondary)`,
                    opacity: i ? 0.32 : 0.2,
                    stroke: `transparent`,
                  },
                ]
              : []),
          ],
          series: [
            {
              id: `dry-solidus`,
              kind: `polyline`,
              points: l,
              stroke: j,
              strokeWidth: i ? 2.6 : 2.4,
            },
            {
              id: `liquidus`,
              kind: `polyline`,
              points: u,
              stroke: M,
              strokeWidth: i ? 2.2 : 2.1,
            },
            {
              id: `mantle-adiabat`,
              kind: `polyline`,
              points: d.map((e) => ({ x: D(e, a.mantleTemperature), y: -e })),
              stroke: N,
              strokeWidth: i ? 3 : 2.6,
              strokeDasharray: `6 4`,
            },
            ...(f.length > 1
              ? [
                  {
                    id: `melting-path`,
                    kind: `polyline`,
                    points: f.map((e) => ({
                      x: O(e, a.mantleTemperature),
                      y: -e,
                    })),
                    stroke: N,
                    strokeWidth: i ? 3 : 2.8,
                  },
                ]
              : []),
          ],
          segments: [
            {
              from: { x: D(215, a.mantleTemperature) - 42, y: -215 },
              to: { x: D(175, a.mantleTemperature) - 42, y: -175 },
              kind: `guide`,
              stroke: N,
              strokeWidth: i ? 1.5 : 1.8,
              endMarker: `arrow`,
            },
            ...(i
              ? []
              : [
                  {
                    from: { x: w(202), y: -202 },
                    to: { x: w(202), y: -202 },
                    kind: `guide`,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage({
                      id: `learningBlock.decompressionMelting.legend.solidus`,
                      defaultMessage: `Solidus`,
                    }),
                    labelPlacement: `left`,
                    labelOffsetPx: 8,
                  },
                  {
                    from: { x: E(166), y: -166 },
                    to: { x: E(166), y: -166 },
                    kind: `guide`,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage({
                      id: `learningBlock.decompressionMelting.legend.liquidus`,
                      defaultMessage: `Liquidus`,
                    }),
                    labelPlacement: `left`,
                    labelOffsetPx: 8,
                  },
                  {
                    from: { x: D(160, a.mantleTemperature), y: -160 },
                    to: { x: D(160, a.mantleTemperature), y: -160 },
                    kind: `guide`,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage({
                      id: `learningBlock.decompressionMelting.legend.adiabat`,
                      defaultMessage: `Adiabat ↑`,
                    }),
                    labelPlacement:
                      a.mantleTemperature === 0 ? `right` : `left`,
                    labelOffsetPx: 8,
                  },
                  {
                    from: { x: (w(36) + E(36)) / 2, y: -36 },
                    to: { x: (w(36) + E(36)) / 2, y: -36 },
                    kind: `guide`,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    label: n.formatMessage({
                      id: `learningBlock.decompressionMelting.region.partial`,
                      defaultMessage: `Solid + liquid`,
                    }),
                    labelPlacement: `above`,
                    labelOffsetPx: 3,
                  },
                ]),
            ...(o !== null && s !== null && !i
              ? [
                  {
                    from: { x: P, y: -o },
                    to: { x: s, y: -o },
                    kind: `guide`,
                    stroke: j,
                    strokeWidth: 1.1,
                    strokeDasharray: `4 4`,
                  },
                ]
              : []),
          ],
          points: [
            {
              x: a.parcelTemperature,
              y: -a.depthKm,
              appearance: {
                fill: N,
                stroke: `var(--bg-primary)`,
                strokeWidth: i ? 1.2 : 1.7,
                radius:
                  a.state === `partial-melt`
                    ? i
                      ? 3.8 + a.meltProgress * 1.6
                      : 4.8 + a.meltProgress * 2.2
                    : i
                      ? 3.7
                      : 4.4,
              },
            },
            ...(o !== null && s !== null
              ? [
                  {
                    x: s,
                    y: -o,
                    label: i
                      ? void 0
                      : n.formatMessage(
                          {
                            id: `learningBlock.decompressionMelting.onsetLabel`,
                            defaultMessage: `1st melt · {depth} km`,
                          },
                          { depth: L(n, o) },
                        ),
                    labelPosition: `above`,
                    appearance: {
                      fill: `var(--bg-primary)`,
                      stroke: j,
                      strokeWidth: i ? 1.4 : 1.8,
                      radius: i ? 3.2 : 4.2,
                    },
                  },
                ]
              : []),
            ...(i
              ? []
              : [100, 200].map((e) => ({
                  x: 1069.6,
                  y: -e,
                  label: n.formatMessage(
                    {
                      id: `learningBlock.decompressionMelting.axis.depthTick`,
                      defaultMessage: `{depth} km`,
                    },
                    { depth: L(n, e) },
                  ),
                  labelPosition: `right`,
                  labelStyle: `background_text`,
                  labelPillColorOverride: {
                    fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    text: `var(--text-secondary)`,
                    divider: `transparent`,
                  },
                  appearance: {
                    fill: `transparent`,
                    stroke: `transparent`,
                    strokeWidth: 0,
                    radius: 0,
                  },
                }))),
          ],
          annotations: i
            ? void 0
            : [
                {
                  kind: `frameLabel`,
                  anchor: `left-center`,
                  rotation: -90,
                  offsetPx: 12,
                  label: n.formatMessage({
                    id: `learningBlock.decompressionMelting.axis.depth`,
                    defaultMessage: `Depth / pressure ↓`,
                  }),
                },
                {
                  kind: `horizontalLineWithLabel`,
                  y: -20,
                  label: n.formatMessage({
                    id: `learningBlock.decompressionMelting.region.solid`,
                    defaultMessage: `Solid`,
                  }),
                  anchor: `left`,
                  line: `none`,
                  offsetPx: 4,
                },
                {
                  kind: `frameLabel`,
                  anchor: `bottom-center`,
                  offsetPx: 12,
                  label: n.formatMessage({
                    id: `learningBlock.decompressionMelting.axis.temperature`,
                    defaultMessage: `Temperature · 1,000 → 2,100 °C`,
                  }),
                },
              ],
          ariaLabel: h,
          showAxisLabels: !1,
          showCoordinateTooltip: !1,
          formatCoordinateValue: (e) =>
            n.formatNumber(Math.abs(e), {
              maximumFractionDigits: 0,
              useGrouping: !1,
            }),
        });
      }),
      (B = ({ values: e, setValues: n }) => {
        let i = r(),
          o = S(e),
          s = m([
            { value: 0, label: R(i, 0) },
            { value: 1, label: R(i, 1) },
            { value: 2, label: R(i, 2) },
          ]);
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.decompressionMelting.controlsDescription`,
            defaultMessage: `Change the parcel depth to follow mantle upward as pressure falls, then compare cooler, typical, and hotter ascent paths.`,
          }),
          children: (0, A.jsx)(g, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.decompressionMelting.control.depth`,
                  defaultMessage: `Parcel depth`,
                }),
                variableFormat: `text`,
                unit: `km`,
                min: k.min,
                max: k.max,
                step: k.step,
                value: o.depthKm,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.decompressionMelting.control.depthAria`,
                  defaultMessage: `Mantle parcel depth in kilometers`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.decompressionMelting.control.depthValue`,
                    defaultMessage: `{depthCount, plural, one {{depth} kilometer} other {{depth} kilometers}} deep`,
                  },
                  { depth: L(i, o.depthKm), depthCount: o.depthKm },
                ),
                ...f(i),
                onChange: (e) =>
                  n(
                    { ...o, depthKm: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: T.min,
                max: T.max,
                step: T.step,
                value: o.mantleTemperature,
                options: s,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.decompressionMelting.control.mantleAria`,
                  defaultMessage: `Mantle temperature path`,
                }),
                onChange: (e) =>
                  n(
                    { ...o, mantleTemperature: Math.round(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e }) => {
        let t = r(),
          n = C(e),
          i = L(t, n.depthKm),
          a = L(t, n.parcelTemperature),
          o = n.onsetDepthKm === null ? null : L(t, n.onsetDepthKm),
          s =
            n.onsetDepthKm === null
              ? t.formatMessage(
                  {
                    id: `learningBlock.decompressionMelting.caption.noMelt`,
                    defaultMessage: `At {depth} km the cooler parcel is solid: its {temperature} °C adiabat never reaches the dry solidus`,
                  },
                  { depth: i, temperature: a },
                )
              : n.state === `solid`
                ? t.formatMessage(
                    {
                      id: `learningBlock.decompressionMelting.caption.solid`,
                      defaultMessage: `At {depth} km the parcel is solid; first melt begins after decompression to {onset} km`,
                    },
                    { depth: i, onset: o },
                  )
                : n.state === `first-melt`
                  ? t.formatMessage(
                      {
                        id: `learningBlock.decompressionMelting.caption.firstMelt`,
                        defaultMessage: `At {depth} km the {temperature} °C parcel reaches the dry solidus: the first melt appears`,
                      },
                      { depth: i, temperature: a },
                    )
                  : t.formatMessage(
                      {
                        id: `learningBlock.decompressionMelting.caption.partialMelt`,
                        defaultMessage: `At {depth} km the parcel is solid + liquid; more melt forms as decompression continues`,
                      },
                      { depth: i },
                    );
        return (0, A.jsx)(u, { children: (0, A.jsx)(c, { children: s }) });
      }));
  }))();
}
H();
export { V as Caption, B as Controls, z as Visualization };
//# sourceMappingURL=visualization-79c50c2a59c1.js.map
