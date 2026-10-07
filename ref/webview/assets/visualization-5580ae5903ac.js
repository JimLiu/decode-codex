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
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = (e) => {
      let t = e.view === `tetrahedron` ? `tetrahedron` : `triangle`,
        n =
          e.removed === `heat` ||
          e.removed === `fuel` ||
          e.removed === `oxidizer` ||
          e.removed === `chain`
            ? e.removed
            : `all`;
      return { view: n === `chain` ? `tetrahedron` : t, removed: n };
    }),
      (y = (e, t) => {
        let n = v(e);
        return {
          view: t,
          removed:
            t === `triangle` && n.removed === `chain` ? `all` : n.removed,
        };
      }),
      (b = (e, t) => {
        let n = v(e);
        return { view: t === `chain` ? `tetrahedron` : n.view, removed: t };
      }));
  }))();
}
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      x(),
      (S = a()),
      (C = p([
        { value: 0, label: `Fire triangle` },
        { value: 1, label: `Fire tetrahedron` },
      ])),
      (w = p([
        { value: 0, label: `All present` },
        { value: 1, label: `Remove heat` },
        { value: 2, label: `Remove fuel` },
        { value: 3, label: `Remove oxidizer` },
        { value: 4, label: `Interrupt chain reaction` },
      ])),
      (T = [`all`, `heat`, `fuel`, `oxidizer`, `chain`]),
      (E = `var(--red-400)`),
      (D = `var(--orange-400)`),
      (O = `var(--blue-400)`),
      (k = `var(--purple-400)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = `var(--text-tertiary)`),
      (M = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.fireTriangle.view.triangle`,
              defaultMessage: `Fire triangle`,
            })
          : e.formatMessage({
              id: `learningBlock.fireTriangle.view.tetrahedron`,
              defaultMessage: `Fire tetrahedron`,
            })),
      (N = (e, t) => {
        switch (t) {
          case `all`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.requirement.all`,
              defaultMessage: `All present`,
            });
          case `heat`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.requirement.heat`,
              defaultMessage: `Remove heat`,
            });
          case `fuel`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.requirement.fuel`,
              defaultMessage: `Remove fuel`,
            });
          case `oxidizer`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.requirement.oxidizer`,
              defaultMessage: `Remove oxidizer`,
            });
          case `chain`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.requirement.chain`,
              defaultMessage: `Interrupt chain reaction`,
            });
        }
      }),
      (P = (e, t) => {
        switch (t) {
          case `heat`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.part.heat`,
              defaultMessage: `HEAT`,
            });
          case `fuel`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.part.fuel`,
              defaultMessage: `FUEL`,
            });
          case `oxidizer`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.part.oxidizer`,
              defaultMessage: `OXIDIZER (O₂)`,
            });
          case `chain`:
            return e.formatMessage({
              id: `learningBlock.fireTriangle.part.chain`,
              defaultMessage: `CHAIN REACTION`,
            });
        }
      }),
      (F = ({
        children: e,
        color: t = `var(--text-primary)`,
        height: n,
        rotate: r,
        width: i,
        x: a,
        y: o,
      }) =>
        (0, S.jsx)(`foreignObject`, {
          x: a,
          y: o,
          width: i,
          height: n,
          transform:
            r === void 0 ? void 0 : `rotate(${r} ${a + i / 2} ${o + n / 2})`,
          children: (0, S.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center text-center text-lg leading-tight font-semibold`,
            style: { color: t, overflowWrap: `anywhere` },
            dir: `auto`,
            children: e,
          }),
        })),
      (I = ({ x: e, y: t }) =>
        (0, S.jsxs)(`g`, {
          "aria-hidden": !0,
          children: [
            (0, S.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: 15,
              fill: A,
              stroke: j,
              strokeWidth: 2,
            }),
            (0, S.jsx)(_, {
              from: { x: e - 6, y: t - 6 },
              to: { x: e + 6, y: t + 6 },
              color: j,
              strokeWidth: 2.5,
            }),
            (0, S.jsx)(_, {
              from: { x: e + 6, y: t - 6 },
              to: { x: e - 6, y: t + 6 },
              color: j,
              strokeWidth: 2.5,
            }),
          ],
        })),
      (L = ({ active: e, thumbnail: t, x: n, y: r }) =>
        (0, S.jsx)(`g`, {
          transform: `translate(${n} ${r}) scale(${t ? 0.8 : 1})`,
          "aria-hidden": !0,
          children: e
            ? (0, S.jsxs)(S.Fragment, {
                children: [
                  (0, S.jsx)(`path`, {
                    d: `M 0 -54 C 5 -31 26 -28 20 -4 C 39 -17 42 13 28 29 C 18 42 -19 44 -31 25 C -41 9 -34 -11 -19 -20 C -19 -8 -10 -1 -8 -13 C -6 -27 -7 -39 0 -54 Z`,
                    fill: E,
                  }),
                  (0, S.jsx)(`path`, {
                    d: `M 0 -20 C 4 -5 15 -3 11 11 C 19 7 21 20 13 28 C 7 35 -8 35 -15 26 C -21 18 -17 8 -9 4 C -9 12 -2 12 -2 4 C -2 -7 -4 -13 0 -20 Z`,
                    fill: `var(--learning-block-color-third)`,
                  }),
                ],
              })
            : (0, S.jsxs)(S.Fragment, {
                children: [
                  (0, S.jsx)(`path`, {
                    d: `M -20 19 Q 0 9 20 19 M -15 25 Q 0 18 15 25`,
                    fill: `none`,
                    stroke: j,
                    strokeWidth: 3,
                    strokeLinecap: `round`,
                  }),
                  (0, S.jsx)(`path`, {
                    d: `M -9 -2 Q -18 -11 -8 -21 Q 1 -30 -7 -37 M 8 4 Q 17 -6 7 -16 Q -1 -25 7 -33`,
                    fill: `none`,
                    stroke: j,
                    strokeWidth: 2.5,
                    strokeLinecap: `round`,
                    strokeDasharray: `2 5`,
                  }),
                ],
              }),
        })),
      (R = ({ intl: e, removed: t, thumbnail: n }) => {
        let r = (e) => e === t,
          i = (e, t) => (r(e) ? A : t),
          a = (e, t) => (r(e) ? j : t);
        return (0, S.jsxs)(`g`, {
          children: [
            (0, S.jsx)(`polygon`, {
              points: `300,24 94,266 166,229 300,83`,
              fill: i(`oxidizer`, O),
              fillOpacity: r(`oxidizer`) ? 1 : 0.3,
              stroke: a(`oxidizer`, O),
              strokeWidth: 2.5,
              strokeDasharray: r(`oxidizer`) ? `7 5` : void 0,
            }),
            (0, S.jsx)(`polygon`, {
              points: `300,24 506,266 434,229 300,83`,
              fill: i(`heat`, E),
              fillOpacity: r(`heat`) ? 1 : 0.3,
              stroke: a(`heat`, E),
              strokeWidth: 2.5,
              strokeDasharray: r(`heat`) ? `7 5` : void 0,
            }),
            (0, S.jsx)(`polygon`, {
              points: `94,266 506,266 434,229 166,229`,
              fill: i(`fuel`, D),
              fillOpacity: r(`fuel`) ? 1 : 0.3,
              stroke: a(`fuel`, D),
              strokeWidth: 2.5,
              strokeDasharray: r(`fuel`) ? `7 5` : void 0,
            }),
            n
              ? null
              : (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(F, {
                      x: 100,
                      y: 130,
                      width: 190,
                      height: 28,
                      rotate: -50,
                      color: a(`oxidizer`, O),
                      children: P(e, `oxidizer`),
                    }),
                    (0, S.jsx)(F, {
                      x: 307,
                      y: 130,
                      width: 190,
                      height: 28,
                      rotate: 50,
                      color: a(`heat`, E),
                      children: P(e, `heat`),
                    }),
                    (0, S.jsx)(F, {
                      x: 190,
                      y: 230,
                      width: 220,
                      height: 38,
                      color: a(`fuel`, D),
                      children: P(e, `fuel`),
                    }),
                  ],
                }),
            t === `oxidizer` ? (0, S.jsx)(I, { x: 124, y: 237 }) : null,
            t === `heat` ? (0, S.jsx)(I, { x: 476, y: 237 }) : null,
            t === `fuel` ? (0, S.jsx)(I, { x: 144, y: 247 }) : null,
            (0, S.jsx)(L, {
              active: t === `all`,
              thumbnail: n,
              x: 300,
              y: 184,
            }),
          ],
        });
      }),
      (z = ({ intl: e, removed: t, thumbnail: n }) => {
        let r = (e) => e === t,
          i = (e, t) => (r(e) ? A : t),
          a = (e, t) => (r(e) ? j : t);
        return (0, S.jsxs)(`g`, {
          children: [
            (0, S.jsx)(`polygon`, {
              points: `300,24 101,226 300,166`,
              fill: i(`oxidizer`, O),
              fillOpacity: r(`oxidizer`) ? 1 : 0.28,
              stroke: a(`oxidizer`, O),
              strokeWidth: 2.5,
              strokeDasharray: r(`oxidizer`) ? `7 5` : void 0,
            }),
            (0, S.jsx)(`polygon`, {
              points: `300,24 300,166 499,226`,
              fill: i(`heat`, E),
              fillOpacity: r(`heat`) ? 1 : 0.28,
              stroke: a(`heat`, E),
              strokeWidth: 2.5,
              strokeDasharray: r(`heat`) ? `7 5` : void 0,
            }),
            (0, S.jsx)(`polygon`, {
              points: `101,226 300,166 499,226`,
              fill: i(`fuel`, D),
              fillOpacity: r(`fuel`) ? 1 : 0.28,
              stroke: a(`fuel`, D),
              strokeWidth: 2.5,
              strokeDasharray: r(`fuel`) ? `7 5` : void 0,
            }),
            (0, S.jsx)(`polygon`, {
              points: `101,226 499,226 300,292`,
              fill: i(`chain`, k),
              fillOpacity: r(`chain`) ? 1 : 0.28,
              stroke: a(`chain`, k),
              strokeWidth: 2.5,
              strokeDasharray: r(`chain`) ? `7 5` : void 0,
            }),
            n
              ? null
              : (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(F, {
                      x: 92,
                      y: 111,
                      width: 202,
                      height: 30,
                      rotate: -31,
                      color: a(`oxidizer`, O),
                      children: P(e, `oxidizer`),
                    }),
                    (0, S.jsx)(F, {
                      x: 308,
                      y: 111,
                      width: 200,
                      height: 30,
                      rotate: 31,
                      color: a(`heat`, E),
                      children: P(e, `heat`),
                    }),
                    (0, S.jsx)(F, {
                      x: 184,
                      y: 191,
                      width: 232,
                      height: 27,
                      color: a(`fuel`, D),
                      children: P(e, `fuel`),
                    }),
                    (0, S.jsx)(F, {
                      x: 175,
                      y: 237,
                      width: 250,
                      height: 38,
                      color: a(`chain`, k),
                      children: P(e, `chain`),
                    }),
                  ],
                }),
            t === `oxidizer` ? (0, S.jsx)(I, { x: 128, y: 211 }) : null,
            t === `heat` ? (0, S.jsx)(I, { x: 472, y: 211 }) : null,
            t === `fuel` ? (0, S.jsx)(I, { x: 190, y: 211 }) : null,
            t === `chain` ? (0, S.jsx)(I, { x: 300, y: 278 }) : null,
            (0, S.jsx)(L, {
              active: t === `all`,
              thumbnail: n,
              x: 300,
              y: 141,
            }),
          ],
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = v(e);
        return (0, S.jsx)(u, {
          screenReaderContent: (0, S.jsx)(n, {
            id: `learningBlock.fireTriangle.controls.instructions`,
            defaultMessage: `Compare the fire triangle with the fire tetrahedron, then remove one requirement or restore all requirements. Interrupting the chain reaction switches to the tetrahedron view.`,
          }),
          children: (0, S.jsx)(h, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.fireTriangle.controls.viewAria`,
                  defaultMessage: `Fire diagram`,
                }),
                max: 1,
                min: 0,
                step: 1,
                value: a.view === `triangle` ? 0 : 1,
                variable: r.formatMessage({
                  id: `learningBlock.fireTriangle.controls.view`,
                  defaultMessage: `Diagram`,
                }),
                options: C.map((e) => ({ ...e, label: M(r, e.value) })),
                onChange: (e) =>
                  t(
                    (t) => y(t, e === 0 ? `triangle` : `tetrahedron`),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.fireTriangle.controls.requirementAria`,
                  defaultMessage: `Fire requirement`,
                }),
                max: T.length - 1,
                min: 0,
                step: 1,
                value: T.indexOf(a.removed),
                variable: r.formatMessage({
                  id: `learningBlock.fireTriangle.controls.requirement`,
                  defaultMessage: `State`,
                }),
                options: w.map((e) => ({
                  ...e,
                  ariaLabel: N(r, T[e.value] ?? `all`),
                  label:
                    e.value === 4
                      ? r.formatMessage({
                          id: `learningBlock.fireTriangle.requirement.chainCompact`,
                          defaultMessage: `Interrupt chain`,
                        })
                      : N(r, T[e.value] ?? `all`),
                })),
                onChange: (e) =>
                  t(
                    (t) => b(t, T[e] ?? `all`),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = v(e),
          r;
        switch (n.removed) {
          case `heat`:
            r = t.formatMessage({
              id: `learningBlock.fireTriangle.caption.heat`,
              defaultMessage: `Cooling removes sufficient heat, so the flame cannot sustain itself`,
            });
            break;
          case `fuel`:
            r = t.formatMessage({
              id: `learningBlock.fireTriangle.caption.fuel`,
              defaultMessage: `Fuel starvation removes what burns, so the flame cannot sustain itself`,
            });
            break;
          case `oxidizer`:
            r = t.formatMessage({
              id: `learningBlock.fireTriangle.caption.oxidizer`,
              defaultMessage: `Smothering excludes the oxidizer, so the flame cannot sustain itself`,
            });
            break;
          case `chain`:
            r = t.formatMessage({
              id: `learningBlock.fireTriangle.caption.chain`,
              defaultMessage: `Chemical inhibition interrupts the chain reaction, so flaming combustion stops`,
            });
            break;
          case `all`:
            r =
              n.view === `triangle`
                ? t.formatMessage({
                    id: `learningBlock.fireTriangle.caption.triangle`,
                    defaultMessage: `Heat, fuel, and an oxidizer meet in a suitable combination for a flame`,
                  })
                : t.formatMessage({
                    id: `learningBlock.fireTriangle.caption.tetrahedron`,
                    defaultMessage: `The tetrahedron adds the chain reaction that sustains flaming combustion`,
                  });
        }
        return (0, S.jsx)(d, { children: (0, S.jsx)(l, { children: r }) });
      }),
      (H = ({ presentationMode: e, values: n }) => {
        "use forget";
        let r = i(),
          a = v(n),
          o = e === `thumbnail`,
          s = r.formatMessage(
            a.removed === `all`
              ? t({
                  id: `learningBlock.fireTriangle.visual.active`,
                  defaultMessage: `{diagram}. Heat, fuel, and oxidizer are present{chain}. The central flame is sustained.`,
                })
              : t({
                  id: `learningBlock.fireTriangle.visual.stopped`,
                  defaultMessage: `{diagram}. {removed} is unavailable while the other requirements remain visible. The central flame is out.`,
                }),
            {
              chain:
                a.view === `tetrahedron`
                  ? r.formatMessage({
                      id: `learningBlock.fireTriangle.visual.chainPresent`,
                      defaultMessage: `, along with the sustaining chemical chain reaction`,
                    })
                  : ``,
              diagram: M(r, a.view === `triangle` ? 0 : 1),
              removed: N(r, a.removed),
            },
          );
        return (0, S.jsx)(`div`, {
          "data-learning-block-wide-width": `34rem`,
          className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center ${o ? `p-1.5` : `px-4 pb-3 sm:px-6`}`,
          children: (0, S.jsx)(`div`, {
            className: `relative aspect-[600/310] w-full max-w-[600px]`,
            children: (0, S.jsx)(`svg`, {
              "aria-label": s,
              role: `img`,
              viewBox: `0 0 600 310`,
              className: `block h-full w-full`,
              children:
                a.view === `triangle`
                  ? (0, S.jsx)(R, { intl: r, removed: a.removed, thumbnail: o })
                  : (0, S.jsx)(z, {
                      intl: r,
                      removed: a.removed,
                      thumbnail: o,
                    }),
            }),
          }),
        });
      }));
  }))();
}
U();
export { V as Caption, B as Controls, H as Visualization };
//# sourceMappingURL=visualization-5580ae5903ac.js.map
