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
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
var b, x, S, C, w;
function T() {
  return (T = e(() => {
    ((b = [`2-chloro-2-butene`, `first-point-of-difference example`]),
      (x = [`E`, `Z`]),
      (S = (e) => ({
        example: b.includes(e.example) ? e.example : `2-chloro-2-butene`,
        configuration: x.includes(e.configuration) ? e.configuration : `E`,
      })),
      (C = (e, t) => S({ ...S(e), ...t })),
      (w = (e) => {
        let t = S(e),
          n = t.example === `2-chloro-2-butene`,
          r = n ? `Cl` : `CH₂CH₃`,
          i = n ? `CH₃` : `CH₂Cl`,
          a = n ? `H` : `CH₂CH₃`,
          o = t.configuration === `E`;
        return {
          ...t,
          left: {
            top: { formula: `CH₃`, priority: `lower` },
            bottom: { formula: r, priority: `higher` },
          },
          right: {
            top: o
              ? { formula: i, priority: `higher` }
              : { formula: a, priority: `lower` },
            bottom: o
              ? { formula: a, priority: `lower` }
              : { formula: i, priority: `higher` },
          },
          relationship: t.configuration === `E` ? `opposite` : `same`,
          comparison: n ? `atomic-number` : `first-point`,
        };
      }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      v(),
      g(),
      T(),
      (E = a()),
      (D = t({
        example: {
          id: `learningBlock.alkeneEZStereochemistry.example`,
          defaultMessage: `Example`,
        },
        direct: {
          id: `learningBlock.alkeneEZStereochemistry.direct`,
          defaultMessage: `Atomic`,
        },
        firstPoint: {
          id: `learningBlock.alkeneEZStereochemistry.firstPoint`,
          defaultMessage: `First point`,
        },
        configuration: {
          id: `learningBlock.alkeneEZStereochemistry.configuration`,
          defaultMessage: `Configuration`,
        },
        higher: {
          id: `learningBlock.alkeneEZStereochemistry.higher`,
          defaultMessage: `Higher`,
        },
        lower: {
          id: `learningBlock.alkeneEZStereochemistry.lower`,
          defaultMessage: `Lower`,
        },
        left: {
          id: `learningBlock.alkeneEZStereochemistry.left`,
          defaultMessage: `Left`,
        },
        right: {
          id: `learningBlock.alkeneEZStereochemistry.right`,
          defaultMessage: `Right`,
        },
        caption: {
          id: `learningBlock.alkeneEZStereochemistry.caption`,
          defaultMessage: `{configuration}: {leftHigh} and {rightHigh} are higher priority on {relationship}`,
        },
        oppositeWord: {
          id: `learningBlock.alkeneEZStereochemistry.oppositeWord`,
          defaultMessage: `opposite sides`,
        },
        sameWord: {
          id: `learningBlock.alkeneEZStereochemistry.sameWord`,
          defaultMessage: `the same side`,
        },
        aria: {
          id: `learningBlock.alkeneEZStereochemistry.aria`,
          defaultMessage: `{configuration} alkene. Left carbon: {leftHigh} higher priority and {leftLow} lower priority. Right carbon: {rightHigh} higher priority and {rightLow} lower priority. The two higher-priority groups are on {relationship}.`,
        },
      })),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-accent)`),
      (A = `var(--text-secondary)`),
      (j = (e, t) => ({
        left: `${(e / 520) * 100}%`,
        top: `${(t / 230) * 100}%`,
      })),
      (M = ({ value: e, x: t, y: n }) => {
        let r = i(),
          a = e.priority === `higher`;
        return (0, E.jsxs)(`div`, {
          className: `absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center whitespace-nowrap`,
          style: j(t, n),
          children: [
            (0, E.jsx)(`span`, {
              className: `text-xs font-semibold`,
              style: { color: a ? k : `var(--text-primary)` },
              children: e.formula,
            }),
            (0, E.jsx)(`span`, {
              className: `text-xs`,
              style: { color: a ? k : `var(--text-tertiary)` },
              children: r.formatMessage(a ? D.higher : D.lower),
            }),
          ],
        });
      }),
      (N = (e) =>
        e.top.priority === `higher` ? e.top.formula : e.bottom.formula),
      (P = (e) =>
        e.top.priority === `lower` ? e.top.formula : e.bottom.formula),
      (F = ({ model: e }) =>
        (0, E.jsxs)(`div`, {
          className: `relative w-full max-w-[520px]`,
          style: { aspectRatio: `520 / 230` },
          children: [
            (0, E.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 520 230`,
              children: [
                (0, E.jsx)(_, {
                  from: { x: 227, y: 111 },
                  to: { x: 293, y: 111 },
                  color: O,
                  strokeWidth: 3,
                }),
                (0, E.jsx)(_, {
                  from: { x: 227, y: 119 },
                  to: { x: 293, y: 119 },
                  color: O,
                  strokeWidth: 3,
                }),
                [
                  { from: { x: 223, y: 115 }, to: { x: 156, y: 61 }, high: !1 },
                  {
                    from: { x: 223, y: 115 },
                    to: { x: 156, y: 169 },
                    high: !0,
                  },
                  {
                    from: { x: 297, y: 115 },
                    to: { x: 364, y: 61 },
                    high: e.right.top.priority === `higher`,
                  },
                  {
                    from: { x: 297, y: 115 },
                    to: { x: 364, y: 169 },
                    high: e.right.bottom.priority === `higher`,
                  },
                ].map((e, t) =>
                  (0, E.jsx)(
                    _,
                    {
                      from: e.from,
                      to: e.to,
                      color: e.high ? k : A,
                      strokeWidth: e.high ? 2.6 : 2,
                    },
                    t,
                  ),
                ),
                (0, E.jsx)(_, {
                  from: { x: 260, y: 31 },
                  to: { x: 260, y: 199 },
                  variant: `guideDashed`,
                  color: `var(--text-tertiary)`,
                  strokeWidth: 1.25,
                  dashArray: `3 5`,
                }),
              ],
            }),
            (0, E.jsx)(`span`, {
              className: `bg-token-main-surface-primary text-token-text-primary absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-semibold`,
              style: j(218, 115),
              children: `C`,
            }),
            (0, E.jsx)(`span`, {
              className: `bg-token-main-surface-primary text-token-text-primary absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-semibold`,
              style: j(302, 115),
              children: `C`,
            }),
            (0, E.jsx)(M, { value: e.left.top, x: 123, y: 47 }),
            (0, E.jsx)(M, { value: e.left.bottom, x: 123, y: 183 }),
            (0, E.jsx)(M, { value: e.right.top, x: 397, y: 47 }),
            (0, E.jsx)(M, { value: e.right.bottom, x: 397, y: 183 }),
          ],
        })),
      (I = ({ model: e }) =>
        (0, E.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 80 80`,
          children: [
            (0, E.jsx)(_, {
              from: { x: 32, y: 37 },
              to: { x: 48, y: 37 },
              color: O,
              strokeWidth: 2.4,
            }),
            (0, E.jsx)(_, {
              from: { x: 32, y: 43 },
              to: { x: 48, y: 43 },
              color: O,
              strokeWidth: 2.4,
            }),
            [
              { from: { x: 30, y: 40 }, to: { x: 13, y: 19 }, high: !1 },
              { from: { x: 30, y: 40 }, to: { x: 13, y: 61 }, high: !0 },
              {
                from: { x: 50, y: 40 },
                to: { x: 67, y: 19 },
                high: e.right.top.priority === `higher`,
              },
              {
                from: { x: 50, y: 40 },
                to: { x: 67, y: 61 },
                high: e.right.bottom.priority === `higher`,
              },
            ].map((e, t) =>
              (0, E.jsx)(
                _,
                {
                  from: e.from,
                  to: e.to,
                  color: e.high ? k : A,
                  strokeWidth: e.high ? 2.4 : 1.7,
                },
                t,
              ),
            ),
            (0, E.jsx)(`circle`, {
              cx: `30`,
              cy: `40`,
              r: `4`,
              fill: `var(--bg-primary)`,
            }),
            (0, E.jsx)(`circle`, {
              cx: `50`,
              cy: `40`,
              r: `4`,
              fill: `var(--bg-primary)`,
            }),
            (0, E.jsx)(`circle`, { cx: `13`, cy: `61`, r: `3`, fill: k }),
            (0, E.jsx)(`circle`, {
              cx: `67`,
              cy: e.right.top.priority === `higher` ? `19` : `61`,
              r: `3`,
              fill: k,
            }),
          ],
        })),
      (L = ({ values: e, presentationMode: t = `standard` }) => {
        let n = i(),
          r = w(e),
          a = t === `thumbnail`;
        return (0, E.jsx)(`div`, {
          role: `img`,
          "aria-label": n.formatMessage(D.aria, {
            configuration: r.configuration,
            leftHigh: N(r.left),
            leftLow: P(r.left),
            rightHigh: N(r.right),
            rightLow: P(r.right),
            relationship: n.formatMessage(
              r.relationship === `opposite` ? D.oppositeWord : D.sameWord,
            ),
          }),
          className: a
            ? `text-token-text-primary flex h-full w-full items-center justify-center p-2`
            : `text-token-text-primary mx-auto flex h-full min-h-0 w-full max-w-[720px] items-center justify-center px-6 pb-6`,
          children: a
            ? (0, E.jsx)(I, { model: r })
            : (0, E.jsx)(F, { model: r }),
        });
      }),
      (R = ({ values: e, setValues: t }) => {
        let r = i(),
          a = w(e),
          s = p([
            {
              value: 0,
              label: r.formatMessage(D.direct),
              ariaLabel: r.formatMessage(D.direct),
            },
            {
              value: 1,
              label: r.formatMessage(D.firstPoint),
              ariaLabel: r.formatMessage(D.firstPoint),
            },
          ]),
          c = p(x.map((e, t) => ({ value: t, label: e, ariaLabel: e })));
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(n, {
            id: `learningBlock.alkeneEZStereochemistry.help`,
            defaultMessage: `Choose an alkene example and an E or Z arrangement. At each end, compare the two attached groups and then compare the positions of the two higher-priority groups.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: x.indexOf(a.configuration),
                options: c,
                variable: `E / Z`,
                variableFormat: `text`,
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage(D.configuration),
                onChange: (e) =>
                  t(
                    (t) => C(t, { configuration: x[Math.round(e)] ?? `E` }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: b.indexOf(a.example),
                options: s,
                variable: r.formatMessage(D.example),
                variableFormat: `text`,
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage(D.example),
                onChange: (e) =>
                  t(
                    (t) =>
                      C(t, {
                        example: b[Math.round(e)] ?? `2-chloro-2-butene`,
                      }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let t = i(),
          n = w(e),
          r = y(t.formatMessage(D.left)),
          a = y(t.formatMessage(D.right)),
          o =
            n.comparison === `atomic-number`
              ? `${r}:\\ \\mathrm{Cl}>\\mathrm{C}`
              : `${r}:\\ (\\mathrm{C},\\mathrm{H},\\mathrm{H})>(\\mathrm{H},\\mathrm{H},\\mathrm{H})`,
          s =
            n.comparison === `atomic-number`
              ? `${a}:\\ \\mathrm{C}>\\mathrm{H}`
              : `${a}:\\ (\\mathrm{Cl},\\mathrm{H},\\mathrm{H})>(\\mathrm{C},\\mathrm{H},\\mathrm{H})`;
        return (0, E.jsxs)(d, {
          children: [
            (0, E.jsx)(l, { content: o, format: `katex` }),
            (0, E.jsx)(l, { content: s, format: `katex` }),
            (0, E.jsx)(l, {
              content: t.formatMessage(D.caption, {
                configuration: n.configuration,
                leftHigh: N(n.left),
                rightHigh: N(n.right),
                relationship: t.formatMessage(
                  n.relationship === `opposite` ? D.oppositeWord : D.sameWord,
                ),
              }),
            }),
          ],
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-1ef97234c01f.js.map
