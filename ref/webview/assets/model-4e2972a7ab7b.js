import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `IR_SPECTROSCOPY`),
      (n = `ir-spectroscopy-v1`),
      (r = {
        initial_molecular_class: {
          kind: `enum`,
          defaultValue: `alcohol`,
          allowedValues: [
            `alkane`,
            `alcohol`,
            `ketone`,
            `carboxylic acid`,
            `nitrile`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = 4e3),
      (s = 1500),
      (c = i.parameters.initial_molecular_class),
      (l = (e) =>
        e === `alkane` ||
        e === `alcohol` ||
        e === `ketone` ||
        e === `carboxylic acid` ||
        e === `nitrile`),
      (u = {
        defaultValue: l(c.defaultValue) ? c.defaultValue : `alcohol`,
        allowedValues: c.allowedValues.filter(l),
      }),
      (d = [
        { center: 2960, depth: 20, width: 20 },
        { center: 2925, depth: 28, width: 18 },
        { center: 2860, depth: 18, width: 21 },
      ]),
      (f = {
        alkane: [],
        alcohol: [{ center: 3370, depth: 70, width: 175 }],
        ketone: [{ center: 1715, depth: 88, width: 25 }],
        "carboxylic acid": [
          { center: 2970, depth: 46, width: 350 },
          { center: 1710, depth: 88, width: 27 },
        ],
        nitrile: [{ center: 2240, depth: 70, width: 19 }],
      }),
      (p = {
        alkane: [
          1460, 1375, 1280, 1180, 1120, 1050, 970, 905, 835, 760, 720, 650,
        ],
        alcohol: [
          1450, 1380, 1260, 1185, 1125, 1060, 1020, 945, 880, 810, 740, 670,
        ],
        ketone: [
          1465, 1410, 1360, 1285, 1215, 1160, 1090, 1035, 975, 890, 815, 735,
        ],
        "carboxylic acid": [
          1450, 1400, 1320, 1265, 1210, 1160, 1105, 1030, 960, 875, 795, 710,
        ],
        nitrile: [
          1470, 1415, 1365, 1295, 1220, 1160, 1095, 1025, 955, 880, 810, 735,
        ],
      }),
      (m = (e) =>
        p[e].map((e, t) => ({
          center: e,
          depth: 18 + ((t * 17 + e) % 55),
          width: 8 + ((t * 7 + e) % 17),
        }))),
      (h = (e, t) =>
        t.depth * Math.exp(-0.5 * ((e - t.center) / t.width) ** 2)),
      (g = (e) => {
        let t = l(e.initial_molecular_class)
            ? e.initial_molecular_class
            : u.defaultValue,
          n = [...d, ...f[t], ...m(t)];
        return {
          molecularClass: t,
          bands: n,
          diagnosticBands: f[t],
          transmittanceAt: (e) => {
            let t = 96 - 1.4 * Math.sin(e / 127) - 0.8 * Math.sin(e / 39),
              r = n.reduce((t, n) => t + h(e, n), 0);
            return Math.max(2, Math.min(100, t - r));
          },
        };
      }));
  }))();
}
export { _ as a, g as i, u as n, a as o, o as r, i as s, s as t };
//# sourceMappingURL=model-4e2972a7ab7b.js.map
