import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
var r, i;
function a() {
  return (a = e(() => {
    (t(),
      (r = n()),
      (i = (e) =>
        (0, r.jsxs)(`svg`, {
          width: 80,
          height: 80,
          viewBox: `0 0 80 80`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, r.jsx)(`rect`, {
              x: 4,
              y: 8,
              width: 72,
              height: 64,
              rx: 9.11392,
              fill: `url(#paint0_linear_298_22511)`,
            }),
            (0, r.jsx)(`mask`, {
              id: `mask0_298_22511`,
              style: { maskType: `alpha` },
              maskUnits: `userSpaceOnUse`,
              x: 4,
              y: 8,
              width: 72,
              height: 64,
              children: (0, r.jsx)(`rect`, {
                x: 76,
                y: 72,
                width: 72,
                height: 64,
                rx: 8,
                transform: `rotate(-180 76 72)`,
                fill: `#B4B4B4`,
              }),
            }),
            (0, r.jsx)(`g`, {
              mask: `url(#mask0_298_22511)`,
              children: (0, r.jsx)(`path`, {
                d: `M12 8L40 8L68 8.00001C72.4183 8.00001 76 11.5817 76 16L76 22.6334C76 25.494 74.4726 28.1369 71.994 29.5651L43.994 45.6987C41.5218 47.1231 38.4781 47.1231 36.006 45.6986L8.00599 29.5651C5.52741 28.1369 4 25.494 4 22.6334L4 16C4 11.5817 7.58173 8 12 8Z`,
                fill: `url(#paint1_linear_298_22511)`,
              }),
            }),
            (0, r.jsx)(`g`, {
              filter: `url(#filter0_ii_298_22511)`,
              children: (0, r.jsx)(`path`, {
                d: `M27.3462 24.9517C33.4178 22.2316 38.501 25.9785 39.992 28.2453C45.1785 22.1424 51.5091 24.1072 53.8167 25.4174C55.777 26.5305 62.0965 31.3729 59.3467 41.0612C57.4827 47.6287 49.5279 54.1057 43.7278 57.8384C41.4912 59.2777 38.6451 59.2697 36.407 57.8222C30.8838 54.2501 22.9611 47.8936 20.6993 40.6253C19.1915 35.7799 19.7567 28.3519 27.3462 24.9517Z`,
                fill: `url(#paint2_linear_298_22511)`,
              }),
            }),
            (0, r.jsxs)(`defs`, {
              children: [
                (0, r.jsxs)(`filter`, {
                  id: `filter0_ii_298_22511`,
                  x: 18.0288,
                  y: 22,
                  width: 44.0005,
                  height: 38.9128,
                  filterUnits: `userSpaceOnUse`,
                  colorInterpolationFilters: `sRGB`,
                  children: [
                    (0, r.jsx)(`feFlood`, {
                      floodOpacity: 0,
                      result: `BackgroundImageFix`,
                    }),
                    (0, r.jsx)(`feBlend`, {
                      mode: `normal`,
                      in: `SourceGraphic`,
                      in2: `BackgroundImageFix`,
                      result: `shape`,
                    }),
                    (0, r.jsx)(`feColorMatrix`, {
                      in: `SourceAlpha`,
                      type: `matrix`,
                      values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                      result: `hardAlpha`,
                    }),
                    (0, r.jsx)(`feOffset`, { dx: 2, dy: 2 }),
                    (0, r.jsx)(`feGaussianBlur`, { stdDeviation: 1 }),
                    (0, r.jsx)(`feComposite`, {
                      in2: `hardAlpha`,
                      operator: `arithmetic`,
                      k2: -1,
                      k3: 1,
                    }),
                    (0, r.jsx)(`feColorMatrix`, {
                      type: `matrix`,
                      values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.7 0`,
                    }),
                    (0, r.jsx)(`feBlend`, {
                      mode: `normal`,
                      in2: `shape`,
                      result: `effect1_innerShadow_298_22511`,
                    }),
                    (0, r.jsx)(`feColorMatrix`, {
                      in: `SourceAlpha`,
                      type: `matrix`,
                      values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                      result: `hardAlpha`,
                    }),
                    (0, r.jsx)(`feOffset`, { dx: -2, dy: -2 }),
                    (0, r.jsx)(`feGaussianBlur`, { stdDeviation: 1 }),
                    (0, r.jsx)(`feComposite`, {
                      in2: `hardAlpha`,
                      operator: `arithmetic`,
                      k2: -1,
                      k3: 1,
                    }),
                    (0, r.jsx)(`feColorMatrix`, {
                      type: `matrix`,
                      values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.26 0`,
                    }),
                    (0, r.jsx)(`feBlend`, {
                      mode: `normal`,
                      in2: `effect1_innerShadow_298_22511`,
                      result: `effect2_innerShadow_298_22511`,
                    }),
                  ],
                }),
                (0, r.jsxs)(`linearGradient`, {
                  id: `paint0_linear_298_22511`,
                  x1: 40,
                  y1: 8,
                  x2: 40,
                  y2: 72,
                  gradientUnits: `userSpaceOnUse`,
                  children: [
                    (0, r.jsx)(`stop`, {
                      offset: 0.302813,
                      stopColor: `#FFB3B3`,
                    }),
                    (0, r.jsx)(`stop`, { offset: 1, stopColor: `#FFEAF3` }),
                  ],
                }),
                (0, r.jsxs)(`linearGradient`, {
                  id: `paint1_linear_298_22511`,
                  x1: 40,
                  y1: 8.00001,
                  x2: 40,
                  y2: 48,
                  gradientUnits: `userSpaceOnUse`,
                  children: [
                    (0, r.jsx)(`stop`, { stopColor: `#FFE2E3` }),
                    (0, r.jsx)(`stop`, {
                      offset: 0.599349,
                      stopColor: `#FFF4F4`,
                    }),
                  ],
                }),
                (0, r.jsxs)(`linearGradient`, {
                  id: `paint2_linear_298_22511`,
                  x1: 40,
                  y1: 24,
                  x2: 40,
                  y2: 59.9999,
                  gradientUnits: `userSpaceOnUse`,
                  children: [
                    (0, r.jsx)(`stop`, {
                      offset: 0.149038,
                      stopColor: `#FF807E`,
                    }),
                    (0, r.jsx)(`stop`, { offset: 1, stopColor: `#FF1011` }),
                  ],
                }),
              ],
            }),
          ],
        })));
  }))();
}
a();
export { i as default };
//# sourceMappingURL=card-ada148706c94.js.map
