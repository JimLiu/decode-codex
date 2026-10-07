import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `VSEPR_GEOMETRY`),
      (n = `vsepr-geometry-v1`),
      (r = {
        configuration: {
          kind: `enum`,
          defaultValue: `AX4`,
          allowedValues: [
            `AX2`,
            `AX3`,
            `AX2E`,
            `AX4`,
            `AX3E`,
            `AX2E2`,
            `AX5`,
            `AX4E`,
            `AX3E2`,
            `AX2E3`,
            `AX6`,
            `AX5E`,
            `AX4E2`,
            `AX3E3`,
            `AX2E4`,
          ],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (a(),
      ({ configuration: o } = i.parameters),
      (s = { configuration: o.defaultValue }),
      (c = {
        AX2: { bonds: 2, lonePairs: 0 },
        AX3: { bonds: 3, lonePairs: 0 },
        AX2E: { bonds: 2, lonePairs: 1 },
        AX4: { bonds: 4, lonePairs: 0 },
        AX3E: { bonds: 3, lonePairs: 1 },
        AX2E2: { bonds: 2, lonePairs: 2 },
        AX5: { bonds: 5, lonePairs: 0 },
        AX4E: { bonds: 4, lonePairs: 1 },
        AX3E2: { bonds: 3, lonePairs: 2 },
        AX2E3: { bonds: 2, lonePairs: 3 },
        AX6: { bonds: 6, lonePairs: 0 },
        AX5E: { bonds: 5, lonePairs: 1 },
        AX4E2: { bonds: 4, lonePairs: 2 },
        AX3E3: { bonds: 3, lonePairs: 3 },
        AX2E4: { bonds: 2, lonePairs: 4 },
      }),
      (l = { left: [-1, 0, 0], right: [1, 0, 0] }),
      (u = {
        top: [0, 1, 0],
        lowerLeft: [-0.866, -0.5, 0],
        lowerRight: [0.866, -0.5, 0],
      }),
      (d = {
        frontTop: [0.577, 0.577, 0.577],
        backBottom: [-0.577, -0.577, 0.577],
        backTop: [-0.577, 0.577, -0.577],
        frontBottom: [0.577, -0.577, -0.577],
      }),
      (f = {
        axialTop: [0, 1, 0],
        axialBottom: [0, -1, 0],
        equatorialFront: [0, 0, 1],
        equatorialBackLeft: [-0.866, 0, -0.5],
        equatorialBackRight: [0.866, 0, -0.5],
      }),
      (p = {
        top: [0, 1, 0],
        bottom: [0, -1, 0],
        left: [-1, 0, 0],
        right: [1, 0, 0],
        front: [0, 0, 1],
        back: [0, 0, -1],
      }),
      (m = (e, t) => `${e}:${t}`),
      (h = {
        "2:0": {
          electronGeometry: `linear`,
          molecularGeometry: `linear`,
          bondDirections: [l.left, l.right],
          lonePairDirections: [],
        },
        "3:0": {
          electronGeometry: `trigonal-planar`,
          molecularGeometry: `trigonal-planar`,
          bondDirections: [u.top, u.lowerLeft, u.lowerRight],
          lonePairDirections: [],
        },
        "2:1": {
          electronGeometry: `trigonal-planar`,
          molecularGeometry: `bent`,
          bondDirections: [u.lowerLeft, u.lowerRight],
          lonePairDirections: [u.top],
        },
        "4:0": {
          electronGeometry: `tetrahedral`,
          molecularGeometry: `tetrahedral`,
          bondDirections: Object.values(d),
          lonePairDirections: [],
        },
        "3:1": {
          electronGeometry: `tetrahedral`,
          molecularGeometry: `trigonal-pyramidal`,
          bondDirections: [d.backBottom, d.backTop, d.frontBottom],
          lonePairDirections: [d.frontTop],
        },
        "2:2": {
          electronGeometry: `tetrahedral`,
          molecularGeometry: `bent`,
          bondDirections: [d.backBottom, d.frontBottom],
          lonePairDirections: [d.frontTop, d.backTop],
        },
        "5:0": {
          electronGeometry: `trigonal-bipyramidal`,
          molecularGeometry: `trigonal-bipyramidal`,
          bondDirections: Object.values(f),
          lonePairDirections: [],
        },
        "4:1": {
          electronGeometry: `trigonal-bipyramidal`,
          molecularGeometry: `seesaw`,
          bondDirections: [
            f.axialTop,
            f.axialBottom,
            f.equatorialBackLeft,
            f.equatorialBackRight,
          ],
          lonePairDirections: [f.equatorialFront],
        },
        "3:2": {
          electronGeometry: `trigonal-bipyramidal`,
          molecularGeometry: `t-shaped`,
          bondDirections: [f.axialTop, f.axialBottom, f.equatorialFront],
          lonePairDirections: [f.equatorialBackLeft, f.equatorialBackRight],
        },
        "2:3": {
          electronGeometry: `trigonal-bipyramidal`,
          molecularGeometry: `linear`,
          bondDirections: [f.axialTop, f.axialBottom],
          lonePairDirections: [
            f.equatorialFront,
            f.equatorialBackLeft,
            f.equatorialBackRight,
          ],
        },
        "6:0": {
          electronGeometry: `octahedral`,
          molecularGeometry: `octahedral`,
          bondDirections: Object.values(p),
          lonePairDirections: [],
        },
        "5:1": {
          electronGeometry: `octahedral`,
          molecularGeometry: `square-pyramidal`,
          bondDirections: [p.top, p.left, p.right, p.front, p.back],
          lonePairDirections: [p.bottom],
        },
        "4:2": {
          electronGeometry: `octahedral`,
          molecularGeometry: `square-planar`,
          bondDirections: [p.left, p.right, p.front, p.back],
          lonePairDirections: [p.top, p.bottom],
        },
        "3:3": {
          electronGeometry: `octahedral`,
          molecularGeometry: `t-shaped`,
          bondDirections: [p.left, p.right, p.front],
          lonePairDirections: [p.top, p.bottom, p.back],
        },
        "2:4": {
          electronGeometry: `octahedral`,
          molecularGeometry: `linear`,
          bondDirections: [p.left, p.right],
          lonePairDirections: [p.top, p.bottom, p.front, p.back],
        },
      }),
      (g = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e, t) =>
        typeof e == `number` && Number.isFinite(e) ? Math.round(e) : t),
      (v = (e) => g(6 - Math.round(e), 0, 4)),
      (y = (e) => ({
        configuration:
          typeof e.configuration == `string` && e.configuration in c
            ? e.configuration
            : s.configuration,
      })),
      (b = (e, t) => {
        let n = g(_(e, 2), 2, 6),
          r = g(_(t, 0), 0, v(n));
        return (
          Object.entries(c).find(
            ([, e]) => e.bonds === n && e.lonePairs === r,
          )?.[0] ?? `AX4`
        );
      }),
      (x = (e) => {
        let t = y(e);
        return { ...t, ...c[t.configuration] };
      }),
      (S = (e) => {
        let t = x(e);
        return h[m(t.bonds, t.lonePairs)] ?? h[`4:0`];
      }));
  }))();
}
export { C as a, i as c, S as i, v as n, x as o, b as r, a as s, s as t };
//# sourceMappingURL=model-cde8f9761457.js.map
