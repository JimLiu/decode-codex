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
          color0: `#6CB6FF`,
          color1: `#259AFF`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.172549 0 0 0 0 0.65098 0 0 0 0 1 0 0 0 1 0`,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FF696B`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.960635 0 0 0 0 0.439142 0 0 0 0 0.395093 0 0 0 1 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.946893 0 0 0 0 0.46623 0 0 0 0 0.252893 0 0 0 1 0`,
        },
        yellow: {
          color0: `#F8D64D`,
          color1: `#EFBF13`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 0.998576 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.533763 0 0 0 0 0.000920222 0 0 0 0.25 0`,
        },
        green: {
          color0: `#7BD088`,
          color1: `#53BF69`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.273704 0 0 0 0 0.730406 0 0 0 0 0.376877 0 0 0 1 0`,
        },
        purple: {
          color0: `#C1A7FF`,
          color1: `#B08DFA`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.671236 0 0 0 0 0.524125 0 0 0 0 0.974477 0 0 0 1 0`,
        },
        pink: {
          color0: `#F886B7`,
          color1: `#EE569F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.923395 0 0 0 0 0.43046 0 0 0 0 0.649401 0 0 0 1 0`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(135),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          re = `url(#${a}-filter0_i_11102_3486)`,
          ie = `url(#${a}-paint0_linear_11102_3486)`,
          c;
        t[5] === ie
          ? (c = t[6])
          : ((c = (0, i.jsx)(`circle`, {
              cx: `47.5861`,
              cy: `30.1022`,
              r: `5.49065`,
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
        let ae = `url(#${a}-filter1_i_11102_3486)`,
          oe = `url(#${a}-paint1_linear_11102_3486)`,
          u;
        t[10] === oe
          ? (u = t[11])
          : ((u = (0, i.jsx)(`circle`, {
              cx: `5.49065`,
              cy: `5.49065`,
              r: `5.49065`,
              transform: `matrix(-1 0 0 1 13.4758 24.6116)`,
              fill: oe,
            })),
            (t[10] = oe),
            (t[11] = u));
        let d;
        t[12] !== ae || t[13] !== u
          ? ((d = (0, i.jsx)(`g`, { filter: ae, children: u })),
            (t[12] = ae),
            (t[13] = u),
            (t[14] = d))
          : (d = t[14]);
        let se = `url(#${a}-filter2_ii_11102_3486)`,
          ce = `url(#${a}-paint2_linear_11102_3486)`,
          f;
        t[15] === ce
          ? (f = t[16])
          : ((f = (0, i.jsx)(`path`, {
              d: `M27.9191 4.84241C30.1923 4.84263 32.0353 6.68533 32.0353 8.95862C32.0353 10.6778 30.9805 12.1492 29.4835 12.7653V15.736H26.3536V12.7653C24.8567 12.1492 23.8019 10.6777 23.8019 8.95862C23.8019 6.68519 25.6456 4.84241 27.9191 4.84241Z`,
              fill: ce,
            })),
            (t[15] = ce),
            (t[16] = f));
        let p;
        t[17] !== se || t[18] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: se, children: f })),
            (t[17] = se),
            (t[18] = f),
            (t[19] = p))
          : (p = t[19]);
        let le = `url(#${a}-filter3_ii_11102_3486)`,
          ue = `url(#${a}-paint3_linear_11102_3486)`,
          m;
        t[20] === ue
          ? (m = t[21])
          : ((m = (0, i.jsx)(`path`, {
              d: `M7.11816 36.1811V25.8739C7.11816 20.0652 11.2593 15.9598 17.1626 15.0427C23.5065 14.0818 32.4936 14.0818 38.8375 15.0427C44.7408 15.9598 48.8819 20.0652 48.8819 25.8739V36.1811C48.8819 41.9898 44.7408 46.0952 38.8375 47.0124C32.4936 47.9732 23.5065 47.9732 17.1626 47.0124C11.2593 46.0952 7.11816 41.9898 7.11816 36.1811Z`,
              fill: ue,
            })),
            (t[20] = ue),
            (t[21] = m));
        let h;
        t[22] !== le || t[23] !== m
          ? ((h = (0, i.jsx)(`g`, { filter: le, children: m })),
            (t[22] = le),
            (t[23] = m),
            (t[24] = h))
          : (h = t[24]);
        let de = `url(#${a}-paint4_linear_11102_3486)`,
          g;
        t[25] === de
          ? (g = t[26])
          : ((g = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19.3707 29.0273C19.3707 27.2808 20.8742 25.7773 22.6207 25.7773C24.3673 25.7773 25.8707 27.2808 25.8707 29.0273V33.0273C25.8707 34.7739 24.3673 36.2773 22.6207 36.2773C20.8742 36.2773 19.3707 34.7739 19.3707 33.0273V29.0273Z`,
              fill: de,
            })),
            (t[25] = de),
            (t[26] = g));
        let fe = `url(#${a}-paint5_linear_11102_3486)`,
          _;
        t[27] === fe
          ? (_ = t[28])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.3663 29.0273C30.3663 27.2808 31.8698 25.7773 33.6163 25.7773C35.3629 25.7773 36.8663 27.2808 36.8663 29.0273V33.0273C36.8663 34.7739 35.3629 36.2773 33.6163 36.2773C31.8698 36.2773 30.3663 34.7739 30.3663 33.0273V29.0273Z`,
              fill: fe,
            })),
            (t[27] = fe),
            (t[28] = _));
        let pe, me;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pe = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.6206`,
              cy: `29.0321`,
              rx: `1.459`,
              ry: `1.45901`,
              fill: `#D9D9D9`,
            })),
            (me = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.591`,
              cy: `29.032`,
              rx: `1.459`,
              ry: `1.45901`,
              fill: `#D9D9D9`,
            })),
            (t[29] = pe),
            (t[30] = me))
          : ((pe = t[29]), (me = t[30]));
        let he = `${a}-filter0_i_11102_3486`,
          ge,
          _e,
          ve,
          ye,
          be,
          xe,
          v,
          Se;
        t[31] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ge = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (_e = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ve = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ye = (0, i.jsx)(`feOffset`, { dy: `2` })),
            (be = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.25` })),
            (xe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (v = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (Se = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3486`,
            })),
            (t[31] = ge),
            (t[32] = _e),
            (t[33] = ve),
            (t[34] = ye),
            (t[35] = be),
            (t[36] = xe),
            (t[37] = v),
            (t[38] = Se))
          : ((ge = t[31]),
            (_e = t[32]),
            (ve = t[33]),
            (ye = t[34]),
            (be = t[35]),
            (xe = t[36]),
            (v = t[37]),
            (Se = t[38]));
        let y;
        t[39] === he
          ? (y = t[40])
          : ((y = (0, i.jsxs)(`filter`, {
              id: he,
              x: `42.0955`,
              y: `24.6116`,
              width: `10.9813`,
              height: `12.9813`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ge, _e, ve, ye, be, xe, v, Se],
            })),
            (t[39] = he),
            (t[40] = y));
        let Ce = `${a}-filter1_i_11102_3486`,
          we,
          Te,
          b,
          x,
          S,
          C,
          w,
          Ee;
        t[41] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((we = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Te = (0, i.jsx)(`feBlend`, {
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
            (x = (0, i.jsx)(`feOffset`, { dy: `2` })),
            (S = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.25` })),
            (C = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (w = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (Ee = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3486`,
            })),
            (t[41] = we),
            (t[42] = Te),
            (t[43] = b),
            (t[44] = x),
            (t[45] = S),
            (t[46] = C),
            (t[47] = w),
            (t[48] = Ee))
          : ((we = t[41]),
            (Te = t[42]),
            (b = t[43]),
            (x = t[44]),
            (S = t[45]),
            (C = t[46]),
            (w = t[47]),
            (Ee = t[48]));
        let T;
        t[49] === Ce
          ? (T = t[50])
          : ((T = (0, i.jsxs)(`filter`, {
              id: Ce,
              x: `2.49451`,
              y: `24.6116`,
              width: `10.9813`,
              height: `12.9813`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [we, Te, b, x, S, C, w, Ee],
            })),
            (t[49] = Ce),
            (t[50] = T));
        let De = `${a}-filter2_ii_11102_3486`,
          E,
          D,
          O,
          k,
          A,
          j;
        t[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((E = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (D = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (O = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (k = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (A = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (j = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[51] = E),
            (t[52] = D),
            (t[53] = O),
            (t[54] = k),
            (t[55] = A),
            (t[56] = j))
          : ((E = t[51]),
            (D = t[52]),
            (O = t[53]),
            (k = t[54]),
            (A = t[55]),
            (j = t[56]));
        let M;
        t[57] === s.matrix0
          ? (M = t[58])
          : ((M = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[57] = s.matrix0),
            (t[58] = M));
        let Oe, ke, Ae, N, je;
        t[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Oe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3486`,
            })),
            (ke = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ae = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (N = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (je = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[59] = Oe),
            (t[60] = ke),
            (t[61] = Ae),
            (t[62] = N),
            (t[63] = je))
          : ((Oe = t[59]),
            (ke = t[60]),
            (Ae = t[61]),
            (N = t[62]),
            (je = t[63]));
        let P;
        t[64] === s.matrix1
          ? (P = t[65])
          : ((P = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[64] = s.matrix1),
            (t[65] = P));
        let Me;
        t[66] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Me = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow_11102_3486`,
              result: `effect2_innerShadow_11102_3486`,
            })),
            (t[66] = Me))
          : (Me = t[66]);
        let F;
        t[67] !== De || t[68] !== M || t[69] !== P
          ? ((F = (0, i.jsxs)(`filter`, {
              id: De,
              x: `23.8019`,
              y: `3.84241`,
              width: `8.2334`,
              height: `12.8936`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [E, D, O, k, A, j, M, Oe, ke, Ae, N, je, P, Me],
            })),
            (t[67] = De),
            (t[68] = M),
            (t[69] = P),
            (t[70] = F))
          : (F = t[70]);
        let Ne = `${a}-filter3_ii_11102_3486`,
          Pe,
          Fe,
          Ie,
          Le,
          I,
          Re,
          ze,
          Be,
          Ve,
          He,
          Ue,
          We,
          L,
          Ge;
        t[71] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Pe = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Fe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ie = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Le = (0, i.jsx)(`feOffset`, {})),
            (I = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Re = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ze = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (Be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3486`,
            })),
            (Ve = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (He = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (Ue = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (We = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (L = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.3 0`,
            })),
            (Ge = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3486`,
              result: `effect2_innerShadow_11102_3486`,
            })),
            (t[71] = Pe),
            (t[72] = Fe),
            (t[73] = Ie),
            (t[74] = Le),
            (t[75] = I),
            (t[76] = Re),
            (t[77] = ze),
            (t[78] = Be),
            (t[79] = Ve),
            (t[80] = He),
            (t[81] = Ue),
            (t[82] = We),
            (t[83] = L),
            (t[84] = Ge))
          : ((Pe = t[71]),
            (Fe = t[72]),
            (Ie = t[73]),
            (Le = t[74]),
            (I = t[75]),
            (Re = t[76]),
            (ze = t[77]),
            (Be = t[78]),
            (Ve = t[79]),
            (He = t[80]),
            (Ue = t[81]),
            (We = t[82]),
            (L = t[83]),
            (Ge = t[84]));
        let R;
        t[85] === Ne
          ? (R = t[86])
          : ((R = (0, i.jsxs)(`filter`, {
              id: Ne,
              x: `7.11816`,
              y: `12.322`,
              width: `41.7638`,
              height: `35.411`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Pe, Fe, Ie, Le, I, Re, ze, Be, Ve, He, Ue, We, L, Ge],
            })),
            (t[85] = Ne),
            (t[86] = R));
        let Ke = `${a}-paint0_linear_11102_3486`,
          z,
          qe;
        t[87] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((z = (0, i.jsx)(`stop`, { stopColor: `#B3B8BF` })),
            (qe = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#9095A1` })),
            (t[87] = z),
            (t[88] = qe))
          : ((z = t[87]), (qe = t[88]));
        let B;
        t[89] === Ke
          ? (B = t[90])
          : ((B = (0, i.jsxs)(`linearGradient`, {
              id: Ke,
              x1: `51.2621`,
              y1: `29.9924`,
              x2: `44.634`,
              y2: `29.9924`,
              gradientUnits: `userSpaceOnUse`,
              children: [z, qe],
            })),
            (t[89] = Ke),
            (t[90] = B));
        let Je = `${a}-paint1_linear_11102_3486`,
          V,
          Ye;
        t[91] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((V = (0, i.jsx)(`stop`, { stopColor: `#B3B8BF` })),
            (Ye = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#9095A1` })),
            (t[91] = V),
            (t[92] = Ye))
          : ((V = t[91]), (Ye = t[92]));
        let H;
        t[93] === Je
          ? (H = t[94])
          : ((H = (0, i.jsxs)(`linearGradient`, {
              id: Je,
              x1: `9.16665`,
              y1: `5.38083`,
              x2: `2.53856`,
              y2: `5.38083`,
              gradientUnits: `userSpaceOnUse`,
              children: [V, Ye],
            })),
            (t[93] = Je),
            (t[94] = H));
        let U = `${a}-paint2_linear_11102_3486`,
          W;
        t[95] === s.color0
          ? (W = t[96])
          : ((W = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[95] = s.color0),
            (t[96] = W));
        let G;
        t[97] === s.color1
          ? (G = t[98])
          : ((G = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[97] = s.color1),
            (t[98] = G));
        let K;
        t[99] !== U || t[100] !== W || t[101] !== G
          ? ((K = (0, i.jsxs)(`linearGradient`, {
              id: U,
              x1: `27.9186`,
              y1: `4.52141`,
              x2: `27.9186`,
              y2: `15.925`,
              gradientUnits: `userSpaceOnUse`,
              children: [W, G],
            })),
            (t[99] = U),
            (t[100] = W),
            (t[101] = G),
            (t[102] = K))
          : (K = t[102]);
        let Xe = `${a}-paint3_linear_11102_3486`,
          q,
          Ze;
        t[103] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((q = (0, i.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (Ze = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#E7E6E9` })),
            (t[103] = q),
            (t[104] = Ze))
          : ((q = t[103]), (Ze = t[104]));
        let J;
        t[105] === Xe
          ? (J = t[106])
          : ((J = (0, i.jsxs)(`linearGradient`, {
              id: Xe,
              x1: `28`,
              y1: `14.322`,
              x2: `28`,
              y2: `47.0648`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, Ze],
            })),
            (t[105] = Xe),
            (t[106] = J));
        let Qe = `${a}-paint4_linear_11102_3486`,
          Y,
          $e;
        t[107] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            ($e = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[107] = Y),
            (t[108] = $e))
          : ((Y = t[107]), ($e = t[108]));
        let X;
        t[109] === Qe
          ? (X = t[110])
          : ((X = (0, i.jsxs)(`linearGradient`, {
              id: Qe,
              x1: `22.6207`,
              y1: `25.7773`,
              x2: `22.6207`,
              y2: `36.2773`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, $e],
            })),
            (t[109] = Qe),
            (t[110] = X));
        let et = `${a}-paint5_linear_11102_3486`,
          Z,
          Q;
        t[111] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[111] = Z),
            (t[112] = Q))
          : ((Z = t[111]), (Q = t[112]));
        let $;
        t[113] === et
          ? ($ = t[114])
          : (($ = (0, i.jsxs)(`linearGradient`, {
              id: et,
              x1: `33.6163`,
              y1: `25.7773`,
              x2: `33.6163`,
              y2: `36.2773`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (t[113] = et),
            (t[114] = $));
        let tt;
        t[115] !== y ||
        t[116] !== T ||
        t[117] !== F ||
        t[118] !== R ||
        t[119] !== B ||
        t[120] !== H ||
        t[121] !== K ||
        t[122] !== J ||
        t[123] !== X ||
        t[124] !== $
          ? ((tt = (0, i.jsxs)(`defs`, {
              children: [y, T, F, R, B, H, K, J, X, $],
            })),
            (t[115] = y),
            (t[116] = T),
            (t[117] = F),
            (t[118] = R),
            (t[119] = B),
            (t[120] = H),
            (t[121] = K),
            (t[122] = J),
            (t[123] = X),
            (t[124] = $),
            (t[125] = tt))
          : (tt = t[125]);
        let nt;
        return (
          t[126] !== r ||
          t[127] !== tt ||
          t[128] !== p ||
          t[129] !== h ||
          t[130] !== g ||
          t[131] !== _ ||
          t[132] !== l ||
          t[133] !== d
            ? ((nt = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [l, d, p, h, g, _, pe, me, tt],
              })),
              (t[126] = r),
              (t[127] = tt),
              (t[128] = p),
              (t[129] = h),
              (t[130] = g),
              (t[131] = _),
              (t[132] = l),
              (t[133] = d),
              (t[134] = nt))
            : (nt = t[134]),
          nt
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(135),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          re = `url(#${a}-filter0_i_14853_20989)`,
          ie = `url(#${a}-paint0_linear_14853_20989)`,
          c;
        t[5] === ie
          ? (c = t[6])
          : ((c = (0, i.jsx)(`circle`, {
              cx: `16.9951`,
              cy: `10.7507`,
              r: `1.96095`,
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
        let ae = `url(#${a}-filter1_i_14853_20989)`,
          oe = `url(#${a}-paint1_linear_14853_20989)`,
          u;
        t[10] === oe
          ? (u = t[11])
          : ((u = (0, i.jsx)(`circle`, {
              cx: `1.96095`,
              cy: `1.96095`,
              r: `1.96095`,
              transform: `matrix(-1 0 0 1 4.81281 8.78979)`,
              fill: oe,
            })),
            (t[10] = oe),
            (t[11] = u));
        let d;
        t[12] !== ae || t[13] !== u
          ? ((d = (0, i.jsx)(`g`, { filter: ae, children: u })),
            (t[12] = ae),
            (t[13] = u),
            (t[14] = d))
          : (d = t[14]);
        let se = `url(#${a}-filter2_ii_14853_20989)`,
          ce = `url(#${a}-paint2_linear_14853_20989)`,
          f;
        t[15] === ce
          ? (f = t[16])
          : ((f = (0, i.jsx)(`path`, {
              d: `M9.97137 1.72949C10.783 1.72976 11.4409 2.38759 11.4411 3.19922C11.4411 3.81295 11.0642 4.33743 10.53 4.55762V5.62012H9.4118V4.55762C8.87753 4.33743 8.50067 3.81295 8.50067 3.19922C8.50084 2.38742 9.15954 1.72949 9.97137 1.72949Z`,
              fill: ce,
            })),
            (t[15] = ce),
            (t[16] = f));
        let p;
        t[17] !== se || t[18] !== f
          ? ((p = (0, i.jsx)(`g`, { filter: se, children: f })),
            (t[17] = se),
            (t[18] = f),
            (t[19] = p))
          : (p = t[19]);
        let le = `url(#${a}-filter3_ii_14853_20989)`,
          ue = `url(#${a}-paint3_linear_14853_20989)`,
          m;
        t[20] === ue
          ? (m = t[21])
          : ((m = (0, i.jsx)(`path`, {
              d: `M2.54218 12.9218V9.24067C2.54218 7.16613 4.02115 5.69992 6.12948 5.37236C8.39514 5.0292 11.6048 5.0292 13.8705 5.37236C15.9788 5.69992 17.4578 7.16613 17.4578 9.24067V12.9218C17.4578 14.9963 15.9788 16.4626 13.8705 16.7901C11.6048 17.1333 8.39514 17.1333 6.12948 16.7901C4.02115 16.4626 2.54218 14.9963 2.54218 12.9218Z`,
              fill: ue,
            })),
            (t[20] = ue),
            (t[21] = m));
        let h;
        t[22] !== le || t[23] !== m
          ? ((h = (0, i.jsx)(`g`, { filter: le, children: m })),
            (t[22] = le),
            (t[23] = m),
            (t[24] = h))
          : (h = t[24]);
        let de = `url(#${a}-paint4_linear_14853_20989)`,
          g;
        t[25] === de
          ? (g = t[26])
          : ((g = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47571 10.2458C6.47571 9.51623 7.08443 8.88818 7.79158 8.88818C8.49873 8.88818 9.10745 9.51623 9.10745 10.2458V11.9168C9.10745 12.6464 8.49873 13.2744 7.79158 13.2744C7.08443 13.2744 6.47571 12.6464 6.47571 11.9168V10.2458Z`,
              fill: de,
            })),
            (t[25] = de),
            (t[26] = g));
        let fe = `url(#${a}-paint5_linear_14853_20989)`,
          _;
        t[27] === fe
          ? (_ = t[28])
          : ((_ = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8925 10.2458C10.8925 9.51623 11.5012 8.88818 12.2084 8.88818C12.9155 8.88818 13.5243 9.51623 13.5243 10.2458V11.9168C13.5243 12.6464 12.9155 13.2744 12.2084 13.2744C11.5012 13.2744 10.8925 12.6464 10.8925 11.9168V10.2458Z`,
              fill: fe,
            })),
            (t[27] = fe),
            (t[28] = _));
        let pe = `${a}-filter0_i_14853_20989`,
          me,
          he,
          ge,
          _e,
          ve,
          ye,
          be,
          xe;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((me = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (he = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ge = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (_e = (0, i.jsx)(`feOffset`, { dy: `2` })),
            (ve = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.25` })),
            (ye = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (be = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (xe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20989`,
            })),
            (t[29] = me),
            (t[30] = he),
            (t[31] = ge),
            (t[32] = _e),
            (t[33] = ve),
            (t[34] = ye),
            (t[35] = be),
            (t[36] = xe))
          : ((me = t[29]),
            (he = t[30]),
            (ge = t[31]),
            (_e = t[32]),
            (ve = t[33]),
            (ye = t[34]),
            (be = t[35]),
            (xe = t[36]));
        let v;
        t[37] === pe
          ? (v = t[38])
          : ((v = (0, i.jsxs)(`filter`, {
              id: pe,
              x: `15.0341`,
              y: `8.78979`,
              width: `3.92188`,
              height: `5.92188`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [me, he, ge, _e, ve, ye, be, xe],
            })),
            (t[37] = pe),
            (t[38] = v));
        let Se = `${a}-filter1_i_14853_20989`,
          y,
          Ce,
          we,
          Te,
          b,
          x,
          S,
          C;
        t[39] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ce = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (we = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Te = (0, i.jsx)(`feOffset`, { dy: `2` })),
            (b = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.25` })),
            (x = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (S = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (C = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20989`,
            })),
            (t[39] = y),
            (t[40] = Ce),
            (t[41] = we),
            (t[42] = Te),
            (t[43] = b),
            (t[44] = x),
            (t[45] = S),
            (t[46] = C))
          : ((y = t[39]),
            (Ce = t[40]),
            (we = t[41]),
            (Te = t[42]),
            (b = t[43]),
            (x = t[44]),
            (S = t[45]),
            (C = t[46]));
        let w;
        t[47] === Se
          ? (w = t[48])
          : ((w = (0, i.jsxs)(`filter`, {
              id: Se,
              x: `0.89093`,
              y: `8.78979`,
              width: `3.92188`,
              height: `5.92188`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [y, Ce, we, Te, b, x, S, C],
            })),
            (t[47] = Se),
            (t[48] = w));
        let Ee = `${a}-filter2_ii_14853_20989`,
          T,
          De,
          E,
          D,
          O,
          k;
        t[49] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((T = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (De = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (E = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (D = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (O = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (k = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[49] = T),
            (t[50] = De),
            (t[51] = E),
            (t[52] = D),
            (t[53] = O),
            (t[54] = k))
          : ((T = t[49]),
            (De = t[50]),
            (E = t[51]),
            (D = t[52]),
            (O = t[53]),
            (k = t[54]));
        let A;
        t[55] === s.matrix0
          ? (A = t[56])
          : ((A = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[55] = s.matrix0),
            (t[56] = A));
        let j, M, Oe, ke, Ae;
        t[57] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((j = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20989`,
            })),
            (M = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Oe = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (ke = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Ae = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[57] = j),
            (t[58] = M),
            (t[59] = Oe),
            (t[60] = ke),
            (t[61] = Ae))
          : ((j = t[57]),
            (M = t[58]),
            (Oe = t[59]),
            (ke = t[60]),
            (Ae = t[61]));
        let N;
        t[62] === s.matrix1
          ? (N = t[63])
          : ((N = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix1,
            })),
            (t[62] = s.matrix1),
            (t[63] = N));
        let je;
        t[64] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((je = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow_14853_20989`,
              result: `effect2_innerShadow_14853_20989`,
            })),
            (t[64] = je))
          : (je = t[64]);
        let P;
        t[65] !== Ee || t[66] !== A || t[67] !== N
          ? ((P = (0, i.jsxs)(`filter`, {
              id: Ee,
              x: `8.50067`,
              y: `0.729492`,
              width: `2.94043`,
              height: `5.89062`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [T, De, E, D, O, k, A, j, M, Oe, ke, Ae, N, je],
            })),
            (t[65] = Ee),
            (t[66] = A),
            (t[67] = N),
            (t[68] = P))
          : (P = t[68]);
        let Me = `${a}-filter3_ii_14853_20989`,
          F,
          Ne,
          Pe,
          Fe,
          Ie,
          Le;
        t[69] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((F = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ne = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Pe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Fe = (0, i.jsx)(`feOffset`, {})),
            (Ie = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Le = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[69] = F),
            (t[70] = Ne),
            (t[71] = Pe),
            (t[72] = Fe),
            (t[73] = Ie),
            (t[74] = Le))
          : ((F = t[69]),
            (Ne = t[70]),
            (Pe = t[71]),
            (Fe = t[72]),
            (Ie = t[73]),
            (Le = t[74]));
        let I;
        t[75] === s.matrix0
          ? (I = t[76])
          : ((I = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: s.matrix0,
            })),
            (t[75] = s.matrix0),
            (t[76] = I));
        let Re, ze, Be, Ve, He, Ue, We;
        t[77] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Re = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20989`,
            })),
            (ze = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Be = (0, i.jsx)(`feOffset`, { dy: `-2` })),
            (Ve = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (He = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ue = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.3 0`,
            })),
            (We = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20989`,
              result: `effect2_innerShadow_14853_20989`,
            })),
            (t[77] = Re),
            (t[78] = ze),
            (t[79] = Be),
            (t[80] = Ve),
            (t[81] = He),
            (t[82] = Ue),
            (t[83] = We))
          : ((Re = t[77]),
            (ze = t[78]),
            (Be = t[79]),
            (Ve = t[80]),
            (He = t[81]),
            (Ue = t[82]),
            (We = t[83]));
        let L;
        t[84] !== Me || t[85] !== I
          ? ((L = (0, i.jsxs)(`filter`, {
              id: Me,
              x: `2.54218`,
              y: `3.11499`,
              width: `14.9156`,
              height: `13.9326`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [F, Ne, Pe, Fe, Ie, Le, I, Re, ze, Be, Ve, He, Ue, We],
            })),
            (t[84] = Me),
            (t[85] = I),
            (t[86] = L))
          : (L = t[86]);
        let Ge = `${a}-paint0_linear_14853_20989`,
          R,
          Ke;
        t[87] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((R = (0, i.jsx)(`stop`, { stopColor: `#B3B8BF` })),
            (Ke = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#9095A1` })),
            (t[87] = R),
            (t[88] = Ke))
          : ((R = t[87]), (Ke = t[88]));
        let z;
        t[89] === Ge
          ? (z = t[90])
          : ((z = (0, i.jsxs)(`linearGradient`, {
              id: Ge,
              x1: `18.3079`,
              y1: `10.7115`,
              x2: `15.9407`,
              y2: `10.7115`,
              gradientUnits: `userSpaceOnUse`,
              children: [R, Ke],
            })),
            (t[89] = Ge),
            (t[90] = z));
        let qe = `${a}-paint1_linear_14853_20989`,
          B,
          Je;
        t[91] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, i.jsx)(`stop`, { stopColor: `#B3B8BF` })),
            (Je = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#9095A1` })),
            (t[91] = B),
            (t[92] = Je))
          : ((B = t[91]), (Je = t[92]));
        let V;
        t[93] === qe
          ? (V = t[94])
          : ((V = (0, i.jsxs)(`linearGradient`, {
              id: qe,
              x1: `3.2738`,
              y1: `1.92173`,
              x2: `0.906628`,
              y2: `1.92173`,
              gradientUnits: `userSpaceOnUse`,
              children: [B, Je],
            })),
            (t[93] = qe),
            (t[94] = V));
        let Ye = `${a}-paint2_linear_14853_20989`,
          H;
        t[95] === s.color0
          ? (H = t[96])
          : ((H = (0, i.jsx)(`stop`, { stopColor: s.color0 })),
            (t[95] = s.color0),
            (t[96] = H));
        let U;
        t[97] === s.color1
          ? (U = t[98])
          : ((U = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.color1 })),
            (t[97] = s.color1),
            (t[98] = U));
        let W;
        t[99] !== Ye || t[100] !== H || t[101] !== U
          ? ((W = (0, i.jsxs)(`linearGradient`, {
              id: Ye,
              x1: `9.97092`,
              y1: `1.61485`,
              x2: `9.97092`,
              y2: `5.68756`,
              gradientUnits: `userSpaceOnUse`,
              children: [H, U],
            })),
            (t[99] = Ye),
            (t[100] = H),
            (t[101] = U),
            (t[102] = W))
          : (W = t[102]);
        let G = `${a}-paint3_linear_14853_20989`,
          K,
          Xe;
        t[103] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((K = (0, i.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (Xe = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#E7E6E9` })),
            (t[103] = K),
            (t[104] = Xe))
          : ((K = t[103]), (Xe = t[104]));
        let q;
        t[105] === G
          ? (q = t[106])
          : ((q = (0, i.jsxs)(`linearGradient`, {
              id: G,
              x1: `9.99999`,
              y1: `5.11499`,
              x2: `9.99999`,
              y2: `16.8088`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, Xe],
            })),
            (t[105] = G),
            (t[106] = q));
        let Ze = `${a}-paint4_linear_14853_20989`,
          J,
          Qe;
        t[107] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((J = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Qe = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[107] = J),
            (t[108] = Qe))
          : ((J = t[107]), (Qe = t[108]));
        let Y;
        t[109] === Ze
          ? (Y = t[110])
          : ((Y = (0, i.jsxs)(`linearGradient`, {
              id: Ze,
              x1: `7.79158`,
              y1: `8.88818`,
              x2: `7.79158`,
              y2: `13.2744`,
              gradientUnits: `userSpaceOnUse`,
              children: [J, Qe],
            })),
            (t[109] = Ze),
            (t[110] = Y));
        let $e = `${a}-paint5_linear_14853_20989`,
          X,
          et;
        t[111] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (et = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[111] = X),
            (t[112] = et))
          : ((X = t[111]), (et = t[112]));
        let Z;
        t[113] === $e
          ? (Z = t[114])
          : ((Z = (0, i.jsxs)(`linearGradient`, {
              id: $e,
              x1: `12.2084`,
              y1: `8.88818`,
              x2: `12.2084`,
              y2: `13.2744`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, et],
            })),
            (t[113] = $e),
            (t[114] = Z));
        let Q;
        t[115] !== v ||
        t[116] !== w ||
        t[117] !== P ||
        t[118] !== L ||
        t[119] !== z ||
        t[120] !== V ||
        t[121] !== W ||
        t[122] !== q ||
        t[123] !== Y ||
        t[124] !== Z
          ? ((Q = (0, i.jsxs)(`defs`, {
              children: [v, w, P, L, z, V, W, q, Y, Z],
            })),
            (t[115] = v),
            (t[116] = w),
            (t[117] = P),
            (t[118] = L),
            (t[119] = z),
            (t[120] = V),
            (t[121] = W),
            (t[122] = q),
            (t[123] = Y),
            (t[124] = Z),
            (t[125] = Q))
          : (Q = t[125]);
        let $;
        return (
          t[126] !== r ||
          t[127] !== p ||
          t[128] !== h ||
          t[129] !== g ||
          t[130] !== _ ||
          t[131] !== l ||
          t[132] !== d ||
          t[133] !== Q
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [l, d, p, h, g, _, Q],
              })),
              (t[126] = r),
              (t[127] = p),
              (t[128] = h),
              (t[129] = g),
              (t[130] = _),
              (t[131] = l),
              (t[132] = d),
              (t[133] = Q),
              (t[134] = $))
            : ($ = t[134]),
          $
        );
      }));
  }))();
}
export { s as n, re as r, o as t };
//# sourceMappingURL=Bloop-93fe949a8890.js.map
