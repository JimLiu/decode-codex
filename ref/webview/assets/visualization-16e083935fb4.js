import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { i as l, o as u } from "./format-number-input-b026fe0339b2.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { a as m, t as h } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  a as g,
  r as _,
  t as v,
} from "./production-possibilities-ac07e1edadc7.js";
import { n as y, t as b } from "./type-f06e3a1bfe5a.js";
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (g(),
      b(),
      (x = {
        min: y.parameters.wheat.min,
        max: y.parameters.wheat.max,
        step: 0.1,
      }),
      (S = {
        wheat: y.parameters.wheat.defaultValue,
        computers: y.parameters.computers.defaultValue,
      }),
      (C = (e, t) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(x.max, Math.max(x.min, e))
          : t),
      (w = (e) => ({
        wheat: C(e.wheat, S.wheat),
        computers: C(e.computers, S.computers),
      })),
      (T = (e) => _(e, x.max)),
      (E = v),
      (D = x.step / 2 + 2 ** -52),
      (O = (e) => {
        let t = w(e),
          n = T(t.wheat),
          r = t.computers - n,
          i = Math.abs(r) <= D ? `on` : r < 0 ? `inside` : `outside`;
        return {
          ...t,
          good1: t.wheat,
          good2: t.computers,
          position: i,
          point: { x: t.wheat, y: t.computers },
          frontierGood2: n,
          isAttainable: i !== `outside`,
          isEfficient: i === `on`,
        };
      }));
  }))();
}
var A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (n(),
      a(),
      f(),
      m(),
      l(),
      k(),
      (A = i()),
      (j = t({
        good1: {
          id: `learningBlock.productionPossibilitiesFrontier.axis.good1`,
          defaultMessage: `Good 1`,
        },
        good2: {
          id: `learningBlock.productionPossibilitiesFrontier.axis.good2`,
          defaultMessage: `Good 2`,
        },
        controlsHelp: {
          id: `learningBlock.productionPossibilitiesFrontier.controls.help`,
          defaultMessage: `Adjust the production of each good to see whether the combination is attainable and productively efficient.`,
        },
        visibleControlsHelp: {
          id: `learningBlock.productionPossibilitiesFrontier.controls.visibleHelp`,
          defaultMessage: `Move the point with Good 1 and Good 2, then check its classification.`,
        },
        selectedPointLabel: {
          id: `learningBlock.productionPossibilitiesFrontier.point.selectedLabel`,
          defaultMessage: `P`,
        },
        captionInside: {
          id: `learningBlock.productionPossibilitiesFrontier.caption.good1AndGood2Inside`,
          defaultMessage: `{quantity1Count, plural, one {{quantity1} unit of Good 1} other {{quantity1} units of Good 1}} and {quantity2Count, plural, one {{quantity2} unit of Good 2} other {{quantity2} units of Good 2}}: attainable but inefficient`,
        },
        captionOn: {
          id: `learningBlock.productionPossibilitiesFrontier.caption.good1AndGood2On`,
          defaultMessage: `{quantity1Count, plural, one {{quantity1} unit of Good 1} other {{quantity1} units of Good 1}} and {quantity2Count, plural, one {{quantity2} unit of Good 2} other {{quantity2} units of Good 2}}: attainable and efficient`,
        },
        captionOutside: {
          id: `learningBlock.productionPossibilitiesFrontier.caption.good1AndGood2Outside`,
          defaultMessage: `{quantity1Count, plural, one {{quantity1} unit of Good 1} other {{quantity1} units of Good 1}} and {quantity2Count, plural, one {{quantity2} unit of Good 2} other {{quantity2} units of Good 2}}: unattainable with current resources`,
        },
        ariaInside: {
          id: `learningBlock.productionPossibilitiesFrontier.visual.aria.good1AndGood2Inside`,
          defaultMessage: `Production possibilities curve with {quantity1Count, plural, one {{quantity1} unit of Good 1} other {{quantity1} units of Good 1}} and {quantity2Count, plural, one {{quantity2} unit of Good 2} other {{quantity2} units of Good 2}} inside the frontier. This combination is attainable but productively inefficient.`,
        },
        ariaOn: {
          id: `learningBlock.productionPossibilitiesFrontier.visual.aria.good1AndGood2On`,
          defaultMessage: `Production possibilities curve with {quantity1Count, plural, one {{quantity1} unit of Good 1} other {{quantity1} units of Good 1}} and {quantity2Count, plural, one {{quantity2} unit of Good 2} other {{quantity2} units of Good 2}} on the frontier. This combination is attainable and productively efficient.`,
        },
        ariaOutside: {
          id: `learningBlock.productionPossibilitiesFrontier.visual.aria.good1AndGood2Outside`,
          defaultMessage: `Production possibilities curve with {quantity1Count, plural, one {{quantity1} unit of Good 1} other {{quantity1} units of Good 1}} and {quantity2Count, plural, one {{quantity2} unit of Good 2} other {{quantity2} units of Good 2}} outside the frontier. This combination is unattainable with current resources and technology.`,
        },
      })),
      (M = (e) =>
        e === `inside`
          ? j.captionInside
          : e === `on`
            ? j.captionOn
            : j.captionOutside),
      (N = (e) =>
        e === `inside` ? j.ariaInside : e === `on` ? j.ariaOn : j.ariaOutside),
      (P = ({ values: e, setValues: t }) => {
        let n = r(),
          i = w(e);
        return (0, A.jsxs)(s, {
          screenReaderContent: n.formatMessage(j.controlsHelp),
          children: [
            (0, A.jsx)(`div`, {
              className: `text-token-text-secondary text-center text-xs leading-4`,
              children: n.formatMessage(j.visibleControlsHelp),
            }),
            (0, A.jsx)(p, {
              inputs: [
                d(`wheat`, x, i, t, {
                  variable: n.formatMessage(j.good1),
                  variableFormat: `text`,
                  ariaLabel: n.formatMessage(j.good1),
                }),
                d(`computers`, x, i, t, {
                  variable: n.formatMessage(j.good2),
                  variableFormat: `text`,
                  ariaLabel: n.formatMessage(j.good2),
                }),
              ],
            }),
          ],
        });
      }),
      (F = ({ values: e }) => {
        let t = r(),
          n = O(e);
        return (0, A.jsx)(c, {
          children: (0, A.jsx)(o, {
            content: t.formatMessage(M(n.position), {
              quantity1Count: u(n.good1, { maximumFractionDigits: 2 }),
              quantity1: t.formatNumber(n.good1, { maximumFractionDigits: 2 }),
              quantity2Count: u(n.good2, { maximumFractionDigits: 2 }),
              quantity2: t.formatNumber(n.good2, { maximumFractionDigits: 2 }),
            }),
          }),
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = O(e),
          a =
            i.good1 <= 1 && i.good2 >= 8
              ? `below`
              : i.good1 <= 1 && i.good2 <= 1
                ? `above`
                : void 0,
          o = [
            {
              id: `ppc-frontier`,
              kind: `polyline`,
              points: E,
              stroke: `var(--learning-block-color-primary)`,
            },
          ];
        return (0, A.jsx)(h, {
          presentationMode: t,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 10, yMin: 0, yMax: 10 },
            paddingUnits: 0,
            equalScale: !1,
            refreshOnDataChange: !1,
          },
          xAxisLabel: n.formatMessage(j.good1),
          yAxisLabel: n.formatMessage(j.good2),
          series: o,
          shadedArea: {
            xStart: 0,
            xEnd: x.max,
            baseline: 0,
            seriesId: `ppc-frontier`,
            fill: `color-mix(in srgb, var(--text-tertiary) 8%, transparent)`,
          },
          points: [
            {
              ...i.point,
              label: n.formatMessage(j.selectedPointLabel),
              labelPosition: a,
              labelStyle: `foreground_text`,
              appearance: { fill: `var(--learning-block-accent)` },
              active: !0,
            },
          ],
          showCoordinateTooltip: !1,
          ariaLabel: n.formatMessage(N(i.position), {
            quantity1Count: u(i.good1),
            quantity1: n.formatNumber(i.good1),
            quantity2Count: u(i.good2),
            quantity2: n.formatNumber(i.good2),
          }),
        });
      }));
  }))();
}
L();
export { F as Caption, P as Controls, I as Visualization };
//# sourceMappingURL=visualization-16e083935fb4.js.map
