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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./learning-block-path-6cee608f096f.js";
var h, g;
function _() {
  return (_ = e(() => {
    ((h = (e) =>
      e === `jobFinding` || e === `laborForceExit` ? e : `baseline`),
      (g = (e) => {
        let t = h(e),
          n = { employed: 120, unemployed: 8, outside: 72 },
          r = [
            [`employed`, `unemployed`, 3],
            [`unemployed`, `employed`, t === `jobFinding` ? 4 : 2],
            [`employed`, `outside`, 2],
            [`outside`, `employed`, 3],
            [`outside`, `unemployed`, 1],
            [`unemployed`, `outside`, t === `laborForceExit` ? 4 : 2],
          ].map(([e, t, r]) => ({
            from: e,
            to: t,
            millions: r,
            ratePercent: (r / n[e]) * 100,
          })),
          i = [`employed`, `unemployed`, `outside`],
          a = Object.fromEntries(
            i.map((e) => [
              e,
              n[e] -
                r
                  .filter((t) => t.from === e)
                  .reduce((e, t) => e + t.millions, 0),
            ]),
          ),
          o = Object.fromEntries(
            i.map((e) => [
              e,
              a[e] +
                r.filter((t) => t.to === e).reduce((e, t) => e + t.millions, 0),
            ]),
          );
        return {
          scenario: t,
          start: n,
          end: o,
          stayed: a,
          change: Object.fromEntries(i.map((e) => [e, o[e] - n[e]])),
          flows: r,
          laborForceStart: n.employed + n.unemployed,
          laborForceEnd: o.employed + o.unemployed,
          population: n.employed + n.unemployed + n.outside,
        };
      }));
  }))();
}
var v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U;
function W() {
  return (W = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      _(),
      (v = i()),
      (y = `var(--learning-block-color-primary)`),
      (b = `var(--learning-block-color-secondary)`),
      (x = `var(--learning-block-color-companion)`),
      (S = `var(--learning-block-accent)`),
      (C = `var(--bg-secondary)`),
      (w = `var(--border-light)`),
      (T = 360),
      (E = 316),
      (D = (e) => (e === `jobFinding` ? 1 : e === `laborForceExit` ? 2 : 0)),
      (O = (e) =>
        e === 1 ? `jobFinding` : e === 2 ? `laborForceExit` : `baseline`),
      (k = (e) => (e === `employed` ? y : e === `unemployed` ? b : x)),
      (A = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.laborForceFlows.amountShort`,
            defaultMessage: `{value}m`,
          },
          { value: e.formatNumber(t, { maximumFractionDigits: 1 }) },
        )),
      (j = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: 1,
        })),
      (M = (e) => ({
        employed: e.formatMessage({
          id: `learningBlock.laborForceFlows.employed`,
          defaultMessage: `Employed`,
        }),
        unemployed: e.formatMessage({
          id: `learningBlock.laborForceFlows.unemployed`,
          defaultMessage: `Unemployed`,
        }),
        outside: e.formatMessage({
          id: `learningBlock.laborForceFlows.outside`,
          defaultMessage: `Not in labor force`,
        }),
      })),
      (N = (e) => ({
        baseline: e.formatMessage({
          id: `learningBlock.laborForceFlows.baseline`,
          defaultMessage: `Baseline churn`,
        }),
        jobFinding: e.formatMessage({
          id: `learningBlock.laborForceFlows.finding`,
          defaultMessage: `Job finding`,
        }),
        laborForceExit: e.formatMessage({
          id: `learningBlock.laborForceFlows.exit`,
          defaultMessage: `Labor-force exit`,
        }),
      })),
      (P = (e, t, n, r) => ({
        left: `${(e / T) * 100}%`,
        top: `${(t / E) * 100}%`,
        width: `${(n / T) * 100}%`,
        height: `${(r / E) * 100}%`,
      })),
      (F = ({
        color: e,
        end: n,
        height: r,
        intl: i,
        stayed: a,
        start: o,
        title: s,
        width: c,
        x: l,
        y: u,
      }) =>
        (0, v.jsxs)(`div`, {
          className: `absolute flex flex-col items-center justify-center rounded-xl border px-1.5 text-center`,
          style: {
            ...P(l, u, c, r),
            backgroundColor: C,
            borderColor: w,
            borderInlineStartColor: e,
            borderInlineStartWidth: 4,
          },
          children: [
            (0, v.jsx)(`span`, {
              className: `text-token-text-primary block w-full text-xs leading-4 font-semibold text-balance`,
              style: { overflowWrap: `anywhere` },
              children: s,
            }),
            (0, v.jsxs)(`span`, {
              className: `block text-xs leading-4 font-semibold`,
              style: { color: e },
              children: [A(i, o), ` → `, A(i, n)],
            }),
            (0, v.jsx)(`span`, {
              className: `text-token-text-secondary block text-xs leading-4`,
              children: (0, v.jsx)(t, {
                id: `learningBlock.laborForceFlows.stayed`,
                defaultMessage: `{amount} stayed`,
                values: { amount: A(i, a) },
              }),
            }),
          ],
        })),
      (I = ({
        flow: e,
        highlighted: t,
        path: n,
        tangentFrom: r,
        tangentTo: i,
      }) =>
        (0, v.jsx)(m, {
          path: n,
          endTangent: { from: r, to: i },
          variant: `roundedArrowAccent`,
          color: t ? S : k(e.from),
          strokeWidth: 1.5 + e.millions * 0.75,
          arrowHeadLength: 8,
          arrowHeadHalfWidth: 5,
        })),
      (L = ({ flow: e, highlighted: t, intl: n, width: r, x: i, y: a }) =>
        (0, v.jsxs)(`span`, {
          className: `absolute text-center text-xs leading-4 font-semibold whitespace-nowrap`,
          style: { ...P(i, a, r, 18), color: t ? S : k(e.from) },
          children: [A(n, e.millions), ` · `, j(n, e.ratePercent)],
        })),
      (R = (e, t, n) => e.flows.find((e) => e.from === t && e.to === n)),
      (z = ({ analysis: e, intl: n }) => {
        let r = M(n),
          i = e.scenario === `jobFinding`,
          a = e.scenario === `laborForceExit`,
          o = R(e, `employed`, `unemployed`),
          s = R(e, `unemployed`, `employed`),
          c = R(e, `employed`, `outside`),
          l = R(e, `outside`, `employed`),
          u = R(e, `outside`, `unemployed`),
          d = R(e, `unemployed`, `outside`);
        return (0, v.jsxs)(`div`, {
          className: `relative mx-auto h-full w-full max-w-[383px]`,
          children: [
            (0, v.jsxs)(`svg`, {
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 ${T} ${E}`,
              preserveAspectRatio: `none`,
              "aria-hidden": `true`,
              children: [
                (0, v.jsx)(`rect`, {
                  x: 108,
                  y: 7,
                  width: 245,
                  height: 300,
                  rx: 18,
                  fill: `none`,
                  stroke: w,
                  strokeDasharray: `5 4`,
                }),
                (0, v.jsx)(I, {
                  flow: c,
                  path: `M 141 112 Q 87 153 70 226`,
                  tangentFrom: { x: 76, y: 205 },
                  tangentTo: { x: 70, y: 226 },
                  highlighted: !1,
                }),
                (0, v.jsx)(I, {
                  flow: l,
                  path: `M 111 226 Q 117 159 162 112`,
                  tangentFrom: { x: 144, y: 130 },
                  tangentTo: { x: 162, y: 112 },
                  highlighted: !1,
                }),
                (0, v.jsx)(I, {
                  flow: o,
                  path: `M 219 112 Q 273 153 290 226`,
                  tangentFrom: { x: 284, y: 205 },
                  tangentTo: { x: 290, y: 226 },
                  highlighted: !1,
                }),
                (0, v.jsx)(I, {
                  flow: s,
                  path: `M 249 226 Q 243 159 198 112`,
                  tangentFrom: { x: 216, y: 130 },
                  tangentTo: { x: 198, y: 112 },
                  highlighted: i,
                }),
                (0, v.jsx)(I, {
                  flow: u,
                  path: `M 120 244 L 240 244`,
                  tangentFrom: { x: 217, y: 244 },
                  tangentTo: { x: 240, y: 244 },
                  highlighted: !1,
                }),
                (0, v.jsx)(I, {
                  flow: d,
                  path: `M 240 283 L 120 283`,
                  tangentFrom: { x: 143, y: 283 },
                  tangentTo: { x: 120, y: 283 },
                  highlighted: a,
                }),
              ],
            }),
            (0, v.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-center text-xs leading-4 font-semibold whitespace-nowrap`,
              style: P(4, 10, 352, 18),
              children: (0, v.jsx)(t, {
                id: `learningBlock.laborForceFlows.laborForce`,
                defaultMessage: `Labor force · E + U · {start} → {end}`,
                values: {
                  start: A(n, e.laborForceStart),
                  end: A(n, e.laborForceEnd),
                },
              }),
            }),
            (0, v.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-center text-xs leading-4`,
              style: P(29, 190, 302, 18),
              children: (0, v.jsx)(t, {
                id: `learningBlock.laborForceFlows.flowKey`,
                defaultMessage: `Monthly flows · % of source`,
              }),
            }),
            (0, v.jsx)(L, {
              flow: c,
              highlighted: !1,
              intl: n,
              x: 29,
              y: 147,
              width: 98,
            }),
            (0, v.jsx)(L, {
              flow: l,
              highlighted: !1,
              intl: n,
              x: 94,
              y: 171,
              width: 98,
            }),
            (0, v.jsx)(L, {
              flow: o,
              highlighted: !1,
              intl: n,
              x: 233,
              y: 147,
              width: 98,
            }),
            (0, v.jsx)(L, {
              flow: s,
              highlighted: i,
              intl: n,
              x: 168,
              y: 171,
              width: 98,
            }),
            (0, v.jsx)(L, {
              flow: u,
              highlighted: !1,
              intl: n,
              x: 126,
              y: 222,
              width: 108,
            }),
            (0, v.jsx)(L, {
              flow: d,
              highlighted: a,
              intl: n,
              x: 126,
              y: 287,
              width: 108,
            }),
            (0, v.jsx)(F, {
              title: r.employed,
              start: e.start.employed,
              end: e.end.employed,
              stayed: e.stayed.employed,
              color: y,
              intl: n,
              x: 112,
              y: 30,
              width: 136,
              height: 82,
            }),
            (0, v.jsx)(F, {
              title: r.outside,
              start: e.start.outside,
              end: e.end.outside,
              stayed: e.stayed.outside,
              color: x,
              intl: n,
              x: 4,
              y: 215,
              width: 116,
              height: 90,
            }),
            (0, v.jsx)(F, {
              title: r.unemployed,
              start: e.start.unemployed,
              end: e.end.unemployed,
              stayed: e.stayed.unemployed,
              color: b,
              intl: n,
              x: 240,
              y: 215,
              width: 116,
              height: 90,
            }),
          ],
        });
      }),
      (B = ({ analysis: e }) => {
        let t = e.scenario === `jobFinding`,
          n = e.scenario === `laborForceExit`,
          r = (e, t, n, r, i) =>
            (0, v.jsx)(m, {
              path: e,
              endTangent: { from: t, to: n },
              variant: `roundedArrowAccent`,
              color: r,
              strokeWidth: i,
              arrowHeadLength: 4,
              arrowHeadHalfWidth: 2.5,
            });
        return (0, v.jsxs)(`div`, {
          className: `relative mx-auto h-full w-full max-w-[112px]`,
          children: [
            (0, v.jsxs)(`svg`, {
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 80 80`,
              preserveAspectRatio: `xMidYMid meet`,
              "aria-hidden": `true`,
              children: [
                r(
                  `M 34 25 Q 17 37 16 53`,
                  { x: 16, y: 46 },
                  { x: 16, y: 53 },
                  y,
                  2.3,
                ),
                r(
                  `M 25 52 Q 26 36 38 25`,
                  { x: 34, y: 29 },
                  { x: 38, y: 25 },
                  x,
                  2.8,
                ),
                r(
                  `M 46 25 Q 63 37 64 53`,
                  { x: 64, y: 46 },
                  { x: 64, y: 53 },
                  y,
                  2.8,
                ),
                r(
                  `M 55 52 Q 54 36 42 25`,
                  { x: 46, y: 29 },
                  { x: 42, y: 25 },
                  t ? S : b,
                  t ? 3.5 : 2.3,
                ),
                r(`M 28 58 L 52 58`, { x: 46, y: 58 }, { x: 52, y: 58 }, x, 2),
                r(
                  `M 52 68 L 28 68`,
                  { x: 34, y: 68 },
                  { x: 28, y: 68 },
                  n ? S : b,
                  n ? 3.5 : 2.3,
                ),
                (0, v.jsx)(`circle`, { cx: 40, cy: 15, r: 11, fill: y }),
                (0, v.jsx)(`circle`, { cx: 17, cy: 63, r: 11, fill: x }),
                (0, v.jsx)(`circle`, { cx: 63, cy: 63, r: 11, fill: b }),
              ],
            }),
            (0, v.jsx)(`span`, {
              className: `pointer-events-none absolute -translate-x-1/2 text-xs leading-4 font-semibold text-white`,
              style: { color: `var(--bg-primary)`, left: `50%`, top: `8%` },
              children: `E`,
            }),
            (0, v.jsx)(`span`, {
              className: `pointer-events-none absolute -translate-x-1/2 text-xs leading-4 font-semibold text-white`,
              style: { color: `var(--bg-primary)`, left: `21%`, top: `68%` },
              children: `N`,
            }),
            (0, v.jsx)(`span`, {
              className: `pointer-events-none absolute -translate-x-1/2 text-xs leading-4 font-semibold text-white`,
              style: { color: `var(--bg-primary)`, left: `79%`, top: `68%` },
              children: `U`,
            }),
          ],
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = g(e.scenario),
          a = M(n),
          o = N(n),
          s = (e, t) => {
            let r = R(i, e, t);
            return n.formatMessage(
              {
                id: `learningBlock.laborForceFlows.ariaFlow`,
                defaultMessage: `{from} to {to}: {amount} million, {rate} of {from}`,
              },
              {
                from: a[e],
                to: a[t],
                amount: n.formatNumber(r.millions, {
                  maximumFractionDigits: 1,
                }),
                rate: j(n, r.ratePercent),
              },
            );
          },
          c = n.formatMessage(
            {
              id: `learningBlock.laborForceFlows.ariaComplete`,
              defaultMessage: `{scenario}. Starting stocks in millions: employed {employedStart}, unemployed {unemployedStart}, not in the labor force {outsideStart}. Ending stocks: employed {employedEnd}, unemployed {unemployedEnd}, not in the labor force {outsideEnd}. Stayers: employed {employedStayed}, unemployed {unemployedStayed}, not in the labor force {outsideStayed}. Monthly flows: {employedToUnemployed}; {unemployedToEmployed}; {employedToOutside}; {outsideToEmployed}; {outsideToUnemployed}; {unemployedToOutside}. Labor force changes from {laborForceStart} to {laborForceEnd} million. All {population} million people are accounted for.`,
            },
            {
              scenario: o[i.scenario],
              employedStart: n.formatNumber(i.start.employed),
              unemployedStart: n.formatNumber(i.start.unemployed),
              outsideStart: n.formatNumber(i.start.outside),
              employedEnd: n.formatNumber(i.end.employed),
              unemployedEnd: n.formatNumber(i.end.unemployed),
              outsideEnd: n.formatNumber(i.end.outside),
              employedStayed: n.formatNumber(i.stayed.employed),
              unemployedStayed: n.formatNumber(i.stayed.unemployed),
              outsideStayed: n.formatNumber(i.stayed.outside),
              employedToUnemployed: s(`employed`, `unemployed`),
              unemployedToEmployed: s(`unemployed`, `employed`),
              employedToOutside: s(`employed`, `outside`),
              outsideToEmployed: s(`outside`, `employed`),
              outsideToUnemployed: s(`outside`, `unemployed`),
              unemployedToOutside: s(`unemployed`, `outside`),
              laborForceStart: n.formatNumber(i.laborForceStart),
              laborForceEnd: n.formatNumber(i.laborForceEnd),
              population: n.formatNumber(i.population),
            },
          ),
          l = t === `thumbnail`;
        return (0, v.jsx)(`div`, {
          className: l
            ? `text-token-text-primary h-full w-full`
            : `text-token-text-primary h-[274px] w-full sm:h-[300px]`,
          role: `img`,
          "aria-label": c,
          children: l
            ? (0, v.jsx)(B, { analysis: i })
            : (0, v.jsx)(z, { analysis: i, intl: n }),
        });
      }),
      (H = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = i.formatMessage({
            id: `learningBlock.laborForceFlows.controlLabel`,
            defaultMessage: `Scenario`,
          }),
          s = N(i);
        return (0, v.jsx)(l, {
          screenReaderContent: (0, v.jsx)(t, {
            id: `learningBlock.laborForceFlows.controlsDescription`,
            defaultMessage: `Choose a scenario to compare the same unemployment decline caused by job finding or by leaving the labor force.`,
          }),
          children: (0, v.jsx)(f, {
            inputs: [
              {
                ariaLabel: o,
                min: 0,
                max: 2,
                step: 1,
                value: D(h(n.scenario)),
                options: [
                  { value: 0, label: s.baseline },
                  { value: 1, label: s.jobFinding },
                  { value: 2, label: s.laborForceExit },
                ],
                onChange: (t) => {
                  e(
                    { scenario: O(t) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        let n = r(),
          i = g(e.scenario),
          a = i.flows
            .filter((e) => e.to === `unemployed`)
            .reduce((e, t) => e + t.millions, 0),
          o = i.flows
            .filter((e) => e.from === `unemployed`)
            .reduce((e, t) => e + t.millions, 0);
        return (0, v.jsx)(u, {
          children: (0, v.jsx)(c, {
            children:
              i.scenario === `baseline`
                ? (0, v.jsx)(t, {
                    id: `learningBlock.laborForceFlows.captionBaselineDerived`,
                    defaultMessage: `Unemployment is unchanged: {inflow} enter and {outflow} leave`,
                    values: { inflow: A(n, a), outflow: A(n, o) },
                  })
                : i.scenario === `jobFinding`
                  ? (0, v.jsx)(t, {
                      id: `learningBlock.laborForceFlows.captionFindingDerived`,
                      defaultMessage: `Unemployment falls {unemploymentChange} through job finding: employment rises {employmentChange}, labor force unchanged`,
                      values: {
                        unemploymentChange: A(n, Math.abs(i.change.unemployed)),
                        employmentChange: A(n, Math.abs(i.change.employed)),
                      },
                    })
                  : (0, v.jsx)(t, {
                      id: `learningBlock.laborForceFlows.captionExitDerived`,
                      defaultMessage: `Unemployment falls {unemploymentChange} through labor-force exit: employment unchanged, labor force falls {laborForceChange}`,
                      values: {
                        unemploymentChange: A(n, Math.abs(i.change.unemployed)),
                        laborForceChange: A(
                          n,
                          Math.abs(i.laborForceEnd - i.laborForceStart),
                        ),
                      },
                    }),
          }),
        });
      }));
  }))();
}
W();
export {
  U as LaborForceFlowsCaption,
  H as LaborForceFlowsControls,
  V as LaborForceFlowsVisualization,
};
//# sourceMappingURL=visualization-eabf8416f0f9.js.map
