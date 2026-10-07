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
          color0: `#FFE559`,
          color1: `#FFD040`,
          color2: `#FFC627`,
          color3: `#FE9E03`,
          color4: `#FD7C77`,
          color5: `#F75858`,
          color6: `#EC5C52`,
          color7: `#EC5D52`,
          color8: `#FFBA62`,
          color9: `#FFA43D`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0`,
          matrix1: `0 0 0 0 0.898039 0 0 0 0 0.772549 0 0 0 0 0.470588 0 0 0 0.35 0`,
          matrix2: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix3: `0 0 0 0 0.968627 0 0 0 0 0.584314 0 0 0 0 0.309804 0 0 0 0.1 0`,
          matrix4: `0 0 0 0 0.976471 0 0 0 0 0.576471 0 0 0 0 0.356863 0 0 0 0.25 0`,
        },
      }),
      (re = (ee) => i[ee ?? `default`] ?? i.default),
      (a = (ee) => {
        let e = (0, te.c)(161),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          ie = `url(#${i}-filter0_i_11102_3499)`,
          ae = `url(#${i}-paint0_linear_11102_3499)`,
          s;
        e[5] === ae
          ? (s = e[6])
          : ((s = (0, r.jsx)(`path`, {
              d: `M7.21875 30.8438C7.21875 27.8234 9.66719 25.375 12.6875 25.375H23.8438V49H12.6875C9.66719 49 7.21875 46.5516 7.21875 43.5312V30.8438Z`,
              fill: ae,
            })),
            (e[5] = ae),
            (e[6] = s));
        let oe = `url(#${i}-paint1_linear_11102_3499)`,
          se;
        e[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((se = { mixBlendMode: `multiply` }), (e[7] = se))
          : (se = e[7]);
        let c;
        e[8] === oe
          ? (c = e[9])
          : ((c = (0, r.jsx)(`path`, {
              d: `M7.21875 30.8438C7.21875 27.8234 9.66719 25.375 12.6875 25.375H23.8438V49H12.6875C9.66719 49 7.21875 46.5516 7.21875 43.5312V30.8438Z`,
              fill: oe,
              fillOpacity: `0.7`,
              style: se,
            })),
            (e[8] = oe),
            (e[9] = c));
        let l;
        e[10] !== ie || e[11] !== s || e[12] !== c
          ? ((l = (0, r.jsxs)(`g`, { filter: ie, children: [s, c] })),
            (e[10] = ie),
            (e[11] = s),
            (e[12] = c),
            (e[13] = l))
          : (l = e[13]);
        let ce = `url(#${i}-filter1_ii_11102_3499)`,
          le = `url(#${i}-paint2_linear_11102_3499)`,
          u;
        e[14] === le
          ? (u = e[15])
          : ((u = (0, r.jsx)(`path`, {
              d: `M33.4688 16.625H43.75C47.2303 16.625 49.2188 18.6135 49.2188 22.0938V43.5312C49.2188 47.0115 47.2303 49 43.75 49H33.4688V16.625Z`,
              fill: le,
            })),
            (e[14] = le),
            (e[15] = u));
        let ue = `url(#${i}-paint3_linear_11102_3499)`,
          de;
        e[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((de = { mixBlendMode: `multiply` }), (e[16] = de))
          : (de = e[16]);
        let d;
        e[17] === ue
          ? (d = e[18])
          : ((d = (0, r.jsx)(`path`, {
              d: `M33.4688 16.625H43.75C47.2303 16.625 49.2188 18.6135 49.2188 22.0938V43.5312C49.2188 47.0115 47.2303 49 43.75 49H33.4688V16.625Z`,
              fill: ue,
              fillOpacity: `0.25`,
              style: de,
            })),
            (e[17] = ue),
            (e[18] = d));
        let f;
        e[19] !== u || e[20] !== d || e[21] !== ce
          ? ((f = (0, r.jsxs)(`g`, { filter: ce, children: [u, d] })),
            (e[19] = u),
            (e[20] = d),
            (e[21] = ce),
            (e[22] = f))
          : (f = e[22]);
        let fe = `url(#${i}-filter2_iii_11102_3499)`,
          pe = `url(#${i}-paint4_linear_11102_3499)`,
          p;
        e[23] === pe
          ? (p = e[24])
          : ((p = (0, r.jsx)(`path`, {
              d: `M21.2188 12.0312C21.2188 9.01094 23.2297 7 26.25 7H30.1875C33.2078 7 35.2188 9.01094 35.2188 12.0312V49H21.2188V12.0312Z`,
              fill: pe,
            })),
            (e[23] = pe),
            (e[24] = p));
        let m;
        e[25] !== fe || e[26] !== p
          ? ((m = (0, r.jsx)(`g`, { filter: fe, children: p })),
            (e[25] = fe),
            (e[26] = p),
            (e[27] = m))
          : (m = e[27]);
        let me = `url(#${i}-paint5_linear_11102_3499)`,
          h;
        e[28] === me
          ? (h = e[29])
          : ((h = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19 33.1548C19 31.325 20.568 29.75 22.3896 29.75C24.2112 29.75 25.7792 31.325 25.7792 33.1548V37.3452C25.7792 39.175 24.2112 40.75 22.3896 40.75C20.568 40.75 19 39.175 19 37.3452V33.1548Z`,
              fill: me,
            })),
            (e[28] = me),
            (e[29] = h));
        let he = `url(#${i}-paint6_linear_11102_3499)`,
          g;
        e[30] === he
          ? (g = e[31])
          : ((g = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.2208 33.1548C30.2208 31.325 31.7889 29.75 33.6104 29.75C35.432 29.75 37.0001 31.325 37.0001 33.1548V37.3452C37.0001 39.175 35.432 40.75 33.6104 40.75C31.7889 40.75 30.2208 39.175 30.2208 37.3452V33.1548Z`,
              fill: he,
            })),
            (e[30] = he),
            (e[31] = g));
        let ge, _e;
        e[32] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ge = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.3895`,
              cy: `33.1598`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (_e = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.5839`,
              cy: `33.1598`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (e[32] = ge),
            (e[33] = _e))
          : ((ge = e[32]), (_e = e[33]));
        let ve = `${i}-filter0_i_11102_3499`,
          ye,
          be,
          xe,
          Se,
          _,
          Ce;
        e[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ye = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (be = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (xe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Se = (0, r.jsx)(`feOffset`, { dx: `1`, dy: `2` })),
            (_ = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ce = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[34] = ye),
            (e[35] = be),
            (e[36] = xe),
            (e[37] = Se),
            (e[38] = _),
            (e[39] = Ce))
          : ((ye = e[34]),
            (be = e[35]),
            (xe = e[36]),
            (Se = e[37]),
            (_ = e[38]),
            (Ce = e[39]));
        let v;
        e[40] === o.matrix0
          ? (v = e[41])
          : ((v = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[40] = o.matrix0),
            (e[41] = v));
        let we;
        e[42] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((we = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3499`,
            })),
            (e[42] = we))
          : (we = e[42]);
        let y;
        e[43] !== ve || e[44] !== v
          ? ((y = (0, r.jsxs)(`filter`, {
              id: ve,
              x: `7.21875`,
              y: `25.375`,
              width: `17.625`,
              height: `25.625`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ye, be, xe, Se, _, Ce, v, we],
            })),
            (e[43] = ve),
            (e[44] = v),
            (e[45] = y))
          : (y = e[45]);
        let Te = `${i}-filter1_ii_11102_3499`,
          Ee,
          De,
          Oe,
          ke,
          b,
          Ae;
        e[46] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ee = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (De = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Oe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ke = (0, r.jsx)(`feOffset`, { dy: `2` })),
            (b = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ae = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[46] = Ee),
            (e[47] = De),
            (e[48] = Oe),
            (e[49] = ke),
            (e[50] = b),
            (e[51] = Ae))
          : ((Ee = e[46]),
            (De = e[47]),
            (Oe = e[48]),
            (ke = e[49]),
            (b = e[50]),
            (Ae = e[51]));
        let x;
        e[52] === o.matrix0
          ? (x = e[53])
          : ((x = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[52] = o.matrix0),
            (e[53] = x));
        let je, Me, Ne, S, Pe;
        e[54] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((je = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3499`,
            })),
            (Me = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ne = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (S = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Pe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[54] = je),
            (e[55] = Me),
            (e[56] = Ne),
            (e[57] = S),
            (e[58] = Pe))
          : ((je = e[54]),
            (Me = e[55]),
            (Ne = e[56]),
            (S = e[57]),
            (Pe = e[58]));
        let C;
        e[59] === o.matrix1
          ? (C = e[60])
          : ((C = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[59] = o.matrix1),
            (e[60] = C));
        let Fe;
        e[61] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Fe = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3499`,
              result: `effect2_innerShadow_11102_3499`,
            })),
            (e[61] = Fe))
          : (Fe = e[61]);
        let w;
        e[62] !== Te || e[63] !== x || e[64] !== C
          ? ((w = (0, r.jsxs)(`filter`, {
              id: Te,
              x: `33.4688`,
              y: `14.625`,
              width: `15.75`,
              height: `36.375`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ee, De, Oe, ke, b, Ae, x, je, Me, Ne, S, Pe, C, Fe],
            })),
            (e[62] = Te),
            (e[63] = x),
            (e[64] = C),
            (e[65] = w))
          : (w = e[65]);
        let Ie = `${i}-filter2_iii_11102_3499`,
          Le,
          Re,
          ze,
          Be,
          T,
          Ve;
        e[66] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Le = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Re = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (ze = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Be = (0, r.jsx)(`feOffset`, { dx: `2`, dy: `2` })),
            (T = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
            (Ve = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[66] = Le),
            (e[67] = Re),
            (e[68] = ze),
            (e[69] = Be),
            (e[70] = T),
            (e[71] = Ve))
          : ((Le = e[66]),
            (Re = e[67]),
            (ze = e[68]),
            (Be = e[69]),
            (T = e[70]),
            (Ve = e[71]));
        let E;
        e[72] === o.matrix2
          ? (E = e[73])
          : ((E = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[72] = o.matrix2),
            (e[73] = E));
        let He, Ue, We, D, Ge;
        e[74] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((He = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3499`,
            })),
            (Ue = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (We = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (D = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Ge = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[74] = He),
            (e[75] = Ue),
            (e[76] = We),
            (e[77] = D),
            (e[78] = Ge))
          : ((He = e[74]),
            (Ue = e[75]),
            (We = e[76]),
            (D = e[77]),
            (Ge = e[78]));
        let O;
        e[79] === o.matrix3
          ? (O = e[80])
          : ((O = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix3,
            })),
            (e[79] = o.matrix3),
            (e[80] = O));
        let Ke, qe, Je, k, Ye;
        e[81] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ke = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3499`,
              result: `effect2_innerShadow_11102_3499`,
            })),
            (qe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Je = (0, r.jsx)(`feOffset`, { dx: `-1` })),
            (k = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Ye = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[81] = Ke),
            (e[82] = qe),
            (e[83] = Je),
            (e[84] = k),
            (e[85] = Ye))
          : ((Ke = e[81]),
            (qe = e[82]),
            (Je = e[83]),
            (k = e[84]),
            (Ye = e[85]));
        let A;
        e[86] === o.matrix4
          ? (A = e[87])
          : ((A = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix4,
            })),
            (e[86] = o.matrix4),
            (e[87] = A));
        let Xe;
        e[88] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Xe = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect2_innerShadow_11102_3499`,
              result: `effect3_innerShadow_11102_3499`,
            })),
            (e[88] = Xe))
          : (Xe = e[88]);
        let j;
        e[89] !== Ie || e[90] !== E || e[91] !== O || e[92] !== A
          ? ((j = (0, r.jsxs)(`filter`, {
              id: Ie,
              x: `20.2188`,
              y: `5`,
              width: `17`,
              height: `46`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                Le,
                Re,
                ze,
                Be,
                T,
                Ve,
                E,
                He,
                Ue,
                We,
                D,
                Ge,
                O,
                Ke,
                qe,
                Je,
                k,
                Ye,
                A,
                Xe,
              ],
            })),
            (e[89] = Ie),
            (e[90] = E),
            (e[91] = O),
            (e[92] = A),
            (e[93] = j))
          : (j = e[93]);
        let M = `${i}-paint0_linear_11102_3499`,
          N;
        e[94] === o.color0
          ? (N = e[95])
          : ((N = (0, r.jsx)(`stop`, {
              offset: `0.163462`,
              stopColor: o.color0,
            })),
            (e[94] = o.color0),
            (e[95] = N));
        let P;
        e[96] === o.color1
          ? (P = e[97])
          : ((P = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color1 })),
            (e[96] = o.color1),
            (e[97] = P));
        let F;
        e[98] !== M || e[99] !== N || e[100] !== P
          ? ((F = (0, r.jsxs)(`linearGradient`, {
              id: M,
              x1: `15.5313`,
              y1: `27.2905`,
              x2: `15.5313`,
              y2: `48.5275`,
              gradientUnits: `userSpaceOnUse`,
              children: [N, P],
            })),
            (e[98] = M),
            (e[99] = N),
            (e[100] = P),
            (e[101] = F))
          : (F = e[101]);
        let I = `${i}-paint1_linear_11102_3499`,
          L;
        e[102] === o.color2
          ? (L = e[103])
          : ((L = (0, r.jsx)(`stop`, {
              offset: `0.15`,
              stopColor: o.color2,
              stopOpacity: `0`,
            })),
            (e[102] = o.color2),
            (e[103] = L));
        let R;
        e[104] === o.color3
          ? (R = e[105])
          : ((R = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color3 })),
            (e[104] = o.color3),
            (e[105] = R));
        let z;
        e[106] !== I || e[107] !== L || e[108] !== R
          ? ((z = (0, r.jsxs)(`linearGradient`, {
              id: I,
              x1: `18.5937`,
              y1: `35.5912`,
              x2: `22.0937`,
              y2: `35.5912`,
              gradientUnits: `userSpaceOnUse`,
              children: [L, R],
            })),
            (e[106] = I),
            (e[107] = L),
            (e[108] = R),
            (e[109] = z))
          : (z = e[109]);
        let B = `${i}-paint2_linear_11102_3499`,
          V;
        e[110] === o.color4
          ? (V = e[111])
          : ((V = (0, r.jsx)(`stop`, { stopColor: o.color4 })),
            (e[110] = o.color4),
            (e[111] = V));
        let H;
        e[112] === o.color5
          ? (H = e[113])
          : ((H = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color5 })),
            (e[112] = o.color5),
            (e[113] = H));
        let U;
        e[114] !== B || e[115] !== V || e[116] !== H
          ? ((U = (0, r.jsxs)(`linearGradient`, {
              id: B,
              x1: `41.3438`,
              y1: `19.25`,
              x2: `41.3438`,
              y2: `48.3525`,
              gradientUnits: `userSpaceOnUse`,
              children: [V, H],
            })),
            (e[114] = B),
            (e[115] = V),
            (e[116] = H),
            (e[117] = U))
          : (U = e[117]);
        let W = `${i}-paint3_linear_11102_3499`,
          G;
        e[118] === o.color6
          ? (G = e[119])
          : ((G = (0, r.jsx)(`stop`, { stopColor: o.color6 })),
            (e[118] = o.color6),
            (e[119] = G));
        let K;
        e[120] === o.color7
          ? (K = e[121])
          : ((K = (0, r.jsx)(`stop`, {
              offset: `1`,
              stopColor: o.color7,
              stopOpacity: `0`,
            })),
            (e[120] = o.color7),
            (e[121] = K));
        let q;
        e[122] !== W || e[123] !== G || e[124] !== K
          ? ((q = (0, r.jsxs)(`linearGradient`, {
              id: W,
              x1: `34.3438`,
              y1: `30.625`,
              x2: `37.4063`,
              y2: `30.625`,
              gradientUnits: `userSpaceOnUse`,
              children: [G, K],
            })),
            (e[122] = W),
            (e[123] = G),
            (e[124] = K),
            (e[125] = q))
          : (q = e[125]);
        let J = `${i}-paint4_linear_11102_3499`,
          Y;
        e[126] === o.color8
          ? (Y = e[127])
          : ((Y = (0, r.jsx)(`stop`, { stopColor: o.color8 })),
            (e[126] = o.color8),
            (e[127] = Y));
        let Ze;
        e[128] === o.color9
          ? (Ze = e[129])
          : ((Ze = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color9 })),
            (e[128] = o.color9),
            (e[129] = Ze));
        let X;
        e[130] !== J || e[131] !== Y || e[132] !== Ze
          ? ((X = (0, r.jsxs)(`linearGradient`, {
              id: J,
              x1: `28.2187`,
              y1: `20.2652`,
              x2: `28.2187`,
              y2: `48.16`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, Ze],
            })),
            (e[130] = J),
            (e[131] = Y),
            (e[132] = Ze),
            (e[133] = X))
          : (X = e[133]);
        let Qe = `${i}-paint5_linear_11102_3499`,
          Z,
          Q;
        e[134] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Z = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (Q = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[134] = Z),
            (e[135] = Q))
          : ((Z = e[134]), (Q = e[135]));
        let $;
        e[136] === Qe
          ? ($ = e[137])
          : (($ = (0, r.jsxs)(`linearGradient`, {
              id: Qe,
              x1: `22.3896`,
              y1: `29.75`,
              x2: `22.3896`,
              y2: `40.75`,
              gradientUnits: `userSpaceOnUse`,
              children: [Z, Q],
            })),
            (e[136] = Qe),
            (e[137] = $));
        let $e = `${i}-paint6_linear_11102_3499`,
          et,
          tt;
        e[138] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((tt = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (et = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[138] = et),
            (e[139] = tt))
          : ((et = e[138]), (tt = e[139]));
        let nt;
        e[140] === $e
          ? (nt = e[141])
          : ((nt = (0, r.jsxs)(`linearGradient`, {
              id: $e,
              x1: `33.6104`,
              y1: `29.75`,
              x2: `33.6104`,
              y2: `40.75`,
              gradientUnits: `userSpaceOnUse`,
              children: [tt, et],
            })),
            (e[140] = $e),
            (e[141] = nt));
        let rt;
        e[142] !== nt ||
        e[143] !== y ||
        e[144] !== w ||
        e[145] !== j ||
        e[146] !== F ||
        e[147] !== z ||
        e[148] !== U ||
        e[149] !== q ||
        e[150] !== X ||
        e[151] !== $
          ? ((rt = (0, r.jsxs)(`defs`, {
              children: [y, w, j, F, z, U, q, X, $, nt],
            })),
            (e[142] = nt),
            (e[143] = y),
            (e[144] = w),
            (e[145] = j),
            (e[146] = F),
            (e[147] = z),
            (e[148] = U),
            (e[149] = q),
            (e[150] = X),
            (e[151] = $),
            (e[152] = rt))
          : (rt = e[152]);
        let it;
        return (
          e[153] !== n ||
          e[154] !== rt ||
          e[155] !== f ||
          e[156] !== m ||
          e[157] !== h ||
          e[158] !== g ||
          e[159] !== l
            ? ((it = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...n,
                children: [l, f, m, h, g, ge, _e, rt],
              })),
              (e[153] = n),
              (e[154] = rt),
              (e[155] = f),
              (e[156] = m),
              (e[157] = h),
              (e[158] = g),
              (e[159] = l),
              (e[160] = it))
            : (it = e[160]),
          it
        );
      }),
      (o = (ee) => {
        let e = (0, te.c)(154),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          ie = `url(#${i}-filter0_i_14853_21037)`,
          ae = `url(#${i}-paint0_linear_14853_21037)`,
          s;
        e[5] === ae
          ? (s = e[6])
          : ((s = (0, r.jsx)(`path`, {
              d: `M2.57812 11.0156C2.57812 9.93694 3.45257 9.0625 4.53125 9.0625H8.51562V17.5H4.53125C3.45257 17.5 2.57812 16.6256 2.57812 15.5469V11.0156Z`,
              fill: ae,
            })),
            (e[5] = ae),
            (e[6] = s));
        let oe = `url(#${i}-paint1_linear_14853_21037)`,
          se;
        e[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((se = { mixBlendMode: `multiply` }), (e[7] = se))
          : (se = e[7]);
        let c;
        e[8] === oe
          ? (c = e[9])
          : ((c = (0, r.jsx)(`path`, {
              d: `M2.57812 11.0156C2.57812 9.93694 3.45257 9.0625 4.53125 9.0625H8.51562V17.5H4.53125C3.45257 17.5 2.57812 16.6256 2.57812 15.5469V11.0156Z`,
              fill: oe,
              fillOpacity: `0.7`,
              style: se,
            })),
            (e[8] = oe),
            (e[9] = c));
        let l;
        e[10] !== ie || e[11] !== s || e[12] !== c
          ? ((l = (0, r.jsxs)(`g`, { filter: ie, children: [s, c] })),
            (e[10] = ie),
            (e[11] = s),
            (e[12] = c),
            (e[13] = l))
          : (l = e[13]);
        let ce = `url(#${i}-filter1_ii_14853_21037)`,
          le = `url(#${i}-paint2_linear_14853_21037)`,
          u;
        e[14] === le
          ? (u = e[15])
          : ((u = (0, r.jsx)(`path`, {
              d: `M11.9531 5.9375H15.625C16.868 5.9375 17.5781 6.64766 17.5781 7.89062V15.5469C17.5781 16.7898 16.868 17.5 15.625 17.5H11.9531V5.9375Z`,
              fill: le,
            })),
            (e[14] = le),
            (e[15] = u));
        let ue = `url(#${i}-paint3_linear_14853_21037)`,
          de;
        e[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((de = { mixBlendMode: `multiply` }), (e[16] = de))
          : (de = e[16]);
        let d;
        e[17] === ue
          ? (d = e[18])
          : ((d = (0, r.jsx)(`path`, {
              d: `M11.9531 5.9375H15.625C16.868 5.9375 17.5781 6.64766 17.5781 7.89062V15.5469C17.5781 16.7898 16.868 17.5 15.625 17.5H11.9531V5.9375Z`,
              fill: ue,
              fillOpacity: `0.25`,
              style: de,
            })),
            (e[17] = ue),
            (e[18] = d));
        let f;
        e[19] !== u || e[20] !== d || e[21] !== ce
          ? ((f = (0, r.jsxs)(`g`, { filter: ce, children: [u, d] })),
            (e[19] = u),
            (e[20] = d),
            (e[21] = ce),
            (e[22] = f))
          : (f = e[22]);
        let fe = `url(#${i}-filter2_iii_14853_21037)`,
          pe = `url(#${i}-paint4_linear_14853_21037)`,
          p;
        e[23] === pe
          ? (p = e[24])
          : ((p = (0, r.jsx)(`path`, {
              d: `M7.57812 4.29687C7.57812 3.21819 8.29632 2.5 9.375 2.5H10.7812C11.8599 2.5 12.5781 3.21819 12.5781 4.29688V17.5H7.57812V4.29687Z`,
              fill: pe,
            })),
            (e[23] = pe),
            (e[24] = p));
        let m;
        e[25] !== fe || e[26] !== p
          ? ((m = (0, r.jsx)(`g`, { filter: fe, children: p })),
            (e[25] = fe),
            (e[26] = p),
            (e[27] = m))
          : (m = e[27]);
        let me = `url(#${i}-eye-gradient)`,
          h;
        e[28] === me
          ? (h = e[29])
          : ((h = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.78571 11.841C6.78571 11.1875 7.34571 10.625 7.99629 10.625C8.64686 10.625 9.20686 11.1875 9.20686 11.841V13.3376C9.20686 13.9911 8.64686 14.5536 7.99629 14.5536C7.34571 14.5536 6.78571 13.9911 6.78571 13.3376V11.841Z`,
              fill: me,
            })),
            (e[28] = me),
            (e[29] = h));
        let he = `url(#${i}-eye-gradient)`,
          g;
        e[30] === he
          ? (g = e[31])
          : ((g = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.7931 11.841C10.7931 11.1875 11.3532 10.625 12.0037 10.625C12.6543 10.625 13.2143 11.1875 13.2143 11.841V13.3376C13.2143 13.9911 12.6543 14.5536 12.0037 14.5536C11.3532 14.5536 10.7931 13.9911 10.7931 13.3376V11.841Z`,
              fill: he,
            })),
            (e[30] = he),
            (e[31] = g));
        let ge = `${i}-filter0_i_14853_21037`,
          _e,
          ve,
          ye,
          be,
          xe,
          Se;
        e[32] === Symbol.for(`react.memo_cache_sentinel`)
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
            (be = (0, r.jsx)(`feOffset`, { dx: `1`, dy: `2` })),
            (xe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Se = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[32] = _e),
            (e[33] = ve),
            (e[34] = ye),
            (e[35] = be),
            (e[36] = xe),
            (e[37] = Se))
          : ((_e = e[32]),
            (ve = e[33]),
            (ye = e[34]),
            (be = e[35]),
            (xe = e[36]),
            (Se = e[37]));
        let _;
        e[38] === o.matrix0
          ? (_ = e[39])
          : ((_ = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[38] = o.matrix0),
            (e[39] = _));
        let Ce;
        e[40] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ce = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21037`,
            })),
            (e[40] = Ce))
          : (Ce = e[40]);
        let v;
        e[41] !== ge || e[42] !== _
          ? ((v = (0, r.jsxs)(`filter`, {
              id: ge,
              x: `2.57812`,
              y: `9.0625`,
              width: `6.9375`,
              height: `10.4375`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [_e, ve, ye, be, xe, Se, _, Ce],
            })),
            (e[41] = ge),
            (e[42] = _),
            (e[43] = v))
          : (v = e[43]);
        let we = `${i}-filter1_ii_14853_21037`,
          y,
          Te,
          Ee,
          De,
          Oe,
          ke;
        e[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Te = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Ee = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (De = (0, r.jsx)(`feOffset`, { dy: `2` })),
            (Oe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (ke = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[44] = y),
            (e[45] = Te),
            (e[46] = Ee),
            (e[47] = De),
            (e[48] = Oe),
            (e[49] = ke))
          : ((y = e[44]),
            (Te = e[45]),
            (Ee = e[46]),
            (De = e[47]),
            (Oe = e[48]),
            (ke = e[49]));
        let b;
        e[50] === o.matrix0
          ? (b = e[51])
          : ((b = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[50] = o.matrix0),
            (e[51] = b));
        let Ae, x, je, Me, Ne;
        e[52] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ae = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21037`,
            })),
            (x = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (je = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (Me = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Ne = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[52] = Ae),
            (e[53] = x),
            (e[54] = je),
            (e[55] = Me),
            (e[56] = Ne))
          : ((Ae = e[52]),
            (x = e[53]),
            (je = e[54]),
            (Me = e[55]),
            (Ne = e[56]));
        let S;
        e[57] === o.matrix1
          ? (S = e[58])
          : ((S = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[57] = o.matrix1),
            (e[58] = S));
        let Pe;
        e[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Pe = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21037`,
              result: `effect2_innerShadow_14853_21037`,
            })),
            (e[59] = Pe))
          : (Pe = e[59]);
        let C;
        e[60] !== we || e[61] !== b || e[62] !== S
          ? ((C = (0, r.jsxs)(`filter`, {
              id: we,
              x: `11.9531`,
              y: `3.9375`,
              width: `5.625`,
              height: `15.5625`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [y, Te, Ee, De, Oe, ke, b, Ae, x, je, Me, Ne, S, Pe],
            })),
            (e[60] = we),
            (e[61] = b),
            (e[62] = S),
            (e[63] = C))
          : (C = e[63]);
        let Fe = `${i}-filter2_iii_14853_21037`,
          w,
          Ie,
          Le,
          Re,
          ze,
          Be;
        e[64] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((w = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ie = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (Le = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Re = (0, r.jsx)(`feOffset`, { dx: `2`, dy: `2` })),
            (ze = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `2` })),
            (Be = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[64] = w),
            (e[65] = Ie),
            (e[66] = Le),
            (e[67] = Re),
            (e[68] = ze),
            (e[69] = Be))
          : ((w = e[64]),
            (Ie = e[65]),
            (Le = e[66]),
            (Re = e[67]),
            (ze = e[68]),
            (Be = e[69]));
        let T;
        e[70] === o.matrix2
          ? (T = e[71])
          : ((T = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix2,
            })),
            (e[70] = o.matrix2),
            (e[71] = T));
        let Ve, E, He, Ue, We;
        e[72] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ve = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21037`,
            })),
            (E = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (He = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (Ue = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (We = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[72] = Ve),
            (e[73] = E),
            (e[74] = He),
            (e[75] = Ue),
            (e[76] = We))
          : ((Ve = e[72]),
            (E = e[73]),
            (He = e[74]),
            (Ue = e[75]),
            (We = e[76]));
        let D;
        e[77] === o.matrix3
          ? (D = e[78])
          : ((D = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix3,
            })),
            (e[77] = o.matrix3),
            (e[78] = D));
        let Ge, O, Ke, qe, Je;
        e[79] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ge = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21037`,
              result: `effect2_innerShadow_14853_21037`,
            })),
            (O = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ke = (0, r.jsx)(`feOffset`, { dx: `-1` })),
            (qe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Je = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[79] = Ge),
            (e[80] = O),
            (e[81] = Ke),
            (e[82] = qe),
            (e[83] = Je))
          : ((Ge = e[79]),
            (O = e[80]),
            (Ke = e[81]),
            (qe = e[82]),
            (Je = e[83]));
        let k;
        e[84] === o.matrix4
          ? (k = e[85])
          : ((k = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix4,
            })),
            (e[84] = o.matrix4),
            (e[85] = k));
        let Ye;
        e[86] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ye = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect2_innerShadow_14853_21037`,
              result: `effect3_innerShadow_14853_21037`,
            })),
            (e[86] = Ye))
          : (Ye = e[86]);
        let A;
        e[87] !== Fe || e[88] !== T || e[89] !== D || e[90] !== k
          ? ((A = (0, r.jsxs)(`filter`, {
              id: Fe,
              x: `6.57812`,
              y: `0.5`,
              width: `8`,
              height: `19`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [
                w,
                Ie,
                Le,
                Re,
                ze,
                Be,
                T,
                Ve,
                E,
                He,
                Ue,
                We,
                D,
                Ge,
                O,
                Ke,
                qe,
                Je,
                k,
                Ye,
              ],
            })),
            (e[87] = Fe),
            (e[88] = T),
            (e[89] = D),
            (e[90] = k),
            (e[91] = A))
          : (A = e[91]);
        let Xe = `${i}-paint0_linear_14853_21037`,
          j;
        e[92] === o.color0
          ? (j = e[93])
          : ((j = (0, r.jsx)(`stop`, {
              offset: `0.163462`,
              stopColor: o.color0,
            })),
            (e[92] = o.color0),
            (e[93] = j));
        let M;
        e[94] === o.color1
          ? (M = e[95])
          : ((M = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color1 })),
            (e[94] = o.color1),
            (e[95] = M));
        let N;
        e[96] !== Xe || e[97] !== j || e[98] !== M
          ? ((N = (0, r.jsxs)(`linearGradient`, {
              id: Xe,
              x1: `5.54688`,
              y1: `9.74662`,
              x2: `5.54688`,
              y2: `17.3313`,
              gradientUnits: `userSpaceOnUse`,
              children: [j, M],
            })),
            (e[96] = Xe),
            (e[97] = j),
            (e[98] = M),
            (e[99] = N))
          : (N = e[99]);
        let P = `${i}-paint1_linear_14853_21037`,
          F;
        e[100] === o.color2
          ? (F = e[101])
          : ((F = (0, r.jsx)(`stop`, {
              offset: `0.15`,
              stopColor: o.color2,
              stopOpacity: `0`,
            })),
            (e[100] = o.color2),
            (e[101] = F));
        let I;
        e[102] === o.color3
          ? (I = e[103])
          : ((I = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color3 })),
            (e[102] = o.color3),
            (e[103] = I));
        let L;
        e[104] !== P || e[105] !== F || e[106] !== I
          ? ((L = (0, r.jsxs)(`linearGradient`, {
              id: P,
              x1: `6.64062`,
              y1: `12.7111`,
              x2: `7.89062`,
              y2: `12.7111`,
              gradientUnits: `userSpaceOnUse`,
              children: [F, I],
            })),
            (e[104] = P),
            (e[105] = F),
            (e[106] = I),
            (e[107] = L))
          : (L = e[107]);
        let R = `${i}-paint2_linear_14853_21037`,
          z;
        e[108] === o.color4
          ? (z = e[109])
          : ((z = (0, r.jsx)(`stop`, { stopColor: o.color4 })),
            (e[108] = o.color4),
            (e[109] = z));
        let B;
        e[110] === o.color5
          ? (B = e[111])
          : ((B = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color5 })),
            (e[110] = o.color5),
            (e[111] = B));
        let V;
        e[112] !== R || e[113] !== z || e[114] !== B
          ? ((V = (0, r.jsxs)(`linearGradient`, {
              id: R,
              x1: `14.7656`,
              y1: `6.875`,
              x2: `14.7656`,
              y2: `17.2688`,
              gradientUnits: `userSpaceOnUse`,
              children: [z, B],
            })),
            (e[112] = R),
            (e[113] = z),
            (e[114] = B),
            (e[115] = V))
          : (V = e[115]);
        let H = `${i}-paint3_linear_14853_21037`,
          U;
        e[116] === o.color6
          ? (U = e[117])
          : ((U = (0, r.jsx)(`stop`, { stopColor: o.color6 })),
            (e[116] = o.color6),
            (e[117] = U));
        let W;
        e[118] === o.color7
          ? (W = e[119])
          : ((W = (0, r.jsx)(`stop`, {
              offset: `1`,
              stopColor: o.color7,
              stopOpacity: `0`,
            })),
            (e[118] = o.color7),
            (e[119] = W));
        let G;
        e[120] !== H || e[121] !== U || e[122] !== W
          ? ((G = (0, r.jsxs)(`linearGradient`, {
              id: H,
              x1: `12.2656`,
              y1: `10.9375`,
              x2: `13.3594`,
              y2: `10.9375`,
              gradientUnits: `userSpaceOnUse`,
              children: [U, W],
            })),
            (e[120] = H),
            (e[121] = U),
            (e[122] = W),
            (e[123] = G))
          : (G = e[123]);
        let K = `${i}-paint4_linear_14853_21037`,
          q;
        e[124] === o.color8
          ? (q = e[125])
          : ((q = (0, r.jsx)(`stop`, { stopColor: o.color8 })),
            (e[124] = o.color8),
            (e[125] = q));
        let J;
        e[126] === o.color9
          ? (J = e[127])
          : ((J = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color9 })),
            (e[126] = o.color9),
            (e[127] = J));
        let Y;
        e[128] !== K || e[129] !== q || e[130] !== J
          ? ((Y = (0, r.jsxs)(`linearGradient`, {
              id: K,
              x1: `10.0781`,
              y1: `7.23757`,
              x2: `10.0781`,
              y2: `17.2`,
              gradientUnits: `userSpaceOnUse`,
              children: [q, J],
            })),
            (e[128] = K),
            (e[129] = q),
            (e[130] = J),
            (e[131] = Y))
          : (Y = e[131]);
        let Ze = `${i}-eye-gradient`,
          X,
          Qe;
        e[132] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((X = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (Qe = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[132] = X),
            (e[133] = Qe))
          : ((X = e[132]), (Qe = e[133]));
        let Z;
        e[134] === Ze
          ? (Z = e[135])
          : ((Z = (0, r.jsxs)(`linearGradient`, {
              id: Ze,
              x1: `0`,
              y1: `10.625`,
              x2: `0`,
              y2: `14.5536`,
              gradientUnits: `userSpaceOnUse`,
              children: [X, Qe],
            })),
            (e[134] = Ze),
            (e[135] = Z));
        let Q;
        e[136] !== v ||
        e[137] !== C ||
        e[138] !== A ||
        e[139] !== N ||
        e[140] !== L ||
        e[141] !== V ||
        e[142] !== G ||
        e[143] !== Y ||
        e[144] !== Z
          ? ((Q = (0, r.jsxs)(`defs`, {
              children: [v, C, A, N, L, V, G, Y, Z],
            })),
            (e[136] = v),
            (e[137] = C),
            (e[138] = A),
            (e[139] = N),
            (e[140] = L),
            (e[141] = V),
            (e[142] = G),
            (e[143] = Y),
            (e[144] = Z),
            (e[145] = Q))
          : (Q = e[145]);
        let $;
        return (
          e[146] !== n ||
          e[147] !== f ||
          e[148] !== m ||
          e[149] !== h ||
          e[150] !== g ||
          e[151] !== l ||
          e[152] !== Q
            ? (($ = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...n,
                children: [l, f, m, h, g, Q],
              })),
              (e[146] = n),
              (e[147] = f),
              (e[148] = m),
              (e[149] = h),
              (e[150] = g),
              (e[151] = l),
              (e[152] = Q),
              (e[153] = $))
            : ($ = e[153]),
          $
        );
      }));
  }))();
}
export { o as n, ie as r, a as t };
//# sourceMappingURL=Stax-a5f5e85d55f5.js.map
