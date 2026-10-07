import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./use-reduced-motion-dfb22ebb9e17.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { o as b, u as x } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as S, r as C, t as w } from "./button-a9047f567576.js";
import {
  a as T,
  i as E,
  n as D,
  o as O,
  r as k,
  s as A,
  t as j,
} from "./model-8fbbd3b034e1.js";
var M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (l(),
      (M = i()),
      n(),
      s(),
      C(),
      u(),
      m(),
      g(),
      x(),
      v(),
      T(),
      (N = a()),
      (P = {
        A: [
          { x: 45, y: 48 },
          { x: 82, y: 60 },
          { x: 121, y: 47 },
          { x: 106, y: 91 },
          { x: 69, y: 80 },
          { x: 31, y: 93 },
        ],
        B: [
          { x: 79, y: 60 },
          { x: 116, y: 48 },
          { x: 130, y: 93 },
          { x: 92, y: 80 },
          { x: 55, y: 91 },
          { x: 40, y: 47 },
        ],
      }),
      (F = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (I = (e, t) => {
        switch (t) {
          case `cis-1,2-dimethylcyclohexane`:
            return e.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.cisExample`,
              defaultMessage: `cis-1,2-dimethylcyclohexane`,
            });
          case `trans-1,2-dimethylcyclohexane`:
            return e.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.transExample`,
              defaultMessage: `trans-1,2-dimethylcyclohexane`,
            });
          case `methylcyclohexane`:
            return e.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.methylExample`,
              defaultMessage: `methylcyclohexane`,
            });
        }
      }),
      (L = (e, t) => {
        switch (O(t)) {
          case `cis`:
            return e.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.cisRelationship`,
              defaultMessage: `cis · both up`,
            });
          case `trans`:
            return e.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.transRelationship`,
              defaultMessage: `trans · up / down`,
            });
          case `mono`:
            return e.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.monoRelationship`,
              defaultMessage: `methyl · up`,
            });
        }
      }),
      (R = (e) => (e.x < 58 ? -25 : e.x > 105 ? 25 : e.x < 81 ? -14 : 14)),
      (z = (e, t, n, r, i = !1) => {
        let a = E(t, n),
          o =
            (r === `axial` ? a : a === `up` ? `down` : `up`) === `up`
              ? -30
              : 30,
          s = i ? 0.72 : 1;
        return {
          x: e.x + (r === `axial` ? 0 : R(e) * s),
          y: e.y + (r === `axial` ? o : o * 0.43) * s,
        };
      }),
      (B = (e) => ({
        left: `${(e.x / 160) * 100}%`,
        top: `${(e.y / 140) * 100}%`,
      })),
      (V = ({ children: e, color: t, point: n }) =>
        (0, N.jsx)(b, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-xs font-semibold whitespace-nowrap`,
          contentStyle: { color: t },
          fill: F,
          paddingX: 3,
          pointerHeight: 0,
          pointerSide: `bottom`,
          pointerWidth: 0,
          radius: 4,
          style: B(n),
          children: e,
        })),
      (H = ({
        assignments: e,
        chair: n,
        className: i,
        current: a,
        preferred: o,
      }) => {
        let s = r(),
          c = P[n],
          l = e.filter(({ position: e }) => e === `axial`),
          u = new Set(
            l.flatMap(({ carbon: e }) => (e === 1 ? [3, 5] : [4, 6])),
          );
        return (0, N.jsxs)(`div`, {
          className: `min-w-0 ${i}`,
          children: [
            (0, N.jsxs)(`div`, {
              className: `flex h-9 flex-col items-center justify-start text-center text-xs leading-4 font-semibold`,
              children: [
                (0, N.jsx)(`span`, {
                  className: `text-token-text-secondary`,
                  children: s.formatMessage(
                    t(
                      a
                        ? {
                            id: `learningBlock.cyclohexaneChairFlips.currentChair`,
                            defaultMessage: `Current`,
                          }
                        : {
                            id: `learningBlock.cyclohexaneChairFlips.flippedChair`,
                            defaultMessage: `Flipped`,
                          },
                    ),
                  ),
                }),
                o
                  ? (0, N.jsx)(`span`, {
                      style: { color: `var(--learning-block-color-secondary)` },
                      children: s.formatMessage({
                        id: `learningBlock.cyclohexaneChairFlips.preferred`,
                        defaultMessage: `preferred`,
                      }),
                    })
                  : null,
              ],
            }),
            (0, N.jsxs)(`div`, {
              className: `relative mx-auto w-full`,
              style: { height: 164, maxWidth: 312 },
              children: [
                (0, N.jsxs)(`svg`, {
                  "aria-hidden": !0,
                  className: `absolute inset-0 h-full w-full`,
                  preserveAspectRatio: `none`,
                  viewBox: `0 0 160 140`,
                  children: [
                    c.map((e, t) => {
                      let r = t + 1;
                      return (0, N.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, N.jsx)(y, {
                              color: `var(--learning-block-color-companion)`,
                              from: e,
                              opacity: 0.58,
                              strokeWidth: 1.3,
                              to: z(e, r, n, `axial`),
                              variant: `solidNeutral`,
                            }),
                            (0, N.jsx)(y, {
                              color: `var(--learning-block-color-secondary)`,
                              from: e,
                              opacity: 0.58,
                              strokeWidth: 1.3,
                              to: z(e, r, n, `equatorial`),
                              variant: `solidNeutral`,
                            }),
                          ],
                        },
                        `positions-${r}`,
                      );
                    }),
                    c.map((e, t) =>
                      (0, N.jsx)(
                        y,
                        {
                          color: `var(--text-primary)`,
                          from: e,
                          strokeWidth: t === 3 || t === 4 ? 3.1 : 2.2,
                          to: c[(t + 1) % 6],
                          variant: `solidNeutral`,
                        },
                        `ring-${t}`,
                      ),
                    ),
                    l.flatMap(({ carbon: e }) => {
                      let t = z(c[e - 1], e, n, `axial`);
                      return (e === 1 ? [3, 5] : [4, 6]).map((r) =>
                        (0, N.jsx)(
                          y,
                          {
                            color: `var(--learning-block-accent)`,
                            dashArray: `2.5 3`,
                            from: t,
                            opacity: 0.75,
                            strokeWidth: 1.15,
                            to: z(c[r - 1], r, n, `axial`),
                            variant: `guideDashed`,
                          },
                          `strain-${e}-${r}`,
                        ),
                      );
                    }),
                    e.map(({ carbon: e, position: t }) =>
                      (0, N.jsx)(
                        y,
                        {
                          color: `var(--learning-block-accent)`,
                          from: c[e - 1],
                          strokeWidth: 2.6,
                          to: z(c[e - 1], e, n, t),
                        },
                        `sub-${e}`,
                      ),
                    ),
                  ],
                }),
                e.map(({ carbon: e }) =>
                  (0, N.jsx)(
                    V,
                    {
                      color: `var(--text-tertiary)`,
                      point: c[e - 1],
                      children: e,
                    },
                    `carbon-${e}`,
                  ),
                ),
                Array.from(u).map((e) =>
                  (0, N.jsx)(
                    V,
                    {
                      color: `var(--text-secondary)`,
                      point: z(c[e - 1], e, n, `axial`),
                      children: `H`,
                    },
                    `partner-${e}`,
                  ),
                ),
                e.map(({ carbon: e, orientation: t, position: r }) =>
                  (0, N.jsx)(
                    V,
                    {
                      color: `var(--learning-block-accent)`,
                      point: z(c[e - 1], e, n, r),
                      children: `CH₃ ${t === `up` ? `↑` : `↓`}`,
                    },
                    `methyl-${e}`,
                  ),
                ),
              ],
            }),
            (0, N.jsx)(`div`, {
              className: `text-token-text-secondary flex min-h-5 items-center justify-center gap-x-2 text-center text-xs font-semibold`,
              children: e.map(({ carbon: e, orientation: n, position: r }) =>
                (0, N.jsx)(
                  `span`,
                  {
                    className: `whitespace-nowrap`,
                    children: s.formatMessage(
                      t(
                        r === `axial`
                          ? {
                              id: `learningBlock.cyclohexaneChairFlips.axialAssignment`,
                              defaultMessage: `C{carbon}: ax {direction}`,
                            }
                          : {
                              id: `learningBlock.cyclohexaneChairFlips.equatorialAssignment`,
                              defaultMessage: `C{carbon}: eq {direction}`,
                            },
                      ),
                      { carbon: e, direction: n === `up` ? `↑` : `↓` },
                    ),
                  },
                  `assignment-${e}`,
                ),
              ),
            }),
          ],
        });
      }),
      (U = ({ example: e, flipped: t }) =>
        (0, N.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 0 340 160`,
          children: [
            (t ? [`B`, `A`] : [`A`, `B`]).map((t, n) => {
              let r = P[t],
                i = D(e, t);
              return (0, N.jsxs)(
                `g`,
                {
                  transform: `translate(${n * 180}, 10)`,
                  children: [
                    r.map((e, t) =>
                      (0, N.jsx)(
                        y,
                        {
                          color: `var(--text-primary)`,
                          from: e,
                          strokeWidth: t === 3 || t === 4 ? 6.2 : 5.4,
                          to: r[(t + 1) % 6],
                          variant: `solidNeutral`,
                        },
                        `thumbnail-ring-${t}`,
                      ),
                    ),
                    i.map(({ carbon: e, position: n }) => {
                      let i = r[e - 1];
                      return (0, N.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, N.jsx)(y, {
                              color: `var(--learning-block-color-companion)`,
                              from: i,
                              opacity: 0.65,
                              strokeWidth: 3,
                              to: z(i, e, t, `axial`, !0),
                              variant: `solidNeutral`,
                            }),
                            (0, N.jsx)(y, {
                              color: `var(--learning-block-color-secondary)`,
                              from: i,
                              opacity: 0.65,
                              strokeWidth: 3,
                              to: z(i, e, t, `equatorial`, !0),
                              variant: `solidNeutral`,
                            }),
                            (0, N.jsx)(y, {
                              color: `var(--learning-block-accent)`,
                              from: i,
                              strokeWidth: 7,
                              to: z(i, e, t, n, !0),
                            }),
                          ],
                        },
                        `thumbnail-sub-${e}`,
                      );
                    }),
                  ],
                },
                t,
              );
            }),
            (0, N.jsx)(y, {
              color: `var(--text-secondary)`,
              from: { x: 153, y: 74 },
              strokeWidth: 4,
              to: { x: 184, y: 74 },
              variant: `roundedArrowAccent`,
            }),
            (0, N.jsx)(y, {
              color: `var(--text-secondary)`,
              from: { x: 187, y: 88 },
              strokeWidth: 4,
              to: { x: 156, y: 88 },
              variant: `roundedArrowAccent`,
            }),
          ],
        })),
      (W = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          { example: i, flipped: a } = A(e),
          s = t === `thumbnail`,
          c = o(),
          l = (0, M.useRef)(null),
          u = (0, M.useRef)(a),
          d = D(i, `A`),
          f = D(i, `B`),
          p = k(d),
          m = k(f),
          h = a ? m : p,
          g = a ? p : m,
          _ = L(n, i),
          v = a ? `B` : `A`,
          y = a ? `A` : `B`;
        return (
          (0, M.useEffect)(() => {
            if (u.current === a || ((u.current = a), s || c)) return;
            let e = l.current?.animate([{ opacity: 0.68 }, { opacity: 1 }], {
              duration: 260,
              easing: `ease-out`,
            });
            return () => e?.cancel();
          }, [s, a, c]),
          (0, N.jsx)(`div`, {
            "aria-label": n.formatMessage(
              {
                id: `learningBlock.cyclohexaneChairFlips.visualizationAria`,
                defaultMessage: `{example}. The current chair has {currentAxial, plural, one {# axial methyl group} other {# axial methyl groups}} and the flipped chair has {otherAxial, plural, one {# axial methyl group} other {# axial methyl groups}}. Each substituent stays on the same carbon, keeps its up or down orientation, and exchanges axial with equatorial. {relationship}.`,
              },
              {
                currentAxial: h,
                example: I(n, i),
                otherAxial: g,
                relationship: _,
              },
            ),
            "data-learning-block-wide-width": `44rem`,
            className: s
              ? `text-token-text-primary flex h-full w-full items-center justify-center px-1 py-1`
              : `text-token-text-primary flex w-full min-w-0 flex-col items-center justify-center px-6 pb-6`,
            role: `img`,
            children: s
              ? (0, N.jsx)(U, { example: i, flipped: a })
              : (0, N.jsxs)(N.Fragment, {
                  children: [
                    (0, N.jsxs)(`div`, {
                      className: `text-token-text-secondary flex min-h-10 w-full flex-col items-center justify-center gap-y-1 text-center text-xs font-semibold sm:min-h-5 sm:flex-row sm:justify-between sm:gap-x-4`,
                      style: { maxWidth: 760 },
                      children: [
                        (0, N.jsx)(`span`, { children: _ }),
                        (0, N.jsxs)(`span`, {
                          className: `flex items-center justify-center gap-3`,
                          children: [
                            (0, N.jsx)(`span`, {
                              style: {
                                color: `var(--learning-block-color-companion)`,
                              },
                              children: n.formatMessage({
                                id: `learningBlock.cyclohexaneChairFlips.axial`,
                                defaultMessage: `Axial`,
                              }),
                            }),
                            (0, N.jsx)(`span`, {
                              style: {
                                color: `var(--learning-block-color-secondary)`,
                              },
                              children: n.formatMessage({
                                id: `learningBlock.cyclohexaneChairFlips.equatorial`,
                                defaultMessage: `Equatorial`,
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, N.jsxs)(`div`, {
                      className: `grid w-full items-center`,
                      ref: l,
                      style: {
                        gridTemplateColumns: `minmax(0,1fr) 68px minmax(0,1fr)`,
                        maxWidth: 760,
                      },
                      children: [
                        (0, N.jsx)(H, {
                          assignments: D(i, v),
                          chair: v,
                          className: `col-start-1 row-start-1`,
                          current: !0,
                          preferred: h < g,
                        }),
                        (0, N.jsxs)(`div`, {
                          className: `text-token-text-secondary col-start-2 row-start-1 flex shrink-0 flex-col items-center justify-center gap-1 text-center text-xs font-semibold`,
                          children: [
                            (0, N.jsx)(`span`, {
                              children: n.formatMessage({
                                id: `learningBlock.cyclohexaneChairFlips.ringFlip`,
                                defaultMessage: `ring-flip`,
                              }),
                            }),
                            (0, N.jsx)(`span`, {
                              className: `text-lg`,
                              style: { color: `var(--text-primary)` },
                              children: `⇌`,
                            }),
                          ],
                        }),
                        (0, N.jsx)(H, {
                          assignments: D(i, y),
                          chair: y,
                          className: `col-start-3 row-start-1`,
                          current: !1,
                          preferred: g < h,
                        }),
                      ],
                    }),
                  ],
                }),
          })
        );
      }),
      (G = ({ values: e }) => {
        let n = r(),
          { example: i, flipped: a } = A(e),
          o = D(i, a ? `B` : `A`),
          s = D(i, a ? `A` : `B`),
          c = k(o) < k(s),
          l = O(i),
          u =
            l === `cis`
              ? n.formatMessage({
                  id: `learningBlock.cyclohexaneChairFlips.captionCis`,
                  defaultMessage: `Cis stays cis; each chair has one axial methyl and equal 1,3-diaxial crowding`,
                })
              : l === `trans`
                ? n.formatMessage(
                    t(
                      c
                        ? {
                            id: `learningBlock.cyclohexaneChairFlips.captionTransCurrent`,
                            defaultMessage: `Trans stays trans; the current chair is preferred: equatorial methyl groups avoid 1,3-diaxial crowding`,
                          }
                        : {
                            id: `learningBlock.cyclohexaneChairFlips.captionTransFlipped`,
                            defaultMessage: `Trans stays trans; the flipped chair is preferred: equatorial methyl groups avoid 1,3-diaxial crowding`,
                          },
                    ),
                  )
                : n.formatMessage(
                    t(
                      c
                        ? {
                            id: `learningBlock.cyclohexaneChairFlips.captionMethylCurrent`,
                            defaultMessage: `Up stays up; the current chair is preferred: equatorial methyl avoids 1,3-diaxial crowding`,
                          }
                        : {
                            id: `learningBlock.cyclohexaneChairFlips.captionMethylFlipped`,
                            defaultMessage: `Up stays up; the flipped chair is preferred: equatorial methyl avoids 1,3-diaxial crowding`,
                          },
                    ),
                  );
        return (0, N.jsx)(p, { children: (0, N.jsx)(d, { children: u }) });
      }),
      (K = ({ values: e, setValues: n }) => {
        let i = r(),
          { example: a, flipped: o } = A(e),
          s = [
            i.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.methyl`,
              defaultMessage: `Methyl`,
            }),
            i.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.cis`,
              defaultMessage: `cis-1,2`,
            }),
            i.formatMessage({
              id: `learningBlock.cyclohexaneChairFlips.trans`,
              defaultMessage: `trans-1,2`,
            }),
          ],
          l = h(s.map((e, t) => ({ value: t, label: e, ariaLabel: e })));
        return (0, N.jsxs)(f, {
          screenReaderContent: i.formatMessage({
            id: `learningBlock.cyclohexaneChairFlips.help`,
            defaultMessage: `Choose a substituted cyclohexane, then flip its chair to exchange axial and equatorial positions while preserving up, down, cis, and trans relationships.`,
          }),
          children: [
            (0, N.jsx)(_, {
              inputs: [
                {
                  min: 0,
                  max: 2,
                  step: 1,
                  value: j.indexOf(a),
                  options: l,
                  variable: ``,
                  variableFormat: `text`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.cyclohexaneChairFlips.exampleAria`,
                    defaultMessage: `Substituted cyclohexane example`,
                  }),
                  onChange: (e) =>
                    n(
                      (t) => ({
                        ...t,
                        example: j[Math.round(e)] ?? `methylcyclohexane`,
                      }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, N.jsx)(S, {
              children: (0, N.jsx)(w, {
                "aria-label": i.formatMessage({
                  id: `learningBlock.cyclohexaneChairFlips.flipAria`,
                  defaultMessage: `Flip the cyclohexane chair`,
                }),
                onClick: () =>
                  n(
                    (e) => ({ ...e, flipped: !A(e).flipped }),
                    c.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
                children: i.formatMessage(
                  t(
                    o
                      ? {
                          id: `learningBlock.cyclohexaneChairFlips.flipBack`,
                          defaultMessage: `Flip back`,
                        }
                      : {
                          id: `learningBlock.cyclohexaneChairFlips.flip`,
                          defaultMessage: `Flip chair`,
                        },
                  ),
                ),
              }),
            }),
          ],
        });
      }));
  }))();
}
q();
export { G as Caption, K as Controls, W as Visualization };
//# sourceMappingURL=visualization-42b0cff2be41.js.map
