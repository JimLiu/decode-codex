import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as h,
  c as g,
  i as _,
  l as v,
  n as y,
  o as b,
  r as x,
  s as S,
  t as C,
} from "./model-916bb0f1566f.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    ((w = i()),
      n(),
      c(),
      p(),
      o(),
      g(),
      (T = a()),
      (E = 384),
      (D = 282),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = `var(--border-heavy)`),
      (j = new WeakMap()),
      (M = (e) => {
        let t = j.get(e);
        if (t) return t;
        let n = v(e).phase,
          r = new Set(),
          i = {
            getSnapshot: () => n,
            publish: (e) => {
              n !== e && ((n = e), r.forEach((e) => e()));
            },
            subscribe: (e) => (r.add(e), () => r.delete(e)),
          };
        return (j.set(e, i), i);
      }),
      (N = (e) => {
        let t = (0, w.useMemo)(() => M(e), [e]);
        return {
          phase: (0, w.useSyncExternalStore)(
            t.subscribe,
            t.getSnapshot,
            t.getSnapshot,
          ),
          store: t,
        };
      }),
      (P = (e, t, n, r) => {
        let i = { leftCount: n, rightCount: r, oxygen: `O₂` };
        switch (t) {
          case `start`:
            return e.formatMessage(
              {
                id: `learningBlock.diffusion.visualization.ariaLabel.start`,
                defaultMessage: `At the start of oxygen diffusion, the left side has {leftCount, plural, one {# {oxygen} molecule} other {# {oxygen} molecules}} and the right side has {rightCount, plural, one {# {oxygen} molecule} other {# {oxygen} molecules}}. The molecules move randomly.`,
              },
              i,
            );
          case `middle`:
            return e.formatMessage(
              {
                id: `learningBlock.diffusion.visualization.ariaLabel.middle`,
                defaultMessage: `During diffusion, the left side has {leftCount, plural, one {# {oxygen} molecule} other {# {oxygen} molecules}} and the right side has {rightCount, plural, one {# {oxygen} molecule} other {# {oxygen} molecules}}. Random molecular motion is reducing the concentration difference overall.`,
              },
              i,
            );
          case `equilibrium`:
            return e.formatMessage(
              {
                id: `learningBlock.diffusion.visualization.ariaLabel.equilibrium`,
                defaultMessage: `At dynamic equilibrium, the left side has {leftCount, plural, one {# {oxygen} molecule} other {# {oxygen} molecules}} and the right side has {rightCount, plural, one {# {oxygen} molecule} other {# {oxygen} molecules}}. Molecules continue moving randomly, so the counts fluctuate.`,
              },
              i,
            );
        }
      }),
      (F = ({ phase: e, initialLeftCount: n }) => {
        switch (e) {
          case `start`:
            return (0, T.jsxs)(T.Fragment, {
              children: [
                (0, T.jsx)(l, {
                  variant: `title`,
                  children: (0, T.jsx)(t, {
                    id: `learningBlock.diffusion.caption.start.label`,
                    defaultMessage: `Concentration difference`,
                  }),
                }),
                (0, T.jsx)(l, {
                  children: (0, T.jsx)(t, {
                    id: `learningBlock.diffusion.caption.start.summary`,
                    defaultMessage: `{leftCount} of {totalCount} oxygen molecules begin on the left, creating a concentration gradient.`,
                    values: { leftCount: n, totalCount: 32 },
                  }),
                }),
              ],
            });
          case `middle`:
            return (0, T.jsxs)(T.Fragment, {
              children: [
                (0, T.jsx)(l, {
                  variant: `title`,
                  children: (0, T.jsx)(t, {
                    id: `learningBlock.diffusion.caption.middle.label`,
                    defaultMessage: `Net diffusion`,
                  }),
                }),
                (0, T.jsx)(l, {
                  children: (0, T.jsx)(t, {
                    id: `learningBlock.diffusion.caption.middle.summary`,
                    defaultMessage: `Random motion carries molecules both ways, but more move from the more concentrated side to the less concentrated side.`,
                  }),
                }),
              ],
            });
          case `equilibrium`:
            return (0, T.jsxs)(T.Fragment, {
              children: [
                (0, T.jsx)(l, {
                  variant: `title`,
                  children: (0, T.jsx)(t, {
                    id: `learningBlock.diffusion.caption.equilibrium.label`,
                    defaultMessage: `Dynamic equilibrium`,
                  }),
                }),
                (0, T.jsx)(l, {
                  children: (0, T.jsx)(t, {
                    id: `learningBlock.diffusion.caption.equilibrium.summary`,
                    defaultMessage: `The two sides have similar concentrations, while molecules keep moving randomly in both directions.`,
                  }),
                }),
              ],
            });
        }
      }),
      (I = ({ values: e }) => {
        let { phase: t } = N(e),
          { initialLeftCount: n } = v(e);
        return (0, T.jsx)(d, {
          children: (0, T.jsx)(F, { phase: t, initialLeftCount: n }),
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        let n = r(),
          i = v(e),
          a = n.formatMessage({
            id: `learningBlock.diffusion.control.initialLeftCount.label`,
            defaultMessage: `Initial molecules on left`,
          }),
          o = n.formatMessage({
            id: `learningBlock.diffusion.control.initialLeftCount.ariaLabel`,
            defaultMessage: `Oxygen molecules starting on the left`,
          }),
          s = n.formatMessage(
            {
              id: `learningBlock.diffusion.control.initialLeftCount.ariaValueText`,
              defaultMessage: `{leftCount} of {totalCount} oxygen molecules start on the left`,
            },
            { leftCount: i.initialLeftCount, totalCount: 32 },
          );
        return (0, T.jsx)(u, {
          children: (0, T.jsx)(m, {
            inputs: [
              f(`initialLeftCount`, { min: 20, max: 30, step: 1 }, i, t, {
                ariaLabel: o,
                ariaValueText: s,
                formatValueForInput: (e) => Math.round(e).toString(),
                unit: `O₂`,
                variable: a,
                variableFormat: `text`,
              }),
            ],
          }),
        });
      }),
      (R = ({ x: e, y: t }) =>
        (0, T.jsxs)(`g`, {
          transform: `translate(${e.toFixed(2)} ${t.toFixed(2)})`,
          children: [
            (0, T.jsx)(`circle`, { cx: -4, cy: 0, r: 5.5, fill: O }),
            (0, T.jsx)(`circle`, { cx: 4, cy: 0, r: 5.5, fill: O }),
            (0, T.jsx)(`circle`, { cx: -5.5, cy: -1.8, r: 1.2, fill: k }),
            (0, T.jsx)(`circle`, { cx: 2.5, cy: -1.8, r: 1.2, fill: k }),
          ],
        })),
      (z = ({ run: e, time: n, thumbnail: i }) => {
        let a = r(),
          o = (0, w.useId)().replace(/:/g, ``),
          s = b(e, n),
          c = S(n),
          l = P(a, c, s.leftCount, s.rightCount);
        return (0, T.jsxs)(`div`, {
          role: `img`,
          "aria-label": l,
          className: `text-token-text-primary flex h-full min-h-0 w-full flex-col gap-3`,
          "data-testid": `diffusion-visualization`,
          "data-diffusion-phase": c,
          "data-diffusion-run-seed": e.seed,
          "data-left-count": s.leftCount,
          "data-right-count": s.rightCount,
          children: [
            i
              ? null
              : (0, T.jsxs)(`div`, {
                  className: `flex shrink-0 items-center justify-between px-6 text-xs`,
                  children: [
                    (0, T.jsx)(`span`, {
                      children: (0, T.jsx)(t, {
                        id: `learningBlock.diffusion.label.leftCount`,
                        defaultMessage: `Left: {count} {oxygen}`,
                        values: { count: s.leftCount, oxygen: `O₂` },
                      }),
                    }),
                    (0, T.jsx)(`span`, {
                      children: (0, T.jsx)(t, {
                        id: `learningBlock.diffusion.label.rightCount`,
                        defaultMessage: `Right: {count} {oxygen}`,
                        values: { count: s.rightCount, oxygen: `O₂` },
                      }),
                    }),
                  ],
                }),
            (0, T.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 ${E} ${D}`,
              "aria-hidden": `true`,
              className: `min-h-0 w-full flex-1`,
              children: [
                (0, T.jsx)(`defs`, {
                  children: (0, T.jsx)(`clipPath`, {
                    id: `${o}-diffusion-chamber-clip`,
                    children: (0, T.jsx)(`rect`, {
                      x: C.left,
                      y: C.top,
                      width: C.right - C.left,
                      height: C.bottom - C.top,
                      rx: 12,
                    }),
                  }),
                }),
                (0, T.jsx)(`rect`, {
                  x: C.left,
                  y: C.top,
                  width: C.right - C.left,
                  height: C.bottom - C.top,
                  rx: 12,
                  fill: k,
                  stroke: A,
                  strokeWidth: 2,
                }),
                (0, T.jsx)(`g`, {
                  clipPath: `url(#${o}-diffusion-chamber-clip)`,
                  children: s.positions.map((e) =>
                    (0, T.jsx)(R, { x: e.x, y: e.y }, e.id),
                  ),
                }),
              ],
            }),
          ],
        });
      }),
      (B = ({
        run: e,
        time: t,
        previousTimeRef: n,
        phaseStore: r,
        onNewRun: i,
      }) => {
        let a = S(t);
        return (
          (0, w.useLayoutEffect)(() => {
            (t < n.current && i(), (n.current = t));
          }, [i, n, t]),
          (0, w.useEffect)(() => {
            r.publish(a);
          }, [a, r]),
          (0, T.jsx)(`div`, {
            className: `h-full w-full px-6 pb-12`,
            children: (0, T.jsx)(z, { run: e, time: t, thumbnail: !1 }),
          })
        );
      }),
      (V = ({ values: e, initialLeftCount: t, initialRun: n }) => {
        let i = r(),
          [a, o] = (0, w.useState)(n),
          c = (0, w.useRef)(0),
          { store: l } = N(e),
          u = (0, w.useCallback)(() => o(_(h(), t)), [t]),
          d = i.formatMessage({
            id: `learningBlock.diffusion.animationAriaLabel`,
            defaultMessage: `Oxygen molecules diffusing through a chamber`,
          });
        return (
          (0, w.useEffect)(u, [u]),
          (0, T.jsx)(s, {
            ariaLabel: d,
            durationSeconds: 16,
            timeStepSeconds: y,
            endPauseSeconds: 1.2,
            children: ({ time: e }) =>
              (0, T.jsx)(B, {
                run: a,
                time: e,
                previousTimeRef: c,
                phaseStore: l,
                onNewRun: u,
              }),
          })
        );
      }),
      (H = ({ values: e, presentationMode: t = `standard` }) => {
        let { initialLeftCount: n } = v(e),
          r = (0, w.useMemo)(() => _(x, n), [n]);
        return t === `thumbnail`
          ? (0, T.jsx)(`div`, {
              className: `h-full w-full px-3 py-2`,
              children: (0, T.jsx)(z, { run: r, time: 0, thumbnail: !0 }),
            })
          : (0, T.jsx)(`div`, {
              className: `h-full w-full px-3 py-2`,
              style: { minHeight: 270, maxHeight: 340 },
              children: (0, T.jsx)(
                V,
                { values: e, initialLeftCount: n, initialRun: r },
                n,
              ),
            });
      }));
  }))();
}
U();
export {
  I as DiffusionCaption,
  L as DiffusionControls,
  H as DiffusionVisualization,
};
//# sourceMappingURL=visualization-76f15f695225.js.map
