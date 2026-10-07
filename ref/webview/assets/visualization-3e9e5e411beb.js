import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./type-84ec9bea3a73.js";
var g;
function _() {
  return (_ = e(() => {
    g = (e, t) => {
      switch (t) {
        case `H`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.hydrogen`,
            defaultMessage: `Hydrogen`,
          });
        case `He`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.helium`,
            defaultMessage: `Helium`,
          });
        case `Li`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.lithium`,
            defaultMessage: `Lithium`,
          });
        case `Be`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.beryllium`,
            defaultMessage: `Beryllium`,
          });
        case `B`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.boron`,
            defaultMessage: `Boron`,
          });
        case `C`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.carbon`,
            defaultMessage: `Carbon`,
          });
        case `N`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.nitrogen`,
            defaultMessage: `Nitrogen`,
          });
        case `O`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.oxygen`,
            defaultMessage: `Oxygen`,
          });
        case `F`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.fluorine`,
            defaultMessage: `Fluorine`,
          });
        case `Ne`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.neon`,
            defaultMessage: `Neon`,
          });
        case `Na`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.sodium`,
            defaultMessage: `Sodium`,
          });
        case `Mg`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.magnesium`,
            defaultMessage: `Magnesium`,
          });
        case `Al`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.aluminum`,
            defaultMessage: `Aluminum`,
          });
        case `Si`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.silicon`,
            defaultMessage: `Silicon`,
          });
        case `P`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.phosphorus`,
            defaultMessage: `Phosphorus`,
          });
        case `S`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.sulfur`,
            defaultMessage: `Sulfur`,
          });
        case `Cl`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.chlorine`,
            defaultMessage: `Chlorine`,
          });
        case `Ar`:
          return e.formatMessage({
            id: `learningBlock.lewisDotSymbols.element.argon`,
            defaultMessage: `Argon`,
          });
      }
    };
  }))();
}
var v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (h(),
      (v = [
        { symbol: `H`, group: 1, period: 1, valence: 1 },
        { symbol: `He`, group: 18, period: 1, valence: 2 },
        { symbol: `Li`, group: 1, period: 2, valence: 1 },
        { symbol: `Be`, group: 2, period: 2, valence: 2 },
        { symbol: `B`, group: 13, period: 2, valence: 3 },
        { symbol: `C`, group: 14, period: 2, valence: 4 },
        { symbol: `N`, group: 15, period: 2, valence: 5 },
        { symbol: `O`, group: 16, period: 2, valence: 6 },
        { symbol: `F`, group: 17, period: 2, valence: 7 },
        { symbol: `Ne`, group: 18, period: 2, valence: 8 },
        { symbol: `Na`, group: 1, period: 3, valence: 1 },
        { symbol: `Mg`, group: 2, period: 3, valence: 2 },
        { symbol: `Al`, group: 13, period: 3, valence: 3 },
        { symbol: `Si`, group: 14, period: 3, valence: 4 },
        { symbol: `P`, group: 15, period: 3, valence: 5 },
        { symbol: `S`, group: 16, period: 3, valence: 6 },
        { symbol: `Cl`, group: 17, period: 3, valence: 7 },
        { symbol: `Ar`, group: 18, period: 3, valence: 8 },
      ]),
      (y = [
        { left: `50%`, top: `14%` },
        { left: `86%`, top: `50%` },
        { left: `50%`, top: `86%` },
        { left: `14%`, top: `50%` },
        { left: `38%`, top: `14%` },
        { left: `86%`, top: `38%` },
        { left: `62%`, top: `86%` },
        { left: `14%`, top: `62%` },
      ]),
      (b = [
        { left: `42%`, top: `14%` },
        { left: `58%`, top: `14%` },
      ]),
      (x = m.parameters.element.allowedValues),
      (S = m.parameters.element.defaultValue),
      (C = (e) => (typeof e == `string` && x.includes(e) ? e : S)),
      (w = (e) => {
        let t = C(e),
          n = v.find((e) => e.symbol === t);
        if (!n) throw Error(`Unsupported Lewis element: ${t}`);
        return n;
      }),
      (T = (e) => v.filter((t) => t.period === e)),
      (E = (e) => v.filter((t) => t.group === e)),
      (D = (e) => (e.symbol === `He` ? b : y.slice(0, e.valence))));
  }))();
}
var k, A;
function j() {
  return (j = e(() => {
    ((k = `_periodGrid_e6w6j_1`), (A = { periodGrid: k }));
  }))();
}
var M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (n(),
      a(),
      l(),
      f(),
      _(),
      O(),
      j(),
      (M = i()),
      (N = [1, 2, 13, 14, 15, 16, 17, 18]),
      (P = u([
        { value: 1, label: `1` },
        { value: 2, label: `2` },
        { value: 3, label: `3` },
      ])),
      (F = {
        hero: { dot: 8, height: 68, width: 68 },
        row: { dot: 6, height: 46, width: `min(100%, 64px)` },
        group: { dot: 5, height: 44, width: 44 },
        thumbnail: { dot: 7, height: 66, width: 66 },
      }),
      (I = ({ element: e, size: t, active: n = !1 }) => {
        let r = F[t],
          i =
            n || t === `hero` || t === `thumbnail`
              ? `var(--learning-block-color-primary)`
              : `var(--text-tertiary)`;
        return (0, M.jsxs)(`div`, {
          "aria-hidden": `true`,
          className: `relative shrink-0`,
          style: { height: r.height, width: r.width },
          children: [
            (0, M.jsx)(`span`, {
              className:
                t === `hero` || t === `thumbnail`
                  ? `absolute inset-0 z-10 flex items-center justify-center text-lg font-semibold`
                  : `absolute inset-0 z-10 flex items-center justify-center text-xs font-semibold`,
              style: {
                color: i,
                opacity: 1,
                visibility: `visible`,
                ...(t === `thumbnail`
                  ? {
                      backgroundClip: `text`,
                      backgroundColor: i,
                      WebkitBackgroundClip: `text`,
                      WebkitTextFillColor: `transparent`,
                    }
                  : {}),
              },
              children: e.symbol,
            }),
            D(e).map((t, n) =>
              (0, M.jsx)(
                `span`,
                {
                  className: `absolute rounded-full`,
                  style: {
                    backgroundColor: i,
                    height: r.dot,
                    left: t.left,
                    top: t.top,
                    transform: `translate(-50%, -50%)`,
                    width: r.dot,
                  },
                },
                `${e.symbol}-${n}`,
              ),
            ),
          ],
        });
      }),
      (L = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = w(e.element),
          o = g(i, a.symbol),
          s = n === `thumbnail`,
          c = T(a.period),
          l = E(a.group),
          u = i.formatMessage(
            {
              id: `learningBlock.lewisDotSymbols.visualAria`,
              defaultMessage: `Lewis dot symbols for period {period} and group {group}. {name}, symbol {symbol}, has {valence, plural, one {one valence electron shown as one dot} other {# valence electrons shown as # dots}}.`,
            },
            {
              name: o,
              period: a.period,
              symbol: a.symbol,
              group: a.group,
              valence: a.valence,
            },
          );
        return s
          ? (0, M.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary flex h-full w-full items-center justify-center`,
              children: (0, M.jsx)(I, { element: a, size: `thumbnail` }),
            })
          : (0, M.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              "data-learning-block-wide-width": `42rem`,
              className: `text-token-text-primary flex w-full justify-center px-6 pb-6`,
              children: (0, M.jsxs)(`div`, {
                className: `flex w-full max-w-[620px] min-w-0 flex-col gap-2`,
                children: [
                  (0, M.jsxs)(`div`, {
                    className: `flex min-w-0 items-center justify-center gap-4`,
                    children: [
                      (0, M.jsx)(I, { element: a, size: `hero` }),
                      (0, M.jsxs)(`div`, {
                        className: `flex min-w-0 flex-col gap-0.5`,
                        children: [
                          (0, M.jsx)(`span`, {
                            className: `text-token-text-primary text-lg font-semibold break-words`,
                            children: o,
                          }),
                          (0, M.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs`,
                            children: (0, M.jsx)(t, {
                              id: `learningBlock.lewisDotSymbols.selectedPeriod`,
                              defaultMessage: `Period {period}`,
                              values: { period: a.period },
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-1`,
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: (0, M.jsx)(t, {
                          id: `learningBlock.lewisDotSymbols.periodRowHeader`,
                          defaultMessage: `Period {period} · main groups`,
                          values: { period: a.period },
                        }),
                      }),
                      (0, M.jsx)(`div`, {
                        className: `${A.periodGrid} grid min-w-0`,
                        children: N.map((e) => {
                          let t = c.find((t) => t.group === e),
                            n = t?.symbol === a.symbol;
                          return (0, M.jsxs)(
                            `div`,
                            {
                              className: `flex min-w-0 flex-col gap-0.5`,
                              children: [
                                (0, M.jsx)(`span`, {
                                  className: `text-token-text-secondary text-center text-xs font-semibold`,
                                  children: e,
                                }),
                                (0, M.jsx)(`div`, {
                                  className: `flex min-w-0 justify-center rounded-md`,
                                  style: {
                                    backgroundColor: n
                                      ? `var(--learning-block-accent-surface)`
                                      : t
                                        ? `var(--bg-secondary)`
                                        : `transparent`,
                                  },
                                  children: t
                                    ? (0, M.jsx)(I, {
                                        element: t,
                                        size: `row`,
                                        active: n,
                                      })
                                    : (0, M.jsx)(`div`, {
                                        className: `h-[46px]`,
                                        "aria-hidden": `true`,
                                      }),
                                }),
                              ],
                            },
                            e,
                          );
                        }),
                      }),
                    ],
                  }),
                  (0, M.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-1`,
                    children: [
                      (0, M.jsx)(`span`, {
                        className: `text-token-text-secondary min-w-0 text-xs font-semibold break-words`,
                        children: (0, M.jsx)(t, {
                          id: `learningBlock.lewisDotSymbols.groupRowHeader`,
                          defaultMessage: `Group {group} · across periods`,
                          values: { group: a.group },
                        }),
                      }),
                      (0, M.jsx)(`div`, {
                        className: `flex min-w-0 items-center gap-1`,
                        children: l.map((e) => {
                          let t = e.symbol === a.symbol;
                          return (0, M.jsxs)(
                            `div`,
                            {
                              className: `flex items-center gap-0.5 rounded-md px-1`,
                              style: {
                                backgroundColor: t
                                  ? `var(--learning-block-accent-surface)`
                                  : `var(--bg-secondary)`,
                              },
                              children: [
                                (0, M.jsxs)(`span`, {
                                  className: `text-token-text-tertiary text-xs`,
                                  children: [`P`, e.period],
                                }),
                                (0, M.jsx)(I, {
                                  element: e,
                                  size: `group`,
                                  active: t,
                                }),
                              ],
                            },
                            e.symbol,
                          );
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (R = ({ values: e, setValues: t }) => {
        let n = r(),
          i = w(e.element),
          a = T(i.period),
          o = a.findIndex((e) => e.symbol === i.symbol),
          c = u(
            a.map((e, t) => ({
              value: t,
              label: e.symbol,
              ariaLabel: n.formatMessage(
                {
                  id: `learningBlock.lewisDotSymbols.elementOptionAria`,
                  defaultMessage: `{name} ({symbol})`,
                },
                { name: g(n, e.symbol), symbol: e.symbol },
              ),
            })),
          );
        return (0, M.jsx)(s, {
          children: (0, M.jsx)(p, {
            inputs: [
              d(`element`, { min: 1, max: 3, step: 1 }, e, t, {
                value: i.period,
                mapValue: (e) => {
                  let t = T(e);
                  return (
                    t.find((e) => e.group === i.group)?.symbol ??
                    t[0]?.symbol ??
                    i.symbol
                  );
                },
                options: P,
                variable: n.formatMessage({
                  id: `learningBlock.lewisDotSymbols.periodControl`,
                  defaultMessage: `Period`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.lewisDotSymbols.periodControlAria`,
                  defaultMessage: `Select a period`,
                }),
              }),
              d(`element`, { min: 0, max: a.length - 1, step: 1 }, e, t, {
                value: o,
                mapValue: (e) => a[e]?.symbol ?? i.symbol,
                options: c,
                variable: n.formatMessage({
                  id: `learningBlock.lewisDotSymbols.elementControl`,
                  defaultMessage: `Element`,
                }),
                ariaLabel: n.formatMessage({
                  id: `learningBlock.lewisDotSymbols.elementControlAria`,
                  defaultMessage: `Select an element`,
                }),
              }),
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        let n = w(e.element);
        return (0, M.jsx)(c, {
          reserveLines: 2,
          children: (0, M.jsx)(o, {
            children:
              n.symbol === `He`
                ? (0, M.jsx)(t, {
                    id: `learningBlock.lewisDotSymbols.heliumCaption`,
                    defaultMessage: `He: group 18 · first shell full with 2 electrons · 2 dots form a duet`,
                  })
                : (0, M.jsx)(t, {
                    id: `learningBlock.lewisDotSymbols.caption`,
                    defaultMessage: `{symbol}: group {group} · {count, plural, one {one valence electron · one dot} other {# valence electrons · # dots}}`,
                    values: {
                      symbol: n.symbol,
                      group: n.group,
                      count: n.valence,
                    },
                  }),
          }),
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-3e9e5e411beb.js.map
