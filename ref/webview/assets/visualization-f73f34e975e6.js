import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as m,
  i as h,
  n as g,
  r as _,
  t as v,
} from "./model-8b9f3f1fca9b.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      h(),
      (y = r()),
      (b = 384),
      (x = 320),
      (S = 48),
      (C = 70),
      (w = 196 / v.length),
      (T = 26),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-accent-surface)`),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--border-heavy)`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = (e) => S + e * T),
      (N = (e) => C + w * e + w / 2),
      (P = ({
        x: e,
        y: t,
        width: n,
        height: r,
        children: i,
        emphasized: a = !1,
        align: o = `center`,
      }) =>
        (0, y.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          overflow: `visible`,
          "data-i18n-text-region": !0,
          children: (0, y.jsx)(`div`, {
            className: `text-token-text-primary flex h-full w-full items-center overflow-hidden whitespace-normal ${o === `start` ? `justify-start text-left` : o === `end` ? `justify-end text-right` : `justify-center text-center`}`,
            children: (0, y.jsx)(`span`, {
              className: a ? `text-xs font-semibold` : `text-xs`,
              children: i,
            }),
          }),
        })),
      (F = (e, t) =>
        e.formatList(
          t.map(({ id: e }) => e),
          { type: `conjunction` },
        )),
      (I = (e, t) => {
        let { both: n, currentOnly: r, newOnly: i, selectedMonth: a } = _(t),
          o = [];
        return (
          n.length > 0 &&
            o.push(
              e.formatMessage(
                {
                  id: `learningBlock.incidenceVsPrevalence.caption.both`,
                  defaultMessage: `{people} {count, plural, one {counts} other {count}} as both new and current cases`,
                },
                { people: F(e, n), count: n.length },
              ),
            ),
          i.length > 0 &&
            o.push(
              e.formatMessage(
                {
                  id: `learningBlock.incidenceVsPrevalence.caption.newOnly`,
                  defaultMessage: `{people} {count, plural, one {counts} other {count}} as new cases only`,
                },
                { people: F(e, i), count: i.length },
              ),
            ),
          r.length > 0 &&
            o.push(
              e.formatMessage(
                {
                  id: `learningBlock.incidenceVsPrevalence.caption.currentOnly`,
                  defaultMessage: `{people} {count, plural, one {counts} other {count}} as current cases only`,
                },
                { people: F(e, r), count: r.length },
              ),
            ),
          o.length === 0
            ? e.formatMessage(
                {
                  id: `learningBlock.incidenceVsPrevalence.caption.none`,
                  defaultMessage: `Month {month} has no new or current cases`,
                },
                { month: a },
              )
            : e.formatList(o, { type: `conjunction` })
        );
      }),
      (L = ({ values: e }) => {
        let t = n();
        return (0, y.jsx)(l, { children: (0, y.jsx)(s, { content: I(t, e) }) });
      }),
      (R = ({ values: e, setValues: t }) => {
        let r = n(),
          { selectedMonth: a } = m(e),
          o = r.formatMessage({
            id: `learningBlock.incidenceVsPrevalence.control.month`,
            defaultMessage: `Month`,
          }),
          s = r.formatMessage(
            {
              id: `learningBlock.incidenceVsPrevalence.control.monthValue`,
              defaultMessage: `Month {month} of 12`,
            },
            { month: a },
          );
        return (0, y.jsx)(c, {
          children: (0, y.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, y.jsx)(d, {
              inputs: [
                {
                  ariaLabel: o,
                  ariaValueText: s,
                  min: g.min,
                  max: g.max,
                  step: g.step,
                  sliderStyle: `stepped`,
                  value: a,
                  variable: o,
                  variableFormat: `text`,
                  formatValueForInput: (e) => String(Math.round(e)),
                  onChange: (e) =>
                    t(
                      (t) => ({ ...t, selectedMonth: Math.round(e) }),
                      i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (z = (e) => new Set(e.map(({ id: e }) => e))),
      (B = ({ values: e, presentationMode: t }) => {
        let r = n(),
          { selectedMonth: i, newCases: a, currentCases: o } = _(e),
          s = z(a),
          c = z(o),
          l = M(i - 1),
          u = M(i),
          d = t === `thumbnail`,
          f = r.formatMessage(
            {
              id: `learningBlock.incidenceVsPrevalence.label.newCases`,
              defaultMessage: `Month {month} interval · New cases: {count}`,
            },
            { month: i, count: a.length },
          ),
          m = r.formatMessage(
            {
              id: `learningBlock.incidenceVsPrevalence.label.currentCases`,
              defaultMessage: `End of month {month} · Current cases: {count}`,
            },
            { month: i, count: o.length },
          ),
          h = r.formatMessage(
            {
              id: `learningBlock.incidenceVsPrevalence.label.newCasesCompact`,
              defaultMessage: `New: {count}`,
            },
            { count: a.length },
          ),
          g = r.formatMessage(
            {
              id: `learningBlock.incidenceVsPrevalence.label.currentCasesCompact`,
              defaultMessage: `Current: {count}`,
            },
            { count: o.length },
          ),
          S = r.formatMessage(
            {
              id: `learningBlock.incidenceVsPrevalence.visualization.ariaLabel`,
              defaultMessage: `Fixed cohort illness timeline for month {month}. The incidence interval contains {newCount} new cases: {newPeople}. At the end-of-month point, the point-prevalence numerator contains {currentCount} current cases: {currentPeople}.`,
            },
            {
              month: i,
              newCount: a.length,
              newPeople:
                a.length > 0
                  ? F(r, a)
                  : r.formatMessage({
                      id: `learningBlock.incidenceVsPrevalence.label.none`,
                      defaultMessage: `none`,
                    }),
              currentCount: o.length,
              currentPeople:
                o.length > 0
                  ? F(r, o)
                  : r.formatMessage({
                      id: `learningBlock.incidenceVsPrevalence.label.none`,
                      defaultMessage: `none`,
                    }),
            },
          );
        return (0, y.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${d ? `p-1` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, y.jsxs)(`svg`, {
            role: `img`,
            "aria-label": S,
            viewBox: `0 0 ${b} ${x}`,
            className: `block h-full max-h-[320px] w-full max-w-[480px]`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, y.jsx)(`rect`, {
                x: l,
                y: 64,
                width: T,
                height: 208,
                rx: 4,
                fill: D,
              }),
              (0, y.jsx)(p, {
                from: { x: 28, y: 48 },
                to: { x: 180, y: 48 },
                color: E,
                strokeWidth: 3,
              }),
              (0, y.jsx)(P, {
                x: 28,
                y: 10,
                width: 152,
                height: 34,
                emphasized: !0,
                children: d ? h : f,
              }),
              (0, y.jsx)(p, {
                from: { x: 204, y: 48 },
                to: { x: 356, y: 48 },
                color: k,
                strokeWidth: 3,
              }),
              (0, y.jsx)(P, {
                x: 204,
                y: 10,
                width: 152,
                height: 34,
                emphasized: !0,
                children: d ? g : m,
              }),
              Array.from({ length: 13 }, (e, t) => {
                let n = M(t),
                  r = t === i;
                return (0, y.jsx)(
                  p,
                  {
                    from: { x: n, y: 66 },
                    to: { x: n, y: 270 },
                    variant: r ? `solidAccent` : `guideDashed`,
                    color: r ? k : A,
                    strokeWidth: r ? 2 : 1,
                    opacity: r ? 1 : 0.22,
                  },
                  t,
                );
              }),
              v.map((e, t) => {
                let n = N(t),
                  r = M(e.onsetMonth),
                  i = M(e.recoveryMonth),
                  a = s.has(e.id),
                  o = c.has(e.id);
                return (0, y.jsxs)(
                  `g`,
                  {
                    "aria-hidden": `true`,
                    children: [
                      (0, y.jsx)(P, {
                        x: 4,
                        y: n - w / 2,
                        width: 36,
                        height: w,
                        align: `end`,
                        emphasized: a || o,
                        children: e.id,
                      }),
                      (0, y.jsx)(p, {
                        from: { x: r, y: n },
                        to: { x: i, y: n },
                        variant: `cappedNeutral`,
                        color: O,
                        strokeWidth: o ? 3 : 2,
                        opacity: a || o ? 1 : 0.42,
                        capLength: 6,
                      }),
                      (0, y.jsx)(`circle`, {
                        cx: r,
                        cy: n,
                        r: a ? 4.5 : 3,
                        fill: a ? E : j,
                        stroke: a ? E : O,
                        strokeWidth: a ? 2 : 1.5,
                      }),
                      o
                        ? (0, y.jsx)(`circle`, {
                            cx: u,
                            cy: n,
                            r: 4.5,
                            fill: k,
                            stroke: j,
                            strokeWidth: 1.5,
                          })
                        : null,
                    ],
                  },
                  e.id,
                );
              }),
              Array.from({ length: 12 }, (e, t) => {
                let n = t + 1;
                return d && n !== 1 && n !== 6 && n !== 12
                  ? null
                  : (0, y.jsx)(
                      P,
                      {
                        x: M(t),
                        y: 274,
                        width: T,
                        height: 22,
                        emphasized: n === i,
                        children: String(n),
                      },
                      n,
                    );
              }),
            ],
          }),
        });
      }));
  }))();
}
V();
export {
  L as IncidenceVsPrevalenceCaption,
  R as IncidenceVsPrevalenceControls,
  B as IncidenceVsPrevalenceVisualization,
};
//# sourceMappingURL=visualization-f73f34e975e6.js.map
