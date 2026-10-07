import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var i, a, o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    ((i = r()),
      (a = t()),
      (o = n()),
      (s = `M22.063 48.7149C21.3889 48.7149 20.6371 48.4554 19.7297 47.9888C5.91113 40.7036 0 30.1518 0 20.7667C0 9.51482 8.52964 0 22.063 0C35.5963 0 44.1258 9.51482 44.1258 20.7667C44.1258 30.1518 38.2148 40.7036 24.3963 47.9888C23.4889 48.4554 22.7371 48.7149 22.063 48.7149Z`),
      (c = `M28.0192 14.0097C28.0192 21.7538 21.7538 28.0193 14.0096 28.0193C6.2654 28.0193 0 21.7538 0 14.0097C0 6.2654 6.2654 0 14.0096 0C21.7538 0 28.0192 6.2654 28.0192 14.0097Z`),
      (l = {
        default: {
          bodyColor0: `#FF6C6F`,
          bodyColor1: `#FA6062`,
          bodyFilter: `default`,
          innerColor0: `#E43337`,
          innerColor1: `#FF7C7D`,
        },
        orange: {
          bodyColor0: `#FFB455`,
          bodyColor1: `#FF9C2C`,
          bodyFilter: `ii`,
          innerColor0: `#E3971D`,
          innerColor1: `#FFB847`,
          lightInnerShadowMatrix: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.5 0`,
          darkInnerShadowMatrix: `0 0 0 0 1 0 0 0 0 0.79802 0 0 0 0 0.495051 0 0 0 0.35 0`,
        },
        yellow: {
          bodyColor0: `#FFE742`,
          bodyColor1: `#FFCD0F`,
          bodyColorMid: `#FFE236`,
          bodyFilter: `ii`,
          innerColor0: `#E4AE0A`,
          innerColor1: `#FFE92A`,
          innerColorMid: `#FFE236`,
          innerColorMidOffset: 0.605769,
          lightInnerShadowMatrix: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
          darkInnerShadowMatrix: `0 0 0 0 0.898039 0 0 0 0 0.772549 0 0 0 0 0.470588 0 0 0 0.35 0`,
        },
        green: {
          bodyColor0: `#A9E597`,
          bodyColor1: `#7DCC60`,
          bodyFilter: `ii`,
          innerColor0: `#8CC25F`,
          innerColor1: `#82E87B`,
          lightInnerShadowMatrix: `0 0 0 0 0.8487 0 0 0 0 0.919307 0 0 0 0 1 0 0 0 0.5 0`,
          darkInnerShadowMatrix: `0 0 0 0 0.479243 0 0 0 0 0.808312 0 0 0 0 0.396976 0 0 0 0.35 0`,
        },
        blue: {
          bodyColor0: `#7CB6FF`,
          bodyColor1: `#3689EB`,
          bodyFilter: `ii`,
          innerColor0: `#617DC7`,
          innerColor1: `#3BA5FF`,
          lightInnerShadowMatrix: `0 0 0 0 0.8487 0 0 0 0 0.919307 0 0 0 0 1 0 0 0 0.5 0`,
          darkInnerShadowMatrix: `0 0 0 0 0.513744 0 0 0 0 0.621049 0 0 0 0 0.973621 0 0 0 0.35 0`,
        },
        purple: {
          bodyColor0: `#B99EF8`,
          bodyColor1: `#A47AF5`,
          bodyFilter: `ii`,
          innerColor0: `#9E65C0`,
          innerColor1: `#A99AFF`,
          lightInnerShadowMatrix: `0 0 0 0 0.8487 0 0 0 0 0.919307 0 0 0 0 1 0 0 0 0.5 0`,
          darkInnerShadowMatrix: `0 0 0 0 0.705359 0 0 0 0 0.513744 0 0 0 0 0.973621 0 0 0 0.35 0`,
        },
        pink: {
          bodyColor0: `#F886B7`,
          bodyColor1: `#EE569F`,
          bodyFilter: `pink`,
          innerColor0: `#DD4D7F`,
          innerColor1: `#F372BA`,
        },
      }),
      (u = (e) => l[e ?? `default`] ?? l.default),
      (d = (e) => {
        let t = (0, i.c)(64),
          { id: n, variant: r } = e;
        if (r.bodyFilter === "default") {
          let e, r, i, a, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S;
          t[0] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, o.jsx)(`feFlood`, {
                floodOpacity: `0`,
                result: `BackgroundImageFix`,
              })),
              (m = (0, o.jsx)(`feBlend`, {
                mode: `normal`,
                in: `SourceGraphic`,
                in2: `BackgroundImageFix`,
                result: `shape`,
              })),
              (g = (0, o.jsx)(`feColorMatrix`, {
                in: `SourceAlpha`,
                type: `matrix`,
                values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                result: `hardAlpha`,
              })),
              (_ = (0, o.jsx)(`feOffset`, { dx: `2`, dy: `1` })),
              (v = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
              (y = (0, o.jsx)(`feComposite`, {
                in2: `hardAlpha`,
                operator: `arithmetic`,
                k2: `-1`,
                k3: `1`,
              })),
              (b = (0, o.jsx)(`feColorMatrix`, {
                type: `matrix`,
                values: `0 0 0 0 1 0 0 0 0 0.987484 0 0 0 0 0.985564 0 0 0 0.25 0`,
              })),
              (x = (0, o.jsx)(`feBlend`, {
                mode: `normal`,
                in2: `shape`,
                result: `effect1_innerShadow`,
              })),
              (S = (0, o.jsx)(`feColorMatrix`, {
                in: `SourceAlpha`,
                type: `matrix`,
                values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                result: `hardAlpha`,
              })),
              (r = (0, o.jsx)(`feOffset`, { dx: `-2` })),
              (i = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
              (a = (0, o.jsx)(`feComposite`, {
                in2: `hardAlpha`,
                operator: `arithmetic`,
                k2: `-1`,
                k3: `1`,
              })),
              (s = (0, o.jsx)(`feColorMatrix`, {
                type: `matrix`,
                values: `0 0 0 0 1 0 0 0 0 0.987484 0 0 0 0 0.985564 0 0 0 0.25 0`,
              })),
              (c = (0, o.jsx)(`feBlend`, {
                mode: `normal`,
                in2: `effect1_innerShadow`,
                result: `effect2_innerShadow`,
              })),
              (l = (0, o.jsx)(`feColorMatrix`, {
                in: `SourceAlpha`,
                type: `matrix`,
                values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                result: `hardAlpha`,
              })),
              (u = (0, o.jsx)(`feOffset`, { dy: `-2` })),
              (d = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
              (f = (0, o.jsx)(`feComposite`, {
                in2: `hardAlpha`,
                operator: `arithmetic`,
                k2: `-1`,
                k3: `1`,
              })),
              (p = (0, o.jsx)(`feColorMatrix`, {
                type: `matrix`,
                values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
              })),
              (h = (0, o.jsx)(`feBlend`, {
                mode: `multiply`,
                in2: `effect2_innerShadow`,
                result: `effect3_innerShadow`,
              })),
              (t[0] = e),
              (t[1] = r),
              (t[2] = i),
              (t[3] = a),
              (t[4] = s),
              (t[5] = c),
              (t[6] = l),
              (t[7] = u),
              (t[8] = d),
              (t[9] = f),
              (t[10] = p),
              (t[11] = m),
              (t[12] = h),
              (t[13] = g),
              (t[14] = _),
              (t[15] = v),
              (t[16] = y),
              (t[17] = b),
              (t[18] = x),
              (t[19] = S))
            : ((e = t[0]),
              (r = t[1]),
              (i = t[2]),
              (a = t[3]),
              (s = t[4]),
              (c = t[5]),
              (l = t[6]),
              (u = t[7]),
              (d = t[8]),
              (f = t[9]),
              (p = t[10]),
              (m = t[11]),
              (h = t[12]),
              (g = t[13]),
              (_ = t[14]),
              (v = t[15]),
              (y = t[16]),
              (b = t[17]),
              (x = t[18]),
              (S = t[19]));
          let C;
          return (
            t[20] === n
              ? (C = t[21])
              : ((C = (0, o.jsxs)(`filter`, {
                  id: n,
                  x: `-2`,
                  y: `-2`,
                  width: `48.1258`,
                  height: `51.7149`,
                  filterUnits: `userSpaceOnUse`,
                  colorInterpolationFilters: `sRGB`,
                  children: [
                    e,
                    m,
                    g,
                    _,
                    v,
                    y,
                    b,
                    x,
                    S,
                    r,
                    i,
                    a,
                    s,
                    c,
                    l,
                    u,
                    d,
                    f,
                    p,
                    h,
                  ],
                })),
                (t[20] = n),
                (t[21] = C)),
            C
          );
        }
        if (r.bodyFilter === `pink`) {
          let e, r, i, a, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S;
          t[22] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, o.jsx)(`feFlood`, {
                floodOpacity: `0`,
                result: `BackgroundImageFix`,
              })),
              (m = (0, o.jsx)(`feBlend`, {
                mode: `normal`,
                in: `SourceGraphic`,
                in2: `BackgroundImageFix`,
                result: `shape`,
              })),
              (g = (0, o.jsx)(`feColorMatrix`, {
                in: `SourceAlpha`,
                type: `matrix`,
                values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                result: `hardAlpha`,
              })),
              (_ = (0, o.jsx)(`feOffset`, { dy: `1` })),
              (v = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
              (y = (0, o.jsx)(`feComposite`, {
                in2: `hardAlpha`,
                operator: `arithmetic`,
                k2: `-1`,
                k3: `1`,
              })),
              (b = (0, o.jsx)(`feColorMatrix`, {
                type: `matrix`,
                values: `0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0.25 0`,
              })),
              (x = (0, o.jsx)(`feBlend`, {
                mode: `normal`,
                in2: `shape`,
                result: `effect1_innerShadow`,
              })),
              (S = (0, o.jsx)(`feColorMatrix`, {
                in: `SourceAlpha`,
                type: `matrix`,
                values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                result: `hardAlpha`,
              })),
              (r = (0, o.jsx)(`feOffset`, { dy: `-1` })),
              (i = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
              (a = (0, o.jsx)(`feComposite`, {
                in2: `hardAlpha`,
                operator: `arithmetic`,
                k2: `-1`,
                k3: `1`,
              })),
              (s = (0, o.jsx)(`feColorMatrix`, {
                type: `matrix`,
                values: `0 0 0 0 0.206918 0 0 0 0 0.0118 0 0 0 0 0.113778 0 0 0 0.1 0`,
              })),
              (c = (0, o.jsx)(`feBlend`, {
                mode: `multiply`,
                in2: `effect1_innerShadow`,
                result: `effect2_innerShadow`,
              })),
              (l = (0, o.jsx)(`feColorMatrix`, {
                in: `SourceAlpha`,
                type: `matrix`,
                values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                result: `hardAlpha`,
              })),
              (u = (0, o.jsx)(`feOffset`, { dy: `-1` })),
              (d = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
              (f = (0, o.jsx)(`feComposite`, {
                in2: `hardAlpha`,
                operator: `arithmetic`,
                k2: `-1`,
                k3: `1`,
              })),
              (p = (0, o.jsx)(`feColorMatrix`, {
                type: `matrix`,
                values: `0 0 0 0 0.206918 0 0 0 0 0.0118 0 0 0 0 0.113778 0 0 0 0.1 0`,
              })),
              (h = (0, o.jsx)(`feBlend`, {
                mode: `normal`,
                in2: `effect2_innerShadow`,
                result: `effect3_innerShadow`,
              })),
              (t[22] = e),
              (t[23] = r),
              (t[24] = i),
              (t[25] = a),
              (t[26] = s),
              (t[27] = c),
              (t[28] = l),
              (t[29] = u),
              (t[30] = d),
              (t[31] = f),
              (t[32] = p),
              (t[33] = m),
              (t[34] = h),
              (t[35] = g),
              (t[36] = _),
              (t[37] = v),
              (t[38] = y),
              (t[39] = b),
              (t[40] = x),
              (t[41] = S))
            : ((e = t[22]),
              (r = t[23]),
              (i = t[24]),
              (a = t[25]),
              (s = t[26]),
              (c = t[27]),
              (l = t[28]),
              (u = t[29]),
              (d = t[30]),
              (f = t[31]),
              (p = t[32]),
              (m = t[33]),
              (h = t[34]),
              (g = t[35]),
              (_ = t[36]),
              (v = t[37]),
              (y = t[38]),
              (b = t[39]),
              (x = t[40]),
              (S = t[41]));
          let C;
          return (
            t[42] === n
              ? (C = t[43])
              : ((C = (0, o.jsxs)(`filter`, {
                  id: n,
                  x: `0`,
                  y: `-1`,
                  width: `44.1258`,
                  height: `50.7149`,
                  filterUnits: `userSpaceOnUse`,
                  colorInterpolationFilters: `sRGB`,
                  children: [
                    e,
                    m,
                    g,
                    _,
                    v,
                    y,
                    b,
                    x,
                    S,
                    r,
                    i,
                    a,
                    s,
                    c,
                    l,
                    u,
                    d,
                    f,
                    p,
                    h,
                  ],
                })),
                (t[42] = n),
                (t[43] = C)),
            C
          );
        }
        let a, s, c, l, u, d;
        t[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((a = (0, o.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (s = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (c = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (l = (0, o.jsx)(`feOffset`, { dx: `-2`, dy: `2` })),
            (u = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (d = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[44] = a),
            (t[45] = s),
            (t[46] = c),
            (t[47] = l),
            (t[48] = u),
            (t[49] = d))
          : ((a = t[44]),
            (s = t[45]),
            (c = t[46]),
            (l = t[47]),
            (u = t[48]),
            (d = t[49]));
        let f;
        t[50] === r.lightInnerShadowMatrix
          ? (f = t[51])
          : ((f = (0, o.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: r.lightInnerShadowMatrix,
            })),
            (t[50] = r.lightInnerShadowMatrix),
            (t[51] = f));
        let p, m, h, g, _;
        t[52] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((g = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow`,
            })),
            (_ = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (p = (0, o.jsx)(`feOffset`, { dy: `-2` })),
            (m = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (h = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[52] = p),
            (t[53] = m),
            (t[54] = h),
            (t[55] = g),
            (t[56] = _))
          : ((p = t[52]), (m = t[53]), (h = t[54]), (g = t[55]), (_ = t[56]));
        let v;
        t[57] === r.darkInnerShadowMatrix
          ? (v = t[58])
          : ((v = (0, o.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: r.darkInnerShadowMatrix,
            })),
            (t[57] = r.darkInnerShadowMatrix),
            (t[58] = v));
        let y;
        t[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, o.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow`,
              result: `effect2_innerShadow`,
            })),
            (t[59] = y))
          : (y = t[59]);
        let b;
        return (
          t[60] !== n || t[61] !== v || t[62] !== f
            ? ((b = (0, o.jsxs)(`filter`, {
                id: n,
                x: `-2`,
                y: `-2`,
                width: `46.1258`,
                height: `52.7149`,
                filterUnits: `userSpaceOnUse`,
                colorInterpolationFilters: `sRGB`,
                children: [a, s, c, l, u, d, f, g, _, p, m, h, v, y],
              })),
              (t[60] = n),
              (t[61] = v),
              (t[62] = f),
              (t[63] = b))
            : (b = t[63]),
          b
        );
      }),
      (f = (e) => {
        let t = (0, i.c)(29),
          { height: n, id: r, variant: a, width: c, x: l, y: u } = e,
          f = `url(#${r}-body-filter)`,
          p = `url(#${r}-body-gradient)`,
          m;
        t[0] === p
          ? (m = t[1])
          : ((m = (0, o.jsx)(`path`, { d: s, fill: p })),
            (t[0] = p),
            (t[1] = m));
        let h;
        t[2] !== f || t[3] !== m
          ? ((h = (0, o.jsx)(`g`, { filter: f, children: m })),
            (t[2] = f),
            (t[3] = m),
            (t[4] = h))
          : (h = t[4]);
        let g = `${r}-body-filter`,
          _;
        t[5] !== g || t[6] !== a
          ? ((_ = (0, o.jsx)(d, { id: g, variant: a })),
            (t[5] = g),
            (t[6] = a),
            (t[7] = _))
          : (_ = t[7]);
        let v = `${r}-body-gradient`,
          y;
        t[8] === a.bodyColor0
          ? (y = t[9])
          : ((y = (0, o.jsx)(`stop`, { stopColor: a.bodyColor0 })),
            (t[8] = a.bodyColor0),
            (t[9] = y));
        let b;
        t[10] === a.bodyColorMid
          ? (b = t[11])
          : ((b = a.bodyColorMid
              ? (0, o.jsx)(`stop`, {
                  offset: `0.427885`,
                  stopColor: a.bodyColorMid,
                })
              : null),
            (t[10] = a.bodyColorMid),
            (t[11] = b));
        let x;
        t[12] === a.bodyColor1
          ? (x = t[13])
          : ((x = (0, o.jsx)(`stop`, { offset: `1`, stopColor: a.bodyColor1 })),
            (t[12] = a.bodyColor1),
            (t[13] = x));
        let S;
        t[14] !== x || t[15] !== v || t[16] !== y || t[17] !== b
          ? ((S = (0, o.jsxs)(`linearGradient`, {
              id: v,
              x1: `22.0629`,
              y1: `0`,
              x2: `22.0629`,
              y2: `48.7149`,
              gradientUnits: `userSpaceOnUse`,
              children: [y, b, x],
            })),
            (t[14] = x),
            (t[15] = v),
            (t[16] = y),
            (t[17] = b),
            (t[18] = S))
          : (S = t[18]);
        let C;
        t[19] !== S || t[20] !== _
          ? ((C = (0, o.jsxs)(`defs`, { children: [_, S] })),
            (t[19] = S),
            (t[20] = _),
            (t[21] = C))
          : (C = t[21]);
        let w;
        return (
          t[22] !== n ||
          t[23] !== C ||
          t[24] !== h ||
          t[25] !== c ||
          t[26] !== l ||
          t[27] !== u
            ? ((w = (0, o.jsxs)(`svg`, {
                x: l,
                y: u,
                width: c,
                height: n,
                viewBox: `0 0 44.1258 48.7149`,
                overflow: `visible`,
                children: [h, C],
              })),
              (t[22] = n),
              (t[23] = C),
              (t[24] = h),
              (t[25] = c),
              (t[26] = l),
              (t[27] = u),
              (t[28] = w))
            : (w = t[28]),
          w
        );
      }),
      (p = (e) => {
        let t = (0, i.c)(21),
          { height: n, id: r, variant: a, width: s, x: l, y: u } = e,
          d = `url(#${r}-inner-gradient)`,
          f;
        t[0] === d
          ? (f = t[1])
          : ((f = (0, o.jsx)(`path`, { d: c, fill: d })),
            (t[0] = d),
            (t[1] = f));
        let p = `${r}-inner-gradient`,
          m;
        t[2] === a.innerColor0
          ? (m = t[3])
          : ((m = (0, o.jsx)(`stop`, { stopColor: a.innerColor0 })),
            (t[2] = a.innerColor0),
            (t[3] = m));
        let h;
        t[4] !== a.innerColorMid || t[5] !== a.innerColorMidOffset
          ? ((h = a.innerColorMid
              ? (0, o.jsx)(`stop`, {
                  offset: a.innerColorMidOffset ?? 0.427885,
                  stopColor: a.innerColorMid,
                })
              : null),
            (t[4] = a.innerColorMid),
            (t[5] = a.innerColorMidOffset),
            (t[6] = h))
          : (h = t[6]);
        let g;
        t[7] === a.innerColor1
          ? (g = t[8])
          : ((g = (0, o.jsx)(`stop`, {
              offset: `1`,
              stopColor: a.innerColor1,
            })),
            (t[7] = a.innerColor1),
            (t[8] = g));
        let _;
        t[9] !== p || t[10] !== m || t[11] !== h || t[12] !== g
          ? ((_ = (0, o.jsx)(`defs`, {
              children: (0, o.jsxs)(`linearGradient`, {
                id: p,
                x1: `14.0096`,
                y1: `0`,
                x2: `14.0096`,
                y2: `27.0955`,
                gradientUnits: `userSpaceOnUse`,
                children: [m, h, g],
              }),
            })),
            (t[9] = p),
            (t[10] = m),
            (t[11] = h),
            (t[12] = g),
            (t[13] = _))
          : (_ = t[13]);
        let v;
        return (
          t[14] !== n ||
          t[15] !== f ||
          t[16] !== _ ||
          t[17] !== s ||
          t[18] !== l ||
          t[19] !== u
            ? ((v = (0, o.jsxs)(`svg`, {
                x: l,
                y: u,
                width: s,
                height: n,
                viewBox: `0 0 28.0192 28.0193`,
                children: [f, _],
              })),
              (t[14] = n),
              (t[15] = f),
              (t[16] = _),
              (t[17] = s),
              (t[18] = l),
              (t[19] = u),
              (t[20] = v))
            : (v = t[20]),
          v
        );
      }),
      (m = (e) => {
        let t = (0, i.c)(28),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          c;
        t[3] === n ? (c = t[4]) : ((c = u(n)), (t[3] = n), (t[4] = c));
        let l = c,
          d = `${s}-lg`,
          m;
        t[5] !== d || t[6] !== l
          ? ((m = (0, o.jsx)(f, {
              id: d,
              x: 6.36383,
              y: 3.64242,
              width: 44.1258,
              height: 48.7149,
              variant: l,
            })),
            (t[5] = d),
            (t[6] = l),
            (t[7] = m))
          : (m = t[7]);
        let h = `${s}-lg`,
          g;
        t[8] !== h || t[9] !== l
          ? ((g = (0, o.jsx)(p, {
              id: h,
              x: 14.4171,
              y: 10.6853,
              width: 28.0192,
              height: 28.0193,
              variant: l,
            })),
            (t[8] = h),
            (t[9] = l),
            (t[10] = g))
          : (g = t[10]);
        let _ = `url(#${s}-eye-gradient)`,
          v;
        t[11] === _
          ? (v = t[12])
          : ((v = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19.1113 22.5996C19.1113 20.7699 20.6793 19.1948 22.5009 19.1948C24.3225 19.1948 25.8905 20.7699 25.8905 22.5996V26.7901C25.8905 28.6198 24.3225 30.1948 22.5009 30.1948C20.6793 30.1948 19.1113 28.6198 19.1113 26.7901V22.5996Z`,
              fill: _,
            })),
            (t[11] = _),
            (t[12] = v));
        let y = `url(#${s}-eye-gradient)`,
          b;
        t[13] === y
          ? (b = t[14])
          : ((b = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.3325 22.5996C30.3325 20.7699 31.9005 19.1948 33.7221 19.1948C35.5437 19.1948 37.1117 20.7699 37.1117 22.5996V26.7901C37.1117 28.6198 35.5437 30.1948 33.7221 30.1948C31.9005 30.1948 30.3325 28.6198 30.3325 26.7901V22.5996Z`,
              fill: y,
            })),
            (t[13] = y),
            (t[14] = b));
        let x, S;
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.5013`,
              cy: `22.6043`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (S = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.6956`,
              cy: `22.6043`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[15] = x),
            (t[16] = S))
          : ((x = t[15]), (S = t[16]));
        let C = `${s}-eye-gradient`,
          w,
          T;
        t[17] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (T = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[17] = w),
            (t[18] = T))
          : ((w = t[17]), (T = t[18]));
        let E;
        t[19] === C
          ? (E = t[20])
          : ((E = (0, o.jsx)(`defs`, {
              children: (0, o.jsxs)(`linearGradient`, {
                id: C,
                x1: `0`,
                y1: `19.1948`,
                x2: `0`,
                y2: `30.1948`,
                gradientUnits: `userSpaceOnUse`,
                children: [w, T],
              }),
            })),
            (t[19] = C),
            (t[20] = E));
        let D;
        return (
          t[21] !== r ||
          t[22] !== E ||
          t[23] !== m ||
          t[24] !== g ||
          t[25] !== v ||
          t[26] !== b
            ? ((D = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [m, g, v, b, x, S, E],
              })),
              (t[21] = r),
              (t[22] = E),
              (t[23] = m),
              (t[24] = g),
              (t[25] = v),
              (t[26] = b),
              (t[27] = D))
            : (D = t[27]),
          D
        );
      }),
      (h = (e) => {
        let t = (0, i.c)(26),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          c;
        t[3] === n ? (c = t[4]) : ((c = u(n)), (t[3] = n), (t[4] = c));
        let l = c,
          d = `${s}-sm`,
          m;
        t[5] !== d || t[6] !== l
          ? ((m = (0, o.jsx)(f, {
              id: d,
              x: 1.84805,
              y: 1.00024,
              width: 16.3039,
              height: 17.9995,
              variant: l,
            })),
            (t[5] = d),
            (t[6] = l),
            (t[7] = m))
          : (m = t[7]);
        let h = `${s}-sm`,
          g;
        t[8] !== h || t[9] !== l
          ? ((g = (0, o.jsx)(p, {
              id: h,
              x: 4.82359,
              y: 3.60206,
              width: 10.3527,
              height: 10.3527,
              variant: l,
            })),
            (t[8] = h),
            (t[9] = l),
            (t[10] = g))
          : (g = t[10]);
        let _ = `url(#${s}-eye-gradient-sm)`,
          v;
        t[11] === _
          ? (v = t[12])
          : ((v = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47559 7.94274C6.47559 7.18647 7.03518 6.5851 7.79146 6.5851C8.54773 6.5851 9.10732 7.18647 9.10732 7.94274V9.61369C9.10732 10.37 8.54773 10.9713 7.79146 10.9713C7.03518 10.9713 6.47559 10.37 6.47559 9.61369V7.94274Z`,
              fill: _,
            })),
            (t[11] = _),
            (t[12] = v));
        let y = `url(#${s}-eye-gradient-sm)`,
          b;
        t[13] === y
          ? (b = t[14])
          : ((b = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8924 7.94274C10.8924 7.18647 11.452 6.5851 12.2083 6.5851C12.9645 6.5851 13.5241 7.18647 13.5241 7.94274V9.61369C13.5241 10.37 12.9645 10.9713 12.2083 10.9713C11.452 10.9713 10.8924 10.37 10.8924 9.61369V7.94274Z`,
              fill: y,
            })),
            (t[13] = y),
            (t[14] = b));
        let x = `${s}-eye-gradient-sm`,
          S,
          C;
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (C = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[15] = S),
            (t[16] = C))
          : ((S = t[15]), (C = t[16]));
        let w;
        t[17] === x
          ? (w = t[18])
          : ((w = (0, o.jsx)(`defs`, {
              children: (0, o.jsxs)(`linearGradient`, {
                id: x,
                x1: `0`,
                y1: `6.5851`,
                x2: `0`,
                y2: `10.9713`,
                gradientUnits: `userSpaceOnUse`,
                children: [S, C],
              }),
            })),
            (t[17] = x),
            (t[18] = w));
        let T;
        return (
          t[19] !== r ||
          t[20] !== w ||
          t[21] !== m ||
          t[22] !== g ||
          t[23] !== v ||
          t[24] !== b
            ? ((T = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [m, g, v, b, w],
              })),
              (t[19] = r),
              (t[20] = w),
              (t[21] = m),
              (t[22] = g),
              (t[23] = v),
              (t[24] = b),
              (t[25] = T))
            : (T = t[25]),
          T
        );
      }));
  }))();
}
export { h as n, g as r, m as t };
//# sourceMappingURL=Scout-2e61610f8caa.js.map
