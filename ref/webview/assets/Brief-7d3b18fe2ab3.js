import { n as ee } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as e, eln as t, sfn as n } from "./app-shared-122c56612a72.js";
var te, ne, r, i, re, a, o;
function ie() {
  return (ie = ee(() => {
    ((te = n()),
      (ne = e()),
      (r = t()),
      (i = {
        default: {
          color0: `#23C1B9`,
          color1: `#73E5DC`,
          color2: `#17C7BD`,
          color3: `#23C1B9`,
          color4: `#1DBCB7`,
          color5: `#83E9E1`,
          color6: `#6FDFD8`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
        },
        red: {
          color0: `#D3816D`,
          color1: `#F5A18D`,
          color2: `#DC7157`,
          color3: `#D3816D`,
          color4: `#AA533F`,
          color5: `#F5A18D`,
          color6: `#DC7157`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.914712 0 0 0 0 0.880641 0 0 0 0.25 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FFB455`,
          color2: `#FF9C2C`,
          color3: `#FFB455`,
          color4: `#FF9C2C`,
          color5: `#FFD095`,
          color6: `#FFC380`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.914712 0 0 0 0 0.880641 0 0 0 0.25 0`,
        },
        yellow: {
          color0: `#FFE742`,
          color1: `#FFE742`,
          color2: `#FFCD0F`,
          color3: `#FFE742`,
          color4: `#FFCD0F`,
          color5: `#FFF4AB`,
          color6: `#FFE583`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.914712 0 0 0 0 0.880641 0 0 0 0.25 0`,
        },
        blue: {
          color0: `#479AFF`,
          color1: `#92C2FF`,
          color2: `#52A0FF`,
          color3: `#479AFF`,
          color4: `#4396FA`,
          color5: `#9CC7FF`,
          color6: `#88BCFF`,
          matrix0: `0 0 0 0 0.893671 0 0 0 0 0.940046 0 0 0 0 1 0 0 0 0.25 0`,
        },
        purple: {
          color0: `#A67FF5`,
          color1: `#C6AFFF`,
          color2: `#AB82FD`,
          color3: `#A67FF5`,
          color4: `#A27BEF`,
          color5: `#CBB6FF`,
          color6: `#C2A8FF`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.90621 0 0 0 0 0.939867 0 0 0 0.25 0`,
        },
        pink: {
          color0: `#E766A1`,
          color1: `#FF9AC4`,
          color2: `#EF68A6`,
          color3: `#E766A1`,
          color4: `#E1629C`,
          color5: `#FFA4C9`,
          color6: `#FF91C0`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.90621 0 0 0 0 0.939867 0 0 0 0.25 0`,
        },
      }),
      (re = (ee) => i[ee ?? `default`] ?? i.default),
      (a = (ee) => {
        let e = (0, te.c)(162),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          ie = `url(#${i}-filter0_ii_11102_3530)`,
          ae = `url(#${i}-paint0_linear_11102_3530)`,
          s;
        e[5] === ae
          ? (s = e[6])
          : ((s = (0, r.jsx)(`path`, {
              d: `M17.1267 14.2943C17.1267 9.19287 21.1169 5.20264 26.2184 5.20264H30.7642C35.8656 5.20264 39.8559 9.19287 39.8559 14.2943V16.5672H35.31V14.2943C35.31 11.7436 33.3149 9.74847 30.7642 9.74847H26.2184C23.6677 9.74847 21.6725 11.7436 21.6725 14.2943V16.5672H17.1267V14.2943Z`,
              fill: ae,
            })),
            (e[5] = ae),
            (e[6] = s));
        let c;
        e[7] !== ie || e[8] !== s
          ? ((c = (0, r.jsx)(`g`, { filter: ie, children: s })),
            (e[7] = ie),
            (e[8] = s),
            (e[9] = c))
          : (c = e[9]);
        let l;
        e[10] === o.color0
          ? (l = e[11])
          : ((l = (0, r.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M51.2205 25.9495V40.062C51.2204 45.0876 47.1544 49.1536 42.1288 49.1536H14.8538C9.82816 49.1536 5.76218 45.0876 5.76215 40.062V25.9495H51.2205Z`,
              fill: o.color0,
            })),
            (e[10] = o.color0),
            (e[11] = l));
        let oe = `url(#${i}-filter1_ii_11102_3530)`,
          se = `url(#${i}-paint1_linear_11102_3530)`,
          u;
        e[12] === se
          ? (u = e[13])
          : ((u = (0, r.jsx)(`path`, {
              d: `M5.76215 23.2969C5.76215 22.8136 6.1539 22.4219 6.63715 22.4219H50.3871C50.8704 22.4219 51.2621 22.8136 51.2621 23.2969V42.7656C51.2621 46.6316 48.1281 49.7656 44.2621 49.7656H12.7621C8.89615 49.7656 5.76215 46.6316 5.76215 42.7656V23.2969Z`,
              fill: se,
            })),
            (e[12] = se),
            (e[13] = u));
        let d;
        e[14] !== oe || e[15] !== u
          ? ((d = (0, r.jsx)(`g`, { filter: oe, children: u })),
            (e[14] = oe),
            (e[15] = u),
            (e[16] = d))
          : (d = e[16]);
        let ce = `url(#${i}-filter2_di_11102_3530)`,
          le = `url(#${i}-paint2_linear_11102_3530)`,
          f;
        e[17] === le
          ? (f = e[18])
          : ((f = (0, r.jsx)(`path`, {
              d: `M6 20C6 16.134 9.13401 13 13 13H44.5C48.366 13 51.5 16.134 51.5 20V28.0938C51.5 31.0847 49.6785 32.9062 46.6875 32.9062H10.8125C7.82151 32.9062 6 31.0847 6 28.0938V20Z`,
              fill: le,
            })),
            (e[17] = le),
            (e[18] = f));
        let p;
        e[19] !== ce || e[20] !== f
          ? ((p = (0, r.jsx)(`g`, { filter: ce, children: f })),
            (e[19] = ce),
            (e[20] = f),
            (e[21] = p))
          : (p = e[21]);
        let ue = `url(#${i}-filter3_di_11102_3530)`,
          de = `url(#${i}-paint3_linear_11102_3530)`,
          m;
        e[22] === de
          ? (m = e[23])
          : ((m = (0, r.jsx)(`path`, {
              d: `M23.9939 33.6191C23.9939 32.5318 24.8753 31.6504 25.9626 31.6504H31.0683C32.1557 31.6504 33.0371 32.5318 33.0371 33.6191V35.6323C33.0371 36.7196 32.1557 37.6011 31.0683 37.6011H25.9626C24.8753 37.6011 23.9939 36.7196 23.9939 35.6323V33.6191Z`,
              fill: de,
            })),
            (e[22] = de),
            (e[23] = m));
        let h;
        e[24] !== ue || e[25] !== m
          ? ((h = (0, r.jsx)(`g`, { filter: ue, children: m })),
            (e[24] = ue),
            (e[25] = m),
            (e[26] = h))
          : (h = e[26]);
        let fe = `url(#${i}-paint4_linear_11102_3530)`,
          g;
        e[27] === fe
          ? (g = e[28])
          : ((g = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M20 20.4048C20 18.575 21.568 17 23.3896 17C25.2112 17 26.7792 18.575 26.7792 20.4048V24.5952C26.7792 26.425 25.2112 28 23.3896 28C21.568 28 20 26.425 20 24.5952V20.4048Z`,
              fill: fe,
            })),
            (e[27] = fe),
            (e[28] = g));
        let pe = `url(#${i}-paint5_linear_11102_3530)`,
          _;
        e[29] === pe
          ? (_ = e[30])
          : ((_ = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M31.2208 20.4048C31.2208 18.575 32.7888 17 34.6104 17C36.432 17 38 18.575 38 20.4048V24.5952C38 26.425 36.432 28 34.6104 28C32.7888 28 31.2208 26.425 31.2208 24.5952V20.4048Z`,
              fill: pe,
            })),
            (e[29] = pe),
            (e[30] = _));
        let me, he;
        e[31] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((me = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `23.3895`,
              cy: `20.4098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (he = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `34.5839`,
              cy: `20.4098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (e[31] = me),
            (e[32] = he))
          : ((me = e[31]), (he = e[32]));
        let ge = `${i}-filter0_ii_11102_3530`,
          _e,
          ve,
          ye,
          be,
          v,
          xe;
        e[33] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((_e = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ve = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ye = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (be = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (v = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (xe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[33] = _e),
            (e[34] = ve),
            (e[35] = ye),
            (e[36] = be),
            (e[37] = v),
            (e[38] = xe))
          : ((_e = e[33]),
            (ve = e[34]),
            (ye = e[35]),
            (be = e[36]),
            (v = e[37]),
            (xe = e[38]));
        let y;
        e[39] === o.matrix0
          ? (y = e[40])
          : ((y = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[39] = o.matrix0),
            (e[40] = y));
        let Se, Ce, we, Te, Ee, De, Oe;
        e[41] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Se = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3530`,
            })),
            (Ce = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (we = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (Te = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ee = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (De = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (Oe = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3530`,
              result: `effect2_innerShadow_11102_3530`,
            })),
            (e[41] = Se),
            (e[42] = Ce),
            (e[43] = we),
            (e[44] = Te),
            (e[45] = Ee),
            (e[46] = De),
            (e[47] = Oe))
          : ((Se = e[41]),
            (Ce = e[42]),
            (we = e[43]),
            (Te = e[44]),
            (Ee = e[45]),
            (De = e[46]),
            (Oe = e[47]));
        let b;
        e[48] !== ge || e[49] !== y
          ? ((b = (0, r.jsxs)(`filter`, {
              id: ge,
              x: `17.1267`,
              y: `3.20264`,
              width: `22.7291`,
              height: `14.3646`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [_e, ve, ye, be, v, xe, y, Se, Ce, we, Te, Ee, De, Oe],
            })),
            (e[48] = ge),
            (e[49] = y),
            (e[50] = b))
          : (b = e[50]);
        let ke = `${i}-filter1_ii_11102_3530`,
          Ae,
          je,
          x,
          S,
          C,
          w;
        e[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ae = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (je = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (x = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (S = (0, r.jsx)(`feOffset`, { dx: `2`, dy: `1` })),
            (C = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (w = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[51] = Ae),
            (e[52] = je),
            (e[53] = x),
            (e[54] = S),
            (e[55] = C),
            (e[56] = w))
          : ((Ae = e[51]),
            (je = e[52]),
            (x = e[53]),
            (S = e[54]),
            (C = e[55]),
            (w = e[56]));
        let T;
        e[57] === o.matrix0
          ? (T = e[58])
          : ((T = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[57] = o.matrix0),
            (e[58] = T));
        let Me, Ne, Pe, Fe, Ie;
        e[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Me = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3530`,
            })),
            (Ne = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Pe = (0, r.jsx)(`feOffset`, { dx: `-2` })),
            (Fe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ie = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[59] = Me),
            (e[60] = Ne),
            (e[61] = Pe),
            (e[62] = Fe),
            (e[63] = Ie))
          : ((Me = e[59]),
            (Ne = e[60]),
            (Pe = e[61]),
            (Fe = e[62]),
            (Ie = e[63]));
        let E;
        e[64] === o.matrix0
          ? (E = e[65])
          : ((E = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[64] = o.matrix0),
            (e[65] = E));
        let D;
        e[66] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow_11102_3530`,
              result: `effect2_innerShadow_11102_3530`,
            })),
            (e[66] = D))
          : (D = e[66]);
        let O;
        e[67] !== ke || e[68] !== T || e[69] !== E
          ? ((O = (0, r.jsxs)(`filter`, {
              id: ke,
              x: `3.76215`,
              y: `22.4219`,
              width: `49.5`,
              height: `28.3438`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ae, je, x, S, C, w, T, Me, Ne, Pe, Fe, Ie, E, D],
            })),
            (e[67] = ke),
            (e[68] = T),
            (e[69] = E),
            (e[70] = O))
          : (O = e[70]);
        let Le = `${i}-filter2_di_11102_3530`,
          Re,
          ze,
          Be,
          Ve,
          k,
          He,
          A,
          Ue,
          We,
          Ge,
          Ke,
          qe;
        e[71] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Re = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ze = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Be = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (Ve = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (k = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (He = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`,
            })),
            (A = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3530`,
            })),
            (Ue = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3530`,
              result: `shape`,
            })),
            (We = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ge = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (Ke = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (qe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[71] = Re),
            (e[72] = ze),
            (e[73] = Be),
            (e[74] = Ve),
            (e[75] = k),
            (e[76] = He),
            (e[77] = A),
            (e[78] = Ue),
            (e[79] = We),
            (e[80] = Ge),
            (e[81] = Ke),
            (e[82] = qe))
          : ((Re = e[71]),
            (ze = e[72]),
            (Be = e[73]),
            (Ve = e[74]),
            (k = e[75]),
            (He = e[76]),
            (A = e[77]),
            (Ue = e[78]),
            (We = e[79]),
            (Ge = e[80]),
            (Ke = e[81]),
            (qe = e[82]));
        let j;
        e[83] === o.matrix0
          ? (j = e[84])
          : ((j = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[83] = o.matrix0),
            (e[84] = j));
        let Je;
        e[85] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Je = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3530`,
            })),
            (e[85] = Je))
          : (Je = e[85]);
        let M;
        e[86] !== Le || e[87] !== j
          ? ((M = (0, r.jsxs)(`filter`, {
              id: Le,
              x: `4`,
              y: `12`,
              width: `49.5`,
              height: `23.9062`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Re, ze, Be, Ve, k, He, A, Ue, We, Ge, Ke, qe, j, Je],
            })),
            (e[86] = Le),
            (e[87] = j),
            (e[88] = M))
          : (M = e[88]);
        let Ye = `${i}-filter3_di_11102_3530`,
          Xe,
          Ze,
          Qe,
          $e,
          et,
          tt,
          N,
          nt,
          P,
          F,
          I,
          L,
          rt,
          R;
        e[89] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Xe = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ze = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Qe = (0, r.jsx)(`feOffset`, { dx: `0.5`, dy: `0.5` })),
            ($e = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (et = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (tt = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (N = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_11102_3530`,
            })),
            (nt = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_11102_3530`,
              result: `shape`,
            })),
            (P = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (F = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (I = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (L = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (rt = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0`,
            })),
            (R = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_11102_3530`,
            })),
            (e[89] = Xe),
            (e[90] = Ze),
            (e[91] = Qe),
            (e[92] = $e),
            (e[93] = et),
            (e[94] = tt),
            (e[95] = N),
            (e[96] = nt),
            (e[97] = P),
            (e[98] = F),
            (e[99] = I),
            (e[100] = L),
            (e[101] = rt),
            (e[102] = R))
          : ((Xe = e[89]),
            (Ze = e[90]),
            (Qe = e[91]),
            ($e = e[92]),
            (et = e[93]),
            (tt = e[94]),
            (N = e[95]),
            (nt = e[96]),
            (P = e[97]),
            (F = e[98]),
            (I = e[99]),
            (L = e[100]),
            (rt = e[101]),
            (R = e[102]));
        let z;
        e[103] === Ye
          ? (z = e[104])
          : ((z = (0, r.jsxs)(`filter`, {
              id: Ye,
              x: `23.4939`,
              y: `31.1504`,
              width: `11.0432`,
              height: `7.95068`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Xe, Ze, Qe, $e, et, tt, N, nt, P, F, I, L, rt, R],
            })),
            (e[103] = Ye),
            (e[104] = z));
        let B = `${i}-paint0_linear_11102_3530`,
          V;
        e[105] === o.color1
          ? (V = e[106])
          : ((V = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[105] = o.color1),
            (e[106] = V));
        let H;
        e[107] === o.color2
          ? (H = e[108])
          : ((H = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color2 })),
            (e[107] = o.color2),
            (e[108] = H));
        let U;
        e[109] !== B || e[110] !== V || e[111] !== H
          ? ((U = (0, r.jsxs)(`linearGradient`, {
              id: B,
              x1: `28.4913`,
              y1: `5.20264`,
              x2: `28.4913`,
              y2: `13.7437`,
              gradientUnits: `userSpaceOnUse`,
              children: [V, H],
            })),
            (e[109] = B),
            (e[110] = V),
            (e[111] = H),
            (e[112] = U))
          : (U = e[112]);
        let W = `${i}-paint1_linear_11102_3530`,
          G;
        e[113] === o.color3
          ? (G = e[114])
          : ((G = (0, r.jsx)(`stop`, { stopColor: o.color3 })),
            (e[113] = o.color3),
            (e[114] = G));
        let K;
        e[115] === o.color4
          ? (K = e[116])
          : ((K = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color4 })),
            (e[115] = o.color4),
            (e[116] = K));
        let q;
        e[117] !== W || e[118] !== G || e[119] !== K
          ? ((q = (0, r.jsxs)(`linearGradient`, {
              id: W,
              x1: `28.5121`,
              y1: `22.4219`,
              x2: `28.5121`,
              y2: `49.7656`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (e[117] = W),
            (e[118] = G),
            (e[119] = K),
            (e[120] = q))
          : (q = e[120]);
        let J = `${i}-paint2_linear_11102_3530`,
          Y;
        e[121] === o.color5
          ? (Y = e[122])
          : ((Y = (0, r.jsx)(`stop`, { stopColor: o.color5 })),
            (e[121] = o.color5),
            (e[122] = Y));
        let X;
        e[123] === o.color6
          ? (X = e[124])
          : ((X = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color6 })),
            (e[123] = o.color6),
            (e[124] = X));
        let Z;
        e[125] !== J || e[126] !== Y || e[127] !== X
          ? ((Z = (0, r.jsxs)(`linearGradient`, {
              id: J,
              x1: `28.75`,
              y1: `13`,
              x2: `28.75`,
              y2: `32.25`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (e[125] = J),
            (e[126] = Y),
            (e[127] = X),
            (e[128] = Z))
          : (Z = e[128]);
        let Q = `${i}-paint3_linear_11102_3530`,
          $,
          it;
        e[129] === Symbol.for(`react.memo_cache_sentinel`)
          ? (($ = (0, r.jsx)(`stop`, { stopColor: `#F7F0BB` })),
            (it = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#F5EFB7` })),
            (e[129] = $),
            (e[130] = it))
          : (($ = e[129]), (it = e[130]));
        let at;
        e[131] === Q
          ? (at = e[132])
          : ((at = (0, r.jsxs)(`linearGradient`, {
              id: Q,
              x1: `28.5155`,
              y1: `32.9629`,
              x2: `28.5155`,
              y2: `39.1323`,
              gradientUnits: `userSpaceOnUse`,
              children: [$, it],
            })),
            (e[131] = Q),
            (e[132] = at));
        let ot = `${i}-paint4_linear_11102_3530`,
          st,
          ct;
        e[133] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((st = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (ct = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[133] = st),
            (e[134] = ct))
          : ((st = e[133]), (ct = e[134]));
        let lt;
        e[135] === ot
          ? (lt = e[136])
          : ((lt = (0, r.jsxs)(`linearGradient`, {
              id: ot,
              x1: `23.3896`,
              y1: `17`,
              x2: `23.3896`,
              y2: `28`,
              gradientUnits: `userSpaceOnUse`,
              children: [st, ct],
            })),
            (e[135] = ot),
            (e[136] = lt));
        let ut = `${i}-paint5_linear_11102_3530`,
          dt,
          ft;
        e[137] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((dt = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (ft = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[137] = dt),
            (e[138] = ft))
          : ((dt = e[137]), (ft = e[138]));
        let pt;
        e[139] === ut
          ? (pt = e[140])
          : ((pt = (0, r.jsxs)(`linearGradient`, {
              id: ut,
              x1: `34.6104`,
              y1: `17`,
              x2: `34.6104`,
              y2: `28`,
              gradientUnits: `userSpaceOnUse`,
              children: [dt, ft],
            })),
            (e[139] = ut),
            (e[140] = pt));
        let mt;
        e[141] !== Z ||
        e[142] !== at ||
        e[143] !== lt ||
        e[144] !== pt ||
        e[145] !== b ||
        e[146] !== O ||
        e[147] !== M ||
        e[148] !== z ||
        e[149] !== U ||
        e[150] !== q
          ? ((mt = (0, r.jsxs)(`defs`, {
              children: [b, O, M, z, U, q, Z, at, lt, pt],
            })),
            (e[141] = Z),
            (e[142] = at),
            (e[143] = lt),
            (e[144] = pt),
            (e[145] = b),
            (e[146] = O),
            (e[147] = M),
            (e[148] = z),
            (e[149] = U),
            (e[150] = q),
            (e[151] = mt))
          : (mt = e[151]);
        let ht;
        return (
          e[152] !== n ||
          e[153] !== d ||
          e[154] !== mt ||
          e[155] !== p ||
          e[156] !== h ||
          e[157] !== g ||
          e[158] !== _ ||
          e[159] !== c ||
          e[160] !== l
            ? ((ht = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...n,
                children: [c, l, d, p, h, g, _, me, he, mt],
              })),
              (e[152] = n),
              (e[153] = d),
              (e[154] = mt),
              (e[155] = p),
              (e[156] = h),
              (e[157] = g),
              (e[158] = _),
              (e[159] = c),
              (e[160] = l),
              (e[161] = ht))
            : (ht = e[161]),
          ht
        );
      }),
      (o = (ee) => {
        let e = (0, te.c)(151),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          ie = `url(#${i}-filter0_i_14853_20909)`,
          ae = `url(#${i}-paint0_linear_14853_20909)`,
          s;
        e[5] === ae
          ? (s = e[6])
          : ((s = (0, r.jsx)(`path`, {
              d: `M6.1167 5.10518C6.1167 3.28324 7.54178 1.85815 9.36372 1.85815H10.9872C12.8092 1.85815 14.2343 3.28324 14.2343 5.10518V5.91693H12.6107V5.10518C12.6107 4.19421 11.8982 3.48167 10.9872 3.48167H9.36372C8.45275 3.48167 7.74021 4.19421 7.74021 5.10518V5.91693H6.1167V5.10518Z`,
              fill: ae,
            })),
            (e[5] = ae),
            (e[6] = s));
        let c;
        e[7] !== ie || e[8] !== s
          ? ((c = (0, r.jsx)(`g`, { filter: ie, children: s })),
            (e[7] = ie),
            (e[8] = s),
            (e[9] = c))
          : (c = e[9]);
        let l;
        e[10] === o.color0
          ? (l = e[11])
          : ((l = (0, r.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M18.293 9.26758V14.3078C18.293 16.1026 16.8408 17.5548 15.0459 17.5548H5.30488C3.51001 17.5548 2.05787 16.1026 2.05786 14.3078V9.26758H18.293Z`,
              fill: o.color0,
            })),
            (e[10] = o.color0),
            (e[11] = l));
        let oe = `url(#${i}-filter1_ii_14853_20909)`,
          se = `url(#${i}-paint1_linear_14853_20909)`,
          u;
        e[12] === se
          ? (u = e[13])
          : ((u = (0, r.jsx)(`path`, {
              d: `M2.05786 8.32031C2.05786 8.14772 2.19777 8.00781 2.37036 8.00781H17.9954C18.168 8.00781 18.3079 8.14772 18.3079 8.32031V15.2734C18.3079 16.6541 17.1886 17.7734 15.8079 17.7734H4.55786C3.17715 17.7734 2.05786 16.6541 2.05786 15.2734V8.32031Z`,
              fill: se,
            })),
            (e[12] = se),
            (e[13] = u));
        let d;
        e[14] !== oe || e[15] !== u
          ? ((d = (0, r.jsx)(`g`, { filter: oe, children: u })),
            (e[14] = oe),
            (e[15] = u),
            (e[16] = d))
          : (d = e[16]);
        let ce = `url(#${i}-filter2_di_14853_20909)`,
          le = `url(#${i}-paint2_linear_14853_20909)`,
          f;
        e[17] === le
          ? (f = e[18])
          : ((f = (0, r.jsx)(`path`, {
              d: `M2.05786 7.30469C2.05786 5.92398 3.17715 4.80469 4.55786 4.80469H15.8079C17.1886 4.80469 18.3079 5.92398 18.3079 7.30469V10.1953C18.3079 11.2635 17.6573 11.9141 16.5891 11.9141H3.77661C2.7084 11.9141 2.05786 11.2635 2.05786 10.1953V7.30469Z`,
              fill: le,
            })),
            (e[17] = le),
            (e[18] = f));
        let p;
        e[19] !== ce || e[20] !== f
          ? ((p = (0, r.jsx)(`g`, { filter: ce, children: f })),
            (e[19] = ce),
            (e[20] = f),
            (e[21] = p))
          : (p = e[21]);
        let ue = `url(#${i}-filter3_di_14853_20909)`,
          de = `url(#${i}-paint3_linear_14853_20909)`,
          m;
        e[22] === de
          ? (m = e[23])
          : ((m = (0, r.jsx)(`path`, {
              d: `M8.56921 12.0068C8.56921 11.6185 8.88401 11.3037 9.27234 11.3037H11.0958C11.4841 11.3037 11.7989 11.6185 11.7989 12.0068V12.7258C11.7989 13.1142 11.4841 13.429 11.0958 13.429H9.27234C8.88401 13.429 8.56921 13.1142 8.56921 12.7258V12.0068Z`,
              fill: de,
            })),
            (e[22] = de),
            (e[23] = m));
        let h;
        e[24] !== ue || e[25] !== m
          ? ((h = (0, r.jsx)(`g`, { filter: ue, children: m })),
            (e[24] = ue),
            (e[25] = m),
            (e[26] = h))
          : (h = e[26]);
        let fe = `url(#${i}-eye-gradient)`,
          g;
        e[27] === fe
          ? (g = e[28])
          : ((g = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.66016 7.60764C6.66016 6.85137 7.21975 6.25 7.97603 6.25C8.7323 6.25 9.29189 6.85137 9.29189 7.60764V9.27859C9.29189 10.0349 8.7323 10.6362 7.97603 10.6362C7.21975 10.6362 6.66016 10.0349 6.66016 9.27859V7.60764Z`,
              fill: fe,
            })),
            (e[27] = fe),
            (e[28] = g));
        let pe = `url(#${i}-eye-gradient)`,
          _;
        e[29] === pe
          ? (_ = e[30])
          : ((_ = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M11.0762 7.60764C11.0762 6.85137 11.6358 6.25 12.392 6.25C13.1483 6.25 13.7079 6.85137 13.7079 7.60764V9.27859C13.7079 10.0349 13.1483 10.6362 12.392 10.6362C11.6358 10.6362 11.0762 10.0349 11.0762 9.27859V7.60764Z`,
              fill: pe,
            })),
            (e[29] = pe),
            (e[30] = _));
        let me = `${i}-filter0_i_14853_20909`,
          he,
          ge,
          _e,
          ve,
          ye,
          be;
        e[31] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((he = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ge = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (_e = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ve = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (ye = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (be = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[31] = he),
            (e[32] = ge),
            (e[33] = _e),
            (e[34] = ve),
            (e[35] = ye),
            (e[36] = be))
          : ((he = e[31]),
            (ge = e[32]),
            (_e = e[33]),
            (ve = e[34]),
            (ye = e[35]),
            (be = e[36]));
        let v;
        e[37] === o.matrix0
          ? (v = e[38])
          : ((v = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[37] = o.matrix0),
            (e[38] = v));
        let xe;
        e[39] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((xe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20909`,
            })),
            (e[39] = xe))
          : (xe = e[39]);
        let y;
        e[40] !== me || e[41] !== v
          ? ((y = (0, r.jsxs)(`filter`, {
              id: me,
              x: `6.1167`,
              y: `1.85815`,
              width: `8.11755`,
              height: `4.55884`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [he, ge, _e, ve, ye, be, v, xe],
            })),
            (e[40] = me),
            (e[41] = v),
            (e[42] = y))
          : (y = e[42]);
        let Se = `${i}-filter1_ii_14853_20909`,
          Ce,
          we,
          Te,
          Ee,
          De,
          Oe;
        e[43] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ce = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (we = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Te = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ee = (0, r.jsx)(`feOffset`, { dx: `0.5`, dy: `0.5` })),
            (De = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Oe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[43] = Ce),
            (e[44] = we),
            (e[45] = Te),
            (e[46] = Ee),
            (e[47] = De),
            (e[48] = Oe))
          : ((Ce = e[43]),
            (we = e[44]),
            (Te = e[45]),
            (Ee = e[46]),
            (De = e[47]),
            (Oe = e[48]));
        let b;
        e[49] === o.matrix0
          ? (b = e[50])
          : ((b = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[49] = o.matrix0),
            (e[50] = b));
        let ke, Ae, je, x, S;
        e[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ke = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20909`,
            })),
            (Ae = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (je = (0, r.jsx)(`feOffset`, { dx: `-0.5` })),
            (x = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (S = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[51] = ke),
            (e[52] = Ae),
            (e[53] = je),
            (e[54] = x),
            (e[55] = S))
          : ((ke = e[51]),
            (Ae = e[52]),
            (je = e[53]),
            (x = e[54]),
            (S = e[55]));
        let C;
        e[56] === o.matrix0
          ? (C = e[57])
          : ((C = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[56] = o.matrix0),
            (e[57] = C));
        let w;
        e[58] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect1_innerShadow_14853_20909`,
              result: `effect2_innerShadow_14853_20909`,
            })),
            (e[58] = w))
          : (w = e[58]);
        let T;
        e[59] !== Se || e[60] !== b || e[61] !== C
          ? ((T = (0, r.jsxs)(`filter`, {
              id: Se,
              x: `1.55786`,
              y: `8.00781`,
              width: `17.25`,
              height: `10.2656`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ce, we, Te, Ee, De, Oe, b, ke, Ae, je, x, S, C, w],
            })),
            (e[59] = Se),
            (e[60] = b),
            (e[61] = C),
            (e[62] = T))
          : (T = e[62]);
        let Me = `${i}-filter2_di_14853_20909`,
          Ne,
          Pe,
          Fe,
          Ie,
          E,
          D,
          O,
          Le,
          Re,
          ze,
          Be,
          Ve;
        e[63] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ne = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Pe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Fe = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (Ie = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (E = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (D = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0`,
            })),
            (O = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20909`,
            })),
            (Le = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20909`,
              result: `shape`,
            })),
            (Re = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ze = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (Be = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ve = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[63] = Ne),
            (e[64] = Pe),
            (e[65] = Fe),
            (e[66] = Ie),
            (e[67] = E),
            (e[68] = D),
            (e[69] = O),
            (e[70] = Le),
            (e[71] = Re),
            (e[72] = ze),
            (e[73] = Be),
            (e[74] = Ve))
          : ((Ne = e[63]),
            (Pe = e[64]),
            (Fe = e[65]),
            (Ie = e[66]),
            (E = e[67]),
            (D = e[68]),
            (O = e[69]),
            (Le = e[70]),
            (Re = e[71]),
            (ze = e[72]),
            (Be = e[73]),
            (Ve = e[74]));
        let k;
        e[75] === o.matrix0
          ? (k = e[76])
          : ((k = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[75] = o.matrix0),
            (e[76] = k));
        let He;
        e[77] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((He = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20909`,
            })),
            (e[77] = He))
          : (He = e[77]);
        let A;
        e[78] !== Me || e[79] !== k
          ? ((A = (0, r.jsxs)(`filter`, {
              id: Me,
              x: `1.05786`,
              y: `4.30469`,
              width: `18.25`,
              height: `9.10938`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ne, Pe, Fe, Ie, E, D, O, Le, Re, ze, Be, Ve, k, He],
            })),
            (e[78] = Me),
            (e[79] = k),
            (e[80] = A))
          : (A = e[80]);
        let Ue = `${i}-filter3_di_14853_20909`,
          We,
          Ge,
          Ke,
          qe,
          j,
          Je,
          M,
          Ye,
          Xe,
          Ze,
          Qe,
          $e,
          et,
          tt;
        e[81] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((We = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ge = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ke = (0, r.jsx)(`feOffset`, { dx: `0.5`, dy: `0.5` })),
            (qe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (j = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `out`,
            })),
            (Je = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0`,
            })),
            (M = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `BackgroundImageFix`,
              result: `effect1_dropShadow_14853_20909`,
            })),
            (Ye = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `effect1_dropShadow_14853_20909`,
              result: `shape`,
            })),
            (Xe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ze = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (Qe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            ($e = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (et = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0`,
            })),
            (tt = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect2_innerShadow_14853_20909`,
            })),
            (e[81] = We),
            (e[82] = Ge),
            (e[83] = Ke),
            (e[84] = qe),
            (e[85] = j),
            (e[86] = Je),
            (e[87] = M),
            (e[88] = Ye),
            (e[89] = Xe),
            (e[90] = Ze),
            (e[91] = Qe),
            (e[92] = $e),
            (e[93] = et),
            (e[94] = tt))
          : ((We = e[81]),
            (Ge = e[82]),
            (Ke = e[83]),
            (qe = e[84]),
            (j = e[85]),
            (Je = e[86]),
            (M = e[87]),
            (Ye = e[88]),
            (Xe = e[89]),
            (Ze = e[90]),
            (Qe = e[91]),
            ($e = e[92]),
            (et = e[93]),
            (tt = e[94]));
        let N;
        e[95] === Ue
          ? (N = e[96])
          : ((N = (0, r.jsxs)(`filter`, {
              id: Ue,
              x: `8.06921`,
              y: `10.8037`,
              width: `5.22974`,
              height: `4.12524`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [We, Ge, Ke, qe, j, Je, M, Ye, Xe, Ze, Qe, $e, et, tt],
            })),
            (e[95] = Ue),
            (e[96] = N));
        let nt = `${i}-paint0_linear_14853_20909`,
          P;
        e[97] === o.color1
          ? (P = e[98])
          : ((P = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[97] = o.color1),
            (e[98] = P));
        let F, I;
        e[99] === o.color2
          ? ((F = e[100]), (I = e[101]))
          : ((F = (0, r.jsx)(`stop`, {
              offset: `0.687187`,
              stopColor: o.color2,
            })),
            (I = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color2 })),
            (e[99] = o.color2),
            (e[100] = F),
            (e[101] = I));
        let L;
        e[102] !== nt || e[103] !== P || e[104] !== F || e[105] !== I
          ? ((L = (0, r.jsxs)(`linearGradient`, {
              id: nt,
              x1: `10.1755`,
              y1: `1.85815`,
              x2: `10.1755`,
              y2: `4.90854`,
              gradientUnits: `userSpaceOnUse`,
              children: [P, F, I],
            })),
            (e[102] = nt),
            (e[103] = P),
            (e[104] = F),
            (e[105] = I),
            (e[106] = L))
          : (L = e[106]);
        let rt = `${i}-paint1_linear_14853_20909`,
          R;
        e[107] === o.color3
          ? (R = e[108])
          : ((R = (0, r.jsx)(`stop`, { stopColor: o.color3 })),
            (e[107] = o.color3),
            (e[108] = R));
        let z;
        e[109] === o.color4
          ? (z = e[110])
          : ((z = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color4 })),
            (e[109] = o.color4),
            (e[110] = z));
        let B;
        e[111] !== rt || e[112] !== R || e[113] !== z
          ? ((B = (0, r.jsxs)(`linearGradient`, {
              id: rt,
              x1: `10.1829`,
              y1: `8.00781`,
              x2: `10.1829`,
              y2: `17.7734`,
              gradientUnits: `userSpaceOnUse`,
              children: [R, z],
            })),
            (e[111] = rt),
            (e[112] = R),
            (e[113] = z),
            (e[114] = B))
          : (B = e[114]);
        let V = `${i}-paint2_linear_14853_20909`,
          H;
        e[115] === o.color5
          ? (H = e[116])
          : ((H = (0, r.jsx)(`stop`, { stopColor: o.color5 })),
            (e[115] = o.color5),
            (e[116] = H));
        let U;
        e[117] === o.color6
          ? (U = e[118])
          : ((U = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color6 })),
            (e[117] = o.color6),
            (e[118] = U));
        let W;
        e[119] !== V || e[120] !== H || e[121] !== U
          ? ((W = (0, r.jsxs)(`linearGradient`, {
              id: V,
              x1: `10.1829`,
              y1: `4.80469`,
              x2: `10.1829`,
              y2: `11.6797`,
              gradientUnits: `userSpaceOnUse`,
              children: [H, U],
            })),
            (e[119] = V),
            (e[120] = H),
            (e[121] = U),
            (e[122] = W))
          : (W = e[122]);
        let G = `${i}-paint3_linear_14853_20909`,
          K,
          q;
        e[123] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((K = (0, r.jsx)(`stop`, { stopColor: `#F7F0BB` })),
            (q = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#F5EFB7` })),
            (e[123] = K),
            (e[124] = q))
          : ((K = e[123]), (q = e[124]));
        let J;
        e[125] === G
          ? (J = e[126])
          : ((J = (0, r.jsxs)(`linearGradient`, {
              id: G,
              x1: `10.1841`,
              y1: `11.7725`,
              x2: `10.1841`,
              y2: `13.9758`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (e[125] = G),
            (e[126] = J));
        let Y = `${i}-eye-gradient`,
          X,
          Z;
        e[127] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (X = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[127] = X),
            (e[128] = Z))
          : ((X = e[127]), (Z = e[128]));
        let Q;
        e[129] === Y
          ? (Q = e[130])
          : ((Q = (0, r.jsxs)(`linearGradient`, {
              id: Y,
              x1: `0`,
              y1: `6.25`,
              x2: `0`,
              y2: `10.6362`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, X],
            })),
            (e[129] = Y),
            (e[130] = Q));
        let $;
        e[131] !== Q ||
        e[132] !== y ||
        e[133] !== T ||
        e[134] !== A ||
        e[135] !== N ||
        e[136] !== L ||
        e[137] !== B ||
        e[138] !== W ||
        e[139] !== J
          ? (($ = (0, r.jsxs)(`defs`, {
              children: [y, T, A, N, L, B, W, J, Q],
            })),
            (e[131] = Q),
            (e[132] = y),
            (e[133] = T),
            (e[134] = A),
            (e[135] = N),
            (e[136] = L),
            (e[137] = B),
            (e[138] = W),
            (e[139] = J),
            (e[140] = $))
          : ($ = e[140]);
        let it;
        return (
          e[141] !== n ||
          e[142] !== d ||
          e[143] !== $ ||
          e[144] !== p ||
          e[145] !== h ||
          e[146] !== g ||
          e[147] !== _ ||
          e[148] !== c ||
          e[149] !== l
            ? ((it = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...n,
                children: [c, l, d, p, h, g, _, $],
              })),
              (e[141] = n),
              (e[142] = d),
              (e[143] = $),
              (e[144] = p),
              (e[145] = h),
              (e[146] = g),
              (e[147] = _),
              (e[148] = c),
              (e[149] = l),
              (e[150] = it))
            : (it = e[150]),
          it
        );
      }));
  }))();
}
export { o as n, ie as r, a as t };
//# sourceMappingURL=Brief-7d3b18fe2ab3.js.map
