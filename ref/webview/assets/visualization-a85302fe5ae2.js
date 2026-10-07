import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ein as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { o as h, u as g } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import {
  a as y,
  c as b,
  i as x,
  o as S,
  s as C,
  t as w,
} from "./model-6e039b1d844f.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (r(),
      o(),
      u(),
      p(),
      g(),
      _(),
      S(),
      (T = a()),
      (E = d([
        { value: 0, label: `Enzyme A` },
        { value: 1, label: `Enzyme B` },
        { value: 2, label: `Enzyme A + B` },
      ])),
      (D = t({
        0: {
          id: `learningBlock.restrictionEnzymeMap.digest.0`,
          defaultMessage: `Enzyme A`,
        },
        1: {
          id: `learningBlock.restrictionEnzymeMap.digest.1`,
          defaultMessage: `Enzyme B`,
        },
        2: {
          id: `learningBlock.restrictionEnzymeMap.digest.2`,
          defaultMessage: `Enzyme A + B`,
        },
      })),
      (O = d([
        { value: 0, label: `Circular` },
        { value: 1, label: `Linear` },
      ])),
      (k = t({
        0: {
          id: `learningBlock.restrictionEnzymeMap.topology.short.0`,
          defaultMessage: `Circular`,
        },
        1: {
          id: `learningBlock.restrictionEnzymeMap.topology.short.1`,
          defaultMessage: `Linear`,
        },
      })),
      (A = [6e3, 4e3, 3e3, 2e3, 1500, 1e3]),
      (j = 42),
      (M = { x: 100, y: 96 }),
      (N = 68),
      (P = [
        `var(--learning-block-accent)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
      ]),
      (F = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (I = (e, t) => e.formatNumber(t / 1e3, { maximumFractionDigits: 1 })),
      (L = (e, t) => I(e, t).replaceAll(`,`, `{,}`)),
      (R = (e, t) => e.formatMessage(D[t])),
      (z = (e, t) =>
        e.formatMessage(
          n(
            t === `circular plasmid`
              ? {
                  id: `learningBlock.restrictionEnzymeMap.topology.circularFull`,
                  defaultMessage: `circular plasmid`,
                }
              : {
                  id: `learningBlock.restrictionEnzymeMap.topology.linearFull`,
                  defaultMessage: `linear DNA`,
                },
          ),
        )),
      (B = (e, t) => {
        let n = (e / x) * Math.PI * 2 - Math.PI / 2;
        return { x: M.x + Math.cos(n) * t, y: M.y + Math.sin(n) * t };
      }),
      (V = (e, t) => {
        if (t === 6e3)
          return `M ${M.x} ${M.y - N} A ${N} ${N} 0 1 1 ${M.x - 0.1} ${M.y - N}`;
        let n = B(e + 38, N),
          r = B(e + t - 38, N),
          i = +(t > 3e3);
        return `M ${n.x} ${n.y} A ${N} ${N} 0 ${i} 1 ${r.x} ${r.y}`;
      }),
      (H = ({ children: e, color: t, left: n, strong: r = !1, top: i }) =>
        (0, T.jsx)(h, {
          "aria-hidden": !0,
          className: `absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: r
            ? `text-token-text-primary text-xs font-semibold`
            : `text-token-text-secondary text-xs`,
          fill: F,
          paddingX: r ? 5 : 3,
          pointerHeight: 0,
          pointerSide: `bottom`,
          stroke: t,
          strokeWidth: t ? 1.25 : 0,
          style: { left: `${n / 2}%`, top: `${i / 1.92}%` },
          children: e,
        })),
      (U = ({
        digest: e,
        fragments: t,
        fullIntervals: n,
        intl: r,
        linear: i,
      }) => {
        let a = w.filter(({ enzyme: t }) => C(t, e)),
          o = i
            ? [0, ...a.map(({ position: e }) => e)]
            : a.map(({ position: e }) => e),
          s = i
            ? [0, ...w.map(({ position: e }) => e)]
            : w.map(({ position: e }) => e);
        return (0, T.jsxs)(`div`, {
          className: `relative h-full min-w-0`,
          children: [
            (0, T.jsxs)(`div`, {
              className: `text-token-text-secondary text-center text-xs font-semibold`,
              children: [I(r, x), ` kb`],
            }),
            (0, T.jsxs)(`div`, {
              className: `relative mx-auto h-[192px] w-full ${i ? `max-w-[280px]` : `max-w-[220px]`}`,
              children: [
                (0, T.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: `absolute inset-0 h-full w-full`,
                  preserveAspectRatio: i ? `none` : `xMidYMid meet`,
                  viewBox: `0 0 200 192`,
                  children: [
                    i
                      ? (0, T.jsx)(v, {
                          color: `var(--border-heavy)`,
                          path: `M 14 ${M.y} L 186 ${M.y}`,
                          strokeWidth: 2,
                        })
                      : (0, T.jsx)(v, {
                          color: `var(--border-heavy)`,
                          path: `M ${M.x} ${M.y - N} A ${N} ${N} 0 1 1 ${M.x - 0.1} ${M.y - N}`,
                          strokeWidth: 2,
                        }),
                    t.map((e, t) => {
                      let n = o[t] ?? o[0] ?? 0;
                      if (i) {
                        let r = 14 + (n / x) * 172,
                          i = 14 + ((n + e) / x) * 172;
                        return (0, T.jsx)(
                          v,
                          {
                            color: P[t % P.length],
                            path: `M ${r + 2} ${M.y} L ${i - 2} ${M.y}`,
                            strokeWidth: 7,
                          },
                          `${n}-${e}`,
                        );
                      }
                      return (0, T.jsx)(
                        v,
                        {
                          color: P[t % P.length],
                          path: V(n, e),
                          strokeWidth: 7,
                        },
                        `${n}-${e}`,
                      );
                    }),
                    w.map(({ enzyme: t, position: n }) => {
                      let r = C(t, e),
                        a = i ? { x: 14 + (n / x) * 172, y: M.y } : B(n, N);
                      return (0, T.jsx)(
                        `circle`,
                        {
                          cx: a.x,
                          cy: a.y,
                          fill: r ? `var(--text-primary)` : F,
                          r: r ? 4 : 3.5,
                          stroke: F,
                          strokeWidth: 1.5,
                        },
                        `${t}-${n}`,
                      );
                    }),
                    i
                      ? (0, T.jsx)(v, {
                          color: `var(--text-tertiary)`,
                          path: `M 14 ${M.y - 9} L 14 ${M.y + 9} M 186 ${M.y - 9} L 186 ${M.y + 9}`,
                          strokeWidth: 2,
                        })
                      : null,
                  ],
                }),
                w.map(({ enzyme: t, position: n }, r) => {
                  let a = C(t, e),
                    o = i
                      ? { x: 14 + (n / x) * 172, y: r === 1 ? 50 : 66 }
                      : B(n, 82);
                  return (0, T.jsx)(
                    H,
                    {
                      color: a ? `var(--text-primary)` : `var(--border-light)`,
                      left: o.x,
                      strong: a,
                      top: o.y,
                      children: t,
                    },
                    `site-${t}-${n}`,
                  );
                }),
                n.map((t, n) => {
                  let a = s[n],
                    o = i
                      ? { x: 14 + ((a + t / 2) / x) * 172, y: 128 }
                      : B(a + t / 2, e === 2 ? 43 : 56);
                  return (0, T.jsx)(
                    H,
                    { left: o.x, top: o.y, children: I(r, t) },
                    `interval-${a}-${t}`,
                  );
                }),
                e === 2
                  ? null
                  : t.map((e, t) => {
                      let n = o[t] ?? o[0] ?? 0,
                        a = i
                          ? { x: 14 + ((n + e / 2) / x) * 172, y: 158 }
                          : e === 6e3
                            ? M
                            : B(n + e / 2, 12);
                      return (0, T.jsx)(
                        H,
                        {
                          color: P[t % P.length],
                          left: a.x,
                          strong: !0,
                          top: a.y,
                          children: `${I(r, e)} kb`,
                        },
                        `fragment-${n}-${e}`,
                      );
                    }),
              ],
            }),
          ],
        });
      }),
      (W = ({ presentationMode: e, values: t }) => {
        let n = i(),
          r = y(t),
          a = r.safeValues.molecule_topology === `linear DNA`,
          o = e === `thumbnail`,
          s = r.selectedLane,
          c = n.formatList(
            s.fragments.map((e) => `${I(n, e)} kb`),
            { type: `conjunction` },
          ),
          l = n.formatMessage(
            {
              id: `learningBlock.restrictionEnzymeMap.visual.aria`,
              defaultMessage: `Restriction map of a {topology} with two enzyme A sites and one enzyme B site. {digest} creates {count, plural, one {one fragment} other {# fragments}}: {fragments}. The matching gel lane is highlighted; smaller fragments migrate farther.`,
            },
            {
              topology: z(n, r.safeValues.molecule_topology),
              digest: R(n, r.safeValues.digest),
              count: s.fragments.length,
              fragments: c,
            },
          );
        if (o) {
          let e = a
            ? [0, ...r.activeSites.map(({ position: e }) => e)]
            : r.activeSites.map(({ position: e }) => e);
          return (0, T.jsx)(`div`, {
            "aria-label": l,
            className: `text-token-text-primary h-[76px] w-full`,
            role: `img`,
            children: (0, T.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `h-full w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              viewBox: `0 0 100 76`,
              children: [
                s.fragments.map((t, n) => {
                  let r = e[n] ?? e[0] ?? 0;
                  if (a) {
                    let e = 7 + (r / x) * 55,
                      i = 7 + ((r + t) / x) * 55;
                    return (0, T.jsx)(
                      v,
                      {
                        color: P[n % P.length],
                        path: `M ${e + 1} 38 L ${i - 1} 38`,
                        strokeWidth: 6,
                      },
                      `thumbnail-fragment-${r}-${t}`,
                    );
                  }
                  let i = (r / x) * Math.PI * 2 - Math.PI / 2,
                    o = ((r + t) / x) * Math.PI * 2 - Math.PI / 2,
                    s = { x: 33 + Math.cos(i) * 23, y: 38 + Math.sin(i) * 23 },
                    c = {
                      x: 33 + Math.cos(o - 0.025) * 23,
                      y: 38 + Math.sin(o - 0.025) * 23,
                    };
                  return (0, T.jsx)(
                    v,
                    {
                      color: P[n % P.length],
                      path: `M ${s.x} ${s.y} A 23 23 0 ${+(t > 3e3)} 1 ${c.x} ${c.y}`,
                      strokeWidth: 5,
                    },
                    `thumbnail-fragment-${r}-${t}`,
                  );
                }),
                w.map(({ enzyme: e, position: t }) => {
                  let n = (t / x) * Math.PI * 2 - Math.PI / 2,
                    i = C(e, r.safeValues.digest),
                    o = a ? 7 + (t / x) * 55 : 33 + Math.cos(n) * 23,
                    s = a ? 38 : 38 + Math.sin(n) * 23;
                  return (0, T.jsx)(
                    `circle`,
                    {
                      cx: o,
                      cy: s,
                      fill: i ? `var(--text-primary)` : F,
                      r: i ? 3 : 2.5,
                      stroke: F,
                      strokeWidth: 1,
                    },
                    `thumbnail-site-${e}-${t}`,
                  );
                }),
                a
                  ? (0, T.jsx)(v, {
                      color: `var(--text-tertiary)`,
                      path: `M 7 31 L 7 45 M 62 31 L 62 45`,
                      strokeWidth: 1.5,
                    })
                  : null,
                (0, T.jsx)(`rect`, {
                  fill: `var(--bg-secondary)`,
                  height: 56,
                  rx: 4,
                  width: 23,
                  x: 71,
                  y: 10,
                }),
                (0, T.jsx)(v, {
                  color: `var(--text-tertiary)`,
                  path: `M 75 16 L 90 16`,
                  strokeWidth: 2,
                }),
                s.bands.map(({ size: e, count: t }) => {
                  let n = s.fragments.flatMap((t, n) => (t === e ? [n] : [])),
                    r = 23 + b(e) * 36;
                  return n.map((n, i) => {
                    let a = 15 / t,
                      o = 75 + i * a,
                      s = o + a - (t > 1 ? 0.75 : 0);
                    return (0, T.jsx)(
                      v,
                      {
                        color: P[n % P.length],
                        path: `M ${o} ${r} L ${s} ${r}`,
                        strokeWidth: t > 1 ? 4 : 3,
                      },
                      `thumbnail-band-${e}-${n}`,
                    );
                  });
                }),
              ],
            }),
          });
        }
        return (0, T.jsx)(`div`, {
          "aria-label": l,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex h-[272px] w-full items-center justify-center px-6 pb-6`,
          role: `img`,
          children: (0, T.jsxs)(`div`, {
            className: `mx-auto grid h-full w-full max-w-[620px] min-w-0 items-start gap-3`,
            style: { gridTemplateColumns: `minmax(0,1fr) minmax(132px,1fr)` },
            children: [
              (0, T.jsx)(U, {
                digest: r.safeValues.digest,
                fragments: s.fragments,
                fullIntervals: r.lanes[2].fragments,
                intl: n,
                linear: a,
              }),
              (0, T.jsxs)(`div`, {
                className: `min-w-0`,
                children: [
                  (0, T.jsxs)(`div`, {
                    className: `text-token-text-secondary grid text-center text-xs font-semibold`,
                    style: {
                      gridTemplateColumns: `${j}px repeat(3,minmax(0,1fr))`,
                    },
                    children: [
                      (0, T.jsx)(`span`, { children: `kb` }),
                      (0, T.jsx)(`span`, { children: `A` }),
                      (0, T.jsx)(`span`, { children: `B` }),
                      (0, T.jsx)(`span`, { children: `A+B` }),
                    ],
                  }),
                  (0, T.jsxs)(`div`, {
                    className: `relative mt-2 rounded-lg`,
                    style: { background: `var(--bg-secondary)`, height: 188 },
                    children: [
                      (0, T.jsxs)(`div`, {
                        className: `absolute inset-0 grid`,
                        style: {
                          gridTemplateColumns: `${j}px repeat(3,minmax(0,1fr))`,
                        },
                        children: [
                          (0, T.jsx)(`div`, {}),
                          r.lanes.map(({ digest: e }) =>
                            (0, T.jsx)(
                              `div`,
                              {
                                className: `mx-0.5 rounded-md transition-colors duration-200`,
                                style: {
                                  background:
                                    e === r.safeValues.digest
                                      ? `var(--learning-block-accent-surface)`
                                      : `transparent`,
                                },
                              },
                              e,
                            ),
                          ),
                        ],
                      }),
                      (0, T.jsx)(`div`, {
                        className: `absolute top-2 right-0 left-0 grid place-items-center`,
                        style: {
                          gridTemplateColumns: `${j}px repeat(3,minmax(0,1fr))`,
                        },
                        children: [`ladder`, `a`, `b`, `ab`].map((e) =>
                          (0, T.jsx)(
                            `span`,
                            {
                              className: `block h-1 w-[64%] rounded-full`,
                              style: {
                                background: `var(--text-tertiary)`,
                                opacity: 0.72,
                              },
                            },
                            e,
                          ),
                        ),
                      }),
                      A.map((e) => {
                        let t = 26 + b(e) * 145;
                        return (0, T.jsxs)(
                          `div`,
                          {
                            children: [
                              (0, T.jsx)(`span`, {
                                className: `text-token-text-tertiary absolute left-1.5 -translate-y-1/2 text-xs`,
                                style: { top: t },
                                children: I(n, e),
                              }),
                              (0, T.jsx)(`span`, {
                                className: `absolute block -translate-y-1/2 rounded-full`,
                                style: {
                                  top: t,
                                  left: 25,
                                  width: 12,
                                  height: 3,
                                  background: `var(--text-secondary)`,
                                  opacity: 0.78,
                                },
                              }),
                            ],
                          },
                          e,
                        );
                      }),
                      r.lanes.map(({ digest: e, bands: t, fragments: n }) =>
                        t.map(({ size: t, count: i }) => {
                          let a = 26 + b(t) * 145,
                            o = e === r.safeValues.digest,
                            s = n.flatMap((e, n) => (e === t ? [n] : []));
                          return (0, T.jsx)(
                            `span`,
                            {
                              className: `absolute flex -translate-x-1/2 -translate-y-1/2 gap-px transition-opacity duration-200`,
                              style: {
                                top: a,
                                left: `calc(${j}px + (100% - ${j}px) * ${(e + 0.5) / 3})`,
                                width: `calc((100% - ${j}px) / 3 - 9px)`,
                                height: i > 1 ? 6 : 4,
                                opacity: o ? 1 : 0.58,
                              },
                              children: s.map((n) =>
                                (0, T.jsx)(
                                  `span`,
                                  {
                                    className: `block min-w-0 flex-1 rounded-full`,
                                    style: {
                                      background: o
                                        ? P[n % P.length]
                                        : `var(--text-secondary)`,
                                    },
                                  },
                                  `${e}-${t}-${n}`,
                                ),
                              ),
                            },
                            `${e}-${t}`,
                          );
                        }),
                      ),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (G = ({ setValues: e, values: t }) => {
        let n = i(),
          r = y(t),
          a = +(r.safeValues.molecule_topology === `linear DNA`),
          o = E.map((e, t) => ({ ...e, label: R(n, t) })),
          s = O.map((e, t) => ({ ...e, label: n.formatMessage(k[t]) }));
        return (0, T.jsx)(c, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.restrictionEnzymeMap.controls.help`,
            defaultMessage: `Choose a restriction digest and switch between circular plasmid and linear DNA to compare the resulting fragments and gel bands.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              f(`digest`, { min: 0, max: 2, step: 1 }, t, e, {
                ariaLabel: n.formatMessage({
                  id: `learningBlock.restrictionEnzymeMap.controls.digest`,
                  defaultMessage: `Restriction digest`,
                }),
                options: o,
                value: r.safeValues.digest,
                variable: ``,
              }),
              f(`molecule_topology`, { min: 0, max: 1, step: 1 }, t, e, {
                ariaLabel: n.formatMessage({
                  id: `learningBlock.restrictionEnzymeMap.controls.topology`,
                  defaultMessage: `DNA molecule topology`,
                }),
                mapValue: (e) => (e === 1 ? `linear DNA` : `circular plasmid`),
                options: s,
                value: a,
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        let t = i(),
          n = y(e),
          { digest: r, molecule_topology: a } = n.safeValues,
          o = `${n.selectedLane.fragments.map((e) => L(t, e)).join(` + `)} = ${L(t, x)}\\,\\mathrm{kb}`,
          c = n.selectedLane.bands.find(({ count: e }) => e > 1),
          u =
            r === 2
              ? t.formatMessage({
                  id: `learningBlock.restrictionEnzymeMap.caption.doubleDigest`,
                  defaultMessage: `B splits A's 3 kb fragment; the equal 1.5 kb fragments comigrate`,
                })
              : r === 1 && a === `circular plasmid`
                ? t.formatMessage({
                    id: `learningBlock.restrictionEnzymeMap.caption.oneCircularCut`,
                    defaultMessage: `One B cut linearizes the plasmid`,
                  })
                : r === 1
                  ? t.formatMessage({
                      id: `learningBlock.restrictionEnzymeMap.caption.oneLinearCut`,
                      defaultMessage: `One B cut divides linear DNA into two fragments`,
                    })
                  : c
                    ? t.formatMessage(
                        {
                          id: `learningBlock.restrictionEnzymeMap.caption.comigration`,
                          defaultMessage: `{count} equal {size} kb fragments comigrate as one band`,
                        },
                        { count: c.count, size: I(t, c.size) },
                      )
                    : t.formatMessage({
                        id: `learningBlock.restrictionEnzymeMap.caption.singleA`,
                        defaultMessage: `A cuts at two sites`,
                      });
        return (0, T.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, T.jsx)(s, { content: o, format: `katex` }),
            (0, T.jsx)(s, { children: u }),
          ],
        });
      }));
  }))();
}
q();
export { K as Caption, G as Controls, W as Visualization };
//# sourceMappingURL=visualization-a85302fe5ae2.js.map
