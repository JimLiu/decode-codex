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
          bodyColor0: `#FFB455`,
          bodyColor1: `#FF9C2C`,
          flameColor0: `#FF9355`,
          flameColor1: `#FF842C`,
          coreColor0: `#FF640A`,
          coreColor1: `#FC7413`,
        },
      }),
      (ne = (e) => a[e ?? `default`] ?? a.default),
      (o = (e) => {
        let t = (0, ee.c)(134),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-body-filter)`,
          re = `url(#${a}-body-gradient)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              d: `M0 29.4635C0 42.0292 10.1256 47.327 20.9902 47.327C34.0501 47.327 41.5186 37.5998 41.5186 27.0845C41.5186 21.3193 39.497 15.1674 35.7488 10.5727C35.1881 9.88531 34.0999 10.3117 33.9285 11.182C33.5276 13.2181 32.5639 14.764 31.0264 15.8978C30.7574 8.54393 24.5335 3.04891 20.2177 0.287265C19.1029 -0.426105 17.6815 0.266621 17.236 1.5129C13.3363 12.4215 0 16.8339 0 29.4635Z`,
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
        let ie = `${a}-body-filter`,
          d,
          f,
          p,
          ae,
          oe,
          se,
          ce,
          le,
          ue,
          de,
          fe,
          pe,
          me,
          he,
          ge,
          _e,
          ve,
          ye,
          be,
          xe;
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ye = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (xe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (d = (0, i.jsx)(`feOffset`, { dy: `2` })),
            (f = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (p = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ae = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
            })),
            (oe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow`,
            })),
            (se = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ce = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (le = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (ue = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (de = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.879846 0 0 0 0 0.586411 0 0 0 0 0.479708 0 0 0 0.3 0`,
            })),
            (fe = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow`,
              result: `effect2_innerShadow`,
            })),
            (pe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (me = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (he = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ge = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (_e = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.842154 0 0 0 0 0.515966 0 0 0 0 0.143179 0 0 0 0.5 0`,
            })),
            (ve = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow`,
              result: `effect3_innerShadow`,
            })),
            (t[10] = d),
            (t[11] = f),
            (t[12] = p),
            (t[13] = ae),
            (t[14] = oe),
            (t[15] = se),
            (t[16] = ce),
            (t[17] = le),
            (t[18] = ue),
            (t[19] = de),
            (t[20] = fe),
            (t[21] = pe),
            (t[22] = me),
            (t[23] = he),
            (t[24] = ge),
            (t[25] = _e),
            (t[26] = ve),
            (t[27] = ye),
            (t[28] = be),
            (t[29] = xe))
          : ((d = t[10]),
            (f = t[11]),
            (p = t[12]),
            (ae = t[13]),
            (oe = t[14]),
            (se = t[15]),
            (ce = t[16]),
            (le = t[17]),
            (ue = t[18]),
            (de = t[19]),
            (fe = t[20]),
            (pe = t[21]),
            (me = t[22]),
            (he = t[23]),
            (ge = t[24]),
            (_e = t[25]),
            (ve = t[26]),
            (ye = t[27]),
            (be = t[28]),
            (xe = t[29]));
        let m;
        t[30] === ie
          ? (m = t[31])
          : ((m = (0, i.jsxs)(`filter`, {
              id: ie,
              x: `0`,
              y: `-1`,
              width: `41.5186`,
              height: `50.327`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                ye,
                be,
                xe,
                d,
                f,
                p,
                ae,
                oe,
                se,
                ce,
                le,
                ue,
                de,
                fe,
                pe,
                me,
                he,
                ge,
                _e,
                ve,
              ],
            })),
            (t[30] = ie),
            (t[31] = m));
        let Se = `${a}-body-gradient`,
          h;
        t[32] === s.bodyColor0
          ? (h = t[33])
          : ((h = (0, i.jsx)(`stop`, { stopColor: s.bodyColor0 })),
            (t[32] = s.bodyColor0),
            (t[33] = h));
        let g;
        t[34] === s.bodyColor1
          ? (g = t[35])
          : ((g = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.bodyColor1 })),
            (t[34] = s.bodyColor1),
            (t[35] = g));
        let _;
        t[36] !== Se || t[37] !== h || t[38] !== g
          ? ((_ = (0, i.jsxs)(`linearGradient`, {
              id: Se,
              x1: `20.759`,
              y1: `14.246`,
              x2: `20.759`,
              y2: `46.36`,
              gradientUnits: `userSpaceOnUse`,
              children: [h, g],
            })),
            (t[36] = Se),
            (t[37] = h),
            (t[38] = g),
            (t[39] = _))
          : (_ = t[39]);
        let v;
        t[40] !== m || t[41] !== _
          ? ((v = (0, i.jsxs)(`defs`, { children: [m, _] })),
            (t[40] = m),
            (t[41] = _),
            (t[42] = v))
          : (v = t[42]);
        let y;
        t[43] !== v || t[44] !== u
          ? ((y = (0, i.jsxs)(`svg`, {
              x: 7,
              y: 5,
              width: 41.5186,
              height: 47.327,
              viewBox: `0 0 41.5186 47.327`,
              overflow: `visible`,
              children: [u, v],
            })),
            (t[43] = v),
            (t[44] = u),
            (t[45] = y))
          : (y = t[45]);
        let Ce = `url(#${a}-flame-filter)`,
          we = `url(#${a}-flame-gradient)`,
          b;
        t[46] === we
          ? (b = t[47])
          : ((b = (0, i.jsx)(`path`, {
              d: `M0 16.8089C0 23.9776 5.85314 27 12.1335 27C19.6828 27 24 21.4506 24 15.4517C24 12.1626 22.8314 8.65297 20.6647 6.03169C20.3406 5.63955 19.7116 5.88278 19.6125 6.37931C19.3808 7.5409 18.8237 8.42285 17.935 9.06965C17.7795 4.8743 14.1817 1.7394 11.687 0.163884C11.0425 -0.243092 10.2209 0.152107 9.96334 0.863109C7.70909 7.08643 0 9.60369 0 16.8089Z`,
              fill: we,
            })),
            (t[46] = we),
            (t[47] = b));
        let x;
        t[48] !== Ce || t[49] !== b
          ? ((x = (0, i.jsx)(`g`, { filter: Ce, children: b })),
            (t[48] = Ce),
            (t[49] = b),
            (t[50] = x))
          : (x = t[50]);
        let Te = `${a}-flame-filter`,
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
          M,
          N,
          P,
          F;
        t[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (C = (0, i.jsx)(`feBlend`, {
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
            (T = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (E = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (D = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (O = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
            })),
            (k = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow`,
            })),
            (A = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, i.jsx)(`feOffset`, { dx: `-2`, dy: `-1` })),
            (M = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (N = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (P = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.622709 0 0 0 0 0.0830278 0 0 0 0 0 0 0 0 0.1 0`,
            })),
            (F = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow`,
              result: `effect2_innerShadow`,
            })),
            (t[51] = S),
            (t[52] = C),
            (t[53] = w),
            (t[54] = T),
            (t[55] = E),
            (t[56] = D),
            (t[57] = O),
            (t[58] = k),
            (t[59] = A),
            (t[60] = j),
            (t[61] = M),
            (t[62] = N),
            (t[63] = P),
            (t[64] = F))
          : ((S = t[51]),
            (C = t[52]),
            (w = t[53]),
            (T = t[54]),
            (E = t[55]),
            (D = t[56]),
            (O = t[57]),
            (k = t[58]),
            (A = t[59]),
            (j = t[60]),
            (M = t[61]),
            (N = t[62]),
            (P = t[63]),
            (F = t[64]));
        let I;
        t[65] === Te
          ? (I = t[66])
          : ((I = (0, i.jsxs)(`filter`, {
              id: Te,
              x: `-2`,
              y: `-1`,
              width: `26`,
              height: `29`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [S, C, w, T, E, D, O, k, A, j, M, N, P, F],
            })),
            (t[65] = Te),
            (t[66] = I));
        let Ee = `${a}-flame-gradient`,
          L;
        t[67] === s.flameColor0
          ? (L = t[68])
          : ((L = (0, i.jsx)(`stop`, { stopColor: s.flameColor0 })),
            (t[67] = s.flameColor0),
            (t[68] = L));
        let R;
        t[69] === s.flameColor1
          ? (R = t[70])
          : ((R = (0, i.jsx)(`stop`, {
              offset: `1`,
              stopColor: s.flameColor1,
            })),
            (t[69] = s.flameColor1),
            (t[70] = R));
        let z;
        t[71] !== Ee || t[72] !== L || t[73] !== R
          ? ((z = (0, i.jsxs)(`linearGradient`, {
              id: Ee,
              x1: `11.9998`,
              y1: `8.52763`,
              x2: `11.9998`,
              y2: `26.46`,
              gradientUnits: `userSpaceOnUse`,
              children: [L, R],
            })),
            (t[71] = Ee),
            (t[72] = L),
            (t[73] = R),
            (t[74] = z))
          : (z = t[74]);
        let B;
        t[75] !== I || t[76] !== z
          ? ((B = (0, i.jsxs)(`defs`, { children: [I, z] })),
            (t[75] = I),
            (t[76] = z),
            (t[77] = B))
          : (B = t[77]);
        let V;
        t[78] !== x || t[79] !== B
          ? ((V = (0, i.jsx)(`g`, {
              transform: `translate(40 25.33) scale(-1 1)`,
              children: (0, i.jsxs)(`svg`, {
                width: 24,
                height: 27,
                viewBox: `0 0 24 27`,
                overflow: `visible`,
                children: [x, B],
              }),
            })),
            (t[78] = x),
            (t[79] = B),
            (t[80] = V))
          : (V = t[80]);
        let De = `url(#${a}-core-filter)`,
          Oe = `url(#${a}-core-gradient)`,
          H;
        t[81] === Oe
          ? (H = t[82])
          : ((H = (0, i.jsx)(`path`, {
              d: `M0 9.31003C0 13.2926 3.17045 14.9718 6.57232 14.9718C10.6615 14.9718 13 11.8888 13 8.55603C13 4.2643 9.69354 1.47167 6.33044 0.0628017C5.94685 -0.0978933 5.53631 0.0562584 5.39681 0.45126C4.17576 3.90866 0 5.30714 0 9.31003Z`,
              fill: Oe,
            })),
            (t[81] = Oe),
            (t[82] = H));
        let U;
        t[83] !== De || t[84] !== H
          ? ((U = (0, i.jsx)(`g`, {
              opacity: `0.71`,
              filter: De,
              children: H,
            })),
            (t[83] = De),
            (t[84] = H),
            (t[85] = U))
          : (U = t[85]);
        let ke = `${a}-core-filter`,
          Ae,
          je,
          Me,
          Ne,
          Pe,
          Fe,
          Ie,
          Le,
          Re,
          ze,
          Be,
          Ve,
          He,
          Ue;
        t[86] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ae = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (je = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Me = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ne = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (Pe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ie = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
            })),
            (Le = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow`,
            })),
            (Re = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ze = (0, i.jsx)(`feOffset`, { dx: `-2`, dy: `-1` })),
            (Be = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ve = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (He = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.622709 0 0 0 0 0.0830278 0 0 0 0 0 0 0 0 0.1 0`,
            })),
            (Ue = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow`,
              result: `effect2_innerShadow`,
            })),
            (t[86] = Ae),
            (t[87] = je),
            (t[88] = Me),
            (t[89] = Ne),
            (t[90] = Pe),
            (t[91] = Fe),
            (t[92] = Ie),
            (t[93] = Le),
            (t[94] = Re),
            (t[95] = ze),
            (t[96] = Be),
            (t[97] = Ve),
            (t[98] = He),
            (t[99] = Ue))
          : ((Ae = t[86]),
            (je = t[87]),
            (Me = t[88]),
            (Ne = t[89]),
            (Pe = t[90]),
            (Fe = t[91]),
            (Ie = t[92]),
            (Le = t[93]),
            (Re = t[94]),
            (ze = t[95]),
            (Be = t[96]),
            (Ve = t[97]),
            (He = t[98]),
            (Ue = t[99]));
        let W;
        t[100] === ke
          ? (W = t[101])
          : ((W = (0, i.jsxs)(`filter`, {
              id: ke,
              x: `-2`,
              y: `-1`,
              width: `15`,
              height: `16.9718`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                Ae,
                je,
                Me,
                Ne,
                Pe,
                Fe,
                Ie,
                Le,
                Re,
                ze,
                Be,
                Ve,
                He,
                Ue,
              ],
            })),
            (t[100] = ke),
            (t[101] = W));
        let We = `${a}-core-gradient`,
          G;
        t[102] === s.coreColor0
          ? (G = t[103])
          : ((G = (0, i.jsx)(`stop`, { stopColor: s.coreColor0 })),
            (t[102] = s.coreColor0),
            (t[103] = G));
        let K;
        t[104] === s.coreColor1
          ? (K = t[105])
          : ((K = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.coreColor1 })),
            (t[104] = s.coreColor1),
            (t[105] = K));
        let q;
        t[106] !== We || t[107] !== G || t[108] !== K
          ? ((q = (0, i.jsxs)(`linearGradient`, {
              id: We,
              x1: `6.49991`,
              y1: `4.70925`,
              x2: `6.49991`,
              y2: `14.6717`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (t[106] = We),
            (t[107] = G),
            (t[108] = K),
            (t[109] = q))
          : (q = t[109]);
        let J;
        t[110] !== W || t[111] !== q
          ? ((J = (0, i.jsxs)(`defs`, { children: [W, q] })),
            (t[110] = W),
            (t[111] = q),
            (t[112] = J))
          : (J = t[112]);
        let Y;
        t[113] !== U || t[114] !== J
          ? ((Y = (0, i.jsx)(`g`, {
              transform: `translate(35 37.36) scale(-1 1)`,
              children: (0, i.jsxs)(`svg`, {
                width: 13,
                height: 14.9718,
                viewBox: `0 0 13 14.9718`,
                overflow: `visible`,
                children: [U, J],
              }),
            })),
            (t[113] = U),
            (t[114] = J),
            (t[115] = Y))
          : (Y = t[115]);
        let Ge = `url(#${a}-eye-gradient)`,
          X;
        t[116] === Ge
          ? (X = t[117])
          : ((X = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 27.7984C19 25.9686 20.568 24.3936 22.3896 24.3936C24.2112 24.3936 25.7792 25.9686 25.7792 27.7984V31.9888C25.7792 33.8186 24.2112 35.3936 22.3896 35.3936C20.568 35.3936 19 33.8186 19 31.9888V27.7984Z`,
              fill: Ge,
            })),
            (t[116] = Ge),
            (t[117] = X));
        let Ke = `url(#${a}-eye-gradient)`,
          Z;
        t[118] === Ke
          ? (Z = t[119])
          : ((Z = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 27.7984C30.2208 25.9686 31.7888 24.3936 33.6104 24.3936C35.432 24.3936 37 25.9686 37 27.7984V31.9888C37 33.8186 35.432 35.3936 33.6104 35.3936C31.7888 35.3936 30.2208 33.8186 30.2208 31.9888V27.7984Z`,
              fill: Ke,
            })),
            (t[118] = Ke),
            (t[119] = Z));
        let qe, Je;
        t[120] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((qe = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `27.8037`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (Je = (0, i.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `27.8037`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[120] = qe),
            (t[121] = Je))
          : ((qe = t[120]), (Je = t[121]));
        let Ye = `${a}-eye-gradient`,
          Q,
          $;
        t[122] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Q = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            ($ = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[122] = Q),
            (t[123] = $))
          : ((Q = t[122]), ($ = t[123]));
        let Xe;
        t[124] === Ye
          ? (Xe = t[125])
          : ((Xe = (0, i.jsx)(`defs`, {
              children: (0, i.jsxs)(`linearGradient`, {
                id: Ye,
                x1: `0`,
                y1: `24.3936`,
                x2: `0`,
                y2: `35.3936`,
                gradientUnits: `userSpaceOnUse`,
                children: [Q, $],
              }),
            })),
            (t[124] = Ye),
            (t[125] = Xe));
        let Ze;
        return (
          t[126] !== r ||
          t[127] !== y ||
          t[128] !== V ||
          t[129] !== Y ||
          t[130] !== X ||
          t[131] !== Z ||
          t[132] !== Xe
            ? ((Ze = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [y, V, Y, X, Z, qe, Je, Xe],
              })),
              (t[126] = r),
              (t[127] = y),
              (t[128] = V),
              (t[129] = Y),
              (t[130] = X),
              (t[131] = Z),
              (t[132] = Xe),
              (t[133] = Ze))
            : (Ze = t[133]),
          Ze
        );
      }),
      (s = (e) => {
        let t = (0, ee.c)(132),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let a = (0, te.useId)(),
          o;
        t[3] === n ? (o = t[4]) : ((o = ne(n)), (t[3] = n), (t[4] = o));
        let s = o,
          c = `url(#${a}-body-filter-sm)`,
          re = `url(#${a}-body-gradient-sm)`,
          l;
        t[5] === re
          ? (l = t[6])
          : ((l = (0, i.jsx)(`path`, {
              d: `M0 11.3531C0 16.195 3.90252 18.238 8.09005 18.238C13.1244 18.238 16 14.4891 16 10.4359C16 8.21362 15.2208 5.84231 13.7758 4.07142C13.5596 3.80649 13.1402 3.97084 13.0742 4.30629C12.9196 5.09136 12.5483 5.68723 11.9554 6.12422C11.8517 3.2901 9.45295 1.17212 7.78931 0.107941C7.35966 -0.166899 6.81196 0.0999149 6.64024 0.580025C5.13741 4.78102 0 6.48036 0 11.3531Z`,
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
        let ie = `${a}-body-filter-sm`,
          d,
          f,
          p,
          ae,
          oe,
          se,
          ce,
          le,
          ue,
          de,
          fe,
          pe,
          me,
          he,
          ge,
          _e,
          ve,
          ye,
          be,
          xe;
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ye = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (be = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (xe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (d = (0, i.jsx)(`feOffset`, { dy: `2` })),
            (f = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (p = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ae = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
            })),
            (oe = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow`,
            })),
            (se = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ce = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (le = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (ue = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (de = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.879846 0 0 0 0 0.586411 0 0 0 0 0.479708 0 0 0 0.3 0`,
            })),
            (fe = (0, i.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow`,
              result: `effect2_innerShadow`,
            })),
            (pe = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (me = (0, i.jsx)(`feOffset`, { dy: `-1` })),
            (he = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ge = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (_e = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.842154 0 0 0 0 0.515966 0 0 0 0 0.143179 0 0 0 0.5 0`,
            })),
            (ve = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow`,
              result: `effect3_innerShadow`,
            })),
            (t[10] = d),
            (t[11] = f),
            (t[12] = p),
            (t[13] = ae),
            (t[14] = oe),
            (t[15] = se),
            (t[16] = ce),
            (t[17] = le),
            (t[18] = ue),
            (t[19] = de),
            (t[20] = fe),
            (t[21] = pe),
            (t[22] = me),
            (t[23] = he),
            (t[24] = ge),
            (t[25] = _e),
            (t[26] = ve),
            (t[27] = ye),
            (t[28] = be),
            (t[29] = xe))
          : ((d = t[10]),
            (f = t[11]),
            (p = t[12]),
            (ae = t[13]),
            (oe = t[14]),
            (se = t[15]),
            (ce = t[16]),
            (le = t[17]),
            (ue = t[18]),
            (de = t[19]),
            (fe = t[20]),
            (pe = t[21]),
            (me = t[22]),
            (he = t[23]),
            (ge = t[24]),
            (_e = t[25]),
            (ve = t[26]),
            (ye = t[27]),
            (be = t[28]),
            (xe = t[29]));
        let m;
        t[30] === ie
          ? (m = t[31])
          : ((m = (0, i.jsxs)(`filter`, {
              id: ie,
              x: `0`,
              y: `-1`,
              width: `16`,
              height: `21.238`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                ye,
                be,
                xe,
                d,
                f,
                p,
                ae,
                oe,
                se,
                ce,
                le,
                ue,
                de,
                fe,
                pe,
                me,
                he,
                ge,
                _e,
                ve,
              ],
            })),
            (t[30] = ie),
            (t[31] = m));
        let Se = `${a}-body-gradient-sm`,
          h;
        t[32] === s.bodyColor0
          ? (h = t[33])
          : ((h = (0, i.jsx)(`stop`, { stopColor: s.bodyColor0 })),
            (t[32] = s.bodyColor0),
            (t[33] = h));
        let g;
        t[34] === s.bodyColor1
          ? (g = t[35])
          : ((g = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.bodyColor1 })),
            (t[34] = s.bodyColor1),
            (t[35] = g));
        let _;
        t[36] !== Se || t[37] !== h || t[38] !== g
          ? ((_ = (0, i.jsxs)(`linearGradient`, {
              id: Se,
              x1: `8`,
              y1: `5.48964`,
              x2: `8`,
              y2: `17.8652`,
              gradientUnits: `userSpaceOnUse`,
              children: [h, g],
            })),
            (t[36] = Se),
            (t[37] = h),
            (t[38] = g),
            (t[39] = _))
          : (_ = t[39]);
        let v;
        t[40] !== m || t[41] !== _
          ? ((v = (0, i.jsxs)(`defs`, { children: [m, _] })),
            (t[40] = m),
            (t[41] = _),
            (t[42] = v))
          : (v = t[42]);
        let y;
        t[43] !== v || t[44] !== u
          ? ((y = (0, i.jsxs)(`svg`, {
              x: 2,
              y: 1.04,
              width: 16,
              height: 18.238,
              viewBox: `0 0 16 18.238`,
              overflow: `visible`,
              children: [u, v],
            })),
            (t[43] = v),
            (t[44] = u),
            (t[45] = y))
          : (y = t[45]);
        let Ce = `url(#${a}-flame-filter-sm)`,
          we = `url(#${a}-flame-gradient-sm)`,
          b;
        t[46] === we
          ? (b = t[47])
          : ((b = (0, i.jsx)(`path`, {
              d: `M0 6.47706C0 9.23826 2.25453 10.4026 4.67314 10.4026C7.58014 10.4026 9.24219 8.26511 9.24219 5.95381C9.24219 4.68655 8.79219 3.33433 7.95795 2.32404C7.83316 2.17294 7.59096 2.26668 7.55279 2.45801C7.46354 2.90557 7.24894 3.24535 6.90661 3.49456C6.84668 1.87847 5.46012 0.670682 4.49909 0.0635574C4.25082 -0.0932448 3.93433 0.0589767 3.83509 0.332965C2.96642 2.73051 0 3.70037 0 6.47706Z`,
              fill: we,
            })),
            (t[46] = we),
            (t[47] = b));
        let x;
        t[48] !== Ce || t[49] !== b
          ? ((x = (0, i.jsx)(`g`, { filter: Ce, children: b })),
            (t[48] = Ce),
            (t[49] = b),
            (t[50] = x))
          : (x = t[50]);
        let Te = `${a}-flame-filter-sm`,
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
          M,
          N,
          P,
          F;
        t[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (C = (0, i.jsx)(`feBlend`, {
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
            (T = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (E = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (D = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (O = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
            })),
            (k = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow`,
            })),
            (A = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, i.jsx)(`feOffset`, { dx: `-2`, dy: `-1` })),
            (M = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (N = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (P = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.622709 0 0 0 0 0.0830278 0 0 0 0 0 0 0 0 0.1 0`,
            })),
            (F = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow`,
              result: `effect2_innerShadow`,
            })),
            (t[51] = S),
            (t[52] = C),
            (t[53] = w),
            (t[54] = T),
            (t[55] = E),
            (t[56] = D),
            (t[57] = O),
            (t[58] = k),
            (t[59] = A),
            (t[60] = j),
            (t[61] = M),
            (t[62] = N),
            (t[63] = P),
            (t[64] = F))
          : ((S = t[51]),
            (C = t[52]),
            (w = t[53]),
            (T = t[54]),
            (E = t[55]),
            (D = t[56]),
            (O = t[57]),
            (k = t[58]),
            (A = t[59]),
            (j = t[60]),
            (M = t[61]),
            (N = t[62]),
            (P = t[63]),
            (F = t[64]));
        let I;
        t[65] === Te
          ? (I = t[66])
          : ((I = (0, i.jsxs)(`filter`, {
              id: Te,
              x: `-2`,
              y: `-1`,
              width: `13.2422`,
              height: `12.4026`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [S, C, w, T, E, D, O, k, A, j, M, N, P, F],
            })),
            (t[65] = Te),
            (t[66] = I));
        let Ee = `${a}-flame-gradient-sm`,
          L;
        t[67] === s.flameColor0
          ? (L = t[68])
          : ((L = (0, i.jsx)(`stop`, { stopColor: s.flameColor0 })),
            (t[67] = s.flameColor0),
            (t[68] = L));
        let R;
        t[69] === s.flameColor1
          ? (R = t[70])
          : ((R = (0, i.jsx)(`stop`, {
              offset: `1`,
              stopColor: s.flameColor1,
            })),
            (t[69] = s.flameColor1),
            (t[70] = R));
        let z;
        t[71] !== Ee || t[72] !== L || t[73] !== R
          ? ((z = (0, i.jsxs)(`linearGradient`, {
              id: Ee,
              x1: `4.62102`,
              y1: `3.286`,
              x2: `4.62102`,
              y2: `10.1946`,
              gradientUnits: `userSpaceOnUse`,
              children: [L, R],
            })),
            (t[71] = Ee),
            (t[72] = L),
            (t[73] = R),
            (t[74] = z))
          : (z = t[74]);
        let B;
        t[75] !== I || t[76] !== z
          ? ((B = (0, i.jsxs)(`defs`, { children: [I, z] })),
            (t[75] = I),
            (t[76] = z),
            (t[77] = B))
          : (B = t[77]);
        let V;
        t[78] !== x || t[79] !== B
          ? ((V = (0, i.jsx)(`g`, {
              transform: `translate(14.719 8.88) scale(-1 1)`,
              children: (0, i.jsxs)(`svg`, {
                width: 9.249,
                height: 10.405,
                viewBox: `0 0 9.249 10.405`,
                overflow: `visible`,
                children: [x, B],
              }),
            })),
            (t[78] = x),
            (t[79] = B),
            (t[80] = V))
          : (V = t[80]);
        let De = `url(#${a}-core-filter-sm)`,
          Oe = `url(#${a}-core-gradient-sm)`,
          H;
        t[81] === Oe
          ? (H = t[82])
          : ((H = (0, i.jsx)(`path`, {
              d: `M0 3.58733C0 5.12223 1.22149 5.76929 2.53218 5.76929C4.1078 5.76929 5.009 4.58119 5.009 3.29676C5.009 1.64284 3.73464 0.5666 2.43899 0.0236986C2.29121 -0.0382157 2.13305 0.021178 2.07931 0.173346C1.60892 1.50546 0 2.04436 0 3.58733Z`,
              fill: Oe,
            })),
            (t[81] = Oe),
            (t[82] = H));
        let U;
        t[83] !== De || t[84] !== H
          ? ((U = (0, i.jsx)(`g`, {
              opacity: `0.71`,
              filter: De,
              children: H,
            })),
            (t[83] = De),
            (t[84] = H),
            (t[85] = U))
          : (U = t[85]);
        let ke = `${a}-core-filter-sm`,
          Ae,
          je,
          Me,
          Ne,
          Pe,
          Fe,
          Ie,
          Le,
          Re,
          ze,
          Be,
          Ve,
          He,
          Ue;
        t[86] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ae = (0, i.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (je = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Me = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ne = (0, i.jsx)(`feOffset`, { dy: `1` })),
            (Pe = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Fe = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ie = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
            })),
            (Le = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow`,
            })),
            (Re = (0, i.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ze = (0, i.jsx)(`feOffset`, { dx: `-2`, dy: `-1` })),
            (Be = (0, i.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ve = (0, i.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (He = (0, i.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.622709 0 0 0 0 0.0830278 0 0 0 0 0 0 0 0 0.1 0`,
            })),
            (Ue = (0, i.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow`,
              result: `effect2_innerShadow`,
            })),
            (t[86] = Ae),
            (t[87] = je),
            (t[88] = Me),
            (t[89] = Ne),
            (t[90] = Pe),
            (t[91] = Fe),
            (t[92] = Ie),
            (t[93] = Le),
            (t[94] = Re),
            (t[95] = ze),
            (t[96] = Be),
            (t[97] = Ve),
            (t[98] = He),
            (t[99] = Ue))
          : ((Ae = t[86]),
            (je = t[87]),
            (Me = t[88]),
            (Ne = t[89]),
            (Pe = t[90]),
            (Fe = t[91]),
            (Ie = t[92]),
            (Le = t[93]),
            (Re = t[94]),
            (ze = t[95]),
            (Be = t[96]),
            (Ve = t[97]),
            (He = t[98]),
            (Ue = t[99]));
        let W;
        t[100] === ke
          ? (W = t[101])
          : ((W = (0, i.jsxs)(`filter`, {
              id: ke,
              x: `-2`,
              y: `-1`,
              width: `9.009`,
              height: `7.76929`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                Ae,
                je,
                Me,
                Ne,
                Pe,
                Fe,
                Ie,
                Le,
                Re,
                ze,
                Be,
                Ve,
                He,
                Ue,
              ],
            })),
            (t[100] = ke),
            (t[101] = W));
        let We = `${a}-core-gradient-sm`,
          G;
        t[102] === s.coreColor0
          ? (G = t[103])
          : ((G = (0, i.jsx)(`stop`, { stopColor: s.coreColor0 })),
            (t[102] = s.coreColor0),
            (t[103] = G));
        let K;
        t[104] === s.coreColor1
          ? (K = t[105])
          : ((K = (0, i.jsx)(`stop`, { offset: `1`, stopColor: s.coreColor1 })),
            (t[104] = s.coreColor1),
            (t[105] = K));
        let q;
        t[106] !== We || t[107] !== G || t[108] !== K
          ? ((q = (0, i.jsxs)(`linearGradient`, {
              id: We,
              x1: `2.50447`,
              y1: `1.81466`,
              x2: `2.50447`,
              y2: `5.65366`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (t[106] = We),
            (t[107] = G),
            (t[108] = K),
            (t[109] = q))
          : (q = t[109]);
        let J;
        t[110] !== W || t[111] !== q
          ? ((J = (0, i.jsxs)(`defs`, { children: [W, q] })),
            (t[110] = W),
            (t[111] = q),
            (t[112] = J))
          : (J = t[112]);
        let Y;
        t[113] !== U || t[114] !== J
          ? ((Y = (0, i.jsx)(`g`, {
              transform: `translate(12.79 13.51) scale(-1 1)`,
              children: (0, i.jsxs)(`svg`, {
                width: 5.01,
                height: 5.77,
                viewBox: `0 0 5.01 5.77`,
                overflow: `visible`,
                children: [U, J],
              }),
            })),
            (t[113] = U),
            (t[114] = J),
            (t[115] = Y))
          : (Y = t[115]);
        let Ge = `url(#${a}-eye-gradient-sm)`,
          X;
        t[116] === Ge
          ? (X = t[117])
          : ((X = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.25 10.1076C6.25 9.35137 6.80959 8.75 7.56587 8.75C8.32214 8.75 8.88174 9.35137 8.88174 10.1076V11.7786C8.88174 12.5349 8.32214 13.1362 7.56587 13.1362C6.80959 13.1362 6.25 12.5349 6.25 11.7786V10.1076Z`,
              fill: Ge,
            })),
            (t[116] = Ge),
            (t[117] = X));
        let Ke = `url(#${a}-eye-gradient-sm)`,
          Z;
        t[118] === Ke
          ? (Z = t[119])
          : ((Z = (0, i.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.6668 10.1076C10.6668 9.35137 11.2264 8.75 11.9827 8.75C12.739 8.75 13.2986 9.35137 13.2986 10.1076V11.7786C13.2986 12.5349 12.739 13.1362 11.9827 13.1362C11.2264 13.1362 10.6668 12.5349 10.6668 11.7786V10.1076Z`,
              fill: Ke,
            })),
            (t[118] = Ke),
            (t[119] = Z));
        let qe = `${a}-eye-gradient-sm`,
          Je,
          Ye;
        t[120] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Je = (0, i.jsx)(`stop`, { stopColor: `#29334D` })),
            (Ye = (0, i.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[120] = Je),
            (t[121] = Ye))
          : ((Je = t[120]), (Ye = t[121]));
        let Q;
        t[122] === qe
          ? (Q = t[123])
          : ((Q = (0, i.jsx)(`defs`, {
              children: (0, i.jsxs)(`linearGradient`, {
                id: qe,
                x1: `0`,
                y1: `8.75`,
                x2: `0`,
                y2: `13.1362`,
                gradientUnits: `userSpaceOnUse`,
                children: [Je, Ye],
              }),
            })),
            (t[122] = qe),
            (t[123] = Q));
        let $;
        return (
          t[124] !== r ||
          t[125] !== y ||
          t[126] !== V ||
          t[127] !== Y ||
          t[128] !== X ||
          t[129] !== Z ||
          t[130] !== Q
            ? (($ = (0, i.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [y, V, Y, X, Z, Q],
              })),
              (t[124] = r),
              (t[125] = y),
              (t[126] = V),
              (t[127] = Y),
              (t[128] = X),
              (t[129] = Z),
              (t[130] = Q),
              (t[131] = $))
            : ($ = t[131]),
          $
        );
      }));
  }))();
}
export { s as n, c as r, o as t };
//# sourceMappingURL=Fuego-b7dfe0bbd984.js.map
