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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, r as b, t as x } from "./button-a9047f567576.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (o(),
      n(),
      s(),
      b(),
      d(),
      p(),
      _(),
      h(),
      (S = i()),
      (C = `var(--learning-block-color-primary)`),
      (w = `var(--learning-block-accent)`),
      (T = `var(--text-secondary)`),
      (E = [`ozone`, `nitrate`, `benzene`]),
      (D = 10.5),
      (O = (e) => {
        let t = E.includes(e.example) ? e.example : `ozone`,
          n = t === `nitrate` ? 3 : 2;
        return {
          example: t,
          count: n,
          contributor: Number.isFinite(e.contributor)
            ? ((Math.round(e.contributor) % n) + n) % n
            : 0,
        };
      }),
      (k = (e, t, n, r) => {
        let i = -Math.PI / 2 + (t * 2 * Math.PI) / r;
        return { x: e.x + Math.cos(i) * n, y: e.y + Math.sin(i) * n };
      }),
      (A = (e, t, n) => ({
        x: e.x + Math.cos(t) * n,
        y: e.y + Math.sin(t) * n,
      })),
      (j = (e, t) => ({ x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 })),
      (M = (e, t) => {
        let n = -Math.PI / 2 + (e * 2 * Math.PI) / 3;
        return t === 2 ? [n - 1.05, n + 1.05] : [n - 1.05, n, n + 1.05];
      }),
      (N = (e, t, n = !1) => {
        if (e === `ozone`) {
          let e = { x: 22, y: 52 },
            r = { x: 60, y: 52 },
            i = { x: 98, y: 52 },
            a = t % 2 == 0;
          return {
            atoms: [
              {
                ...e,
                label: `O`,
                charge: n ? `δ−` : a ? void 0 : `−`,
                pairAngles:
                  n || a
                    ? [-Math.PI / 2, Math.PI / 2]
                    : [-Math.PI / 2, Math.PI, Math.PI / 2],
              },
              { ...r, label: `O`, charge: `+`, pairAngles: [-Math.PI / 2] },
              {
                ...i,
                label: `O`,
                charge: n ? `δ−` : a ? `−` : void 0,
                pairAngles:
                  n || !a
                    ? [-Math.PI / 2, Math.PI / 2]
                    : [-Math.PI / 2, 0, Math.PI / 2],
              },
            ],
            bonds: [
              { from: e, to: r, order: n ? `partial` : a ? 2 : 1 },
              { from: r, to: i, order: n ? `partial` : a ? 1 : 2 },
            ],
          };
        }
        if (e === `nitrate`) {
          let e = { x: 60, y: 52 },
            r = Array.from({ length: 3 }, (t, n) => k(e, n, 36, 3));
          return {
            atoms: [
              { ...e, label: `N`, charge: `+` },
              ...r.map((e, r) => {
                let i = n || r === t ? 2 : 3;
                return {
                  ...e,
                  label: `O`,
                  charge: n ? `δ−` : r === t ? void 0 : `−`,
                  pairAngles: M(r, i),
                };
              }),
            ],
            bonds: r.map((r, i) => ({
              from: e,
              to: r,
              order: n ? `partial` : i === t ? 2 : 1,
            })),
            bracketCharge: `−`,
          };
        }
        let r = { x: 60, y: 52 },
          i = Array.from({ length: 6 }, (e, t) => k(r, t, 31, 6)),
          a = Array.from({ length: 6 }, (e, t) => k(r, t, 47, 6));
        return {
          atoms: [
            ...i.map((e) => ({ ...e, label: `C` })),
            ...a.map((e) => ({ ...e, label: `H` })),
          ],
          bonds: [
            ...i.map((e, r) => ({
              from: e,
              to: i[(r + 1) % 6],
              order: n ? 1 : r % 2 === t ? 2 : 1,
            })),
            ...i.map((e, t) => ({ from: e, to: a[t], order: 1 })),
          ],
        };
      }),
      (P = (e, t, n) => {
        let r = Math.hypot(t.x - e.x, t.y - e.y) || 1;
        return {
          from: {
            x: e.x + ((t.x - e.x) * n) / r,
            y: e.y + ((t.y - e.y) * n) / r,
          },
          to: {
            x: t.x - ((t.x - e.x) * n) / r,
            y: t.y - ((t.y - e.y) * n) / r,
          },
        };
      }),
      (F = ({ from: e, to: t, order: n, insetAmount: r = 8 }) => {
        let i = P(e, t, r),
          a = Math.hypot(t.x - e.x, t.y - e.y) || 1,
          o = { x: (-(t.y - e.y) / a) * 3.5, y: ((t.x - e.x) / a) * 3.5 };
        return (0, S.jsxs)(S.Fragment, {
          children: [
            (0, S.jsx)(g, {
              from: i.from,
              to: i.to,
              color: C,
              strokeWidth: 2.2,
            }),
            n === 1
              ? null
              : (0, S.jsx)(g, {
                  from: { x: i.from.x + o.x, y: i.from.y + o.y },
                  to: { x: i.to.x + o.x, y: i.to.y + o.y },
                  variant: n === `partial` ? `guideDashed` : `solidAccent`,
                  color: n === `partial` ? w : C,
                  strokeWidth: n === `partial` ? 2.1 : 2.2,
                  dashArray: n === `partial` ? `3 2.5` : void 0,
                  opacity: n === `partial` ? 0.92 : void 0,
                }),
          ],
        });
      }),
      (I = ({ value: e }) =>
        (0, S.jsx)(S.Fragment, {
          children: (e.pairAngles ?? []).map((t, n) => {
            let r = A(e, t, D),
              i = { x: -Math.sin(t) * 2.2, y: Math.cos(t) * 2.2 };
            return (0, S.jsxs)(
              `g`,
              {
                children: [
                  (0, S.jsx)(`circle`, {
                    cx: r.x - i.x,
                    cy: r.y - i.y,
                    r: 1.15,
                    fill: T,
                  }),
                  (0, S.jsx)(`circle`, {
                    cx: r.x + i.x,
                    cy: r.y + i.y,
                    r: 1.15,
                    fill: T,
                  }),
                ],
              },
              n,
            );
          }),
        })),
      (L = ({ value: e }) =>
        (0, S.jsx)(`foreignObject`, {
          x: e.x - 18,
          y: e.y - 11,
          width: 36,
          height: 22,
          children: (0, S.jsxs)(`div`, {
            className: `text-token-text-primary relative flex h-full w-full items-center justify-center text-xs font-semibold`,
            children: [
              (0, S.jsx)(`span`, { children: e.label }),
              e.charge
                ? (0, S.jsx)(`span`, {
                    className: `absolute top-0 left-[calc(50%+6px)] text-xs font-semibold whitespace-nowrap`,
                    style: { color: w },
                    children: e.charge,
                  })
                : null,
            ],
          }),
        })),
      (R = ({ example: e, form: t }) => {
        if (e === `ozone`) {
          let e = t % 2 == 0,
            n = A(e ? { x: 98, y: 52 } : { x: 22, y: 52 }, e ? 0 : Math.PI, D),
            r = { x: e ? 79 : 41, y: 55.5 },
            i = { x: e ? 41 : 79, y: 55.5 },
            a = A(e ? { x: 22, y: 52 } : { x: 98, y: 52 }, e ? Math.PI : 0, D);
          return (0, S.jsxs)(S.Fragment, {
            children: [
              (0, S.jsx)(v, {
                path: `M ${n.x} ${n.y} Q ${(n.x + r.x) / 2} 25 ${r.x} ${r.y}`,
                endTangent: { from: { x: (n.x + r.x) / 2, y: 25 }, to: r },
                variant: `roundedArrowAccent`,
                color: w,
                strokeWidth: 1.5,
              }),
              (0, S.jsx)(v, {
                path: `M ${i.x} ${i.y} Q ${(i.x + a.x) / 2} 82 ${a.x} ${a.y}`,
                endTangent: { from: { x: (i.x + a.x) / 2, y: 82 }, to: a },
                variant: `roundedArrowAccent`,
                color: w,
                strokeWidth: 1.5,
              }),
            ],
          });
        }
        if (e === `nitrate`) {
          let e = { x: 60, y: 52 },
            n = t,
            r = (t + 1) % 3,
            i = k(e, n, 36, 3),
            a = k(e, r, 36, 3),
            o = -Math.PI / 2 + (n * 2 * Math.PI) / 3,
            s = -Math.PI / 2 + (r * 2 * Math.PI) / 3,
            c = { x: -Math.sin(o) * 3.5, y: Math.cos(o) * 3.5 },
            l = { x: -Math.sin(s) * 3.5, y: Math.cos(s) * 3.5 },
            u = A(a, s, D),
            d = j(e, a),
            f = { x: d.x + l.x, y: d.y + l.y },
            p = j(e, i),
            m = { x: p.x + c.x, y: p.y + c.y },
            h = A(i, o, D),
            g = {
              x: (u.x + f.x) / 2 - l.x * 2.8,
              y: (u.y + f.y) / 2 - l.y * 2.8,
            },
            _ = {
              x: (m.x + h.x) / 2 + c.x * 2.8,
              y: (m.y + h.y) / 2 + c.y * 2.8,
            };
          return (0, S.jsxs)(S.Fragment, {
            children: [
              (0, S.jsx)(v, {
                path: `M ${u.x} ${u.y} Q ${g.x} ${g.y} ${f.x} ${f.y}`,
                endTangent: { from: g, to: f },
                variant: `roundedArrowAccent`,
                color: w,
                strokeWidth: 1.5,
              }),
              (0, S.jsx)(v, {
                path: `M ${m.x} ${m.y} Q ${_.x} ${_.y} ${h.x} ${h.y}`,
                endTangent: { from: _, to: h },
                variant: `roundedArrowAccent`,
                color: w,
                strokeWidth: 1.5,
              }),
            ],
          });
        }
        let n = { x: 60, y: 52 };
        return (0, S.jsx)(S.Fragment, {
          children: [0, 2, 4].map((e) => {
            let r = (e + t) % 6,
              i = k(n, r + 0.5, 26, 6),
              a = k(n, r + 1.5, 26, 6),
              o = k(n, r + 1, 17, 6);
            return (0, S.jsx)(
              v,
              {
                path: `M ${i.x} ${i.y} Q ${o.x} ${o.y} ${a.x} ${a.y}`,
                endTangent: { from: o, to: a },
                variant: `roundedArrowAccent`,
                color: w,
                strokeWidth: 1.5,
              },
              r,
            );
          }),
        });
      }),
      (z = ({ example: e, form: t, hybrid: n = !1, active: r = !1 }) => {
        let i = N(e, t, n);
        return (0, S.jsxs)(`svg`, {
          className: `block h-full w-full overflow-visible`,
          viewBox:
            e === `ozone` ? (n ? `8 24 104 56` : `0 12 120 82`) : `0 0 120 104`,
          "aria-hidden": !0,
          children: [
            i.bonds.map((e, t) => (0, S.jsx)(F, { ...e }, t)),
            e === `benzene` && n
              ? (0, S.jsx)(`circle`, {
                  cx: 60,
                  cy: 52,
                  r: 17,
                  fill: `none`,
                  stroke: w,
                  strokeWidth: 1.8,
                })
              : null,
            i.atoms.map((e, t) => (0, S.jsx)(I, { value: e }, `pair-${t}`)),
            r && !n ? (0, S.jsx)(R, { example: e, form: t }) : null,
            i.atoms.map((e, t) => (0, S.jsx)(L, { value: e }, `atom-${t}`)),
            i.bracketCharge
              ? (0, S.jsxs)(S.Fragment, {
                  children: [
                    (0, S.jsx)(v, {
                      path: `M 13 8 L 8 8 L 8 96 L 13 96 M 107 8 L 112 8 L 112 96 L 107 96`,
                      color: T,
                      strokeWidth: 1.5,
                    }),
                    (0, S.jsx)(`foreignObject`, {
                      x: 108,
                      y: 0,
                      width: 12,
                      height: 16,
                      children: (0, S.jsx)(`div`, {
                        className: `text-token-text-secondary text-xs font-semibold`,
                        children: i.bracketCharge,
                      }),
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (B = () =>
        (0, S.jsx)(`div`, {
          className: `flex w-4 shrink-0 items-center justify-center sm:w-6`,
          "aria-hidden": !0,
          children: (0, S.jsxs)(`svg`, {
            className: `h-4 w-4 sm:w-5`,
            viewBox: `0 0 20 14`,
            children: [
              (0, S.jsx)(g, {
                from: { x: 10, y: 7 },
                to: { x: 2.5, y: 7 },
                variant: `roundedArrowAccent`,
                color: T,
                strokeWidth: 1.4,
                arrowHeadLength: 3.5,
                arrowHeadHalfWidth: 2.6,
              }),
              (0, S.jsx)(g, {
                from: { x: 10, y: 7 },
                to: { x: 17.5, y: 7 },
                variant: `roundedArrowAccent`,
                color: T,
                strokeWidth: 1.4,
                arrowHeadLength: 3.5,
                arrowHeadHalfWidth: 2.6,
              }),
            ],
          }),
        })),
      (V = ({ example: e }) => {
        if (e === `benzene`) {
          let e = { x: 40, y: 40 },
            t = Array.from({ length: 6 }, (t, n) => k(e, n, 28, 6));
          return (0, S.jsxs)(`svg`, {
            className: `block h-full w-full`,
            viewBox: `0 0 80 80`,
            "aria-hidden": !0,
            children: [
              t.map((e, n) =>
                (0, S.jsx)(
                  g,
                  { from: e, to: t[(n + 1) % 6], color: C, strokeWidth: 2.2 },
                  n,
                ),
              ),
              (0, S.jsx)(`circle`, {
                cx: 40,
                cy: 40,
                r: 16,
                fill: `none`,
                stroke: w,
                strokeWidth: 2,
              }),
            ],
          });
        }
        if (e === `nitrate`) {
          let e = { x: 40, y: 43 },
            t = Array.from({ length: 3 }, (t, n) => k(e, n, 24, 3));
          return (0, S.jsxs)(`svg`, {
            className: `block h-full w-full`,
            viewBox: `0 0 80 80`,
            "aria-hidden": !0,
            children: [
              t.map((t, n) =>
                (0, S.jsx)(
                  F,
                  { from: e, to: t, order: `partial`, insetAmount: 7 },
                  n,
                ),
              ),
              t.map((e, t) =>
                (0, S.jsx)(
                  `circle`,
                  {
                    cx: e.x,
                    cy: e.y,
                    r: 5.5,
                    fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    stroke: C,
                    strokeWidth: 2,
                  },
                  t,
                ),
              ),
              (0, S.jsx)(`circle`, {
                cx: e.x,
                cy: e.y,
                r: 6,
                fill: C,
                stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                strokeWidth: 1.5,
              }),
              (0, S.jsx)(v, {
                path: `M 7 12 L 3 12 L 3 73 L 7 73 M 73 12 L 77 12 L 77 73 L 73 73`,
                color: T,
                strokeWidth: 1.4,
              }),
            ],
          });
        }
        let t = [
          { x: 12, y: 40, label: `O` },
          { x: 40, y: 40, label: `O` },
          { x: 68, y: 40, label: `O` },
        ];
        return (0, S.jsxs)(`svg`, {
          className: `block h-full w-full`,
          viewBox: `0 0 80 80`,
          "aria-hidden": !0,
          children: [
            (0, S.jsx)(F, {
              from: t[0],
              to: t[1],
              order: `partial`,
              insetAmount: 7,
            }),
            (0, S.jsx)(F, {
              from: t[1],
              to: t[2],
              order: `partial`,
              insetAmount: 7,
            }),
            t.map((e, t) =>
              (0, S.jsx)(
                `circle`,
                {
                  cx: e.x,
                  cy: e.y,
                  r: 5.5,
                  fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  stroke: C,
                  strokeWidth: 2,
                },
                t,
              ),
            ),
          ],
        });
      }),
      (H = (e) =>
        e === `ozone`
          ? { formula: `O₃`, electrons: `18 e−`, charge: `0`, order: `1½` }
          : e === `nitrate`
            ? { formula: `NO₃−`, electrons: `24 e−`, charge: `−1`, order: `1⅓` }
            : {
                formula: `C₆H₆`,
                electrons: `30 e−`,
                charge: `0`,
                order: `1½`,
              }),
      (U = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          { example: a, count: o, contributor: s } = O(e),
          c = H(a);
        return n === `thumbnail`
          ? (0, S.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              "aria-label": i.formatMessage(
                {
                  id: `learningBlock.resonanceStructures.thumbnailAria`,
                  defaultMessage: `{formula} resonance hybrid with equal bonds of order {order}.`,
                },
                { formula: c.formula, order: c.order },
              ),
              children: (0, S.jsx)(V, { example: a }),
            })
          : (0, S.jsxs)(`div`, {
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-1 px-6 pb-6`,
              role: `img`,
              "aria-label": i.formatMessage(
                {
                  id: `learningBlock.resonanceStructures.visualAria`,
                  defaultMessage: `{formula}: equivalent contributor {contributor} of {count}; {electrons}, overall charge {charge}. The atom skeleton and octets stay fixed. The hybrid has equal bonds of order {order}.`,
                },
                {
                  formula: c.formula,
                  contributor: i.formatNumber(s + 1),
                  count: i.formatNumber(o),
                  electrons: c.electrons,
                  charge: c.charge,
                  order: c.order,
                },
              ),
              children: [
                (0, S.jsx)(`div`, {
                  className: `text-token-text-secondary max-w-full text-center text-xs font-semibold`,
                  children: (0, S.jsx)(t, {
                    id: `learningBlock.resonanceStructures.summary`,
                    defaultMessage: `{formula} · {electrons} · charge {charge} · octets conserved`,
                    values: {
                      formula: c.formula,
                      electrons: c.electrons,
                      charge: c.charge,
                    },
                  }),
                }),
                (0, S.jsx)(`div`, {
                  className: `flex w-full max-w-[760px] items-center justify-center`,
                  children: Array.from({ length: o }, (e, t) =>
                    (0, S.jsxs)(
                      `div`,
                      {
                        className: `contents`,
                        children: [
                          t > 0 ? (0, S.jsx)(B, {}) : null,
                          (0, S.jsxs)(`div`, {
                            className: `flex min-w-0 flex-1 flex-col items-center`,
                            children: [
                              (0, S.jsx)(`div`, {
                                className: `h-[100px] w-full sm:h-[138px]`,
                                children: (0, S.jsx)(z, {
                                  example: a,
                                  form: t,
                                  active: t === s,
                                }),
                              }),
                              (0, S.jsx)(`div`, {
                                className: `text-xs font-semibold`,
                                style: { color: t === s ? w : T },
                                children: i.formatNumber(t + 1),
                              }),
                            ],
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                }),
                (0, S.jsxs)(`div`, {
                  className: `flex w-full max-w-[520px] items-center justify-center gap-2`,
                  children: [
                    (0, S.jsx)(`div`, {
                      className: `h-px flex-1`,
                      style: { backgroundColor: `var(--border-light)` },
                    }),
                    (0, S.jsx)(`div`, {
                      className: `text-token-text-secondary text-center text-xs font-semibold`,
                      children: (0, S.jsx)(t, {
                        id: `learningBlock.resonanceStructures.hybrid`,
                        defaultMessage: `resonance hybrid`,
                      }),
                    }),
                    (0, S.jsx)(`div`, {
                      className: `h-px flex-1`,
                      style: { backgroundColor: `var(--border-light)` },
                    }),
                  ],
                }),
                (0, S.jsx)(`div`, {
                  className: `h-[76px] w-[150px] sm:h-[88px] sm:w-[190px]`,
                  children: (0, S.jsx)(z, { example: a, form: s, hybrid: !0 }),
                }),
              ],
            });
      }),
      (W = ({ values: e }) => {
        let { example: n } = O(e);
        return (0, S.jsx)(u, {
          children: (0, S.jsx)(c, {
            children:
              n === `ozone`
                ? (0, S.jsx)(t, {
                    id: `learningBlock.resonanceStructures.caption.ozone`,
                    defaultMessage: `Equal O–O bonds (1½); charge is shared, not alternating`,
                  })
                : n === `nitrate`
                  ? (0, S.jsx)(t, {
                      id: `learningBlock.resonanceStructures.caption.nitrate`,
                      defaultMessage: `Equal N–O bonds (1⅓); negative charge is shared, not alternating`,
                    })
                  : (0, S.jsx)(t, {
                      id: `learningBlock.resonanceStructures.caption.benzene`,
                      defaultMessage: `Equal C–C bonds (1½); π electrons are shared, not alternating`,
                    }),
          }),
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        let i = r(),
          { example: o, count: s, contributor: c } = O(e),
          u = {
            ozone: i.formatMessage({
              id: `learningBlock.resonanceStructures.ozone`,
              defaultMessage: `Ozone`,
            }),
            nitrate: i.formatMessage({
              id: `learningBlock.resonanceStructures.nitrate`,
              defaultMessage: `Nitrate`,
            }),
            benzene: i.formatMessage({
              id: `learningBlock.resonanceStructures.benzene`,
              defaultMessage: `Benzene`,
            }),
          },
          d = f(
            E.map((e, t) => ({
              value: t,
              label: H(e).formula,
              ariaLabel: u[e],
            })),
          );
        return (0, S.jsxs)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.resonanceStructures.help`,
            defaultMessage: `Choose a resonance example, then highlight another equivalent contributor. The atom skeleton and resonance hybrid stay fixed.`,
          }),
          children: [
            (0, S.jsx)(m, {
              inputs: [
                {
                  min: 0,
                  max: 2,
                  step: 1,
                  value: E.indexOf(o),
                  options: d,
                  variable: ``,
                  variableFormat: `text`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.resonanceStructures.exampleAria`,
                    defaultMessage: `Resonance example`,
                  }),
                  onChange: (e) =>
                    n(
                      (t) => ({
                        ...t,
                        example: E[Math.round(e)] ?? `ozone`,
                        contributor: 0,
                      }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, S.jsx)(y, {
              children: (0, S.jsx)(x, {
                "aria-label": i.formatMessage(
                  {
                    id: `learningBlock.resonanceStructures.nextAria`,
                    defaultMessage: `Highlight the next equivalent contributor, currently {contributor} of {count}`,
                  },
                  {
                    contributor: i.formatNumber(c + 1),
                    count: i.formatNumber(s),
                  },
                ),
                onClick: () =>
                  n((e) => {
                    let t = O(e);
                    return { ...e, contributor: (t.contributor + 1) % t.count };
                  }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
                children: (0, S.jsx)(t, {
                  id: `learningBlock.resonanceStructures.next`,
                  defaultMessage: `Next contributor`,
                }),
              }),
            }),
          ],
        });
      }));
  }))();
}
K();
export { W as Caption, G as Controls, U as Visualization };
//# sourceMappingURL=visualization-74139fcbfbf6.js.map
