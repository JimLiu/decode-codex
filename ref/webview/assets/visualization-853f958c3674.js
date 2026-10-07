import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
var _, v, y;
function b() {
  return (b = e(() => {
    ((_ = [
      { x: 1, y: 0 },
      { x: 2, y: 1.11 },
      { x: 3, y: 2.75 },
      { x: 4, y: 7.07 },
      { x: 6, y: 5.33 },
      { x: 7, y: 5.61 },
      { x: 9, y: 6.46 },
      { x: 12, y: 7.68 },
      { x: 16, y: 7.98 },
      { x: 20, y: 8.03 },
      { x: 24, y: 8.26 },
      { x: 28, y: 8.45 },
      { x: 34, y: 8.58 },
      { x: 40, y: 8.55 },
      { x: 48, y: 8.67 },
      { x: 56, y: 8.79 },
      { x: 62, y: 8.795 },
      { x: 84, y: 8.72 },
      { x: 92, y: 8.63 },
      { x: 119, y: 8.51 },
      { x: 141, y: 8.4 },
      { x: 160, y: 8.23 },
      { x: 180, y: 8.02 },
      { x: 200, y: 7.87 },
      { x: 220, y: 7.71 },
      { x: 235, y: 7.59 },
      { x: 250, y: 7.47 },
    ]),
      (v = (e) => (e === `fission` ? `fission` : `fusion`)),
      (y = (e) => {
        let t = v(e);
        return t === `fission`
          ? {
              reaction: t,
              reactant: { x: 235, y: 7.59 },
              products: [
                { x: 92, y: 8.63 },
                { x: 141, y: 8.4 },
              ],
            }
          : {
              reaction: t,
              reactant: { x: 12, y: 7.68 },
              products: [{ x: 24, y: 8.26 }],
            };
      }));
  }))();
}
var x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (t(),
      i(),
      d(),
      c(),
      p(),
      h(),
      b(),
      (x = r()),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-accent)`),
      (w = `var(--learning-block-color-companion)`),
      (T = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = y(e.initial_reaction),
          a = t === `thumbnail`,
          o = i.reaction === `fusion`,
          s = o
            ? r.formatMessage({
                id: `learningBlock.nuclearBindingEnergy.fusionAria`,
                defaultMessage: `Binding energy per nucleon rises steeply for light nuclei, peaks in the iron group, and declines for heavy nuclei. Two carbon-12 nuclei fuse into magnesium-24 at greater binding energy per nucleon, releasing energy.`,
              })
            : r.formatMessage({
                id: `learningBlock.nuclearBindingEnergy.fissionAria`,
                defaultMessage: `Binding energy per nucleon rises steeply for light nuclei, peaks in the iron group, and declines for heavy nuclei. Uranium-235 fissions into krypton-92 and barium-141 at greater binding energy per nucleon, releasing energy.`,
              }),
          c = r.formatMessage({
            id: `learningBlock.nuclearBindingEnergy.ironGroup`,
            defaultMessage: `Iron group · peak`,
          }),
          l = r.formatMessage({
            id: `learningBlock.nuclearBindingEnergy.fusionDirection`,
            defaultMessage: `Fusion`,
          }),
          u = r.formatMessage({
            id: `learningBlock.nuclearBindingEnergy.fissionDirection`,
            defaultMessage: `Fission`,
          }),
          d = r.formatMessage({
            id: `learningBlock.nuclearBindingEnergy.bindingEnergy`,
            defaultMessage: `Energy per nucleon (MeV)`,
          });
        return (0, x.jsx)(m, {
          ...g(t),
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 255, yMin: 0, yMax: 10.8 },
            paddingUnits: 0,
            equalScale: !1,
          },
          series: [
            {
              kind: `polyline`,
              points: _,
              stroke: S,
              strokeWidth: a ? 2.2 : 2.6,
            },
          ],
          polygons: [
            {
              kind: `highlight`,
              points: [
                { x: 54, y: 0 },
                { x: 66, y: 0 },
                { x: 66, y: 8.88 },
                { x: 54, y: 8.88 },
              ],
              fill: `var(--learning-block-accent-surface)`,
              opacity: 0.8,
            },
          ],
          segments: [
            ...(o
              ? [
                  {
                    from: { x: 10, y: 6.1 },
                    to: { x: 51, y: 7.18 },
                    stroke: C,
                    strokeWidth: a ? 2 : 2.5,
                    endMarker: `arrow`,
                    label: a ? void 0 : l,
                    labelStyle: `foreground_text`,
                    labelPlacement: `below`,
                    labelOffsetPx: 16,
                  },
                ]
              : [
                  {
                    from: { x: 230, y: 7.27 },
                    to: { x: 147, y: 8.12 },
                    stroke: C,
                    strokeWidth: a ? 2 : 2.5,
                    endMarker: `arrow`,
                    label: a ? void 0 : u,
                    labelStyle: `foreground_text`,
                    labelPlacement: `below`,
                    labelOffsetPx: 11,
                  },
                  {
                    from: { x: 230, y: 6.98 },
                    to: { x: 98, y: 8.34 },
                    stroke: C,
                    strokeWidth: a ? 2 : 2.5,
                    endMarker: `arrow`,
                  },
                ]),
          ],
          points: [
            ...(a
              ? []
              : [
                  {
                    x: 62,
                    y: 8.795,
                    label: c,
                    labelPosition: `right`,
                    labelStyle: `background_text`,
                    labelFontSize: 11,
                    appearance: { fill: S, radius: 3.5 },
                  },
                ]),
            {
              ...i.reactant,
              label: o ? `2 × ¹²C` : `²³⁵U`,
              labelPosition: o ? `below` : `above`,
              labelStyle: `foreground_text`,
              labelFontSize: a ? 9 : 11,
              appearance: { fill: C, radius: a ? 3.5 : 4.5 },
            },
            ...i.products.map((e, t) => ({
              ...e,
              label: o ? `²⁴Mg` : t === 0 ? `⁹²Kr` : `¹⁴¹Ba`,
              labelPosition: o || t === 0 ? `right` : `above`,
              labelStyle: `foreground_text`,
              labelFontSize: a ? 9 : 11,
              appearance: { fill: w, radius: a ? 3.5 : 4.5 },
            })),
          ],
          yAxisLabel: a ? void 0 : d,
          yAxisLabelFormat: `text`,
          xAxisLabel: a
            ? void 0
            : r.formatMessage({
                id: `learningBlock.nuclearBindingEnergy.massNumber`,
                defaultMessage: `Mass number (A)`,
              }),
          xAxisLabelFormat: `text`,
          ariaLabel: s,
          wideLayoutWidth: a ? void 0 : `44rem`,
        });
      }),
      (E = ({ values: e, setValues: t }) => {
        let r = n(),
          i = v(e.initial_reaction),
          a = l([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.nuclearBindingEnergy.fusionOption`,
                defaultMessage: `Fusion`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.nuclearBindingEnergy.fissionOption`,
                defaultMessage: `Fission`,
              }),
            },
          ]);
        return (0, x.jsx)(o, {
          children: (0, x.jsx)(f, {
            inputs: [
              u(`initial_reaction`, { min: 0, max: 1, step: 1 }, e, t, {
                value: i === `fusion` ? 0 : 1,
                mapValue: (e) => (e === 0 ? `fusion` : `fission`),
                options: a,
                variable: r.formatMessage({
                  id: `learningBlock.nuclearBindingEnergy.reactionLabel`,
                  defaultMessage: `Reaction`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.nuclearBindingEnergy.reactionAria`,
                  defaultMessage: `Select a nuclear reaction`,
                }),
              }),
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let t = n(),
          r = v(e.initial_reaction);
        return (0, x.jsx)(s, {
          children: (0, x.jsx)(a, {
            content:
              r === `fusion`
                ? t.formatMessage({
                    id: `learningBlock.nuclearBindingEnergy.fusionCaption`,
                    defaultMessage: `Two carbon-12 nuclei fuse into magnesium-24; tighter binding releases energy`,
                  })
                : t.formatMessage({
                    id: `learningBlock.nuclearBindingEnergy.fissionCaption`,
                    defaultMessage: `Uranium-235 fissions into krypton-92 and barium-141; tighter binding releases energy`,
                  }),
          }),
        });
      }));
  }))();
}
O();
export { D as Caption, E as Controls, T as Visualization };
//# sourceMappingURL=visualization-853f958c3674.js.map
