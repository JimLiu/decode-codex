import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, n as m, t as h } from "./math-block-plane-d8cc6fa3a926.js";
import { n as g, t as _ } from "./math-block-drag-point-7840c60eb654.js";
import {
  a as v,
  c as y,
  i as b,
  n as x,
  o as S,
  r as C,
  s as w,
  t as T,
} from "./model-a5eccdbf7b42.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (s(),
      (E = i()),
      n(),
      c(),
      d(),
      g(),
      p(),
      b(),
      (D = a()),
      (O = {
        mode: `bounds`,
        bounds: { xMin: -3.55, xMax: 3.55, yMin: -2.55, yMax: 2.55 },
        equalScale: !0,
        equalScaleMode: `preserve-bounds`,
        paddingUnits: 0.08,
      }),
      (k = 3.25),
      (A = 2 / 3),
      (j = 1.9),
      (M = 1.75),
      (N = 0.8466666666666667),
      (P = 2.05),
      (F = 0.65),
      (I = (e) => (e * Math.PI) / 180),
      (L = (e) => (e * 180) / Math.PI),
      (R = (e, t, n) => Math.min(n, Math.max(t, e))),
      (z = (e) => `${e}°`),
      (B = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.transversalAngleRelationships.alternateInterior`,
              defaultMessage: `Alternate interior`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.transversalAngleRelationships.alternateExterior`,
              defaultMessage: `Alternate exterior`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.transversalAngleRelationships.sameSideInterior`,
              defaultMessage: `Same-side interior`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.transversalAngleRelationships.corresponding`,
              defaultMessage: `Corresponding`,
            });
        }
      }),
      (V = (e, t, n) => ({ x: e.x + t.x * n, y: e.y + t.y * n })),
      (H = (e, t, n) => ({ id: e, from: t, to: n, stroke: `transparent` })),
      (U = (e, t) => ({ x: t / Math.tan(I(e)), y: t })),
      (W = (e) => {
        let t = I(e),
          n = U(e, M),
          r = O.bounds.xMin + F,
          i = O.bounds.xMax - F;
        return n.x < r
          ? { x: r, y: r * Math.tan(t) }
          : n.x > i
            ? { x: i, y: i * Math.tan(t) }
            : n;
      }),
      (G = (e) => {
        let t = 1e-6;
        return (
          e.x >= O.bounds.xMin - t &&
          e.x <= O.bounds.xMax + t &&
          e.y >= O.bounds.yMin - t &&
          e.y <= O.bounds.yMax + t
        );
      }),
      (K = (e, t) => {
        let n = I(e),
          r = Math.tan(n),
          i = Math.cos(n),
          a = Math.sin(n);
        if (t.kind === `x`) {
          let e = t.value;
          return { point: { x: e, y: e * r }, distance: e / i };
        }
        let o = t.value;
        return { point: { x: o / r, y: o }, distance: o / a };
      }),
      (q = (e) => {
        let t = [
            K(e, { kind: `x`, value: O.bounds.xMax }),
            K(e, { kind: `x`, value: O.bounds.xMin }),
            K(e, { kind: `y`, value: O.bounds.yMax }),
            K(e, { kind: `y`, value: O.bounds.yMin }),
          ].filter(({ point: e }) => G(e)),
          n = t
            .filter(({ distance: e }) => e > 0)
            .sort((e, t) => e.distance - t.distance)[0]?.point;
        return {
          start: t
            .filter(({ distance: e }) => e < 0)
            .sort((e, t) => t.distance - e.distance)[0]?.point ?? {
            x: 0,
            y: 0,
          },
          end: n ?? { x: 0, y: 0 },
        };
      }),
      (J = (e, t, n, r) => {
        let i = I(e),
          a = { x: Math.cos(i), y: Math.sin(i) },
          o = { x: -a.x, y: -a.y },
          s = U(e, A),
          c = U(e, -0.6666666666666666),
          { start: l, end: u } = q(e),
          d = t,
          f = [
            {
              from: { x: -3.25, y: A },
              to: { x: k, y: A },
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 2.2,
            },
            {
              from: { x: -3.25, y: -0.6666666666666666 },
              to: { x: k, y: -0.6666666666666666 },
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 2.2,
            },
            {
              from: l,
              to: u,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 2.8,
            },
            H(`upper-right`, s, { x: k, y: A }),
            H(`upper-left`, s, { x: -3.25, y: A }),
            H(`lower-right`, c, { x: k, y: -0.6666666666666666 }),
            H(`lower-left`, c, { x: -3.25, y: -0.6666666666666666 }),
            H(`upper-forward`, s, V(s, a, j)),
            H(`upper-backward`, s, V(s, o, j)),
            H(`lower-forward`, c, V(c, a, j)),
            H(`lower-backward`, c, V(c, o, j)),
          ],
          p = {
            0: [
              [`upper-right`, `upper-forward`],
              [`lower-right`, `lower-forward`],
            ],
            1: [
              [`upper-right`, `upper-backward`],
              [`lower-left`, `lower-forward`],
            ],
            2: [
              [`upper-left`, `upper-forward`],
              [`lower-right`, `lower-backward`],
            ],
            3: [
              [`upper-right`, `upper-backward`],
              [`lower-right`, `lower-forward`],
            ],
          },
          m = n === 3 ? 30 : 46;
        return {
          angles: p[n].map((e, t) => ({
            segmentIds: e,
            label: z(r[t]),
            labelStyle: `derived_pill`,
            labelRadiusPx: m,
          })),
          handle: d,
          points: [
            {
              ...s,
              appearance: {
                fill: `var(--text-primary)`,
                stroke: `var(--text-primary)`,
                radius: 3.2,
              },
            },
            {
              ...c,
              appearance: {
                fill: `var(--text-primary)`,
                stroke: `var(--text-primary)`,
                radius: 3.2,
              },
            },
            { ...d, draggable: !0, style: `handle` },
          ],
          segments: f,
        };
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = w(e),
          s = C.map((e) => ({ value: e.index, label: B(i, e.index) })),
          c = S(a.relationshipIndex),
          d = u(`angleDeg`, T, a, n, {
            variable: i.formatMessage({
              id: `learningBlock.transversalAngleRelationships.tilt`,
              defaultMessage: `Tilt`,
            }),
            variableFormat: `text`,
            unit: `°`,
            value: a.angleDeg,
          });
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.transversalAngleRelationships.dragTheTransversal`,
            defaultMessage: `Choose an angle-pair relationship, then change the transversal angle. The highlighted pair stays equal or supplementary according to its position.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              u(`relationshipIndex`, x, a, n, {
                variable: i.formatMessage({
                  id: `learningBlock.transversalAngleRelationships.pair`,
                  defaultMessage: `Pair`,
                }),
                variableFormat: `text`,
                value: c,
                options: s,
                optionLabelFormat: `text`,
              }),
              {
                ...d,
                onChange: (e) => {
                  n(
                    { ...a, angleDeg: v(e), handleX: void 0, handleY: void 0 },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (X = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = w(e),
          o = y(a),
          s = W(a.angleDeg),
          c = {
            x: R(a.handleX ?? s.x, O.bounds.xMin + F, O.bounds.xMax - F),
            y: R(a.handleY ?? s.y, N, P),
          },
          l =
            a.handleX == null || a.handleY == null
              ? a.angleDeg
              : L(Math.atan2(c.y, c.x)),
          u = (0, E.useMemo)(
            () => J(l, c, a.relationshipIndex, o.pair),
            [c, l, a.angleDeg, a.relationshipIndex, o.pair],
          ),
          d = _(t, (e, t, n) => {
            let r = {
                x: R(n.x, O.bounds.xMin + F, O.bounds.xMax - F),
                y: R(n.y, N, P),
              },
              i = L(Math.atan2(r.y, r.x)),
              o = v(i);
            return o === a.angleDeg && r.x === a.handleX && r.y === a.handleY
              ? null
              : { ...a, angleDeg: o, handleX: r.x, handleY: r.y };
          }),
          f = i.formatMessage(
            {
              id: `learningBlock.transversalAngleRelationships.diagramSummary`,
              defaultMessage: `Parallel lines cut by a transversal. {relationship} angles show {equation}.`,
            },
            { relationship: B(i, a.relationshipIndex), equation: o.equation },
          );
        return (0, D.jsx)(`div`, {
          className: `grid h-full w-full place-items-center ${n === `thumbnail` ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, D.jsx)(m, {
            presentationMode: n,
            className: n === `thumbnail` ? void 0 : `max-w-[280px]`,
            viewport: O,
            grid: h,
            segments: u.segments,
            angles: u.angles,
            points: u.points,
            onDragPoint: n === `thumbnail` ? void 0 : d,
            ariaLabel: f,
          }),
        });
      }));
  }))();
}
Z();
export {
  Y as TransversalAngleRelationshipsControls,
  X as TransversalAngleRelationshipsVisualization,
};
//# sourceMappingURL=visualization-8ba3a0ba8f06.js.map
