import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var ee, te, i, a, ne, o, s;
function c() {
  return (c = e(() => {
    ((ee = r()),
      (te = t()),
      (i = n()),
      (a = {
        default: {
          color0: `#60A0F1`,
          color1: `#8FCAFF`,
          color2: `#77BAFF`,
          color3: `#5FA2F9`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.430618 0 0 0 0 0.645879 0 0 0 0 0.909649 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.333333 0 0 0 0 0.572549 0 0 0 0 0.917647 0 0 0 1 0`,
          matrix3: `0 0 0 0 0.0238199 0 0 0 0 0.159216 0 0 0 0 0.28356 0 0 0 0.1 0`,
          matrix4: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        red: {
          color0: `#FF4447`,
          color1: `#F9ACA4`,
          color2: `#FF6C6F`,
          color3: `#FF696B`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.879846 0 0 0 0 0.519319 0 0 0 0 0.479708 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.867447 0 0 0 0 0.415324 0 0 0 0 0.374675 0 0 0 1 0`,
          matrix3: `0 0 0 0 0.266157 0 0 0 0 0.090503 0 0 0 0 0.077157 0 0 0 0.1 0`,
          matrix4: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        orange: {
          color0: `#FF9900`,
          color1: `#F9C5A4`,
          color2: `#FFB455`,
          color3: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
          matrix1: `0 0 0 0 0.879846 0 0 0 0 0.519319 0 0 0 0 0.479708 0 0 0 0.3 0`,
          matrix2: `0 0 0 0 0.842154 0 0 0 0 0.67906 0 0 0 0 0.143179 0 0 0 0.5 0`,
          matrix3: `0 0 0 0 0.266157 0 0 0 0 0.090503 0 0 0 0 0.077157 0 0 0 0.1 0`,
          matrix4: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        yellow: {
          color0: `#FFD500`,
          color1: `#F9DBA4`,
          color2: `#FFE742`,
          color3: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
          matrix1: `0 0 0 0 0.879846 0 0 0 0 0.519319 0 0 0 0 0.479708 0 0 0 0.3 0`,
          matrix2: `0 0 0 0 0.842154 0 0 0 0 0.67906 0 0 0 0 0.143179 0 0 0 0.5 0`,
          matrix3: `0 0 0 0 0.266157 0 0 0 0 0.090503 0 0 0 0 0.077157 0 0 0 0.1 0`,
          matrix4: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        green: {
          color0: `#81CD66`,
          color1: `#9AE182`,
          color2: `#A9E597`,
          color3: `#7DCC60`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.277895 0 0 0 0 0.724022 0 0 0 0 0.590733 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.371556 0 0 0 0 0.723933 0 0 0 0 0.246051 0 0 0 1 0`,
          matrix3: `0 0 0 0 0 0 0 0 0 0.187769 0 0 0 0 0.138656 0 0 0 0.1 0`,
          matrix4: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        purple: {
          color0: `#A88EE2`,
          color1: `#C9B9F7`,
          color2: `#BEA7F4`,
          color3: `#B093EC`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.66361 0 0 0 0 0.572168 0 0 0 0 0.880972 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.612629 0 0 0 0 0.487429 0 0 0 0 0.877659 0 0 0 1 0`,
          matrix3: `0 0 0 0 0.17092 0 0 0 0 0.120093 0 0 0 0 0.27176 0 0 0 0.1 0`,
          matrix4: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0`,
        },
        pink: {
          color0: `#EA75A7`,
          color1: `#FBA6C8`,
          color2: `#F593BB`,
          color3: `#EE7DAE`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.88497 0 0 0 0 0.48538 0 0 0 0 0.656427 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.864209 0 0 0 0 0.376242 0 0 0 0 0.599754 0 0 0 1 0`,
          matrix3: `0 0 0 0 0.276532 0 0 0 0 0.055679 0 0 0 0 0.166644 0 0 0 0.1 0`,
          matrix4: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.2 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(102),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_iii_11102_3500)`,
          re = `url(#${a}-paint0_linear_11102_3500)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M41.8 9.44092C47.5467 9.44092 51.25 13.1459 51.25 18.8952V37.1049C51.2496 42.8542 47.5467 46.5592 41.8 46.5592H13.45C7.70334 46.5592 4.00042 42.8542 4 37.1049V18.8952C4 13.1459 7.70334 9.44092 13.45 9.44092H41.8Z`,
              fill: re,
            })),
            (t[5] = re),
            (t[6] = l));
        let u;
        t[7] !== c || t[8] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: c, children: l })),
            (t[7] = c),
            (t[8] = l),
            (t[9] = u))
          : (u = t[9]);
        let ie;
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ie = { mixBlendMode: `multiply` }), (t[10] = ie))
          : (ie = t[10]);
        let d;
        t[11] === s.color0
          ? (d = t[12])
          : ((d = (0, i.jsx)(`rect`, {
              x: `4.375`,
              y: `18.7031`,
              width: `47.25`,
              height: `6.5625`,
              fill: s.color0,
              fillOpacity: `0.35`,
              style: ie,
            })),
            (t[11] = s.color0),
            (t[12] = d));
        let ae = `url(#${a}-filter1_di_11102_3500)`,
          f;
        t[13] === s.color1
          ? (f = t[14])
          : ((f = (0, i.jsx)(`path`, {
              d: `M32.7251 37.4499C32.7251 36.1451 33.7828 35.0874 35.0876 35.0874H42.1751C43.4799 35.0874 44.5376 36.1451 44.5376 37.4499C44.5376 38.7547 43.4799 39.8124 42.1751 39.8124H35.0876C33.7828 39.8124 32.7251 38.7547 32.7251 37.4499Z`,
              fill: s.color1,
              fillOpacity: `0.5`,
              shapeRendering: `crispEdges`,
            })),
            (t[13] = s.color1),
            (t[14] = f));
        let p;
        t[15] !== ae || t[16] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: ae, children: f })),
            (t[15] = ae),
            (t[16] = f),
            (t[17] = p))
          : (p = t[17]);
        let oe = `url(#${a}-paint1_linear_11102_3500)`,
          m;
        t[18] === oe
          ? (m = t[19])
          : ((m = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 24.4048C19 22.575 20.568 21 22.3896 21C24.2112 21 25.7792 22.575 25.7792 24.4048V28.5952C25.7792 30.425 24.2112 32 22.3896 32C20.568 32 19 30.425 19 28.5952V24.4048Z`,
              fill: oe,
            })),
            (t[18] = oe),
            (t[19] = m));
        let se = `url(#${a}-paint2_linear_11102_3500)`,
          h;
        t[20] === se
          ? (h = t[21])
          : ((h = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 24.4048C30.2208 22.575 31.7889 21 33.6104 21C35.432 21 37.0001 22.575 37.0001 24.4048V28.5952C37.0001 30.425 35.432 32 33.6104 32C31.7889 32 30.2208 30.425 30.2208 28.5952V24.4048Z`,
              fill: se,
            })),
            (t[20] = se),
            (t[21] = h));
        let ce, g;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ce = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `24.4098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (g = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `24.4098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[22] = ce),
            (t[23] = g))
          : ((ce = t[22]), (g = t[23]));
        let le = `${a}-filter0_iii_11102_3500`,
          _,
          v,
          ue,
          de,
          y,
          fe;
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((_ = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (v = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ue = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (de = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (y = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[24] = _),
            (t[25] = v),
            (t[26] = ue),
            (t[27] = de),
            (t[28] = y),
            (t[29] = fe))
          : ((_ = t[24]),
            (v = t[25]),
            (ue = t[26]),
            (de = t[27]),
            (y = t[28]),
            (fe = t[29]));
        let b;
        t[30] === s.matrix0
          ? (b = t[31])
          : ((b = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[30] = s.matrix0),
            (t[31] = b));
        let pe, x, S, C, w;
        t[32] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3500`,
            })),
            (x = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (S = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (C = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (w = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[32] = pe),
            (t[33] = x),
            (t[34] = S),
            (t[35] = C),
            (t[36] = w))
          : ((pe = t[32]), (x = t[33]), (S = t[34]), (C = t[35]), (w = t[36]));
        let T;
        t[37] === s.matrix1
          ? (T = t[38])
          : ((T = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[37] = s.matrix1),
            (t[38] = T));
        let E, D, O, k, A;
        t[39] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((E = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3500`,
              result: `effect2_innerShadow_11102_3500`,
            })),
            (D = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (O = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (k = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (A = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[39] = E),
            (t[40] = D),
            (t[41] = O),
            (t[42] = k),
            (t[43] = A))
          : ((E = t[39]), (D = t[40]), (O = t[41]), (k = t[42]), (A = t[43]));
        let j;
        t[44] === s.matrix2
          ? (j = t[45])
          : ((j = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix2,
            })),
            (t[44] = s.matrix2),
            (t[45] = j));
        let me;
        t[46] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((me = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3500`,
              result: `effect3_innerShadow_11102_3500`,
            })),
            (t[46] = me))
          : (me = t[46]);
        let M;
        t[47] !== le || t[48] !== b || t[49] !== T || t[50] !== j
          ? ((M = (0, i.jsxs)(`filter`, {
              id: le,
              x: `4`,
              y: `8.44092`,
              width: `47.25`,
              height: `39.1183`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                _,
                v,
                ue,
                de,
                y,
                fe,
                b,
                pe,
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
                me,
              ],
            })),
            (t[47] = le),
            (t[48] = b),
            (t[49] = T),
            (t[50] = j),
            (t[51] = M))
          : (M = t[51]);
        let he = `${a}-filter1_di_11102_3500`,
          N,
          P,
          F,
          I,
          L;
        t[52] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((N = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (P = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (F = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (I = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (L = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (t[52] = N),
            (t[53] = P),
            (t[54] = F),
            (t[55] = I),
            (t[56] = L))
          : ((N = t[52]), (P = t[53]), (F = t[54]), (I = t[55]), (L = t[56]));
        let R;
        t[57] === s.matrix3
          ? (R = t[58])
          : ((R = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix3,
            })),
            (t[57] = s.matrix3),
            (t[58] = R));
        let z, B, V, H, U, W;
        t[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((z = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3500`,
            })),
            (B = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3500`,
              result: `shape`,
            })),
            (V = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (H = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (U = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (W = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[59] = z),
            (t[60] = B),
            (t[61] = V),
            (t[62] = H),
            (t[63] = U),
            (t[64] = W))
          : ((z = t[59]),
            (B = t[60]),
            (V = t[61]),
            (H = t[62]),
            (U = t[63]),
            (W = t[64]));
        let G;
        t[65] === s.matrix4
          ? (G = t[66])
          : ((G = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix4,
            })),
            (t[65] = s.matrix4),
            (t[66] = G));
        let ge;
        t[67] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ge = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3500`,
            })),
            (t[67] = ge))
          : (ge = t[67]);
        let K;
        t[68] !== he || t[69] !== R || t[70] !== G
          ? ((K = (0, i.jsxs)(`filter`, {
              id: he,
              x: `31.7251`,
              y: `34.5874`,
              width: `13.8125`,
              height: `6.72498`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [N, P, F, I, L, R, z, B, V, H, U, W, G, ge],
            })),
            (t[68] = he),
            (t[69] = R),
            (t[70] = G),
            (t[71] = K))
          : (K = t[71]);
        let q = `${a}-paint0_linear_11102_3500`,
          J;
        t[72] === s.color2
          ? (J = t[73])
          : ((J = (0, i.jsx)(`stop`, { stopColor: s.color2 })),
            (t[72] = s.color2),
            (t[73] = J));
        let Y;
        t[74] === s.color3
          ? (Y = t[75])
          : ((Y = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color3 })),
            (t[74] = s.color3),
            (t[75] = Y));
        let X;
        t[76] !== q || t[77] !== J || t[78] !== Y
          ? ((X = (0, i.jsxs)(`linearGradient`, {
              id: q,
              x1: `27.625`,
              y1: `8.34717`,
              x2: `27.625`,
              y2: `47.2033`,
              gradientUnits: `userSpaceOnUse`,
              children: [J, Y],
            })),
            (t[76] = q),
            (t[77] = J),
            (t[78] = Y),
            (t[79] = X))
          : (X = t[79]);
        let _e = `${a}-paint1_linear_11102_3500`,
          Z,
          Q;
        t[80] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[80] = Z),
            (t[81] = Q))
          : ((Z = t[80]), (Q = t[81]));
        let $;
        t[82] === _e
          ? ($ = t[83])
          : (($ = (0, i.jsxs)(`linearGradient`, {
              id: _e,
              x1: `22.3896`,
              y1: `21`,
              x2: `22.3896`,
              y2: `32`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (t[82] = _e),
            (t[83] = $));
        let ve = `${a}-paint2_linear_11102_3500`,
          ye,
          be;
        t[84] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ye = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (be = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[84] = ye),
            (t[85] = be))
          : ((ye = t[84]), (be = t[85]));
        let xe;
        t[86] === ve
          ? (xe = t[87])
          : ((xe = (0, i.jsxs)(`linearGradient`, {
              id: ve,
              x1: `33.6104`,
              y1: `21`,
              x2: `33.6104`,
              y2: `32`,
              gradientUnits: `userSpaceOnUse`,
              children: [ye, be],
            })),
            (t[86] = ve),
            (t[87] = xe));
        let Se;
        t[88] !== M || t[89] !== K || t[90] !== X || t[91] !== $ || t[92] !== xe
          ? ((Se = (0, i.jsxs)(`defs`, { children: [M, K, X, $, xe] })),
            (t[88] = M),
            (t[89] = K),
            (t[90] = X),
            (t[91] = $),
            (t[92] = xe),
            (t[93] = Se))
          : (Se = t[93]);
        let Ce;
        return (
          t[94] !== r ||
          t[95] !== p ||
          t[96] !== m ||
          t[97] !== h ||
          t[98] !== u ||
          t[99] !== Se ||
          t[100] !== d
            ? ((Ce = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [u, d, p, m, h, ce, g, Se],
              })),
              (t[94] = r),
              (t[95] = p),
              (t[96] = m),
              (t[97] = h),
              (t[98] = u),
              (t[99] = Se),
              (t[100] = d),
              (t[101] = Ce))
            : (Ce = t[101]),
          Ce
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(95),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-filter0_iii_14853_20957)`,
          re = `url(#${a}-paint0_linear_14853_20957)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M15.0625 3.37183C17.1149 3.37183 18.4375 4.69505 18.4375 6.74836V13.2518C18.4373 15.3051 17.1149 16.6284 15.0625 16.6284H4.9375C2.88512 16.6284 1.56265 15.3051 1.5625 13.2518V6.74836C1.5625 4.69505 2.88512 3.37183 4.9375 3.37183H15.0625Z`,
              fill: re,
            })),
            (t[5] = re),
            (t[6] = l));
        let u;
        t[7] !== c || t[8] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: c, children: l })),
            (t[7] = c),
            (t[8] = l),
            (t[9] = u))
          : (u = t[9]);
        let ie;
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ie = { mixBlendMode: `multiply` }), (t[10] = ie))
          : (ie = t[10]);
        let d;
        t[11] === s.color0
          ? (d = t[12])
          : ((d = (0, i.jsx)(`rect`, {
              x: `1.5625`,
              y: `6.67969`,
              width: `16.875`,
              height: `2.34375`,
              fill: s.color0,
              fillOpacity: `0.35`,
              style: ie,
            })),
            (t[11] = s.color0),
            (t[12] = d));
        let ae = `url(#${a}-filter1_di_14853_20957)`,
          f;
        t[13] === s.color1
          ? (f = t[14])
          : ((f = (0, i.jsx)(`path`, {
              d: `M11.6875 13.375C11.6875 12.909 12.0653 12.5312 12.5312 12.5312H15.0625C15.5285 12.5312 15.9062 12.909 15.9062 13.375C15.9062 13.841 15.5285 14.2188 15.0625 14.2188H12.5312C12.0653 14.2188 11.6875 13.841 11.6875 13.375Z`,
              fill: s.color1,
              fillOpacity: `0.5`,
              shapeRendering: `crispEdges`,
            })),
            (t[13] = s.color1),
            (t[14] = f));
        let p;
        t[15] !== ae || t[16] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: ae, children: f })),
            (t[15] = ae),
            (t[16] = f),
            (t[17] = p))
          : (p = t[17]);
        let oe = `url(#${a}-eye-gradient)`,
          m;
        t[18] === oe
          ? (m = t[19])
          : ((m = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47656 7.35764C6.47656 6.60137 7.03616 6 7.79243 6C8.54871 6 9.1083 6.60137 9.1083 7.35764V9.02859C9.1083 9.78486 8.54871 10.3862 7.79243 10.3862C7.03616 10.3862 6.47656 9.78486 6.47656 9.02859V7.35764Z`,
              fill: oe,
            })),
            (t[18] = oe),
            (t[19] = m));
        let se = `url(#${a}-eye-gradient)`,
          h;
        t[20] === se
          ? (h = t[21])
          : ((h = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 7.35764C10.8926 6.60137 11.4522 6 12.2084 6C12.9647 6 13.5243 6.60137 13.5243 7.35764V9.02859C13.5243 9.78486 12.9647 10.3862 12.2084 10.3862C11.4522 10.3862 10.8926 9.78486 10.8926 9.02859V7.35764Z`,
              fill: se,
            })),
            (t[20] = se),
            (t[21] = h));
        let ce = `${a}-filter0_iii_14853_20957`,
          g,
          le,
          _,
          v,
          ue,
          de;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((g = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (le = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (_ = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (v = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (ue = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (de = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[22] = g),
            (t[23] = le),
            (t[24] = _),
            (t[25] = v),
            (t[26] = ue),
            (t[27] = de))
          : ((g = t[22]),
            (le = t[23]),
            (_ = t[24]),
            (v = t[25]),
            (ue = t[26]),
            (de = t[27]));
        let y;
        t[28] === s.matrix0
          ? (y = t[29])
          : ((y = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[28] = s.matrix0),
            (t[29] = y));
        let fe, b, pe, x, S;
        t[30] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((fe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20957`,
            })),
            (b = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (pe = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (x = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (S = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[30] = fe),
            (t[31] = b),
            (t[32] = pe),
            (t[33] = x),
            (t[34] = S))
          : ((fe = t[30]), (b = t[31]), (pe = t[32]), (x = t[33]), (S = t[34]));
        let C;
        t[35] === s.matrix1
          ? (C = t[36])
          : ((C = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[35] = s.matrix1),
            (t[36] = C));
        let w, T, E, D, O;
        t[37] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20957`,
              result: `effect2_innerShadow_14853_20957`,
            })),
            (T = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (E = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (D = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (O = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[37] = w),
            (t[38] = T),
            (t[39] = E),
            (t[40] = D),
            (t[41] = O))
          : ((w = t[37]), (T = t[38]), (E = t[39]), (D = t[40]), (O = t[41]));
        let k;
        t[42] === s.matrix2
          ? (k = t[43])
          : ((k = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix2,
            })),
            (t[42] = s.matrix2),
            (t[43] = k));
        let A;
        t[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_20957`,
              result: `effect3_innerShadow_14853_20957`,
            })),
            (t[44] = A))
          : (A = t[44]);
        let j;
        t[45] !== ce || t[46] !== y || t[47] !== C || t[48] !== k
          ? ((j = (0, i.jsxs)(`filter`, {
              id: ce,
              x: `1.5625`,
              y: `2.87183`,
              width: `16.875`,
              height: `14.2566`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                g,
                le,
                _,
                v,
                ue,
                de,
                y,
                fe,
                b,
                pe,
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
              ],
            })),
            (t[45] = ce),
            (t[46] = y),
            (t[47] = C),
            (t[48] = k),
            (t[49] = j))
          : (j = t[49]);
        let me = `${a}-filter1_di_14853_20957`,
          M,
          he,
          N,
          P,
          F;
        t[50] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((M = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (he = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (N = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (P = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (F = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (t[50] = M),
            (t[51] = he),
            (t[52] = N),
            (t[53] = P),
            (t[54] = F))
          : ((M = t[50]), (he = t[51]), (N = t[52]), (P = t[53]), (F = t[54]));
        let I;
        t[55] === s.matrix3
          ? (I = t[56])
          : ((I = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix3,
            })),
            (t[55] = s.matrix3),
            (t[56] = I));
        let L, R, z, B, V, H;
        t[57] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((L = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20957`,
            })),
            (R = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20957`,
              result: `shape`,
            })),
            (z = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (B = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (V = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (H = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[57] = L),
            (t[58] = R),
            (t[59] = z),
            (t[60] = B),
            (t[61] = V),
            (t[62] = H))
          : ((L = t[57]),
            (R = t[58]),
            (z = t[59]),
            (B = t[60]),
            (V = t[61]),
            (H = t[62]));
        let U;
        t[63] === s.matrix4
          ? (U = t[64])
          : ((U = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix4,
            })),
            (t[63] = s.matrix4),
            (t[64] = U));
        let W;
        t[65] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((W = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20957`,
            })),
            (t[65] = W))
          : (W = t[65]);
        let G;
        t[66] !== me || t[67] !== I || t[68] !== U
          ? ((G = (0, i.jsxs)(`filter`, {
              id: me,
              x: `10.6875`,
              y: `12.0312`,
              width: `6.21875`,
              height: `3.6875`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [M, he, N, P, F, I, L, R, z, B, V, H, U, W],
            })),
            (t[66] = me),
            (t[67] = I),
            (t[68] = U),
            (t[69] = G))
          : (G = t[69]);
        let ge = `${a}-paint0_linear_14853_20957`,
          K;
        t[70] === s.color2
          ? (K = t[71])
          : ((K = (0, i.jsx)(`stop`, { stopColor: s.color2 })),
            (t[70] = s.color2),
            (t[71] = K));
        let q;
        t[72] === s.color3
          ? (q = t[73])
          : ((q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color3 })),
            (t[72] = s.color3),
            (t[73] = q));
        let J;
        t[74] !== ge || t[75] !== K || t[76] !== q
          ? ((J = (0, i.jsxs)(`linearGradient`, {
              id: ge,
              x1: `10`,
              y1: `2.9812`,
              x2: `10`,
              y2: `16.8584`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (t[74] = ge),
            (t[75] = K),
            (t[76] = q),
            (t[77] = J))
          : (J = t[77]);
        let Y = `${a}-eye-gradient`,
          X,
          _e;
        t[78] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (_e = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[78] = X),
            (t[79] = _e))
          : ((X = t[78]), (_e = t[79]));
        let Z;
        t[80] === Y
          ? (Z = t[81])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: Y,
              x1: `0`,
              y1: `6`,
              x2: `0`,
              y2: `10.3862`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, _e],
            })),
            (t[80] = Y),
            (t[81] = Z));
        let Q;
        t[82] !== j || t[83] !== G || t[84] !== J || t[85] !== Z
          ? ((Q = (0, i.jsxs)(`defs`, { children: [j, G, J, Z] })),
            (t[82] = j),
            (t[83] = G),
            (t[84] = J),
            (t[85] = Z),
            (t[86] = Q))
          : (Q = t[86]);
        let $;
        return (
          t[87] !== r ||
          t[88] !== p ||
          t[89] !== m ||
          t[90] !== h ||
          t[91] !== u ||
          t[92] !== Q ||
          t[93] !== d
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [u, d, p, m, h, Q],
              })),
              (t[87] = r),
              (t[88] = p),
              (t[89] = m),
              (t[90] = h),
              (t[91] = u),
              (t[92] = Q),
              (t[93] = d),
              (t[94] = $))
            : ($ = t[94]),
          $
        );
      }));
  }))();
}
export { s as n, c as r, o as t };
//# sourceMappingURL=Chip-38ac5f89ee6b.js.map
