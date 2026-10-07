import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { Ha as o, Lr as s } from "./three.core-cb39b1271a0d.js";
import { r as c } from "./three.module-b65ff644899d.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { r as h, t as ee } from "./input-selector-group-55b516b8b3e2.js";
import {
  i as te,
  n as ne,
  r as re,
  t as ie,
} from "./OrbitControls-164a04c813c2.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
  r as ae,
} from "./model-cde8f9761457.js";
var b, x, S, C;
function oe() {
  return (oe = e(() => {
    (g(),
      (b = (e, t) => {
        switch (t) {
          case `linear`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.linear`,
              defaultMessage: `Linear`,
            });
          case `bent`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.bent`,
              defaultMessage: `Bent`,
            });
          case `trigonal-planar`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.trigonalPlanar`,
              defaultMessage: `Trigonal planar`,
            });
          case `trigonal-pyramidal`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.trigonalPyramidal`,
              defaultMessage: `Trigonal pyramidal`,
            });
          case `tetrahedral`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.tetrahedral`,
              defaultMessage: `Tetrahedral`,
            });
          case `seesaw`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.seesaw`,
              defaultMessage: `Seesaw`,
            });
          case `t-shaped`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.tShaped`,
              defaultMessage: `T-shaped`,
            });
          case `trigonal-bipyramidal`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.trigonalBipyramidal`,
              defaultMessage: `Trigonal bipyramidal`,
            });
          case `square-pyramidal`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.squarePyramidal`,
              defaultMessage: `Square pyramidal`,
            });
          case `square-planar`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.squarePlanar`,
              defaultMessage: `Square planar`,
            });
          case `octahedral`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.molecularGeometry.octahedral`,
              defaultMessage: `Octahedral`,
            });
        }
      }),
      (x = (e, t) => {
        switch (t) {
          case `linear`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.electronGeometry.linear`,
              defaultMessage: `Linear`,
            });
          case `trigonal-planar`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.electronGeometry.trigonalPlanar`,
              defaultMessage: `Trigonal planar`,
            });
          case `tetrahedral`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.electronGeometry.tetrahedral`,
              defaultMessage: `Tetrahedral`,
            });
          case `trigonal-bipyramidal`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.electronGeometry.trigonalBipyramidal`,
              defaultMessage: `Trigonal bipyramidal`,
            });
          case `octahedral`:
            return e.formatMessage({
              id: `learningBlock.vseprGeometry.electronGeometry.octahedral`,
              defaultMessage: `Octahedral`,
            });
        }
      }),
      (S = (e, t) => {
        let n = y(t),
          r = _(n),
          i = b(e, r.molecularGeometry);
        return e.formatMessage(
          {
            id: `learningBlock.vseprGeometry.caption`,
            defaultMessage: `{molecularGeometry}: {bondedAtomCount, plural, one {# bonded atom} other {# bonded atoms}} and {lonePairCount, plural, =0 {no lone pairs} one {# lone pair} other {# lone pairs}}.`,
          },
          {
            molecularGeometry: i,
            bondedAtomCount: n.bonds,
            lonePairCount: n.lonePairs,
          },
        );
      }),
      (C = (e, t) => {
        let n = y(t),
          r = _(n);
        return e.formatMessage(
          {
            id: `learningBlock.vseprGeometry.visualizationDescription`,
            defaultMessage: `{molecularGeometry} molecular geometry with {bondedAtomCount, plural, one {# bonded atom} other {# bonded atoms}} and {lonePairCount, plural, =0 {no lone pairs} one {# lone pair} other {# lone pairs}} around the central atom. The electron-pair arrangement is {electronGeometry}; drag to rotate the model.`,
          },
          {
            molecularGeometry: b(e, r.molecularGeometry),
            bondedAtomCount: n.bonds,
            lonePairCount: n.lonePairs,
            electronGeometry: x(e, r.electronGeometry),
          },
        );
      }));
  }))();
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = `_scene_rbtoz_1`),
      (T = `_standardScene_rbtoz_5`),
      (E = { scene: w, standardScene: T }));
  }))();
}
var O,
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
  se,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  ce,
  le,
  ue,
  $,
  de,
  fe,
  pe;
