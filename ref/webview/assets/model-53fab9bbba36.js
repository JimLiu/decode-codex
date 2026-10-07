import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = [`ethane`, `ethene`, `ethyne`, `butane`, `2-methylpropane`]),
      (n = (e) => ({
        carbons: [
          { x: 205, y: 108 },
          { x: 315, y: 108 },
        ],
        carbonBonds: [{ from: 0, to: 1, order: e }],
        hydrogenEnds:
          e === 1
            ? [
                [
                  { x: 154, y: 108 },
                  { x: 177, y: 61 },
                  { x: 177, y: 155 },
                ],
                [
                  { x: 366, y: 108 },
                  { x: 343, y: 61 },
                  { x: 343, y: 155 },
                ],
              ]
            : e === 2
              ? [
                  [
                    { x: 174, y: 62 },
                    { x: 174, y: 154 },
                  ],
                  [
                    { x: 346, y: 62 },
                    { x: 346, y: 154 },
                  ],
                ]
              : [[{ x: 147, y: 108 }], [{ x: 373, y: 108 }]],
      })),
      (r = {
        ethane: {
          id: `ethane`,
          ...n(1),
          molecularLatex: `\\mathrm{C_2H_6}`,
          condensedLatex: `\\mathrm{CH_3{-}CH_3}`,
          family: `alkane`,
          saturated: !0,
          hydrogenCount: 6,
          topology: `unbranched`,
        },
        ethene: {
          id: `ethene`,
          ...n(2),
          molecularLatex: `\\mathrm{C_2H_4}`,
          condensedLatex: `\\mathrm{CH_2{=}CH_2}`,
          family: `alkene`,
          saturated: !1,
          hydrogenCount: 4,
          topology: `unbranched`,
        },
        ethyne: {
          id: `ethyne`,
          ...n(3),
          molecularLatex: `\\mathrm{C_2H_2}`,
          condensedLatex: `\\mathrm{HC{\\equiv}CH}`,
          family: `alkyne`,
          saturated: !1,
          hydrogenCount: 2,
          topology: `unbranched`,
        },
        butane: {
          id: `butane`,
          carbons: [
            { x: 116, y: 108 },
            { x: 212, y: 108 },
            { x: 308, y: 108 },
            { x: 404, y: 108 },
          ],
          carbonBonds: [
            { from: 0, to: 1, order: 1 },
            { from: 1, to: 2, order: 1 },
            { from: 2, to: 3, order: 1 },
          ],
          hydrogenEnds: [
            [
              { x: 66, y: 108 },
              { x: 116, y: 60 },
              { x: 116, y: 156 },
            ],
            [
              { x: 212, y: 60 },
              { x: 212, y: 156 },
            ],
            [
              { x: 308, y: 60 },
              { x: 308, y: 156 },
            ],
            [
              { x: 454, y: 108 },
              { x: 404, y: 60 },
              { x: 404, y: 156 },
            ],
          ],
          molecularLatex: `\\mathrm{C_4H_{10}}`,
          condensedLatex: `\\mathrm{CH_3{-}CH_2{-}CH_2{-}CH_3}`,
          family: `alkane`,
          saturated: !0,
          hydrogenCount: 10,
          topology: `unbranched`,
        },
        "2-methylpropane": {
          id: `2-methylpropane`,
          carbons: [
            { x: 260, y: 102 },
            { x: 154, y: 102 },
            { x: 366, y: 102 },
            { x: 260, y: 168 },
          ],
          carbonBonds: [
            { from: 0, to: 1, order: 1 },
            { from: 0, to: 2, order: 1 },
            { from: 0, to: 3, order: 1 },
          ],
          hydrogenEnds: [
            [{ x: 260, y: 52 }],
            [
              { x: 104, y: 102 },
              { x: 154, y: 56 },
              { x: 128, y: 146 },
            ],
            [
              { x: 416, y: 102 },
              { x: 366, y: 56 },
              { x: 392, y: 146 },
            ],
            [
              { x: 260, y: 210 },
              { x: 224, y: 196 },
              { x: 296, y: 196 },
            ],
          ],
          molecularLatex: `\\mathrm{C_4H_{10}}`,
          condensedLatex: `\\mathrm{CH_3{-}CH(CH_3){-}CH_3}`,
          family: `alkane`,
          saturated: !0,
          hydrogenCount: 10,
          topology: `branched`,
        },
      }),
      (i = (e) =>
        typeof e == `string` && t.some((t) => t === e) ? e : `ethane`),
      (a = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.min(2, Math.max(0, Math.round(e)))
          : 0),
      (o = (e) => r[i(e)]));
  }))();
}
export { a, i, o as n, s as r, t };
//# sourceMappingURL=model-53fab9bbba36.js.map
