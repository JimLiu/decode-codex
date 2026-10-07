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
          color0: `#B2B2B2`,
          color1: `#DCDCDC`,
          color2: `#C3C3C3`,
          color3: `#DFDFDF`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.3 0`,
        },
      }),
      (re = (ee) => i[ee ?? `default`] ?? i.default),
      (a = (ee) => {
        let e = (0, te.c)(167),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          ie = `url(#${i}-clip0_11149_88444)`,
          ae = `url(#${i}-filter0_ii_11149_88444)`,
          s = `url(#${i}-paint0_linear_11149_88444)`,
          c;
        e[5] === s
          ? (c = e[6])
          : ((c = (0, r.jsx)(`path`, {
              d: `M15.9392 8.8562H40.061C41.6544 8.85617 42.9933 8.85614 44.089 8.94566C45.2345 9.03925 46.3232 9.24251 47.3567 9.76906C48.9326 10.572 50.2139 11.8533 51.0168 13.4292C51.5434 14.4627 51.7466 15.5514 51.8402 16.6969C51.9298 17.7926 51.9297 19.1315 51.9297 20.7249V35.2749C51.9297 36.8683 51.9298 38.2072 51.8402 39.3029C51.7466 40.4484 51.5434 41.5372 51.0168 42.5706C50.2138 44.1465 48.9326 45.4278 47.3567 46.2307C46.3232 46.7573 45.2345 46.9606 44.089 47.0542C42.9933 47.1437 41.6544 47.1436 40.061 47.1436H15.9391C14.3457 47.1436 13.0068 47.1437 11.9112 47.0542C10.7656 46.9606 9.67689 46.7573 8.64347 46.2307C7.06754 45.4278 5.78627 44.1465 4.9833 42.5706C4.45674 41.5372 4.25349 40.4484 4.15989 39.3029C4.07037 38.2072 4.0704 36.8683 4.07044 35.2749V20.7249C4.0704 19.1315 4.07037 17.7926 4.15989 16.6969C4.25349 15.5514 4.45674 14.4627 4.9833 13.4292C5.78627 11.8533 7.06754 10.572 8.64347 9.76906C9.67689 9.24251 10.7656 9.03925 11.9112 8.94566C13.0068 8.85614 14.3457 8.85617 15.9392 8.8562Z`,
              fill: s,
            })),
            (e[5] = s),
            (e[6] = c));
        let l;
        e[7] !== ae || e[8] !== c
          ? ((l = (0, r.jsx)(`g`, { filter: ae, children: c })),
            (e[7] = ae),
            (e[8] = c),
            (e[9] = l))
          : (l = e[9]);
        let oe = `url(#${i}-filter1_i_11149_88444)`,
          u = `url(#${i}-paint1_linear_11149_88444)`,
          d;
        e[10] === u
          ? (d = e[11])
          : ((d = (0, r.jsx)(`path`, {
              d: `M25.9272 28.0362L5.14774 42.8637C5.09301 42.7661 5.03274 42.6715 4.98182 42.5715C4.45527 41.5381 4.25283 40.4478 4.15924 39.3023C4.0698 38.2069 4.0704 36.8685 4.07044 35.2758V20.7241C4.0704 19.1314 4.06978 17.793 4.15924 16.6976C4.2206 15.9466 4.3313 15.22 4.54716 14.5173L25.9272 28.0362Z`,
              fill: u,
            })),
            (e[10] = u),
            (e[11] = d));
        let f;
        e[12] !== oe || e[13] !== d
          ? ((f = (0, r.jsx)(`g`, { filter: oe, children: d })),
            (e[12] = oe),
            (e[13] = d),
            (e[14] = f))
          : (f = e[14]);
        let se = `url(#${i}-filter2_i_11149_88444)`,
          p = `url(#${i}-paint2_linear_11149_88444)`,
          m;
        e[15] === p
          ? (m = e[16])
          : ((m = (0, r.jsx)(`path`, {
              d: `M30.0728 28.0362L50.8523 42.8637C50.907 42.7661 50.9673 42.6715 51.0182 42.5715C51.5447 41.5381 51.7472 40.4478 51.8408 39.3023C51.9302 38.2069 51.9296 36.8685 51.9296 35.2758V20.7241C51.9296 19.1314 51.9302 17.793 51.8408 16.6976C51.7794 15.9466 51.6687 15.22 51.4528 14.5173L30.0728 28.0362Z`,
              fill: p,
            })),
            (e[15] = p),
            (e[16] = m));
        let h;
        e[17] !== se || e[18] !== m
          ? ((h = (0, r.jsx)(`g`, { filter: se, children: m })),
            (e[17] = se),
            (e[18] = m),
            (e[19] = h))
          : (h = e[19]);
        let ce = `url(#${i}-filter3_f_11149_88444)`,
          g;
        e[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((g = { mixBlendMode: `multiply` }), (e[20] = g))
          : (g = e[20]);
        let _;
        e[21] === o.color0
          ? (_ = e[22])
          : ((_ = (0, r.jsx)(`path`, {
              d: `M51.7661 16.9585L31.4634 33.8403C29.5154 35.4593 26.6806 35.4279 24.769 33.7661L5.31201 16.8472H51.7505C51.7556 16.8843 51.7614 16.9213 51.7661 16.9585Z`,
              fill: o.color0,
              style: g,
            })),
            (e[21] = o.color0),
            (e[22] = _));
        let v;
        e[23] !== ce || e[24] !== _
          ? ((v = (0, r.jsx)(`g`, { filter: ce, children: _ })),
            (e[23] = ce),
            (e[24] = _),
            (e[25] = v))
          : (v = e[25]);
        let le = `url(#${i}-filter4_ii_11149_88444)`,
          y = `url(#${i}-paint3_linear_11149_88444)`,
          b;
        e[26] === y
          ? (b = e[27])
          : ((b = (0, r.jsx)(`path`, {
              d: `M40.0583 8.85718C41.6515 8.85714 42.9915 8.85649 44.0871 8.94598C45.2323 9.03955 46.3209 9.24242 47.354 9.76856C48.9298 10.5714 50.2129 11.8525 51.0159 13.4281C51.4412 14.2628 51.65 15.1354 51.7661 16.0431L31.4633 32.9247C29.5151 34.5439 26.6797 34.5122 24.7681 32.8499L4.38354 15.1247C4.51283 14.5437 4.70181 13.9776 4.98179 13.4281C5.78473 11.8527 7.06584 10.5714 8.64134 9.76856C9.67475 9.24201 10.7651 9.03958 11.9106 8.94598C13.006 8.85655 14.3444 8.85714 15.9371 8.85718H40.0583Z`,
              fill: y,
            })),
            (e[26] = y),
            (e[27] = b));
        let ue;
        e[28] !== le || e[29] !== b
          ? ((ue = (0, r.jsx)(`g`, { filter: le, children: b })),
            (e[28] = le),
            (e[29] = b),
            (e[30] = ue))
          : (ue = e[30]);
        let de = `url(#${i}-paint4_linear_11149_88444)`,
          fe;
        e[31] === de
          ? (fe = e[32])
          : ((fe = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M19.3707 17.7673C19.3707 16.0208 20.8742 14.5173 22.6207 14.5173C24.3673 14.5173 25.8707 16.0208 25.8707 17.7673V21.7673C25.8707 23.5139 24.3673 25.0173 22.6207 25.0173C20.8742 25.0173 19.3707 23.5139 19.3707 21.7673V17.7673Z`,
              fill: de,
            })),
            (e[31] = de),
            (e[32] = fe));
        let pe = `url(#${i}-paint5_linear_11149_88444)`,
          x;
        e[33] === pe
          ? (x = e[34])
          : ((x = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.3663 17.7673C30.3663 16.0208 31.8698 14.5173 33.6163 14.5173C35.3629 14.5173 36.8663 16.0208 36.8663 17.7673V21.7673C36.8663 23.5139 35.3629 25.0173 33.6163 25.0173C31.8698 25.0173 30.3663 23.5139 30.3663 21.7673V17.7673Z`,
              fill: pe,
            })),
            (e[33] = pe),
            (e[34] = x));
        let me, he;
        e[35] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((me = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.6206`,
              cy: `17.7721`,
              rx: `1.459`,
              ry: `1.45901`,
              fill: `#D9D9D9`,
            })),
            (he = (0, r.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.591`,
              cy: `17.772`,
              rx: `1.459`,
              ry: `1.45901`,
              fill: `#D9D9D9`,
            })),
            (e[35] = me),
            (e[36] = he))
          : ((me = e[35]), (he = e[36]));
        let S;
        e[37] !== f ||
        e[38] !== h ||
        e[39] !== v ||
        e[40] !== ie ||
        e[41] !== ue ||
        e[42] !== fe ||
        e[43] !== x ||
        e[44] !== l
          ? ((S = (0, r.jsxs)(`g`, {
              clipPath: ie,
              children: [l, f, h, v, ue, fe, x, me, he],
            })),
            (e[37] = f),
            (e[38] = h),
            (e[39] = v),
            (e[40] = ie),
            (e[41] = ue),
            (e[42] = fe),
            (e[43] = x),
            (e[44] = l),
            (e[45] = S))
          : (S = e[45]);
        let ge = `${i}-filter0_ii_11149_88444`,
          _e,
          ve,
          ye,
          be,
          xe,
          Se;
        e[46] === Symbol.for(`react.memo_cache_sentinel`)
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
            (be = (0, r.jsx)(`feOffset`, {})),
            (xe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Se = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[46] = _e),
            (e[47] = ve),
            (e[48] = ye),
            (e[49] = be),
            (e[50] = xe),
            (e[51] = Se))
          : ((_e = e[46]),
            (ve = e[47]),
            (ye = e[48]),
            (be = e[49]),
            (xe = e[50]),
            (Se = e[51]));
        let C;
        e[52] === o.matrix0
          ? (C = e[53])
          : ((C = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[52] = o.matrix0),
            (e[53] = C));
        let Ce, we, Te, w, Ee;
        e[54] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ce = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88444`,
            })),
            (we = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Te = (0, r.jsx)(`feOffset`, { dy: `-2` })),
            (w = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Ee = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[54] = Ce),
            (e[55] = we),
            (e[56] = Te),
            (e[57] = w),
            (e[58] = Ee))
          : ((Ce = e[54]),
            (we = e[55]),
            (Te = e[56]),
            (w = e[57]),
            (Ee = e[58]));
        let T;
        e[59] === o.matrix1
          ? (T = e[60])
          : ((T = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[59] = o.matrix1),
            (e[60] = T));
        let De;
        e[61] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((De = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11149_88444`,
              result: `effect2_innerShadow_11149_88444`,
            })),
            (e[61] = De))
          : (De = e[61]);
        let E;
        e[62] !== ge || e[63] !== C || e[64] !== T
          ? ((E = (0, r.jsxs)(`filter`, {
              id: ge,
              x: `4.07043`,
              y: `6.8562`,
              width: `47.8593`,
              height: `40.2874`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [_e, ve, ye, be, xe, Se, C, Ce, we, Te, w, Ee, T, De],
            })),
            (e[62] = ge),
            (e[63] = C),
            (e[64] = T),
            (e[65] = E))
          : (E = e[65]);
        let Oe = `${i}-filter1_i_11149_88444`,
          ke,
          Ae,
          D,
          je,
          O,
          Me;
        e[66] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ke = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ae = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (D = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (je = (0, r.jsx)(`feOffset`, {})),
            (O = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Me = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[66] = ke),
            (e[67] = Ae),
            (e[68] = D),
            (e[69] = je),
            (e[70] = O),
            (e[71] = Me))
          : ((ke = e[66]),
            (Ae = e[67]),
            (D = e[68]),
            (je = e[69]),
            (O = e[70]),
            (Me = e[71]));
        let k;
        e[72] === o.matrix0
          ? (k = e[73])
          : ((k = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[72] = o.matrix0),
            (e[73] = k));
        let Ne;
        e[74] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ne = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88444`,
            })),
            (e[74] = Ne))
          : (Ne = e[74]);
        let A;
        e[75] !== Oe || e[76] !== k
          ? ((A = (0, r.jsxs)(`filter`, {
              id: Oe,
              x: `4.07043`,
              y: `14.5173`,
              width: `21.8568`,
              height: `28.3463`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [ke, Ae, D, je, O, Me, k, Ne],
            })),
            (e[75] = Oe),
            (e[76] = k),
            (e[77] = A))
          : (A = e[77]);
        let Pe = `${i}-filter2_i_11149_88444`,
          Fe,
          Ie,
          j,
          Le,
          M,
          Re;
        e[78] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Fe = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ie = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (j = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Le = (0, r.jsx)(`feOffset`, {})),
            (M = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Re = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[78] = Fe),
            (e[79] = Ie),
            (e[80] = j),
            (e[81] = Le),
            (e[82] = M),
            (e[83] = Re))
          : ((Fe = e[78]),
            (Ie = e[79]),
            (j = e[80]),
            (Le = e[81]),
            (M = e[82]),
            (Re = e[83]));
        let N;
        e[84] === o.matrix0
          ? (N = e[85])
          : ((N = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[84] = o.matrix0),
            (e[85] = N));
        let ze;
        e[86] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ze = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88444`,
            })),
            (e[86] = ze))
          : (ze = e[86]);
        let P;
        e[87] !== Pe || e[88] !== N
          ? ((P = (0, r.jsxs)(`filter`, {
              id: Pe,
              x: `30.0728`,
              y: `14.5173`,
              width: `21.8568`,
              height: `28.3463`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Fe, Ie, j, Le, M, Re, N, ze],
            })),
            (e[87] = Pe),
            (e[88] = N),
            (e[89] = P))
          : (P = e[89]);
        let F = `${i}-filter3_f_11149_88444`,
          Be,
          Ve,
          He;
        e[90] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Be = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ve = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (He = (0, r.jsx)(`feGaussianBlur`, {
              stdDeviation: `1`,
              result: `effect1_foregroundBlur_11149_88444`,
            })),
            (e[90] = Be),
            (e[91] = Ve),
            (e[92] = He))
          : ((Be = e[90]), (Ve = e[91]), (He = e[92]));
        let I;
        e[93] === F
          ? (I = e[94])
          : ((I = (0, r.jsxs)(`filter`, {
              id: F,
              x: `3.31201`,
              y: `14.8472`,
              width: `50.4541`,
              height: `22.1866`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Be, Ve, He],
            })),
            (e[93] = F),
            (e[94] = I));
        let Ue = `${i}-filter4_ii_11149_88444`,
          We,
          Ge,
          L,
          Ke,
          qe,
          Je,
          Ye,
          Xe,
          R,
          Ze,
          z,
          Qe,
          B,
          V;
        e[95] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((We = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ge = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (L = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ke = (0, r.jsx)(`feOffset`, {})),
            (qe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (Je = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (Ye = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
            })),
            (Xe = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11149_88444`,
            })),
            (R = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ze = (0, r.jsx)(`feOffset`, { dy: `-1` })),
            (z = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (Qe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (B = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.3 0`,
            })),
            (V = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11149_88444`,
              result: `effect2_innerShadow_11149_88444`,
            })),
            (e[95] = We),
            (e[96] = Ge),
            (e[97] = L),
            (e[98] = Ke),
            (e[99] = qe),
            (e[100] = Je),
            (e[101] = Ye),
            (e[102] = Xe),
            (e[103] = R),
            (e[104] = Ze),
            (e[105] = z),
            (e[106] = Qe),
            (e[107] = B),
            (e[108] = V))
          : ((We = e[95]),
            (Ge = e[96]),
            (L = e[97]),
            (Ke = e[98]),
            (qe = e[99]),
            (Je = e[100]),
            (Ye = e[101]),
            (Xe = e[102]),
            (R = e[103]),
            (Ze = e[104]),
            (z = e[105]),
            (Qe = e[106]),
            (B = e[107]),
            (V = e[108]));
        let H;
        e[109] === Ue
          ? (H = e[110])
          : ((H = (0, r.jsxs)(`filter`, {
              id: Ue,
              x: `4.38354`,
              y: `7.85718`,
              width: `47.3826`,
              height: `26.261`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [We, Ge, L, Ke, qe, Je, Ye, Xe, R, Ze, z, Qe, B, V],
            })),
            (e[109] = Ue),
            (e[110] = H));
        let $e = `${i}-paint0_linear_11149_88444`,
          U;
        e[111] === o.color1
          ? (U = e[112])
          : ((U = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[111] = o.color1),
            (e[112] = U));
        let W;
        e[113] === o.color2
          ? (W = e[114])
          : ((W = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color2 })),
            (e[113] = o.color2),
            (e[114] = W));
        let G;
        e[115] !== $e || e[116] !== U || e[117] !== W
          ? ((G = (0, r.jsxs)(`linearGradient`, {
              id: $e,
              x1: `28.0001`,
              y1: `26.2478`,
              x2: `28.0001`,
              y2: `46.3779`,
              gradientUnits: `userSpaceOnUse`,
              children: [U, W],
            })),
            (e[115] = $e),
            (e[116] = U),
            (e[117] = W),
            (e[118] = G))
          : (G = e[118]);
        let et = `${i}-paint1_linear_11149_88444`,
          K;
        e[119] === o.color1
          ? (K = e[120])
          : ((K = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[119] = o.color1),
            (e[120] = K));
        let q;
        e[121] === o.color3
          ? (q = e[122])
          : ((q = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color3 })),
            (e[121] = o.color3),
            (e[122] = q));
        let J;
        e[123] !== et || e[124] !== K || e[125] !== q
          ? ((J = (0, r.jsxs)(`linearGradient`, {
              id: et,
              x1: `14.9988`,
              y1: `27.3933`,
              x2: `14.9988`,
              y2: `42.2967`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (e[123] = et),
            (e[124] = K),
            (e[125] = q),
            (e[126] = J))
          : (J = e[126]);
        let tt = `${i}-paint2_linear_11149_88444`,
          Y;
        e[127] === o.color1
          ? (Y = e[128])
          : ((Y = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[127] = o.color1),
            (e[128] = Y));
        let X;
        e[129] === o.color3
          ? (X = e[130])
          : ((X = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color3 })),
            (e[129] = o.color3),
            (e[130] = X));
        let Z;
        e[131] !== tt || e[132] !== Y || e[133] !== X
          ? ((Z = (0, r.jsxs)(`linearGradient`, {
              id: tt,
              x1: `41.0012`,
              y1: `27.3933`,
              x2: `41.0012`,
              y2: `42.2967`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (e[131] = tt),
            (e[132] = Y),
            (e[133] = X),
            (e[134] = Z))
          : (Z = e[134]);
        let nt = `${i}-paint3_linear_11149_88444`,
          rt,
          it;
        e[135] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((rt = (0, r.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (it = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#EEEEEE` })),
            (e[135] = rt),
            (e[136] = it))
          : ((rt = e[135]), (it = e[136]));
        let Q;
        e[137] === nt
          ? (Q = e[138])
          : ((Q = (0, r.jsxs)(`linearGradient`, {
              id: nt,
              x1: `28.0748`,
              y1: `8.85718`,
              x2: `28.0748`,
              y2: `33.613`,
              gradientUnits: `userSpaceOnUse`,
              children: [rt, it],
            })),
            (e[137] = nt),
            (e[138] = Q));
        let $ = `${i}-paint4_linear_11149_88444`,
          at,
          ot;
        e[139] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((at = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (ot = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[139] = at),
            (e[140] = ot))
          : ((at = e[139]), (ot = e[140]));
        let st;
        e[141] === $
          ? (st = e[142])
          : ((st = (0, r.jsxs)(`linearGradient`, {
              id: $,
              x1: `22.6207`,
              y1: `14.5173`,
              x2: `22.6207`,
              y2: `25.0173`,
              gradientUnits: `userSpaceOnUse`,
              children: [at, ot],
            })),
            (e[141] = $),
            (e[142] = st));
        let ct = `${i}-paint5_linear_11149_88444`,
          lt,
          ut;
        e[143] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((lt = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (ut = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[143] = lt),
            (e[144] = ut))
          : ((lt = e[143]), (ut = e[144]));
        let dt;
        e[145] === ct
          ? (dt = e[146])
          : ((dt = (0, r.jsxs)(`linearGradient`, {
              id: ct,
              x1: `33.6163`,
              y1: `14.5173`,
              x2: `33.6163`,
              y2: `25.0173`,
              gradientUnits: `userSpaceOnUse`,
              children: [lt, ut],
            })),
            (e[145] = ct),
            (e[146] = dt));
        let ft = `${i}-clip0_11149_88444`,
          pt;
        e[147] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((pt = (0, r.jsx)(`path`, { d: `M0 0H56V56H0V0Z` })), (e[147] = pt))
          : (pt = e[147]);
        let mt;
        e[148] === ft
          ? (mt = e[149])
          : ((mt = (0, r.jsx)(`clipPath`, { id: ft, children: pt })),
            (e[148] = ft),
            (e[149] = mt));
        let ht;
        e[150] !== Q ||
        e[151] !== st ||
        e[152] !== dt ||
        e[153] !== mt ||
        e[154] !== E ||
        e[155] !== A ||
        e[156] !== P ||
        e[157] !== I ||
        e[158] !== H ||
        e[159] !== G ||
        e[160] !== J ||
        e[161] !== Z
          ? ((ht = (0, r.jsxs)(`defs`, {
              children: [E, A, P, I, H, G, J, Z, Q, st, dt, mt],
            })),
            (e[150] = Q),
            (e[151] = st),
            (e[152] = dt),
            (e[153] = mt),
            (e[154] = E),
            (e[155] = A),
            (e[156] = P),
            (e[157] = I),
            (e[158] = H),
            (e[159] = G),
            (e[160] = J),
            (e[161] = Z),
            (e[162] = ht))
          : (ht = e[162]);
        let gt;
        return (
          e[163] !== n || e[164] !== ht || e[165] !== S
            ? ((gt = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...n,
                children: [S, ht],
              })),
              (e[163] = n),
              (e[164] = ht),
              (e[165] = S),
              (e[166] = gt))
            : (gt = e[166]),
          gt
        );
      }),
      (o = (ee) => {
        let e = (0, te.c)(153),
          t,
          n;
        e[0] === ee
          ? ((t = e[1]), (n = e[2]))
          : (({ color: t, ...n } = ee), (e[0] = ee), (e[1] = t), (e[2] = n));
        let i = (0, ne.useId)(),
          a;
        e[3] === t ? (a = e[4]) : ((a = re(t)), (e[3] = t), (e[4] = a));
        let o = a,
          ie = `url(#${i}-filter0_ii_14853_21053)`,
          ae = `url(#${i}-paint0_linear_14853_21053)`,
          s;
        e[5] === ae
          ? (s = e[6])
          : ((s = (0, r.jsx)(`path`, {
              d: `M5.69256 3.16284H14.3075C14.8766 3.16283 15.3548 3.16282 15.7461 3.19479C16.1552 3.22822 16.544 3.30081 16.9131 3.48886C17.4759 3.77564 17.9335 4.23324 18.2203 4.79607C18.4084 5.16515 18.481 5.55397 18.5144 5.9631C18.5464 6.35441 18.5463 6.83259 18.5463 7.40165V12.5981C18.5463 13.1672 18.5464 13.6454 18.5144 14.0367C18.481 14.4458 18.4084 14.8346 18.2203 15.2037C17.9335 15.7665 17.4759 16.2241 16.9131 16.5109C16.544 16.6989 16.1552 16.7715 15.7461 16.805C15.3548 16.8369 14.8766 16.8369 14.3075 16.8369H5.69254C5.12348 16.8369 4.6453 16.8369 4.25399 16.805C3.84486 16.7715 3.45604 16.6989 3.08696 16.5109C2.52413 16.2241 2.06653 15.7665 1.77976 15.2037C1.5917 14.8346 1.51911 14.4458 1.48568 14.0367C1.45371 13.6453 1.45372 13.1672 1.45374 12.5981V7.40167C1.45372 6.8326 1.45371 6.35441 1.48568 5.9631C1.51911 5.55397 1.5917 5.16515 1.77976 4.79607C2.06653 4.23324 2.52413 3.77564 3.08696 3.48886C3.45604 3.30081 3.84486 3.22822 4.25399 3.19479C4.6453 3.16282 5.12349 3.16283 5.69256 3.16284Z`,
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
        let l = `url(#${i}-filter1_i_14853_21053)`,
          oe = `url(#${i}-paint1_linear_14853_21053)`,
          u;
        e[10] === oe
          ? (u = e[11])
          : ((u = (0, r.jsx)(`path`, {
              d: `M9.25974 10.013L1.83849 15.3085C1.81894 15.2737 1.79742 15.2399 1.77923 15.2042C1.59117 14.8351 1.51888 14.4457 1.48545 14.0366C1.45351 13.6454 1.45372 13.1674 1.45374 12.5986V7.40151C1.45372 6.83269 1.4535 6.35469 1.48545 5.9635C1.50737 5.69525 1.5469 5.43576 1.62399 5.18481L9.25974 10.013Z`,
              fill: oe,
            })),
            (e[10] = oe),
            (e[11] = u));
        let d;
        e[12] !== l || e[13] !== u
          ? ((d = (0, r.jsx)(`g`, { filter: l, children: u })),
            (e[12] = l),
            (e[13] = u),
            (e[14] = d))
          : (d = e[14]);
        let f = `url(#${i}-filter2_i_14853_21053)`,
          se = `url(#${i}-paint2_linear_14853_21053)`,
          p;
        e[15] === se
          ? (p = e[16])
          : ((p = (0, r.jsx)(`path`, {
              d: `M10.7403 10.013L18.1615 15.3085C18.1811 15.2737 18.2026 15.2399 18.2208 15.2042C18.4088 14.8351 18.4811 14.4457 18.5145 14.0366C18.5465 13.6454 18.5463 13.1674 18.5463 12.5986V7.40151C18.5463 6.83269 18.5465 6.35469 18.5145 5.9635C18.4926 5.69525 18.4531 5.43576 18.376 5.18481L10.7403 10.013Z`,
              fill: se,
            })),
            (e[15] = se),
            (e[16] = p));
        let m;
        e[17] !== f || e[18] !== p
          ? ((m = (0, r.jsx)(`g`, { filter: f, children: p })),
            (e[17] = f),
            (e[18] = p),
            (e[19] = m))
          : (m = e[19]);
        let h = `url(#${i}-filter3_f_14853_21053)`,
          ce;
        e[20] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ce = { mixBlendMode: `multiply` }), (e[20] = ce))
          : (ce = e[20]);
        let g;
        e[21] === o.color0
          ? (g = e[22])
          : ((g = (0, r.jsx)(`path`, {
              d: `M18.4878 6.05661L11.2369 12.0858C10.5412 12.664 9.52873 12.6528 8.84603 12.0593L1.89709 6.01685H18.4823C18.4841 6.03009 18.4861 6.04332 18.4878 6.05661Z`,
              fill: o.color0,
              style: ce,
            })),
            (e[21] = o.color0),
            (e[22] = g));
        let _;
        e[23] !== h || e[24] !== g
          ? ((_ = (0, r.jsx)(`g`, { filter: h, children: g })),
            (e[23] = h),
            (e[24] = g),
            (e[25] = _))
          : (_ = e[25]);
        let v = `url(#${i}-filter4_ii_14853_21053)`,
          le = `url(#${i}-paint3_linear_14853_21053)`,
          y;
        e[26] === le
          ? (y = e[27])
          : ((y = (0, r.jsx)(`path`, {
              d: `M14.3065 3.16333C14.8756 3.16332 15.3541 3.16308 15.7454 3.19505C16.1544 3.22846 16.5432 3.30091 16.9122 3.48882C17.4749 3.77556 17.9332 4.23308 18.22 4.79581C18.3719 5.09393 18.4464 5.40554 18.4879 5.72972L11.2369 11.7589C10.5411 12.3372 9.52848 12.3258 8.84576 11.7322L1.56555 5.40173C1.61173 5.19423 1.67922 4.99205 1.77921 4.79581C2.06598 4.23315 2.52351 3.77555 3.08619 3.48882C3.45527 3.30077 3.84467 3.22847 4.2538 3.19505C4.645 3.16311 5.12299 3.16332 5.69181 3.16333H14.3065Z`,
              fill: le,
            })),
            (e[26] = le),
            (e[27] = y));
        let b;
        e[28] !== v || e[29] !== y
          ? ((b = (0, r.jsx)(`g`, { filter: v, children: y })),
            (e[28] = v),
            (e[29] = y),
            (e[30] = b))
          : (b = e[30]);
        let ue = `url(#${i}-eye-gradient)`,
          de;
        e[31] === ue
          ? (de = e[32])
          : ((de = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.91811 6.34547C6.91811 5.72171 7.45506 5.18475 8.07882 5.18475C8.70261 5.18475 9.23954 5.72171 9.23954 6.34547V7.77404C9.23954 8.39782 8.70261 8.93475 8.07882 8.93475C7.45506 8.93475 6.91811 8.39782 6.91811 7.77404V6.34547Z`,
              fill: ue,
            })),
            (e[31] = ue),
            (e[32] = de));
        let fe = `url(#${i}-eye-gradient)`,
          pe;
        e[33] === fe
          ? (pe = e[34])
          : ((pe = (0, r.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8451 6.34547C10.8451 5.72171 11.3821 5.18475 12.0058 5.18475C12.6296 5.18475 13.1665 5.72171 13.1665 6.34547V7.77404C13.1665 8.39782 12.6296 8.93475 12.0058 8.93475C11.3821 8.93475 10.8451 8.39782 10.8451 7.77404V6.34547Z`,
              fill: fe,
            })),
            (e[33] = fe),
            (e[34] = pe));
        let x = `${i}-filter0_ii_14853_21053`,
          me,
          he,
          S,
          ge,
          _e,
          ve,
          ye,
          be,
          xe,
          Se,
          C,
          Ce,
          we,
          Te;
        e[35] === Symbol.for(`react.memo_cache_sentinel`)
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
            (S = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (ge = (0, r.jsx)(`feOffset`, {})),
            (_e = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (ve = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (ye = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.15 0`,
            })),
            (be = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21053`,
            })),
            (xe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Se = (0, r.jsx)(`feOffset`, { dy: `-1` })),
            (C = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ce = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (we = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: `0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0 0.767146 0 0 0 0.15 0`,
            })),
            (Te = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21053`,
              result: `effect2_innerShadow_14853_21053`,
            })),
            (e[35] = me),
            (e[36] = he),
            (e[37] = S),
            (e[38] = ge),
            (e[39] = _e),
            (e[40] = ve),
            (e[41] = ye),
            (e[42] = be),
            (e[43] = xe),
            (e[44] = Se),
            (e[45] = C),
            (e[46] = Ce),
            (e[47] = we),
            (e[48] = Te))
          : ((me = e[35]),
            (he = e[36]),
            (S = e[37]),
            (ge = e[38]),
            (_e = e[39]),
            (ve = e[40]),
            (ye = e[41]),
            (be = e[42]),
            (xe = e[43]),
            (Se = e[44]),
            (C = e[45]),
            (Ce = e[46]),
            (we = e[47]),
            (Te = e[48]));
        let w;
        e[49] === x
          ? (w = e[50])
          : ((w = (0, r.jsxs)(`filter`, {
              id: x,
              x: `1.45374`,
              y: `2.16284`,
              width: `17.0927`,
              height: `14.6741`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [me, he, S, ge, _e, ve, ye, be, xe, Se, C, Ce, we, Te],
            })),
            (e[49] = x),
            (e[50] = w));
        let Ee = `${i}-filter1_i_14853_21053`,
          T,
          De,
          E,
          Oe,
          ke,
          Ae;
        e[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((T = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (De = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (E = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Oe = (0, r.jsx)(`feOffset`, {})),
            (ke = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ae = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[51] = T),
            (e[52] = De),
            (e[53] = E),
            (e[54] = Oe),
            (e[55] = ke),
            (e[56] = Ae))
          : ((T = e[51]),
            (De = e[52]),
            (E = e[53]),
            (Oe = e[54]),
            (ke = e[55]),
            (Ae = e[56]));
        let D;
        e[57] === o.matrix0
          ? (D = e[58])
          : ((D = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[57] = o.matrix0),
            (e[58] = D));
        let je;
        e[59] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((je = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21053`,
            })),
            (e[59] = je))
          : (je = e[59]);
        let O;
        e[60] !== Ee || e[61] !== D
          ? ((O = (0, r.jsxs)(`filter`, {
              id: Ee,
              x: `1.45374`,
              y: `5.18481`,
              width: `7.80603`,
              height: `10.1238`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [T, De, E, Oe, ke, Ae, D, je],
            })),
            (e[60] = Ee),
            (e[61] = D),
            (e[62] = O))
          : (O = e[62]);
        let Me = `${i}-filter2_i_14853_21053`,
          k,
          Ne,
          A,
          Pe,
          Fe,
          Ie;
        e[63] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (Ne = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (A = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Pe = (0, r.jsx)(`feOffset`, {})),
            (Fe = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ie = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[63] = k),
            (e[64] = Ne),
            (e[65] = A),
            (e[66] = Pe),
            (e[67] = Fe),
            (e[68] = Ie))
          : ((k = e[63]),
            (Ne = e[64]),
            (A = e[65]),
            (Pe = e[66]),
            (Fe = e[67]),
            (Ie = e[68]));
        let j;
        e[69] === o.matrix0
          ? (j = e[70])
          : ((j = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[69] = o.matrix0),
            (e[70] = j));
        let Le;
        e[71] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Le = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21053`,
            })),
            (e[71] = Le))
          : (Le = e[71]);
        let M;
        e[72] !== Me || e[73] !== j
          ? ((M = (0, r.jsxs)(`filter`, {
              id: Me,
              x: `10.7402`,
              y: `5.18481`,
              width: `7.80603`,
              height: `10.1238`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [k, Ne, A, Pe, Fe, Ie, j, Le],
            })),
            (e[72] = Me),
            (e[73] = j),
            (e[74] = M))
          : (M = e[74]);
        let Re = `${i}-filter3_f_14853_21053`,
          N,
          ze,
          P;
        e[75] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((N = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (ze = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (P = (0, r.jsx)(`feGaussianBlur`, {
              stdDeviation: `0.5`,
              result: `effect1_foregroundBlur_14853_21053`,
            })),
            (e[75] = N),
            (e[76] = ze),
            (e[77] = P))
          : ((N = e[75]), (ze = e[76]), (P = e[77]));
        let F;
        e[78] === Re
          ? (F = e[79])
          : ((F = (0, r.jsxs)(`filter`, {
              id: Re,
              x: `0.897095`,
              y: `5.01685`,
              width: `18.5907`,
              height: `8.49536`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [N, ze, P],
            })),
            (e[78] = Re),
            (e[79] = F));
        let Be = `${i}-filter4_ii_14853_21053`,
          Ve,
          He,
          I,
          Ue,
          We,
          Ge;
        e[80] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ve = (0, r.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (He = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (I = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Ue = (0, r.jsx)(`feOffset`, {})),
            (We = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Ge = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[80] = Ve),
            (e[81] = He),
            (e[82] = I),
            (e[83] = Ue),
            (e[84] = We),
            (e[85] = Ge))
          : ((Ve = e[80]),
            (He = e[81]),
            (I = e[82]),
            (Ue = e[83]),
            (We = e[84]),
            (Ge = e[85]));
        let L;
        e[86] === o.matrix0
          ? (L = e[87])
          : ((L = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix0,
            })),
            (e[86] = o.matrix0),
            (e[87] = L));
        let Ke, qe, Je, Ye, Xe;
        e[88] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ke = (0, r.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_21053`,
            })),
            (qe = (0, r.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (Je = (0, r.jsx)(`feOffset`, { dy: `-0.5` })),
            (Ye = (0, r.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (Xe = (0, r.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (e[88] = Ke),
            (e[89] = qe),
            (e[90] = Je),
            (e[91] = Ye),
            (e[92] = Xe))
          : ((Ke = e[88]),
            (qe = e[89]),
            (Je = e[90]),
            (Ye = e[91]),
            (Xe = e[92]));
        let R;
        e[93] === o.matrix1
          ? (R = e[94])
          : ((R = (0, r.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: o.matrix1,
            })),
            (e[93] = o.matrix1),
            (e[94] = R));
        let Ze;
        e[95] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Ze = (0, r.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_21053`,
              result: `effect2_innerShadow_14853_21053`,
            })),
            (e[95] = Ze))
          : (Ze = e[95]);
        let z;
        e[96] !== Be || e[97] !== L || e[98] !== R
          ? ((z = (0, r.jsxs)(`filter`, {
              id: Be,
              x: `1.56555`,
              y: `2.66333`,
              width: `16.9224`,
              height: `9.52173`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [Ve, He, I, Ue, We, Ge, L, Ke, qe, Je, Ye, Xe, R, Ze],
            })),
            (e[96] = Be),
            (e[97] = L),
            (e[98] = R),
            (e[99] = z))
          : (z = e[99]);
        let Qe = `${i}-paint0_linear_14853_21053`,
          B;
        e[100] === o.color1
          ? (B = e[101])
          : ((B = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[100] = o.color1),
            (e[101] = B));
        let V;
        e[102] === o.color2
          ? (V = e[103])
          : ((V = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color2 })),
            (e[102] = o.color2),
            (e[103] = V));
        let H;
        e[104] !== Qe || e[105] !== B || e[106] !== V
          ? ((H = (0, r.jsxs)(`linearGradient`, {
              id: Qe,
              x1: `10`,
              y1: `9.37411`,
              x2: `10`,
              y2: `16.5634`,
              gradientUnits: `userSpaceOnUse`,
              children: [B, V],
            })),
            (e[104] = Qe),
            (e[105] = B),
            (e[106] = V),
            (e[107] = H))
          : (H = e[107]);
        let $e = `${i}-paint1_linear_14853_21053`,
          U;
        e[108] === o.color1
          ? (U = e[109])
          : ((U = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[108] = o.color1),
            (e[109] = U));
        let W;
        e[110] === o.color3
          ? (W = e[111])
          : ((W = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color3 })),
            (e[110] = o.color3),
            (e[111] = W));
        let G;
        e[112] !== $e || e[113] !== U || e[114] !== W
          ? ((G = (0, r.jsxs)(`linearGradient`, {
              id: $e,
              x1: `5.35674`,
              y1: `9.78337`,
              x2: `5.35674`,
              y2: `15.106`,
              gradientUnits: `userSpaceOnUse`,
              children: [U, W],
            })),
            (e[112] = $e),
            (e[113] = U),
            (e[114] = W),
            (e[115] = G))
          : (G = e[115]);
        let et = `${i}-paint2_linear_14853_21053`,
          K;
        e[116] === o.color1
          ? (K = e[117])
          : ((K = (0, r.jsx)(`stop`, { stopColor: o.color1 })),
            (e[116] = o.color1),
            (e[117] = K));
        let q;
        e[118] === o.color3
          ? (q = e[119])
          : ((q = (0, r.jsx)(`stop`, { offset: `1`, stopColor: o.color3 })),
            (e[118] = o.color3),
            (e[119] = q));
        let J;
        e[120] !== et || e[121] !== K || e[122] !== q
          ? ((J = (0, r.jsxs)(`linearGradient`, {
              id: et,
              x1: `14.6433`,
              y1: `9.78337`,
              x2: `14.6433`,
              y2: `15.106`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (e[120] = et),
            (e[121] = K),
            (e[122] = q),
            (e[123] = J))
          : (J = e[123]);
        let tt = `${i}-paint3_linear_14853_21053`,
          Y,
          X;
        e[124] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((Y = (0, r.jsx)(`stop`, { stopColor: `#F4F5F7` })),
            (X = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#EEEEEE` })),
            (e[124] = Y),
            (e[125] = X))
          : ((Y = e[124]), (X = e[125]));
        let Z;
        e[126] === tt
          ? (Z = e[127])
          : ((Z = (0, r.jsxs)(`linearGradient`, {
              id: tt,
              x1: `10.0267`,
              y1: `3.16333`,
              x2: `10.0267`,
              y2: `12.0047`,
              gradientUnits: `userSpaceOnUse`,
              children: [Y, X],
            })),
            (e[126] = tt),
            (e[127] = Z));
        let nt = `${i}-eye-gradient`,
          rt,
          it;
        e[128] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((rt = (0, r.jsx)(`stop`, { stopColor: `#29334D` })),
            (it = (0, r.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (e[128] = rt),
            (e[129] = it))
          : ((rt = e[128]), (it = e[129]));
        let Q;
        e[130] === nt
          ? (Q = e[131])
          : ((Q = (0, r.jsxs)(`linearGradient`, {
              id: nt,
              x1: `0`,
              y1: `5.18475`,
              x2: `0`,
              y2: `8.93475`,
              gradientUnits: `userSpaceOnUse`,
              children: [rt, it],
            })),
            (e[130] = nt),
            (e[131] = Q));
        let $;
        e[132] !== Q ||
        e[133] !== w ||
        e[134] !== O ||
        e[135] !== M ||
        e[136] !== F ||
        e[137] !== z ||
        e[138] !== H ||
        e[139] !== G ||
        e[140] !== J ||
        e[141] !== Z
          ? (($ = (0, r.jsxs)(`defs`, {
              children: [w, O, M, F, z, H, G, J, Z, Q],
            })),
            (e[132] = Q),
            (e[133] = w),
            (e[134] = O),
            (e[135] = M),
            (e[136] = F),
            (e[137] = z),
            (e[138] = H),
            (e[139] = G),
            (e[140] = J),
            (e[141] = Z),
            (e[142] = $))
          : ($ = e[142]);
        let at;
        return (
          e[143] !== n ||
          e[144] !== $ ||
          e[145] !== m ||
          e[146] !== _ ||
          e[147] !== b ||
          e[148] !== de ||
          e[149] !== pe ||
          e[150] !== c ||
          e[151] !== d
            ? ((at = (0, r.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...n,
                children: [c, d, m, _, b, de, pe, $],
              })),
              (e[143] = n),
              (e[144] = $),
              (e[145] = m),
              (e[146] = _),
              (e[147] = b),
              (e[148] = de),
              (e[149] = pe),
              (e[150] = c),
              (e[151] = d),
              (e[152] = at))
            : (at = e[152]),
          at
        );
      }));
  }))();
}
export { o as n, ie as r, a as t };
//# sourceMappingURL=Mailman-ae327d69e8ca.js.map
