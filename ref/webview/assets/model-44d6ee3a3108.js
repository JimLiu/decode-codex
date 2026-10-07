import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  a as t,
  c as n,
  l as r,
  n as i,
  o as a,
  r as o,
  t as s,
} from "./multivariable-geometry-1d1450791b70.js";
import { n as c, r as l, t as u } from "./matrix-rank-examples-08226fdf405c.js";
var d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    ((d = `COLUMN_SPACE`),
      (f = `column-space-v1`),
      (p = `A\\mathbf{x}\\in\\operatorname{span}(A)`),
      (m = [
        `\\operatorname{Col}(A)=\\operatorname{span}\\{\\mathbf{a}_1,\\mathbf{a}_2,\\mathbf{a}_3\\}`,
      ]),
      (h = {
        rank: { kind: `integer`, defaultValue: 1, min: 1, max: 3 },
        inputX: { kind: `number`, defaultValue: 1, min: -1.5, max: 1.5 },
        inputY: { kind: `number`, defaultValue: 0, min: -1.5, max: 1.5 },
        inputZ: { kind: `number`, defaultValue: 0, min: -1.5, max: 1.5 },
      }),
      (g = {
        type: d,
        version: 1,
        thumbnailAssetKey: f,
        canonicalFormula: p,
        canonicalFormulaAliases: m,
        parameters: h,
      }));
  }))();
}
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (l(),
      o(),
      _(),
      (v = 3.2),
      (y = 2.85),
      (b = 2.05),
      (x = 1.2),
      (S = 0.1),
      (C = [-1.584, 3.245, 12.858]),
      (w = [11.382, 5.945, -3.671]),
      (T = [-4.462, 2.533, 12.33]),
      (E = {
        rank: g.parameters.rank.defaultValue,
        inputX: g.parameters.inputX.defaultValue,
        inputY: g.parameters.inputY.defaultValue,
        inputZ: g.parameters.inputZ.defaultValue,
      }),
      (D = (e, t, n) => Math.min(n, Math.max(t, e))),
      (O = (e, t) =>
        Number.isFinite(e) ? D(e, t.min, t.max) : t.defaultValue),
      (k = (e) => ({
        rank: Number.isFinite(e.rank)
          ? D(Math.round(e.rank), g.parameters.rank.min, g.parameters.rank.max)
          : g.parameters.rank.defaultValue,
        inputX: O(e.inputX, g.parameters.inputX),
        inputY: O(e.inputY, g.parameters.inputY),
        inputZ: O(e.inputZ, g.parameters.inputZ),
      })),
      (A = (e) => {
        let t = k(e),
          n = u[t.rank],
          r = a(t.inputX, t.inputY, t.inputZ);
        return {
          matrix: n.matrix,
          rank: t.rank,
          columnBasis: n.columnBasis,
          input: r,
          output: c(n.matrix, r),
          columnSpaceShape:
            t.rank === 1 ? `line` : t.rank === 2 ? `plane` : `space`,
        };
      }),
      (j = (e, t) => {
        let n = k(e),
          r = (e, t) => O(Math.round(e / S) * S, t);
        return {
          ...n,
          inputX: r(t.x, g.parameters.inputX),
          inputY: r(t.y, g.parameters.inputY),
          inputZ: r(t.z, g.parameters.inputZ),
        };
      }),
      (M = (e, a) => {
        let o = t(e),
          c = t(s(a, r(o, -i(a, o)))),
          l = n(-2.05, b, 5);
        return {
          grid: l.map((e) => l.map((t) => s(r(o, e), r(c, t)))),
          role: `primary`,
          opacity: 0.16,
          wireOpacity: 0.42,
        };
      }),
      (N = () => {
        let e = [];
        for (let t = 0; t < 3; t += 1)
          for (let n of [-1, 1])
            for (let r of [-1, 1]) {
              let i = [0, 1, 2].filter((e) => e !== t),
                o = [0, 0, 0],
                s = [0, 0, 0];
              ((o[t] = -1.2),
                (s[t] = x),
                (o[i[0]] = n * x),
                (s[i[0]] = n * x),
                (o[i[1]] = r * x),
                (s[i[1]] = r * x),
                e.push({
                  points: [a(o[0], o[1], o[2]), a(s[0], s[1], s[2])],
                  role: `primary`,
                  opacity: 0.74,
                  width: 1.5,
                }));
            }
        return e;
      }),
      (P = (e, n) => {
        let i = [],
          o = [],
          s = [];
        if (e.rank === 1) {
          let n = r(t(e.columnBasis[0]), y);
          i.push({
            points: [r(n, -1), n],
            role: `primary`,
            width: 3,
            opacity: 0.94,
          });
        } else if (e.rank === 2) o.push(M(e.columnBasis[0], e.columnBasis[1]));
        else {
          i.push(...N());
          for (let e of [-1.2, 0, x])
            for (let t of [-1.2, 0, x])
              for (let n of [-1.2, 0, x])
                s.push({ point: a(e, t, n), role: `primary`, radius: 0.038 });
        }
        return (
          s.push({
            point: e.input,
            role: `secondary`,
            radius: 0.14,
            hitRadius: e.rank === 3 ? 1.15 : 0.72,
            hitTolerancePixels: e.rank === 3 ? 24 : 13,
            dragOrigin: a(0, 0, 0),
            draggable: !0,
            ariaLabel: n,
            keyboardStep: S,
          }),
          {
            kind: `three`,
            extent: v,
            camera: e.rank === 1 ? C : e.rank === 2 ? w : T,
            cameraControls: `fixed`,
            axisLabels: [`x_1`, `x_2`, `x_3`],
            axisLabelScale: 0.76,
            upAxis: `z`,
            lines: i,
            surfaces: o,
            points: s,
            arrows: [
              {
                to: e.input,
                role: `secondary`,
                emphasis: !0,
                label: `\\mathbf{x}`,
              },
              {
                to: e.output,
                role: `primary`,
                emphasis: !0,
                label: `A\\mathbf{x}`,
              },
            ],
          }
        );
      }));
  }))();
}
export { j as a, g as c, F as i, A as n, k as o, P as r, _ as s, E as t };
//# sourceMappingURL=model-44d6ee3a3108.js.map
