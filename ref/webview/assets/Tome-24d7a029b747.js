import { n as ee } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as e, eln as t, sfn as n } from "./app-shared-122c56612a72.js";
var te, ne, r, i, re, a, o;
function s() {
  return (s = ee(() => {
    ((te = n()),
      (ne = e()),
      (r = t()),
      (i = {
        default: {
          color0: `#CB5D4D`,
          color1: `#FFA597`,
          color2: `#F78D7C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.898039 0 0 0 0 0.772549 0 0 0 0 0.470588 0 0 0 0.35 0`,
        },
        orange: {
          color0: `#CE7611`,
          color1: `#FFB455`,
          color2: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
          matrix1: `0 0 0 0 0.956863 0 0 0 0 0.894118 0 0 0 0 0.854902 0 0 0 0.5 0`,
        },
        yellow: {
          color0: `#DDA262`,
          color1: `#FFE742`,
          color2: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.898039 0 0 0 0 0.772549 0 0 0 0 0.470588 0 0 0 0.35 0`,
        },
        green: {
          color0: `#2DAF26`,
          color1: `#A9E597`,
          color2: `#7DCC60`,
          matrix0: `0 0 0 0 0.952798 0 0 0 0 1 0 0 0 0 0.981248 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.39987 0 0 0 0 0.8753 0 0 0 0 0.726644 0 0 0 0.35 0`,
        },
        blue: {
          color0: `#3080DF`,
          color1: `#7CB6FF`,
          color2: `#3689EB`,
          matrix0: `0 0 0 0 0.978558 0 0 0 0 0.988062 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.621214 0 0 0 0 0.786966 0 0 0 0 1 0 0 0 0.35 0`,
        },
        purple: {
          color0: `#7E4DE0`,
          color1: `#B99EF8`,
          color2: `#A47AF5`,
          matrix0: `0 0 0 0 0.988119 0 0 0 0 0.984342 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.799884 0 0 0 0 0.721861 0 0 0 0 1 0 0 0 0.35 0`,
        },
        pink: {
          color0: `#C74F87`,
          color1: `#F886B7`,
          color2: `#EE569F`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.981267 0 0 0 0 0.987916 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.653784 0 0 0 0 0.793896 0 0 0 0.35 0`,
        },
      }),
      (re = (ee) => i[ee ?? `default`] ?? i.default),
      (a = (ee) => {
        let e = (0, te.c)(155),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          s = `url(#${i}-filter0_ii_11102_3517)`,
          ie = `url(#${i}-paint0_linear_11102_3517)`,
          c;
        e[5] === ie
          ? (c = e[6])
          : ((c = (0, r.jsx)(`path`, {
              d: `M28 48.9424C27.2741 48.9424 26.4963 48.735 25.6667 48.2683C19.9889 45.1054 13.1445 44.3794 7.46671 45.6498C4.20004 46.3757 2.33337 45.2609 2.33337 41.9165V14.9794C2.33337 12.8535 3.34449 11.0387 5.83337 10.1572C13.1186 7.61648 22.6593 9.12018 28 13.7609C33.3408 9.12018 42.8815 7.61648 50.1667 10.1572C52.6556 11.0387 53.6667 12.8535 53.6667 14.9794V41.9165C53.6667 45.2609 51.8 46.3757 48.5334 45.6498C42.8556 44.3794 36.0112 45.1054 30.3334 48.2683C29.5037 48.735 28.726 48.9424 28 48.9424Z`,
              fill: ie,
            })),
            (e[5] = ie),
            (e[6] = c));
        let l;
        e[7] !== s || e[8] !== c
          ? ((l = (0, r.jsx)(`g`, { filter: s, children: c })),
            (e[7] = s),
            (e[8] = c),
            (e[9] = l))
          : (l = e[9]);
        let ae = `url(#${i}-filter1_f_11102_3517)`,
          u;
        e[10] === o.color0
          ? (u = e[11])
          : ((u = (0, r.jsx)(`path`, {
              d: `M6.9279 10.4232C13.9323 8.27107 24.3052 10.8082 27.9295 16.1619V45.3417C22.6896 42.1546 15.0157 41.2501 7.89516 42.0607C6.80205 42.1852 5.81348 41.3891 5.81348 40.339V11.9477C5.81348 11.2614 6.24302 10.6337 6.9279 10.4232Z`,
              fill: o.color0,
              fillOpacity: `0.7`,
            })),
            (e[10] = o.color0),
            (e[11] = u));
        let d;
        e[12] !== ae || e[13] !== u
          ? ((d = (0, r.jsx)(`g`, { filter: ae, children: u })),
            (e[12] = ae),
            (e[13] = u),
            (e[14] = d))
          : (d = e[14]);
        let oe = `url(#${i}-filter2_f_11102_3517)`,
          f;
        e[15] === o.color0
          ? (f = e[16])
          : ((f = (0, r.jsx)(`path`, {
              d: `M49.072 10.4232C42.0676 8.27107 31.6947 10.8082 28.0703 16.1619V45.3417C33.3102 42.1546 40.9842 41.2501 48.1047 42.0607C49.1978 42.1852 50.1864 41.3891 50.1864 40.339V11.9477C50.1864 11.2614 49.7569 10.6337 49.072 10.4232Z`,
              fill: o.color0,
              fillOpacity: `0.7`,
            })),
            (e[15] = o.color0),
            (e[16] = f));
        let p;
        e[17] !== f || e[18] !== oe
          ? ((p = (0, r.jsx)(`g`, { filter: oe, children: f })),
            (e[17] = f),
            (e[18] = oe),
            (e[19] = p))
          : (p = e[19]);
        let se = `url(#${i}-filter3_iii_11102_3517)`,
          ce = `url(#${i}-paint1_linear_11102_3517)`,
          m;
        e[20] === ce
          ? (m = e[21])
          : ((m = (0, r.jsx)(`path`, {
              d: `M8.24938 7.84545C15.1284 5.62951 24.4406 8.24179 28 13.7542V43.7986C22.8539 40.517 16.1923 39.5857 9.19933 40.4204C8.12578 40.5485 7.15491 39.7289 7.15491 38.6477V9.41509C7.15491 8.70844 7.57677 8.06212 8.24938 7.84545Z`,
              fill: ce,
            })),
            (e[20] = ce),
            (e[21] = m));
        let h;
        e[22] !== se || e[23] !== m
          ? ((h = (0, r.jsx)(`g`, { filter: se, children: m })),
            (e[22] = se),
            (e[23] = m),
            (e[24] = h))
          : (h = e[24]);
        let le = `url(#${i}-filter4_iii_11102_3517)`,
          ue = `url(#${i}-paint2_linear_11102_3517)`,
          g;
        e[25] === ue
          ? (g = e[26])
          : ((g = (0, r.jsx)(`path`, {
              d: `M47.7506 7.84545C40.8716 5.62951 31.5594 8.24179 28 13.7542V43.7986C33.1461 40.517 39.8077 39.5857 46.8007 40.4204C47.8742 40.5485 48.8451 39.7289 48.8451 38.6477V9.41509C48.8451 8.70844 48.4232 8.06212 47.7506 7.84545Z`,
              fill: ue,
            })),
            (e[25] = ue),
            (e[26] = g));
        let _;
        e[27] !== le || e[28] !== g
          ? ((_ = (0, r.jsx)(`g`, { filter: le, children: g })),
            (e[27] = le),
            (e[28] = g),
            (e[29] = _))
          : (_ = e[29]);
        let de = `url(#${i}-paint3_linear_11102_3517)`,
          v;
        e[30] === de
          ? (v = e[31])
          : ((v = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 25.9048C19 24.075 20.568 22.5 22.3896 22.5C24.2112 22.5 25.7792 24.075 25.7792 25.9048V30.0952C25.7792 31.925 24.2112 33.5 22.3896 33.5C20.568 33.5 19 31.925 19 30.0952V25.9048Z`,
              fill: de,
            })),
            (e[30] = de),
            (e[31] = v));
        let fe = `url(#${i}-paint4_linear_11102_3517)`,
          y;
        e[32] === fe
          ? (y = e[33])
          : ((y = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 25.9048C30.2208 24.075 31.7889 22.5 33.6104 22.5C35.432 22.5 37.0001 24.075 37.0001 25.9048V30.0952C37.0001 31.925 35.432 33.5 33.6104 33.5C31.7889 33.5 30.2208 31.925 30.2208 30.0952V25.9048Z`,
              fill: fe,
            })),
            (e[32] = fe),
            (e[33] = y));
        let pe, me;
        e[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pe = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `25.9098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (me = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `25.9098`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (e[34] = pe),
            (e[35] = me))
          : ((pe = e[34]), (me = e[35]));
        let he = `${i}-filter0_ii_11102_3517`,
          ge,
          _e,
          ve,
          ye,
          b,
          be;
        e[36] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ge = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (_e = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ve = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ye = (0, r.jsx)(`feOffset`, { dy: `2` })),
            (b = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (be = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[36] = ge),
            (e[37] = _e),
            (e[38] = ve),
            (e[39] = ye),
            (e[40] = b),
            (e[41] = be))
          : ((ge = e[36]),
            (_e = e[37]),
            (ve = e[38]),
            (ye = e[39]),
            (b = e[40]),
            (be = e[41]));
        let x;
        e[42] === o.matrix0
          ? (x = e[43])
          : ((x = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[42] = o.matrix0),
            (e[43] = x));
        let xe, Se, S, C, w;
        e[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((xe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3517`,
            })),
            (Se = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (S = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (C = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (w = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[44] = xe),
            (e[45] = Se),
            (e[46] = S),
            (e[47] = C),
            (e[48] = w))
          : ((xe = e[44]), (Se = e[45]), (S = e[46]), (C = e[47]), (w = e[48]));
        let T;
        e[49] === o.matrix1
          ? (T = e[50])
          : ((T = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[49] = o.matrix1),
            (e[50] = T));
        let Ce;
        e[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ce = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3517`,
              result: `effect2_innerShadow_11102_3517`,
            })),
            (e[51] = Ce))
          : (Ce = e[51]);
        let E;
        e[52] !== he || e[53] !== x || e[54] !== T
          ? ((E = (0, r.jsxs)(`filter`, {
              id: he,
              x: `2.33337`,
              y: `6.93042`,
              width: `51.3334`,
              height: `44.012`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ge, _e, ve, ye, b, be, x, xe, Se, S, C, w, T, Ce],
            })),
            (e[52] = he),
            (e[53] = x),
            (e[54] = T),
            (e[55] = E))
          : (E = e[55]);
        let we = `${i}-filter1_f_11102_3517`,
          D,
          O,
          Te;
        e[56] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (O = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Te = (0, r.jsx)(`feGaussianBlur`, {
              stdDeviation: `1`,
              result: `effect1_foregroundBlur_11102_3517`,
            })),
            (e[56] = D),
            (e[57] = O),
            (e[58] = Te))
          : ((D = e[56]), (O = e[57]), (Te = e[58]));
        let k;
        e[59] === we
          ? (k = e[60])
          : ((k = (0, r.jsxs)(`filter`, {
              id: we,
              x: `3.81348`,
              y: `7.65808`,
              width: `26.1161`,
              height: `39.6836`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [D, O, Te],
            })),
            (e[59] = we),
            (e[60] = k));
        let Ee = `${i}-filter2_f_11102_3517`,
          A,
          j,
          De;
        e[61] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (j = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (De = (0, r.jsx)(`feGaussianBlur`, {
              stdDeviation: `1`,
              result: `effect1_foregroundBlur_11102_3517`,
            })),
            (e[61] = A),
            (e[62] = j),
            (e[63] = De))
          : ((A = e[61]), (j = e[62]), (De = e[63]));
        let M;
        e[64] === Ee
          ? (M = e[65])
          : ((M = (0, r.jsxs)(`filter`, {
              id: Ee,
              x: `26.0703`,
              y: `7.65808`,
              width: `26.1161`,
              height: `39.6836`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [A, j, De],
            })),
            (e[64] = Ee),
            (e[65] = M));
        let Oe = `${i}-filter3_iii_11102_3517`,
          N,
          P,
          F,
          I,
          L,
          R,
          ke,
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
          z,
          Ve;
        e[66] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((N = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (P = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (F = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (I = (0, r.jsx)(`feOffset`, {})),
            (L = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (R = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ke = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
            })),
            (Ae = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3517`,
            })),
            (je = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Me = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (Ne = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Pe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Fe = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.956863 0 0 0 0 0.894118 0 0 0 0 0.854902 0 0 0 0.5 0`,
            })),
            (Ie = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3517`,
              result: `effect2_innerShadow_11102_3517`,
            })),
            (Le = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Re = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (ze = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Be = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (z = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (Ve = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3517`,
              result: `effect3_innerShadow_11102_3517`,
            })),
            (e[66] = N),
            (e[67] = P),
            (e[68] = F),
            (e[69] = I),
            (e[70] = L),
            (e[71] = R),
            (e[72] = ke),
            (e[73] = Ae),
            (e[74] = je),
            (e[75] = Me),
            (e[76] = Ne),
            (e[77] = Pe),
            (e[78] = Fe),
            (e[79] = Ie),
            (e[80] = Le),
            (e[81] = Re),
            (e[82] = ze),
            (e[83] = Be),
            (e[84] = z),
            (e[85] = Ve))
          : ((N = e[66]),
            (P = e[67]),
            (F = e[68]),
            (I = e[69]),
            (L = e[70]),
            (R = e[71]),
            (ke = e[72]),
            (Ae = e[73]),
            (je = e[74]),
            (Me = e[75]),
            (Ne = e[76]),
            (Pe = e[77]),
            (Fe = e[78]),
            (Ie = e[79]),
            (Le = e[80]),
            (Re = e[81]),
            (ze = e[82]),
            (Be = e[83]),
            (z = e[84]),
            (Ve = e[85]));
        let B;
        e[86] === Oe
          ? (B = e[87])
          : ((B = (0, r.jsxs)(`filter`, {
              id: Oe,
              x: `7.15491`,
              y: `5.05762`,
              width: `20.8451`,
              height: `39.741`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                N,
                P,
                F,
                I,
                L,
                R,
                ke,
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
                z,
                Ve,
              ],
            })),
            (e[86] = Oe),
            (e[87] = B));
        let He = `${i}-filter4_iii_11102_3517`,
          Ue,
          We,
          Ge,
          Ke,
          qe,
          Je,
          Ye,
          Xe,
          Ze,
          Qe,
          $e,
          et,
          tt,
          nt,
          rt,
          it,
          at,
          ot,
          V,
          st;
        e[88] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ue = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (We = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ge = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ke = (0, r.jsx)(`feOffset`, {})),
            (qe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Je = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ye = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
            })),
            (Xe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3517`,
            })),
            (Ze = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Qe = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            ($e = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (et = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (tt = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.956863 0 0 0 0 0.894118 0 0 0 0 0.854902 0 0 0 0.5 0`,
            })),
            (nt = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3517`,
              result: `effect2_innerShadow_11102_3517`,
            })),
            (rt = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (it = (0, r.jsx)(`feOffset`, { dy: `1` })),
            (at = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (ot = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (V = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (st = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_11102_3517`,
              result: `effect3_innerShadow_11102_3517`,
            })),
            (e[88] = Ue),
            (e[89] = We),
            (e[90] = Ge),
            (e[91] = Ke),
            (e[92] = qe),
            (e[93] = Je),
            (e[94] = Ye),
            (e[95] = Xe),
            (e[96] = Ze),
            (e[97] = Qe),
            (e[98] = $e),
            (e[99] = et),
            (e[100] = tt),
            (e[101] = nt),
            (e[102] = rt),
            (e[103] = it),
            (e[104] = at),
            (e[105] = ot),
            (e[106] = V),
            (e[107] = st))
          : ((Ue = e[88]),
            (We = e[89]),
            (Ge = e[90]),
            (Ke = e[91]),
            (qe = e[92]),
            (Je = e[93]),
            (Ye = e[94]),
            (Xe = e[95]),
            (Ze = e[96]),
            (Qe = e[97]),
            ($e = e[98]),
            (et = e[99]),
            (tt = e[100]),
            (nt = e[101]),
            (rt = e[102]),
            (it = e[103]),
            (at = e[104]),
            (ot = e[105]),
            (V = e[106]),
            (st = e[107]));
        let H;
        e[108] === He
          ? (H = e[109])
          : ((H = (0, r.jsxs)(`filter`, {
              id: He,
              x: `28`,
              y: `5.05762`,
              width: `20.8451`,
              height: `39.741`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                Ue,
                We,
                Ge,
                Ke,
                qe,
                Je,
                Ye,
                Xe,
                Ze,
                Qe,
                $e,
                et,
                tt,
                nt,
                rt,
                it,
                at,
                ot,
                V,
                st,
              ],
            })),
            (e[108] = He),
            (e[109] = H));
        let U = `${i}-paint0_linear_11102_3517`,
          W;
        e[110] === o.color1
          ? (W = e[111])
          : ((W = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[110] = o.color1),
            (e[111] = W));
        let G;
        e[112] === o.color2
          ? (G = e[113])
          : ((G = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color2 })),
            (e[112] = o.color2),
            (e[113] = G));
        let K;
        e[114] !== U || e[115] !== W || e[116] !== G
          ? ((K = (0, r.jsxs)(`linearGradient`, {
              id: U,
              x1: `28`,
              y1: `12.1746`,
              x2: `28`,
              y2: `48.1422`,
              gradientUnits: `userSpaceOnUse`,
              children: [W, G],
            })),
            (e[114] = U),
            (e[115] = W),
            (e[116] = G),
            (e[117] = K))
          : (K = e[117]);
        let ct = `${i}-paint1_linear_11102_3517`,
          q,
          lt;
        e[118] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((q = (0, r.jsx)(`stop`, { stopColor: `#FFFAEF` })),
            (lt = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#FFFAF0` })),
            (e[118] = q),
            (e[119] = lt))
          : ((q = e[118]), (lt = e[119]));
        let J;
        e[120] === ct
          ? (J = e[121])
          : ((J = (0, r.jsxs)(`linearGradient`, {
              id: ct,
              x1: `17.5775`,
              y1: `18.6618`,
              x2: `17.5775`,
              y2: `43.0638`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, lt],
            })),
            (e[120] = ct),
            (e[121] = J));
        let ut = `${i}-paint2_linear_11102_3517`,
          Y,
          dt;
        e[122] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, r.jsx)(`stop`, { stopColor: `#FFFAEF` })),
            (dt = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#FFFAF0` })),
            (e[122] = Y),
            (e[123] = dt))
          : ((Y = e[122]), (dt = e[123]));
        let X;
        e[124] === ut
          ? (X = e[125])
          : ((X = (0, r.jsxs)(`linearGradient`, {
              id: ut,
              x1: `38.4225`,
              y1: `18.6618`,
              x2: `38.4225`,
              y2: `43.0638`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, dt],
            })),
            (e[124] = ut),
            (e[125] = X));
        let ft = `${i}-paint3_linear_11102_3517`,
          Z,
          Q;
        e[126] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[126] = Z),
            (e[127] = Q))
          : ((Z = e[126]), (Q = e[127]));
        let $;
        e[128] === ft
          ? ($ = e[129])
          : (($ = (0, r.jsxs)(`linearGradient`, {
              id: ft,
              x1: `22.3896`,
              y1: `22.5`,
              x2: `22.3896`,
              y2: `33.5`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (e[128] = ft),
            (e[129] = $));
        let pt = `${i}-paint4_linear_11102_3517`,
          mt,
          ht;
        e[130] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((mt = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (ht = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[130] = mt),
            (e[131] = ht))
          : ((mt = e[130]), (ht = e[131]));
        let gt;
        e[132] === pt
          ? (gt = e[133])
          : ((gt = (0, r.jsxs)(`linearGradient`, {
              id: pt,
              x1: `33.6104`,
              y1: `22.5`,
              x2: `33.6104`,
              y2: `33.5`,
              gradientUnits: `userSpaceOnUse`,
              children: [mt, ht],
            })),
            (e[132] = pt),
            (e[133] = gt));
        let _t;
        e[134] !== J ||
        e[135] !== X ||
        e[136] !== $ ||
        e[137] !== gt ||
        e[138] !== E ||
        e[139] !== k ||
        e[140] !== M ||
        e[141] !== B ||
        e[142] !== H ||
        e[143] !== K
          ? ((_t = (0, r.jsxs)(`defs`, {
              children: [E, k, M, B, H, K, J, X, $, gt],
            })),
            (e[134] = J),
            (e[135] = X),
            (e[136] = $),
            (e[137] = gt),
            (e[138] = E),
            (e[139] = k),
            (e[140] = M),
            (e[141] = B),
            (e[142] = H),
            (e[143] = K),
            (e[144] = _t))
          : (_t = e[144]);
        let vt;
        return (
          e[145] !== n ||
          e[146] !== p ||
          e[147] !== _t ||
          e[148] !== h ||
          e[149] !== _ ||
          e[150] !== v ||
          e[151] !== y ||
          e[152] !== l ||
          e[153] !== d
            ? ((vt = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...n,
                children: [l, d, p, h, _, v, y, pe, me, _t],
              })),
              (e[145] = n),
              (e[146] = p),
              (e[147] = _t),
              (e[148] = h),
              (e[149] = _),
              (e[150] = v),
              (e[151] = y),
              (e[152] = l),
              (e[153] = d),
              (e[154] = vt))
            : (vt = e[154]),
          vt
        );
      }),
      (o = (ee) => {
        let e = (0, te.c)(148),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          s = `url(#${i}-filter0_ii_14853_20933)`,
          ie = `url(#${i}-paint0_linear_14853_20933)`,
          c;
        e[5] === ie
          ? (c = e[6])
          : ((c = (0, r.jsx)(`path`, {
              d: `M9.99998 17.4794C9.74072 17.4794 9.46294 17.4054 9.16665 17.2387C7.13887 16.1091 4.69442 15.8498 2.66665 16.3035C1.49998 16.5628 0.833313 16.1646 0.833313 14.9702V5.34982C0.833313 4.59056 1.19442 3.94241 2.08331 3.6276C4.68516 2.72019 8.09257 3.25723 9.99998 4.91463C11.9074 3.25723 15.3148 2.72019 17.9166 3.6276C18.8055 3.94241 19.1666 4.59056 19.1666 5.34982V14.9702C19.1666 16.1646 18.5 16.5628 17.3333 16.3035C15.3055 15.8498 12.8611 16.1091 10.8333 17.2387C10.537 17.4054 10.2592 17.4794 9.99998 17.4794Z`,
              fill: ie,
            })),
            (e[5] = ie),
            (e[6] = c));
        let l;
        e[7] !== s || e[8] !== c
          ? ((l = (0, r.jsx)(`g`, { filter: s, children: c })),
            (e[7] = s),
            (e[8] = c),
            (e[9] = l))
          : (l = e[9]);
        let ae = `url(#${i}-filter1_f_14853_20933)`,
          u;
        e[10] === o.color0
          ? (u = e[11])
          : ((u = (0, r.jsx)(`path`, {
              d: `M2.47424 3.72249C4.97581 2.95386 8.68043 3.85997 9.97483 5.77201V16.1934C8.10343 15.0551 5.36272 14.7321 2.81969 15.0216C2.4293 15.066 2.07623 14.7817 2.07623 14.4067V4.26694C2.07623 4.02183 2.22964 3.79764 2.47424 3.72249Z`,
              fill: o.color0,
              fillOpacity: `0.7`,
            })),
            (e[10] = o.color0),
            (e[11] = u));
        let d;
        e[12] !== ae || e[13] !== u
          ? ((d = (0, r.jsx)(`g`, { filter: ae, children: u })),
            (e[12] = ae),
            (e[13] = u),
            (e[14] = d))
          : (d = e[14]);
        let oe = `url(#${i}-filter2_f_14853_20933)`,
          f;
        e[15] === o.color0
          ? (f = e[16])
          : ((f = (0, r.jsx)(`path`, {
              d: `M17.5257 3.72249C15.0241 2.95386 11.3195 3.85997 10.0251 5.77201V16.1934C11.8965 15.0551 14.6372 14.7321 17.1802 15.0216C17.5706 15.066 17.9237 14.7817 17.9237 14.4067V4.26694C17.9237 4.02183 17.7703 3.79764 17.5257 3.72249Z`,
              fill: o.color0,
              fillOpacity: `0.7`,
            })),
            (e[15] = o.color0),
            (e[16] = f));
        let p;
        e[17] !== f || e[18] !== oe
          ? ((p = (0, r.jsx)(`g`, { filter: oe, children: f })),
            (e[17] = f),
            (e[18] = oe),
            (e[19] = p))
          : (p = e[19]);
        let se = `url(#${i}-filter3_iii_14853_20933)`,
          ce = `url(#${i}-paint1_linear_14853_20933)`,
          m;
        e[20] === ce
          ? (m = e[21])
          : ((m = (0, r.jsx)(`path`, {
              d: `M2.94618 2.80188C5.40296 2.01047 8.72875 2.94343 9.99998 4.91213V15.6423C8.16209 14.4703 5.78295 14.1377 3.28545 14.4358C2.90204 14.4816 2.5553 14.1888 2.5553 13.8027V3.36246C2.5553 3.11009 2.70596 2.87926 2.94618 2.80188Z`,
              fill: ce,
            })),
            (e[20] = ce),
            (e[21] = m));
        let h;
        e[22] !== se || e[23] !== m
          ? ((h = (0, r.jsx)(`g`, { filter: se, children: m })),
            (e[22] = se),
            (e[23] = m),
            (e[24] = h))
          : (h = e[24]);
        let le = `url(#${i}-filter4_iii_14853_20933)`,
          ue = `url(#${i}-paint2_linear_14853_20933)`,
          g;
        e[25] === ue
          ? (g = e[26])
          : ((g = (0, r.jsx)(`path`, {
              d: `M17.0538 2.80188C14.597 2.01047 11.2712 2.94343 10 4.91213V15.6423C11.8379 14.4703 14.217 14.1377 16.7146 14.4358C17.098 14.4816 17.4447 14.1888 17.4447 13.8027V3.36246C17.4447 3.11009 17.294 2.87926 17.0538 2.80188Z`,
              fill: ue,
            })),
            (e[25] = ue),
            (e[26] = g));
        let _;
        e[27] !== le || e[28] !== g
          ? ((_ = (0, r.jsx)(`g`, { filter: le, children: g })),
            (e[27] = le),
            (e[28] = g),
            (e[29] = _))
          : (_ = e[29]);
        let de = `url(#${i}-eye-gradient)`,
          v;
        e[30] === de
          ? (v = e[31])
          : ((v = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47656 8.24583C6.47656 7.48955 7.03616 6.88818 7.79243 6.88818C8.54871 6.88818 9.1083 7.48955 9.1083 8.24583V9.91677C9.1083 10.673 8.54871 11.2744 7.79243 11.2744C7.03616 11.2744 6.47656 10.673 6.47656 9.91677V8.24583Z`,
              fill: de,
            })),
            (e[30] = de),
            (e[31] = v));
        let fe = `url(#${i}-eye-gradient)`,
          y;
        e[32] === fe
          ? (y = e[33])
          : ((y = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8926 8.24583C10.8926 7.48955 11.4522 6.88818 12.2084 6.88818C12.9647 6.88818 13.5243 7.48955 13.5243 8.24583V9.91677C13.5243 10.673 12.9647 11.2744 12.2084 11.2744C11.4522 11.2744 10.8926 10.673 10.8926 9.91677V8.24583Z`,
              fill: fe,
            })),
            (e[32] = fe),
            (e[33] = y));
        let pe = `${i}-filter0_ii_14853_20933`,
          me,
          he,
          ge,
          _e,
          ve,
          ye;
        e[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((me = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (he = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ge = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (_e = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (ve = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ye = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[34] = me),
            (e[35] = he),
            (e[36] = ge),
            (e[37] = _e),
            (e[38] = ve),
            (e[39] = ye))
          : ((me = e[34]),
            (he = e[35]),
            (ge = e[36]),
            (_e = e[37]),
            (ve = e[38]),
            (ye = e[39]));
        let b;
        e[40] === o.matrix0
          ? (b = e[41])
          : ((b = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[40] = o.matrix0),
            (e[41] = b));
        let be, x, xe, Se, S;
        e[42] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((be = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20933`,
            })),
            (x = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (xe = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (Se = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (S = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[42] = be),
            (e[43] = x),
            (e[44] = xe),
            (e[45] = Se),
            (e[46] = S))
          : ((be = e[42]),
            (x = e[43]),
            (xe = e[44]),
            (Se = e[45]),
            (S = e[46]));
        let C;
        e[47] === o.matrix1
          ? (C = e[48])
          : ((C = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[47] = o.matrix1),
            (e[48] = C));
        let w;
        e[49] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20933`,
              result: `effect2_innerShadow_14853_20933`,
            })),
            (e[49] = w))
          : (w = e[49]);
        let T;
        e[50] !== pe || e[51] !== b || e[52] !== C
          ? ((T = (0, r.jsxs)(`filter`, {
              id: pe,
              x: `0.833313`,
              y: `2.68945`,
              width: `18.3333`,
              height: `15.29`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [me, he, ge, _e, ve, ye, b, be, x, xe, Se, S, C, w],
            })),
            (e[50] = pe),
            (e[51] = b),
            (e[52] = C),
            (e[53] = T))
          : (T = e[53]);
        let Ce = `${i}-filter1_f_14853_20933`,
          E,
          we,
          D;
        e[54] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((E = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (we = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (D = (0, r.jsx)(`feGaussianBlur`, {
              stdDeviation: `0.25`,
              result: `effect1_foregroundBlur_14853_20933`,
            })),
            (e[54] = E),
            (e[55] = we),
            (e[56] = D))
          : ((E = e[54]), (we = e[55]), (D = e[56]));
        let O;
        e[57] === Ce
          ? (O = e[58])
          : ((O = (0, r.jsxs)(`filter`, {
              id: Ce,
              x: `1.57623`,
              y: `2.94922`,
              width: `8.89862`,
              height: `13.7441`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [E, we, D],
            })),
            (e[57] = Ce),
            (e[58] = O));
        let Te = `${i}-filter2_f_14853_20933`,
          k,
          Ee,
          A;
        e[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ee = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (A = (0, r.jsx)(`feGaussianBlur`, {
              stdDeviation: `0.25`,
              result: `effect1_foregroundBlur_14853_20933`,
            })),
            (e[59] = k),
            (e[60] = Ee),
            (e[61] = A))
          : ((k = e[59]), (Ee = e[60]), (A = e[61]));
        let j;
        e[62] === Te
          ? (j = e[63])
          : ((j = (0, r.jsxs)(`filter`, {
              id: Te,
              x: `9.52509`,
              y: `2.94922`,
              width: `8.89862`,
              height: `13.7441`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [k, Ee, A],
            })),
            (e[62] = Te),
            (e[63] = j));
        let De = `${i}-filter3_iii_14853_20933`,
          M,
          Oe,
          N,
          P,
          F,
          I,
          L,
          R,
          ke,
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
          Be;
        e[64] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((M = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Oe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (N = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (P = (0, r.jsx)(`feOffset`, {})),
            (F = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (I = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (L = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
            })),
            (R = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20933`,
            })),
            (ke = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ae = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (je = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Me = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ne = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.956863 0 0 0 0 0.894118 0 0 0 0 0.854902 0 0 0 1 0`,
            })),
            (Pe = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20933`,
              result: `effect2_innerShadow_14853_20933`,
            })),
            (Fe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ie = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (Le = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Re = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ze = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (Be = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_20933`,
              result: `effect3_innerShadow_14853_20933`,
            })),
            (e[64] = M),
            (e[65] = Oe),
            (e[66] = N),
            (e[67] = P),
            (e[68] = F),
            (e[69] = I),
            (e[70] = L),
            (e[71] = R),
            (e[72] = ke),
            (e[73] = Ae),
            (e[74] = je),
            (e[75] = Me),
            (e[76] = Ne),
            (e[77] = Pe),
            (e[78] = Fe),
            (e[79] = Ie),
            (e[80] = Le),
            (e[81] = Re),
            (e[82] = ze),
            (e[83] = Be))
          : ((M = e[64]),
            (Oe = e[65]),
            (N = e[66]),
            (P = e[67]),
            (F = e[68]),
            (I = e[69]),
            (L = e[70]),
            (R = e[71]),
            (ke = e[72]),
            (Ae = e[73]),
            (je = e[74]),
            (Me = e[75]),
            (Ne = e[76]),
            (Pe = e[77]),
            (Fe = e[78]),
            (Ie = e[79]),
            (Le = e[80]),
            (Re = e[81]),
            (ze = e[82]),
            (Be = e[83]));
        let z;
        e[84] === De
          ? (z = e[85])
          : ((z = (0, r.jsxs)(`filter`, {
              id: De,
              x: `2.5553`,
              y: `2.02051`,
              width: `7.4447`,
              height: `14.1218`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                M,
                Oe,
                N,
                P,
                F,
                I,
                L,
                R,
                ke,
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
              ],
            })),
            (e[84] = De),
            (e[85] = z));
        let Ve = `${i}-filter4_iii_14853_20933`,
          B,
          He,
          Ue,
          We,
          Ge,
          Ke,
          qe,
          Je,
          Ye,
          Xe,
          Ze,
          Qe,
          $e,
          et,
          tt,
          nt,
          rt,
          it,
          at,
          ot;
        e[86] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (He = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ue = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (We = (0, r.jsx)(`feOffset`, {})),
            (Ge = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ke = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (qe = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.4 0`,
            })),
            (Je = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20933`,
            })),
            (Ye = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Xe = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (Ze = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Qe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            ($e = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.956863 0 0 0 0 0.894118 0 0 0 0 0.854902 0 0 0 1 0`,
            })),
            (et = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20933`,
              result: `effect2_innerShadow_14853_20933`,
            })),
            (tt = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (nt = (0, r.jsx)(`feOffset`, { dy: `0.5` })),
            (rt = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (it = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (at = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0`,
            })),
            (ot = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `effect2_innerShadow_14853_20933`,
              result: `effect3_innerShadow_14853_20933`,
            })),
            (e[86] = B),
            (e[87] = He),
            (e[88] = Ue),
            (e[89] = We),
            (e[90] = Ge),
            (e[91] = Ke),
            (e[92] = qe),
            (e[93] = Je),
            (e[94] = Ye),
            (e[95] = Xe),
            (e[96] = Ze),
            (e[97] = Qe),
            (e[98] = $e),
            (e[99] = et),
            (e[100] = tt),
            (e[101] = nt),
            (e[102] = rt),
            (e[103] = it),
            (e[104] = at),
            (e[105] = ot))
          : ((B = e[86]),
            (He = e[87]),
            (Ue = e[88]),
            (We = e[89]),
            (Ge = e[90]),
            (Ke = e[91]),
            (qe = e[92]),
            (Je = e[93]),
            (Ye = e[94]),
            (Xe = e[95]),
            (Ze = e[96]),
            (Qe = e[97]),
            ($e = e[98]),
            (et = e[99]),
            (tt = e[100]),
            (nt = e[101]),
            (rt = e[102]),
            (it = e[103]),
            (at = e[104]),
            (ot = e[105]));
        let V;
        e[106] === Ve
          ? (V = e[107])
          : ((V = (0, r.jsxs)(`filter`, {
              id: Ve,
              x: `10`,
              y: `2.02051`,
              width: `7.4447`,
              height: `14.1218`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                B,
                He,
                Ue,
                We,
                Ge,
                Ke,
                qe,
                Je,
                Ye,
                Xe,
                Ze,
                Qe,
                $e,
                et,
                tt,
                nt,
                rt,
                it,
                at,
                ot,
              ],
            })),
            (e[106] = Ve),
            (e[107] = V));
        let st = `${i}-paint0_linear_14853_20933`,
          H;
        e[108] === o.color1
          ? (H = e[109])
          : ((H = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[108] = o.color1),
            (e[109] = H));
        let U;
        e[110] === o.color2
          ? (U = e[111])
          : ((U = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color2 })),
            (e[110] = o.color2),
            (e[111] = U));
        let W;
        e[112] !== st || e[113] !== H || e[114] !== U
          ? ((W = (0, r.jsxs)(`linearGradient`, {
              id: st,
              x1: `9.99998`,
              y1: `4.3481`,
              x2: `9.99998`,
              y2: `17.1936`,
              gradientUnits: `userSpaceOnUse`,
              children: [H, U],
            })),
            (e[112] = st),
            (e[113] = H),
            (e[114] = U),
            (e[115] = W))
          : (W = e[115]);
        let G = `${i}-paint1_linear_14853_20933`,
          K,
          ct;
        e[116] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ct = (0, r.jsx)(`stop`, { stopColor: `#FFFAEF` })),
            (K = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#FFFAF0` })),
            (e[116] = K),
            (e[117] = ct))
          : ((K = e[116]), (ct = e[117]));
        let q;
        e[118] === G
          ? (q = e[119])
          : ((q = (0, r.jsxs)(`linearGradient`, {
              id: G,
              x1: `6.27764`,
              y1: `6.66486`,
              x2: `6.27764`,
              y2: `15.3798`,
              gradientUnits: `userSpaceOnUse`,
              children: [ct, K],
            })),
            (e[118] = G),
            (e[119] = q));
        let lt = `${i}-paint2_linear_14853_20933`,
          J,
          ut;
        e[120] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((J = (0, r.jsx)(`stop`, { stopColor: `#FFFAEF` })),
            (ut = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#FFFAF0` })),
            (e[120] = J),
            (e[121] = ut))
          : ((J = e[120]), (ut = e[121]));
        let Y;
        e[122] === lt
          ? (Y = e[123])
          : ((Y = (0, r.jsxs)(`linearGradient`, {
              id: lt,
              x1: `13.7224`,
              y1: `6.66486`,
              x2: `13.7224`,
              y2: `15.3798`,
              gradientUnits: `userSpaceOnUse`,
              children: [J, ut],
            })),
            (e[122] = lt),
            (e[123] = Y));
        let dt = `${i}-eye-gradient`,
          X,
          ft;
        e[124] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (ft = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[124] = X),
            (e[125] = ft))
          : ((X = e[124]), (ft = e[125]));
        let Z;
        e[126] === dt
          ? (Z = e[127])
          : ((Z = (0, r.jsxs)(`linearGradient`, {
              id: dt,
              x1: `0`,
              y1: `6.88818`,
              x2: `0`,
              y2: `11.2744`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, ft],
            })),
            (e[126] = dt),
            (e[127] = Z));
        let Q;
        e[128] !== q ||
        e[129] !== Y ||
        e[130] !== Z ||
        e[131] !== T ||
        e[132] !== O ||
        e[133] !== j ||
        e[134] !== z ||
        e[135] !== V ||
        e[136] !== W
          ? ((Q = (0, r.jsxs)(`defs`, {
              children: [T, O, j, z, V, W, q, Y, Z],
            })),
            (e[128] = q),
            (e[129] = Y),
            (e[130] = Z),
            (e[131] = T),
            (e[132] = O),
            (e[133] = j),
            (e[134] = z),
            (e[135] = V),
            (e[136] = W),
            (e[137] = Q))
          : (Q = e[137]);
        let $;
        return (
          e[138] !== n ||
          e[139] !== p ||
          e[140] !== Q ||
          e[141] !== h ||
          e[142] !== _ ||
          e[143] !== v ||
          e[144] !== y ||
          e[145] !== l ||
          e[146] !== d
            ? (($ = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...n,
                children: [l, d, p, h, _, v, y, Q],
              })),
              (e[138] = n),
              (e[139] = p),
              (e[140] = Q),
              (e[141] = h),
              (e[142] = _),
              (e[143] = v),
              (e[144] = y),
              (e[145] = l),
              (e[146] = d),
              (e[147] = $))
            : ($ = e[147]),
          $
        );
      }));
  }))();
}
export { o as n, s as r, a as t };
//# sourceMappingURL=Tome-24d7a029b747.js.map
