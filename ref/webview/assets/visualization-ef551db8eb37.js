import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { n as h, r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { i as v, r as y } from "./learning-block-stroke-9948196f3e51.js";
import { n as b, t as x } from "./use-learning-block-drag-fe2770a378b9.js";
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = `_scene_xp92c_1`),
      (C = `_focusRing_xp92c_5`),
      (w = { scene: S, focusRing: C }));
  }))();
}
var E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      (E = r()),
      t(),
      s(),
      p(),
      g(),
      d(),
      x(),
      v(),
      T(),
      (D = i()),
      (O = { min: 0, max: 1, step: 1 }),
      (k = { min: 0, max: 1, step: 1 }),
      (A = (e) => ({
        view: e.view === 0 ? 0 : 1,
        center: +(e.center === 1),
        yaw: Number.isFinite(e.yaw) ? e.yaw % 360 : 38,
        pitch: Number.isFinite(e.pitch)
          ? Math.max(-38, Math.min(38, e.pitch))
          : 24,
      })),
      (j = (e, t, n, r, i, a) => {
        let o = (r * Math.PI) / 180,
          s = (i * Math.PI) / 180,
          c = e * Math.cos(o) + n * Math.sin(o),
          l = -e * Math.sin(o) + n * Math.cos(o),
          u = t * Math.cos(s) - l * Math.sin(s),
          d = t * Math.sin(s) + l * Math.cos(s);
        return {
          left: 50 + c * (a ? 27 : 13.2),
          top: 49 - u * (a ? 26 : 14),
          depth: d,
        };
      }),
      (M = (e, t) => {
        let n = e.center === 0 ? { x: 1, y: 1, z: 2 } : { x: 2, y: 1, z: 2 },
          r = t ? [1, 2] : [0, 1, 2, 3],
          i = e.view === 0 ? [2] : r,
          a = [];
        for (let o of i)
          for (let i of r)
            for (let s of r) {
              let r = j(s - 1.5, i - 1.5, o - 1.5, e.yaw, e.pitch, t),
                c = Math.abs(s - n.x) + Math.abs(i - n.y) + Math.abs(o - n.z);
              a.push({
                key: `${s}-${i}-${o}`,
                x: s,
                y: i,
                z: o,
                sodium: (s + i + o) % 2 == 0,
                left: r.left,
                top: r.top,
                depth: r.depth,
                selected: c === 0,
                neighbor: c === 1,
                inSelectedLayer: o === n.z,
              });
            }
        return a.sort((e, t) => e.depth - t.depth);
      }),
      (N = (e) => ({ x: e.left, y: e.top })),
      (P = ({ values: e, setValues: t, presentationMode: r = `standard` }) => {
        let i = n(),
          o = A(e),
          s = r === `thumbnail`,
          c = (0, E.useRef)(null),
          l = M(o, s),
          u = l.find((e) => e.selected),
          d = l.filter((e) => e.neighbor),
          p = l.filter((e) => !e.selected && !e.neighbor),
          m = l.filter((e) => e.selected || e.neighbor),
          h = new Map(l.map((e) => [e.key, e])),
          g = l.flatMap((e) =>
            [
              `${e.x + 1}-${e.y}-${e.z}`,
              `${e.x}-${e.y + 1}-${e.z}`,
              `${e.x}-${e.y}-${e.z + 1}`,
            ]
              .map((e) => h.get(e))
              .filter((e) => !!e)
              .map((t) => ({ key: `${e.key}-${t.key}`, from: e, to: t })),
          ),
          _ = s
            ? []
            : (o.view === 0 ? [2] : [0, 1, 2, 3]).map((e) => ({
                z: e,
                corners: [
                  j(-1.5, -1.5, e - 1.5, o.yaw, o.pitch, !1),
                  j(1.5, -1.5, e - 1.5, o.yaw, o.pitch, !1),
                  j(1.5, 1.5, e - 1.5, o.yaw, o.pitch, !1),
                  j(-1.5, 1.5, e - 1.5, o.yaw, o.pitch, !1),
                ],
              })),
          {
            startDrag: v,
            handlePointerMove: x,
            handlePointerEnd: S,
            activeTarget: C,
          } = b({
            elementRef: c,
            disabled: s,
            onDrag: ({ clientX: e, clientY: n, bounds: r }) => {
              let i = (e - r.left) / r.width,
                s = (n - r.top) / r.height;
              t(
                {
                  ...o,
                  yaw: (i - 0.5) * 150,
                  pitch: Math.max(-38, Math.min(38, (0.5 - s) * 95)),
                },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          }),
          T = (e) => {
            let n = e.shiftKey ? 12 : 6,
              r = o.yaw,
              i = o.pitch;
            if (e.key === `ArrowLeft`) r -= n;
            else if (e.key === `ArrowRight`) r += n;
            else if (e.key === `ArrowUp`) i = Math.min(38, i + n);
            else if (e.key === `ArrowDown`) i = Math.max(-38, i - n);
            else return;
            (e.preventDefault(),
              t(
                { ...o, yaw: r, pitch: i },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              ));
          },
          O = i.formatMessage(
            {
              id: `learningBlock.ionicLattice.sceneAria`,
              defaultMessage: `{view}. {center} is selected with {count} visible oppositely charged nearest neighbors. Highlighted guides show electrostatic attraction. Use arrow keys or drag to rotate the lattice.`,
            },
            {
              view:
                o.view === 0
                  ? i.formatMessage({
                      id: `learningBlock.ionicLattice.singleLayerAria`,
                      defaultMessage: `Single repeating sodium chloride layer`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.ionicLattice.fullLatticeAria`,
                      defaultMessage: `Three-dimensional sodium chloride lattice`,
                    }),
              center: o.center === 0 ? `Na+` : `Cl-`,
              count: d.length,
            },
          ),
          k =
            o.view === 0
              ? i.formatMessage({
                  id: `learningBlock.ionicLattice.singleLayerThumbnailAria`,
                  defaultMessage: `Alternating sodium and chloride ions in a single repeating ionic layer`,
                })
              : i.formatMessage({
                  id: `learningBlock.ionicLattice.fullLatticeThumbnailAria`,
                  defaultMessage: `Alternating sodium and chloride ions in a three-dimensional ionic lattice fragment`,
                }),
          P = (e, t) => {
            let n = s
              ? e.sodium
                ? 8
                : 11
              : t
                ? e.sodium
                  ? 26
                  : 32
                : e.sodium
                  ? 16
                  : 22;
            return (0, D.jsx)(
              `span`,
              {
                "aria-hidden": `true`,
                className: `absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-xs font-semibold`,
                style: {
                  left: `${e.left}%`,
                  top: `${e.top}%`,
                  width: n,
                  height: n,
                  zIndex: t ? 40 : 10 + Math.round((e.depth + 5) * 2),
                  borderColor: e.selected
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  borderWidth: e.selected ? 2 : 1,
                  boxShadow: e.selected
                    ? `0 0 0 3px var(--learning-block-accent-surface)`
                    : t
                      ? `0 0 0 1px var(--learning-block-accent)`
                      : `none`,
                  backgroundColor: e.sodium
                    ? `var(--learning-block-color-secondary)`
                    : `var(--learning-block-color-primary)`,
                  color: `var(--text-primary)`,
                  opacity: t || s ? 1 : e.inSelectedLayer ? 0.76 : 0.42,
                },
                children:
                  !s && t
                    ? (0, D.jsx)(f, {
                        latex: e.sodium
                          ? `\\mathrm{Na}^{+}`
                          : `\\mathrm{Cl}^{-}`,
                      })
                    : null,
              },
              e.key,
            );
          };
        return (0, D.jsxs)(`div`, {
          className: `text-token-text-primary relative w-full`,
          children: [
            s
              ? null
              : (0, D.jsx)(`div`, {
                  className: `text-token-text-tertiary pointer-events-none absolute start-6 top-6 z-50 text-xs`,
                  children: i.formatMessage({
                    id: `learningBlock.ionicLattice.dragHint`,
                    defaultMessage: `Drag lattice to rotate`,
                  }),
                }),
            (0, D.jsxs)(`button`, {
              ref: c,
              type: `button`,
              "aria-label": s ? k : O,
              "aria-keyshortcuts": s
                ? void 0
                : `ArrowLeft ArrowRight ArrowUp ArrowDown`,
              disabled: s,
              className: `${w.scene} relative block w-full touch-none appearance-none overflow-hidden border-0 bg-transparent p-0 text-start`,
              style: {
                cursor: s ? `default` : C ? `grabbing` : `grab`,
                height: s ? 76 : `min(306px, 84vw)`,
              },
              onPointerDown: (e) => v(`lattice`, e),
              onPointerMove: x,
              onPointerUp: S,
              onPointerCancel: S,
              onKeyDown: s ? void 0 : T,
              children: [
                (0, D.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `${w.focusRing} pointer-events-none absolute inset-1 z-50 rounded-sm`,
                  style: { border: `2px solid var(--learning-block-accent)` },
                }),
                (0, D.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `pointer-events-none absolute inset-0 z-0 h-full w-full`,
                  viewBox: `0 0 100 100`,
                  preserveAspectRatio: `none`,
                  children: [
                    _.map(({ z: e, corners: t }) =>
                      (0, D.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, D.jsx)(`polygon`, {
                              points: t
                                .map(({ left: e, top: t }) => `${e},${t}`)
                                .join(` `),
                              fill: `var(--learning-block-accent-surface)`,
                              opacity: e === 2 ? 0.96 : 0.18,
                            }),
                            t.map((n, r) => {
                              let i = t[(r + 1) % t.length];
                              return (0, D.jsx)(
                                y,
                                {
                                  from: { x: n.left, y: n.top },
                                  to: { x: i.left, y: i.top },
                                  variant: `guideDashed`,
                                  color:
                                    e === 2
                                      ? `var(--learning-block-accent)`
                                      : `var(--text-tertiary)`,
                                  opacity: e === 2 ? 0.58 : 0.16,
                                  strokeWidth: e === 2 ? 0.42 : 0.28,
                                  dashArray: e === 2 ? `1.8 1.3` : `1.25 1.15`,
                                },
                                `plane-${e}-${r}`,
                              );
                            }),
                          ],
                        },
                        `plane-${e}`,
                      ),
                    ),
                    g.map(({ key: e, from: t, to: n }) =>
                      (0, D.jsx)(
                        y,
                        {
                          from: N(t),
                          to: N(n),
                          variant: `guideDashed`,
                          color: `var(--text-tertiary)`,
                          opacity: s ? 0.48 : 0.22,
                          strokeWidth: s ? 0.5 : 0.3,
                          dashArray: s ? `1.6 1.4` : `1.25 1.15`,
                        },
                        `lattice-${e}`,
                      ),
                    ),
                  ],
                }),
                p.map((e) => P(e, !1)),
                u
                  ? (0, D.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      className: `pointer-events-none absolute inset-0 z-30 h-full w-full`,
                      viewBox: `0 0 100 100`,
                      preserveAspectRatio: `none`,
                      children: d.map((e) =>
                        (0, D.jsx)(
                          y,
                          {
                            from: N(u),
                            to: N(e),
                            variant: e.inSelectedLayer
                              ? `guideDashed`
                              : `solidAccent`,
                            color: `var(--learning-block-accent)`,
                            opacity: e.inSelectedLayer ? 0.9 : 1,
                            strokeWidth: s ? 0.8 : 0.72,
                            dashArray: e.inSelectedLayer ? `1.8 1.25` : void 0,
                          },
                          `attraction-${e.key}`,
                        ),
                      ),
                    })
                  : null,
                m.map((e) => P(e, !0)),
                s
                  ? null
                  : (0, D.jsxs)(`span`, {
                      className: `text-token-text-secondary pointer-events-none absolute inset-x-6 bottom-6 z-50 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs`,
                      children: [
                        (0, D.jsxs)(`span`, {
                          className: `flex items-center gap-1.5`,
                          children: [
                            (0, D.jsx)(`span`, {
                              className: `inline-block size-3 rounded-full`,
                              style: {
                                backgroundColor: `var(--learning-block-color-secondary)`,
                              },
                            }),
                            (0, D.jsx)(f, { latex: `\\mathrm{Na}^{+}` }),
                          ],
                        }),
                        (0, D.jsxs)(`span`, {
                          className: `flex items-center gap-1.5`,
                          children: [
                            (0, D.jsx)(`span`, {
                              className: `inline-block size-4 rounded-full`,
                              style: {
                                backgroundColor: `var(--learning-block-color-primary)`,
                              },
                            }),
                            (0, D.jsx)(f, { latex: `\\mathrm{Cl}^{-}` }),
                          ],
                        }),
                        (0, D.jsxs)(`span`, {
                          className: `text-token-text-tertiary flex items-center gap-1.5`,
                          children: [
                            (0, D.jsx)(`svg`, {
                              "aria-hidden": `true`,
                              width: `22`,
                              height: `8`,
                              viewBox: `0 0 22 8`,
                              children: (0, D.jsx)(y, {
                                from: { x: 1, y: 4 },
                                to: { x: 21, y: 4 },
                                variant: `guideDashed`,
                                color: `var(--learning-block-accent)`,
                                opacity: 0.9,
                              }),
                            }),
                            i.formatMessage({
                              id: `learningBlock.ionicLattice.attractionContinues`,
                              defaultMessage: `attraction continues…`,
                            }),
                          ],
                        }),
                      ],
                    }),
              ],
            }),
          ],
        });
      }),
      (F = ({ values: e, setValues: t }) => {
        let r = n(),
          i = A(e),
          a = m([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.ionicLattice.singleLayer`,
                defaultMessage: `Single layer`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.ionicLattice.threeD`,
                defaultMessage: `3D lattice`,
              }),
            },
          ]),
          o = m([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.ionicLattice.sodiumCenter`,
                defaultMessage: `Na+ center`,
              }),
              ariaLabel: r.formatMessage({
                id: `learningBlock.ionicLattice.sodiumCenterAria`,
                defaultMessage: `Sodium ion center`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.ionicLattice.chlorideCenter`,
                defaultMessage: `Cl- center`,
              }),
              ariaLabel: r.formatMessage({
                id: `learningBlock.ionicLattice.chlorideCenterAria`,
                defaultMessage: `Chloride ion center`,
              }),
            },
          ]);
        return (0, D.jsx)(l, {
          children: (0, D.jsx)(_, {
            inputs: [
              h(`view`, O, i, t, {
                options: a,
                variable: ``,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.ionicLattice.viewControl`,
                  defaultMessage: `Choose lattice view`,
                }),
              }),
              h(`center`, k, i, t, {
                options: o,
                variable: ``,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.ionicLattice.centerControl`,
                  defaultMessage: `Choose the interior ion to inspect`,
                }),
              }),
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        let t = n(),
          r = A(e),
          i = r.center === 0 ? `Na+` : `Cl-`,
          a = r.center === 0 ? `Cl-` : `Na+`,
          o =
            r.view === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.ionicLattice.layerCaption`,
                    defaultMessage: `{selected} attracts four {opposite} ions in this layer; two more lie above and below`,
                  },
                  { selected: i, opposite: a },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.ionicLattice.latticeCaption`,
                    defaultMessage: `{selected} attracts six {opposite} ions—four in the highlighted layer and two across layers`,
                  },
                  { selected: i, opposite: a },
                );
        return (0, D.jsx)(u, { children: (0, D.jsx)(c, { children: o }) });
      }));
  }))();
}
L();
export { I as Caption, F as Controls, P as Visualization };
//# sourceMappingURL=visualization-ef551db8eb37.js.map
