import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
var p,
  m,
  h,
  g,
  _,
  v,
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
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    ((p = i()),
      n(),
      d(),
      o(),
      (m = a()),
      (h = ({ values: e }) => {
        let n = H(R(e));
        return (0, m.jsx)(l, {
          children: n.useful
            ? (0, m.jsx)(s, { content: q(n.kind), format: `katex` })
            : (0, m.jsx)(s, {
                children: (0, m.jsx)(t, {
                  id: `learningBlock.gaussianSurfaceSymmetry.fieldSizeOrAngleChangesAcrossThisSurface`,
                  defaultMessage: `Field size or angle changes across this surface`,
                }),
              }),
        });
      }),
      (g = { min: 0, max: 2, step: 1 }),
      (_ = { min: 0, max: 1, step: 1 }),
      (v = [
        { value: 0, sourceGeometry: `point` },
        { value: 1, sourceGeometry: `line` },
        { value: 2, sourceGeometry: `plane` },
      ]),
      (y = [
        { value: 0, surfaceFit: `shared` },
        { value: 1, surfaceFit: `broken` },
      ]),
      (b = { width: 320, height: 220 }),
      (x = { x: 160, y: 110 }),
      (S = 68),
      (C = 56),
      (w = {
        point: { x: 194, y: 110 },
        line: { x: 184, y: 110 },
        plane: { x: 160, y: 92 },
      }),
      (T = { x: 108, y: 44, width: 104, height: 132, radius: 18 }),
      (E = { x: 84, y: 78, width: 152, height: 64, radius: 12 }),
      (D = 8),
      (O = 13),
      (k = 18),
      (A = {
        source: `var(--icon-accent)`,
        field: `var(--icon-accent)`,
        surface: `var(--border-heavy)`,
        mutedPatch: `var(--text-secondary)`,
        label: `var(--text-secondary)`,
      }),
      (j = (e, t, n) => Math.min(Math.max(e, t), n)),
      (M = (e) => Math.hypot(e.x, e.y)),
      (N = (e) => {
        let t = M(e);
        return t <= 2 ** -52 ? { x: 0, y: 0 } : { x: e.x / t, y: e.y / t };
      }),
      (P = (e, t) => e.x * t.x + e.y * t.y),
      (F = (e, t) => ({ x: e.x * t, y: e.y * t })),
      (I = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (L = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
      (R = (e) => ({
        sourceGeometry:
          e.sourceGeometry === `line` || e.sourceGeometry === `plane`
            ? e.sourceGeometry
            : `point`,
        surfaceFit: e.surfaceFit === `broken` ? `broken` : `shared`,
      })),
      (z = (e) => v.find((t) => t.sourceGeometry === e)?.value ?? v[0].value),
      (B = (e) => y.find((t) => t.surfaceFit === e)?.value ?? y[0].value),
      (V = (e) => {
        switch (e) {
          case `point`:
            return `sphere`;
          case `line`:
            return `cylinder`;
          case `plane`:
            return `pillbox`;
        }
      }),
      (H = ({ sourceGeometry: e, surfaceFit: t }) =>
        t === `shared`
          ? { center: x, kind: V(e), radius: S, useful: !0 }
          : { center: w[e], kind: `sphere`, radius: C, useful: !1 }),
      (U = (e) => {
        switch (e.kind) {
          case `sphere`:
            return [0, 45, 90, 135, 180, 225, 270, 315].map((t) => {
              let n = (t * Math.PI) / 180,
                r = { x: Math.cos(n), y: Math.sin(n) };
              return {
                id: `sphere-${t}`,
                point: I(e.center, F(r, e.radius)),
                tangent: { x: -r.y, y: r.x },
                normal: r,
              };
            });
          case `cylinder`:
            return [
              {
                id: `cylinder-left-upper`,
                point: { x: T.x, y: 72 },
                tangent: { x: 0, y: 1 },
                normal: { x: -1, y: 0 },
              },
              {
                id: `cylinder-left-center`,
                point: { x: T.x, y: x.y },
                tangent: { x: 0, y: 1 },
                normal: { x: -1, y: 0 },
              },
              {
                id: `cylinder-left-lower`,
                point: { x: T.x, y: 148 },
                tangent: { x: 0, y: 1 },
                normal: { x: -1, y: 0 },
              },
              {
                id: `cylinder-right-upper`,
                point: { x: T.x + T.width, y: 72 },
                tangent: { x: 0, y: 1 },
                normal: { x: 1, y: 0 },
              },
              {
                id: `cylinder-right-center`,
                point: { x: T.x + T.width, y: x.y },
                tangent: { x: 0, y: 1 },
                normal: { x: 1, y: 0 },
              },
              {
                id: `cylinder-right-lower`,
                point: { x: T.x + T.width, y: 148 },
                tangent: { x: 0, y: 1 },
                normal: { x: 1, y: 0 },
              },
              {
                id: `cylinder-top-left`,
                point: { x: 138, y: T.y },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: -1 },
              },
              {
                id: `cylinder-top-right`,
                point: { x: 182, y: T.y },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: -1 },
              },
              {
                id: `cylinder-bottom-left`,
                point: { x: 138, y: T.y + T.height },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: 1 },
              },
              {
                id: `cylinder-bottom-right`,
                point: { x: 182, y: T.y + T.height },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: 1 },
              },
            ];
          case `pillbox`:
            return [
              {
                id: `pillbox-top-left`,
                point: { x: 112, y: E.y },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: -1 },
              },
              {
                id: `pillbox-top-center`,
                point: { x: x.x, y: E.y },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: -1 },
              },
              {
                id: `pillbox-top-right`,
                point: { x: 208, y: E.y },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: -1 },
              },
              {
                id: `pillbox-bottom-left`,
                point: { x: 112, y: E.y + E.height },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: 1 },
              },
              {
                id: `pillbox-bottom-center`,
                point: { x: x.x, y: E.y + E.height },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: 1 },
              },
              {
                id: `pillbox-bottom-right`,
                point: { x: 208, y: E.y + E.height },
                tangent: { x: 1, y: 0 },
                normal: { x: 0, y: 1 },
              },
              {
                id: `pillbox-left-upper`,
                point: { x: E.x, y: 94 },
                tangent: { x: 0, y: 1 },
                normal: { x: -1, y: 0 },
              },
              {
                id: `pillbox-left-lower`,
                point: { x: E.x, y: 126 },
                tangent: { x: 0, y: 1 },
                normal: { x: -1, y: 0 },
              },
              {
                id: `pillbox-right-upper`,
                point: { x: E.x + E.width, y: 94 },
                tangent: { x: 0, y: 1 },
                normal: { x: 1, y: 0 },
              },
              {
                id: `pillbox-right-lower`,
                point: { x: E.x + E.width, y: 126 },
                tangent: { x: 0, y: 1 },
                normal: { x: 1, y: 0 },
              },
            ];
        }
      }),
      (W = (e, t) => {
        let n = e.x - x.x,
          r = e.y - x.y;
        switch (t) {
          case `point`: {
            let e = Math.max(Math.hypot(n, r), k);
            return { x: n / e ** 3, y: r / e ** 3 };
          }
          case `line`:
            return { x: Math.sign(n || 1) / Math.max(Math.abs(n), k), y: 0 };
          case `plane`:
            return { x: 0, y: Math.sign(r || 1) };
        }
      }),
      (G = (e, t, n, r) => {
        let i = { x: -t.y, y: t.x },
          a = L(e, F(t, n)),
          o = I(a, F(i, r)),
          s = L(a, F(i, r));
        return `${e.x},${e.y} ${o.x},${o.y} ${s.x},${s.y}`;
      }),
      (K = (e, t) => {
        let n = e.map((e) => ({ sample: e, field: W(e.point, t) })),
          r = Math.max(...n.map(({ field: e }) => M(e)), 2 ** -52);
        return n.map(({ sample: e, field: t }) => {
          let n = N(t),
            i = M(t) / r,
            a = O + j(i, 0, 1) * 15,
            o = e.point,
            s = I(o, F(n, a));
          return { id: e.id, start: o, end: s, headPoints: G(s, n, 6, 3.8) };
        });
      }),
      (q = (e) => {
        switch (e) {
          case `sphere`:
            return `\\oint \\vec E\\cdot d\\vec A = E(4\\pi r^2)`;
          case `cylinder`:
            return `\\oint \\vec E\\cdot d\\vec A = E(2\\pi rL)`;
          case `pillbox`:
            return `\\oint \\vec E\\cdot d\\vec A = 2EA`;
        }
      }),
      (J = (e) => {
        switch (e.kind) {
          case `sphere`:
            return (0, m.jsx)(`circle`, {
              cx: e.center.x,
              cy: e.center.y,
              r: e.radius,
              fill: `none`,
              stroke: A.surface,
              strokeWidth: 1.6,
            });
          case `cylinder`:
            return (0, m.jsx)(`rect`, {
              x: T.x,
              y: T.y,
              width: T.width,
              height: T.height,
              rx: T.radius,
              fill: `none`,
              stroke: A.surface,
              strokeWidth: 1.6,
            });
          case `pillbox`:
            return (0, m.jsx)(`rect`, {
              x: E.x,
              y: E.y,
              width: E.width,
              height: E.height,
              rx: E.radius,
              fill: `none`,
              stroke: A.surface,
              strokeWidth: 1.6,
            });
        }
      }),
      (Y = (e) => {
        switch (e) {
          case `point`:
            return (0, m.jsxs)(`g`, {
              children: [
                (0, m.jsx)(`circle`, {
                  cx: x.x,
                  cy: x.y,
                  r: 10,
                  fill: A.source,
                  fillOpacity: 0.16,
                  stroke: A.source,
                  strokeWidth: 1.2,
                }),
                (0, m.jsx)(`text`, {
                  x: x.x,
                  y: x.y + 0.5,
                  textAnchor: `middle`,
                  dominantBaseline: `middle`,
                  fill: `var(--text-primary)`,
                  className: `text-xs font-semibold`,
                  children: `+`,
                }),
              ],
            });
          case `line`:
            return (0, m.jsxs)(`g`, {
              children: [
                (0, m.jsx)(`line`, {
                  x1: x.x,
                  y1: 18,
                  x2: x.x,
                  y2: 202,
                  stroke: A.source,
                  strokeWidth: 1.6,
                }),
                [56, 110, 164].map((e) =>
                  (0, m.jsx)(
                    `text`,
                    {
                      x: x.x,
                      y: e,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: `+`,
                    },
                    e,
                  ),
                ),
              ],
            });
          case `plane`:
            return (0, m.jsxs)(`g`, {
              children: [
                (0, m.jsx)(`line`, {
                  x1: 28,
                  y1: x.y,
                  x2: 292,
                  y2: x.y,
                  stroke: A.source,
                  strokeWidth: 1.6,
                }),
                [96, 160, 224].map((e) =>
                  (0, m.jsx)(
                    `text`,
                    {
                      x: e,
                      y: x.y,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-xs font-semibold`,
                      children: `+`,
                    },
                    e,
                  ),
                ),
              ],
            });
        }
      }),
      (X = (e, t, n, r) =>
        n || !e.useful
          ? null
          : t === `line` && e.kind === `cylinder`
            ? (0, m.jsxs)(m.Fragment, {
                children: [
                  (0, m.jsx)(`text`, {
                    x: x.x,
                    y: T.y - 10,
                    textAnchor: `middle`,
                    fill: A.label,
                    className: `text-xs`,
                    children: r,
                  }),
                  (0, m.jsx)(`text`, {
                    x: x.x,
                    y: T.y + T.height + 14,
                    textAnchor: `middle`,
                    fill: A.label,
                    className: `text-xs`,
                    children: r,
                  }),
                ],
              })
            : null),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = R(e),
          o = i.formatMessage({
            id: `learningBlock.gaussianSurfaceSymmetry.sourceLabel`,
            defaultMessage: `source`,
          }),
          s = i.formatMessage({
            id: `learningBlock.gaussianSurfaceSymmetry.surfaceLabel`,
            defaultMessage: `surface`,
          }),
          l = [
            {
              ...v[0],
              label: i.formatMessage({
                id: `learningBlock.gaussianSurfaceSymmetry.pointSourceOption`,
                defaultMessage: `point`,
              }),
            },
            {
              ...v[1],
              label: i.formatMessage({
                id: `learningBlock.gaussianSurfaceSymmetry.lineSourceOption`,
                defaultMessage: `infinite line`,
              }),
            },
            {
              ...v[2],
              label: i.formatMessage({
                id: `learningBlock.gaussianSurfaceSymmetry.sheetSourceOption`,
                defaultMessage: `infinite sheet`,
              }),
            },
          ],
          d =
            a.sourceGeometry === `point`
              ? [
                  {
                    ...y[0],
                    label: i.formatMessage({
                      id: `learningBlock.gaussianSurfaceSymmetry.centeredSphereSurfaceOption`,
                      defaultMessage: `centered sphere`,
                    }),
                  },
                  {
                    ...y[1],
                    label: i.formatMessage({
                      id: `learningBlock.gaussianSurfaceSymmetry.offCenterSphereSurfaceOption`,
                      defaultMessage: `off-center sphere`,
                    }),
                  },
                ]
              : a.sourceGeometry === `line`
                ? [
                    {
                      ...y[0],
                      label: i.formatMessage({
                        id: `learningBlock.gaussianSurfaceSymmetry.coaxialCylinderSurfaceOption`,
                        defaultMessage: `coaxial cylinder`,
                      }),
                    },
                    {
                      ...y[1],
                      label: i.formatMessage({
                        id: `learningBlock.gaussianSurfaceSymmetry.lineSphereSurfaceOption`,
                        defaultMessage: `sphere`,
                      }),
                    },
                  ]
                : [
                    {
                      ...y[0],
                      label: i.formatMessage({
                        id: `learningBlock.gaussianSurfaceSymmetry.pillboxSurfaceOption`,
                        defaultMessage: `pillbox`,
                      }),
                    },
                    {
                      ...y[1],
                      label: i.formatMessage({
                        id: `learningBlock.gaussianSurfaceSymmetry.sheetSphereSurfaceOption`,
                        defaultMessage: `sphere`,
                      }),
                    },
                  ],
          p = (e, t) => {
            if (typeof e == `function`) {
              n((t) => R(e(t)), t);
              return;
            }
            n(R(e), t);
          };
        return (0, m.jsxs)(c, {
          children: [
            (0, m.jsx)(f, {
              inputs: [
                u(`sourceGeometry`, { ...g, variable: o }, a, p, {
                  value: z(a.sourceGeometry),
                  mapValue: (e) => v[e]?.sourceGeometry ?? `point`,
                  options: l,
                  variableFormat: `text`,
                }),
                u(`surfaceFit`, { ..._, variable: s }, a, p, {
                  value: B(a.surfaceFit),
                  mapValue: (e) => y[e]?.surfaceFit ?? `shared`,
                  options: d,
                  variableFormat: `text`,
                }),
              ],
            }),
            (0, m.jsx)(`div`, {
              className: `sr-only`,
              children: (0, m.jsx)(t, {
                id: `learningBlock.gaussianSurfaceSymmetry.sourceAndSurfaceControlsCompareUsefulGaussian`,
                defaultMessage: `Source and surface controls compare whether a Gaussian surface shares the field symmetry closely enough to simplify electric flux.`,
              }),
            }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = R(e),
          a = t === `thumbnail`,
          o = (0, p.useMemo)(() => H(i), [i.sourceGeometry, i.surfaceFit]),
          s = (0, p.useMemo)(() => U(o), [o]),
          c = (0, p.useMemo)(
            () => K(s, i.sourceGeometry),
            [s, i.sourceGeometry],
          ),
          l = o.useful,
          u = n.formatMessage(
            {
              id: `learningBlock.gaussianSurfaceSymmetry.sourceName`,
              defaultMessage: `{source}`,
            },
            {
              source:
                i.sourceGeometry === `point`
                  ? n.formatMessage({
                      id: `learningBlock.gaussianSurfaceSymmetry.pointSourceName`,
                      defaultMessage: `point charge`,
                    })
                  : i.sourceGeometry === `line`
                    ? n.formatMessage({
                        id: `learningBlock.gaussianSurfaceSymmetry.lineSourceName`,
                        defaultMessage: `infinite line charge`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.gaussianSurfaceSymmetry.sheetSourceName`,
                        defaultMessage: `infinite sheet charge`,
                      }),
            },
          ),
          d =
            o.kind === `sphere`
              ? n.formatMessage({
                  id: `learningBlock.gaussianSurfaceSymmetry.sphereSurfaceName`,
                  defaultMessage: `sphere`,
                })
              : o.kind === `cylinder`
                ? n.formatMessage({
                    id: `learningBlock.gaussianSurfaceSymmetry.cylinderSurfaceName`,
                    defaultMessage: `cylinder`,
                  })
                : n.formatMessage({
                    id: `learningBlock.gaussianSurfaceSymmetry.pillboxSurfaceName`,
                    defaultMessage: `pillbox`,
                  }),
          f = n.formatMessage({
            id: `learningBlock.gaussianSurfaceSymmetry.zeroFluxLabel`,
            defaultMessage: `0 flux`,
          }),
          h = n.formatMessage(
            {
              id: `learningBlock.gaussianSurfaceSymmetry.gaussianSurfaceVisualizationWithSourceAndSurface`,
              defaultMessage: `Gaussian surface visualization with {source} and {surface}; {status}.`,
            },
            {
              source: u,
              surface: d,
              status: l
                ? n.formatMessage({
                    id: `learningBlock.gaussianSurfaceSymmetry.usefulSurfaceStatus`,
                    defaultMessage: `field magnitude is uniform on the contributing patches`,
                  })
                : n.formatMessage({
                    id: `learningBlock.gaussianSurfaceSymmetry.notUsefulSurfaceStatus`,
                    defaultMessage: `field size or angle varies across the surface`,
                  }),
            },
          );
        return (0, m.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${a ? `p-1` : `p-4`}`,
          children: (0, m.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${b.width} ${b.height}`,
            role: `img`,
            "aria-label": h,
            className: a
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[320px]`,
            children: [
              J(o),
              s.map((e) => {
                let t = N(W(e.point, i.sourceGeometry)),
                  n = Math.abs(P(t, e.normal)),
                  r = L(e.point, F(e.tangent, D)),
                  a = I(e.point, F(e.tangent, D)),
                  o = n < 0.08;
                return (0, m.jsx)(
                  `line`,
                  {
                    x1: r.x,
                    y1: r.y,
                    x2: a.x,
                    y2: a.y,
                    stroke: o ? A.mutedPatch : A.field,
                    strokeOpacity: o ? 0.42 : 0.28 + n * 0.72,
                    strokeWidth: o ? 1.4 : 2.2,
                    strokeDasharray: o ? `3 3` : void 0,
                    strokeLinecap: `round`,
                  },
                  `patch-${e.id}`,
                );
              }),
              c.map((e) =>
                (0, m.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, m.jsx)(`line`, {
                        x1: e.start.x,
                        y1: e.start.y,
                        x2: e.end.x,
                        y2: e.end.y,
                        stroke: A.field,
                        strokeWidth: 1.3,
                        strokeOpacity: 0.56,
                        strokeLinecap: `round`,
                      }),
                      (0, m.jsx)(`polygon`, {
                        points: e.headPoints,
                        fill: A.field,
                        fillOpacity: 0.56,
                      }),
                    ],
                  },
                  `arrow-${e.id}`,
                ),
              ),
              Y(i.sourceGeometry),
              X(o, i.sourceGeometry, a, f),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  h as GaussianSurfaceSymmetryCaption,
  Z as GaussianSurfaceSymmetryControls,
  Q as GaussianSurfaceSymmetryVisualization,
};
//# sourceMappingURL=visualization-17bb1fa3e594.js.map
