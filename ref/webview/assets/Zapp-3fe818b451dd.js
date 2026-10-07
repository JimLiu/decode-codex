import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
var i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((i = r()),
      (a = t()),
      (o = n()),
      (s = {
        default: {
          color0: `#FFE742`,
          color1: `#FFCD0F`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.909804 0 0 0 0 0.717647 0 0 0 0 0.278431 0 0 0 0.5 0`,
        },
        red: {
          color0: `#FF6C6F`,
          color1: `#FA6062`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.867352 0 0 0 0 0.849303 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.469308 0 0 0 0 0.423152 0 0 0 0.5 0`,
        },
        orange: {
          color0: `#FFB455`,
          color1: `#FF9C2C`,
          matrix0: `0 0 0 0 1 0 0 0 0 0.662175 0 0 0 0 0.32435 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 1 0 0 0 0 0.642001 0 0 0 0 0.386287 0 0 0 0.5 0`,
        },
        green: {
          color0: `#A9E597`,
          color1: `#7DCC60`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.576817 0 0 0 0 0.818698 0 0 0 0 0.608786 0 0 0 0.5 0`,
        },
        blue: {
          color0: `#7CB6FF`,
          color1: `#3689EB`,
          matrix0: `0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.575392 0 0 0 0 0.761456 0 0 0 0 1 0 0 0 0.5 0`,
        },
        purple: {
          color0: `#B99EF8`,
          color1: `#A47AF5`,
          matrix0: `0 0 0 0 0.902039 0 0 0 0 0.902039 0 0 0 0 0.902039 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.693489 0 0 0 0 0.578197 0 0 0 0 0.953249 0 0 0 0.5 0`,
        },
        pink: {
          color0: `#F886B7`,
          color1: `#EE569F`,
          matrix0: `0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0 0.93448 0 0 0 0.35 0`,
          matrix1: `0 0 0 0 0.948903 0 0 0 0 0.533849 0 0 0 0 0.710245 0 0 0 0.5 0`,
        },
      }),
      (c = (e) => s[e ?? `default`] ?? s.default),
      (l = (e) => {
        let t = (0, i.c)(63),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          l;
        t[3] === n ? (l = t[4]) : ((l = c(n)), (t[3] = n), (t[4] = l));
        let u = l,
          d = `url(#${s}-filter0_ii_11102_3503)`,
          f = `url(#${s}-paint0_linear_11102_3503)`,
          p;
        t[5] === f
          ? (p = t[6])
          : ((p = (0, o.jsx)(`path`, {
              d: `M27.6646 50.198C26.7701 51.248 25.6035 51.7924 24.1646 51.8313C22.7257 51.8702 21.559 51.3841 20.6646 50.373C19.7896 49.3619 19.6049 47.9619 20.1104 46.173L22.4729 37.5688H10.5438C9.22153 37.5688 8.19097 37.1897 7.45208 36.4313C6.71319 35.6535 6.34375 34.7202 6.34375 33.6313C6.34375 32.523 6.70347 31.5313 7.42292 30.6563L28.1896 6.0105C29.084 4.96049 30.2507 4.41605 31.6896 4.37716C33.1285 4.33827 34.2854 4.82438 35.1604 5.83549C36.0549 6.84661 36.2493 8.24661 35.7438 10.0355L33.2646 18.9022H45.1938C46.516 18.9022 47.5465 19.2911 48.2854 20.0688C49.0438 20.8466 49.4229 21.7897 49.4229 22.898C49.4229 23.9869 49.0535 24.9591 48.3146 25.8147L27.6646 50.198Z`,
              fill: f,
            })),
            (t[5] = f),
            (t[6] = p));
        let m;
        t[7] !== d || t[8] !== p
          ? ((m = (0, o.jsx)(`g`, { filter: d, children: p })),
            (t[7] = d),
            (t[8] = p),
            (t[9] = m))
          : (m = t[9]);
        let h = `url(#${s}-paint1_linear_11102_3503)`,
          g;
        t[10] === h
          ? (g = t[11])
          : ((g = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M18.8833 26.009C18.8833 24.1793 20.4513 22.6042 22.2729 22.6042C24.0945 22.6042 25.6625 24.1793 25.6625 26.009V30.1995C25.6625 32.0292 24.0945 33.6042 22.2729 33.6042C20.4513 33.6042 18.8833 32.0292 18.8833 30.1995V26.009Z`,
              fill: h,
            })),
            (t[10] = h),
            (t[11] = g));
        let _ = `url(#${s}-paint2_linear_11102_3503)`,
          v;
        t[12] === _
          ? (v = t[13])
          : ((v = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M30.1041 26.009C30.1041 24.1793 31.6722 22.6042 33.4937 22.6042C35.3153 22.6042 36.8834 24.1793 36.8834 26.009V30.1995C36.8834 32.0292 35.3153 33.6042 33.4937 33.6042C31.6722 33.6042 30.1041 32.0292 30.1041 30.1995V26.009Z`,
              fill: _,
            })),
            (t[12] = _),
            (t[13] = v));
        let y, b;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-left`,
              cx: `22.2728`,
              cy: `26.0141`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (b = (0, o.jsx)(`ellipse`, {
              "data-mascot-part": `catchlight-right`,
              cx: `33.4672`,
              cy: `26.0141`,
              rx: `1.52168`,
              ry: `1.52848`,
              fill: `#D9D9D9`,
            })),
            (t[14] = y),
            (t[15] = b))
          : ((y = t[14]), (b = t[15]));
        let x = `${s}-filter0_ii_11102_3503`,
          S,
          C,
          w,
          T,
          E,
          D;
        t[16] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((S = (0, o.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (C = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (w = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (T = (0, o.jsx)(`feOffset`, { dy: `3` })),
            (E = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `1.5` })),
            (D = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[16] = S),
            (t[17] = C),
            (t[18] = w),
            (t[19] = T),
            (t[20] = E),
            (t[21] = D))
          : ((S = t[16]),
            (C = t[17]),
            (w = t[18]),
            (T = t[19]),
            (E = t[20]),
            (D = t[21]));
        let O;
        t[22] === u.matrix0
          ? (O = t[23])
          : ((O = (0, o.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: u.matrix0,
            })),
            (t[22] = u.matrix0),
            (t[23] = O));
        let k, A, j, M, N;
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((k = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_11102_3503`,
            })),
            (A = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (j = (0, o.jsx)(`feOffset`, { dy: `-2` })),
            (M = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `1` })),
            (N = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[24] = k),
            (t[25] = A),
            (t[26] = j),
            (t[27] = M),
            (t[28] = N))
          : ((k = t[24]), (A = t[25]), (j = t[26]), (M = t[27]), (N = t[28]));
        let P;
        t[29] === u.matrix1
          ? (P = t[30])
          : ((P = (0, o.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: u.matrix1,
            })),
            (t[29] = u.matrix1),
            (t[30] = P));
        let F;
        t[31] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((F = (0, o.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_11102_3503`,
              result: `effect2_innerShadow_11102_3503`,
            })),
            (t[31] = F))
          : (F = t[31]);
        let I;
        t[32] !== x || t[33] !== O || t[34] !== P
          ? ((I = (0, o.jsxs)(`filter`, {
              id: x,
              x: `6.34375`,
              y: `2.375`,
              width: `43.0792`,
              height: `52.4585`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [S, C, w, T, E, D, O, k, A, j, M, N, P, F],
            })),
            (t[32] = x),
            (t[33] = O),
            (t[34] = P),
            (t[35] = I))
          : (I = t[35]);
        let L = `${s}-paint0_linear_11102_3503`,
          R;
        t[36] === u.color0
          ? (R = t[37])
          : ((R = (0, o.jsx)(`stop`, { stopColor: u.color0 })),
            (t[36] = u.color0),
            (t[37] = R));
        let z;
        t[38] === u.color1
          ? (z = t[39])
          : ((z = (0, o.jsx)(`stop`, { offset: `1`, stopColor: u.color1 })),
            (t[38] = u.color1),
            (t[39] = z));
        let B;
        t[40] !== L || t[41] !== R || t[42] !== z
          ? ((B = (0, o.jsxs)(`linearGradient`, {
              id: L,
              x1: `27.8833`,
              y1: `19.3642`,
              x2: `27.8833`,
              y2: `50.8843`,
              gradientUnits: `userSpaceOnUse`,
              children: [R, z],
            })),
            (t[40] = L),
            (t[41] = R),
            (t[42] = z),
            (t[43] = B))
          : (B = t[43]);
        let V = `${s}-paint1_linear_11102_3503`,
          H,
          U;
        t[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((H = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (U = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[44] = H),
            (t[45] = U))
          : ((H = t[44]), (U = t[45]));
        let W;
        t[46] === V
          ? (W = t[47])
          : ((W = (0, o.jsxs)(`linearGradient`, {
              id: V,
              x1: `22.2729`,
              y1: `22.6042`,
              x2: `22.2729`,
              y2: `33.6042`,
              gradientUnits: `userSpaceOnUse`,
              children: [H, U],
            })),
            (t[46] = V),
            (t[47] = W));
        let G = `${s}-paint2_linear_11102_3503`,
          K,
          q;
        t[48] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((K = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (q = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[48] = K),
            (t[49] = q))
          : ((K = t[48]), (q = t[49]));
        let J;
        t[50] === G
          ? (J = t[51])
          : ((J = (0, o.jsxs)(`linearGradient`, {
              id: G,
              x1: `33.4937`,
              y1: `22.6042`,
              x2: `33.4937`,
              y2: `33.6042`,
              gradientUnits: `userSpaceOnUse`,
              children: [K, q],
            })),
            (t[50] = G),
            (t[51] = J));
        let Y;
        t[52] !== I || t[53] !== B || t[54] !== W || t[55] !== J
          ? ((Y = (0, o.jsxs)(`defs`, { children: [I, B, W, J] })),
            (t[52] = I),
            (t[53] = B),
            (t[54] = W),
            (t[55] = J),
            (t[56] = Y))
          : (Y = t[56]);
        let X;
        return (
          t[57] !== r ||
          t[58] !== Y ||
          t[59] !== m ||
          t[60] !== g ||
          t[61] !== v
            ? ((X = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 56,
                height: 56,
                viewBox: `0 0 56 56`,
                fill: `none`,
                xmlns: `http://www.w3.org/2000/svg`,
                ...r,
                children: [m, g, v, y, b, Y],
              })),
              (t[57] = r),
              (t[58] = Y),
              (t[59] = m),
              (t[60] = g),
              (t[61] = v),
              (t[62] = X))
            : (X = t[62]),
          X
        );
      }),
      (u = (e) => {
        let t = (0, i.c)(56),
          n,
          r;
        t[0] === e
          ? ((n = t[1]), (r = t[2]))
          : (({ color: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
        let s = (0, a.useId)(),
          l;
        t[3] === n ? (l = t[4]) : ((l = c(n)), (t[3] = n), (t[4] = l));
        let u = l,
          d = `url(#${s}-filter0_ii_14853_20907)`,
          f = `url(#${s}-paint0_linear_14853_20907)`,
          p;
        t[5] === f
          ? (p = t[6])
          : ((p = (0, o.jsx)(`path`, {
              d: `M9.9219 17.8907C9.60245 18.2657 9.18578 18.4602 8.6719 18.4741C8.15801 18.488 7.74134 18.3144 7.4219 17.9532C7.1094 17.5921 7.04342 17.0921 7.22398 16.4532L8.06773 13.3803H3.80731C3.33509 13.3803 2.96703 13.2449 2.70315 12.9741C2.43926 12.6963 2.30731 12.363 2.30731 11.9741C2.30731 11.5782 2.43578 11.2241 2.69273 10.9116L10.1094 2.1095C10.4288 1.7345 10.8455 1.54005 11.3594 1.52616C11.8733 1.51227 12.2865 1.68588 12.599 2.047C12.9184 2.40811 12.9879 2.90811 12.8073 3.547L11.9219 6.71366H16.1823C16.6545 6.71366 17.0226 6.85255 17.2865 7.13033C17.5573 7.40811 17.6927 7.74491 17.6927 8.14075C17.6927 8.52964 17.5608 8.87686 17.2969 9.18241L9.9219 17.8907Z`,
              fill: f,
            })),
            (t[5] = f),
            (t[6] = p));
        let m;
        t[7] !== d || t[8] !== p
          ? ((m = (0, o.jsx)(`g`, { filter: d, children: p })),
            (t[7] = d),
            (t[8] = p),
            (t[9] = m))
          : (m = t[9]);
        let h = `url(#${s}-eye-gradient)`,
          g;
        t[10] === h
          ? (g = t[11])
          : ((g = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-left`,
              d: `M6.47461 9.16477C6.47461 8.4085 7.0342 7.80713 7.79048 7.80713C8.54675 7.80713 9.10635 8.4085 9.10635 9.16477V10.8357C9.10635 11.592 8.54675 12.1934 7.79048 12.1934C7.0342 12.1934 6.47461 11.592 6.47461 10.8357V9.16477Z`,
              fill: h,
            })),
            (t[10] = h),
            (t[11] = g));
        let _ = `url(#${s}-eye-gradient)`,
          v;
        t[12] === _
          ? (v = t[13])
          : ((v = (0, o.jsx)(`path`, {
              "data-mascot-part": `eye-right`,
              d: `M10.8906 9.16477C10.8906 8.4085 11.4502 7.80713 12.2065 7.80713C12.9628 7.80713 13.5224 8.4085 13.5224 9.16477V10.8357C13.5224 11.592 12.9628 12.1934 12.2065 12.1934C11.4502 12.1934 10.8906 11.592 10.8906 10.8357V9.16477Z`,
              fill: _,
            })),
            (t[12] = _),
            (t[13] = v));
        let y = `${s}-filter0_ii_14853_20907`,
          b,
          x,
          S,
          C,
          w,
          T;
        t[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((b = (0, o.jsx)(`feFlood`, {
              floodOpacity: `0`,
              result: `BackgroundImageFix`,
            })),
            (x = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in: `SourceGraphic`,
              in2: `BackgroundImageFix`,
              result: `shape`,
            })),
            (S = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (C = (0, o.jsx)(`feOffset`, { dy: `0.5` })),
            (w = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (T = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[14] = b),
            (t[15] = x),
            (t[16] = S),
            (t[17] = C),
            (t[18] = w),
            (t[19] = T))
          : ((b = t[14]),
            (x = t[15]),
            (S = t[16]),
            (C = t[17]),
            (w = t[18]),
            (T = t[19]));
        let E;
        t[20] === u.matrix0
          ? (E = t[21])
          : ((E = (0, o.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: u.matrix0,
            })),
            (t[20] = u.matrix0),
            (t[21] = E));
        let D, O, k, A, j;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, o.jsx)(`feBlend`, {
              mode: `normal`,
              in2: `shape`,
              result: `effect1_innerShadow_14853_20907`,
            })),
            (O = (0, o.jsx)(`feColorMatrix`, {
              in: `SourceAlpha`,
              type: `matrix`,
              values: `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0`,
              result: `hardAlpha`,
            })),
            (k = (0, o.jsx)(`feOffset`, { dy: `-0.5` })),
            (A = (0, o.jsx)(`feGaussianBlur`, { stdDeviation: `0.5` })),
            (j = (0, o.jsx)(`feComposite`, {
              in2: `hardAlpha`,
              operator: `arithmetic`,
              k2: `-1`,
              k3: `1`,
            })),
            (t[22] = D),
            (t[23] = O),
            (t[24] = k),
            (t[25] = A),
            (t[26] = j))
          : ((D = t[22]), (O = t[23]), (k = t[24]), (A = t[25]), (j = t[26]));
        let M;
        t[27] === u.matrix1
          ? (M = t[28])
          : ((M = (0, o.jsx)(`feColorMatrix`, {
              type: `matrix`,
              values: u.matrix1,
            })),
            (t[27] = u.matrix1),
            (t[28] = M));
        let N;
        t[29] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((N = (0, o.jsx)(`feBlend`, {
              mode: `multiply`,
              in2: `effect1_innerShadow_14853_20907`,
              result: `effect2_innerShadow_14853_20907`,
            })),
            (t[29] = N))
          : (N = t[29]);
        let P;
        t[30] !== y || t[31] !== E || t[32] !== M
          ? ((P = (0, o.jsxs)(`filter`, {
              id: y,
              x: `2.30731`,
              y: `1.02539`,
              width: `15.3854`,
              height: `17.9495`,
              filterUnits: `userSpaceOnUse`,
              colorInterpolationFilters: `sRGB`,
              children: [b, x, S, C, w, T, E, D, O, k, A, j, M, N],
            })),
            (t[30] = y),
            (t[31] = E),
            (t[32] = M),
            (t[33] = P))
          : (P = t[33]);
        let F = `${s}-paint0_linear_14853_20907`,
          I;
        t[34] === u.color0
          ? (I = t[35])
          : ((I = (0, o.jsx)(`stop`, { stopColor: u.color0 })),
            (t[34] = u.color0),
            (t[35] = I));
        let L;
        t[36] === u.color1
          ? (L = t[37])
          : ((L = (0, o.jsx)(`stop`, { offset: `1`, stopColor: u.color1 })),
            (t[36] = u.color1),
            (t[37] = L));
        let R;
        t[38] !== F || t[39] !== I || t[40] !== L
          ? ((R = (0, o.jsxs)(`linearGradient`, {
              id: F,
              x1: `10`,
              y1: `6.87868`,
              x2: `10`,
              y2: `18.1359`,
              gradientUnits: `userSpaceOnUse`,
              children: [I, L],
            })),
            (t[38] = F),
            (t[39] = I),
            (t[40] = L),
            (t[41] = R))
          : (R = t[41]);
        let z = `${s}-eye-gradient`,
          B,
          V;
        t[42] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((B = (0, o.jsx)(`stop`, { stopColor: `#29334D` })),
            (V = (0, o.jsx)(`stop`, { offset: `1`, stopColor: `#06061F` })),
            (t[42] = B),
            (t[43] = V))
          : ((B = t[42]), (V = t[43]));
        let H;
        t[44] === z
          ? (H = t[45])
          : ((H = (0, o.jsxs)(`linearGradient`, {
              id: z,
              x1: `0`,
              y1: `7.80713`,
              x2: `0`,
              y2: `12.1934`,
              gradientUnits: `userSpaceOnUse`,
              children: [B, V],
            })),
            (t[44] = z),
            (t[45] = H));
        let U;
        t[46] !== P || t[47] !== R || t[48] !== H
          ? ((U = (0, o.jsxs)(`defs`, { children: [P, R, H] })),
            (t[46] = P),
            (t[47] = R),
            (t[48] = H),
            (t[49] = U))
          : (U = t[49]);
        let W;
        return (
          t[50] !== r ||
          t[51] !== U ||
          t[52] !== m ||
          t[53] !== g ||
          t[54] !== v
            ? ((W = (0, o.jsxs)(`svg`, {
                "data-mascot-part": `body`,
                width: 20,
                height: 20,
                viewBox: `0 0 20 20`,
                fill: `none`,
                ...r,
                children: [m, g, v, U],
              })),
              (t[50] = r),
              (t[51] = U),
              (t[52] = m),
              (t[53] = g),
              (t[54] = v),
              (t[55] = W))
            : (W = t[55]),
          W
        );
      }));
  }))();
}
export { u as n, d as r, l as t };
//# sourceMappingURL=Zapp-3fe818b451dd.js.map
