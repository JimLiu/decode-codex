import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  a as t,
  l as n,
  n as r,
  o as i,
  r as a,
} from "./multivariable-geometry-1d1450791b70.js";
import { n as o, r as s } from "./matrix-rank-examples-08226fdf405c.js";
var c, l, u, d, f, p, m, h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    (s(),
      a(),
      (c = { iteration: 0 }),
      (l = [
        [3, 1, 1],
        [1, 3, 1],
        [1, 1, 3],
      ]),
      (u = i(1, 1, 1)),
      (d = `\\mathbf{v}_{\\max\\lvert\\lambda\\rvert}`),
      (f = t(u)),
      (p = i(1, 0, -0.5)),
      (m = 2.7),
      (h = 1.2),
      (g = 1.72),
      (_ = [-3.3465, 1.89975, 9.2475]),
      (v = (e) => ({
        iteration: Number.isFinite(e.iteration)
          ? Math.min(8, Math.max(0, Math.round(e.iteration)))
          : c.iteration,
      })),
      (y = (e) => {
        let n = v(e),
          i = [p];
        for (let e = 0; e < n.iteration; e += 1) {
          let e = i[i.length - 1];
          i.push(t(o(l, e)));
        }
        let a = i[i.length - 1],
          s = Math.max(-1, Math.min(1, r(t(a), f)));
        return {
          values: n,
          matrix: l,
          dominantEigenvalue: 5,
          dominantEigenvector: f,
          initialVector: p,
          vector: a,
          history: i,
          angleDegrees: (Math.acos(s) * 180) / Math.PI,
          eigenvalueEstimate: r(a, o(l, a)) / r(a, a),
        };
      }),
      (b = () => {
        let e = [];
        for (let t = 0; t < 3; t += 1)
          for (let n of [-1, 1])
            for (let r of [-1, 1]) {
              let a = [0, 1, 2].filter((e) => e !== t),
                o = [0, 0, 0],
                s = [0, 0, 0];
              ((o[t] = -1.2),
                (s[t] = h),
                (o[a[0]] = n * h),
                (s[a[0]] = n * h),
                (o[a[1]] = r * h),
                (s[a[1]] = r * h),
                e.push({
                  points: [i(o[0], o[1], o[2]), i(s[0], s[1], s[2])],
                  role: `primary`,
                  opacity: 0.32,
                  width: 1.15,
                }));
            }
        return e;
      }),
      (x = (e) => {
        let t = n(e.vector, g),
          r = n(e.dominantEigenvector, g),
          a = [];
        for (let e of [-1.2, 0, h])
          for (let t of [-1.2, 0, h])
            for (let n of [-1.2, 0, h])
              a.push({ point: i(e, t, n), role: `primary`, radius: 0.032 });
        return (
          a.push(
            { point: r, role: `primary`, radius: 0.09 },
            { point: t, role: `secondary`, radius: 0.11 },
          ),
          {
            kind: `three`,
            extent: m,
            camera: _,
            cameraControls: `fixed`,
            axisLabels: [`x_1`, `x_2`, `x_3`],
            axisLabelScale: 0.98,
            axisExtents: [m, m, 2.15],
            upAxis: `z`,
            lines: [
              ...b(),
              {
                points: [n(r, -1), r],
                role: `primary`,
                opacity: 0.55,
                width: 1.7,
              },
            ],
            points: a,
            arrows: [
              { to: r, role: `primary`, emphasis: !0, label: d },
              {
                to: t,
                role: `secondary`,
                emphasis: !0,
                label: `\\mathbf{x}_{${e.values.iteration}}`,
              },
            ],
          }
        );
      }));
  }))();
}
export { x as a, y as i, u as n, S as o, d as r, v as s, c as t };
//# sourceMappingURL=model-586bdbb25400.js.map