function me() {
  return (me = e(() => {
    (ne(),
      te(),
      u(),
      (O = i()),
      n(),
      c(),
      d(),
      h(),
      oe(),
      g(),
      D(),
      (k = a()),
      (A = re),
      (j = ie),
      (M = `ambientLight`),
      (N = `directionalLight`),
      (P = `group`),
      (F = `mesh`),
      (I = `meshPhysicalMaterial`),
      (L = `meshStandardMaterial`),
      (R = `sphereGeometry`),
      (z = `cylinderGeometry`),
      (se = 1.42),
      (B = 0.37),
      (V = 0.27),
      (H = 0.075),
      (U = 1.2),
      (W = 0.15),
      (G = 0.15),
      (K = `#9b72e8`),
      (q = `#40c977`),
      (J = `#8a96a3`),
      (Y = `#0285ff`),
      (X = (e) => new o(e[0], e[1], e[2]).normalize()),
      (Z = (e) => {
        let t = X(e),
          n = t.clone().multiplyScalar(1.52 / 2),
          r = new s().setFromUnitVectors(new o(0, 1, 0), t);
        return {
          atomPosition: t.clone().multiplyScalar(se),
          length: 1.06,
          midpoint: n,
          quaternion: r,
        };
      }),
      (Q = (e) => {
        let t = X(e),
          n = Math.abs(t.y) > 0.82 ? new o(1, 0, 0) : new o(0, 1, 0),
          r = new o().crossVectors(t, n).normalize(),
          i = t.clone().multiplyScalar(U);
        return [
          i.clone().add(r.clone().multiplyScalar(W)),
          i.clone().add(r.clone().multiplyScalar(-0.15)),
        ];
      }),
      (ce = ({ direction: e }) => {
        let t = (0, O.useMemo)(() => Z(e), [e]);
        return (0, k.jsxs)(P, {
          children: [
            (0, k.jsxs)(F, {
              position: t.midpoint.toArray(),
              quaternion: t.quaternion.toArray(),
              children: [
                (0, k.jsx)(z, { args: [H, H, t.length, 24] }),
                (0, k.jsx)(L, { color: J, roughness: 0.34, metalness: 0.08 }),
              ],
            }),
            (0, k.jsxs)(F, {
              position: t.atomPosition.toArray(),
              children: [
                (0, k.jsx)(R, { args: [V, 36, 24] }),
                (0, k.jsx)(I, {
                  color: q,
                  roughness: 0.3,
                  metalness: 0.03,
                  clearcoat: 0.45,
                  clearcoatRoughness: 0.28,
                }),
              ],
            }),
          ],
        });
      }),
      (le = ({ direction: e }) => {
        let t = (0, O.useMemo)(() => Q(e), [e]);
        return (0, k.jsx)(P, {
          children: t.map((e, t) =>
            (0, k.jsxs)(
              F,
              {
                position: e.toArray(),
                children: [
                  (0, k.jsx)(R, { args: [G, 28, 20] }),
                  (0, k.jsx)(I, {
                    color: Y,
                    transparent: !0,
                    opacity: 0.86,
                    roughness: 0.24,
                    clearcoat: 0.55,
                    clearcoatRoughness: 0.2,
                  }),
                ],
              },
              t,
            ),
          ),
        });
      }),
      (ue = ({ values: e, rotation: t, position: n }) => {
        let r = _(e);
        return (0, k.jsxs)(P, {
          rotation: t,
          position: n,
          children: [
            (0, k.jsxs)(F, {
              children: [
                (0, k.jsx)(R, { args: [B, 42, 28] }),
                (0, k.jsx)(I, {
                  color: K,
                  roughness: 0.28,
                  metalness: 0.02,
                  clearcoat: 0.55,
                  clearcoatRoughness: 0.24,
                }),
              ],
            }),
            r.bondDirections.map((e, t) =>
              (0, k.jsx)(ce, { direction: e }, `bond-${t}`),
            ),
            r.lonePairDirections.map((e, t) =>
              (0, k.jsx)(le, { direction: e }, `lone-pair-${t}`),
            ),
          ],
        });
      }),
      ($ = (e, t, n) =>
        Array.from({ length: t - e + 1 }, (t, r) => {
          let i = e + r;
          return { value: i, label: n(i) };
        })),
      (de = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, k.jsx)(m, { children: (0, k.jsx)(f, { content: S(t, e) }) });
      }),
      (fe = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = y(e),
          o = v(a.bonds),
          s = i.formatMessage({
            id: `learningBlock.vseprGeometry.controls.bonds`,
            defaultMessage: `Bonded atoms`,
          }),
          c = i.formatMessage({
            id: `learningBlock.vseprGeometry.controls.lonePairs`,
            defaultMessage: `Lone pairs`,
          }),
          u = (e, t) => {
            (0, O.startTransition)(() => {
              n(
                { configuration: ae(e, t) },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, k.jsx)(p, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.vseprGeometry.controlsDescription`,
            defaultMessage: `Choose how many atoms bond to the central atom and how many lone electron pairs it has. Together, the two counts can total no more than six.`,
          }),
          children: (0, k.jsx)(ee, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                min: 2,
                max: 6,
                step: 1,
                value: a.bonds,
                ariaLabel: s,
                options: $(2, 6, (e) => i.formatNumber(e)),
                onChange: (e) => u(e, Math.min(a.lonePairs, v(e))),
              },
              {
                variable: c,
                variableFormat: `text`,
                min: 0,
                max: o,
                step: 1,
                value: a.lonePairs,
                ariaLabel: c,
                options: $(0, o, (e) => i.formatNumber(e)),
                onChange: (e) => u(a.bonds, e),
              },
            ],
          }),
        });
      }),
      (pe = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, O.useRef)(null),
          o = y(e),
          s = _(o),
          c = n === `thumbnail`,
          [l, u] = (0, O.useState)([-0.42, 0.58, 0.05]),
          d = C(i, o),
          f = x(i, s.electronGeometry),
          p = s.molecularGeometry !== s.electronGeometry,
          m = i.formatMessage({
            id: `learningBlock.vseprGeometry.resetView`,
            defaultMessage: `Reset 3D view`,
          }),
          h = () => {
            (u([-0.42, 0.58, 0.05]), a.current?.reset?.());
          };
        return (0, k.jsxs)(`div`, {
          className: `text-token-text-secondary ${E.scene} ${c ? `relative h-full w-full` : `learning-block-wide-safe-bottom ${E.standardScene} grid aspect-[4/3] h-full min-h-60 w-full overflow-hidden sm:aspect-[16/10]`}`,
          role: `group`,
          "aria-label": d,
          tabIndex: c ? -1 : 0,
          onKeyDown: (e) => {
            let t = Math.PI / 12;
            if (e.key.toLowerCase() === `r`) {
              (e.preventDefault(), h());
              return;
            }
            [`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`].includes(
              e.key,
            ) &&
              (e.preventDefault(),
              u(([n, r, i]) =>
                e.key === `ArrowLeft`
                  ? [n, r - t, i]
                  : e.key === `ArrowRight`
                    ? [n, r + t, i]
                    : e.key === `ArrowUp`
                      ? [n - t, r, i]
                      : [n + t, r, i],
              ));
          },
          children: [
            (0, k.jsx)(`div`, {
              className: `sr-only`,
              "aria-live": `polite`,
              children: d,
            }),
            c
              ? null
              : (0, k.jsx)(`div`, {
                  className: `pointer-events-none flex items-center justify-center px-12 py-2 text-center text-xs [overflow-wrap:anywhere]`,
                  children: p
                    ? (0, k.jsx)(t, {
                        id: `learningBlock.vseprGeometry.electronGeometryLabel`,
                        defaultMessage: `Electron-pair arrangement: {geometry}`,
                        values: { geometry: f },
                      })
                    : null,
                }),
            (0, k.jsx)(`div`, {
              className: c
                ? `h-full w-full`
                : `relative min-h-0 cursor-grab active:cursor-grabbing`,
              children: (0, k.jsxs)(A, {
                className: `h-full w-full`,
                style: { width: `100%`, height: `100%`, touchAction: `none` },
                camera: { position: [0, 0.15, 5.2], fov: 42 },
                dpr: [1, 1.5],
                children: [
                  (0, k.jsx)(M, { intensity: 1.35 }),
                  (0, k.jsx)(N, { position: [3, 4, 5], intensity: 2.2 }),
                  (0, k.jsx)(N, { position: [-4, -2, 3], intensity: 0.8 }),
                  (0, k.jsx)(ue, {
                    values: o,
                    rotation: l,
                    position: [0, 0, 0],
                  }),
                  c
                    ? null
                    : (0, k.jsx)(j, {
                        ref: a,
                        enableDamping: !0,
                        dampingFactor: 0.08,
                        enablePan: !1,
                        enableZoom: !1,
                        minPolarAngle: 0.18,
                        maxPolarAngle: Math.PI - 0.18,
                      }),
                ],
              }),
            }),
            c
              ? null
              : (0, k.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-6 py-2 text-xs`,
                  children: [
                    (0, k.jsxs)(`span`, {
                      className: `pointer-events-none flex max-w-full min-w-0 items-start gap-1.5`,
                      children: [
                        (0, k.jsx)(`span`, {
                          className: `mt-1 inline-block size-2 shrink-0 rounded-full`,
                          style: { backgroundColor: q },
                        }),
                        (0, k.jsx)(`span`, {
                          className: `[overflow-wrap:anywhere]`,
                          children: (0, k.jsx)(t, {
                            id: `learningBlock.vseprGeometry.legend.bondedAtom`,
                            defaultMessage: `Bonded atom`,
                          }),
                        }),
                      ],
                    }),
                    (0, k.jsxs)(`span`, {
                      className: `pointer-events-none flex max-w-full min-w-0 items-start gap-1.5`,
                      children: [
                        (0, k.jsxs)(`span`, {
                          className: `mt-1 flex shrink-0 gap-0.5`,
                          children: [
                            (0, k.jsx)(`span`, {
                              className: `inline-block size-1.5 rounded-full`,
                              style: { backgroundColor: Y },
                            }),
                            (0, k.jsx)(`span`, {
                              className: `inline-block size-1.5 rounded-full`,
                              style: { backgroundColor: Y },
                            }),
                          ],
                        }),
                        (0, k.jsx)(`span`, {
                          className: `[overflow-wrap:anywhere]`,
                          children: (0, k.jsx)(t, {
                            id: `learningBlock.vseprGeometry.legend.lonePair`,
                            defaultMessage: `Lone pair`,
                          }),
                        }),
                      ],
                    }),
                    (0, k.jsxs)(`div`, {
                      className: `flex max-w-full min-w-0 items-start gap-2`,
                      children: [
                        (0, k.jsxs)(`span`, {
                          className: `pointer-events-none flex min-w-0 items-start gap-1`,
                          children: [
                            (0, k.jsxs)(`svg`, {
                              "aria-hidden": `true`,
                              viewBox: `0 0 16 16`,
                              className: `mt-px size-3.5 shrink-0`,
                              fill: `none`,
                              stroke: `currentColor`,
                              strokeWidth: `1.25`,
                              strokeLinecap: `round`,
                              strokeLinejoin: `round`,
                              children: [
                                (0, k.jsx)(`path`, { d: `M2.5 8h11` }),
                                (0, k.jsx)(`path`, {
                                  d: `m5 5.5-2.5 2.5L5 10.5`,
                                }),
                                (0, k.jsx)(`path`, {
                                  d: `m11 5.5 2.5 2.5-2.5 2.5`,
                                }),
                              ],
                            }),
                            (0, k.jsx)(`span`, {
                              className: `[overflow-wrap:anywhere]`,
                              children: (0, k.jsx)(t, {
                                id: `learningBlock.vseprGeometry.rotateHint`,
                                defaultMessage: `Drag to rotate`,
                              }),
                            }),
                          ],
                        }),
                        (0, k.jsx)(`button`, {
                          type: `button`,
                          className: `hover:text-token-text-primary focus-visible:outline-token-border-heavy -mt-1 grid size-6 shrink-0 place-items-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`,
                          "aria-label": m,
                          title: m,
                          onClick: h,
                          children: (0, k.jsxs)(`svg`, {
                            "aria-hidden": `true`,
                            viewBox: `0 0 24 24`,
                            className: `size-3.5`,
                            fill: `none`,
                            stroke: `currentColor`,
                            strokeWidth: `1.8`,
                            strokeLinecap: `round`,
                            strokeLinejoin: `round`,
                            children: [
                              (0, k.jsx)(`path`, { d: `M4 9V4h5` }),
                              (0, k.jsx)(`path`, {
                                d: `M5.4 5.4A8 8 0 1 1 4 14`,
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
me();
export {
  de as VseprGeometryCaption,
  fe as VseprGeometryControls,
  pe as VseprGeometryVisualization,
};
//# sourceMappingURL=visualization-93b649d14a51.js.map
