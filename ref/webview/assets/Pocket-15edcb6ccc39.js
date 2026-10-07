import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var ee, te, i, a, ne, re, ie, ae, o, s;
function c() {
  return (c = e(() => {
    ((ee = r()),
      (te = t()),
      (i = n()),
      (a = {
        default: {
          color0: `#67B6FF`,
          color1: `#2E9EFF`,
          color2: `#53A5FF`,
          color3: `#73C1FF`,
          color4: `#59A9FF`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.309804 0 0 0 0 0.623529 0 0 0 0 1 0 0 0 0.15 0`,
          matrix2: `0 0 0 0 0.133733 0 0 0 0 0.429014 0 0 0 0 0.797157 0 0 0 0.15 0`,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FF6C6F`,
          color2: `#E94F51`,
          color3: `#FF7C7D`,
          color4: `#FE6E70`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.309804 0 0 0 0 0.309804 0 0 0 0.15 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.309804 0 0 0 0 0.309804 0 0 0 0.15 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FFB455`,
          color2: `#FF9C2C`,
          color3: `#FFB556`,
          color4: `#FF931D`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.942233 0 0 0 0 0.849303 0 0 0 0.2 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.79802 0 0 0 0 0.495051 0 0 0 0.15 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        yellow: {
          color0: `#FFE742`,
          color1: `#FFE236`,
          color2: `#FFCD0F`,
          color3: `#FFEB71`,
          color4: `#FFDF20`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.804444 0 0 0 0 0.309804 0 0 0 0.15 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 0.803922 0 0 0 0 0.309804 0 0 0 0.15 0`,
        },
        green: {
          color0: `#98D189`,
          color1: `#98D189`,
          color2: `#1DBA1D`,
          color3: `#A9E597`,
          color4: `#7DCC60`,
          matrix0: `0 0 0 0 0.998792 0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0`,
          matrix2: `0 0 0 0 0.556505 0 0 0 0 0.928522 0 0 0 0 0.801513 0 0 0 0.5 0`,
        },
        purple: {
          color0: `#B58DFF`,
          color1: `#B58DFF`,
          color2: `#9B71DA`,
          color3: `#BEA7F4`,
          color4: `#B093EC`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.309804 0 0 0 0 0.623529 0 0 0 0 1 0 0 0 0.15 0`,
          matrix2: `0 0 0 0 0.476502 0 0 0 0 0.133733 0 0 0 0 0.797157 0 0 0 0.15 0`,
        },
        pink: {
          color0: `#F886B7`,
          color1: `#F886B7`,
          color2: `#EE569F`,
          color3: `#FF90C2`,
          color4: `#FD8ABF`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.796078 0 0 0 0 0.133333 0 0 0 0 0.454902 0 0 0 0.15 0`,
          matrix2: `0 0 0 0 0.797157 0 0 0 0 0.133733 0 0 0 0 0.454388 0 0 0 0.15 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (re = `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`),
      (ie = `0 0 0 0 1 0 0 0 0 0.516863 0 0 0 0 0.309804 0 0 0 0.15 0`),
      (ae = `0 0 0 0 0.797157 0 0 0 0 0.531787 0 0 0 0 0.133733 0 0 0 0.15 0`),
      (o = (e) => {
        let t = (0, ee.c)(117),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = n === `green`,
          l = n === `orange`,
          u = n === `yellow`,
          oe = u ? s.matrix0 : l ? ie : s.matrix1,
          se = u || l ? re : s.matrix0,
          ce = l ? ae : s.matrix2,
          le = u ? `7.25844` : l ? `14.9642` : `7.91602`,
          ue = c ? `29.4961` : u ? `30.6192` : l ? `29.7856` : `27.752`,
          de = u ? `0.427885` : `0.831731`,
          fe = u ? `0.817308` : `1`,
          pe = !c && !u,
          me = !c && !l,
          he = pe ? `url(#${a}-filter0_i_11102_3510)` : void 0,
          ge = `url(#${a}-paint0_linear_11102_3510)`,
          d;
        t[5] === ge
          ? (d = t[6])
          : ((d = (0, i.jsx)(`path`, {
              d: `M20.3743 7.91602C25.6357 7.91609 25.8427 12.3787 31.5416 12.379L40.2113 12.3713H43.6301C47.8869 12.3713 50.6299 15.1146 50.6301 19.3713V30.2319H6V14.916C6.00034 10.6592 8.74322 7.91602 13 7.91602H20.3743Z`,
              fill: ge,
            })),
            (t[5] = ge),
            (t[6] = d));
        let f;
        t[7] !== he || t[8] !== d
          ? ((f = (0, i.jsx)(`g`, { filter: he, children: d })),
            (t[7] = he),
            (t[8] = d),
            (t[9] = f))
          : (f = t[9]);
        let _e = `url(#${a}-filter1_dii_11102_3510)`,
          ve = `url(#${a}-paint1_linear_11102_3510)`,
          p;
        t[10] === ve
          ? (p = t[11])
          : ((p = (0, i.jsx)(`path`, {
              d: `M43.631 21.3052C47.8878 21.3053 50.6306 24.0484 50.631 28.3052V41.0841C50.6305 45.3409 47.8878 48.0839 43.631 48.0841H13C8.74322 48.0841 6.00046 45.3409 6 41.0841V28.3052C6.00034 24.0484 8.74322 21.3052 13 21.3052H43.631Z`,
              fill: ve,
            })),
            (t[10] = ve),
            (t[11] = p));
        let m;
        t[12] !== _e || t[13] !== p
          ? ((m = (0, i.jsx)(`g`, { filter: _e, children: p })),
            (t[12] = _e),
            (t[13] = p),
            (t[14] = m))
          : (m = t[14]);
        let ye = `url(#${a}-paint2_linear_11102_3510)`,
          h;
        t[15] === ye
          ? (h = t[16])
          : ((h = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 32.8493C19 31.0196 20.568 29.4446 22.3896 29.4446C24.2112 29.4446 25.7792 31.0196 25.7792 32.8493V37.0398C25.7792 38.8695 24.2112 40.4446 22.3896 40.4446C20.568 40.4446 19 38.8695 19 37.0398V32.8493Z`,
              fill: ye,
            })),
            (t[15] = ye),
            (t[16] = h));
        let be = `url(#${a}-paint3_linear_11102_3510)`,
          g;
        t[17] === be
          ? (g = t[18])
          : ((g = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 32.8493C30.2208 31.0196 31.7889 29.4446 33.6104 29.4446C35.432 29.4446 37.0001 31.0196 37.0001 32.8493V37.0398C37.0001 38.8695 35.432 40.4446 33.6104 40.4446C31.7889 40.4446 30.2208 38.8695 30.2208 37.0398V32.8493Z`,
              fill: be,
            })),
            (t[17] = be),
            (t[18] = g));
        let xe, _;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((xe = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `32.8544`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (_ = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `32.8544`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[19] = xe),
            (t[20] = _))
          : ((xe = t[19]), (_ = t[20]));
        let Se = `${a}-filter0_i_11102_3510`,
          Ce = l ? `4` : `6`,
          we = l ? `5.91602` : `7.91602`,
          Te = l ? `46.6301` : `44.6301`,
          Ee = l ? `26.3159` : `23.3159`,
          v,
          y,
          b,
          De,
          x,
          S;
        t[21] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((v = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (y = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (b = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (De = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (x = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (S = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[21] = v),
            (t[22] = y),
            (t[23] = b),
            (t[24] = De),
            (t[25] = x),
            (t[26] = S))
          : ((v = t[21]),
            (y = t[22]),
            (b = t[23]),
            (De = t[24]),
            (x = t[25]),
            (S = t[26]));
        let C;
        t[27] === s.matrix0
          ? (C = t[28])
          : ((C = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[27] = s.matrix0),
            (t[28] = C));
        let w;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3510`,
            })),
            (t[29] = w))
          : (w = t[29]);
        let T;
        t[30] !== l || t[31] !== s.matrix1
          ? ((T =
              l &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)(`feColorMatrix`, {
                    in: `SourceAlpha`,
                    type: `matrix`,
                    values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
                    result: `hardAlpha`,
                  }),
                  (0, i.jsx)(`feOffset`, { dy: `-2` }),
                  (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` }),
                  (0, i.jsx)(`feComposite`, {
                    in2: `hardAlpha`,
                    operator: `arithmetic`,
                    k2: `-1`,
                    k3: `1`,
                  }),
                  (0, i.jsx)(`feColorMatrix`, {
                    type: `matrix`,
                    values: s.matrix1,
                  }),
                  (0, i.jsx)(`feBlend`, {
                    mode: `multiply`,
                    in2: `effect1_innerShadow_11102_3510`,
                    result: `effect2_innerShadow_11102_3510`,
                  }),
                ],
              })),
            (t[30] = l),
            (t[31] = s.matrix1),
            (t[32] = T))
          : (T = t[32]);
        let E;
        t[33] !== Se ||
        t[34] !== Ce ||
        t[35] !== we ||
        t[36] !== Te ||
        t[37] !== Ee ||
        t[38] !== C ||
        t[39] !== T
          ? ((E = (0, i.jsxs)(`filter`, {
              id: Se,
              x: Ce,
              y: we,
              width: Te,
              height: Ee,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [v, y, b, De, x, S, C, w, T],
            })),
            (t[33] = Se),
            (t[34] = Ce),
            (t[35] = we),
            (t[36] = Te),
            (t[37] = Ee),
            (t[38] = C),
            (t[39] = T),
            (t[40] = E))
          : (E = t[40]);
        let Oe = `${a}-filter1_dii_11102_3510`,
          ke,
          D,
          O,
          k,
          A;
        t[41] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ke = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (D = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (O = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (k = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (A = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (t[41] = ke),
            (t[42] = D),
            (t[43] = O),
            (t[44] = k),
            (t[45] = A))
          : ((ke = t[41]), (D = t[42]), (O = t[43]), (k = t[44]), (A = t[45]));
        let j;
        t[46] === oe
          ? (j = t[47])
          : ((j = (0, i.jsx)(`feColorMatrix`, { type: `matrix`, values: oe })),
            (t[46] = oe),
            (t[47] = j));
        let M, N, P, F, I, L;
        t[48] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((M = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3510`,
            })),
            (N = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3510`,
              result: `shape`,
            })),
            (P = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (F = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (I = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (L = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[48] = M),
            (t[49] = N),
            (t[50] = P),
            (t[51] = F),
            (t[52] = I),
            (t[53] = L))
          : ((M = t[48]),
            (N = t[49]),
            (P = t[50]),
            (F = t[51]),
            (I = t[52]),
            (L = t[53]));
        let R;
        t[54] === se
          ? (R = t[55])
          : ((R = (0, i.jsx)(`feColorMatrix`, { type: `matrix`, values: se })),
            (t[54] = se),
            (t[55] = R));
        let z, Ae, B;
        t[56] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((z = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3510`,
            })),
            (Ae = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (B = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (t[56] = z),
            (t[57] = Ae),
            (t[58] = B))
          : ((z = t[56]), (Ae = t[57]), (B = t[58]));
        let V = c ? `1` : `2`,
          H;
        t[59] === V
          ? (H = t[60])
          : ((H = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: V })),
            (t[59] = V),
            (t[60] = H));
        let U;
        t[61] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((U = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[61] = U))
          : (U = t[61]);
        let W;
        t[62] === ce
          ? (W = t[63])
          : ((W = (0, i.jsx)(`feColorMatrix`, { type: `matrix`, values: ce })),
            (t[62] = ce),
            (t[63] = W));
        let G;
        t[64] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((G = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect2_innerShadow_11102_3510`,
              result: `effect3_innerShadow_11102_3510`,
            })),
            (t[64] = G))
          : (G = t[64]);
        let K;
        t[65] !== Oe || t[66] !== j || t[67] !== R || t[68] !== H || t[69] !== W
          ? ((K = (0, i.jsxs)(`filter`, {
              id: Oe,
              x: `4`,
              y: `18.3052`,
              width: `48.631`,
              height: `30.7789`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                ke,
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
                Ae,
                B,
                H,
                U,
                W,
                G,
              ],
            })),
            (t[65] = Oe),
            (t[66] = j),
            (t[67] = R),
            (t[68] = H),
            (t[69] = W),
            (t[70] = K))
          : (K = t[70]);
        let q = `${a}-paint0_linear_11102_3510`,
          J;
        t[71] === s.color0
          ? (J = t[72])
          : ((J = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[71] = s.color0),
            (t[72] = J));
        let Y;
        t[73] !== me || t[74] !== de || t[75] !== s.color1
          ? ((Y =
              me && (0, i.jsx)(`stop`, { offset: de, stopColor: s.color1 })),
            (t[73] = me),
            (t[74] = de),
            (t[75] = s.color1),
            (t[76] = Y))
          : (Y = t[76]);
        let X;
        t[77] !== fe || t[78] !== s.color2
          ? ((X = (0, i.jsx)(`stop`, { offset: fe, stopColor: s.color2 })),
            (t[77] = fe),
            (t[78] = s.color2),
            (t[79] = X))
          : (X = t[79]);
        let Z;
        t[80] !== q ||
        t[81] !== J ||
        t[82] !== Y ||
        t[83] !== X ||
        t[84] !== le ||
        t[85] !== ue
          ? ((Z = (0, i.jsxs)(`linearGradient`, {
              id: q,
              x1: `28.3151`,
              y1: le,
              x2: `28.3151`,
              y2: ue,
              gradientUnits: `userSpaceOnUse`,
              children: [J, Y, X],
            })),
            (t[80] = q),
            (t[81] = J),
            (t[82] = Y),
            (t[83] = X),
            (t[84] = le),
            (t[85] = ue),
            (t[86] = Z))
          : (Z = t[86]);
        let Q = `${a}-paint1_linear_11102_3510`,
          $;
        t[87] === s.color3
          ? ($ = t[88])
          : (($ = (0, i.jsx)(`stop`, { stopColor: s.color3 })),
            (t[87] = s.color3),
            (t[88] = $));
        let je;
        t[89] === s.color4
          ? (je = t[90])
          : ((je = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color4 })),
            (t[89] = s.color4),
            (t[90] = je));
        let Me;
        t[91] !== Q || t[92] !== $ || t[93] !== je
          ? ((Me = (0, i.jsxs)(`linearGradient`, {
              id: Q,
              x1: `28.3155`,
              y1: `21.3052`,
              x2: `28.3155`,
              y2: `47.2013`,
              gradientUnits: `userSpaceOnUse`,
              children: [$, je],
            })),
            (t[91] = Q),
            (t[92] = $),
            (t[93] = je),
            (t[94] = Me))
          : (Me = t[94]);
        let Ne = `${a}-paint2_linear_11102_3510`,
          Pe,
          Fe;
        t[95] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Pe = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Fe = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[95] = Pe),
            (t[96] = Fe))
          : ((Pe = t[95]), (Fe = t[96]));
        let Ie;
        t[97] === Ne
          ? (Ie = t[98])
          : ((Ie = (0, i.jsxs)(`linearGradient`, {
              id: Ne,
              x1: `22.3896`,
              y1: `29.4446`,
              x2: `22.3896`,
              y2: `40.4446`,
              gradientUnits: `userSpaceOnUse`,
              children: [Pe, Fe],
            })),
            (t[97] = Ne),
            (t[98] = Ie));
        let Le = `${a}-paint3_linear_11102_3510`,
          Re,
          ze;
        t[99] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Re = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (ze = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[99] = Re),
            (t[100] = ze))
          : ((Re = t[99]), (ze = t[100]));
        let Be;
        t[101] === Le
          ? (Be = t[102])
          : ((Be = (0, i.jsxs)(`linearGradient`, {
              id: Le,
              x1: `33.6104`,
              y1: `29.4446`,
              x2: `33.6104`,
              y2: `40.4446`,
              gradientUnits: `userSpaceOnUse`,
              children: [Re, ze],
            })),
            (t[101] = Le),
            (t[102] = Be));
        let Ve;
        t[103] !== E ||
        t[104] !== K ||
        t[105] !== Z ||
        t[106] !== Me ||
        t[107] !== Ie ||
        t[108] !== Be
          ? ((Ve = (0, i.jsxs)(`defs`, { children: [E, K, Z, Me, Ie, Be] })),
            (t[103] = E),
            (t[104] = K),
            (t[105] = Z),
            (t[106] = Me),
            (t[107] = Ie),
            (t[108] = Be),
            (t[109] = Ve))
          : (Ve = t[109]);
        let He;
        return (
          t[110] !== r ||
          t[111] !== h ||
          t[112] !== g ||
          t[113] !== f ||
          t[114] !== Ve ||
          t[115] !== m
            ? ((He = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [f, m, h, g, xe, _, Ve],
              })),
              (t[110] = r),
              (t[111] = h),
              (t[112] = g),
              (t[113] = f),
              (t[114] = Ve),
              (t[115] = m),
              (t[116] = He))
            : (He = t[116]),
          He
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(100),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = n === `green`,
          l = n === `orange`,
          u = n === `yellow`,
          oe = u ? s.matrix0 : l ? ie : s.matrix1,
          se = u || l ? re : s.matrix0,
          ce = l ? ae : s.matrix2,
          le = u ? `2.5923` : l ? `5.34436` : `2.82715`,
          ue = c ? `10.5343` : u ? `10.9354` : l ? `10.6377` : `9.91143`,
          de = u ? `0.427885` : `0.831731`,
          fe = u ? `0.817308` : `1`,
          pe = !c && !u,
          me = !c && !l,
          he = pe ? `url(#${a}-filter0_i_14853_20947)` : void 0,
          ge = `url(#${a}-paint0_linear_14853_20947)`,
          d;
        t[5] === ge
          ? (d = t[6])
          : ((d = (0, i.jsx)(`path`, {
              d: `M7.164 2.82715C9.04307 2.82718 9.11703 4.42098 11.1523 4.42108L14.2487 4.41833H15.4697C16.9899 4.41834 17.9696 5.39806 17.9697 6.91833V10.7971H2.03033V5.32715C2.03046 3.80687 3.01005 2.82715 4.53033 2.82715H7.164Z`,
              fill: ge,
            })),
            (t[5] = ge),
            (t[6] = d));
        let f;
        t[7] !== he || t[8] !== d
          ? ((f = (0, i.jsx)(`g`, { filter: he, children: d })),
            (t[7] = he),
            (t[8] = d),
            (t[9] = f))
          : (f = t[9]);
        let _e = `url(#${a}-filter1_dii_14853_20947)`,
          ve = `url(#${a}-paint1_linear_14853_20947)`,
          p;
        t[10] === ve
          ? (p = t[11])
          : ((p = (0, i.jsx)(`path`, {
              d: `M15.47 7.60889C16.9903 7.60894 17.9699 8.58861 17.97 10.1089V14.6728C17.9698 16.1931 16.9903 17.1727 15.47 17.1728H4.53033C3.01005 17.1728 2.0305 16.1931 2.03033 14.6728V10.1089C2.03046 8.58861 3.01005 7.60889 4.53033 7.60889H15.47Z`,
              fill: ve,
            })),
            (t[10] = ve),
            (t[11] = p));
        let m;
        t[12] !== _e || t[13] !== p
          ? ((m = (0, i.jsx)(`g`, { filter: _e, children: p })),
            (t[12] = _e),
            (t[13] = p),
            (t[14] = m))
          : (m = t[14]);
        let ye = `url(#${a}-eye-gradient)`,
          h;
        t[15] === ye
          ? (h = t[16])
          : ((h = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47656 11.3576C6.47656 10.6014 7.03616 10 7.79243 10C8.54871 10 9.1083 10.6014 9.1083 11.3576V13.0286C9.1083 13.7849 8.54871 14.3862 7.79243 14.3862C7.03616 14.3862 6.47656 13.7849 6.47656 13.0286V11.3576Z`,
              fill: ye,
            })),
            (t[15] = ye),
            (t[16] = h));
        let be = `url(#${a}-eye-gradient)`,
          g;
        t[17] === be
          ? (g = t[18])
          : ((g = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 11.3576C10.8926 10.6014 11.4522 10 12.2084 10C12.9647 10 13.5243 10.6014 13.5243 11.3576V13.0286C13.5243 13.7849 12.9647 14.3862 12.2084 14.3862C11.4522 14.3862 10.8926 13.7849 10.8926 13.0286V11.3576Z`,
              fill: be,
            })),
            (t[17] = be),
            (t[18] = g));
        let xe = `${a}-filter0_i_14853_20947`,
          _,
          Se,
          Ce,
          we,
          Te,
          Ee;
        t[19] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((_ = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Se = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ce = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (we = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (Te = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ee = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[19] = _),
            (t[20] = Se),
            (t[21] = Ce),
            (t[22] = we),
            (t[23] = Te),
            (t[24] = Ee))
          : ((_ = t[19]),
            (Se = t[20]),
            (Ce = t[21]),
            (we = t[22]),
            (Te = t[23]),
            (Ee = t[24]));
        let v;
        t[25] === s.matrix0
          ? (v = t[26])
          : ((v = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[25] = s.matrix0),
            (t[26] = v));
        let y;
        t[27] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20947`,
            })),
            (t[27] = y))
          : (y = t[27]);
        let b;
        t[28] !== xe || t[29] !== v
          ? ((b = (0, i.jsxs)(`filter`, {
              id: xe,
              x: `2.03033`,
              y: `2.82715`,
              width: `15.9393`,
              height: `8.46997`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [_, Se, Ce, we, Te, Ee, v, y],
            })),
            (t[28] = xe),
            (t[29] = v),
            (t[30] = b))
          : (b = t[30]);
        let De = `${a}-filter1_dii_14853_20947`,
          x,
          S,
          C,
          w,
          T;
        t[31] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (S = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (C = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (w = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (T = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (t[31] = x),
            (t[32] = S),
            (t[33] = C),
            (t[34] = w),
            (t[35] = T))
          : ((x = t[31]), (S = t[32]), (C = t[33]), (w = t[34]), (T = t[35]));
        let E;
        t[36] === oe
          ? (E = t[37])
          : ((E = (0, i.jsx)(`feColorMatrix`, { type: `matrix`, values: oe })),
            (t[36] = oe),
            (t[37] = E));
        let Oe, ke, D, O, k, A;
        t[38] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Oe = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20947`,
            })),
            (ke = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20947`,
              result: `shape`,
            })),
            (D = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (O = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (k = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (A = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[38] = Oe),
            (t[39] = ke),
            (t[40] = D),
            (t[41] = O),
            (t[42] = k),
            (t[43] = A))
          : ((Oe = t[38]),
            (ke = t[39]),
            (D = t[40]),
            (O = t[41]),
            (k = t[42]),
            (A = t[43]));
        let j;
        t[44] === se
          ? (j = t[45])
          : ((j = (0, i.jsx)(`feColorMatrix`, { type: `matrix`, values: se })),
            (t[44] = se),
            (t[45] = j));
        let M, N, P, F, I;
        t[46] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((M = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20947`,
            })),
            (N = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (P = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (F = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (I = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[46] = M),
            (t[47] = N),
            (t[48] = P),
            (t[49] = F),
            (t[50] = I))
          : ((M = t[46]), (N = t[47]), (P = t[48]), (F = t[49]), (I = t[50]));
        let L;
        t[51] === ce
          ? (L = t[52])
          : ((L = (0, i.jsx)(`feColorMatrix`, { type: `matrix`, values: ce })),
            (t[51] = ce),
            (t[52] = L));
        let R;
        t[53] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((R = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect2_innerShadow_14853_20947`,
              result: `effect3_innerShadow_14853_20947`,
            })),
            (t[53] = R))
          : (R = t[53]);
        let z;
        t[54] !== De || t[55] !== E || t[56] !== j || t[57] !== L
          ? ((z = (0, i.jsxs)(`filter`, {
              id: De,
              x: `1.03033`,
              y: `6.10889`,
              width: `17.9396`,
              height: `11.564`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                x,
                S,
                C,
                w,
                T,
                E,
                Oe,
                ke,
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
              ],
            })),
            (t[54] = De),
            (t[55] = E),
            (t[56] = j),
            (t[57] = L),
            (t[58] = z))
          : (z = t[58]);
        let Ae = `${a}-paint0_linear_14853_20947`,
          B;
        t[59] === s.color0
          ? (B = t[60])
          : ((B = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[59] = s.color0),
            (t[60] = B));
        let V;
        t[61] !== me || t[62] !== de || t[63] !== s.color1
          ? ((V =
              me && (0, i.jsx)(`stop`, { offset: de, stopColor: s.color1 })),
            (t[61] = me),
            (t[62] = de),
            (t[63] = s.color1),
            (t[64] = V))
          : (V = t[64]);
        let H;
        t[65] !== fe || t[66] !== s.color2
          ? ((H = (0, i.jsx)(`stop`, { offset: fe, stopColor: s.color2 })),
            (t[65] = fe),
            (t[66] = s.color2),
            (t[67] = H))
          : (H = t[67]);
        let U;
        t[68] !== Ae ||
        t[69] !== B ||
        t[70] !== V ||
        t[71] !== H ||
        t[72] !== le ||
        t[73] !== ue
          ? ((U = (0, i.jsxs)(`linearGradient`, {
              id: Ae,
              x1: `10`,
              y1: le,
              x2: `10`,
              y2: ue,
              gradientUnits: `userSpaceOnUse`,
              children: [B, V, H],
            })),
            (t[68] = Ae),
            (t[69] = B),
            (t[70] = V),
            (t[71] = H),
            (t[72] = le),
            (t[73] = ue),
            (t[74] = U))
          : (U = t[74]);
        let W = `${a}-paint1_linear_14853_20947`,
          G;
        t[75] === s.color3
          ? (G = t[76])
          : ((G = (0, i.jsx)(`stop`, { stopColor: s.color3 })),
            (t[75] = s.color3),
            (t[76] = G));
        let K;
        t[77] === s.color4
          ? (K = t[78])
          : ((K = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color4 })),
            (t[77] = s.color4),
            (t[78] = K));
        let q;
        t[79] !== W || t[80] !== G || t[81] !== K
          ? ((q = (0, i.jsxs)(`linearGradient`, {
              id: W,
              x1: `10.0002`,
              y1: `7.60889`,
              x2: `10.0002`,
              y2: `16.8575`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (t[79] = W),
            (t[80] = G),
            (t[81] = K),
            (t[82] = q))
          : (q = t[82]);
        let J = `${a}-eye-gradient`,
          Y,
          X;
        t[83] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (X = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[83] = Y),
            (t[84] = X))
          : ((Y = t[83]), (X = t[84]));
        let Z;
        t[85] === J
          ? (Z = t[86])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: J,
              x1: `0`,
              y1: `10`,
              x2: `0`,
              y2: `14.3862`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (t[85] = J),
            (t[86] = Z));
        let Q;
        t[87] !== b || t[88] !== z || t[89] !== U || t[90] !== q || t[91] !== Z
          ? ((Q = (0, i.jsxs)(`defs`, { children: [b, z, U, q, Z] })),
            (t[87] = b),
            (t[88] = z),
            (t[89] = U),
            (t[90] = q),
            (t[91] = Z),
            (t[92] = Q))
          : (Q = t[92]);
        let $;
        return (
          t[93] !== r ||
          t[94] !== h ||
          t[95] !== g ||
          t[96] !== f ||
          t[97] !== Q ||
          t[98] !== m
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [f, m, h, g, Q],
              })),
              (t[93] = r),
              (t[94] = h),
              (t[95] = g),
              (t[96] = f),
              (t[97] = Q),
              (t[98] = m),
              (t[99] = $))
            : ($ = t[99]),
          $
        );
      }));
  }))();
}
export { s as n, c as r, o as t };
//# sourceMappingURL=Pocket-15edcb6ccc39.js.map
