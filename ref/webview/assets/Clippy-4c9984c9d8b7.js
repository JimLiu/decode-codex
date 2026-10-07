import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var ee, te, i, a, ne, o, s;
function re() {
  return (re = e(() => {
    ((ee = r()),
      (te = t()),
      (i = n()),
      (a = {
        default: {
          color0: `#FFB455`,
          color1: `#FF9C2C`,
          color2: `#FF9355`,
          color3: `#FF842C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.462684 0 0 0 0 0.295978 0 0 0 0 0.0625885 0 0 0 0.45 0`,
          matrix3: `0 0 0 0 0.220459 0 0 0 0 0.0115885 0 0 0 0 0.0115885 0 0 0 0.1 0`,
        },
        red: {
          color0: `#F5A18D`,
          color1: `#DC7157`,
          color2: `#DB7158`,
          color3: `#A93A20`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.265381 0 0 0 0 0.0592233 0 0 0 0 0.0592233 0 0 0 0.45 0`,
          matrix3: `0 0 0 0 0.220459 0 0 0 0 0.0115885 0 0 0 0 0.0115885 0 0 0 0.1 0`,
        },
        yellow: {
          color0: `#FFE742`,
          color1: `#FFCD0F`,
          color2: `#FFD342`,
          color3: `#FFB236`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.941176 0 0 0 0 0.815686 0 0 0 0 0.705882 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix3: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        green: {
          color0: `#A9E597`,
          color1: `#7DCC60`,
          color2: `#98D189`,
          color3: `#1DBA1D`,
          matrix0: `0 0 0 0 0.998792 0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.556505 0 0 0 0 0.928522 0 0 0 0 0.801513 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0 0 0 0 0 0.173471 0 0 0 0 0.127238 0 0 0 0.45 0`,
          matrix3: `0 0 0 0 0 0 0 0 0 0.128467 0 0 0 0 0.091294 0 0 0 0.1 0`,
        },
        blue: {
          color0: `#89BDFF`,
          color1: `#3A94FF`,
          color2: `#3994FF`,
          color3: `#0062C0`,
          matrix0: `0 0 0 0 0.999699 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.737753 0 0 0 0 0.85223 0 0 0 0 1 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0 0 0 0 0 0.138445 0 0 0 0 0.300734 0 0 0 0.45 0`,
          matrix3: `0 0 0 0 0 0 0 0 0 0.100269 0 0 0 0 0.230861 0 0 0 0.1 0`,
        },
        purple: {
          color0: `#BEA7F4`,
          color1: `#B093EC`,
          color2: `#B58DFF`,
          color3: `#9B71DA`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.764598 0 0 0 0 0.854589 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.17977 0 0 0 0 0.026843 0 0 0 0 0.352609 0 0 0 0.45 0`,
          matrix3: `0 0 0 0 0.137268 0 0 0 0 0 0 0 0 0 0.286732 0 0 0 0.1 0`,
        },
        pink: {
          color0: `#FF92C0`,
          color1: `#E8589C`,
          color2: `#FF8EC2`,
          color3: `#CE2573`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.999799 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.764598 0 0 0 0 0.854589 0 0 0 0.5 0`,
          matrix2: `0 0 0 0 0.371056 0 0 0 0 0.000752593 0 0 0 0 0.207065 0 0 0 0.45 0`,
          matrix3: `0 0 0 0 0.214529 0 0 0 0 0 0 0 0 0 0.114667 0 0 0 0.1 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(136),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          re = `url(#${a}-clip0_11149_88473)`,
          ie = `url(#${a}-filter0_ii_11149_88473)`,
          c = `url(#${a}-paint0_linear_11149_88473)`,
          l;
        t[5] === c
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M38.5 8.74988C43.6591 8.7499 47.8328 12.9238 47.833 18.0829V41.4169C47.8328 46.576 43.6591 50.7499 38.5 50.7499H17.5C12.3408 50.7499 8.16717 46.576 8.16699 41.4169V18.0829C8.16717 12.9238 12.3408 8.74988 17.5 8.74988H38.5ZM17.5 13.4169C14.9076 13.4169 12.8332 15.4905 12.833 18.0829V41.4169C12.8331 44.0093 14.9075 46.0829 17.5 46.0829H38.5C41.0925 46.0829 43.1669 44.0093 43.167 41.4169V18.0829C43.1668 15.4905 41.0925 13.4169 38.5 13.4169H17.5Z`,
              fill: c,
            })),
            (t[5] = c),
            (t[6] = l));
        let u;
        t[7] !== ie || t[8] !== l
          ? ((u = (0, i.jsx)(`g`, { filter: ie, children: l })),
            (t[7] = ie),
            (t[8] = l),
            (t[9] = u))
          : (u = t[9]);
        let ae = `url(#${a}-filter1_dii_11149_88473)`,
          d = `url(#${a}-paint1_linear_11149_88473)`,
          f;
        t[10] === d
          ? (f = t[11])
          : ((f = (0, i.jsx)(`path`, {
              d: `M33.8838 5.24988C36.7538 5.25008 38.6298 7.15176 38.6299 10.0477V13.3905C38.6299 13.3993 38.629 13.4081 38.6289 13.4169H17.3711C17.371 13.4081 17.3701 13.3993 17.3701 13.3905L17.3701 10.0477C17.3702 7.1516 19.2727 5.24988 22.1689 5.24988H33.8838Z`,
              fill: d,
            })),
            (t[10] = d),
            (t[11] = f));
        let p;
        t[12] !== ae || t[13] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: ae, children: f })),
            (t[12] = ae),
            (t[13] = f),
            (t[14] = p))
          : (p = t[14]);
        let oe = `url(#${a}-filter2_i_11149_88473)`,
          m = `url(#${a}-paint2_linear_11149_88473)`,
          h;
        t[15] === m
          ? (h = t[16])
          : ((h = (0, i.jsx)(`path`, {
              d: `M43.1668 41.4166C43.1668 44.0092 41.0928 46.0833 38.5002 46.0833H17.5002C14.9076 46.0833 12.8335 44.0092 12.8335 41.4166V18.0833C12.8335 15.4907 14.9076 13.4166 17.5002 13.4166H38.5002C41.0928 13.4166 43.1668 15.4907 43.1668 18.0833V41.4166Z`,
              fill: m,
            })),
            (t[15] = m),
            (t[16] = h));
        let g;
        t[17] !== oe || t[18] !== h
          ? ((g = (0, i.jsx)(`g`, { filter: oe, children: h })),
            (t[17] = oe),
            (t[18] = h),
            (t[19] = g))
          : (g = t[19]);
        let _ = `url(#${a}-paint3_linear_11149_88473)`,
          v;
        t[20] === _
          ? (v = t[21])
          : ((v = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M18.1379 27.4642C18.1379 25.4681 19.8562 23.7499 21.8522 23.7499C23.8483 23.7499 25.5665 25.4681 25.5665 27.4642V32.0356C25.5665 34.0317 23.8483 35.7499 21.8522 35.7499C19.8562 35.7499 18.1379 34.0317 18.1379 32.0356V27.4642Z`,
              fill: _,
            })),
            (t[20] = _),
            (t[21] = v));
        let y = `url(#${a}-paint4_linear_11149_88473)`,
          b;
        t[22] === y
          ? (b = t[23])
          : ((b = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.7043 27.4642C30.7043 25.4681 32.4226 23.7499 34.4186 23.7499C36.4147 23.7499 38.1329 25.4681 38.1329 27.4642V32.0356C38.1329 34.0317 36.4147 35.7499 34.4186 35.7499C32.4226 35.7499 30.7043 34.0317 30.7043 32.0356V27.4642Z`,
              fill: y,
            })),
            (t[22] = y),
            (t[23] = b));
        let x, S;
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `21.8521`,
              cy: `27.4697`,
              rx: `1.66743`,
              ry: `1.66744`,
              fill: `#D9D9D9`,
            })),
            (S = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `34.3896`,
              cy: `27.4696`,
              rx: `1.66743`,
              ry: `1.66744`,
              fill: `#D9D9D9`,
            })),
            (t[24] = x),
            (t[25] = S))
          : ((x = t[24]), (S = t[25]));
        let C;
        t[26] !== p ||
        t[27] !== g ||
        t[28] !== v ||
        t[29] !== b ||
        t[30] !== re ||
        t[31] !== u
          ? ((C = (0, i.jsxs)(`g`, {
              clipPath: re,
              children: [u, p, g, v, b, x, S],
            })),
            (t[26] = p),
            (t[27] = g),
            (t[28] = v),
            (t[29] = b),
            (t[30] = re),
            (t[31] = u),
            (t[32] = C))
          : (C = t[32]);
        let se = `${a}-filter0_ii_11149_88473`,
          ce,
          le,
          w,
          ue,
          de,
          fe;
        t[33] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ce = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (le = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (w = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ue = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (de = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[33] = ce),
            (t[34] = le),
            (t[35] = w),
            (t[36] = ue),
            (t[37] = de),
            (t[38] = fe))
          : ((ce = t[33]),
            (le = t[34]),
            (w = t[35]),
            (ue = t[36]),
            (de = t[37]),
            (fe = t[38]));
        let T;
        t[39] === s.matrix0
          ? (T = t[40])
          : ((T = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[39] = s.matrix0),
            (t[40] = T));
        let pe, E, me, D, he;
        t[41] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88473`,
            })),
            (E = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (me = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (D = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (he = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[41] = pe),
            (t[42] = E),
            (t[43] = me),
            (t[44] = D),
            (t[45] = he))
          : ((pe = t[41]),
            (E = t[42]),
            (me = t[43]),
            (D = t[44]),
            (he = t[45]));
        let O;
        t[46] === s.matrix1
          ? (O = t[47])
          : ((O = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[46] = s.matrix1),
            (t[47] = O));
        let ge;
        t[48] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ge = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11149_88473`,
              result: `effect2_innerShadow_11149_88473`,
            })),
            (t[48] = ge))
          : (ge = t[48]);
        let k;
        t[49] !== se || t[50] !== T || t[51] !== O
          ? ((k = (0, i.jsxs)(`filter`, {
              id: se,
              x: `8.16699`,
              y: `7.74988`,
              width: `39.666`,
              height: `44`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ce, le, w, ue, de, fe, T, pe, E, me, D, he, O, ge],
            })),
            (t[49] = se),
            (t[50] = T),
            (t[51] = O),
            (t[52] = k))
          : (k = t[52]);
        let _e = `${a}-filter1_dii_11149_88473`,
          ve,
          A,
          j,
          M,
          N;
        t[53] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ve = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (A = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (M = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (N = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (t[53] = ve),
            (t[54] = A),
            (t[55] = j),
            (t[56] = M),
            (t[57] = N))
          : ((ve = t[53]), (A = t[54]), (j = t[55]), (M = t[56]), (N = t[57]));
        let P;
        t[58] === s.matrix2
          ? (P = t[59])
          : ((P = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix2,
            })),
            (t[58] = s.matrix2),
            (t[59] = P));
        let F, ye, I, be, xe, Se;
        t[60] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((F = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11149_88473`,
            })),
            (ye = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11149_88473`,
              result: `shape`,
            })),
            (I = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (be = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (xe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Se = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[60] = F),
            (t[61] = ye),
            (t[62] = I),
            (t[63] = be),
            (t[64] = xe),
            (t[65] = Se))
          : ((F = t[60]),
            (ye = t[61]),
            (I = t[62]),
            (be = t[63]),
            (xe = t[64]),
            (Se = t[65]));
        let L;
        t[66] === s.matrix0
          ? (L = t[67])
          : ((L = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[66] = s.matrix0),
            (t[67] = L));
        let Ce, R, we, z, Te;
        t[68] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ce = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11149_88473`,
            })),
            (R = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (we = (0, i.jsx)(`feOffset`, { dx: `-2`, dy: `-1` })),
            (z = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Te = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[68] = Ce),
            (t[69] = R),
            (t[70] = we),
            (t[71] = z),
            (t[72] = Te))
          : ((Ce = t[68]),
            (R = t[69]),
            (we = t[70]),
            (z = t[71]),
            (Te = t[72]));
        let B;
        t[73] === s.matrix3
          ? (B = t[74])
          : ((B = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix3,
            })),
            (t[73] = s.matrix3),
            (t[74] = B));
        let Ee;
        t[75] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ee = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11149_88473`,
              result: `effect3_innerShadow_11149_88473`,
            })),
            (t[75] = Ee))
          : (Ee = t[75]);
        let V;
        t[76] !== _e || t[77] !== P || t[78] !== L || t[79] !== B
          ? ((V = (0, i.jsxs)(`filter`, {
              id: _e,
              x: `15.3701`,
              y: `4.24988`,
              width: `24.2598`,
              height: `11.167`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                ve,
                A,
                j,
                M,
                N,
                P,
                F,
                ye,
                I,
                be,
                xe,
                Se,
                L,
                Ce,
                R,
                we,
                z,
                Te,
                B,
                Ee,
              ],
            })),
            (t[76] = _e),
            (t[77] = P),
            (t[78] = L),
            (t[79] = B),
            (t[80] = V))
          : (V = t[80]);
        let De = `${a}-filter2_i_11149_88473`,
          Oe,
          ke,
          Ae,
          je,
          H,
          Me,
          U,
          W;
        t[81] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Oe = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ke = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ae = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (je = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (H = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Me = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (U = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.976732 0 0 0 0 0.943697 0 0 0 0 0.86937 0 0 0 0.5 0`,
            })),
            (W = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88473`,
            })),
            (t[81] = Oe),
            (t[82] = ke),
            (t[83] = Ae),
            (t[84] = je),
            (t[85] = H),
            (t[86] = Me),
            (t[87] = U),
            (t[88] = W))
          : ((Oe = t[81]),
            (ke = t[82]),
            (Ae = t[83]),
            (je = t[84]),
            (H = t[85]),
            (Me = t[86]),
            (U = t[87]),
            (W = t[88]));
        let G;
        t[89] === De
          ? (G = t[90])
          : ((G = (0, i.jsxs)(`filter`, {
              id: De,
              x: `12.8335`,
              y: `11.4166`,
              width: `30.3334`,
              height: `34.6666`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Oe, ke, Ae, je, H, Me, U, W],
            })),
            (t[89] = De),
            (t[90] = G));
        let Ne = `${a}-paint0_linear_11149_88473`,
          K;
        t[91] === s.color0
          ? (K = t[92])
          : ((K = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[91] = s.color0),
            (t[92] = K));
        let q;
        t[93] === s.color1
          ? (q = t[94])
          : ((q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[93] = s.color1),
            (t[94] = q));
        let J;
        t[95] !== Ne || t[96] !== K || t[97] !== q
          ? ((J = (0, i.jsxs)(`linearGradient`, {
              id: Ne,
              x1: `28`,
              y1: `8.75044`,
              x2: `28`,
              y2: `49.3649`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (t[95] = Ne),
            (t[96] = K),
            (t[97] = q),
            (t[98] = J))
          : (J = t[98]);
        let Pe = `${a}-paint1_linear_11149_88473`,
          Y;
        t[99] === s.color2
          ? (Y = t[100])
          : ((Y = (0, i.jsx)(`stop`, { stopColor: s.color2 })),
            (t[99] = s.color2),
            (t[100] = Y));
        let X;
        t[101] === s.color3
          ? (X = t[102])
          : ((X = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color3 })),
            (t[101] = s.color3),
            (t[102] = X));
        let Z;
        t[103] !== Pe || t[104] !== Y || t[105] !== X
          ? ((Z = (0, i.jsxs)(`linearGradient`, {
              id: Pe,
              x1: `28`,
              y1: `5.24988`,
              x2: `28`,
              y2: `13.1476`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (t[103] = Pe),
            (t[104] = Y),
            (t[105] = X),
            (t[106] = Z))
          : (Z = t[106]);
        let Fe = `${a}-paint2_linear_11149_88473`,
          Ie,
          Le;
        t[107] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ie = (0, i.jsx)(`stop`, { stopColor: `#FFFBFB` })),
            (Le = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#FFF9F9` })),
            (t[107] = Ie),
            (t[108] = Le))
          : ((Ie = t[107]), (Le = t[108]));
        let Q;
        t[109] === Fe
          ? (Q = t[110])
          : ((Q = (0, i.jsxs)(`linearGradient`, {
              id: Fe,
              x1: `28.0002`,
              y1: `23.734`,
              x2: `28.0002`,
              y2: `45.43`,
              gradientUnits: `userSpaceOnUse`,
              children: [Ie, Le],
            })),
            (t[109] = Fe),
            (t[110] = Q));
        let $ = `${a}-paint3_linear_11149_88473`,
          Re,
          ze;
        t[111] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Re = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (ze = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[111] = Re),
            (t[112] = ze))
          : ((Re = t[111]), (ze = t[112]));
        let Be;
        t[113] === $
          ? (Be = t[114])
          : ((Be = (0, i.jsxs)(`linearGradient`, {
              id: $,
              x1: `21.8522`,
              y1: `23.7499`,
              x2: `21.8522`,
              y2: `35.7499`,
              gradientUnits: `userSpaceOnUse`,
              children: [Re, ze],
            })),
            (t[113] = $),
            (t[114] = Be));
        let Ve = `${a}-paint4_linear_11149_88473`,
          He,
          Ue;
        t[115] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((He = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Ue = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[115] = He),
            (t[116] = Ue))
          : ((He = t[115]), (Ue = t[116]));
        let We;
        t[117] === Ve
          ? (We = t[118])
          : ((We = (0, i.jsxs)(`linearGradient`, {
              id: Ve,
              x1: `34.4186`,
              y1: `23.7499`,
              x2: `34.4186`,
              y2: `35.7499`,
              gradientUnits: `userSpaceOnUse`,
              children: [He, Ue],
            })),
            (t[117] = Ve),
            (t[118] = We));
        let Ge = `${a}-clip0_11149_88473`,
          Ke;
        t[119] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ke = (0, i.jsx)(`path`, { d: `M0 0H56V56H0V0Z` })), (t[119] = Ke))
          : (Ke = t[119]);
        let qe;
        t[120] === Ge
          ? (qe = t[121])
          : ((qe = (0, i.jsx)(`clipPath`, { id: Ge, children: Ke })),
            (t[120] = Ge),
            (t[121] = qe));
        let Je;
        t[122] !== k ||
        t[123] !== V ||
        t[124] !== G ||
        t[125] !== J ||
        t[126] !== Z ||
        t[127] !== Q ||
        t[128] !== Be ||
        t[129] !== We ||
        t[130] !== qe
          ? ((Je = (0, i.jsxs)(`defs`, {
              children: [k, V, G, J, Z, Q, Be, We, qe],
            })),
            (t[122] = k),
            (t[123] = V),
            (t[124] = G),
            (t[125] = J),
            (t[126] = Z),
            (t[127] = Q),
            (t[128] = Be),
            (t[129] = We),
            (t[130] = qe),
            (t[131] = Je))
          : (Je = t[131]);
        let Ye;
        return (
          t[132] !== r || t[133] !== C || t[134] !== Je
            ? ((Ye = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [C, Je],
              })),
              (t[132] = r),
              (t[133] = C),
              (t[134] = Je),
              (t[135] = Ye))
            : (Ye = t[135]),
          Ye
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(122),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          re = `url(#${a}-filter0_ii_14853_21064)`,
          ie = `url(#${a}-paint0_linear_14853_21064)`,
          c;
        t[5] === ie
          ? (c = t[6])
          : ((c = (0, i.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M13.75 3.125C15.5925 3.12501 17.0831 4.61568 17.0832 6.45822V14.7918C17.0831 16.6343 15.5925 18.125 13.75 18.125H6.24997C4.40741 18.125 2.91681 16.6343 2.91675 14.7918V6.45822C2.91681 4.61568 4.40741 3.125 6.24997 3.125H13.75ZM6.24997 4.79178C5.32409 4.79179 4.58326 5.53236 4.58318 6.45822V14.7918C4.58323 15.7177 5.32408 16.4582 6.24997 16.4582H13.75C14.6759 16.4582 15.4167 15.7177 15.4167 14.7918V6.45822C15.4167 5.53236 14.6758 4.79178 13.75 4.79178H6.24997Z`,
              fill: ie,
            })),
            (t[5] = ie),
            (t[6] = c));
        let l;
        t[7] !== re || t[8] !== c
          ? ((l = (0, i.jsx)(`g`, { filter: re, children: c })),
            (t[7] = re),
            (t[8] = c),
            (t[9] = l))
          : (l = t[9]);
        let u = `url(#${a}-filter1_dii_14853_21064)`,
          ae = `url(#${a}-paint1_linear_14853_21064)`,
          d;
        t[10] === ae
          ? (d = t[11])
          : ((d = (0, i.jsx)(`path`, {
              d: `M12.1014 1.875C13.1264 1.87507 13.7963 2.55424 13.7964 3.58852V4.78237C13.7964 4.7855 13.7961 4.78866 13.796 4.79178H6.20396C6.20394 4.78866 6.20361 4.7855 6.20361 4.78237L6.20361 3.58852C6.20366 2.55419 6.88312 1.875 7.91748 1.875H12.1014Z`,
              fill: ae,
            })),
            (t[10] = ae),
            (t[11] = d));
        let f;
        t[12] !== u || t[13] !== d
          ? ((f = (0, i.jsx)(`g`, { filter: u, children: d })),
            (t[12] = u),
            (t[13] = d),
            (t[14] = f))
          : (f = t[14]);
        let p = `url(#${a}-filter2_i_14853_21064)`,
          oe = `url(#${a}-paint2_linear_14853_21064)`,
          m;
        t[15] === oe
          ? (m = t[16])
          : ((m = (0, i.jsx)(`path`, {
              d: `M15.4167 14.7917C15.4167 15.7177 14.676 16.4584 13.75 16.4584H6.25004C5.32411 16.4584 4.58337 15.7177 4.58337 14.7917V6.45841C4.58337 5.53249 5.32411 4.79175 6.25004 4.79175H13.75C14.676 4.79175 15.4167 5.53249 15.4167 6.45841V14.7917Z`,
              fill: oe,
            })),
            (t[15] = oe),
            (t[16] = m));
        let h;
        t[17] !== p || t[18] !== m
          ? ((h = (0, i.jsx)(`g`, { filter: p, children: m })),
            (t[17] = p),
            (t[18] = m),
            (t[19] = h))
          : (h = t[19]);
        let g = `url(#${a}-eye-gradient)`,
          _;
        t[20] === g
          ? (_ = t[21])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47656 9.78977C6.47656 9.0335 7.03616 8.43213 7.79243 8.43213C8.54871 8.43213 9.1083 9.0335 9.1083 9.78977V11.4607C9.1083 12.217 8.54871 12.8184 7.79243 12.8184C7.03616 12.8184 6.47656 12.217 6.47656 11.4607V9.78977Z`,
              fill: g,
            })),
            (t[20] = g),
            (t[21] = _));
        let v = `url(#${a}-eye-gradient)`,
          y;
        t[22] === v
          ? (y = t[23])
          : ((y = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 9.78977C10.8926 9.0335 11.4522 8.43213 12.2084 8.43213C12.9647 8.43213 13.5243 9.0335 13.5243 9.78977V11.4607C13.5243 12.217 12.9647 12.8184 12.2084 12.8184C11.4522 12.8184 10.8926 12.217 10.8926 11.4607V9.78977Z`,
              fill: v,
            })),
            (t[22] = v),
            (t[23] = y));
        let b = `${a}-filter0_ii_14853_21064`,
          x,
          S,
          C,
          se,
          ce,
          le;
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (S = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (C = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (se = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (ce = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (le = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[24] = x),
            (t[25] = S),
            (t[26] = C),
            (t[27] = se),
            (t[28] = ce),
            (t[29] = le))
          : ((x = t[24]),
            (S = t[25]),
            (C = t[26]),
            (se = t[27]),
            (ce = t[28]),
            (le = t[29]));
        let w;
        t[30] === s.matrix0
          ? (w = t[31])
          : ((w = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[30] = s.matrix0),
            (t[31] = w));
        let ue, de, fe, T, pe;
        t[32] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ue = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21064`,
            })),
            (de = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (fe = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (T = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (pe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[32] = ue),
            (t[33] = de),
            (t[34] = fe),
            (t[35] = T),
            (t[36] = pe))
          : ((ue = t[32]),
            (de = t[33]),
            (fe = t[34]),
            (T = t[35]),
            (pe = t[36]));
        let E;
        t[37] === s.matrix1
          ? (E = t[38])
          : ((E = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[37] = s.matrix1),
            (t[38] = E));
        let me;
        t[39] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((me = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21064`,
              result: `effect2_innerShadow_14853_21064`,
            })),
            (t[39] = me))
          : (me = t[39]);
        let D;
        t[40] !== b || t[41] !== w || t[42] !== E
          ? ((D = (0, i.jsxs)(`filter`, {
              id: b,
              x: `2.91675`,
              y: `2.625`,
              width: `14.1664`,
              height: `16`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [x, S, C, se, ce, le, w, ue, de, fe, T, pe, E, me],
            })),
            (t[40] = b),
            (t[41] = w),
            (t[42] = E),
            (t[43] = D))
          : (D = t[43]);
        let he = `${a}-filter1_dii_14853_21064`,
          O,
          ge,
          k,
          _e,
          ve;
        t[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((O = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ge = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (k = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (_e = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ve = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (t[44] = O),
            (t[45] = ge),
            (t[46] = k),
            (t[47] = _e),
            (t[48] = ve))
          : ((O = t[44]),
            (ge = t[45]),
            (k = t[46]),
            (_e = t[47]),
            (ve = t[48]));
        let A;
        t[49] === s.matrix2
          ? (A = t[50])
          : ((A = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix2,
            })),
            (t[49] = s.matrix2),
            (t[50] = A));
        let j, M, N, P, F, ye;
        t[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((j = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_21064`,
            })),
            (M = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_21064`,
              result: `shape`,
            })),
            (N = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (P = (0, i.jsx)(`feOffset`, { dy: `0.5` })),
            (F = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ye = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[51] = j),
            (t[52] = M),
            (t[53] = N),
            (t[54] = P),
            (t[55] = F),
            (t[56] = ye))
          : ((j = t[51]),
            (M = t[52]),
            (N = t[53]),
            (P = t[54]),
            (F = t[55]),
            (ye = t[56]));
        let I;
        t[57] === s.matrix0
          ? (I = t[58])
          : ((I = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[57] = s.matrix0),
            (t[58] = I));
        let be, xe, Se, L, Ce;
        t[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_21064`,
            })),
            (xe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Se = (0, i.jsx)(`feOffset`, { dx: `-1`, dy: `-0.5` })),
            (L = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ce = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[59] = be),
            (t[60] = xe),
            (t[61] = Se),
            (t[62] = L),
            (t[63] = Ce))
          : ((be = t[59]),
            (xe = t[60]),
            (Se = t[61]),
            (L = t[62]),
            (Ce = t[63]));
        let R;
        t[64] === s.matrix3
          ? (R = t[65])
          : ((R = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix3,
            })),
            (t[64] = s.matrix3),
            (t[65] = R));
        let we;
        t[66] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((we = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_21064`,
              result: `effect3_innerShadow_14853_21064`,
            })),
            (t[66] = we))
          : (we = t[66]);
        let z;
        t[67] !== he || t[68] !== A || t[69] !== I || t[70] !== R
          ? ((z = (0, i.jsxs)(`filter`, {
              id: he,
              x: `5.20361`,
              y: `1.375`,
              width: `9.59277`,
              height: `4.91675`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                O,
                ge,
                k,
                _e,
                ve,
                A,
                j,
                M,
                N,
                P,
                F,
                ye,
                I,
                be,
                xe,
                Se,
                L,
                Ce,
                R,
                we,
              ],
            })),
            (t[67] = he),
            (t[68] = A),
            (t[69] = I),
            (t[70] = R),
            (t[71] = z))
          : (z = t[71]);
        let Te = `${a}-filter2_i_14853_21064`,
          B,
          Ee,
          V,
          De,
          Oe,
          ke,
          Ae,
          je;
        t[72] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ee = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (V = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (De = (0, i.jsx)(`feOffset`, { dy: `-0.5` })),
            (Oe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ke = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ae = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.976732 0 0 0 0 0.943697 0 0 0 0 0.86937 0 0 0 0.5 0`,
            })),
            (je = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21064`,
            })),
            (t[72] = B),
            (t[73] = Ee),
            (t[74] = V),
            (t[75] = De),
            (t[76] = Oe),
            (t[77] = ke),
            (t[78] = Ae),
            (t[79] = je))
          : ((B = t[72]),
            (Ee = t[73]),
            (V = t[74]),
            (De = t[75]),
            (Oe = t[76]),
            (ke = t[77]),
            (Ae = t[78]),
            (je = t[79]));
        let H;
        t[80] === Te
          ? (H = t[81])
          : ((H = (0, i.jsxs)(`filter`, {
              id: Te,
              x: `4.58337`,
              y: `4.29175`,
              width: `10.8334`,
              height: `12.1667`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [B, Ee, V, De, Oe, ke, Ae, je],
            })),
            (t[80] = Te),
            (t[81] = H));
        let Me = `${a}-paint0_linear_14853_21064`,
          U;
        t[82] === s.color0
          ? (U = t[83])
          : ((U = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[82] = s.color0),
            (t[83] = U));
        let W;
        t[84] === s.color1
          ? (W = t[85])
          : ((W = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[84] = s.color1),
            (t[85] = W));
        let G;
        t[86] !== Me || t[87] !== U || t[88] !== W
          ? ((G = (0, i.jsxs)(`linearGradient`, {
              id: Me,
              x1: `9.99997`,
              y1: `3.1252`,
              x2: `9.99997`,
              y2: `17.6304`,
              gradientUnits: `userSpaceOnUse`,
              children: [U, W],
            })),
            (t[86] = Me),
            (t[87] = U),
            (t[88] = W),
            (t[89] = G))
          : (G = t[89]);
        let Ne = `${a}-paint1_linear_14853_21064`,
          K;
        t[90] === s.color2
          ? (K = t[91])
          : ((K = (0, i.jsx)(`stop`, { stopColor: s.color2 })),
            (t[90] = s.color2),
            (t[91] = K));
        let q;
        t[92] === s.color3
          ? (q = t[93])
          : ((q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color3 })),
            (t[92] = s.color3),
            (t[93] = q));
        let J;
        t[94] !== Ne || t[95] !== K || t[96] !== q
          ? ((J = (0, i.jsxs)(`linearGradient`, {
              id: Ne,
              x1: `10`,
              y1: `1.875`,
              x2: `10`,
              y2: `4.69563`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (t[94] = Ne),
            (t[95] = K),
            (t[96] = q),
            (t[97] = J))
          : (J = t[97]);
        let Pe = `${a}-paint2_linear_14853_21064`,
          Y,
          X;
        t[98] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, i.jsx)(`stop`, { stopColor: `#FFFBFB` })),
            (X = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#FFF9F9` })),
            (t[98] = Y),
            (t[99] = X))
          : ((Y = t[98]), (X = t[99]));
        let Z;
        t[100] === Pe
          ? (Z = t[101])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: Pe,
              x1: `10`,
              y1: `8.47653`,
              x2: `10`,
              y2: `16.2251`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (t[100] = Pe),
            (t[101] = Z));
        let Fe = `${a}-eye-gradient`,
          Ie,
          Le;
        t[102] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ie = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Le = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[102] = Ie),
            (t[103] = Le))
          : ((Ie = t[102]), (Le = t[103]));
        let Q;
        t[104] === Fe
          ? (Q = t[105])
          : ((Q = (0, i.jsxs)(`linearGradient`, {
              id: Fe,
              x1: `0`,
              y1: `8.43213`,
              x2: `0`,
              y2: `12.8184`,
              gradientUnits: `userSpaceOnUse`,
              children: [Ie, Le],
            })),
            (t[104] = Fe),
            (t[105] = Q));
        let $;
        t[106] !== D ||
        t[107] !== z ||
        t[108] !== H ||
        t[109] !== G ||
        t[110] !== J ||
        t[111] !== Z ||
        t[112] !== Q
          ? (($ = (0, i.jsxs)(`defs`, { children: [D, z, H, G, J, Z, Q] })),
            (t[106] = D),
            (t[107] = z),
            (t[108] = H),
            (t[109] = G),
            (t[110] = J),
            (t[111] = Z),
            (t[112] = Q),
            (t[113] = $))
          : ($ = t[113]);
        let Re;
        return (
          t[114] !== r ||
          t[115] !== h ||
          t[116] !== _ ||
          t[117] !== y ||
          t[118] !== l ||
          t[119] !== $ ||
          t[120] !== f
            ? ((Re = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [l, f, h, _, y, $],
              })),
              (t[114] = r),
              (t[115] = h),
              (t[116] = _),
              (t[117] = y),
              (t[118] = l),
              (t[119] = $),
              (t[120] = f),
              (t[121] = Re))
            : (Re = t[121]),
          Re
        );
      }));
  }))();
}
export { s as n, re as r, o as t };
//# sourceMappingURL=Clippy-4c9984c9d8b7.js.map
